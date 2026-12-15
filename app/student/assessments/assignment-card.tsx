import Link from "next/link";
import type { DashboardAssignment } from "@/lib/student-assignments";

const scorePercent = (assignment: DashboardAssignment) => assignment.maxScore && assignment.maxScore > 0 && assignment.score !== null ? Math.round((assignment.score / assignment.maxScore) * 100) : null;

function DueLabel({ assignment, compact = false }: { assignment: DashboardAssignment; compact?: boolean }) {
  if (!assignment.dueAt) return <span className="dashboard-due">No due date</span>;
  const due = new Date(assignment.dueAt); const prefix = assignment.kind === "homework" && assignment.completed && assignment.overdue ? "Closed at deadline" : assignment.overdue ? "Overdue" : "Due"; const value = Number.isNaN(due.getTime()) ? "No due date" : `${prefix}: ${due.toLocaleString(undefined, { dateStyle: compact ? "medium" : "full", timeStyle: "short" })}`;
  return <span className={`dashboard-due ${assignment.overdue ? "is-overdue" : ""}`} suppressHydrationWarning>{value}</span>;
}

function Progress({ assignment }: { assignment: DashboardAssignment }) {
  if (!assignment.questionCount || (assignment.status !== "In progress" && !(assignment.overdue && assignment.action === "continue"))) return null;
  const percent = Math.round((assignment.answeredCount / assignment.questionCount) * 100);
  return <div className="dashboard-progress"><div><span>{assignment.answeredCount} of {assignment.questionCount} questions answered</span><b>{percent}%</b></div><i><em style={{ width: `${percent}%` }} /></i></div>;
}

function AssignmentAction({ assignment, filter }: { assignment: DashboardAssignment; filter: string }) {
  const pageAction = assignment.action === "start" ? <>Open {assignment.kind} <span>→</span></> : assignment.action === "continue" ? <>Continue <span>→</span></> : assignment.action === "review" ? <>Review <span>→</span></> : assignment.action === "view" ? <>View <span>→</span></> : null;
  if (!pageAction && !assignment.pdfAvailable) return null;
  return <div className="dashboard-card-actions">{assignment.pdfAvailable && <a className="dashboard-action dashboard-action-quiet" download href={`/api/assignments/${assignment.id}/answer-key.pdf`}>Download PDF <span>↓</span></a>}{assignment.action === "continue" && assignment.latestCompletedAttemptId && <Link prefetch={false} className="dashboard-action dashboard-action-quiet" href={`/student/assignments/${assignment.id}?filter=${filter}&attempt=${assignment.latestCompletedAttemptId}#attempt-result`}>Past results <span>→</span></Link>}{pageAction && <Link prefetch={false} className={`dashboard-action${assignment.action === "review" || assignment.action === "view" ? " dashboard-action-quiet" : ""}`} href={`/student/assignments/${assignment.id}?filter=${filter}`}>{pageAction}</Link>}</div>;
}

export function AssignmentCard({ assignment, filter }: { assignment: DashboardAssignment; filter: string }) {
  const score = scorePercent(assignment);
  return <article className={`dashboard-assignment-card assignment-kind-${assignment.kind}`}><div className="dashboard-card-main"><div className="dashboard-card-top"><span className={`assignment-kind-badge kind-${assignment.kind}`}>{assignment.kind === "homework" ? "Learning · Homework" : assignment.kind === "quiz" ? "Check · Quiz" : assignment.kind === "paper" ? "Answer sheet · Paper" : "Secure · Test"}</span><span className={`dashboard-status status-${assignment.status.toLowerCase().replaceAll(" ", "-")}`}>{assignment.status}</span><DueLabel assignment={assignment} compact /></div><h3>{assignment.title}</h3><p className="dashboard-class-label">{assignment.classNames.join(" · ") || "Your class"}</p>{assignment.description && <p className="dashboard-description">{assignment.description}</p>}{assignment.questionCount > 0 && <p className="dashboard-question-count">{assignment.questionCount} {assignment.questionCount === 1 ? "question" : "questions"}</p>}<Progress assignment={assignment} />{!assignment.completed && assignment.completedAttemptCount > 0 && <p className="dashboard-attempt-note">{assignment.completedAttemptCount} completed {assignment.completedAttemptCount === 1 ? "practice" : "practice attempts"} saved separately</p>}{assignment.completed && <p className="dashboard-result">{assignment.showScore && score !== null ? <><strong>{score}%</strong><span>{assignment.score} / {assignment.maxScore} points</span></> : <span>{assignment.kind === "homework" ? "Practice complete · review skills" : "Submitted"}</span>}</p>}</div><AssignmentAction assignment={assignment} filter={filter} /></article>;
}
