"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { startSession } from "./actions";
import { dailyTargets, studyPath, type Preferences } from "./plan";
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
  const resume = info.recent.find((session) => session.mode === "daily" && !session.finished);
  const { review, topics, mixed } = dailyTargets(count, info.due, info.focus);
  const focus = [...new Set(topics)];
  return (
    <section className={s.home} aria-label="Daily mix">
      {info.unavailable && <p role="alert">Your practice history couldn’t load. Refresh to try again.</p>}
      {resume && (
        <Link className={s.continueMix} href={studyPath + "?session=" + resume.id} prefetch={false}>
          <span>
            Resume daily mix{" "}
            <small>
              {resume.answered} of {resume.total} answered
            </small>
          </span>
          <span aria-hidden>→</span>
        </Link>
      )}
      <div className={s.daily}>
        <div className={s.preview}>
          <svg viewBox="0 0 280 104" fill="none" aria-hidden="true">
            <circle cx="200" cy="48" r="40" fill="#ffcc69" />
            <path d="M0 83Q65 2 153 65T280 50V104H0Z" fill="#a1c8aa" />
            <path d="M0 97Q73 110 152 66T280 59V104H0Z" fill="#488771" />
            <path d="M20 70Q82 -22 153 65T263 28" stroke="#16483b" strokeWidth="2.5" strokeDasharray="5 4" />
            {[
              [20, 70],
              [85, 23],
              [153, 65],
              [207, 97],
              [263, 28],
            ].map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="5" stroke="#16483b" strokeWidth="2.5" fill="#fffdf7" />
            ))}
          </svg>
          <h2>{!info.skills.length ? "Find your starting point" : "Today’s plan"}</h2>
          <p>
            {focus.length
              ? "Extra practice based on recent answers"
              : review
                ? "Revisit past mistakes and try a mix of skills."
                : "Explore algebra, advanced math, data analysis and geometry."}
          </p>
          {!!focus.length && (
            <ul>
              {focus.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          )}
          <div className={s.breakdown} aria-live="polite" aria-atomic="true">
            {review > 0 && (
              <span>
                <b>{review}</b> Due for review
              </span>
            )}
            {topics.length > 0 && (
              <span>
                <b>{topics.length}</b> Focused practice
              </span>
            )}
            <span>
              <b>{mixed}</b> Mixed practice
            </span>
          </div>
        </div>
        <div className={s.picker}>
          <fieldset>
            <legend>{resume ? "Start a new mix" : "How many questions?"}</legend>
            <div className={s.lengths}>
              {[5, 10, 20, 30].map((n) => (
                <label key={n}>
                  <input type="radio" name="length" checked={count === n} onChange={() => setCount(n)} />
                  <strong>{n}</strong> questions
                  <small>~{Math.round(n * 1.5)} min</small>
                </label>
              ))}
            </div>
          </fieldset>
          <Start settings={{ mode: "daily", count }} disabled={info.unavailable}>
            Start practice
          </Start>
          <p>No timer · Feedback after every answer</p>
        </div>
      </div>
    </section>
  );
}
