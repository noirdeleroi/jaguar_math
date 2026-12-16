import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  classStudent, classTeacher, editClass, gradeClass, openClass, readyToReveal,
  type Action, type Classroom,
} from "@/app/student/math-battle/class-engine";

type Room = { state: Classroom | null; teacher: boolean; revision: number; now: number; saved: boolean };
type RequestBody = Action & { classId: string; projector?: boolean; revision?: number };
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const fail = (error:string, status = 400) => Response.json({error},{status});

export async function POST(request: Request) {
  if (request.headers.get("content-type") !== "application/json" || request.headers.get("sec-fetch-site") === "cross-site")
    return fail("Invalid request.",403);
  const raw = await request.text();
  if (raw.length > 1500) return fail("Invalid request.");
  let cmd: RequestBody;
  try { cmd = JSON.parse(raw); } catch { return fail("Invalid request."); }
  if (!cmd || typeof cmd.classId !== "string" || !uuid.test(cmd.classId) ||
      (cmd.token !== undefined && (typeof cmd.token !== "string" || !uuid.test(cmd.token))) ||
      !["sync","join","leave","open","level","pair","shuffle","start","answer","reveal","next","close","finish"].includes(cmd.action))
    return fail("Invalid action.");

  const client = await createClient();
  const { data:claims } = await client.auth.getClaims();
  const id = claims?.claims.sub;
  if (!id) return fail("Sign in again to play.",401);
  const db = createAdminClient();
  async function call(op:string, patch?:unknown, current?:Room): Promise<Room> {
    const {data,error} = await db.rpc("class_battle_sync", {
      p_actor:id, p_class:cmd.classId, p_op:op, p_data:patch ?? null,
      p_token:current?.state?.token ?? cmd.token ?? null, p_revision:current?.revision ?? null,
      p_index:current?.state?.index ?? null,
    });
    if (error) throw error;
    return data;
  }
  try {
    const action = cmd.action;
    const direct = action === "join" || action === "leave" || action === "open";
    let room = await call(direct ? action : "sync", action === "open" ? openClass(cmd) : undefined);
    if (!room.teacher && !["sync","join","leave","answer"].includes(action)) return fail("Teacher only.",403);
    if (room.teacher && ["join","leave","answer"].includes(action)) return fail("Students only.",403);
    if (room.state && !direct && action !== "sync") {
      if (action === "answer") {
        const answer = gradeClass(room.state,id,cmd,room.now);
        if (answer) room = await call("answer",answer,room);
      } else {
        if (action === "start" && cmd.revision !== room.revision)
          return fail("The roster changed. Check the pairs before starting.",409);
        const next = editClass(room.state,cmd,room.now);
        const updated = await call("save",next,room);
        if (!updated.saved)
          return fail("The class changed. Check the session and retry.",409);
        room = updated;
      }
    }
    // Only one racing poll can reveal a given round. Other callers get its saved result.
    if (room.state && readyToReveal(room.state,room.now)) {
      const {token,index} = room.state;
      room = await call("reveal",editClass(room.state,{action:"reveal",token,index},room.now),room);
    }
    if (!room.state || room.state.stage === "closed") return Response.json({room:null,token:room.state?.token});
    return Response.json(room.teacher
      ? {room:classTeacher(room.state,room.now,cmd.projector === true),revision:room.revision}
      : {room:classStudent(room.state,id,room.now)});
  } catch (error) {
    if (error instanceof RangeError) return fail(error.message);
    const code = (error as {code?:string}).code;
    if (code === "42501") return fail("Class unavailable. Check your enrollment or finish your exam.",403);
    console.error("Class battle sync failed",code);
    return fail("Class sync interrupted. Please retry.",503);
  }
}
