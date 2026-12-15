import type { ConceptQuestion, PracticeQuestion } from "./sat-textbook.ts";

type Option = [text: string, feedback: string];
export function check(question: string, key: "A" | "B" | "C" | "D", ...options: [Option, Option, Option, Option]): ConceptQuestion {
  return {
    question,
    choices: options.map(([text, feedback], i) => ({
      text, feedback, ...("ABCD"[i] === key ? { correct: true as const } : {}),
    })),
  };
}

export function choice(slot: number, question: string, options: [string, string, string, string],
  hint: string, solution: string): PracticeQuestion {
  const [answer, ...choices] = options;
  choices.splice(slot % 4, 0, answer);
  return { question, choices, answer, hint, solution };
}

export function numeric(question: string, answer: number, hint: string, solution: string): PracticeQuestion {
  return { question, answer, hint, solution };
}
