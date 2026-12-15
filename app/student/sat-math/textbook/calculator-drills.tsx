"use client";

import { useRef, useState } from "react";
import MathText from "@/app/components/math-text";
import type { CalculatorDrill } from "@/data/sat-textbook";
import { matchesCalculatorAnswer } from "@/lib/calculator-answer";
import styles from "./textbook.module.css";

export function CalculatorLink() {
  return <a className={styles.calculatorLink} href="https://www.desmos.com/testing/collegeboard/graphing"
    target="_blank" rel="noopener noreferrer">Open SAT Desmos <span aria-hidden="true">↗</span></a>;
}

export default function CalculatorDrills({ drills }: { drills: CalculatorDrill[] }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [checked, setChecked] = useState<boolean[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const item = drills[index];
  const current = answers[index] ?? "";
  const correct = drills.map((drill,i) => checked[i] && (typeof drill.answer === "number"
    ? matchesCalculatorAnswer(answers[i],drill.answer) : answers[i] === drill.answer));
  const count = correct.filter(Boolean).length;
  const done = count === drills.length;
  const next = index+1 < drills.length ? index+1 : correct.findIndex((ok,i) => !ok && i !== index);
  function select(i: number) {
    setIndex(i);
    heading.current?.focus();
    heading.current?.scrollIntoView({ block: "start" });
  }
  function respond(value: string, submit: boolean) {
    const updated = [...answers];
    updated[index] = value;
    setAnswers(updated);
    const results = [...checked];
    results[index] = submit;
    setChecked(results);
  }

  return <section id="guided-drills" className={styles.drills} aria-label="Guided calculator practice">
    <h2 ref={heading} tabIndex={-1}>Guided calculator practice</h2>
    <p>Try five drills here. They stay separate from your SAT readiness score.</p>
    <CalculatorLink />
    <div className={styles.drillNav}>
      {drills.map((d,i) => <button type="button" key={d.question} aria-current={index === i ? "step" : undefined}
        aria-label={`Drill ${i+1}${correct[i] ? ", correct" : ""}`} onClick={() => select(i)}>
        {i+1}{correct[i] ? " ✓" : ""}
      </button>)}
    </div>
    <div key={index} className={styles.concept}>
      <span className={styles.kicker}>Drill {index+1} of {drills.length} · {count} correct</span>
      <p><MathText>{item.question}</MathText></p>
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
        <input aria-label="Your numeric answer" autoComplete="off" maxLength={36} type="text"
          placeholder="Number or fraction" value={current} onChange={event => respond(event.target.value,false)} />
        <button type="submit" disabled={!current.trim()}>Check answer</button>
      </form>}
      <div role="status">
        {checked[index] && <p className={styles.feedback} data-correct={correct[index]}>
          <strong>{correct[index] ? "Correct! " : "Try again. "}</strong>
          <MathText>{correct[index] ? item.solution : item.hint}</MathText>
        </p>}
        {done && <p><strong>All five drills correct.</strong></p>}
      </div>
      {!correct[index] && <details key={checked[index] ? "solution" : "hint"}>
        <summary>{checked[index] ? "Show solution" : "Get a hint"}</summary>
        <p><MathText>{checked[index] ? item.solution : item.hint}</MathText></p>
      </details>}
      <div className={styles.actions}>
        {done ? <button type="button" onClick={() => {
          setChecked([]);
          setAnswers([]);
          select(0);
        }}>Practice again</button> : next >= 0 && <button type="button" onClick={() => select(next)}>
          {index+1 < drills.length ? "Next drill" : "Review remaining drills"}
        </button>}
      </div>
    </div>
  </section>;
}
