import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import QuestionReview from "@/app/components/question-review";
import satTaxonomy from "@/data/sat_taxonomy.json";
import { textbookChapters, textbookPath } from "@/data/sat-textbook";
import { requireStudent } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import LogoutButton from "../../logout-button";
import { PracticeProgress } from "../../practice-progress";
import { graphingPath, isPracticeId, practicePath, practiceRunHref, quadraticsPath, type PracticeRun, type PracticeSet, type PracticeTopic, type PracticeView } from "./practice-data";
import { OfficialPractice, PracticeQuiz, PracticeSelector } from "./practice-forms";
import PracticeRunView from "./practice-run-view";
import styles from "./practice.module.css";

function PracticePageFrame({ children, resultId }: { children: ReactNode; resultId?: string }) {
  return <main className={`student-page ${styles.page}`}><div className={`student-container ${styles.container}`}>
    <header className="student-header">
      <Link className="auth-brand" href="/student"><span className="brand-mark" aria-hidden="true">∑</span>Jaguar Math</Link>
      <nav className="student-header-actions" aria-label="Student navigation">
        <Link href="/student/study">Self-study</Link><Link href="/student/assessments">Assessments</Link><Link href={textbookPath}>SAT Math textbook</Link><LogoutButton />
      </nav>
    </header>
    <PracticeProgress resultId={resultId}>{children}</PracticeProgress>
  </div></main>;
}

export default async function SatPracticePage({ searchParams }: { searchParams: Promise<{ run?: string; view?: string; q?: string; set?: string; chapter?: string; topic?: string }> }) {
  await requireStudent();
  const { run, view, q, set, chapter, topic } = await searchParams;
  const db = await createClient();
  if (typeof run === "string" && isPracticeId(run)) {
    const selectedView: PracticeView = view === "feedback" || view === "results" ? view : "question";
    const position = typeof q === "string" && /^[1-9]\d{0,8}$/.test(q) ? Number(q) : null;
    const { data, error } = await db.rpc("get_my_sat_practice_run", { p_run_id: run, p_view: selectedView, p_position: position });
    if (error || !data) return <PracticePageFrame><section className={styles.heading}>
      <h1>Practice session unavailable</h1><Link href={practicePath}>Return to practice</Link>
    </section></PracticePageFrame>;
    const progress = data as PracticeRun;
    if (selectedView === "feedback" && progress.answered === 0) redirect(practiceRunHref(run));
    if (selectedView === "question" && !progress.entries.length) redirect(practiceRunHref(run, "results"));
    return <PracticePageFrame><PracticeRunView run={progress} view={selectedView} /></PracticePageFrame>;
  }

  const active = typeof set === "string" && isPracticeId(set);
  const response = active
    ? await db.rpc("get_my_sat_practice", { p_set_id: set })
    : await db.rpc("sat_practice_topic_options").order("skill");
  const practice = active ? response.data as PracticeSet | null : null;
  const results = new Map(practice?.results?.map((result) => [result.id, result]));
  const score = practice?.results?.filter((result) => result.isCorrect).length ?? 0;
  const topics = !active ? (response.data ?? []) as PracticeTopic[] : [];
  const selectedChapter = practice
    ? textbookChapters.find(({ domain, skill }) => domain === practice.domain && skill === practice.skill)
    : topic === "graphing" ? undefined : textbookChapters.find(({ slug }) => slug === chapter)
      ?? (topic === "quadratics" ? textbookChapters.find(entry => entry.skill === "Quadratics") : undefined);
  const initialTopic = topics.find(({ domain, skill }) => domain === selectedChapter?.domain && skill === selectedChapter?.skill);
  const title = practice?.skill ?? satTaxonomy.domains.find(({ code }) => code === practice?.domain)?.name ?? "Mixed practice";
  const quadratics = topics.find((option) => option.is_collection && option.skill === "Quadratics");
  const graphing = topics.find(option => option.is_collection && option.domain === "GRAPHING");
  const useGrapher = !active && topic === "graphing";
  const focused = useGrapher || (!active && (topic === "quadratics" || selectedChapter?.skill === "Quadratics"));
  const collection = useGrapher ? graphing : quadratics;

  return <PracticePageFrame resultId={practice?.results ? practice.id : undefined}>
    <section className={styles.heading}>
      <p className="eyebrow">SAT Math practice</p>
      <h1>{practice ? title : useGrapher ? "Graphing calculator practice" : focused ? "Quadratics practice" : "Practice SAT Math"}</h1>
      <p>{practice?.results ? `${score} of ${practice.questions.length} correct. Review your answers below.` : practice ? `${practice.questions.length} questions. Submit when you’re ready to see your score and solutions.` : useGrapher ? "Find intersections, read curves, and explore shaded regions. Each graph opens with the equations ready to edit." : focused ? "Practice factoring, solving for roots, and interpreting parabolas." : "Answer in any order. Check each answer for feedback, then move on when you’re ready."}</p>
      {!active && (focused ? <Link href={practicePath}>Browse all practice topics</Link> : <nav className={styles.runActions} aria-label="Practice collections">
        {quadratics && <Link href={quadraticsPath}>Quadratics practice</Link>}
        {graphing && <Link href={graphingPath}>Graphing practice</Link>}
      </nav>)}
      {practice && <Link href={practicePath}>{practice.results ? "Build another set" : "Back to the selector"}</Link>}
      {selectedChapter && <p><Link href={`${textbookPath}/${selectedChapter.slug}`}>Read the chapter on {selectedChapter.title.toLowerCase()}</Link></p>}
      {selectedChapter && !active && !initialTopic && !response.error && <p>No practice questions are currently available for this chapter. You can choose another topic below.</p>}
    </section>

    {response.error || (active && !practice) ? <section className={styles.selector}>
      <p role="alert">{active ? "This practice set is unavailable." : "The topic list could not load."}</p>
      <Link href={practicePath}>Return to the selector</Link>
    </section> : practice?.results ? <section className={`answer-review ${styles.review}`} aria-label="Practice results">
      {practice.questions.map((question, index) => {
        const result = results.get(question.id);
        return <QuestionReview key={question.id} number={index + 1} {...question}
          studentAnswer={result?.answer ?? null} isCorrect={result?.isCorrect ?? null}
          correctAnswer={result?.correctAnswer} explanation={result?.explanation}
          earnedPoints={result?.isCorrect ? 1 : 0} points={1} showPoints={false} />;
      })}
      <Link className="teacher-button" href={practicePath}>Build another set</Link>
    </section> : practice ? <PracticeQuiz key={practice.id} setId={practice.id} questions={practice.questions} />
      : focused && !collection ? <section className={styles.selector}>No questions are available for this collection yet.</section>
      : <PracticeSelector key={focused ? collection?.skill : initialTopic?.skill ?? "mixed"} topics={focused ? topics : topics.filter(option => option !== graphing)} initialTopic={focused ? collection : initialTopic} focused={focused} />}
    {!active && <OfficialPractice />}
  </PracticePageFrame>;
}
