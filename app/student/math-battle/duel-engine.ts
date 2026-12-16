import type { Avatar } from "../avatar/catalog.ts";
import type { Inventory } from "../streak/rewards.ts";
import { assess, newGame, shuffled, view, type Match } from "./engine.ts";
import type { Question } from "./questions.ts";
import type { Topic } from "./topics.ts";
import { examples } from "./examples.ts";
import { seconds } from "./rules.ts";

export type Player = { name: string; avatar: Avatar; inventory: Inventory; crowned?: boolean };
export type Peer = { ticket: string; className: string; player: Player };
type Side = 0 | 1;
type Pair<T> = [T, T];
type Answer = { input: string; correct: boolean; reason: "solve" | "timeout" };
type Round = Question & { guestChoices?: string[]; answers: Pair<Answer | null> };
type Reaction = "Good game!" | "Nice solve!";
type Stage = "invite" | "ready" | "question" | "review" | "finished" | "closed";
export type Duel = {
  topic?: Topic;
  players: Pair<Player>; token: string; level: number; timed: boolean; stage: Stage;
  proposer: Side; expires: number; flags: Pair<boolean>; rounds: Round[]; index: number;
  starts: number; deadline: number | null; usedPause: Pair<boolean>;
  pause: { side: Side; since: number } | null;
  notice?: string;
  reactions?: Pair<Reaction | null>;
};
export type Room = {
  id: string; revision: number; now: number; otherSeen: number; previousSeen: number;
  side: Side; state: Duel;
};
export type Intent = {
  topic?: Topic;
  action: "sync" | "join" | "off" | "invite" | "accept" | "counter" | "ready" | "answer" | "next" | "leave" | "rematch" | "react";
  reaction?: Reaction;
  peer?: string; level?: number; token?: string; index?: number; input?: string;
};

export function invitation(level: number, now: number, topic:Topic = "linear") {
  return {
    token: crypto.randomUUID(), stage: "invite", topic, level, timed: true, expires: now + 60000,
    proposer: 0, index: 0, flags: [false, false], rounds: [], starts: 0, deadline: null,
    usedPause: [false, false], pause: null,
  } satisfies Omit<Duel, "players">;
}

// Build a single-player history record without the classmate's submitted values.
export function personalMatch(d: Duel, side: Side, finished: string | null): Match {
  const rounds = d.rounds.map(({ answers, guestChoices, ...q }) => {
    const revealed = !!answers[0] && !!answers[1];
    return { ...q, choices: side === 1 && guestChoices ? guestChoices : q.choices,
      cpu: revealed && !!answers[1-side]?.correct, response: revealed ? answers[side]! : undefined };
  });
  return {
    id: d.token, revision: 0, level: d.level, rival: -1, opponent: d.players[1-side].name,
    finished_at: finished, game: { topic:d.topic, rounds, index: d.index, deadline: d.deadline, paused: null,
      seconds: seconds[d.level-1] },
  };
}

function deal(d: Duel, recent: Match[]) {
  const game = newGame({ topic:d.topic, level: d.level, rival: 0 }, recent, 0);
  d.rounds = game.rounds.map(({ id, prompt, family, answer, explanation, choices, hint }) => {
    const guestChoices = choices && shuffled(choices);
    if (guestChoices?.every((option, i) => option === choices?.[i])) guestChoices.reverse();
    return { id, prompt, family, answer, explanation, choices, guestChoices, hint, answers: [null, null] };
  });
  d.stage = "ready";
  d.flags = [false, false];
}

function startRound(d: Duel, now: number) {
  d.starts = now + 2000;
  d.deadline = d.starts + seconds[d.level-1] * 1000;
  d.stage = "question";
  d.flags = [false, false];
}

function close(d: Duel, notice: string) {
  d.stage = "closed";
  d.notice = notice;
  return d;
}

function reveal(d: Duel) {
  d.stage = d.index === 4 ? "finished" : "review";
  d.deadline = null;
  d.flags = [false, false];
}

