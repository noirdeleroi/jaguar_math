import { getCurrentProfile } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { validMarks } from "@/lib/t2-project";

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const teacher = await getCurrentProfile();
  if (teacher?.role !== "teacher") return Response.json({ error: "Teacher access required." }, { status: 403 });
  const { id } = await params;
  const client = await createClient();
  const { data, error } = await client.from("classroom_t2_projects")
    .select("teams, classes!inner(teacher_id)").eq("class_id", id).eq("classes.teacher_id", teacher.id).maybeSingle();
  if (error) return Response.json({ error: "Unable to load the schedule." }, { status: 503 });
  if (!data) return Response.json({ error: "Project unavailable." }, { status: 404 });

  const body = await request.json().catch(() => null);
  if (!Number.isSafeInteger(body?.revision) || body.revision < 0 || !validMarks(body.marks, data.teams)) {
    return Response.json({ error: "Invalid activity scores." }, { status: 400 });
  }
  const result = await createAdminClient().from("classroom_t2_projects")
    .update({ marks: body.marks, revision: body.revision + 1 })
    .eq("class_id", id).eq("revision", body.revision).select("revision").maybeSingle();
  if (result.error) return Response.json({ error: "Could not save scores." }, { status: 503 });
  if (!result.data) return Response.json({ error: "Another save changed this project." }, { status: 409 });
  return Response.json(result.data);
}
