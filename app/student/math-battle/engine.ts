import type { Question } from "./questions.ts";
import { banks } from "./banks/index.ts";
import { domains, topics, type Topic, type Skill } from "./topics.ts";
import { seconds } from "./rules.ts";

type Round = Question & { cpu: boolean; hinted?: boolean; response?: Response };
type Response = { correct: boolean; input: string; reason: "solve" | "reveal" | "timeout" };
type Game = {
  topic?: Topic;
  rounds: Round[];
  index: number;
  seconds: number;
  deadline: number | null;
  paused: number | null;
};
export type Match = {
  id: string;
  opponent?: string;
  revision: number;
  level: number;
  rival: number;
  finished_at: string | null;
  game: Game;
};
export type Settings = { level: number; rival: number; topic?: Topic };
export type Move = "hint" | "answer" | "reveal" | "pause" | "resume" | "next" | "timeout" | "finish";
export type Command = { id: string; revision: number; move: Move; input?: string };

export function shuffled<T>(items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Recent matches are newest first. Pick least recently played families and variants.
export function newGame({ level, rival, topic = "linear" }: Settings, recent: Match[], now: number): Game {
  const history = recent.filter(m => m.level === level).flatMap(m => m.game.rounds);
  const age = (test: (r: Round) => boolean) => {
    const i = history.findIndex(test);
    return i < 0 ? Infinity : i;
  };
  const cpu = shuffled([true, true, rival >= 1, rival >= 2, false]);
  // A mixed deck starts with four different domains, even when a teacher takes only three rounds.
  const skills: Skill[] = topic === "mixed" ? shuffled(domains).map(group => shuffled(group)[0]) : [topic];
  if (topic === "mixed") skills.push(shuffled(domains.flat().filter(skill=>!skills.includes(skill)))[0]);
  const items = skills.flatMap(skill => {
    const pool = Array.from({length:10},(_,i)=>banks[skill](level,i+3));
    const last = (family:number) => age(r=>r.id.startsWith(`${skill}-${level}-${family}-`));
    const families = shuffled(pool[0].map(q=>q.family)).sort((a,b)=>last(b)-last(a))
      .slice(0,topic === "mixed" ? 1 : 5);
    return shuffled(families).map(f=>{
      const item = shuffled(pool.map(set=>set[f])).sort((a,b)=>age(r=>r.id===b.id)-age(r=>r.id===a.id))[0];
      return {...item, family:topics.indexOf(skill)*10+f};
    });
  });
  const rounds = items.map((item,i) => {
    return { ...item, choices: item.choices && shuffled(item.choices), cpu: cpu[i] };
  });
  const duration = seconds[level - 1];
  return { topic, rounds, index: 0, seconds: duration, deadline: now + duration * 1000, paused: null };
}

export function assess(item: Question, raw: string) {
  if (item.choices) return item.choices.includes(raw) ? raw === item.answer : null;
  // The current numeric keys are integers. Compare finite decimals and fractions exactly.
  const value = raw.trim().replace("−", "-").replace(",", ".");
  if (value.length > 40) return null;
  const fraction = /^([+-]?\d+)\s*\/\s*(\d+)$/.exec(value);
  if (fraction) {
    const denominator = BigInt(fraction[2]);
    return denominator === BigInt(0) ? null : BigInt(fraction[1]) === BigInt(item.answer) * denominator;
  }
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)) return null;
  const [whole, decimals = ""] = value.split(".");
  return !/[1-9]/.test(decimals) && BigInt(whole.replace(/^[+-]?$/, "0")) === BigInt(item.answer);
}

