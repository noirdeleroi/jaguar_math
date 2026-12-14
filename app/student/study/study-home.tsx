"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { startSession } from "./actions";
import { modes, studyPath, type Preferences } from "./plan";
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

const paths = [
  "M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14",
  "M3 6h5m4 0h9M3 17h10m4 0h4M8 3v6h4V3zM13 14v6h4v-6z",
  "M3 11a9 9 0 1 1 2 7M3 5v6h6m0 2 2 2 5-6",
  "M12 6a8 8 0 1 0 .1 0M12 2v4M9 2h6m3 6 2-2m-8 8 3-4",
];

export function StudyHome({ info }: { info: Overview }) {
  const [count, setCount] = useState(5);
  const focus = info.skills[0];
  const resume = info.recent.find((r) => !r.finished);
  const tiles = [
    ["learn", "Learn a topic", "Lessons, videos and guided practice"],
    ["build", "Build a set", "Mix topics and choose your level"],
    [
      "review",
      "Review mistakes",
      info.reviews.length
        ? info.reviews.length + " to revisit · " + info.due + " due"
        : "Retry missed or guessed questions",
    ],
    ["test", "Test yourself", "Timed module or full Math mock"],
  ];
  return (
    <section className={s.home} aria-label="SAT Math self-study">
      <div className={s.row}>
        <h2>Self-study</h2>
        <Link prefetch={false} href={studyPath + "?view=history"}>Practice history →</Link>
      </div>
      {info.unavailable && <p role="alert">Your practice history couldn’t load. Refresh to try again.</p>}
      <div className={s.bento}>
        <div className={s.daily}>
          <div className={s.label}>Today’s practice</div>
          <h3>
            {!focus
              ? "Find your starting point"
              : focus.correct === focus.tries
                ? "Keep your skills fresh"
                : "Focus on " + focus.skill.toLowerCase()}
          </h3>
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
        <nav className={s.tiles} aria-label="Study modes">
          {tiles.map(([view, title, detail], i) => (
            <Link prefetch={false} key={view} href={studyPath + "?view=" + view} className={s.tile}>
              <span className={s.icon}>
                <svg
                  width="23"
                  height="23"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d={paths[i]} />
                </svg>
              </span>
              <span>
                <strong>{title}</strong>
                <small>{detail}</small>
              </span>
              <span aria-hidden>›</span>
            </Link>
          ))}
        </nav>
      </div>
      {resume && (
        <Link prefetch={false} className={s.resume} href={studyPath + "?session=" + resume.id}>
          Resume {modes[resume.mode].toLowerCase()} · {resume.total} questions →
        </Link>
      )}
    </section>
  );
}
