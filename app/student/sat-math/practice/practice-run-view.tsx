import Link from "next/link";
import QuestionReview from "@/app/components/question-review";
import satTaxonomy from "@/data/sat_taxonomy.json";
import { textbookChapters, textbookPath } from "@/data/sat-textbook";
import { PracticeQuestionForm } from "./practice-forms";
import { practicePath, practiceRunHref, type PracticeRun, type PracticeView } from "./practice-data";
import styles from "./practice.module.css";

function ReviewedQuestion({ entry }: { entry: PracticeRun["entries"][number] }) {
  const { result, question, position } = entry;
  if (!result) return null;
  return <QuestionReview number={position} {...question} studentAnswer={result.answer} isCorrect={result.isCorrect}
    correctAnswer={result.correctAnswer} explanation={result.explanation} earnedPoints={result.isCorrect ? 1 : 0}
    points={1} showPoints={false} />;
}

export default function PracticeRunView({ run, view }: { run: PracticeRun; view: PracticeView }) {
  const chapter = textbookChapters.find(({ domain, skill }) => domain === run.domain && skill === run.skill);
  const topic = run.skill ?? satTaxonomy.domains.find(({ code }) => code === run.domain)?.name ?? "Mixed practice";
  const selectorHref = chapter && chapter.skill !== "Quadratics" ? `${practicePath}?chapter=${encodeURIComponent(chapter.slug)}` : practicePath;
  const completed = run.answered === run.total;
  const current = run.entries[0];
  const questionHref = practiceRunHref(run.id);
  const resultsHref = practiceRunHref(run.id, "results");

  return <>
    <section className={`${styles.heading} ${styles.runHeading}`}>
      <p className="eyebrow">SAT Math practice</p>
      <h1>{view === "results" ? "Practice results" : topic}</h1>
      {view === "results" && <p>{topic}</p>}
      <div className={styles.runProgress}>
        <span>{run.answered} of {run.total} answered</span>
        <progress aria-label="Questions answered" max={run.total} value={run.answered} />
        <span>{run.correct} correct</span>
      </div>
      <nav className={styles.runActions} aria-label="Practice navigation">
        {view === "results" ? (
          <Link href={completed ? selectorHref : questionHref} className="teacher-button" prefetch={false}>{completed ? "Choose another practice session" : "Continue practice"}</Link>
        ) : <Link href={resultsHref} className="secondary-inline-button" prefetch={false}>View results</Link>}
        {view !== "results" || !completed ? <Link className={styles.textLink} href={selectorHref}>Choose a topic</Link> : null}
        {chapter && <Link className={styles.textLink} href={`${textbookPath}/${chapter.slug}`}>Read this chapter</Link>}
      </nav>
    </section>

    {view === "results" ? (
      run.entries.length ? <section className={`answer-review ${styles.review}`} aria-label="Reviewed questions">
        {completed && <p className={styles.complete}>You reached the end of this practice session.</p>}
        {run.entries.map((entry) => <ReviewedQuestion key={entry.question.id} entry={entry} />)}
      </section> : <section className={styles.selector}><p>Check an answer to see it here.</p></section>
    ) : view === "feedback" && current?.result ? (
      <section className={`${styles.review} ${styles.feedback}`} aria-label="Answer feedback">
        <ReviewedQuestion entry={current} />
        <Link href={completed ? resultsHref : questionHref} className="teacher-button" prefetch={false}>{completed ? "See full results" : "Next question"}</Link>
      </section>
    ) : current && view === "question" ? (
      <PracticeQuestionForm key={current.question.id} question={current.question} runId={run.id} position={current.position} />
    ) : null}
  </>;
}
