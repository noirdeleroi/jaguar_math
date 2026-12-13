import type { PracticeQuestion, PracticeResult } from "../sat-math/practice/practice-data";
import type { Mode } from "./plan";

export type Draft = { answer?: string; reason?: string; saved?: boolean; flag?: boolean };
export type StudyQuestion = PracticeQuestion & { skill: string; collections: string[]; difficulty: number };
export type Session = {
  id: string;
  mode: Mode;
  done: boolean;
  offset: number;
  full: boolean;
  deadline: string | null;
  now: string;
  questions: StudyQuestion[];
  drafts: Record<string, Draft>;
  results: (PracticeResult & Omit<Draft, "answer">)[];
};
export type Lesson = {
  title: string;
  href: string;
  intro: string;
  pitfall: string;
  example: { question: string; steps: string[] };
  videos: { title: string; url: string }[];
};
export type Lessons = Record<string, Lesson>;
