"use client";

import Link from "next/link";
import LogoutButton from "./logout-button";
import NotificationCenter from "./notification-center";
import type { DashboardAssignment } from "@/lib/student-assignments";
import type { StudentNotification } from "@/lib/student-notifications";
import type { StudentCurrentTopic } from "@/lib/student-current-topic";

type SatSummary = { readiness: number; assessedSkills: number; totalSkills: number };
type Props = { studentId: string; nickname: string; email: string | null; classes: string[]; assignments: DashboardAssignment[]; notifications: StudentNotification[]; unreadNotificationCount: number; satSummary: SatSummary; currentTopic: StudentCurrentTopic | null };

const greeting = () => { const hour = new Date().getHours(); return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"; };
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

function AssignmentAction({ assignment }: { assignment: DashboardAssignment }) {
  const pageAction = assignment.action === "start" ? <>Open {assignment.kind} <span>→</span></> : assignment.action === "continue" ? <>Continue <span>→</span></> : assignment.action === "review" ? <>Review <span>→</span></> : assignment.action === "view" ? <>View <span>→</span></> : null;
  if (!pageAction && !assignment.pdfAvailable) return null;
  return <div className="dashboard-card-actions">{assignment.pdfAvailable && <a className="dashboard-action dashboard-action-quiet" download href={`/api/assignments/${assignment.id}/answer-key.pdf`}>Download PDF <span>↓</span></a>}{assignment.action === "continue" && assignment.latestCompletedAttemptId && <Link className="dashboard-action dashboard-action-quiet" href={`/student/assignments/${assignment.id}?attempt=${assignment.latestCompletedAttemptId}#attempt-result`}>Past results <span>→</span></Link>}{pageAction && <Link className={`dashboard-action${assignment.action === "review" || assignment.action === "view" ? " dashboard-action-quiet" : ""}`} href={`/student/assignments/${assignment.id}`}>{pageAction}</Link>}</div>;
}

export function AssignmentCard({ assignment }: { assignment: DashboardAssignment }) {
  const score = scorePercent(assignment);
  return <article className={`dashboard-assignment-card assignment-kind-${assignment.kind}`}><div className="dashboard-card-main"><div className="dashboard-card-top"><span className={`assignment-kind-badge kind-${assignment.kind}`}>{assignment.kind === "homework" ? "Learning · Homework" : assignment.kind === "quiz" ? "Check · Quiz" : assignment.kind === "paper" ? "Answer sheet · Paper" : "Secure · Test"}</span><span className={`dashboard-status status-${assignment.status.toLowerCase().replaceAll(" ", "-")}`}>{assignment.status}</span><DueLabel assignment={assignment} compact /></div><h3>{assignment.title}</h3><p className="dashboard-class-label">{assignment.classNames.join(" · ") || "Your class"}</p>{assignment.description && <p className="dashboard-description">{assignment.description}</p>}{assignment.questionCount > 0 && <p className="dashboard-question-count">{assignment.questionCount} {assignment.questionCount === 1 ? "question" : "questions"}</p>}<Progress assignment={assignment} />{!assignment.completed && assignment.completedAttemptCount > 0 && <p className="dashboard-attempt-note">{assignment.completedAttemptCount} completed {assignment.completedAttemptCount === 1 ? "practice" : "practice attempts"} saved separately</p>}{assignment.completed && <p className="dashboard-result">{assignment.showScore && score !== null ? <><strong>{score}%</strong><span>{assignment.score} / {assignment.maxScore} points</span></> : <span>{assignment.kind === "homework" ? "Practice complete · review skills" : "Submitted"}</span>}</p>}</div><AssignmentAction assignment={assignment} /></article>;
}

function DashboardReadiness({ summary }: { summary: SatSummary }) {
  const readiness = Math.round(summary.readiness);
  return (
    <Link className="dashboard-readiness" href="/student/progress" aria-label={`View SAT Math progress: ${readiness}% ready`}>
      <span>Your readiness</span>
      <strong>{readiness}%</strong>
      <i aria-hidden="true"><em style={{ width: `${Math.max(0, Math.min(100, summary.readiness))}%` }} /></i>
      <small>{summary.assessedSkills} of {summary.totalSkills} skills assessed</small>
      <b>View progress <span aria-hidden="true">→</span></b>
    </Link>
  );
}

function ActiveAssignments({ assignments }: { assignments: DashboardAssignment[] }) {
  return (
    <section className="dashboard-active-assignments" aria-labelledby="active-assignments-title">
      <header>
        <div>
          <p className="eyebrow">Needs attention</p>
          <h2 id="active-assignments-title">{assignments.length === 1 ? "Active assessment" : `${assignments.length} active assessments`}</h2>
        </div>
        <Link className="dashboard-active-all" href="/student/assessments?filter=todo">View all <span aria-hidden="true">→</span></Link>
      </header>
      <div className="dashboard-active-assignment-list">
        {assignments.map((assignment) => (
          <article className="dashboard-active-assignment-card" key={assignment.id}>
            <div className="dashboard-card-main">
              <div className="dashboard-card-top">
                <span className={`dashboard-status status-${assignment.status.toLowerCase().replaceAll(" ", "-")}`}>{assignment.status}</span>
                <DueLabel assignment={assignment} compact />
              </div>
              <h3>{assignment.title}</h3>
              <p className="dashboard-class-label">{assignment.classNames.join(" · ") || "Your class"}</p>
              <Progress assignment={assignment} />
            </div>
            <AssignmentAction assignment={assignment} />
          </article>
        ))}
      </div>
    </section>
  );
}

function SatPreparation() {
  return (
    <section className="dashboard-sat-guide" aria-labelledby="sat-guide-title">
      <header>
        <div>
          <p className="eyebrow">SAT preparation</p>
          <h2 id="sat-guide-title">How to prepare for the SAT?</h2>
          <p>Choose a resource and take the next small step.</p>
        </div>
      </header>
      <div className="dashboard-sat-options">
        <Link href="/student/sat-math/textbook">
          <span className="dashboard-option-icon" aria-hidden="true">▤</span>
          <span><strong>Read the SAT Math textbook</strong><small>Learn each skill through worked examples and quick checks.</small></span>
          <b aria-hidden="true">→</b>
        </Link>
        <Link href="/student/sat-math/practice">
          <span className="dashboard-option-icon" aria-hidden="true">∑</span>
          <span><strong>Practice SAT Math</strong><small>Choose a topic and work through a set of questions.</small></span>
          <b aria-hidden="true">→</b>
        </Link>
        <Link href="/student/sat-math">
          <span className="dashboard-option-icon" aria-hidden="true">01</span>
          <span><strong>Learn about the SAT</strong><small>Understand the test and the math skills it covers.</small></span>
          <b aria-hidden="true">→</b>
        </Link>
        <Link href="/student/videos">
          <span className="dashboard-option-icon dashboard-option-video" aria-hidden="true">▶</span>
          <span><strong>Watch videos to become better at SAT</strong><small>Study 125 YouTube lessons organized by topic.</small></span>
          <b aria-hidden="true">→</b>
        </Link>
      </div>
    </section>
  );
}

export default function StudentDashboard({ studentId, nickname, email, classes, assignments, notifications, unreadNotificationCount, satSummary, currentTopic }: Props) {
  const actionable = assignments.filter((assignment) => assignment.actionable); const toDo = actionable.filter((assignment) => assignment.action === "start"); const inProgress = actionable.filter((assignment) => assignment.action === "continue"); const completed = assignments.filter((assignment) => assignment.completed);
  return <main className="student-page"><div className="student-container student-dashboard-container"><header className="student-header"><div className="auth-brand"><span className="brand-mark" aria-hidden="true">∑</span>Jaguar Math</div><nav className="student-header-actions" aria-label="Student menu"><Link href="/student/assessments">Assessments</Link><Link href="/student/records">Class record</Link><Link href="/student/progress">Progress</Link><Link href="/student/sat-math">SAT info</Link><Link className="student-nav-video" href="/student/videos"><span aria-hidden="true">▶</span> Study YouTube Videos</Link><NotificationCenter initialNotifications={notifications} initialUnreadCount={unreadNotificationCount} studentId={studentId} /><LogoutButton /></nav></header><section className="dashboard-welcome"><div className="dashboard-welcome-copy"><p className="eyebrow">Student space</p><h1 suppressHydrationWarning>{greeting()}, {nickname}.</h1>{classes.length ? <p>{classes.join(" · ")}</p> : <p>{email || "Your Jaguar Math workspace"}</p>}</div><DashboardReadiness summary={satSummary} /></section>{currentTopic ? <section className="dashboard-current-week" aria-label={`Current topic ${currentTopic.topic}`}><div><span>Current topic</span><strong>{currentTopic.label}</strong><small>{currentTopic.className}</small></div><div className="dashboard-current-topic-main"><span>Grade {currentTopic.gradeLevel}</span><h2>{currentTopic.topic}</h2>{currentTopic.focus ? <small>{currentTopic.focus}</small> : null}<Link className="dashboard-current-week-link" href="/student/records">View your class record <b aria-hidden="true">→</b></Link></div><div className={`dashboard-topic-result result-${currentTopic.gradingMode}`}>{currentTopic.gradingMode === "classwork" ? <><span>Classwork grade</span><strong>{currentTopic.classworkGrade}%</strong></> : <><span>Your topic result</span><strong>★ {currentTopic.stars}</strong><small>💀 {currentTopic.skulls} {currentTopic.skulls === 1 ? "skull" : "skulls"}</small></>}</div></section> : null}{actionable.length ? <ActiveAssignments assignments={actionable} /> : <section className="dashboard-caught-up"><p className="eyebrow">Your workspace</p><h2>You&apos;re all caught up.</h2><p>{assignments.length ? "Completed work is available on your Assessments page." : classes.length ? "Your teachers have not published any assignments yet." : "You are not enrolled in a class yet."}</p></section>}<nav className="dashboard-summary" aria-label="Assessment summary"><Link className="dashboard-summary-card" href="/student/assessments?filter=todo"><span>To do</span><strong>{toDo.length}</strong></Link><Link className="dashboard-summary-card" href="/student/assessments?filter=in-progress"><span>In progress</span><strong>{inProgress.length}</strong></Link><Link className="dashboard-summary-card" href="/student/assessments?filter=completed"><span>Completed</span><strong>{completed.length}</strong></Link></nav><SatPreparation /></div></main>;
}
