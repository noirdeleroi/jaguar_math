"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { memo, useEffect, useRef, useState } from "react";
import MathText from "@/app/components/math-text";
import { createClient } from "@/lib/supabase/client";
import { useStudentFrame } from "../../cafe-header";
import { usePracticeProgress } from "../../practice-progress";
import { checkPracticeAnswer } from "./actions";
import { nextUnanswered, practiceRunHref, type PracticeRun } from "./practice-data";
import { ActionBar, AnswerJump } from "../../practice/action-bar";
import controls from "../../practice/action-bar.module.css";
import { PracticeCalculator } from "./practice-forms";
import s from "./practice.module.css";

type Progress = Pick<PracticeRun, "id" | "correct" | "answered" | "total" | "scores">;

function status(score?: boolean) {
  return score === undefined ? "unattempted" : score ? "correct" : "incorrect";
}

// Keep the full bank navigable without putting thousands of stops in the tab order.
const Numbers = memo(function Numbers({ total, scores, current }: Pick<Progress, "total" | "scores"> & { current?: number }) {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = grid.current;
    const active = el?.querySelector<HTMLElement>("[aria-current]");
    if (!el || !active) return;
    if (active.offsetTop < el.scrollTop + 3 || active.offsetTop + active.offsetHeight > el.scrollTop + el.clientHeight - 3) {
      el.scrollTop = active.offsetTop - (el.clientHeight - active.offsetHeight) / 2;
    }
  }, [current]);

  return <div className={s.numbers} ref={grid} onKeyDown={event => {
    if (!(event.target instanceof HTMLButtonElement)) return;
    const columns = getComputedStyle(event.currentTarget).gridTemplateColumns.split(" ").length;
    const index = Number(event.target.value) - 1;
    const targets: Record<string, number> = {
      ArrowRight: index + 1, ArrowLeft: index - 1, ArrowDown: index + columns,
      ArrowUp: index - columns, Home: 0, End: total - 1,
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    const target = event.currentTarget.children[targets[event.key]];
    if (target instanceof HTMLButtonElement) target.focus();
  }}>
    {Array.from({ length: total }, (_, i) => {
      const n = i + 1;
      const state = status(scores[n]);
      return <button type="button" key={n} value={n} data-state={state}
        tabIndex={n === (current ?? 1) ? 0 : -1} aria-label={`Question ${n}, ${state}`}
        aria-current={current === n ? "step" : undefined}>{n}</button>;
    })}
  </div>;
});

export function QuestionMap({ run, current, onJump, busy }: {
  run: Progress; current?: number; onJump?: (n: number) => void; busy?: boolean;
}) {
  const router = useRouter();
  const [expanded, setExpanded] = useState(false);
  const jump = (n: number) => {
    setExpanded(false);
    if (onJump) onJump(n);
    else router.push(`${practiceRunHref(run.id)}&q=${n}`);
  };

  return <nav className={s.map} aria-label="Question navigation">
    <fieldset disabled={busy}>
      <div className={s.mapHeader}>
        <strong>{run.answered} of {run.total} answered</strong>
        <div className={s.legend}>
          <span data-state="correct">{run.correct} correct</span>
          <span data-state="incorrect">{run.answered - run.correct} wrong</span>
          <span data-state="unattempted">{run.total - run.answered} unattempted</span>
        </div>
        {run.total > 12 && <form className={s.jump} onSubmit={event => {
          event.preventDefault();
          jump(Number(new FormData(event.currentTarget).get("position")));
          event.currentTarget.reset();
        }}>
          <input type="number" aria-label="Jump to question" placeholder="No." name="position" min="1" max={run.total} required />
          <button>Go</button>
        </form>}
      </div>
      <progress aria-label="Questions answered" max={run.total} value={run.answered} />
      <div id="question-numbers" className={expanded ? s.expanded : undefined} onClick={event => {
        if (event.target instanceof HTMLButtonElement) jump(Number(event.target.value));
      }}>
        <Numbers total={run.total} scores={run.scores} current={current} />
      </div>
      {run.total > 12 && <button className={s.toggle} type="button" aria-expanded={expanded}
        aria-controls="question-numbers" onClick={() => setExpanded(!expanded)}>
        {expanded ? "Show fewer rows ↑" : "All questions ↓"}
      </button>}
    </fieldset>
  </nav>;
}

