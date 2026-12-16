import { lessonFocus } from "../../../data/sat-lesson-focus.ts";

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
  chapter?: string;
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
  const recent = new Map<string, boolean[]>();
  const pending = new Map<
    string,
    { skill: string; due: number; step: number; reason: string; id: string; singleton: boolean }
  >();
  for (const e of events) {
    const row = stats.get(e.skill) ?? { skill: e.skill, tries: 0, correct: 0 };
    row.tries++;
    if (e.ok && !e.reason) row.correct++;
    stats.set(e.skill, row);
    const attempts = recent.get(e.skill) ?? [];
    attempts.push(e.ok && !e.reason);
    if (attempts.length > 8) attempts.shift();
    recent.set(e.skill, attempts);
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
  // Smooth short histories so a single miss doesn't outrank a pattern of mistakes.
  const levels = new Map<string, number>();
  const focus = [...recent]
    .map(([skill, attempts]) => {
      const correct = attempts.filter(Boolean).length;
      const rate = (correct + 2) / (attempts.length + 3);
      levels.set(skill, rate >= 0.8 ? 4 : rate < 0.55 ? 2 : 3);
      return { skill, rate, misses: attempts.length - correct };
    })
    .filter((row) => row.misses && row.rate < 0.75)
    .sort((a, b) => a.rate - b.rate);
  return { skills, reviews, due: reviews.filter(([, v]) => v.due <= now), focus, levels };
}

type Progress = ReturnType<typeof progress>;

// Share the targets with the setup screen. Any unfilled slots become mixed practice.
export function dailyTargets(count: number, due: number, focus: Progress["focus"]) {
  const review = Math.min(due, Math.ceil(count * 0.3));
  const topics: string[] = [];
  const limit = Math.min(Math.ceil(count * 0.3), Math.ceil(count * 0.6) - review);
  const priorities = focus.slice(0, 3);
  for (let round = 0; round < Math.ceil(count / 5); round++) {
    for (const { skill, misses } of priorities) {
      if (round < misses && topics.length < limit) topics.push(skill);
    }
  }
  return { review, topics, mixed: count - review - topics.length };
}

