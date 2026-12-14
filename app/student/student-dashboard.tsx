"use client";

import { StudyHome } from "./study/study-home";
import { useDashboardPanels } from "./use-dashboard-data";
import { overview } from "./study/plan";
import Link from "next/link";
import { Character } from "./avatar/character";
import { Pixel } from "./streak/art";
import { DailyCrown } from "./crown/daily-crown";
import { useDailyCrowns } from "./crown/use-daily-crowns";
import { useState } from "react";
import { PrizeShelf, StreakBar } from "./streak/streak-bar";
import { catalog, isAvatar, starter } from "./avatar/catalog";
import styles from "./student-dashboard.module.css";
import { graphingPath, quadraticsPath } from "./sat-math/practice/practice-data";
import LogoutButton from "./logout-button";
import NotificationCenter from "./notification-center";
import type { DashboardAssignment } from "@/lib/student-assignments";

type Props = { studentId: string; nickname: string; classes: string[]; assignments: DashboardAssignment[] };

const initialStudy = { ...overview(null), unavailable: false };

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
  return <div className="dashboard-card-actions">{assignment.pdfAvailable && <a className="dashboard-action dashboard-action-quiet" download href={`/api/assignments/${assignment.id}/answer-key.pdf`}>Download PDF <span>↓</span></a>}{assignment.action === "continue" && assignment.latestCompletedAttemptId && <Link prefetch={false} className="dashboard-action dashboard-action-quiet" href={`/student/assignments/${assignment.id}?attempt=${assignment.latestCompletedAttemptId}#attempt-result`}>Past results <span>→</span></Link>}{pageAction && <Link prefetch={false} className={`dashboard-action${assignment.action === "review" || assignment.action === "view" ? " dashboard-action-quiet" : ""}`} href={`/student/assignments/${assignment.id}`}>{pageAction}</Link>}</div>;
}

export function AssignmentCard({ assignment }: { assignment: DashboardAssignment }) {
  const score = scorePercent(assignment);
  return <article className={`dashboard-assignment-card assignment-kind-${assignment.kind}`}><div className="dashboard-card-main"><div className="dashboard-card-top"><span className={`assignment-kind-badge kind-${assignment.kind}`}>{assignment.kind === "homework" ? "Learning · Homework" : assignment.kind === "quiz" ? "Check · Quiz" : assignment.kind === "paper" ? "Answer sheet · Paper" : "Secure · Test"}</span><span className={`dashboard-status status-${assignment.status.toLowerCase().replaceAll(" ", "-")}`}>{assignment.status}</span><DueLabel assignment={assignment} compact /></div><h3>{assignment.title}</h3><p className="dashboard-class-label">{assignment.classNames.join(" · ") || "Your class"}</p>{assignment.description && <p className="dashboard-description">{assignment.description}</p>}{assignment.questionCount > 0 && <p className="dashboard-question-count">{assignment.questionCount} {assignment.questionCount === 1 ? "question" : "questions"}</p>}<Progress assignment={assignment} />{!assignment.completed && assignment.completedAttemptCount > 0 && <p className="dashboard-attempt-note">{assignment.completedAttemptCount} completed {assignment.completedAttemptCount === 1 ? "practice" : "practice attempts"} saved separately</p>}{assignment.completed && <p className="dashboard-result">{assignment.showScore && score !== null ? <><strong>{score}%</strong><span>{assignment.score} / {assignment.maxScore} points</span></> : <span>{assignment.kind === "homework" ? "Practice complete · review skills" : "Submitted"}</span>}</p>}</div><AssignmentAction assignment={assignment} /></article>;
}

const studyTools = [
  { href: "/student/sat-math/practice", label: "SAT practice", detail: "Continuous question bank", icon: "∑" },
  { href: quadraticsPath, label: "Quadratics practice", detail: "Factoring, roots and parabolas", icon: "x²" },
  { href: graphingPath, label: "Graphing practice", detail: "Use the graphing calculator", icon: "↗" },
  { href: "/student/sat-math/textbook", label: "SAT textbook", detail: "Read worked examples", icon: "▤" },
  { href: "/student/videos", label: "Video lessons", detail: "Watch lessons by topic", icon: "▶" },
  { href: "/student/sat-math", label: "SAT guide", detail: "Get to know the test", icon: "?" },
];

function ToolLink({ href, label, detail, icon }: typeof studyTools[number]) {
  return (
    <Link prefetch={false} href={href} className={styles.tool}>
      <span aria-hidden="true" className={styles.icon}>{icon}</span>
      <span><strong>{label}</strong><small>{detail}</small></span>
      <span aria-hidden="true" className={styles.arrow}>→</span>
    </Link>
  );
}

