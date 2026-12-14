"use server";

import { revalidatePath } from "next/cache";
import { requireStudent } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { isAvatar } from "./catalog";

export async function saveAvatar(value: unknown) {
  const student = await requireStudent();
  if (!isAvatar(value)) return false;
  const { animal, outfit, hat, extra } = value;
  const supabase = await createClient();
  const { error } = await supabase.from("student_avatars")
    .upsert({ student_id: student.id, animal, outfit, hat, extra });
  if (error) return false;
  revalidatePath("/student");
  revalidatePath("/student/avatar");
  return true;
}
