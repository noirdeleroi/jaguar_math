export const studyPath = "/student/study";
export const modes = {
  daily: "Today’s practice",
  learn: "Chapter practice",
  study: "Custom practice",
  quiz: "Custom quiz",
  review: "Review mistakes",
  similar: "Similar question",
  mock: "Math mock",
};
export type Mode = keyof typeof modes;
export type Item = {
  id: string;
  code: string;
  domain: string;
  skill: string;
  difficulty: number;
  type: string;
  collections: string[];
  graph: boolean;
};
export type Evidence = Pick<Item, "code" | "id" | "skill"> & {
  at: string;
  ok: boolean;
  reason: string | null;
  saved: boolean;
};
export type Recent = {
  id: string;
  mode: Mode;
  total: number;
  answered: number;
  correct: number;
  updated: string;
  finished: string | null;
  deadline: string | null;
};
export type History = { recent: Recent[]; events: Evidence[] };
export type Preferences = {
  mode: Mode;
  count: number;
  topics?: string[];
  level?: number;
  type?: string;
  history?: string;
  graph?: boolean;
  source?: string;
  minutes?: number;
  parent?: string;
};

export function family(code: string) {
  return code.replace(/^(JMSAT-\d{8}G?-[A-Z]\d+-\d+)-\d{2}$/, "$1");
}

const day = 86400000;
const intervals = [1, 3, 7, 14];
export function progress(events: Evidence[], now: number) {
  const stats = new Map<string, { skill: string; tries: number; correct: number }>();
  const pending = new Map<
    string,
    { skill: string; due: number; step: number; reason: string; id: string; singleton: boolean }
  >();
  for (const e of events) {
    const row = stats.get(e.skill) ?? { skill: e.skill, tries: 0, correct: 0 };
    row.tries++;
    if (e.ok && !e.reason) row.correct++;
    stats.set(e.skill, row);
    const at = Date.parse(e.at);
    // The initial pilot contains singletons. A fresh problem on the same skill
    // can advance those reviews when there is no generated family to revisit.
    let key = family(e.code);
    if (e.ok && !e.reason && !pending.has(key)) {
      for (const [code, r] of pending) {
        if (r.singleton && r.skill === e.skill && at >= r.due && e.id !== r.id) {
          key = code;
          break;
        }
      }
    }
    const last = pending.get(key);
    if (!e.ok || e.reason) {
      pending.set(key, {
        skill: e.skill,
        due: at + day,
        step: 0,
        reason: e.reason || "Missed",
        id: e.id,
        singleton: key === e.code,
      });
    } else if (last && at >= last.due && e.id !== last.id) {
      const step = last.step + 1;
      if (step === intervals.length) pending.delete(key);
      else pending.set(key, { ...last, step, due: at + intervals[step] * day, id: e.id });
    }
  }
  const skills = [...stats.values()].sort((a, b) => a.correct / a.tries - b.correct / b.tries);
  const reviews = [...pending].sort((a, b) => a[1].due - b[1].due);
  return { skills, reviews, due: reviews.filter(([, v]) => v.due <= now) };
}

function rounds(items: Item[], group: (item: Item) => string) {
  const times = new Map<string, number>();
  return items
    .map((item) => {
      const key = group(item);
      const order = times.get(key) ?? 0;
      times.set(key, order + 1);
      return { item, order };
    })
    .sort((a, b) => a.order - b.order)
    .map((row) => row.item);
}

// Sample across domains, then order the module by estimated difficulty.
function moduleItems(pool: Item[], size: number, bias = 0) {
  const quotas = size === 11 ? [4, 4, 2, 1] : [8, 8, 3, 3];
  const domains = ["ALGEBRA", "ADVANCED_MATH", "PROBLEM_SOLVING_DATA_ANALYSIS", "GEOMETRY_TRIGONOMETRY"];
  const chosen = domains.flatMap((domain, i) => {
    const available = pool.filter((q) => q.domain === domain);
    const results: Item[] = [];
    for (let j = 0; j < quotas[i]; j++) {
      const level = Math.min(4, Math.max(2, 2 + Math.floor((3 * j) / quotas[i]) + bias));
      const index = available.findIndex((q) => q.difficulty === level);
      const [next] = available.splice(Math.max(0, index), 1);
      if (next) results.push(next);
    }
    return results;
  });
  return chosen.sort((a, b) => a.difficulty - b.difficulty);
}

