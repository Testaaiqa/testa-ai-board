import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  bootstrapData,
  findSessionUser,
  hashPassword,
  hashToken,
  httpError,
  mutate,
  newId,
  newSessionToken,
  nowIso,
  pruneSessions,
  readState,
  sessionExpiry,
  verifyPassword,
} from "../../../../lib/store";
import { cleanText } from "../../../../lib/domain";
import { exampleCards } from "../../../../lib/examples";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function errorResponse(error) {
  return NextResponse.json(
    { error: error.message || "Algo deu errado. Tente de novo." },
    { status: error.status || 500 },
  );
}

function withSessionCookie(response, token) {
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return response;
}

async function register(body) {
  const name = cleanText(body.name, 60);
  const email = cleanText(body.email, 120).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";

  if (name.length < 2) throw httpError(400, "Conta pra gente seu nome ou apelido.");
  if (!EMAIL_RE.test(email)) {
    throw httpError(400, "Use um e-mail fictício em formato válido, por exemplo maria@exemplo.com.");
  }
  if (password.length < 4 || password.length > 32) {
    throw httpError(400, "A senha de treino precisa ter de 4 a 32 caracteres.");
  }

  const { salt, hash } = hashPassword(password);
  const userId = newId();
  const teamId = newId();
  const token = newSessionToken();

  const data = await mutate((state) => {
    if (state.users.some((u) => u.email === email)) {
      throw httpError(409, "Esse e-mail fictício já está cadastrado. Tente entrar ou use outro.");
    }
    const user = {
      id: userId,
      name,
      email,
      salt,
      passwordHash: hash,
      createdAt: nowIso(),
      agileProgress: { completedLessonIds: [], quizBestScore: null, quizTotal: null },
    };
    state.users.push(user);
    state.teams.push({
      id: teamId,
      name: "Meu treino solo",
      personal: true,
      code: null,
      ownerId: userId,
      members: [userId],
      createdAt: nowIso(),
    });
    state.cards.push(...exampleCards(teamId, userId));
    pruneSessions(state);
    state.sessions.push({
      tokenHash: hashToken(token),
      userId,
      expiresAt: sessionExpiry(),
    });
    return bootstrapData(state, user);
  });

  return withSessionCookie(NextResponse.json(data), token);
}

async function login(body) {
  const email = cleanText(body.email, 120).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";

  const state = await readState();
  const user = state.users.find((u) => u.email === email);
  if (!user || !verifyPassword(password, user.salt, user.passwordHash)) {
    throw httpError(401, "E-mail fictício ou senha de treino não conferem.");
  }

  const token = newSessionToken();
  const data = await mutate((fresh) => {
    pruneSessions(fresh);
    fresh.sessions.push({
      tokenHash: hashToken(token),
      userId: user.id,
      expiresAt: sessionExpiry(),
    });
    const freshUser = fresh.users.find((u) => u.id === user.id);
    return bootstrapData(fresh, freshUser);
  });

  return withSessionCookie(NextResponse.json(data), token);
}

async function logout() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (token) {
    const tokenHash = hashToken(token);
    await mutate((state) => {
      state.sessions = state.sessions.filter((s) => s.tokenHash !== tokenHash);
    });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}

export async function POST(request, { params }) {
  try {
    const { action } = await params;
    const body = await request.json().catch(() => ({}));
    if (action === "register") return await register(body);
    if (action === "login") return await login(body);
    if (action === "logout") return await logout();
    throw httpError(404, "Ação não encontrada.");
  } catch (error) {
    return errorResponse(error);
  }
}
