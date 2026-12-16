"use server";

import { requireStudent } from "@/lib/auth";
import { checkCount, earnedCredit } from "@/lib/foundations";
import { buildReadiness } from "@/lib/sat-readiness";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import type { CoordinateGrid } from "@/data/sat-textbook";
import { foundationChapters, readProgress } from "../learn/foundations/progress";
import { isPracticeId, type PracticeQuestion, type PracticeResult } from "../sat-math/practice/practice-data";
import { catalog, history, lessons } from "../study/data";
import type { Lesson } from "../study/types";
import { nextStep, type Step } from "./plan";

type Bookmark = {
  revision: string;
  step: Step;
  reading: boolean;
  helped: boolean;
  draft: string;
  result: PracticeResult | null;
  answered: number;
  practice_day: string | null;
};
export type Activity = Bookmark & {
  question: PracticeQuestion;
  lesson: Lesson;
  grid?: CoordinateGrid;
  satEntry?: boolean;
};

const fields = "revision,step,reading,helped,draft,result,answered,practice_day";

async function bookmark(student: string) {
  const { data, error } = await createAdminClient().from("today_progress")
    .select(fields).eq("student_id", student).maybeSingle();
  if (error) throw new Error("Unable to read Today");
  return data as Bookmark | null;
}

function exercise(step: Step) {
  return foundationChapters.get(step.chapter)?.foundationSets?.flat()[step.slot! - checkCount];
}

async function activity(row: Bookmark): Promise<Activity | null> {
  const { step } = row;
  if (step.slot !== undefined) {
    const item = exercise(step);
    if (!item) return null;
    return { ...row, lesson: lessons([], step.chapter).chapter, grid: item.graph, satEntry: item.satEntry,
      question: { id: step.id, prompt: item.question, type: item.choices ? "multiple_choice" : "numeric",
        options: item.choices?.map(text => ({ id: text, text })) ?? null } };
  }
  // The ID is from a server-selected bookmark. Fetch only public question fields.
  const { data, error } = await createAdminClient().from("sat_bank_items")
    .select("provenance,questions!sat_bank_items_question_id_fkey(id,prompt,type,options)")
    .eq("question_id", step.id).eq("state", "published").maybeSingle();
  if (error) throw new Error("Unable to fetch today's question");
  if (!data) return null;
  const lesson = step.chapter ? lessons([], step.chapter).chapter : lessons([step.skill])[step.skill];
  return { ...row, lesson, question: {
    ...(data.questions as unknown as PracticeQuestion), graphExpressions: data.provenance.graphExpressions,
  } };
}

// First visit, resume and Next use the same operation. A stale tab always
// receives the current step instead of advancing a second time.
export async function openToday(advance?: string): Promise<Activity | null> {
  const { id } = await requireStudent();
  const prior = await bookmark(id);
  if (prior && (!prior.result || prior.revision !== advance)) {
    const existing = await activity(prior);
    if (existing) return existing;
  }
  const db = await createClient();
  const [items, past, readiness, credits] = await Promise.all([
    catalog(), history(), db.rpc("my_sat_readiness"), readProgress(),
  ]);
  if (!items || !past || !credits || readiness.data?.studentId !== id) return null;
  const step = nextStep(items, past.events, buildReadiness(readiness.data), credits, Date.now(),
    prior?.result ? { step: prior.step, correct: prior.result.isCorrect } : undefined);
  if (!step) return null;
  const table = createAdminClient().from("today_progress");
  const values = { step, revision: crypto.randomUUID(), draft: "", helped: false, reading: step.reading, result: null };
  const query = prior
    ? table.update(values).eq("student_id", id).eq("revision", prior.revision)
    : table.insert({ student_id: id, ...values });
  const saved = await query.select(fields).maybeSingle();
  if (saved.error && saved.error.code !== "23505") return null;
  const current = saved.data ?? await bookmark(id);
  return current ? activity(current as Bookmark) : null;
}

export async function saveToday(revision: string, draft: string, reading: boolean, helped: boolean) {
  const { id } = await requireStudent();
  if (!isPracticeId(revision) || typeof draft !== "string" || draft.length > 100 ||
      typeof reading !== "boolean" || typeof helped !== "boolean") return false;
  const { data } = await createAdminClient().from("today_progress")
    .update({ draft, reading, ...(helped && { helped: true }) })
    .eq("student_id", id).eq("revision", revision).is("result", null).select("revision").maybeSingle();
  return !!data;
}

export async function checkToday(revision: string, answer: string, helped: boolean): Promise<Bookmark | null> {
  const { id } = await requireStudent();
  if (!isPracticeId(revision) || typeof answer !== "string" || answer.length > 100 ||
      !answer.trim() || typeof helped !== "boolean") return null;
  const current = await bookmark(id);
  if (!current || current.revision !== revision) return null;
  if (current.result) return current;
  const { step } = current;
  if (step.slot !== undefined) {
    const chapter = foundationChapters.get(step.chapter);
    const item = exercise(step);
    if (!chapter || !item || (item.choices && !item.choices.includes(answer))) return null;
    const grade: PracticeResult = {
      id: step.id, answer, isCorrect: earnedCredit(chapter, step.slot, answer),
      correctAnswer: String(item.answer), explanation: item.solution,
    };
    const { data } = await createAdminClient().rpc("check_today_foundation", {
      p_student: id, p_revision: revision, p_grade: grade,
    });
    if (!data) return null;
  } else {
    const db = await createClient();
    const { data } = await db.rpc("check_today_sat", {
      p_revision: revision, p_answer: answer, p_helped: helped,
    });
    if (!data) return null;
  }
  const saved = await bookmark(id);
  return saved?.revision === revision && saved.result ? saved : null;
}
