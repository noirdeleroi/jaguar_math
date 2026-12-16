import { requireTeacher } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import VisitReport, { type VisitStats } from "./visit-report";

export default async function TeacherStatsPage() {
  await requireTeacher();
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("teacher_visit_stats");
  if (error) console.error("[teacher-stats] Visit lookup failed", error.code);

  return (
    <main className="teacher-main">
      <section className="page-heading">
        <p className="eyebrow">Teacher stats</p>
        <h1>Student visits</h1>
        <p>Each student counts once across your classes. The week starts Monday in Bogotá.</p>
      </section>
      {error || !data ? (
        <p className="notice notice-error" role="alert">
          Couldn’t load student visits. <a href="/teacher/stats">Try again</a>
        </p>
      ) : <VisitReport stats={data as VisitStats} />}
    </main>
  );
}
