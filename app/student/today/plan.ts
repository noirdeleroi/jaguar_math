import { lessonFocus } from "../../../data/sat-lesson-focus.ts";
import { checkCount, practiceCount, prerequisites, recommendations, type Progress } from "../../../lib/foundations.ts";
import type { Readiness } from "../../../lib/sat-readiness.ts";
import { family, progress, type Evidence, type Item } from "../study/plan.ts";

// Start with a skill directly useful for the target. Move further back only
// when the diagnostic or the student's answers point to a prerequisite gap.
export const basics = new Map<string, string[]>([
  ["Linear equations in one variable", ["combining-like-terms", "distributive-property", "signed-integers", "equations-with-fractions"]],
  ["Linear equations in two variables", ["understanding-slope", "plotting-points"]],
  ["Linear functions", ["understanding-slope", "function-notation", "reading-graph-scales"]],
  ["Systems of two linear equations in two variables", ["combining-like-terms", "plotting-points", "signed-arithmetic"]],
  ["Linear inequalities in one or two variables", ["reading-math-notation", "signed-integers"]],
  ["Equivalent expressions", ["distributive-property", "combining-like-terms", "zero-and-negative-exponents"]],
  ["Nonlinear equations in one variable and systems of equations in two variables", ["perfect-squares-and-cubes", "signed-arithmetic", "factors-and-multiples"]],
  ["Nonlinear functions", ["function-notation", "function-inputs", "zero-and-negative-exponents"]],
  ["Ratios, rates, proportional relationships, and units", ["simplifying-fractions", "translating-words-into-math", "decimal-operations"]],
  ["Percentages", ["number-forms", "decimal-operations", "simplifying-fractions"]],
  ["One-variable data: Distributions and measures of center and spread", ["decimal-operations", "reading-graph-scales"]],
  ["Two-variable data: Models and scatterplots", ["reading-graph-scales", "understanding-slope"]],
  ["Probability and conditional probability", ["simplifying-fractions", "fractions-and-mixed-numbers"]],
  ["Inference from sample statistics and margin of error", ["estimation-and-bounds", "number-forms"]],
  ["Evaluating statistical claims: Observational studies and experiments", ["reading-graph-scales", "number-forms"]],
  ["Area and volume", ["perfect-squares-and-cubes", "variables-and-terms"]],
  ["Lines, angles, and triangles", ["combining-like-terms", "signed-integers"]],
  ["Right triangles and trigonometry", ["perfect-squares-and-cubes", "simplifying-fractions"]],
  ["Circles", ["perfect-squares-and-cubes", "fractions-and-mixed-numbers"]],
]);

export type Step = {
  id: string;
  skill: string;
  chapter: string;
  kind: "Practice" | "Review" | "Foundations" | "Challenge";
  why: string;
  streak: number;
  level: number;
  // A short detour belongs to the original SAT topic, even when we step back.
  slot?: number;
  drills?: string[];
  round: number;
  reading: boolean;
};

export type Previous = { step: Step; correct: boolean };

function drill(skill: string, chapter: string, credits: Progress, round: number, previous?: Previous): Step {
  const prior = previous?.step;
  const drills = prior?.drills ? [...prior.drills, prior.id] : [];
  const earned = credits.lessons[chapter] ?? {};
  const slots = Array.from({ length: practiceCount }, (_, i) => i + checkCount);
  const key = (slot: number) => chapter + "-" + slot;
  const penalty = (slot: number) => Number(slot in earned) + 2 * Number(drills.includes(key(slot)));
  const slot = slots.sort((a, b) => penalty(a) - penalty(b))[0];
  const same = prior?.chapter === chapter;
  return {
    id: key(slot), chapter, skill, slot, drills, level: 1, round, kind: "Foundations",
    streak: same && previous?.correct ? prior.streak + 1 : 0,
    reading: !same || !previous?.correct,
    why: same ? "Get three in a row here, then try the SAT topic again."
      : "Let’s practice a smaller step before going back to " + skill + ".",
  };
}

