"use client";

import { useId, useState } from "react";
import MathText from "@/app/components/math-text";
import type { ConceptQuestion } from "@/data/sat-textbook";
import styles from "./textbook.module.css";

export default function ConceptCheck({ item, label }: { item: ConceptQuestion; label: string }) {
  const id = useId();
  const [selected, setSelected] = useState<number | null>(null);
  const answer = selected === null ? null : item.choices[selected];
  const longest = Math.max(...item.choices.map(choice => choice.text.length));

  return <div className={styles.concept} role="group" aria-labelledby={id}>
    <div id={id}>
      <span className={styles.kicker}>{label}</span>
      <p><MathText>{item.question}</MathText></p>
    </div>
    <div className={styles.choices} data-length={longest <= 9 ? "short" : longest <= 14 ? "medium" : "long"}>
      {item.choices.map((choice, index) => (
        <button type="button" key={choice.text} aria-pressed={index === selected}
          data-result={index === selected ? (choice.correct ? "right" : "retry") : undefined}
          onClick={() => setSelected(index)}>
          <span className={styles.letter}>{String.fromCharCode(65 + index)}</span>
          <span><MathText>{choice.text}</MathText></span>
        </button>
      ))}
    </div>
    <div role="status" aria-atomic="true">
      {answer && <p className={styles.feedback} data-correct={!!answer.correct}>
        <strong>{answer.correct ? "Correct!" : "Try again."}</strong>{" "}
        <MathText>{answer.feedback}</MathText>
      </p>}
    </div>
  </div>;
}