export function PracticeSession({ initialRun }: { initialRun: PracticeRun }) {
  const [run, setRun] = useState(initialRun);
  const { bankDrafts, setBankDrafts } = useStudentFrame();
  const drafts = bankDrafts?.id === run.id ? bankDrafts.answers : {};
  const setDrafts = (answers: Record<string, string>) => setBankDrafts({ id: run.id, answers });
  const [loading, setLoading] = useState<number | null>(null);
  const [error, setError] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const { position, question, result } = run.entries[0];
  const answer = result?.answer ?? drafts[question.id] ?? "";
  const next = nextUnanswered(run, position);
  const busy = loading !== null;
  const state = status(result?.isCorrect);
  const correctIndex = question.options?.findIndex(option => option.id === result?.correctAnswer) ?? -1;

  const refreshProgress = usePracticeProgress();

  useEffect(() => {
    // Start on the problem if the bank navigation fills the first screen.
    const frame = requestAnimationFrame(() => {
      const question = title.current;
      if (question && window.scrollY === 0 && question.getBoundingClientRect().top > window.innerHeight / 2) {
        question.scrollIntoView({ block: "start" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const pendingFocus = useRef<"question" | "feedback" | null>(null);
  useEffect(() => {
    if (!pendingFocus.current) return;
    const el = pendingFocus.current === "feedback" ? feedback.current : title.current;
    pendingFocus.current = null;
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: "start" });
  }, [run]);

  async function change(target: number, checking = false) {
    if (busy || (checking && (result || !answer.trim()))) return;
    if (!checking && target === position) {
      title.current?.focus({ preventScroll: true });
      title.current?.scrollIntoView({ block: "start" });
      return;
    }
    setError("");
    setLoading(target);
    try {
      let updated: PracticeRun;
      if (checking) {
        const response = await checkPracticeAnswer(run.id, question.id, position, answer);
        if (!response.run) {
          setError(response.error);
          return;
        }
        updated = response.run;
        refreshProgress(Boolean(updated.entries[0].result?.isCorrect));
      } else {
        const { data, error } = await createClient().rpc("get_my_sat_practice_run", {
          p_run_id: run.id, p_view: "question", p_position: target,
        });
        if (error || data?.entries?.[0]?.position !== target) throw new Error();
        updated = data;
      }
      pendingFocus.current = checking ? "feedback" : "question";
      setRun(updated);
      window.history.replaceState(null, "", `${practiceRunHref(run.id)}&q=${target}`);

    } catch {
      setError(checking ? "Couldn’t load your result. Check again to retry." : "Couldn’t load that question. Please try again.");
    } finally {
      setLoading(null);
    }
  }

  return <>
    <QuestionMap run={run} current={position} onJump={change} busy={busy} />
    <section key={question.id} className={`${s.card} ${controls.scope}`} data-result={state} aria-busy={busy}>
      <header>
        <h2 ref={title} tabIndex={-1}>Question {position} <span>of {run.total}</span></h2>
        <strong role="status">{loading !== null ? loading === position ? "Checking…" : `Loading question ${loading}…`
          : result ? result.isCorrect ? "✓ Correct" : "× Incorrect" : answer.trim() ? "Not checked" : "Unattempted"}</strong>
      </header>
      <div className={s.body}>
        <div className={s.prompt}><MathText>{question.prompt}</MathText></div>
        <PracticeCalculator expressions={question.graphExpressions} />
        <form id="continuous-answer" onSubmit={event => { event.preventDefault(); void change(position, true); }}>
          <fieldset id="continuous-fields" disabled={busy || !!result} className={s.choices} aria-label="Your answer">
            {question.type === "multiple_choice" ? question.options?.map((option, i) => {
              const selected = answer === option.id;
              const correct = i === correctIndex;
              return <label key={option.id} data-state={correct ? "correct" : selected ? result ? "incorrect" : "selected" : undefined}>
                <input type="radio" name="answer" value={option.id} checked={selected}
                  onChange={() => setDrafts({ ...drafts, [question.id]: option.id })} />
                <b>{String.fromCharCode(65 + i)}</b>
                <span><MathText>{option.text}</MathText></span>
                {result && (correct || selected) && <small>{correct ? "✓ Correct" : "× Your answer"}</small>}
              </label>;
            }) : <label className={s.numeric}>Your answer
              <input name="answer" value={answer} onChange={event => setDrafts({ ...drafts, [question.id]: event.target.value })}
                maxLength={100} autoComplete="off" placeholder="Integer, decimal, or fraction" />
            </label>}
          </fieldset>
          {result && <div ref={feedback} className={s.feedback} tabIndex={-1} role="region" aria-label="Answer feedback">
            <h3>{result.isCorrect ? "✓ Correct!" : "× Incorrect"}</h3>
            {!result.isCorrect && <p>Correct answer <strong>{correctIndex >= 0
              ? String.fromCharCode(65 + correctIndex) : <MathText>{result.correctAnswer}</MathText>}</strong></p>}
            {result.explanation && (result.isCorrect
              ? <details><summary>Show explanation</summary><MathText>{result.explanation}</MathText></details>
              : <div><h4>Explanation</h4><MathText>{result.explanation}</MathText></div>)}
          </div>}
          {error && <p className={s.error} role="alert">{error}</p>}
        </form>
      </div>
      <ActionBar>
        <button type="button" aria-label="Previous question" disabled={busy || position === 1}
          onClick={() => change(position - 1)}>←<span className={controls.wide}>Previous</span></button>
        {!result && <AnswerJump target="continuous-fields" disabled={busy} />}
        {!result && next && <button type="button" disabled={busy} onClick={() => change(next)}>Skip</button>}
        {!result ? <button form="continuous-answer" type="submit" disabled={busy || !answer.trim()}>
          {loading === position ? "Checking…" : "Check answer"}
        </button> : next ? <button type="button" disabled={busy} onClick={() => change(next)}>
          Next question →
        </button> : <Link href={practiceRunHref(run.id, "results")} prefetch={false}>See full results →</Link>}
      </ActionBar>
    </section>
  </>;
}
