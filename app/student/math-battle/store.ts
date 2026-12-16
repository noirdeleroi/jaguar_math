import "server-only";
import { requireStudent } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { seconds } from "./rules";
import { lobby, view, type Match } from "./engine";
import { personalMatch, type Duel } from "./duel-engine";

export async function recentMatches(db: ReturnType<typeof createAdminClient>, id: string) {
  const [solo, duels] = await Promise.all([
    db.from("math_battles").select("id, revision, level, rival, game, finished_at")
      .eq("student_id", id).not("finished_at", "is", null).order("finished_at", { ascending: false }).limit(50),
    db.from("math_duel_results").select("host, state, finished_at")
      .or(`host.eq.${id},guest.eq.${id}`).order("finished_at", { ascending: false }).limit(50),
  ]);
  if (solo.error || duels.error) throw new Error("Could not load battle history");
  const live = duels.data.map(m => personalMatch(m.state as Duel, m.host === id ? 0 : 1, m.finished_at));
  return [...solo.data as Match[], ...live].sort((a,b) =>
    Date.parse(b.finished_at!) - Date.parse(a.finished_at!)).slice(0, 50);
}

export async function battleStore() {
  const { id } = await requireStudent();
  const db = createAdminClient();
  const { data: eligible, error } = await db.rpc("math_battle_eligible", { p_student: id });
  if (error) throw new Error("Could not check exam status");
  if (!eligible) return null;
  const table = () => db.from("math_battles");
  const owned = () => table().select("id, revision, level, rival, game, finished_at").eq("student_id", id);
  async function history() {
    return recentMatches(db, id);
  }
  async function active() {
    const { data, error } = await owned().is("finished_at", null).maybeSingle();
    if (error) throw new Error("Could not load active match");
    const match = data as Match | null;
    if (!match) return null;
    const game = match.game;
    const limit = seconds[match.level - 1];
    // Repair old untimed games and rounds whose deadline was cleared on "next".
    const missing = !game.rounds[game.index].response && game.paused === null && !game.deadline;
    if (game.seconds === limit && !missing) return match;
    const ms = limit * 1000;
    if (game.paused !== null) game.paused = game.seconds ? Math.min(game.paused, ms) : ms;
    else if (missing || game.deadline) game.deadline = Math.min(game.deadline ?? Infinity, Date.now() + ms);
    game.seconds = limit;
    const saved = await table().update({game, revision:match.revision+1}).eq("student_id",id)
      .eq("id",match.id).eq("revision",match.revision).is("finished_at",null).select().maybeSingle();
    if (saved.error) throw new Error("Could not restore the battle clock");
    if (saved.data) return saved.data as Match;
    const latest = await owned().is("finished_at",null).maybeSingle();
    if (latest.error) throw new Error("Could not reload battle");
    return latest.data as Match | null;
  }
  return { table, owned, history, active, id };
}

export async function initialBattle() {
  const store = await battleStore();
  if (!store) return null;
  const [matches, current] = await Promise.all([store.history(), store.active()]);
  return { lobby: lobby(matches, Date.now()), match: current ? view(current) : null };
}
