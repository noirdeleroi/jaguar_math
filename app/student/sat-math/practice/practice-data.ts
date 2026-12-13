export const practicePath = "/student/sat-math/practice";
export const quadraticsPath = `${practicePath}?topic=quadratics`;
export const graphingPath = `${practicePath}?topic=graphing`;

export type PracticeView = "question" | "feedback" | "results";

export function practiceRunHref(id: string, view: PracticeView = "question") {
  return `${practicePath}?run=${id}${view === "question" ? "" : `&view=${view}`}`;
}

export function isPracticeId(value: string) {
  return /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(value);
}

export type PracticeTopic = { domain: string; skill: string; available: number; is_collection: boolean };

export type PracticeQuestion = {
  id: string;
  prompt: string;
  graphExpressions?: string[] | null;
  type: "multiple_choice" | "numeric";
  options: { id: string; text: string }[] | null;
};

export type PracticeResult = {
  id: string;
  answer: string | null;
  isCorrect: boolean;
  correctAnswer: string;
  explanation: string | null;
};

export type PracticeSet = {
  id: string;
  domain: string | null;
  skill: string | null;
  questions: PracticeQuestion[];
  results: PracticeResult[] | null;
};

export type PracticeRun = {
  id: string;
  domain: string | null;
  skill: string | null;
  total: number;
  answered: number;
  correct: number;
  entries: { position: number; question: PracticeQuestion; result: PracticeResult | null }[];
};
