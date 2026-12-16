import type { ConceptQuestion, PracticeQuestion } from "../data/sat-textbook.ts";
import { matchesCalculatorAnswer } from "./calculator-answer.ts";
import { checkSatEntry } from "./sat-answer-entry.ts";

export const foundationsPath = "/student/learn/foundations";
export const diagnosticId = "diagnostic-v1";
export const checkCount = 4;
export const practiceCount = 15;
export const lessonTotal = checkCount + practiceCount;

// Each prerequisite comes earlier in the course. These are suggestions, never locks.
export const course: { name: string; lessons: [string, ...string[]][] }[] = [
  { name: "Numbers and operations", lessons: [
    ["signed-integers"],
    ["signed-arithmetic", "signed-integers"],
    ["factors-and-multiples"],
    ["gcf-and-lcm", "factors-and-multiples"],
    ["perfect-squares-and-cubes", "signed-arithmetic", "factors-and-multiples"],
  ] },
  { name: "Fractions and decimals", lessons: [
    ["simplifying-fractions", "gcf-and-lcm"],
    ["fractions-and-mixed-numbers", "simplifying-fractions", "signed-integers"],
    ["decimal-operations", "signed-integers"],
    ["number-forms", "simplifying-fractions", "decimal-operations"],
    ["estimation-and-bounds", "decimal-operations"],
    ["classifying-real-numbers", "number-forms", "perfect-squares-and-cubes"],
  ] },
  { name: "Algebra and powers", lessons: [
    ["variables-and-terms", "signed-arithmetic"],
    ["reading-math-notation", "variables-and-terms"],
    ["translating-words-into-math", "variables-and-terms"],
    ["distributive-property", "variables-and-terms", "signed-integers"],
    ["combining-like-terms", "distributive-property"],
    ["equations-with-fractions", "combining-like-terms", "fractions-and-mixed-numbers"],
    ["zero-and-negative-exponents", "signed-arithmetic", "simplifying-fractions"],
    ["scientific-notation", "zero-and-negative-exponents", "decimal-operations"],
  ] },
  { name: "Graphs and functions", lessons: [
    ["plotting-points", "signed-integers"],
    ["reading-graph-scales", "plotting-points", "decimal-operations"],
    ["understanding-slope", "reading-graph-scales", "fractions-and-mixed-numbers"],
    ["function-notation", "variables-and-terms", "plotting-points"],
    ["function-inputs", "function-notation", "reading-math-notation"],
    ["piecewise-rules", "function-inputs"],
  ] },
  { name: "SAT answer skills", lessons: [
    ["sat-answer-entry", "number-forms", "fractions-and-mixed-numbers"],
  ] },
];

export const steps = course.flatMap(unit => unit.lessons);
export const prerequisites = new Map(steps.map(([slug, ...before]) => [slug, before]));

export const diagnostic = [
  { slug: "signed-integers", question: "A temperature rises 5 degrees from −8 degrees. What is the new temperature?",
    choices: ["−13", "−3", "3", "13"], key: 1, why: "Move five steps right from −8 to reach −3." },
  { slug: "simplifying-fractions", question: "Which fraction equals $18/24$ in simplest form?",
    choices: ["$2/3$", "$9/12$", "$4/3$", "$3/4$"], key: 3, why: "Divide both numbers by 6. The new numerator and denominator have no common factor above 1." },
  { slug: "decimal-operations", question: "A 1.2 m strip is cut into 4 equal pieces. How long is each piece?",
    choices: ["0.3 m", "0.03 m", "3 m", "0.4 m"], key: 0, why: "Twelve tenths divided by four gives three tenths of a meter." },
  { slug: "signed-arithmetic", question: "What is $3+2(-4)^2$?",
    choices: ["−29", "−5", "35", "80"], key: 2, why: "Square −4 to get 16. Multiply by 2 before adding 3." },
  { slug: "translating-words-into-math", question: "A shop charges 6 dollars for delivery and 4 dollars per book. Which expression gives the total cost in dollars for $b$ books?",
    choices: ["$6b+4$", "$4b+6$", "$10b$", "$4(b+6)$"], key: 1, why: "Multiply the price per book by the number of books and add the delivery fee once." },
  { slug: "combining-like-terms", question: "Which expression equals $3(x+2)-x$ for every $x$?",
    choices: ["$2x+2$", "$3x+5$", "$2x+6$", "$4x+6$"], key: 2, why: "Distribute the 3 to both terms, then combine $3x-x$." },
  { slug: "understanding-slope", question: "A line goes through $(1,3)$ and $(4,9)$. What is its slope?",
    choices: ["6", "3", "$1/2$", "2"], key: 3, why: "Divide the rise of 6 by the run of 3." },
  { slug: "function-notation", question: "If $f(x)=2x-7$, what is $f(5)$?",
    choices: ["3", "−4", "5", "17"], key: 0, why: "Replace the input with 5. Twice 5 minus 7 is 3." },
];

export function validDiagnostic(value: string) {
  return typeof value === "string" && value.length === diagnostic.length && /^[0-3]+$/.test(value);
}

export type Credits = Record<number, string>;
export type Progress = { diagnostic: string; lessons: Record<string, Credits> };

export function lessonProgress(earned: ReadonlySet<number>) {
  const checks = Array.from({ length: checkCount }, (_, i) => earned.has(i));
  const solved = checks.filter(Boolean).length;
  return { checks: solved, practice: earned.size - solved, nextCheck: checks.indexOf(false) };
}

export function recommendations({ diagnostic: answers, lessons }: Progress) {
  const missed = new Set(validDiagnostic(answers)
    ? diagnostic.filter((item, i) => Number(answers[i]) !== item.key).map(item => item.slug) : []);
  const order = steps.map(([slug]) => slug);
  const count = (slug: string) => Object.keys(lessons[slug] ?? {}).length;
  const remaining = order.filter(slug => count(slug) < lessonTotal);
  const priority = remaining.filter(slug => missed.has(slug));
  const next = priority[0] ?? remaining.find(slug => count(slug) > 0) ?? remaining[0];
  return { next, priority, complete: order.length - remaining.length };
}

export function correctPractice(item: PracticeQuestion, value: string) {
  if (item.satEntry) return checkSatEntry(value, item.answer).correct;
  return typeof item.answer === "number" ? matchesCalculatorAnswer(value, item.answer) : value === item.answer;
}

type Chapter = {
  lesson?: { quick: ConceptQuestion; review: ConceptQuestion[] };
  foundationSets?: PracticeQuestion[][];
};

// Slots 0–3 are the quick check and reviews. The three practice sets use 4–18.
export function earnedCredit(chapter: Chapter, slot: number, response: string) {
  const { lesson, foundationSets } = chapter;
  if (!lesson || !foundationSets || !Number.isInteger(slot) || slot < 0 || slot >= lessonTotal ||
      typeof response !== "string" || !response || response.length > 120) return false;
  if (slot < checkCount) {
    const item = [lesson.quick, ...lesson.review][slot];
    return /^[0-3]$/.test(response) && item.choices[Number(response)]?.correct === true;
  }
  const item = foundationSets.flat()[slot-checkCount];
  return !!item && correctPractice(item, response);
}
