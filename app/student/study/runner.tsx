"use client";

import MathText from "@/app/components/math-text";
import Link from "next/link";
import { type Ref, useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from "react";
import QuestionReview from "@/app/components/question-review";
import { PracticeAnswerFields } from "../sat-math/practice/practice-forms";
import { ActionBar, AnswerJump } from "../practice/action-bar";
import controls from "../practice/action-bar.module.css";
import { usePracticeProgress } from "../practice-progress";
import { saveSession } from "./actions";
import { QuickLesson } from "./setup";
import { Start } from "./study-home";
import { modes, studyPath } from "./plan";
import type { Draft, Lessons, Session, StudyQuestion } from "./types";
import s from "./study.module.css";

function lessonTopic(question: StudyQuestion, lessons: Lessons) {
  if (lessons.chapter) return lessons.chapter.title;
  return question.collections?.find((topic) => Object.hasOwn(lessons, topic)) ?? question.skill;
}

function Support({
  question,
  lessons,
  onHelp,
}: {
  question: StudyQuestion;
  lessons: Lessons;
  onHelp?: () => void;
}) {
  const lesson = lessons.chapter ?? lessons[lessonTopic(question, lessons)];
  return lesson ? (
    <details
      className={s.help}
      onToggle={(e) => {
        if (e.currentTarget.open) onHelp?.();
      }}
    >
      <summary>Quick lesson · {lesson.title}</summary>
      <QuickLesson lesson={lesson} />
    </details>
  ) : null;
}

function Solution({ run, index, lessons }: { run: Session; index: number; lessons: Lessons }) {
  const q = run.questions[index];
  const r = run.results[index];
  return (
    <div className={s.stack}>
      <QuestionReview
        number={index + 1}
        {...q}
        studentAnswer={r.answer}
        isCorrect={r.isCorrect}
        correctAnswer={r.correctAnswer}
        explanation={r.explanation}
        points={1}
        earnedPoints={+r.isCorrect}
        showPoints={false}
      />
      {(!r.isCorrect || r.reason) && (
        <p className={s.notice}>
          Saved for review{r.reason ? " · " + r.reason : ""}. Try a new version tomorrow.
        </p>
      )}
      <Support question={q} lessons={lessons} />
    </div>
  );
}

function Results({ run, lessons, parent }: { run: Session; lessons: Lessons; parent?: string }) {
  const correct = run.results.filter((r) => r.isCorrect).length;
  const stats = new Map<string, { total: number; correct: number }>();
  run.questions.forEach((q, i) => {
    const topic = run.mode === "learn" ? lessonTopic(q, lessons) : q.skill;
    const item = stats.get(topic) ?? { total: 0, correct: 0 };
    item.total++;
    if (run.results[i].isCorrect) item.correct++;
    stats.set(topic, item);
  });
  const rows = [...stats].sort(([, a], [, b]) => a.correct / a.total - b.correct / b.total);
  const missed = run.results.filter((r) => !r.isCorrect || r.reason);
  return (
    <div className={s.stack}>
      <div className={s.heading}>
        <p className={s.label}>{modes[run.mode]} · Complete</p>
        <h1>
          {correct} of {run.results.length} correct
        </h1>
        {run.mode === "mock" && (
          <p>
            Practice accuracy · {Math.round((correct / run.results.length) * 100)}%. This is a Jaguar mock
            with no official SAT score.
          </p>
        )}
      </div>
      <div className={s.panel}>
        <h2>{missed.length ? "What to review next" : "Ready for another challenge?"}</h2>
        {rows.map(([skill, row]) => (
          <Link
            className={s.record}
            key={skill}
            href={lessons.chapter?.href ?? studyPath + "?view=learn&skill=" + encodeURIComponent(skill)}
          >
            <span>{skill}</span>
            <span>
              {row.correct} / {row.total} →
            </span>
          </Link>
        ))}
        <div className={s.line}>
          {missed.length ? (
            <Link className={s.primary} href={studyPath + "?view=review"}>
              Review mistakes →
            </Link>
          ) : (
            <Link className={s.primary} href={studyPath + "?view=build"}>
              Build another set →
            </Link>
          )}
          <Link href={studyPath + "?view=history"}>Practice history</Link>
        </div>
      </div>
      <h2>Your answers</h2>
      {run.questions.map((q, i) => (
        <details key={q.id} className={s.panel}>
          <summary>
            {i + 1}. {q.skill} · {run.results[i].isCorrect ? "Correct" : "Missed"}
            {run.results[i].saved ? " · Bookmarked" : ""}
          </summary>
          <Solution run={run} index={i} lessons={lessons} />
          <Start settings={{ mode: "similar", source: q.id, count: 1, parent: parent ?? run.id }}>
            Try a similar question
          </Start>
        </details>
      ))}
    </div>
  );
}

function DailyFeedback({
  result,
  question,
  ref,
}: {
  ref: Ref<HTMLDivElement>;
  result: Session["results"][number];
  question: StudyQuestion;
}) {
  const correct = question.options?.findIndex((option) => option.id === result.correctAnswer) ?? -1;
  return (
    <div
      ref={ref}
      className={s.feedback}
      data-correct={result.isCorrect}
      tabIndex={-1}
      role="region"
      aria-label="Answer feedback"
    >
      <h2>{result.isCorrect ? "✓ Correct" : "Not quite"}</h2>
      {!result.isCorrect && (
        <p>
          Correct answer{" "}
          <strong>
            {correct >= 0 ? String.fromCharCode(65 + correct) : <MathText>{result.correctAnswer}</MathText>}
          </strong>
        </p>
      )}
      {result.explanation && (
        <details open={!result.isCorrect}>
          <summary>Explanation</summary>
          <MathText>{result.explanation}</MathText>
        </details>
      )}
      {(!result.isCorrect || result.reason) && (
        <p>Saved for review{result.reason ? " · " + result.reason : ""}. Try a new version tomorrow.</p>
      )}
    </div>
  );
}

function Reference() {
  return (
    <details className={s.help}>
      <summary>Formula sheet</summary>
      <div className={s.lesson}>
        <p>
          <b>Circle</b> · A = πr² &nbsp; C = 2πr &nbsp; 360° = 2π radians
        </p>
        <p>
          <b>Rectangle</b> · A = ℓw &nbsp; <b>Triangle</b> · A = bh/2 &nbsp; Angle sum = 180°
        </p>
        <p>
          <b>Right triangle</b> · a² + b² = c² &nbsp; 45°–45°–90° sides 1, 1, √2 &nbsp; 30°–60°–90° sides 1,
          √3, 2
        </p>
        <p>
          <b>Volumes</b> · Box ℓwh · Cylinder πr²h · Cone πr²h/3 · Sphere 4πr³/3 · Pyramid ℓwh/3
        </p>
      </div>
    </details>
  );
}

export default function Runner({
  initial,
  lessons,
  parent,
}: {
  initial: Session;
  lessons: Lessons;
  parent?: string;
}) {
  const heading = useRef<HTMLDivElement>(null);
  const feedbackPanel = useRef<HTMLDivElement>(null);
  function showQuestion() {
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start" });
    });
  }
  const [run, setRun] = useState(initial);
  const refreshProgress = usePracticeProgress();
  const daily = run.mode === "daily";
  const batch = run.mode === "mock" || run.mode === "quiz";
  const [index, setIndex] = useState(batch || run.done ? 0 : run.results.length);
  const [drafts, setDrafts] = useState(run.drafts);
  const [feedback, setFeedback] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState<number | null>(null);
  const dirty = useRef(false);
  const sending = useRef(false);
  const total = run.questions.length;
  const current = run.questions[index];
  const draft = drafts[current.id] ?? {};
  const position = batch ? run.offset : run.results.length;
  const expired = seconds === 0;
  const endFirst = run.full && !run.offset;
  const answered = run.questions.filter((q) => drafts[q.id]?.answer?.trim()).length;

  useLayoutEffect(() => {
    if (!daily || !feedback) return;
    const panel = feedbackPanel.current;
    panel?.focus({ preventScroll: true });
    panel?.scrollIntoView({ block: panel.offsetHeight > window.innerHeight / 2 ? "start" : "center" });
  }, [daily, feedback]);

  function change(patch: Draft) {
    dirty.current = true;
    setDrafts((previous) => ({ ...previous, [current.id]: { ...previous[current.id], ...patch } }));
    setStatus("Saving…");
  }
  function move(i: number) {
    setIndex(i);
    setConfirm(false);
    setFeedback(false);
    showQuestion();
  }
  async function submit() {
    if (sending.current || (!batch && index !== position)) return;
    sending.current = true;
    setBusy(true);
    setError("");
    try {
      const result = await saveSession(run.id, position, drafts, true);
      if (!result || result === true) throw new Error();
      dirty.current = false;
      if (!batch || result.done) {
        refreshProgress(result.results.slice(run.results.length).some((r) => r.isCorrect));
      }
      setRun(result);
      setDrafts(result.drafts);
      setStatus("");
      setSeconds(null);
      if (batch) move(0);
      else {
        setFeedback(true);
        if (!daily) showQuestion();
      }
    } catch {
      setError("Couldn’t confirm submission. Retry or refresh to check your saved progress.");
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }
  const timeout = useEffectEvent(() => {
    void submit();
  });
  useEffect(() => {
    if (!run.deadline || run.done) return;
    const limit = performance.now() + Date.parse(run.deadline) - Date.parse(run.now);
    const tick = () => {
      const left = Math.max(0, Math.ceil((limit - performance.now()) / 1000));
      setSeconds(left);
      if (!left) {
        clearInterval(timer);
        timeout();
      }
    };
    const timer = setInterval(tick, 250);
    tick();
    return () => clearInterval(timer);
  }, [run.deadline, run.now, run.done]);

  useEffect(() => {
    if (!dirty.current || busy || run.done || expired) return;
    let live = true;
    const timer = setTimeout(async () => {
      try {
        const saved = await saveSession(run.id, position, drafts, false);
        if (live && saved) {
          dirty.current = false;
          setStatus("Saved");
        } else if (live) setStatus("Couldn’t save. Keep this tab open.");
      } catch {
        if (live) setStatus("Couldn’t save. Keep this tab open.");
      }
    }, 300);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [drafts, run.id, position, busy, run.done, expired]);

  if (run.done && !feedback)
    return (
      <div className={controls.scope} ref={heading} tabIndex={-1}>
        <Results run={run} lessons={lessons} parent={parent} />
      </div>
    );
  const last = index === total - 1;
  const previous = daily && !run.done && index > 0 && (
    <button disabled={busy} onClick={() => move(index - 1)} aria-label="Previous question">
      ←<span className={controls.wide}> Previous</span>
    </button>
  );
  const nextActions = (
    <ActionBar>
      {previous}
      <Start settings={{ mode: "similar", source: current.id, count: 1, parent: parent ?? run.id }}>
        {daily ? "Try similar" : "Try a similar one"}
      </Start>
      <button onClick={() => move(last ? 0 : index + 1)}>{last ? "See results" : "Next question"} →</button>
    </ActionBar>
  );
  const result = daily ? run.results[index] : undefined;
  const difficulty = ["", "", "Foundation", "Standard", "Advanced"][current.difficulty];
  return (
    <section className={`${s.stack} ${controls.scope} ${daily ? s.dailyRun : ""}`}>
      {daily ? (
        <div className={s.dailyHeader} ref={heading} tabIndex={-1}>
          <div className={s.row}>
            <strong>
              Question {index + 1} of {total}
            </strong>
            <span>{difficulty}</span>
            <small role="status">
              {status || run.results.filter((r) => r.isCorrect).length + " correct"}
            </small>
          </div>
          <div className={s.steps} aria-hidden>
            {run.questions.map((q, i) => (
              <span key={q.id} data-correct={run.results[i]?.isCorrect} data-current={i === index} />
            ))}
          </div>
          <h1>{lessonTopic(current, lessons)}</h1>
        </div>
      ) : (
        <div className={s.heading} ref={heading} tabIndex={-1}>
          <div className={s.row}>
            <p className={s.label}>
              {run.full ? "Module " + (run.offset ? 2 : 1) + " of 2" : modes[run.mode]}
            </p>
            {seconds !== null && (
              <strong className={seconds < 120 ? s.error : s.timer} role="timer">
                {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")} left
              </strong>
            )}
          </div>
          <h1>
            {confirm
              ? "Review your answers"
              : batch
                ? "Question " + (index + 1) + " of " + total
                : lessonTopic(current, lessons)}
          </h1>
          <div className={s.row}>
            <span>
              {batch
                ? answered + " of " + total + " answered"
                : "Question " + (index + 1) + " of " + total + " · " + difficulty}
            </span>
            <small role="status">{status}</small>
          </div>
          <progress
            value={batch ? answered : run.results.length}
            max={total}
            aria-label="Questions answered"
          />
        </div>
      )}
      {error && (
        <p role="alert" className={s.error}>
          {error}{" "}
          <button className={s.ghost} onClick={submit}>
            Retry
          </button>
        </p>
      )}
      {feedback && !daily ? (
        <>
          <Solution key={current.id} run={run} index={index} lessons={lessons} />
          {nextActions}
        </>
      ) : (
        <>
          {batch && (
            <details className={s.help} key={index + String(confirm)} open={confirm}>
              <summary>
                All questions · {run.questions.filter((q) => drafts[q.id]?.flag).length} flagged
              </summary>
              <nav className={s.numbers} aria-label="Question navigator">
                {run.questions.map((q, i) => (
                  <button
                    key={q.id}
                    disabled={busy || expired}
                    aria-current={!confirm && index === i ? "step" : undefined}
                    className={drafts[q.id]?.answer?.trim() ? s.filled : ""}
                    aria-label={
                      "Question " +
                      (i + 1) +
                      (drafts[q.id]?.answer?.trim() ? ", answered" : ", blank") +
                      (drafts[q.id]?.flag ? ", flagged" : "")
                    }
                    onClick={() => move(i)}
                  >
                    {i + 1}
                    {drafts[q.id]?.flag ? " ⚑" : ""}
                  </button>
                ))}
              </nav>
            </details>
          )}
          {confirm ? (
            <div className={s.panel}>
              <h2>
                {total - answered} unanswered · {run.questions.filter((q) => drafts[q.id]?.flag).length}{" "}
                flagged
              </h2>
              <p>
                {endFirst
                  ? "Submitting locks this module and starts the next 35 minutes."
                  : "Submit to see your results. Blank answers count as incorrect."}
              </p>
              <ActionBar>
                <button className={s.ghost} onClick={() => move(index)}>
                  Keep working
                </button>
                <button className={s.primary} disabled={busy || expired} onClick={submit}>
                  {busy ? "Submitting…" : endFirst ? "Submit and start module 2" : "Submit answers"}
                </button>
              </ActionBar>
            </div>
          ) : (
            <>
              {batch && <Reference />}
              <fieldset className={daily ? s.dailyCard : s.unset} disabled={busy || expired}>
                <PracticeAnswerFields
                  key={current.id}
                  question={current}
                  position={index + 1}
                  name={current.id}
                  daily={daily}
                  result={result}
                  answer={result?.answer ?? draft.answer ?? ""}
                  onAnswer={(answer) => change({ answer })}
                  onCheck={batch || result ? undefined : submit}
                />
                {result ? (
                  <DailyFeedback ref={feedbackPanel} question={current} result={result} />
                ) : (
                  <div className={daily ? s.tools : s.line}>
                    {batch && (
                      <button
                        className={s.ghost}
                        aria-pressed={!!draft.flag}
                        onClick={() => change({ flag: !draft.flag })}
                      >
                        ⚑ {draft.flag ? "Flagged" : "Flag"}
                      </button>
                    )}
                    <button
                      className={s.ghost}
                      aria-pressed={!!draft.saved}
                      onClick={() => change({ saved: !draft.saved })}
                    >
                      {draft.saved ? "★ Bookmarked" : "☆ Bookmark"}
                    </button>
                    <select
                      value={draft.reason ?? ""}
                      aria-label="Mark for review"
                      onChange={(e) => change({ reason: e.target.value })}
                    >
                      <option value="">Mark for review…</option>
                      {[
                        "I guessed",
                        "Concept gap",
                        "Calculation slip",
                        "Misread question",
                        "Time pressure",
                        "Used help",
                      ].map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                )}
              </fieldset>
              {!batch && (
                <Support
                  key={current.id}
                  question={current}
                  lessons={lessons}
                  onHelp={() => {
                    if (!result && !busy && !draft.reason) change({ reason: "Used help" });
                  }}
                />
              )}
              {result ? (
                nextActions
              ) : (
                <ActionBar>
                  {previous}
                  {daily && current.graphExpressions?.length ? (
                    <button onClick={() => showQuestion()} aria-label="Back to question" disabled={busy}>
                      ↑ <span className={controls.wide}>Question</span>
                    </button>
                  ) : null}
                  <AnswerJump target={`fields-${current.id}`} disabled={busy || expired} />
                  {batch && (
                    <button className={s.ghost} disabled={!index || busy} onClick={() => move(index - 1)}>
                      ← Back
                    </button>
                  )}
                  {batch && !last && (
                    <button
                      className={s.ghost}
                      disabled={busy}
                      onClick={() => {
                        setConfirm(true);
                        showQuestion();
                      }}
                    >
                      Review
                    </button>
                  )}
                  {batch ? (
                    <button
                      className={s.primary}
                      disabled={busy || expired}
                      onClick={() => {
                        if (last) {
                          setConfirm(true);
                          showQuestion();
                        } else move(index + 1);
                      }}
                    >
                      {last ? "Review answers" : "Next"} →
                    </button>
                  ) : (
                    <button disabled={!draft.answer?.trim() || busy} onClick={submit}>
                      {busy ? "Checking…" : "Check answer"}
                    </button>
                  )}
                </ActionBar>
              )}
            </>
          )}
        </>
      )}
    </section>
  );
}