export default function StudentDashboard({
  studentId, nickname, classes, assignments,
}: Props) {
  const { details, progress, study } = useDashboardPanels(studentId);
  const { target: progressTarget, data: satSummary, failed: progressFailed, retry: retryProgress } = progress;
  const { target: studyTarget, data: studyData, failed: studyFailed, retry: retryStudy } = study;
  const avatar = isAvatar(details.data?.avatar) ? details.data.avatar : starter;
  const currentTopic = details.data?.currentTopic;
  const { standings, crowned } = useDailyCrowns();
  const [prizes, setPrizes] = useState<boolean | null>(null);
  // Assignments arrive in priority order, including overdue work that can still be continued.
  const next = assignments.find((assignment) => assignment.actionable);
  const filters = [
    { key: "todo", label: "To do", count: assignments.filter((a) => a.actionable && a.action === "start").length },
    { key: "in-progress", label: "In progress", count: assignments.filter((a) => a.actionable && a.action === "continue").length },
    { key: "completed", label: "Completed", count: assignments.filter((a) => a.completed).length },
  ];

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className="auth-brand"><span className="brand-mark" aria-hidden="true">∑</span>Jaguar Math</div>
          <div className={styles.account}>
            {details.data && <NotificationCenter initialNotifications={details.data.notifications} initialUnreadCount={details.data.unreadCount} studentId={studentId} />}
            {details.failed && <button className={styles.retry} onClick={details.retry}>Retry notifications & profile</button>}
            <LogoutButton />
          </div>
        </header>

        <div className={styles.intro}>
          <div>
            <h1>Hi, {nickname}.</h1>
            {classes.length > 0 && <p>{classes.join(" · ")}</p>}
          </div>
          <DailyCrown standings={standings} />
          <PrizeShelf studentId={studentId} open={() => setPrizes(true)} />
          <div className={styles.identity}>
            <Link prefetch={false} className={styles.avatar} href="/student/avatar" aria-label={`Edit avatar, ${catalog.animal[avatar.animal]}${crowned ? " wearing the daily crown" : ""}`} title="Edit avatar">
              <Character avatar={avatar} crowned={crowned} />
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 17.25V21h3.75L18 9.75 14.25 6 3 17.25ZM21 6.75a1 1 0 0 0 0-1.5L18.75 3a1 1 0 0 0-1.5 0l-2 2L19 8.75Z" />
              </svg>
            </Link>
            <Link prefetch={false} href="/student/cafe" className={styles.cafe}><span><Pixel tile={0} /></span>Café</Link>
          </div>
        </div>

        <StreakBar studentId={studentId} open={prizes} setOpen={setPrizes} />

        <div className={styles.work}>
          <section className={styles.feature} aria-labelledby="next-heading">
            <div className={styles.diagram} aria-hidden="true" />
            <div className={styles.featureBody}>
              <p className={styles.label}>Up next</p>
              <h2 id="next-heading">{next?.title ?? "You’re all caught up."}</h2>
              {next ? (
                <div className={styles.meta}>
                  {next.dueAt && <DueLabel assignment={next} compact />}
                  {next.action === "continue" && next.questionCount > 0 && <span>{next.answeredCount} of {next.questionCount} answered</span>}
                </div>
              ) : <p>{classes.length || assignments.length ? "No assignments need your attention." : "Your assignments will appear here when you join a class."}</p>}
              <Link prefetch={false} className={styles.primary} href={next ? `/student/assignments/${next.id}` : "/student/study"}>
                {next ? (next.action === "continue" ? "Continue assignment" : "Open assignment") : "Practice SAT Math"}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>

          <section className={styles.assessments} aria-labelledby="assessments-heading">
            <div className={styles.sectionTop}>
              <h2 id="assessments-heading">Assessments</h2>
              <Link prefetch={false} href="/student/assessments?filter=all" aria-label="View all assessments">View all <span aria-hidden="true">→</span></Link>
            </div>
            <nav aria-label="Assessments by status">
              {filters.map(({ key, label, count }) => (
                <Link prefetch={false} key={key} href={`/student/assessments?filter=${key}`}>
                  <span>{label}</span><strong>{count}</strong><span aria-hidden="true" className={styles.arrow}>→</span>
                </Link>
              ))}
            </nav>
          </section>
        </div>

        <div ref={studyTarget}>
          <StudyHome info={studyData ?? initialStudy} />
          {studyFailed && <button className={styles.retry} onClick={retryStudy}>Retry practice history</button>}
        </div>

        <div className={styles.tools}>
          <nav aria-labelledby="class-heading">
            <h2 id="class-heading">My learning</h2>
            <div ref={progressTarget} className={styles.links}>
              <div className={styles.record}>
                <ToolLink href="/student/records" label="Class record" icon="★" detail={currentTopic ? `Current topic · ${currentTopic.topic}` : "Class topics and grades"} />
                {currentTopic && (
                  <details className={styles.topic}>
                    <summary>Topic details</summary>
                    <div>
                      <strong>{currentTopic.className} · {currentTopic.label}</strong>
                      {currentTopic.focus && <p>{currentTopic.focus}</p>}
                      <p>{currentTopic.gradingMode === "classwork"
                        ? `Classwork grade · ${currentTopic.classworkGrade}%`
                        : `${currentTopic.stars} ${currentTopic.stars === 1 ? "star" : "stars"} · ${currentTopic.skulls} ${currentTopic.skulls === 1 ? "skull" : "skulls"}`}</p>
                    </div>
                  </details>
                )}
              </div>
              <ToolLink href="/student/progress" label="SAT progress" icon="%" detail={satSummary?.assessedSkills ? `${Math.round(satSummary.readiness)}% readiness · ${satSummary.assessedSkills} of ${satSummary.totalSkills} skills assessed` : "Track your readiness"} />
              {progressFailed && <button className={styles.retry} onClick={retryProgress}>Retry SAT summary</button>}
            </div>
          </nav>
          <nav aria-labelledby="study-heading">
            <h2 id="study-heading">Learning library</h2>
            <div className={styles.studyLinks}>{studyTools.map((tool) => <ToolLink key={tool.href} {...tool} />)}</div>
          </nav>
        </div>
      </div>
    </main>
  );
}