// The database shuffles the catalog. Stable sorts preserve randomness within each priority.
export function plan(catalog: Item[], events: Evidence[], prefs: Preferences, now: number) {
  const { mode, count, topics = [] } = prefs;
  const seen = new Set(events.map((e) => e.id));
  const saved = new Set(events.filter((e) => e.saved).map((e) => e.id));
  const { skills, reviews, due } = progress(events, now);
  const ordered = rounds(
    [...catalog].sort((a, b) => Number(seen.has(a.id)) - Number(seen.has(b.id))),
    (q) => family(q.code),
  );
  const ids = (items: Item[]) => items.map((q) => q.id);
  if (mode === "mock") {
    // Hold the last two variants of each expansion family out of regular study sets.
    const pool = ordered.filter((q) => /-(09|10)$/.test(q.code) && family(q.code) !== q.code);
    const first = moduleItems(pool, Math.min(count, 22));
    const used = new Set(first.map((q) => family(q.code)));
    const rest = pool.filter((q) => !used.has(family(q.code)));
    return {
      ids: ids(first),
      standard: count === 44 ? ids(moduleItems(rest, 22, -1)) : null,
      challenge: count === 44 ? ids(moduleItems(rest, 22, 1)) : null,
    };
  }
  const pool = ordered.filter(
    (q) =>
      !/-(09|10)$/.test(q.code) || family(q.code) === q.code || (prefs.history === "saved" && saved.has(q.id)),
  );
  let selected: Item[];
  if (mode === "daily" || mode === "review") {
    const targets = mode === "daily" ? due : reviews;
    const focus = skills[0]?.skill;
    const picked = new Set<string>();
    const picks = targets.slice(0, count).flatMap(([key, last]) => {
      const fresh =
        pool.find((q) => family(q.code) === key && q.id !== last.id && !picked.has(q.id)) ??
        pool.find((q) => q.skill === last.skill && q.id !== last.id && !picked.has(q.id));
      if (fresh) picked.add(fresh.id);
      return fresh ? [fresh] : [];
    });
    const mixed = rounds(
      rounds(pool, (q) => q.skill),
      (q) => q.domain,
    );
    const weak = pool.filter((q) => q.skill === focus);
    selected =
      mode === "review"
        ? picks
        : [...picks.slice(0, Math.ceil(count * 0.3)), ...weak.slice(0, Math.ceil(count * 0.4)), ...mixed];
  } else if (mode === "similar") {
    const source = catalog.find((q) => q.id === prefs.source);
    if (!source) return { ids: [] };
    selected = pool
      .filter((q) => q.id !== source.id && q.skill === source.skill)
      .sort(
        (a, b) => Number(family(b.code) === family(source.code)) - Number(family(a.code) === family(source.code)),
      );
  } else {
    const matches = pool.filter(
      (q) =>
        (!prefs.graph || q.graph) &&
        (!prefs.level || q.difficulty === prefs.level) &&
        (!prefs.type || q.type === prefs.type) &&
        (prefs.history !== "new" || !seen.has(q.id)) &&
        (prefs.history !== "saved" || saved.has(q.id)) &&
        (prefs.history !== "missed" || reviews.some(([key]) => key === family(q.code))),
    );
    if (topics.length) {
      const groups = topics.map((topic) =>
        matches.filter((q) => q.skill === topic || q.collections.includes(topic)),
      );
      if (groups.some((g) => !g.length)) return { ids: [] };
      // A chapter should test different decisions, even after some variants have been seen.
      if (mode === "learn" && groups.length === 1) {
        const distinct = new Map<string, Item>();
        for (const q of groups[0]) {
          const key = family(q.code);
          if (!distinct.has(key)) distinct.set(key, q);
          if (distinct.size === count) break;
        }
        return { ids: ids([...distinct.values()].sort((a, b) => a.difficulty - b.difficulty)) };
      }
      selected = Array.from({ length: Math.max(...groups.map((g) => g.length)) }, (_, i) =>
        groups.flatMap((g) => (g[i] ? [g[i]] : [])),
      ).flat();
    } else selected = rounds(matches, (q) => q.skill);
  }
  return { ids: [...new Set(ids(selected))].slice(0, count) };
}

export function overview(data: History | null) {
  const { skills, reviews, due } = progress(data?.events ?? [], Date.now());
  return {
    skills,
    reviews: reviews.map(([, row]) => row),
    due: due.length,
    recent: data?.recent ?? [],
    unavailable: !data,
  };
}
export type Overview = ReturnType<typeof overview>;
