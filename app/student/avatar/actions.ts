"use server";

import { revalidatePath } from "next/cache";
import { requireStudent } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { isAvatar } from "./catalog";

export async function saveAvatar(value: unknown, worn: number[] | null = null) {
  const student = await requireStudent();
  if (!isAvatar(value)) return false;
  const { animal, outfit, hat, extra } = value;
  const supabase = await createClient();
  const { error } = worn ? await supabase.rpc("save_student_style", { p_avatar: value, p_worn: worn })
    : await supabase.from("student_avatars")
    .upsert({ student_id: student.id, animal, outfit, hat, extra });
  if (error) return false;
  revalidatePath("/student");
  revalidatePath("/student/avatar");
  return true;
}
