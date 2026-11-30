import { NextResponse } from "next/server";
import { requireTeacher } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export async function GET(_request: Request, context: { params: Promise<{ id: string; topicId: string; studentId: string }> }) {
  try {
    const teacher = await requireTeacher();
    const { id, topicId, studentId } = await context.params;
    const supabase = await createClient();
    const [{ data: classroom, error: classError }, { data: topic, error: topicError }] = await Promise.all([
      supabase.from("classes").select("id").eq("id", id).eq("teacher_id", teacher.id).maybeSingle(),
      supabase.from("classroom_weeks").select("id").eq("id", topicId).eq("class_id", id).maybeSingle(),
    ]);
    if (classError || topicError) throw classError ?? topicError;
    if (!classroom || !topic) return NextResponse.json({ error: "That class or topic is not available." }, { status: 404 });
    const { data, error } = await supabase.from("classroom_topic_classwork_history")
      .select("change_date, total_change").eq("week_id", topicId).eq("student_id", studentId)
      .order("change_date", { ascending: false });
    if (error) throw error;
    return NextResponse.json({ history: (data ?? []).map((row) => ({ date: row.change_date, totalChange: Number(row.total_change) })) }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[class-gradebook] classwork history load failed", typeof cause === "object" && cause && "code" in cause ? String(cause.code) : "server_error");
    return NextResponse.json({ error: "Classwork grade history could not be loaded. Please try again." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string; topicId: string; studentId: string }> }) {
  try {
    const teacher = await requireTeacher();
    const { id, topicId, studentId } = await context.params;
    const body = await request.json() as { grade?: unknown; delta?: unknown };
    const delta = body.delta;
    if (delta !== undefined && delta !== -1 && delta !== 1) return NextResponse.json({ error: "Choose a one-point classwork adjustment." }, { status: 400 });
    const grade = Number(body.grade);
    if (delta === undefined && (body.grade === null || body.grade === undefined || !Number.isFinite(grade) || grade < 0 || grade > 100)) return NextResponse.json({ error: "Classwork grade must be between 0% and 100%." }, { status: 400 });

    const supabase = await createClient();
    const [{ data: classroom }, { data: topic }, { data: member }] = await Promise.all([
      supabase.from("classes").select("id").eq("id", id).eq("teacher_id", teacher.id).maybeSingle(),
      supabase.from("classroom_weeks").select("id, grading_mode").eq("id", topicId).eq("class_id", id).maybeSingle(),
      supabase.from("class_members").select("student_id").eq("class_id", id).eq("student_id", studentId).maybeSingle(),
    ]);
    if (!classroom || !topic || !member) return NextResponse.json({ error: "That topic or student is not available in this class." }, { status: 404 });
    if (topic.grading_mode !== "classwork") return NextResponse.json({ error: "This topic uses Stars & Skulls." }, { status: 400 });

    if (delta !== undefined) {
      const { data, error } = await supabase.rpc("adjust_classwork_grade", { p_week_id: topicId, p_student_id: studentId, p_delta: delta });
      if (error) throw error;
      return NextResponse.json({ grade: Number(data) }, { headers: { "Cache-Control": "no-store" } });
    }

    const normalizedGrade = Math.round(grade * 100) / 100;
    const { data, error } = await supabase.from("classroom_topic_classwork_grades")
      .upsert({ week_id: topicId, student_id: studentId, grade: normalizedGrade, updated_by: teacher.id }, { onConflict: "week_id,student_id" })
      .select("grade")
      .single();
    if (error) throw error;
    return NextResponse.json({ grade: Number(data.grade) }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[class-gradebook] classwork grade update failed", typeof cause === "object" && cause && "code" in cause ? String(cause.code) : "server_error");
    return NextResponse.json({ error: "Jaguar could not save that classwork grade." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
