import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

// Modelo de dados do MVP: todo o estado fica em um unico documento JSON.
// Com DATABASE_URL, esse documento fica na tabela app_state do Neon Postgres.
// Sem DATABASE_URL, fica em .data/db.json, apenas para desenvolvimento local.
// Isso e simples e barato para validar a ideia. Se a plataforma crescer,
// o passo seguinte e normalizar em tabelas de usuarios, equipes e cards.

export const COLUMNS = [
  "Backlog",
  "Em andamento",
  "Em testes",
  "Validação de negócio",
  "Concluído",
];

export const CARD_TYPES = ["Tarefa", "Bug", "Caso de teste", "Melhoria"];
export const PRIORITIES = ["Baixa", "Média", "Alta", "Crítica"];

export const SESSION_COOKIE = "testaai_board_session";
const SESSION_DAYS = 30;

export function storageMode() {
  return process.env.DATABASE_URL ? "neon" : "local";
}

function emptyState() {
  return { users: [], sessions: [], teams: [], cards: [] };
}

export function newId() {
  return crypto.randomUUID();
}

export function nowIso() {
  return new Date().toISOString();
}

// ---------- Senha e sessao ----------

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return { salt, hash };
}

export function verifyPassword(password, salt, expectedHash) {
  const hash = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHash, "hex");
  return hash.length === expected.length && crypto.timingSafeEqual(hash, expected);
}

export function newSessionToken() {
  return crypto.randomBytes(32).toString("hex");
}

export function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function sessionExpiry() {
  return new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000).toISOString();
}

export const SESSION_MAX_AGE = SESSION_DAYS * 24 * 60 * 60;

// ---------- Persistencia ----------

let queue = Promise.resolve();
function serialized(fn) {
  const run = queue.then(fn, fn);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

const localFile = path.join(process.cwd(), ".data", "db.json");

async function readLocal() {
  try {
    const raw = await fs.readFile(localFile, "utf8");
    const parsed = JSON.parse(raw);
    return { ...emptyState(), ...parsed };
  } catch {
    return emptyState();
  }
}

async function writeLocal(state) {
  await fs.mkdir(path.dirname(localFile), { recursive: true });
  const tmp = `${localFile}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(state, null, 2), "utf8");
  await fs.rename(tmp, localFile);
}

let sqlClient = null;
function sql() {
  if (!sqlClient) sqlClient = neon(process.env.DATABASE_URL);
  return sqlClient;
}

async function ensureNeonTable() {
  await sql()`
    CREATE TABLE IF NOT EXISTS app_state (
      id integer PRIMARY KEY,
      data jsonb NOT NULL,
      version integer NOT NULL DEFAULT 0
    )
  `;
  await sql()`
    INSERT INTO app_state (id, data, version)
    VALUES (1, ${JSON.stringify(emptyState())}::jsonb, 0)
    ON CONFLICT (id) DO NOTHING
  `;
}

async function readNeon() {
  await ensureNeonTable();
  const rows = await sql()`SELECT data, version FROM app_state WHERE id = 1`;
  const row = rows[0];
  return { state: { ...emptyState(), ...row.data }, version: row.version };
}

export async function readState() {
  if (storageMode() === "neon") {
    const { state } = await readNeon();
    return state;
  }
  return readLocal();
}

// Aplica uma alteracao no estado. A funcao fn recebe o estado, pode alterar
// o estado no lugar e deve devolver o resultado. Se outra escrita acontecer
// ao mesmo tempo no Neon, a versao nao bate e a gente tenta de novo com o
// estado novo, sem perder a escrita da outra pessoa.
export async function mutate(fn) {
  return serialized(async () => {
    if (storageMode() === "local") {
      const state = await readLocal();
      const result = fn(state);
      await writeLocal(state);
      return result;
    }
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const { state, version } = await readNeon();
      const result = fn(state);
      const rows = await sql()`
        UPDATE app_state
        SET data = ${JSON.stringify(state)}::jsonb, version = version + 1
        WHERE id = 1 AND version = ${version}
        RETURNING version
      `;
      if (rows.length > 0) return result;
    }
    const error = new Error("Muita gente salvando ao mesmo tempo. Tente de novo.");
    error.status = 409;
    throw error;
  });
}

// ---------- Visoes seguras para o navegador ----------

export function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email };
}

export function agileProgressView(user) {
  const progress = user?.agileProgress || {};
  return {
    completedLessonIds: Array.isArray(progress.completedLessonIds)
      ? progress.completedLessonIds.filter((id) => typeof id === "string")
      : [],
    quizBestScore:
      typeof progress.quizBestScore === "number" ? progress.quizBestScore : null,
    quizTotal: typeof progress.quizTotal === "number" ? progress.quizTotal : null,
    updatedAt: progress.updatedAt || null,
  };
}

export function teamView(state, team, userId) {
  const members = team.members
    .map((memberId) => state.users.find((u) => u.id === memberId))
    .filter(Boolean)
    .map((u) => ({ id: u.id, name: u.name }));
  return {
    id: team.id,
    name: team.name,
    personal: Boolean(team.personal),
    code: team.personal ? null : team.code,
    ownerId: team.ownerId,
    isOwner: team.ownerId === userId,
    members,
  };
}

export function bootstrapData(state, user) {
  const teams = state.teams
    .filter((team) => team.members.includes(user.id))
    .sort((a, b) => Number(b.personal || false) - Number(a.personal || false))
    .map((team) => teamView(state, team, user.id));
  const teamIds = new Set(teams.map((t) => t.id));
  const cards = state.cards
    .filter((card) => teamIds.has(card.teamId))
    .sort((a, b) => (a.order || 0) - (b.order || 0));
  return {
    user: publicUser(user),
    teams,
    cards,
    agileProgress: agileProgressView(user),
    storage: storageMode(),
  };
}

export function findSessionUser(state, token) {
  if (!token) return null;
  const tokenHash = hashToken(token);
  const session = state.sessions.find((s) => s.tokenHash === tokenHash);
  if (!session) return null;
  if (new Date(session.expiresAt).getTime() < Date.now()) return null;
  return state.users.find((u) => u.id === session.userId) || null;
}

export function pruneSessions(state) {
  const now = Date.now();
  state.sessions = state.sessions.filter(
    (s) => new Date(s.expiresAt).getTime() >= now,
  );
}

export function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}
