"use client";

import Link from "next/link";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import MathText from "@/app/components/math-text";
import { roundedReadiness } from "@/lib/sat-readiness";
import { Character } from "../avatar/character";
import { isAvatar, starter } from "../avatar/catalog";
import { useStudentFrame } from "../cafe-header";
import { usePracticeTotals } from "../aura";
import { PracticeAnswerFields } from "../sat-math/practice/practice-forms";
import { Grid } from "../sat-math/textbook/coordinate-grid";
import { QuickLesson } from "../study/setup";
import { checkToday, openToday, saveToday, type Activity } from "./actions";
import s from "./today.module.css";

function Feedback({ activity }: { activity: Activity }) {
  const { result, question, step, helped } = activity;
  if (!result) return null;
  const option = question.options?.find(o => o.id === result.correctAnswer);
  const hit = result.isCorrect;
  const basic = step.slot !== undefined;
  return (
    <div className={s.feedback} data-correct={hit} role="status">
      <h2>{hit ? "Correct!" : "Not quite"}</h2>
      {!hit && <p>Correct answer · <MathText>{option?.text ?? result.correctAnswer}</MathText></p>}
      {result.explanation && <details open={!hit}>
        <summary>See the solution</summary>
        <MathText>{result.explanation}</MathText>
      </details>}
      {basic ? <p>{hit ? "Saved in Foundations." : "Let’s work through another example."}</p> :
        (!hit || helped) && <p>{helped && hit ? "Practice credit earned. Try the next one without help. " : ""}
          Saved for spaced review.</p>}
    </div>
  );
}

