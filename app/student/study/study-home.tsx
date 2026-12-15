"use client";

import { useState, useTransition } from "react";
import { startSession } from "./actions";
import { type Preferences } from "./plan";
import type { Overview } from "./data";
import s from "./study.module.css";

export function Start({
  settings,
  children,
  disabled,
}: {
  settings: Preferences;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  const [busy, launch] = useTransition();
  const [error, setError] = useState("");
  return (
    <div>
      <button
        type="button"
        className={s.primary}
        disabled={disabled || busy}
        onClick={() =>
          launch(async () => {
            setError("");
            setError(await startSession(settings));
          })
        }
      >
        {busy ? "Preparing questions…" : children} <span aria-hidden>→</span>
      </button>
      {error && (
        <p role="alert" className={s.error}>
          {error}
        </p>
      )}
    </div>
  );
}

export function DailyMix({ info }: { info: Overview }) {
  const [count, setCount] = useState(5);
  const focus = info.skills[0];
  return (
    <section className={s.home} aria-label="Daily mix">
      {info.unavailable && <p role="alert">Your practice history couldn’t load. Refresh to try again.</p>}
      <div className={s.daily}>
        <h2>
          {!focus
            ? "Find your starting point"
            : focus.correct === focus.tries
              ? "Keep your skills fresh"
              : "Focus on " + focus.skill.toLowerCase()}
        </h2>
        <p>
          {focus
            ? info.due
              ? "Review what’s due, then try a mix of skills."
              : "A mix based on your recent answers."
            : "Try a short mix from all four SAT Math areas."}
        </p>
        <div className={s.line}>
          <select value={count} aria-label="Daily questions" onChange={(e) => setCount(Number(e.target.value))}>
            {[5, 10, 20, 30].map((n) => (
              <option key={n} value={n}>
                {n} questions
              </option>
            ))}
          </select>
          <Start settings={{ mode: "daily", count }}>Start practice</Start>
        </div>
      </div>
    </section>
  );
}
