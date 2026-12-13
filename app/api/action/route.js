import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  COLUMNS,
  SESSION_COOKIE,
  bootstrapData,
  findSessionUser,
  httpError,
  mutate,
  newId,
  nowIso,
  readState,
} from "../../../lib/store";
import {
  cleanText,
  createCard,
  newTeamCode,
  requireMember,
  sanitizeCardInput,
  saveAgileQuizResult,
  setAgileLessonCompleted,
} from "../../../lib/domain";

export const dynamic = "force-dynamic";

// Todas as acoes do quadro passam por aqui e validam no servidor se a pessoa
// esta logada e se faz parte da equipe dona do card ou da equipe alvo.
export async function POST(request) {
  try {
    const token = (await cookies()).get(SESSION_COOKIE)?.value;
    const initialState = await readState();
    const sessionUser = findSessionUser(initialState, token);
    if (!sessionUser) {
      throw httpError(401, "Sua sessão acabou. Entre de novo para continuar.");
    }

    const body = await request.json().catch(() => ({}));
    const { action } = body;

    const data = await mutate((state) => {
      const user = state.users.find((u) => u.id === sessionUser.id);
      if (!user) throw httpError(401, "Sua sessão acabou. Entre de novo para continuar.");

      if (action === "createTeam") {
        const name = cleanText(body.name, 60);
        if (name.length < 2) throw httpError(400, "Dê um nome para a equipe.");
        state.teams.push({
          id: newId(),
          name,
          personal: false,
          code: newTeamCode(state),
          ownerId: user.id,
          members: [user.id],
          createdAt: nowIso(),
        });
      } else if (action === "joinTeam") {
        const code = cleanText(body.code, 12).toUpperCase();
        const team = state.teams.find((t) => !t.personal && t.code === code);
        if (!team) throw httpError(404, "Código de convite não encontrado. Confira e tente de novo.");
        if (!team.members.includes(user.id)) team.members.push(user.id);
      } else if (action === "deleteTeam") {
        const team = requireMember(state, body.teamId, user.id);
        if (team.personal) throw httpError(400, "O espaço pessoal não pode ser excluído.");
        if (team.ownerId !== user.id) {
          throw httpError(403, "Só quem criou a equipe pode excluir a equipe.");
        }
        state.teams = state.teams.filter((t) => t.id !== team.id);
        state.cards = state.cards.filter((c) => c.teamId !== team.id);
      } else if (action === "createCard") {
        const team = requireMember(state, body.teamId, user.id);
        createCard(state, team, user, body.card || {});
      } else if (action === "updateCard") {
        const card = state.cards.find((c) => c.id === body.cardId);
        if (!card) throw httpError(404, "Card não encontrado.");
        const team = requireMember(state, card.teamId, user.id);
        Object.assign(card, sanitizeCardInput(state, team, body.card || {}));
        card.updatedAt = nowIso();
      } else if (action === "moveCard") {
        const card = state.cards.find((c) => c.id === body.cardId);
        if (!card) throw httpError(404, "Card não encontrado.");
        requireMember(state, card.teamId, user.id);
        if (!COLUMNS.includes(body.column)) throw httpError(400, "Coluna inválida.");
        card.column = body.column;
        card.order = Date.now();
        card.updatedAt = nowIso();
      } else if (action === "deleteCard") {
        const card = state.cards.find((c) => c.id === body.cardId);
        if (!card) throw httpError(404, "Card não encontrado.");
        requireMember(state, card.teamId, user.id);
        state.cards = state.cards.filter((c) => c.id !== card.id);
      } else if (action === "addComment") {
        const card = state.cards.find((c) => c.id === body.cardId);
        if (!card) throw httpError(404, "Card não encontrado.");
        requireMember(state, card.teamId, user.id);
        const text = cleanText(body.text, 2000);
        if (!text) throw httpError(400, "Escreva o comentário antes de enviar.");
        card.comments.push({
          id: newId(),
          authorId: user.id,
          authorName: user.name,
          text,
          createdAt: nowIso(),
        });
        card.updatedAt = nowIso();
      } else if (action === "setAgileLesson") {
        setAgileLessonCompleted(user, body.lessonId, body.completed === true);
      } else if (action === "saveAgileQuiz") {
        saveAgileQuizResult(user, body.score, body.total);
      } else {
        throw httpError(400, "Ação não reconhecida.");
      }

      return bootstrapData(state, user);
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Algo deu errado. Tente de novo." },
      { status: error.status || 500 },
    );
  }
}
