import Link from "next/link";
import QuestionReview from "@/app/components/question-review";
import satTaxonomy from "@/data/sat_taxonomy.json";
import { textbookChapters, textbookPath } from "@/data/sat-textbook";
import { requireStudent } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import LogoutButton from "../../logout-button";
import { isPracticeId, practicePath, type PracticeSet, type PracticeTopic } from "./practice-data";
import { PracticeQuiz, PracticeSelector } from "./practice-forms";
import styles from "./practice.module.css";

export default async function SatPracticePage({ searchParams }: { searchParams: Promise<{ set?: string; chapter?: string }> }) {
  await requireStudent();
  const { set, chapter } = await searchParams;
  const db = await createClient();
  const active = typeof set === "string" && isPracticeId(set);
  const response = active
    ? await db.rpc("get_my_sat_practice", { p_set_id: set })
    : await db.rpc("sat_practice_topics").order("skill");
  const practice = active ? response.data as PracticeSet | null : null;
  const results = new Map(practice?.results?.map((result) => [result.id, result]));
  const score = practice?.results?.filter((result) => result.isCorrect).length ?? 0;
  const topics = !active ? (response.data ?? []) as PracticeTopic[] : [];
  const selectedChapter = practice
    ? textbookChapters.find(({ domain, skill }) => domain === practice.domain && skill === practice.skill)
    : textbookChapters.find(({ slug }) => slug === chapter);
  const initialTopic = topics.find(({ domain, skill }) => domain === selectedChapter?.domain && skill === selectedChapter?.skill);
  const title = practice?.skill ?? satTaxonomy.domains.find(({ code }) => code === practice?.domain)?.name ?? "Mixed practice";

  return <main className="student-page"><div className={`student-container ${styles.container}`}>
    <header className="student-header">
      <Link className="auth-brand" href="/student"><span className="brand-mark" aria-hidden="true">∑</span>Jaguar Math</Link>
      <nav className="student-header-actions" aria-label="Student navigation">
        <Link href="/student/assessments">Assessments</Link><Link href={textbookPath}>SAT Math textbook</Link><LogoutButton />
      </nav>
    </header>

    <section className={styles.heading}>
      <p className="eyebrow">SAT Math practice</p>
      <h1>{practice ? title : "Build a practice set"}</h1>
      <p>{practice?.results ? `${score} of ${practice.questions.length} correct. Review your answers below.` : practice ? `${practice.questions.length} questions. Submit when you’re ready to see your score and solutions.` : "Pick an area or a topic and practice at your own pace."}</p>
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
    </section> : practice ? <PracticeQuiz key={practice.id} setId={practice.id} questions={practice.questions} /> : <PracticeSelector key={initialTopic?.skill ?? "mixed"} topics={topics} initialTopic={initialTopic} />}
  </div></main>;
}