export function nextStep(
  catalog: Item[], events: Evidence[], stats: Readiness, credits: Progress,
  now: number, previous?: Previous,
): Step | null {
  const pool = catalog.filter(q => family(q.code) === q.code || !/-(09|10)$/.test(q.code));
  const available = new Set(pool.map(q => q.skill));
  const topics = stats.domains.flatMap(d => d.topics).filter(t => available.has(t.skill));
  if (!topics.length) return null;
  const { due, reviews } = progress(events, now);
  const last = previous?.step;
  const returning = last?.slot !== undefined;
  const current = topics.find(t => t.skill === last?.skill);
  const advance = current && (current.streak >= 5 || (!returning && last!.round >= 10 && !current.streak));
  const others = topics.filter(t => !advance || t !== current);
  const unmastered = others.filter(t => t.streak < 5);
  const candidates = unmastered.length ? unmastered : others.length ? others : topics;
  const dueTopic = due.find(([, review]) => candidates.some(t => t.skill === review.skill));
  const diagnostic = recommendations(credits).priority;
  const gap = diagnostic.find(slug => Object.keys(credits.lessons[slug] ?? {}).length < 3);
  const target = (current && !advance ? current : undefined)
    ?? candidates.find(t => t.skill === dueTopic?.[1].skill)
    ?? (!stats.total && gap ? candidates.find(t => basics.get(t.skill)?.includes(gap)) : undefined)
    // Follow curriculum order for new material. Domain weights alone would
    // start a new student on Advanced Math before one-variable equations.
    ?? candidates.find(t => t.skill === stats.focus.skill && t.total > 0)
    ?? candidates.find(t => !t.total)
    ?? candidates.sort((a, b) => a.readiness - b.readiness)[0];
  const { skill, streak } = target;
  const continuing = current === target && !advance;
  const round = continuing ? last!.round + 1 : 1;
  const recent = events.filter(e => e.skill === skill).slice(-4);
  const misses = recent.filter(e => !e.ok || e.reason).length;
  const struggling = streak === 0 && (misses >= 2 ||
    (!recent.length && target.total >= 3 && (target.accuracy ?? 100) < 50));
  const support = basics.get(skill) ?? [];
  if (returning && continuing) {
    // Cap detours even on a bad day. Never lock the student in remedial work.
    if (last.drills!.length < 5 && !(previous!.correct && last.streak >= 2)) {
      const stepBack = !previous!.correct && last.drills!.some(id => id.startsWith(last.chapter + "-"));
      const chapter = stepBack ? prerequisites.get(last.chapter)?.[0] ?? last.chapter : last.chapter;
      return drill(skill, chapter, credits, last.round, previous);
    }
  } else if (struggling || (!stats.total && gap && support.includes(gap))) {
    const chapter = support.find(slug => diagnostic.includes(slug) && Object.keys(credits.lessons[slug] ?? {}).length < 3)
      ?? support.find(slug => Object.keys(credits.lessons[slug] ?? {}).length < 5) ?? support[0];
    if (chapter) return drill(skill, chapter, credits, round);
  }

  const dueHere = due.find(([, review]) => review.skill === skill);
  const pending = new Set(reviews.map(([code]) => code));
  const seen = new Map(events.map((e, i) => [e.id, i]));
  const designs = new Set(recent.map(e => family(e.code)));
  const lastIds = new Set(recent.map(e => e.id));
  const level = returning || struggling || (misses && !streak) ? 2 :
    streak >= 4 || target.readiness >= 75 ? 4 : streak >= 2 || target.readiness >= 40 ? 3 : 2;
  const choices = pool.filter(q => q.skill === skill);
  function score(q: Item) {
    const code = family(q.code);
    const review = dueHere && !returning && q.id !== dueHere[1].id && code === dueHere[0];
    return Number(lastIds.has(q.id)) * 1000 + Number(seen.has(q.id)) * 100
      + (review ? -50 : Number(pending.has(code)) * 20) + Number(designs.has(code)) * 4
      + Math.abs(q.difficulty - level) * 3 + Number(!!q.graph && level === 2)
      + (seen.get(q.id) ?? 0) / (events.length + 1);
  }
  const pick = choices.reduce((best, q) => score(q) < score(best) ? q : best);
  const chapter = [...lessonFocus].find(([, group]) =>
    group.topic === skill && group.families.has(family(pick.code)))?.[0] ?? "";
  const review = dueHere && !returning && (dueHere[1].singleton || family(pick.code) === dueHere[0]);
  return {
    id: pick.id, skill, chapter, streak, level: pick.difficulty, round,
    kind: review ? "Review" : pick.difficulty > 3 ? "Challenge" : "Practice",
    reading: false,
    why: returning && continuing ? "Back to your topic. Try this one with the skills you just practiced."
      : review ? "You’re due to revisit a past mistake. Try a different question."
      : advance ? "Time for a different topic. We’ll come back to earlier skills for review."
      : streak ? "Keep going. Five correct in a row moves you to another topic."
      : misses ? "Try a fresh question on a skill you missed. A worked example is here if you need it."
      : !target.total ? "Start with a new skill. Your answers decide what comes next."
      : "More practice here will help build your SAT readiness.",
  };
}
