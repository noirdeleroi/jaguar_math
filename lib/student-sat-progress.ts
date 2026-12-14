import "server-only";
import { createClient } from "@/lib/supabase/server";
import { progressFromSummary } from "./sat-progress";

export async function getStudentSatProgress(studentId: string) {
  const supabase = await createClient();
  // The RPC checks the signed-in teacher's ownership or the student's release rules.
  const { data, error } = await supabase.rpc("student_sat_summary", { p_student: studentId });
  if (error || !data) throw new Error("Unable to load SAT progress");
  return progressFromSummary(data);
}
