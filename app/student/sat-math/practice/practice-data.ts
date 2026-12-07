export const practicePath = "/student/sat-math/practice";

export function isPracticeId(value: string) {
  return /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(value);
}

export type PracticeTopic = { domain: string; skill: string; available: number };

export type PracticeQuestion = {
  id: string;
  prompt: string;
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