export function play(game: Game, command: Pick<Command, "move" | "input">, now: number): Game | null {
  const { move, input = "" } = command;
  const g = structuredClone(game);
  const r = g.rounds[g.index];
  if (move === "finish") {
    // Keep the five-question deck private. Score only rounds already resolved.
    if (!r.response) g.index--;
    if (g.index < 0) return null;
    g.deadline = g.paused = null;
    return g;
  }
  if (g.paused !== null) {
    if (move !== "resume") return null;
    g.deadline = now + g.paused;
    g.paused = null;
  } else if (r.response) {
    if (move !== "next" || g.index === 4) return null;
    g.index++;
    g.deadline = now + g.seconds * 1000;
    return g;
  } else if (g.deadline !== null && now >= g.deadline) {
    r.response = { correct: false, input: "", reason: "timeout" };
  } else if (move === "pause") {
    g.paused = g.deadline === null ? 0 : g.deadline - now;
    g.deadline = null;
  } else if (move === "hint" && !r.hinted) {
    r.hinted = true;
  } else if (move === "reveal") {
    r.response = { correct: false, input: "", reason: "reveal" };
  } else if (move === "answer" && typeof input === "string") {
    const correct = assess(r, input);
    if (correct === null) return null;
    r.response = { input: input.trim(), correct, reason: "solve" };
  } else return null;
  if (r.response) g.deadline = null;
  return g;
}

export function view(match: Match) {
  const { id, revision, level, rival, game } = match;
  const { index, rounds, deadline, paused } = game;
  const current = rounds[index];
  const review = rounds.flatMap(r => r.response ? [{
    prompt: r.prompt, answer: r.answer, explanation: r.explanation,
    cpu: r.cpu, hinted: !!r.hinted, ...r.response,
  }] : []);
  const you = review.filter(r => r.correct).length;
  const cpu = review.filter(r => r.cpu).length;
  const yourHP = 100 - 20 * review.filter(r => !r.correct && r.cpu).length;
  const cpuHP = 100 - 20 * review.filter(r => r.correct && !r.cpu).length;
  return {
    id, revision, level, rival, topic:game.topic ?? "linear", index, deadline, serverTime: Date.now(), paused: paused !== null, seconds: game.seconds,
    review, you, cpu, yourHP, cpuHP, finished: !!match.finished_at,
    question: paused !== null || current.response ? null : {
      prompt: current.prompt, choices: current.choices, hint: current.hinted ? current.hint : null,
    },
  };
}

export function recommendation(matches: Match[], level: number, now: number) {
  const ids = new Set<string>(), families = new Set<number>(), games = new Set<string>();
  let correct = 0;
  for (const m of matches) {
    if (!m.finished_at || m.level !== level || Date.parse(m.finished_at) < now - 30 * 86400000) continue;
    for (const r of [...m.game.rounds].reverse()) {
      if (r.hinted || r.response?.reason !== "solve" || ids.has(r.id) || ids.size >= 10) continue;
      ids.add(r.id);
      families.add(r.family);
      games.add(m.id);
      if (r.response.correct) correct++;
    }
  }
  const ready = ids.size === 10 && families.size >= 5 && games.size >= 2;
  const change = !ready ? 0 : correct >= 8 ? 1 : correct <= 4 ? -1 : 0;
  return { level, suggested: Math.max(1, Math.min(5, level + change)), correct, count: ids.size, ready };
}

export function lobby(matches: Match[], now: number) {
  const topic = matches[0]?.game.topic ?? "linear";
  const byTopic = Object.fromEntries(topics.map(key => {
    const history = matches.filter(m => (m.game.topic ?? "linear") === key);
    return [key,recommendation(history,history[0]?.level ?? 2,now)];
  })) as Record<Topic,ReturnType<typeof recommendation>>;
  return {
    topic, byTopic, advice:byTopic[topic],
    history: matches.slice(0, 8).map(m => {
      const { you, cpu, review } = view(m);
      return { id: m.id, topic:m.game.topic ?? "linear", level: m.level, rival: m.rival, opponent: m.opponent, date: m.finished_at!, you, cpu, review };
    }),
  };
}

export type PublicMatch = ReturnType<typeof view>;
export type Lobby = ReturnType<typeof lobby>;
