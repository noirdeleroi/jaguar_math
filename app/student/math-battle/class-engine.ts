import { assess, newGame, shuffled, type PublicMatch } from "./engine.ts";
import { rivals, seconds } from "./rules.ts";
import type { Question } from "./questions.ts";
import type { Player } from "./duel-engine.ts";
import { isTopic, type Topic } from "./topics.ts";

type Seat = {
  player: Player; teacherName?: string; position: number; level: number; answers: Record<number, { input: string; correct: boolean }>;
  peer?: string; cpu?: boolean[]; choices?: (string[] | null)[];
};
export type Classroom = {
  topic?: Topic;
  token: string; stage: "lobby" | "question" | "review" | "finished" | "closed";
  level: number; count: number; timed: boolean; index: number; starts: number; deadline: number | null;
  players: Record<string, Seat>; decks: Record<number, Question[]>;
};
export type Action = {
  topic?: Topic;
  action: "sync" | "open" | "join" | "leave" | "level" | "pair" | "shuffle" | "start" |
    "answer" | "reveal" | "next" | "close" | "finish";
  token?: string; index?: number; input?: string; student?: string; partner?: string;
  level?: number; count?: number;
};
const validLevel = (level?: number): level is number => !!level && [1,2,3,4,5].includes(level);

export function openClass({ level, count, topic = "linear" }: Action): Classroom {
  if (!isTopic(topic)) throw new RangeError("Choose a topic.");
  if (!validLevel(level) || (count !== 3 && count !== 5))
    throw new RangeError("Choose a level and round count.");
  return { token: crypto.randomUUID(), stage: "lobby", topic, level, count, timed: true, index: 0,
    players: {}, decks: {}, starts: 0, deadline: null };
}

function groups(s: Classroom) {
  const byLevel: Record<number,string[]> = {};
  for (const [id, p] of Object.entries(s.players).sort((a,b) => a[1].position - b[1].position)) {
    (byLevel[p.level] ??= []).push(id);
  }
  return byLevel;
}

function pairing(s: Classroom) {
  const pairs = new Map<string, string | undefined>();
  for (const ids of Object.values(groups(s))) {
    ids.forEach((id,i) => pairs.set(id, ids[i ^ 1]));
  }
  return pairs;
}

function begin(s: Classroom, now: number) {
  s.stage = "question";
  s.starts = now + 2000;
  s.deadline = s.starts + duration(s) * 1000;
}

function duration(s: Classroom) {
  return Math.max(...Object.values(s.players).map(p => seconds[p.level-1]), 0) || seconds[s.level-1];
}

// Older teacher-paced sessions can still be open during a deployment.
function deadline(s: Classroom) {
  return s.stage === "question" ? s.deadline ?? s.starts + duration(s) * 1000 : null;
}

export function readyToReveal(s: Classroom, now: number) {
  return s.stage === "question" && (now >= deadline(s)! ||
    Object.values(s.players).every(p => !!p.answers[s.index]));
}

export function editClass(state: Classroom, cmd: Action, now: number): Classroom {
  if (state.token !== cmd.token || state.index !== cmd.index) throw new RangeError("This round has changed. Refresh the session.");
  const s = structuredClone(state);
  const { action, student, partner, level } = cmd;
  const player = student && Object.hasOwn(s.players,student) ? s.players[student] : null;
  if (action === "close" && s.stage !== "finished") {
    s.stage = "closed";
    s.players = {};
    s.decks = {};
  } else if (s.stage === "lobby") {
    if (action === "level" && player && validLevel(level)) player.level = level;
    else if (action === "shuffle") {
      shuffled(Object.values(s.players)).forEach((p,i) => p.position = i);
    } else if (action === "pair" && player && student && partner && partner !== student) {
      const ids = groups(s)[player.level];
      const i = ids.indexOf(student);
      const target = ids.indexOf(partner);
      if (target < 0) throw new RangeError("Choose a classmate at the same level.");
      const swap = (i ^ 1) < ids.length ? ids[i ^ 1] : ids[target ^ 1];
      const other = s.players[swap];
      const chosen = s.players[(i ^ 1) < ids.length ? partner : student];
      [other.position, chosen.position] = [chosen.position, other.position];
    } else if (action === "start" && Object.keys(s.players).length) {
      for (const key of Object.keys(groups(s))) {
        const level = Number(key);
        s.decks[level] = newGame({topic:s.topic,level, rival:1}, [], now).rounds.slice(0,s.count);
      }
      for (const [id, peer] of pairing(s)) {
        const p = s.players[id];
        p.peer = peer;
        if (!peer) p.cpu = shuffled(s.count === 3 ? [true,true,false] : [true,true,true,false,false]);
        p.choices = s.decks[p.level].map(q => q.choices ? shuffled(q.choices) : null);
      }
      begin(s,now);
    } else throw new RangeError("Check the roster before starting.");
  } else if (action === "finish" && (s.stage === "question" || s.stage === "review")) {
    s.stage = "finished";
    s.count = s.index + 1;
    s.deadline = null;
    for (const key of Object.keys(s.decks)) s.decks[Number(key)].length = s.count;
  } else if (action === "reveal" && s.stage === "question" && now >= s.starts) {
    s.stage = s.index + 1 === s.count ? "finished" : "review";
    s.deadline = null;
  } else if (action === "next" && s.stage === "review") {
    s.index++;
    begin(s,now);
  } else throw new RangeError("This action is no longer available.");
  return s;
}

