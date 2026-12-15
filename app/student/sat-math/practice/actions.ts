"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStudent } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { isPracticeId, practicePath, practiceRunHref, type PracticeRun } from "./practice-data";

type State = { error: string } | null;

export async function startPractice(_: State, form: FormData): Promise<State> {
  await requireStudent();
  const domain = form.get("domain");
  const skill = form.get("skill");
  if (typeof domain !== "string" || typeof skill !== "string" || (skill && !domain)) {
    return { error: "Choose a valid practice topic." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("start_sat_practice_run", { p_domain: domain || null, p_skill: skill || null });
  if (error) return { error: "Practice could not start. Please try again." };
  if (!data) return { error: "This topic has no available questions. Choose another topic." };
  redirect(practiceRunHref(data));
}

export async function checkPracticeAnswer(runId: string, questionId: string, position: number, answer: string) {
  await requireStudent();
  if (typeof runId !== "string" || !isPracticeId(runId) || typeof questionId !== "string" || !isPracticeId(questionId)
      || !Number.isSafeInteger(position) || position < 1) {
    return { error: "This practice question is unavailable." };
  }
  if (typeof answer !== "string" || answer.length > 100 || !answer.trim()) {
    return { error: "Enter an answer before checking it." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("answer_sat_practice_question", {
    p_run_id: runId, p_question_id: questionId, p_answer: answer.trim(),
  });
  if (error || !data) return { error: "Your answer could not be checked. Refresh if you already answered this question." };
  const { data: progress } = await supabase.rpc("get_my_sat_practice_run", {
    p_run_id: runId, p_view: "question", p_position: position,
  });
  const run = progress as PracticeRun | null;
  if (run?.entries[0]?.result?.id !== questionId) {
    return { error: "Answer saved. Check again to load your feedback." };
  }
  return { run };
}

export async function submitPractice(_: State, form: FormData): Promise<State> {
  await requireStudent();
  const setId = form.get("set");
  if (typeof setId !== "string" || !isPracticeId(setId)) return { error: "This practice set is unavailable." };

  const answers: Record<string, string> = {};
  for (const [name, value] of form.entries()) {
    if (!name.startsWith("answer-")) continue;
    const questionId = name.slice(7);
    if (!isPracticeId(questionId) || typeof value !== "string" || value.length > 100 || questionId in answers) {
      return { error: "A response is invalid. Check your answers and try again." };
    }
    answers[questionId] = value.trim();
  }
  if (!Object.values(answers).some(Boolean)) return { error: "Enter at least one answer before scoring your set." };

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("submit_sat_practice", { p_set_id: setId, p_answers: answers });
  if (error || !data) return { error: "This set could not be scored. Please try again." };
  revalidatePath(practicePath);
  redirect(`${practicePath}?set=${setId}`);
}
