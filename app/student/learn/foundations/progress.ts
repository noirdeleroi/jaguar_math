import "server-only";
import { createClient } from "@/lib/supabase/server";
import { requireStudent } from "@/lib/auth";
import { textbookChapters } from "@/data/sat-textbook";
import { diagnosticId, earnedCredit, validDiagnostic, type Progress } from "@/lib/foundations";

export const foundationChapters = new Map(textbookChapters.filter(c => c.foundationSets).map(c => [c.slug, c]));

export async function readProgress(chapter?: string): Promise<Progress | null> {
  const student = await requireStudent();
  const db = await createClient();
  const query = db.from("foundation_progress").select("chapter,slot,response").eq("student_id", student.id);
  const { data, error } = await (chapter ? query.eq("chapter", chapter) : query);
  if (error || !data) return null;
  const progress: Progress = { diagnostic: "", lessons: {} };
  for (const { chapter: slug, slot, response } of data) {
    if (slug === diagnosticId && validDiagnostic(response)) progress.diagnostic = response;
    const lesson = foundationChapters.get(slug);
    if (lesson && earnedCredit(lesson, slot, response)) {
      (progress.lessons[slug] ??= {})[slot] = response;
    }
  }
  return progress;
}
