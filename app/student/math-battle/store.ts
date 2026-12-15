import "server-only";
import { requireStudent } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { lobby, view, type Match } from "./engine";

export async function battleStore() {
  const { id } = await requireStudent();
  const db = createAdminClient();
  const now = new Date().toISOString();
  const { data, error } = await db.from("attempts")
    .select("id, assignments!inner(exam_mode,status)")
    .eq("student_id", id).eq("status", "in_progress")
    .eq("assignments.exam_mode", true).eq("assignments.status", "published")
    .or(`expires_at.is.null,expires_at.gt.${now}`).limit(1);
  if (error) throw new Error("Could not check exam status");
  if (data.length) return null;
  const table = () => db.from("math_battles");
  const owned = () => table().select("id, revision, level, rival, game, finished_at").eq("student_id", id);
  async function history() {
    const { data, error } = await owned().not("finished_at", "is", null)
      .order("finished_at", { ascending: false }).limit(50);
    if (error) throw new Error("Could not load battle history");
    return data as Match[];
  }
  async function active() {
    const { data, error } = await owned().is("finished_at", null).maybeSingle();
    if (error) throw new Error("Could not load active match");
    return data as Match | null;
  }
  return { table, owned, history, active, id };
}

export async function initialBattle() {
  const store = await battleStore();
  if (!store) return null;
  const [matches, current] = await Promise.all([store.history(), store.active()]);
  return { lobby: lobby(matches, Date.now()), match: current ? view(current) : null };
}