function dailyItems(pool: Item[], count: number, history: Progress, seen: Set<string>) {
  const { due, reviews, focus, levels } = history;
  const targets = dailyTargets(count, due.length, focus);
  const pending = new Set(reviews.map(([key]) => key));
  const used = new Set<string>();
  const domains = new Map<string, number>();
  const skills = new Map<string, number>();
  const result: Item[] = [];
  const practiced = new Set(pool.filter((q) => seen.has(q.id)).map((q) => family(q.code)));
  const candidates = pool.map((q) => ({ q, key: family(q.code) }));

  function take(q: Item) {
    result.push(q);
    used.add(family(q.code));
    domains.set(q.domain, (domains.get(q.domain) ?? 0) + 1);
    skills.set(q.skill, (skills.get(q.skill) ?? 0) + 1);
  }

  // Review a different variant when due. Keep the other scheduled families
  // out of ordinary practice, even when a student starts a second mix today.
  const targeted: Item[] = [];
  for (const [key, last] of due) {
    if (targeted.length >= targets.review) break;
    const match =
      candidates.find((item) => item.key === key && item.q.id !== last.id && !used.has(item.key)) ??
      candidates.find(
        (item) =>
          item.q.skill === last.skill &&
          item.q.id !== last.id &&
          !pending.has(item.key) &&
          !used.has(item.key) &&
          !seen.has(item.q.id),
      );
    if (match) {
      targeted.push(match.q);
      used.add(match.key);
    }
  }

  const fresh = candidates.filter(({ q, key }) => !pending.has(key) && !seen.has(q.id));
  for (const skill of targets.topics) {
    const options = fresh.filter((item) => item.q.skill === skill && !used.has(item.key));
    const level = levels.get(skill);
    const match = options.sort(
      (a, b) => Math.abs(a.q.difficulty - (level ?? 3)) - Math.abs(b.q.difficulty - (level ?? 3)),
    )[0];
    if (match) {
      targeted.push(match.q);
      used.add(match.key);
    }
  }

  // Space targeted questions apart. Fill the gaps from the least represented
  // domains, rotating skills and easing into unfamiliar material.
  let next = 0;
  for (let i = 0; i < count; i++) {
    if (next < targeted.length && i === Math.floor((next * count) / targeted.length)) {
      take(targeted[next++]);
      continue;
    }
    let best: Item | undefined;
    let bestScore = Infinity;
    for (const { q, key } of fresh) {
      if (used.has(key)) continue;
      const level = levels.get(q.skill) ?? (i % 5 === 0 ? 2 : i % 5 === 4 ? 4 : 3);
      const score =
        (domains.get(q.domain) ?? 0) * count * 10 +
        (skills.get(q.skill) ?? 0) * 10 +
        Number(practiced.has(key)) * 3 +
        Math.abs(level - q.difficulty);
      if (score < bestScore) {
        best = q;
        bestScore = score;
      }
    }
    if (best) take(best);
  }
  // Exhausted banks can still supply a full set. Prefer fresh variants.
  const ids = new Set(result.map((q) => q.id));
  for (const q of [...fresh.map((item) => item.q), ...pool]) {
    if (result.length >= count) break;
    if (!ids.has(q.id)) {
      result.push(q);
      ids.add(q.id);
    }
  }
  return result;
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

// Each pair lists the target difficulties for typed and multiple-choice
// questions. Across either full route this gives 15 / 15 / 7 / 7 and 11 typed.
type Targets = [typed: number[], choices: number[]];
const mockTargets: Record<string, Record<"mini" | "first" | "standard" | "challenge", Targets>> = {
  ALGEBRA: {
    mini: [[3], [4, 3, 2]],
    first: [[4, 3], [4, 3, 3, 2, 2]],
    standard: [[3, 2], [3, 3, 2, 2, 2, 2]],
    challenge: [[4, 4], [4, 4, 3, 3, 3, 3]],
  },
  ADVANCED_MATH: {
    mini: [[4], [3, 3, 2]],
    first: [[4], [4, 3, 3, 3, 2, 2, 2]],
    standard: [[3, 2], [3, 3, 2, 2, 2]],
    challenge: [[4, 4], [4, 4, 3, 3, 3]],
  },
  PROBLEM_SOLVING_DATA_ANALYSIS: {
    mini: [[3], [2]],
    first: [[4], [3, 3, 2]],
    standard: [[3], [2, 2]],
    challenge: [[4], [4, 3]],
  },
  GEOMETRY_TRIGONOMETRY: {
    mini: [[], [3]],
    first: [[4], [3, 2]],
    standard: [[3], [3, 2, 2]],
    challenge: [[4], [4, 3, 3]],
  },
};

function mockPlan(catalog: Item[], seen: Set<string>, count: number) {
  // The catalog is shuffled. Keep the first unseen reserved variant of
  // each design, falling back to a previously attempted one if needed.
  const designs = new Map<string, Item>();
  for (const q of catalog) {
    if (!/-(09|10)$/.test(q.code)) continue;
    const key = family(q.code);
    if (key === q.code) continue;
    const prior = designs.get(key);
    if (!prior || (seen.has(prior.id) && !seen.has(q.id))) designs.set(key, q);
  }
  const pool = [...designs.values()];

  function select(route: "mini" | "first" | "standard" | "challenge", first: Item[] = [], preferFresh = true): Item[] {
    const covered = new Set(first.map(q => q.skill));
    const used = new Set(first);
    const result: Item[] = [];
    for (const [domain, targets] of Object.entries(mockTargets)) {
      const available = pool.filter(q => q.domain === domain && !used.has(q));
      const [typed, choices] = targets[route];
      // Fill the scarcer format first. Keep the response mix and domain
      // fixed, allowing nearby difficulty levels when supplies run low.
      for (const [type, levels] of [["numeric", typed], ["multiple_choice", choices]] as const) {
        for (const level of levels) {
          let best: Item | undefined;
          let lowest = Infinity;
          for (const q of available) {
            if (used.has(q) || q.type !== type) continue;
            const distance = Math.abs(q.difficulty - level);
            const repeat = Number(seen.has(q.id));
            const score = Number(covered.has(q.skill)) * 10
              + (preferFresh ? repeat * 3 + distance : distance * 2 + repeat);
            if (score < lowest) {
              lowest = score;
              best = q;
            }
          }
          if (!best) continue;
          result.push(best);
          used.add(best);
          covered.add(best.skill);
        }
      }
    }
    // A student may have exhausted an entire level. Allow repeats from
    // earlier tests rather than making both adaptive routes equally easy.
    if (preferFresh && result.length === 22) {
      const mean = result.reduce((n, q) => n + q.difficulty, 0) / result.length;
      if (route === "standard" ? mean > 2.7 : route === "challenge" ? mean < 3.3 : Math.abs(mean - 3) > 0.2) {
        return select(route, first, false);
      }
    }
    return result.sort((a, b) => a.difficulty - b.difficulty);
  }
  const first = select(count === 11 ? "mini" : "first");
  return {
    ids: first.map(q => q.id),
    standard: count === 44 ? select("standard", first).map(q => q.id) : null,
    challenge: count === 44 ? select("challenge", first).map(q => q.id) : null,
  };
}

// The database shuffles the catalog. Stable sorts preserve randomness within each priority.
export function plan(catalog: Item[], events: Evidence[], prefs: Preferences, now: number): {
  ids: string[];
  standard?: string[] | null;
  challenge?: string[] | null;
} {
  const { mode, count, topics = [] } = prefs;
  const seen = new Set(events.map((e) => e.id));
  if (mode === "mock") return mockPlan(catalog, seen, count);
  const saved = new Set(events.filter((e) => e.saved).map((e) => e.id));
  const history = progress(events, now);
  const { reviews } = history;
  const ordered = rounds(
    [...catalog].sort((a, b) => Number(seen.has(a.id)) - Number(seen.has(b.id))),
    (q) => family(q.code),
  );
  const ids = (items: Item[]) => items.map((q) => q.id);
  const pool = ordered.filter(
    (q) =>
      !/-(09|10)$/.test(q.code) ||
      family(q.code) === q.code ||
      (mode !== "learn" && mode !== "daily" && prefs.history === "saved" && saved.has(q.id)),
  );
  let selected: Item[];
  if (mode === "daily") {
    selected = dailyItems(pool, count, history, seen);
  } else if (mode === "review") {
    const picked = new Set<string>();
    selected = reviews.slice(0, count).flatMap(([key, last]) => {
      const fresh =
        pool.find((q) => family(q.code) === key && q.id !== last.id && !picked.has(q.id)) ??
        pool.find((q) => q.skill === last.skill && q.id !== last.id && !picked.has(q.id));
      if (fresh) picked.add(fresh.id);
      return fresh ? [fresh] : [];
    });
  } else if (mode === "similar") {
    const source = catalog.find((q) => q.id === prefs.source);
    if (!source) return { ids: [] };
    selected = pool
      .filter((q) => q.id !== source.id && q.skill === source.skill)
      .sort(
        (a, b) =>
          Number(family(b.code) === family(source.code)) - Number(family(a.code) === family(source.code)),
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
      const focus = mode === "learn" && prefs.chapter ? lessonFocus.get(prefs.chapter) : undefined;
      if (focus && (topics.length !== 1 || topics[0] !== focus.topic)) return { ids: [] };
      const groups = topics.map((topic) =>
        matches.filter((q) => focus ? focus.families.has(family(q.code)) : q.skill === topic || q.collections.includes(topic)),
      );
      if (groups.some((g) => !g.length)) return { ids: [] };
      // A chapter should test different decisions, even after some variants have been seen.
      if (mode === "learn" && groups.length === 1) {
        // Prefer untried designs, then fresh variants of designs already attempted.
        if (focus) {
          const tried = new Set(events.map(e => family(e.code)));
          const priority = (q: Item) => Number(seen.has(q.id)) * 2 + Number(tried.has(family(q.code)));
          groups[0].sort((a, b) => priority(a) - priority(b));
        }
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
  const { skills, reviews, due, focus } = progress(data?.events ?? [], Date.now());
  return {
    skills,
    focus,
    reviews: reviews.map(([, row]) => row),
    due: due.length,
    recent: data?.recent ?? [],
    unavailable: !data,
  };
}
export type Overview = ReturnType<typeof overview>;