export function gradeClass(s: Classroom, id: string, cmd: Action, now: number) {
  const p = s.players[id];
  if (!p || s.stage !== "question" || cmd.token !== s.token || cmd.index !== s.index ||
      now < s.starts || now >= deadline(s)! || p.answers[s.index]) return null;
  const input = cmd.input;
  if (typeof input !== "string") throw new RangeError("Enter your answer.");
  const correct = assess(s.decks[p.level][s.index],input);
  if (correct === null) throw new RangeError("Choose an option or enter a number or fraction.");
  return { input:input.trim(), correct };
}

const cpu: Player = { name:"Luna · CPU", avatar:rivals[1], inventory:{ gifts:{}, worn:[], equipped:null } };
function status(s: Classroom, now: number) {
  const players = Object.values(s.players);
  return { token:s.token, topic:s.topic ?? "linear", stage:s.stage, count:s.count, index:s.index, starts:s.starts, deadline:deadline(s), now,
    total:players.length, seconds:duration(s),
    submitted:players.filter(p=>p.answers[s.index]).length };
}
function completed(s: Classroom) {
  return s.index + Number(s.stage === "review" || s.stage === "finished");
}

export function classStudent(s: Classroom, id: string, now: number) {
  const p = s.players[id];
  const deck = p && s.decks[p.level];
  const peer = p?.peer ? s.players[p.peer] : null;
  const review: PublicMatch["review"] = (deck ?? []).slice(0,completed(s)).map((q,i) => {
    const a = p.answers[i];
    return { prompt:q.prompt, answer:q.answer, explanation:q.explanation, correct:!!a?.correct, input:a?.input ?? "",
      reason:a ? "solve" : "timeout", hinted:false, cpu:!!(peer ? peer.answers[i]?.correct : p.cpu?.[i]) };
  });
  const locked = !!p?.answers[s.index];
  const open = deck && s.stage === "question" && now >= s.starts && !locked;
  return { ...status(s,now), joined:!!p, level:p?.level ?? s.level, you:p?.player, peer:deck ? peer?.player ?? cpu : undefined,
    review, locked, opponentLocked:!!peer?.answers[s.index],
    question:open ? {prompt:deck[s.index].prompt,choices:p.choices?.[s.index] ?? undefined} : null,
    myScore:review.filter(r=>r.correct).length, theirScore:review.filter(r=>r.cpu).length,
    myHP:100-20*review.filter(r=>!r.correct && r.cpu).length,
    theirHP:100-20*review.filter(r=>r.correct && !r.cpu).length };
}

export function classTeacher(s: Classroom, now: number, projector = false) {
  const students = Object.values(s.players);
  const results = Array.from({length:completed(s)},(_,i) => {
    const correct = students.filter(p=>p.answers[i]?.correct).length;
    const answered = students.filter(p=>p.answers[i]).length;
    return { correct:students.length >= 3 ? correct : null, answered };
  });
  const roster = !projector && s.stage === "lobby" ? [...pairing(s)].map(([id,peer]) => ({
    id, peer, name:s.players[id].teacherName ?? s.players[id].player.name, level:s.players[id].level,
  })) : [];
  const review = projector ? [] : Object.entries(groups(s)).flatMap(([key,ids]) =>
    (s.decks[Number(key)] ?? []).slice(0,completed(s)).map((q,i) => ({
      level:Number(key), round:i+1, prompt:q.prompt, answer:q.answer, explanation:q.explanation, total:ids.length,
      correct:ids.length >= 3 ? ids.filter(id=>s.players[id].answers[i]?.correct).length : null,
      answered:ids.length >= 3 ? ids.filter(id=>s.players[id].answers[i]).length : null,
    })));
  return { ...status(s,now), level:s.level, results, roster, review };
}
export type StudentRoom = ReturnType<typeof classStudent>;
export type TeacherRoom = ReturnType<typeof classTeacher>;
