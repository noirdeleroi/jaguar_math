"use server";

import { revalidatePath } from "next/cache";
import { requireStudent } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { diagnosticId, earnedCredit, foundationsPath, validDiagnostic } from "@/lib/foundations";
import { foundationChapters } from "./progress";

export async function saveFoundation(chapter: string, slot: number, response: string) {
  const student = await requireStudent();
  if (chapter === diagnosticId) {
    if (slot !== -1 || !validDiagnostic(response)) return false;
  } else {
    const lesson = foundationChapters.get(chapter);
    if (!lesson || !earnedCredit(lesson, slot, response)) return false;
  }
  // Never accept a student ID or a correctness flag from the browser.
  const { error } = await createAdminClient().from("foundation_progress").upsert({
    student_id: student.id, chapter, slot, response, saved_at: new Date().toISOString(),
  });
  if (error) return false;
  revalidatePath(foundationsPath);
  return true;
}
