import crypto from "node:crypto";
import {
  CARD_TYPES,
  COLUMNS,
  PRIORITIES,
  httpError,
  newId,
  nowIso,
} from "./store";
import { AGILE_LESSON_IDS, AGILE_QUIZ } from "./agile";

export function cleanText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export function requireMember(state, teamId, userId) {
  const team = state.teams.find((t) => t.id === teamId);
  if (!team || !team.members.includes(userId)) {
    throw httpError(403, "Você não faz parte desta equipe.");
  }
  return team;
}

export function newTeamCode(state) {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  for (let attempt = 0; attempt < 50; attempt += 1) {
    let code = "";
    for (let i = 0; i < 6; i += 1) {
      code += alphabet[crypto.randomInt(alphabet.length)];
    }
    if (!state.teams.some((t) => t.code === code)) return code;
  }
  throw httpError(500, "Não foi possível gerar o código da equipe. Tente de novo.");
}

export function sanitizeCardInput(state, team, input) {
  const title = cleanText(input.title, 140);
  if (!title) throw httpError(400, "O card precisa de um título.");

  const type = CARD_TYPES.includes(input.type) ? input.type : "Tarefa";
  const priority = PRIORITIES.includes(input.priority) ? input.priority : "Média";
  const column = COLUMNS.includes(input.column) ? input.column : "Backlog";

  let assigneeId = null;
  if (input.assigneeId) {
    if (!team.members.includes(input.assigneeId)) {
      throw httpError(400, "O responsável precisa ser membro da equipe.");
    }
    assigneeId = input.assigneeId;
  }

  const tags = Array.isArray(input.tags)
    ? input.tags
    : String(input.tags || "").split(",");
  const cleanTags = [...new Set(tags.map((t) => cleanText(String(t), 30)).filter(Boolean))].slice(0, 8);

  return {
    title,
    description: cleanText(input.description, 4000),
    type,
    priority,
    column,
    assigneeId,
    tags: cleanTags,
    precondition: cleanText(input.precondition, 2000),
    testData: cleanText(input.testData, 2000),
    expected: cleanText(input.expected, 2000),
    evidence: cleanText(input.evidence, 4000),
  };
}

export function createCard(state, team, user, input) {
  const data = sanitizeCardInput(state, team, input);
  const card = {
    id: newId(),
    teamId: team.id,
    ...data,
    comments: [],
    createdBy: user.id,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    order: Date.now(),
  };
  state.cards.push(card);
  return card;
}

export function ensureAgileProgress(user) {
  if (!user.agileProgress || typeof user.agileProgress !== "object") {
    user.agileProgress = { completedLessonIds: [], quizBestScore: null, quizTotal: null };
  }
  if (!Array.isArray(user.agileProgress.completedLessonIds)) {
    user.agileProgress.completedLessonIds = [];
  }
  return user.agileProgress;
}

export function setAgileLessonCompleted(user, lessonId, completed) {
  if (!AGILE_LESSON_IDS.includes(lessonId)) {
    throw httpError(400, "Aula do mini curso Agile não encontrada.");
  }
  const progress = ensureAgileProgress(user);
  const done = new Set(progress.completedLessonIds.filter((id) => AGILE_LESSON_IDS.includes(id)));
  if (completed) done.add(lessonId);
  else done.delete(lessonId);
  progress.completedLessonIds = AGILE_LESSON_IDS.filter((id) => done.has(id));
  progress.updatedAt = nowIso();
  return progress;
}

export function saveAgileQuizResult(user, score, total) {
  const cleanTotal = Number(total);
  const cleanScore = Number(score);
  if (
    !Number.isInteger(cleanScore) ||
    !Number.isInteger(cleanTotal) ||
    cleanTotal !== AGILE_QUIZ.length ||
    cleanScore < 0 ||
    cleanScore > cleanTotal
  ) {
    throw httpError(400, "Resultado do quiz Agile inválido.");
  }
  const progress = ensureAgileProgress(user);
  if (typeof progress.quizBestScore !== "number" || cleanScore > progress.quizBestScore) {
    progress.quizBestScore = cleanScore;
  }
  progress.quizTotal = cleanTotal;
  progress.updatedAt = nowIso();
  return progress;
}