// Null means read only. Every persisted transition is guarded by the room revision.
export function transition(room: Room, intent: Intent, recent: Match[] = []): Duel | null {
  const { side, now, otherSeen, previousSeen } = room;
  const d = structuredClone(room.state);
  const opponent: Side = side === 0 ? 1 : 0;
  const action = intent.token === d.token && intent.index === d.index ? intent.action : "sync";
  if (action === "leave") return close(d, d.stage === "finished" ? "Duel complete. Review it in Recent battles." :
    d.stage === "invite" ? "Invitation closed." : "Duel ended early. No result recorded.");
  if (d.stage === "invite") {
    if (now >= d.expires) return close(d, "Invitation expired.");
    if (side === d.proposer) return null;
    if (action === "counter" && intent.level && [1,2,3,4,5].includes(intent.level)) {
      d.level = intent.level;
      d.proposer = side;
      d.token = crypto.randomUUID();
      return d;
    }
    if (action !== "accept") return null;
    deal(d, recent);
    return d;
  }
  if (d.stage === "finished") {
    if (action === "react" && !d.reactions?.[side] &&
        (intent.reaction === "Good game!" || intent.reaction === "Nice solve!")) {
      d.reactions ??= [null, null];
      d.reactions[side] = intent.reaction;
      return d;
    }
    if (action !== "rematch" || d.flags[side]) return null;
    d.flags[side] = true;
    if (d.flags[opponent]) {
      const fresh: Duel = { ...invitation(d.level, now, d.topic), players: d.players };
      deal(fresh, [personalMatch(d, side, null), ...recent]);
      return fresh;
    }
    return d;
  }
  if (d.stage === "question" && d.deadline === null) {
    d.deadline = now + seconds[d.level-1] * 1000;
    d.timed = true;
    return d;
  }
  const silent: Side = previousSeen < otherSeen ? side : opponent;
  const stale = Math.min(previousSeen, otherSeen);
  if (now - stale >= 40000 || (d.pause && now - d.pause.since >= 30000)) {
    return close(d, "Connection lost. No result recorded.");
  }
  if (d.pause) {
    if (now - otherSeen >= 10000) return null;
    const drift = now - d.pause.since;
    if (d.deadline !== null) d.deadline += drift;
    d.starts += drift;
    d.pause = null;
    return d;
  }
  if (now - stale >= 10000 && d.stage !== "ready" && (!d.deadline || stale + 10000 < d.deadline)) {
    if (d.usedPause[silent]) return close(d, "Connection lost again. No result recorded.");
    d.usedPause[silent] = true;
    d.pause = { side: silent, since: stale + 10000 };
    return d;
  }
  if (d.stage === "ready" || d.stage === "review") {
    if (action !== (d.stage === "ready" ? "ready" : "next") || d.flags[side]) return null;
    d.flags[side] = true;
    if (d.flags[opponent]) {
      if (d.stage === "review") d.index++;
      startRound(d, now);
    }
    return d;
  }
  if (d.stage !== "question" || now < d.starts) return null;
  const round = d.rounds[d.index];
  if (d.deadline !== null && now >= d.deadline) {
    for (const i of [0, 1]) round.answers[i] ??= { correct: false, input: "", reason: "timeout" };
  } else {
    if (action !== "answer" || round.answers[side]) return null;
    const raw = intent.input;
    const correct = typeof raw === "string" ? assess(round, raw) : null;
    if (correct === null || typeof raw !== "string") throw new RangeError("Choose an option or enter a number or fraction.");
    round.answers[side] = { correct, input: raw.trim(), reason: "solve" };
  }
  if (round.answers[0] && round.answers[1]) reveal(d);
  return d;
}

export function publicDuel({ state: d, side, now }: Room) {
  const other = 1-side;
  const round = d.rounds[d.index];
  const mine = round?.answers[side];
  const result = d.rounds.length ? view(personalMatch(d, side, d.stage === "finished" ? new Date(now).toISOString() : null)) : null;
  const open = d.stage === "question" && !d.pause && now >= d.starts;
  const question = open && !mine && result?.question ? {
    prompt: result.question.prompt, choices: result.question.choices,
  } : null;
  return {
    stage: d.stage, topic:d.topic ?? "linear", level: d.level, timed: d.timed, token: d.token, index: d.index, now,
    sample: d.stage === "invite" ? examples(d.topic ?? "linear")[d.level-1].prompt : undefined,
    you: d.players[side], peer: d.players[other], proposed: d.proposer === side,
    myReaction: d.reactions?.[side], peerReaction: d.reactions?.[other],
    expires: d.expires, starts: d.starts, deadline: d.deadline,
    pausedUntil: d.pause ? d.pause.since + 30000 : null, myFlag: d.flags[side], peerFlag: d.flags[other],
    locked: !!mine, opponentLocked: !!round?.answers[other], question,
    review: result?.review ?? [], myScore: result?.you ?? 0, theirScore: result?.cpu ?? 0,
    myHP: result?.yourHP ?? 100, theirHP: result?.cpuHP ?? 100,
  };
}
export type DuelView = ReturnType<typeof publicDuel>;
export type Session = { online: boolean; notice?: string; roster?: Peer[]; duel?: DuelView };
