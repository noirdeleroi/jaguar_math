import "server-only";
import { createClient } from "@/lib/supabase/server";
import { isAvatar, starter } from "./catalog";

export async function getAvatar(studentId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.from("student_avatars")
    .select("animal, outfit, hat, extra").eq("student_id", studentId).maybeSingle();
  // Keep the dashboard usable on a failed read, but don't edit over an unknown look.
  if (error || (data && !isAvatar(data))) return null;
  return data ?? starter;
}
