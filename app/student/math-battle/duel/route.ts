import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { recentMatches } from "../store";
import { isTopic } from "../topics";
import type { Match } from "../engine";
import { invitation, publicDuel, transition, type Intent, type Room } from "../duel-engine";

function error(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  if (request.headers.get("content-type") !== "application/json" ||
      request.headers.get("sec-fetch-site") === "cross-site") return error("Invalid request.", 403);
  const body = await request.text();
  if (body.length > 1024) return error("Invalid request.");
  let intent: Intent;
  try { intent = JSON.parse(body); } catch { return error("Invalid request."); }
  if (!intent || !["sync","join","off","invite","accept","counter","ready","answer","next","leave","rematch","react"].includes(intent.action)) {
    return error("Invalid action.");
  }
  const inviting = intent.action === "invite";
  if (inviting && ((intent.topic !== undefined && !isTopic(intent.topic)) ||
      typeof intent.peer !== "string" || !/^[0-9a-f-]{36}$/.test(intent.peer) ||
      ![1,2,3,4,5].includes(intent.level ?? 0) || typeof intent.timed !== "boolean")) {
    return error("Choose a classmate, level and timer.");
  }
  const client = await createClient();
  const { data: claims, error: authError } = await client.auth.getClaims();
  if (authError || !claims?.claims.sub) return error("Sign in again to play.", 401);
  const id = claims.claims.sub;
  const db = createAdminClient();
  try {
    // Reapply simultaneous moves to the latest version, never to a later question.
    for (let attempt = 0; attempt < 4; attempt++) {
      const op = attempt ? "sync" : ["join","invite","off"].includes(intent.action) ? intent.action : "sync";
      const { data, error: syncError } = await db.rpc("math_duel_sync", {
        p_student: id, p_op: op, p_peer: inviting ? intent.peer : null,
        p_initial: inviting ? invitation(intent.level!, intent.timed!, Date.now(), intent.topic) : null,
      });
      if (syncError) throw syncError;
      if (data.error) return error(data.error);
      if (!data.id) return Response.json(data);
      const room = data as Room;
      const needsDeck = room.state.token === intent.token &&
        ((intent.action === "accept" && room.state.stage === "invite") ||
         (intent.action === "rematch" && room.state.stage === "finished" && room.state.flags[1-room.side]));
      let recent: Match[] = [];
      if (needsDeck) {
        const { data: ids, error: lookupError } = await db.from("math_duels").select("host,guest").eq("id",room.id).single();
        if (lookupError) throw lookupError;
        const [a,b] = await Promise.all([recentMatches(db,ids.host), recentMatches(db,ids.guest)]);
        recent = [...a,...b].sort((x,y) => Date.parse(y.finished_at!) - Date.parse(x.finished_at!));
      }
      const next = transition(room, intent, recent);
      if (next) {
        const { data: saved, error: saveError } = await db.rpc("math_duel_commit", {
          p_student: id, p_id: room.id, p_revision: room.revision, p_state: next,
        });
        if (saveError) throw saveError;
        if (!saved || next.stage === "closed") continue;
        room.state = next;
      }
      return Response.json({ online: true, duel: publicDuel(room) });
    }
    return error("The duel changed. Check the round and retry.", 409);
  } catch (e) {
    if (e instanceof RangeError) return error(e.message);
    console.error("Duel request failed", (e as {code?: string}).code);
    return error("Couldn’t sync the duel. Reconnecting…", 503);
  }
}
