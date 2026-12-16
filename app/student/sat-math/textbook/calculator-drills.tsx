"use client";

import { useRef, useState } from "react";
import MathText from "@/app/components/math-text";
import type { PracticeQuestion } from "@/data/sat-textbook";
import { checkCount, correctPractice } from "@/lib/foundations";
import { FoundationStatus, useTracker } from "./foundation-tracker";
import { checkSatEntry, entryLimit } from "@/lib/sat-answer-entry";
import { satCalculatorUrl } from "@/lib/textbook-path";
import { Grid } from "./coordinate-grid";
import styles from "./textbook.module.css";

export function CalculatorLink() {
  return <a className={styles.calculatorLink} href={satCalculatorUrl}
    target="_blank" rel="noopener noreferrer">Open SAT Desmos <span aria-hidden="true">↗</span></a>;
}

export default function CalculatorDrills({ drills }: { drills: PracticeQuestion[] }) {
  return <Practice sets={[drills]} calculator />;
}

export function FoundationPractice({ sets }: { sets: PracticeQuestion[][] }) {
  return <Practice sets={sets} />;
}

type Response = { value: string; checked: boolean };

function Practice({ sets, calculator = false }: { sets: PracticeQuestion[][]; calculator?: boolean }) {
  const tracker = useTracker();
  const [responses, setResponses] = useState<Response[][]>(() => sets.map((questions,s) =>
    questions.map((_,i) => {
      const value = tracker?.initial[checkCount + s*5 + i];
      return { value: value ?? "", checked: value !== undefined };
    })));
  const [set, setActive] = useState(() => Math.max(0, responses.findIndex(row => row.some(r => !r.checked))));
  const [index, setIndex] = useState(() => Math.max(0, responses[set].findIndex(r => !r.checked)));
  const heading = useRef<HTMLHeadingElement>(null);
  const drills = sets[set];
  const item = drills[index];
  const { value: current = "", checked = false } = responses[set][index] ?? {};
  const results = sets.map((questions,s) => questions.map((q,i) => {
    const response = responses[s][i];
    if (!response?.checked) return false;
    return correctPractice(q, response.value);
  }));
  const correct = results[set];
  const entry = item.satEntry && checked ? checkSatEntry(current,item.answer) : undefined;
  const count = correct.filter(Boolean).length;
  const done = count === drills.length;
  const nextSet = results.findIndex(row => !row.every(Boolean));
  const title = calculator ? "Guided calculator practice" : "Practice this topic";
  const label = calculator ? "Drill" : "Question";
  const next = index+1 < drills.length ? index+1 : correct.findIndex((ok,i) => !ok && i !== index);
  function select(i: number) {
    setIndex(i);
    heading.current?.focus();
    heading.current?.scrollIntoView({ block: "start" });
  }
  function changeSet(s: number) {
    setActive(s);
    select(Math.max(0, results[s].findIndex(ok => !ok)));
  }
  function respond(value: string, checked: boolean) {
    if (checked && tracker && correctPractice(item, value)) tracker.record(checkCount + set*5 + index, value);
    const updated = responses[set].slice();
    updated[index] = { value, checked };
    setResponses(responses.map((row,s) => s === set ? updated : row));
  }

  return <section id={calculator ? "guided-drills" : "foundation-practice"} className={styles.drills} aria-label={title}>
    <h2 ref={heading} tabIndex={-1}>{title}</h2>
    {calculator ? <>
      <p>Try five drills here. They stay separate from your SAT readiness score.</p>
      <CalculatorLink />
    </> : <>
      <p>Choose a set of five. Correct answers save to your account. Retrying a set keeps your credit. Foundations stays separate from SAT readiness.</p>
      <FoundationStatus />
      <div className={styles.setSelector}>
        {results.map((row,s) => <button key={s} type="button" aria-pressed={set === s} onClick={() => changeSet(s)}>
          Set {"ABC"[s]} <small>{row.filter(Boolean).length} / {row.length}</small>
        </button>)}
      </div>
    </>}
    <div className={styles.drillNav}>
      {drills.map((d,i) => <button type="button" key={d.question} aria-current={index === i ? "step" : undefined}
        aria-label={`${label} ${i+1}${correct[i] ? ", correct" : ""}`} onClick={() => select(i)}>
        {i+1}{correct[i] ? " ✓" : ""}
      </button>)}
    </div>
    <div key={item.question} className={styles.concept}>
      <span className={styles.kicker}>{label} {index+1} of {drills.length} · {count} correct</span>
      <p><MathText>{item.question}</MathText></p>
      {item.graph && <Grid {...item.graph} />}
      {item.choices ? <div className={styles.choices}>
        {item.choices.map((choice,i) => <button type="button" key={choice}
          aria-pressed={current === choice} onClick={() => respond(choice,true)}
          data-result={current === choice ? correct[index] ? "right" : "retry" : undefined}>
          <span className={styles.letter}>{"ABCD"[i]}</span>
          <span><MathText>{choice}</MathText></span>
        </button>)}
      </div> : <form className={styles.drillForm} onSubmit={event => {
        event.preventDefault();
        respond(current,true);
      }}>
        {item.satEntry && <small id="entry-limit" className={styles.entryLimit} data-over={current.length > entryLimit(current)}>
          {current.length} / {entryLimit(current)} characters · 5 digits or symbols, plus a minus sign if needed
        </small>}
        <input aria-label="Your numeric answer" aria-describedby={item.satEntry ? "entry-limit" : undefined} autoComplete="off" maxLength={36} type="text"
          placeholder="Number or fraction" value={current} onChange={event => respond(event.target.value,false)} />
        <button type="submit" disabled={!current.trim()}>Check answer</button>
      </form>}
      <div role="status">
        {checked && <p className={styles.feedback} data-correct={correct[index]}>
          <strong>{correct[index] ? "Correct! " : "Try again. "}</strong>
          <MathText>{correct[index] ? item.solution : entry?.message ?? item.hint}</MathText>
        </p>}
        {done && <p><strong>{calculator ? "All five drills correct." :
          nextSet < 0 ? "All 15 questions correct!" : "All five questions correct!"}</strong></p>}
      </div>
      {!correct[index] && <details key={checked ? "solution" : "hint"}>
        <summary>{checked ? "Show solution" : "Get a hint"}</summary>
        <p><MathText>{checked ? item.solution : item.hint}</MathText></p>
      </details>}
      <div className={styles.actions}>
        {done && nextSet >= 0 && <button type="button" onClick={() => changeSet(nextSet)}>Go to set {"ABC"[nextSet]}</button>}
        {done ? <button type="button" onClick={() => {
          setResponses(responses.map((row,s) => s === set ? [] : row));
          select(0);
        }}>{calculator ? "Practice again" : "Retry this set"}</button> : next >= 0 && <button type="button" onClick={() => select(next)}>
          {index+1 < drills.length ? (calculator ? "Next drill" : "Next question") :
            (calculator ? "Review remaining drills" : "Review remaining questions")}
        </button>}
      </div>
    </div>
  </section>;
}
