import "server-only";
import { createClient } from "@/lib/supabase/server";
import { assignmentPdfIsAvailable } from "@/lib/homework-pdf-release";

export type DashboardAssignment = { id: string; title: string; description: string | null; kind: string; dueAt: string | null; classNames: string[]; status: "Not started" | "In progress" | "Submitted" | "Completed" | "Overdue" | "Closed"; questionCount: number; answeredCount: number; score: number | null; maxScore: number | null; showScore: boolean; submittedAt: string | null; completedAttemptCount: number; latestCompletedAttemptId: string | null; action: "start" | "continue" | "review" | "view" | null; actionable: boolean; completed: boolean; overdue: boolean; pdfAvailable: boolean };
export type StudentClassroom = { id: string; name: string; gradeLevel: number; teacherId: string; nickname: string | null };

type Assignment = { id: string; title: string; description: string | null; kind: string; status: "published" | "closed"; due_at: string | null; class_names: string[]; attempts: Attempt[] | null; question_count: number; show_score_after_submit: boolean; homework_pdf_released_at: string | null; paper_scan_enabled: boolean };
type Attempt = { id: string; attempt_count: number; answered_count: number | null; status: "in_progress" | "submitted"; submitted_at: string | null; score: number | null; max_score: number | null; attempt_number: number };

function assignmentPriority(assignment: DashboardAssignment) {
  if (assignment.status === "Overdue" && assignment.action === "continue") return 0;
  if (assignment.action === "continue" && assignment.dueAt) return 1;
  if (assignment.action === "start" && assignment.dueAt) return 2;
  if (assignment.action === "continue") return 3;
  if (assignment.action === "start") return 4;
  return 5;
}

export async function getStudentAssignments() {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("student_assignment_list");
  if (error || !data) {
    console.error("[student-assignments] list unavailable", error?.code);
    throw new Error("Unable to load assignments");
  }
  const { assignments: assignmentRows, classes } = data as {
    assignments: Assignment[];
    classes: { id: string; name: string; grade_level: number; teacher_id: string; nickname: string | null }[];
  };
  const now = Date.now(); const dashboardAssignments: DashboardAssignment[] = assignmentRows.map((assignment) => {
    const assignmentAttempts = assignment.attempts ?? []; const active = assignmentAttempts.find((attempt) => attempt.status === "in_progress"); const activeIsCurrent = Boolean(active && assignment.status === "published"); const submitted = assignmentAttempts.find((attempt) => attempt.status === "submitted"); const displayedResult = activeIsCurrent ? undefined : submitted; const overdue = assignment.status === "published" && Boolean(assignment.due_at && new Date(assignment.due_at).getTime() < now);
    const questionCount = assignment.question_count; let status: DashboardAssignment["status"]; let action: DashboardAssignment["action"] = null; let actionable = false;
    if (assignment.status === "closed" && submitted) { status = "Completed"; action = "review"; }
    else if (assignment.status === "closed") { status = "Closed"; action = "view"; }
    else if (active) { status = overdue ? "Overdue" : "In progress"; action = "continue"; actionable = true; }
    else if (submitted) { status = "Completed"; action = "review"; }
    else if (overdue) { status = "Overdue"; action = "view"; }
    else { status = "Not started"; action = "start"; actionable = true; }
    if (assignment.paper_scan_enabled && !submitted) { status = "Not started"; action = "view"; actionable = false; }
    return { id: assignment.id, title: assignment.title, description: assignment.description, kind: assignment.kind, dueAt: assignment.due_at, classNames: assignment.class_names, status, questionCount, answeredCount: activeIsCurrent && active ? active.answered_count ?? 0 : 0, score: displayedResult?.score ?? null, maxScore: displayedResult?.max_score ?? null, showScore: assignment.kind !== "homework" && assignment.show_score_after_submit, submittedAt: submitted?.submitted_at ?? null, completedAttemptCount: submitted?.attempt_count ?? 0, latestCompletedAttemptId: submitted?.id ?? null, action, actionable, completed: Boolean(submitted && !activeIsCurrent), overdue, pdfAvailable: assignmentPdfIsAvailable({ kind: assignment.kind, dueAt: assignment.due_at, releasedAt: assignment.homework_pdf_released_at }, now) };
  });
  dashboardAssignments.sort((left, right) => {
    if (left.actionable !== right.actionable) return left.actionable ? -1 : 1;
    if (left.actionable) { const priority = assignmentPriority(left) - assignmentPriority(right); if (priority) return priority; const leftDue = left.dueAt ? new Date(left.dueAt).getTime() : Number.POSITIVE_INFINITY; const rightDue = right.dueAt ? new Date(right.dueAt).getTime() : Number.POSITIVE_INFINITY; return leftDue - rightDue; }
    if (left.completed !== right.completed) return left.completed ? -1 : 1;
    return new Date(right.submittedAt ?? 0).getTime() - new Date(left.submittedAt ?? 0).getTime();
  });
  const classrooms: StudentClassroom[] = classes.map((classroom) => ({ id: classroom.id, name: classroom.name, gradeLevel: classroom.grade_level, teacherId: classroom.teacher_id, nickname: classroom.nickname }));
  return { assignments: dashboardAssignments, classes: classes.map((item) => item.name), classrooms };
}
