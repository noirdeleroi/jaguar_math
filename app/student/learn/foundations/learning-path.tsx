"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import MathText from "@/app/components/math-text";
import { chapterHref, textbookPath } from "@/lib/textbook-path";
import {
  checkCount, course, diagnostic, diagnosticId, lessonTotal, practiceCount,
  recommendations, steps, type Progress,
} from "@/lib/foundations";
import { saveFoundation } from "./actions";
import s from "./path.module.css";

type Titles = Record<string, string>;

export default function LearningPath({ initial, titles }: { initial: Progress; titles: Titles }) {
  const [answers, setAnswers] = useState(initial.diagnostic);
  const [taking, setTaking] = useState(false);
  const { lessons } = initial;
  const { next, priority, complete } = recommendations({ lessons, diagnostic: answers });
  const score = diagnostic.filter((q,i) => answers[i] === String(q.key)).length;
  const count = (slug: string) => Object.keys(lessons[slug] ?? {}).length;
  const heading = useRef<HTMLHeadingElement>(null);
  function finish(value?: string) {
    if (value) setAnswers(value);
    setTaking(false);
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }

  return <>
    <header className={s.header}>
      <div>
        <h1 ref={heading} tabIndex={-1}>Your Foundations path</h1>
        <p>Build your math skills at your own pace. This progress stays separate from SAT readiness.</p>
      </div>
      <div className={s.meter}>
        <strong>{complete} of {steps.length} lessons complete</strong>
        <progress aria-label="Lessons complete" value={complete} max={steps.length} />
      </div>
    </header>
    {taking ? <Diagnostic onFinish={finish} /> : <div className={s.cards} data-new={!answers && Object.keys(lessons).length === 0}>
      <section className={s.feature}>
        <span className={s.label}>{!next ? "Course complete" : priority.length ? "Recommended review" :
          count(next) ? "Continue learning" : "Up next"}</span>
        <h2>{next ? titles[next] : "You finished all 26 lessons"}</h2>
        <p>{!next ? "Keep your skills fresh with SAT practice." :
          priority.length ? "Your diagnostic suggests starting here. You can choose any lesson below." :
          count(next) ? "Your correct answers are saved. Pick up where you left off." :
          "Follow the suggested order or choose any lesson below."}</p>
        <Link className={s.cta} prefetch={false} href={next ? chapterHref(next) : textbookPath}>
          {next ? count(next) ? "Continue lesson" : "Start lesson" : "Explore SAT Math"} →
        </Link>
      </section>
      <section className={s.card}>
        <span className={s.label}>Optional diagnostic</span>
        <h2>{answers ? score + " of " + diagnostic.length + " correct" : "Where should I start?"}</h2>
        <p>{answers ? priority.length ? "Lessons to review are marked in your path." :
          "You’ve covered the skills flagged by this check. Explore the lessons below." :
          "Try eight short questions to find skills worth reviewing. You can retake the check anytime."}</p>
        <button className={s.outline} onClick={() => setTaking(true)}>{answers ? "Retake diagnostic" : "Start diagnostic"}</button>
      </section>
    </div>}
    {!taking && answers && <details className={s.review} key={answers}>
      <summary>Review your diagnostic answers</summary>
      <ol>{diagnostic.map(({question,choices,key,why,slug},i) => <li key={slug}>
        <strong>{Number(answers[i]) === key ? "Correct" : "Review"}</strong> · <MathText>{question}</MathText>
        <p>You chose <MathText>{choices[Number(answers[i])]}</MathText>. The answer is <MathText>{choices[key]}</MathText>. <MathText>{why}</MathText></p>
        <Link href={chapterHref(slug)} prefetch={false}>{titles[slug]} →</Link>
      </li>)}</ol>
    </details>}
    <h2 className={s.sectionTitle}>Suggested lesson order</h2>
    <p>Finish all {checkCount} checks and {practiceCount} practice questions to complete a lesson. Retries keep your credit.</p>
    {course.map(({ name, lessons: unit },i) => <section key={name} className={s.unit}>
      <h3><span>{String(i+1).padStart(2,"0")}</span>{name}</h3>
      <ol>{unit.map(([slug]) => {
        const total = count(slug);
        return <li key={slug}>
          <Link href={chapterHref(slug)} prefetch={false} data-next={slug === next}>
            <span>{titles[slug]} {priority.includes(slug) && <small>Review</small>}</span>
            <span className={s.total}>{total === lessonTotal ? "✓ Complete" : total + " / " + lessonTotal} →</span>
          </Link>
        </li>;
      })}</ol>
    </section>)}
  </>;
}

function Diagnostic({ onFinish }: { onFinish: (answers?: string) => void }) {
  const [responses, setResponses] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const current = diagnostic[index];
  const last = index === diagnostic.length - 1;
  const heading = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }, [index]);
  function move(i: number) {
    setFailed(false);
    setIndex(i);
  }
  async function submit() {
    if (!last) return move(index+1);
    setSaving(true);
    const value = responses.join("");
    const ok = await saveFoundation(diagnosticId, -1, value).catch(() => false);
    if (ok) onFinish(value);
    else {
      setFailed(true);
      setSaving(false);
    }
  }
  return <section className={s.quiz} aria-label="Foundations diagnostic">
    <span className={s.label}>Question {index+1} of {diagnostic.length}</span>
    <h2 ref={heading} tabIndex={-1}><MathText>{current.question}</MathText></h2>
    <div className={s.options}>
      {current.choices.map((choice,i) => <button key={choice} disabled={saving} aria-pressed={responses[index] === i}
        onClick={() => { const copy = responses.slice(); copy[index] = i; setResponses(copy); }}>
        <strong>{"ABCD"[i]}</strong><MathText>{choice}</MathText>
      </button>)}
    </div>
    <div className={s.actions}>
      <button className={s.outline} disabled={saving} onClick={() => onFinish()}>Cancel</button>
      {index > 0 && <button className={s.outline} disabled={saving} onClick={() => move(index-1)}>Back</button>}
      <button className={s.cta} disabled={saving || responses[index] === undefined} onClick={submit}>
        {saving ? "Saving…" : last ? "Save and see results" : "Next question →"}
      </button>
    </div>
    {failed && <p role="alert">Couldn’t save your result. Try saving again.</p>}
    <p>Only a finished diagnostic replaces your previous result.</p>
  </section>;
}
