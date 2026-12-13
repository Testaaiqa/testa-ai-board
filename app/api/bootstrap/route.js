import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  bootstrapData,
  findSessionUser,
  readState,
  storageMode,
} from "../../../lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const token = (await cookies()).get(SESSION_COOKIE)?.value;
    const state = await readState();
    const user = findSessionUser(state, token);
    if (!user) {
      return NextResponse.json({ user: null, teams: [], cards: [], agileProgress: null, storage: storageMode() });
    }
    return NextResponse.json(bootstrapData(state, user));
  } catch (error) {
    return NextResponse.json(
      { error: "Não foi possível carregar a plataforma agora. Tente de novo." },
      { status: 500 },
    );
  }
}