export default function Today() {
  const { details, readiness } = useStudentFrame();
  const { refresh: refreshAura } = usePracticeTotals();
  const avatar = isAvatar(details.data?.avatar) ? details.data.avatar : starter;
  const [activity, setActivity] = useState<Activity>();
  const [busy, setBusy] = useState("Finding your next question…");
  const [error, setError] = useState(false);
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const saves = useRef(0);
  const top = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);

  function focus(ref: typeof top) {
    requestAnimationFrame(() => {
      ref.current?.focus({ preventScroll: true });
      ref.current?.scrollIntoView({ block: "nearest" });
    });
  }

  async function load(advance?: string) {
    setBusy("Finding your next question…");
    setError(false);
    try {
      const next = await openToday(advance);
      if (!next) throw new Error();
      setActivity(next);
      setStatus("");
      setPaused(false);
      if (advance) focus(top);
    } catch {
      setError(true);
    } finally {
      setBusy("");
    }
  }

  const initialLoad = useEffectEvent(() => void load());
  useEffect(() => {
    const start = setTimeout(initialLoad, 0);
    return () => clearTimeout(start);
  }, []);

  async function save(next: Activity, version: number) {
    try {
      const ok = await saveToday(next.revision, next.draft, next.reading, next.helped);
      if (version === saves.current) setStatus(ok ? "Saved" : "Unsaved");
      return ok;
    } catch {
      if (version === saves.current) setStatus("Unsaved");
      return false;
    }
  }

  function edit(change: Partial<Activity>) {
    if (!activity || busy || activity.result) return;
    const next = { ...activity, ...change };
    setActivity(next);
    clearTimeout(timer.current);
    const version = ++saves.current;
    setStatus("Saving…");
    if (change.draft !== undefined && next.question.type === "numeric") {
      timer.current = setTimeout(() => void save(next, version), 400);
    } else void save(next, version);
  }

  async function pause() {
    if (!activity || busy) return;
    clearTimeout(timer.current);
    setBusy("Saving…");
    if (activity.result || await save(activity, ++saves.current)) {
      setPaused(true);
      focus(top);
    } else setError(true);
    setBusy("");
  }

  async function check() {
    if (!activity?.draft.trim() || activity.result || busy) return;
    clearTimeout(timer.current);
    saves.current++;
    setBusy("Checking…");
    setError(false);
    try {
      const saved = await checkToday(activity.revision, activity.draft, activity.helped);
      if (!saved) throw new Error();
      setActivity({ ...activity, ...saved, reading: false });
      setStatus("Saved");
      refreshAura();
      if (activity.step.slot === undefined) void readiness.refresh();
      focus(bottom);
    } catch {
      setError(true);
    } finally {
      setBusy("");
    }
  }

  const alert = error && <div role="alert" className={s.error}>
    Couldn’t sync your work. Try again or <button disabled={!!busy} onClick={() => load()}>reload saved progress</button>.
  </div>;
  if (!activity) return <div className={s.wrap}>{alert || <p role="status">{busy}</p>}</div>;
  const { step, question, lesson, result, draft, reading, helped } = activity;
  const topic = readiness.stats?.domains.flatMap(d => d.topics).find(t => t.skill === step.skill);
  const basic = step.slot !== undefined;
  const goal = basic ? 3 : 5;
  const run = !result ? step.streak : result.isCorrect && (basic || !helped) ? Math.min(goal, step.streak + 1) : 0;
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Bogota" }).format(new Date());
  const count = activity.practice_day === today ? activity.answered : 0;
  const nextLabel = run === goal ? basic ? "Back to SAT" : "Next topic" : "Next question";
  return (
    <div className={s.wrap}>
      <div className={s.top} ref={top} tabIndex={-1}>
        <h1>Today</h1>
        <span>{count} answered today</span>
        {!paused && <button className={s.quiet} disabled={!!busy} onClick={pause}>Ⅱ &nbsp;Pause</button>}
      </div>
      <section className={s.hero}>
        <div className={s.info}>
          <div className={s.label}>{paused ? "Progress saved" : step.kind}
            {!basic && <> · {step.level < 3 ? "Easy" : step.level > 3 ? "Hard" : "Medium"}</>}</div>
          <h2>{basic ? lesson.title : step.skill}</h2>
          <p>{paused ? "Your place is saved. Come back to Today whenever you’re ready." :
            run === goal ? basic ? "Three in a row! Take this skill back to your SAT question." :
              "Five in a row! You’re ready for another topic." : step.why}</p>
          <div className={s.meter}>
            <span className={s.blocks} aria-hidden="true">
              {Array.from({ length: goal }, (_, i) => <i key={i} data-filled={i < run} />)}
            </span>
            {run} of {goal} in a row
          </div>
        </div>
        <div className={s.scene}><span><Character avatar={avatar} crowned={false} /></span></div>
      </section>
      {alert}
      {paused ? <div className={s.card}>
        <div className={s.actions}>
          <Link href="/student">Back to dashboard</Link>
          <Link href="/student/island" prefetch={false}>My Island</Link>
          <button className={s.primary} onClick={() => load()} disabled={!!busy}>{busy || "Resume →"}</button>
        </div>
      </div> : <section className={s.card} key={activity.revision}>
        {reading && !result ? <>
          <div className={s.actions}>
            <strong>Quick lesson</strong>
            <button className={s.quiet} disabled={!!busy} onClick={() => edit({ reading: false })}>Skip to practice →</button>
          </div>
          <QuickLesson lesson={lesson} />
          <button className={s.primary} disabled={!!busy} onClick={() => { edit({ reading: false }); focus(top); }}>
            Try a question →
          </button>
        </> : <>
          <div className={s.actions}>
            <strong>{basic ? "Basics" : "SAT Math"} · {result && !count ? "Last answer" : "Question " + (count + Number(!result))}</strong>
            {!result && lesson && <button className={s.quiet} disabled={!!busy}
              onClick={() => edit({ reading: true, helped: true })}>
              {lesson.videos.length ? "Lesson & video" : "Show lesson"}
            </button>}
          </div>
          {activity.grid && <Grid {...activity.grid} />}
          {activity.satEntry && <p>Use up to five digits or symbols, plus a minus sign if needed.</p>}
          <PracticeAnswerFields daily question={question} name="today" position={Math.max(1, count + Number(!result))}
            answer={draft} onAnswer={value => edit({ draft: value })} result={result ?? undefined} onCheck={check} />
          <div className={s.bottom} ref={bottom} tabIndex={-1}>
            <Feedback activity={activity} />
            <div className={s.actions}>
              <span role="status">{status === "Unsaved" ? "Draft not saved. Pause to retry." :
                status || (basic ? "Counts toward Foundations" : "Five without help moves you on")}</span>
              <button className={s.primary} disabled={!!busy || (!result && !draft.trim())}
                onClick={() => result ? load(activity.revision) : check()}>
                {busy || (result ? nextLabel + " →" : "Check answer")}
              </button>
            </div>
          </div>
          {result && !result.isCorrect && lesson && <details className={s.review}>
            <summary>Review {lesson.title}{lesson.videos.length ? " · Watch video" : ""}</summary>
            <QuickLesson lesson={lesson} />
          </details>}
        </>}
      </section>}
      <footer className={s.footer}>
        <Link href="/student/progress" prefetch={false}>
          {topic && !basic ? "Topic readiness · " + roundedReadiness(topic.readiness) + "%" : "SAT progress"} →
        </Link>
        <Link href="/student/learn/foundations" prefetch={false}>Foundations →</Link>
      </footer>
    </div>
  );
}
