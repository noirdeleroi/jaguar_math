import { NextResponse } from "next/server";
import { requireTeacher } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { normalizeTrimesterComment } from "@/lib/trimester-comments";

export async function PUT(request: Request, context: { params: Promise<{ id: string; studentId: string }> }) {
  const teacher = await requireTeacher();
  const { id, studentId } = await context.params;
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "The comment must be valid JSON." }, { status: 400 }); }
  const normalized = normalizeTrimesterComment(body && typeof body === "object" && "body" in body ? body.body : undefined);
  if (normalized.error) return NextResponse.json({ error: normalized.error }, { status: 400 });

  try {
    const supabase = await createClient();
    const [{ data: classroom, error: classError }, { data: member, error: memberError }] = await Promise.all([
      supabase.from("classes").select("id").eq("id", id).eq("teacher_id", teacher.id).maybeSingle(),
      supabase.from("class_members").select("student_id").eq("class_id", id).eq("student_id", studentId).maybeSingle(),
    ]);
    if (classError || memberError) throw classError ?? memberError;
    if (!classroom || !member) return NextResponse.json({ error: "That student is not available in this class." }, { status: 404 });
    const { data, error } = await supabase.from("classroom_trimester_comments")
      .upsert({ class_id: id, student_id: studentId, trimester: 1, body: normalized.body, updated_at: new Date().toISOString() }, { onConflict: "class_id,student_id,trimester" })
      .select("body, updated_at").single();
    if (error) throw error;
    return NextResponse.json({ body: data.body, updatedAt: data.updated_at }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "The comment could not be saved. Please try again." }, { status: 503 });
  }
}
