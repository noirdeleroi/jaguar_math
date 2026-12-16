import { SAT_DOMAINS } from "./sat-progress.ts";

type Counts = { total: number; correct: number };
type Attempt = { id: string; ok: boolean; age: number };
export type ReadinessGroup = Counts & {
  topic: string;
  difficulty: number;
  source: "practice" | "quiz" | "mock" | "class";
  age: number;
  earned: number;
};
export type ReadinessData = {
  studentId: string;
  today: string;
  groups: ReadinessGroup[];
  runs?: Record<string, Attempt[]>;
  activity: (Counts & { age: number })[];
  mocks: (Counts & { id: string; day: string; skipped: number })[];
  mockCount: number;
};

const sourceWeight = { practice: 1, quiz: 1.25, mock: 2, class: 1 };

function totals(rows: Counts[]) {
  let total = 0, correct = 0;
  for (const row of rows) {
    total += row.total;
    correct += row.correct;
  }
  return { total, correct, accuracy: total ? Math.round(100 * correct / total) : null };
}

// Ordered newest first. A repeated question cannot fill two places in a run.
export function streak(answers: Attempt[]) {
  const seen = new Set<string>();
  for (const answer of answers) {
    if (!answer.ok || seen.has(answer.id) || answer.age > 14) break;
    seen.add(answer.id);
    if (seen.size === 5) break;
  }
  return seen.size;
}

// Separate the value of a hit from the cost of a miss on different levels.
// Two extra units in the denominator keep a lucky first hit from mastering a topic.
function estimate(rows: ReadinessGroup[], answers: Attempt[]) {
  let hits = 0, misses = 0, standard = 0, hard = 0, recent = 0;
  for (const row of rows) {
    const freshness = 2 ** (-row.age / 60);
    const weight = freshness * sourceWeight[row.source];
    const level = Math.sign(row.difficulty - 3);
    hits += weight * row.earned * (1 + level * 0.25);
    misses += weight * (row.total - row.earned) * (1 - level * 0.25);
    if (level >= 0) standard += freshness * row.earned;
    if (level > 0) hard += freshness * row.earned;
    recent += freshness * row.total;
  }
  // Easy-only drilling cannot demonstrate the full range of difficulty.
  const range = 75 + 15 * Math.min(1, standard / 3) + 10 * Math.min(1, hard / 2);
  const base = range * hits / (hits + misses + 2);
  // Move quickly toward the demonstrated difficulty ceiling. Let a strong run
  // fade over time and over the next few attempts instead of erasing it at once.
  const run = streak(answers);
  const offset = answers.findIndex((_, i) => streak(answers.slice(i)) === 5);
  const boost = offset < 0 ? 0 : 0.65 * 0.65 ** offset * 2 ** (-answers[offset].age / 7);
  return { readiness: base + (range - base) * boost, recent, streak: run };
}

export const roundedReadiness = (value: number) => Math.round(value * 10) / 10;

export function buildReadiness(data: ReadinessData) {
  const domains = SAT_DOMAINS.map(domain => {
    const topics = domain.topics.map(topic => {
      // Classroom mappings split nonlinear equations and systems. The bank
      // combines them, and uses the original taxonomy's capitalization.
      const skill = topic.mappingTopics.length === 1 ? topic.mappingTopics[0] : topic.name;
      const rows = data.groups.filter(g => g.topic === skill || topic.mappingTopics.includes(g.topic));
      return { skill, ...totals(rows), ...estimate(rows, data.runs?.[skill] ?? []) };
    });
    return {
      name: domain.name, weight: domain.weight, topics,
      covered: topics.filter(t => t.total).length,
      readiness: topics.reduce((sum, t) => sum + t.readiness, 0) / topics.length,
      ...totals(topics),
    };
  });
  const topics = domains.flatMap(d => d.topics);
  const covered = topics.filter(t => t.total).length;
  const supported = topics.filter(t => t.recent >= 5).length;
  const readiness = roundedReadiness(domains.reduce((sum, d) => sum + d.weight * d.readiness, 0));
  const week = Array.from({ length: 7 }, (_, i) => {
    const day = new Date(data.today + "T12:00:00Z");
    day.setUTCDate(day.getUTCDate() + i - 6);
    return { day: day.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" }),
      ...totals(data.activity.filter(r => r.age === 6 - i)) };
  });
  const previous = totals(data.activity.filter(r => r.age >= 7 && r.age < 14));
  const current = totals(week);
  const levels = ["Easy", "Medium", "Hard"].map((name, i) => ({
    name, ...totals(data.groups.filter(g => Math.sign(g.difficulty - 3) === i - 1)),
  }));
  // Favor weak spots with actual misses, then uncover new topics. Break ties
  // by the topic's contribution to Math so the practice link is stable.
  const ranked = domains.flatMap(d => d.topics.map(t => ({
    ...t, priority: (100 - t.readiness) * d.weight / d.topics.length,
  }))).sort((a, b) => b.priority - a.priority);
  const available = ranked.filter(t => t.streak < 5);
  const focus = available.find(t => t.total > t.correct && t.readiness < 60)
    ?? available.find(t => !t.total) ?? available[0] ?? ranked[0];

  return {
    readiness, domains, covered, supported, topicCount: topics.length, ...totals(topics),
    levels, week, previous, current, focus, mocks: data.mocks, mockCount: data.mockCount,
  };
}

export type Readiness = ReturnType<typeof buildReadiness>;
