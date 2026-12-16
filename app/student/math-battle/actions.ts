"use server";

import { battleStore } from "./store";
import { isTopic } from "./topics";
import { lobby, newGame, play, view, type Command, type Match, type Settings } from "./engine";

const blocked = { error: "Finish your exam before playing Math Battle." } as const;

export async function startMatch(settings: Settings) {
  const store = await battleStore();
  if (!store) return blocked;
  const { level, rival } = settings;
  if ((settings.topic !== undefined && !isTopic(settings.topic)) ||
      ![1,2,3,4,5].includes(level) || ![0,1,2].includes(rival)) {
    return { error: "Choose a level and opponent." } as const;
  }
  const current = await store.active();
  if (current) return { match: view(current) };
  const game = newGame(settings, await store.history(), Date.now());
  const { data, error } = await store.table().insert({ student_id: store.id, level, rival, game })
    .select().single();
  if (error?.code === "23505") {
    const existing = await store.active();
    if (existing) return { match: view(existing) };
  }
  if (error) throw new Error("Could not create match");
  return { match: view(data as Match) };
}

export async function discardMatch(id: string, revision: number) {
  const store = await battleStore();
  if (!store) return blocked;
  const current = await store.active();
  if (current) {
    if (current.id !== id || current.revision !== revision) {
      return { match: view(current) };
    }
    const { error } = await store.table().delete().eq("student_id", store.id)
      .eq("id", id).eq("revision", revision).is("finished_at", null);
    if (error) throw new Error("Could not leave match");
  }
  const remaining = await store.active();
  return { match: remaining ? view(remaining) : null };
}

export async function makeMove(command: Command) {
  const received = Date.now();
  const store = await battleStore();
  if (!store) return blocked;
  if (typeof command.id !== "string" || !Number.isSafeInteger(command.revision)) return { error: "Invalid match." } as const;
  const read = async () => {
    const { data, error } = await store.owned().eq("id", command.id).single();
    if (error) throw new Error("Match unavailable");
    return data as Match;
  };
  let match = await read();
  if (!match.finished_at && match.revision === command.revision) {
    // Count an answer at arrival, before the eligibility and ownership lookups.
    const game = play(match.game, command, command.move === "answer" ? received : Date.now());
    if (!game) return { error: command.move === "answer" ? "Choose an answer or enter a number or fraction." : "Refresh to check your round." } as const;
    const finished_at = command.move === "finish" || game.rounds[4].response ? new Date().toISOString() : null;
    // Compare revisions so two tabs or a retried request can never score a round twice.
    const { data, error } = await store.table().update({ game, revision: match.revision + 1, finished_at })
      .eq("student_id", store.id).eq("id", match.id).eq("revision", match.revision).select().maybeSingle();
    if (error) throw new Error("Could not save battle");
    match = data ? data as Match : await read();
  }
  return { match: view(match), lobby: match.finished_at ? lobby(await store.history(), Date.now()) : undefined };
}
