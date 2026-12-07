"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStudent } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { isPracticeId, practicePath } from "./practice-data";

type State = { error: string } | null;

export async function startPractice(_: State, form: FormData): Promise<State> {
  await requireStudent();
  const domain = form.get("domain");
  const skill = form.get("skill");
  const count = Number(form.get("count"));
  if (typeof domain !== "string" || typeof skill !== "string" || (skill && !domain) || !Number.isInteger(count) || count < 1 || count > 15) {
    return { error: "Choose a topic and a valid set size." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("start_sat_practice", { p_domain: domain || null, p_skill: skill || null, p_count: count });
  if (error) return { error: "Practice could not start. Please try again." };
  if (!data) return { error: "This topic has no available questions. Choose another topic." };
  redirect(`${practicePath}?set=${data}`);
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
