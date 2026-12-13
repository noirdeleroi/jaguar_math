"use client";

import Link from "next/link";
import { useState } from "react";
import MathText from "@/app/components/math-text";
import LessonVideos from "../sat-math/textbook/lesson-videos";
import type { PracticeTopic } from "../sat-math/practice/practice-data";
import taxonomy from "@/data/sat_taxonomy.json";
import type { Lesson, Lessons } from "./types";
import type { Overview } from "./data";
import { Start } from "./study-home";
import { modes, studyPath } from "./plan";
import s from "./study.module.css";

export function QuickLesson({ lesson }: { lesson?: Lesson }) {
  if (!lesson) return null;
  return (
    <div className={s.lesson}>
      <h3>{lesson.title}</h3>
      <p>
        <MathText>{lesson.intro}</MathText>
      </p>
      <strong>Worked example</strong>
      <p>
        <MathText>{lesson.example.question}</MathText>
      </p>
      <ol>
        {lesson.example.steps.map((step) => (
          <li key={step}>
            <MathText>{step}</MathText>
          </li>
        ))}
      </ol>
      <p>
        <strong>Watch out </strong>
        <MathText>{lesson.pitfall}</MathText>
      </p>
      <Link href={lesson.href} target="_blank">
        Open full chapter ↗
      </Link>
      <LessonVideos videos={lesson.videos} />
    </div>
  );
}

export function Builder({
  learn,
  topics,
  lessons,
  initial,
}: {
  learn: boolean;
  topics: PracticeTopic[];
  lessons: Lessons;
  initial?: string;
}) {
  const [chosen, pick] = useState<string[]>(topics.some((t) => t.skill === initial) ? [initial!] : []);
  const [level, setLevel] = useState(0);
  const [count, setCount] = useState(5);
  const [quiz, setQuiz] = useState(false);
  const [graph, setGraph] = useState(false);
  const [type, setType] = useState("");
  const [history, setHistory] = useState("");
  const [minutes, setMinutes] = useState(0);
  const [query, setQuery] = useState("");
  const filtered = topics.filter(
    (t) =>
      t.domain !== "GRAPHING" &&
      (t.skill + " " + (lessons[t.skill]?.title ?? "")).toLowerCase().includes(query.trim().toLowerCase()),
  );
  const focus = chosen[0];
  const groups = [...taxonomy.domains, { code: "special", name: "Collections" }];
  const menu = (
    <div className={s.stack}>
      <input
        type="search"
        placeholder="Find a topic"
        aria-label="Find a topic"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {groups.map((group) => {
        const items = filtered.filter((t) =>
          t.is_collection ? group.code === "special" : t.domain === group.code,
        );
        return items.length ? (
          <div key={group.code}>
            <h3>{group.name}</h3>
            <div className={s.choices}>
              {items.map((t) => (
                <button
                  key={t.skill}
                  type="button"
                  aria-pressed={chosen.includes(t.skill)}
                  onClick={() => {
                    pick(
                      learn
                        ? [t.skill]
                        : chosen.includes(t.skill)
                          ? chosen.filter((c) => c !== t.skill)
                          : [...chosen, t.skill],
                    );
                    setQuery("");
                  }}
                >
                  {chosen.includes(t.skill) ? "✓ " : ""}
                  {t.skill}
                </button>
              ))}
            </div>
          </div>
        ) : null;
      })}
      {!filtered.length && <p>No matching topic. Try another search.</p>}
    </div>
  );
  if (learn && !focus) return menu;
  return (
    <div className={s.stack}>
      {learn ? (
        <div className={s.row}>
          <h2>{focus}</h2>
          <button className={s.ghost} onClick={() => pick([])}>
            Change topic
          </button>
        </div>
      ) : (
        <details className={s.panel}>
          <summary>{chosen.length ? chosen.join(" · ") : "All topics · Choose one or more"}</summary>
          {chosen.length > 0 && (
            <button className={s.ghost} onClick={() => pick([])}>
              Clear selection
            </button>
          )}
          {menu}
        </details>
      )}
      <div className={s.panel}>
        {!learn && (
          <div className={s.segment}>
            <button aria-pressed={!quiz} onClick={() => setQuiz(false)}>
              Study<small>Check each answer</small>
            </button>
            <button aria-pressed={quiz} onClick={() => setQuiz(true)}>
              Quiz<small>Feedback at the end</small>
            </button>
          </div>
        )}
        <div className={s.fields}>
          <label>
            Questions
            <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
              {[1, 3, 5, 10, 15, 20, 30].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label>
            Difficulty
            <select value={level} onChange={(e) => setLevel(Number(e.target.value))}>
              <option value={0}>Mixed levels</option>
              <option value={2}>Foundation · Easy</option>
              <option value={3}>SAT standard · Medium</option>
              <option value={4}>Advanced · Hard</option>
            </select>
          </label>
          {!learn && (
            <>
              <label>
                Format
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="">All formats</option>
                  <option value="multiple_choice">Multiple choice</option>
                  <option value="numeric">Numeric response</option>
                </select>
              </label>
              <label>
                Question history
                <select value={history} onChange={(e) => setHistory(e.target.value)}>
                  <option value="">All · Prefer new</option>
                  <option value="new">New questions only</option>
                  <option value="missed">Missed skills</option>
                  <option value="saved">Bookmarked questions</option>
                </select>
              </label>
              {quiz && (
                <label>
                  Time limit
                  <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
                    <option value={0}>Untimed</option>
                    {[5, 10, 15, 20, 30, 35, 45, 60].map((n) => (
                      <option key={n} value={n}>
                        {n} minutes
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label className={s.check}>
                <input type="checkbox" checked={graph} onChange={(e) => setGraph(e.target.checked)} /> Graphing
                questions only
              </label>
            </>
          )}
        </div>
        {count < chosen.length && <p role="alert">Choose at least one question per topic.</p>}
        <Start
          disabled={count < chosen.length}
          settings={{
            mode: learn ? "learn" : quiz ? "quiz" : "study",
            count,
            topics: chosen,
            level,
            graph,
            history,
            type,
            minutes,
          }}
        >
          {learn ? "Try questions first" : quiz ? "Start quiz" : "Start set"}
        </Start>
      </div>
      {learn && (
        <details className={s.panel} key={focus}>
          <summary>Learn first · Read the lesson or watch a video</summary>
          <QuickLesson lesson={lessons[focus]} />
          <Start settings={{ mode: "learn", count, topics: chosen, level }}>Practice this topic</Start>
        </details>
      )}
    </div>
  );
}

export function TestSetup() {
  const [count, setCount] = useState(22);
  return (
    <div className={s.stack}>
      <div className={s.segment}>
        {[
          [11, "Mini mock", "17 min 30 sec"],
          [22, "One module", "35 min"],
          [44, "Full Math mock", "2 × 35 min"],
        ].map(([n, title, time]) => (
          <button key={n} aria-pressed={count === n} onClick={() => setCount(Number(n))}>
            {title}
            <small>
              {n} questions · {time}
            </small>
          </button>
        ))}
      </div>
      <div className={s.panel}>
        <h2>Before you start</h2>
        <p>
          The clock starts when you press Start and keeps running if you leave. Answers save automatically. You can
          return to flagged questions in the current module.
        </p>
        {count === 44 && (
          <p>
            Module two starts when you submit module one or time runs out. Its difficulty depends on your first
            module. You cannot go back.
          </p>
        )}
        <p>
          Use the calculator and formula sheet throughout. You’ll see your raw results and solutions at the end.
        </p>
        <Start settings={{ mode: "mock", count }}>Start timed test</Start>
      </div>
      <p>
        For an official score estimate,{" "}
        <a
          href="https://satsuite.collegeboard.org/practice/practice-tests/bluebook"
          target="_blank"
          rel="noreferrer"
        >
          practice in Bluebook ↗
        </a>
      </p>
    </div>
  );
}

export function Records({ info, review }: { info: Overview; review: boolean }) {
  const { reviews, skills, recent } = info;
  if (info.unavailable) return <p role="alert">Unable to load practice history. Please refresh.</p>;
  if (review)
    return (
      <div className={s.stack}>
        {reviews.length ? (
          <>
            <p>
              {info.due} due now. Try a fresh version today. Independent answers on scheduled reviews move the next
              check further out.
            </p>
            <Start settings={{ mode: "review", count: Math.min(10, reviews.length) }}>
              Review {Math.min(10, reviews.length)} {reviews.length === 1 ? "question" : "questions"}
            </Start>
            <div className={s.panel}>
              {reviews.map((r, i) => (
                <div className={s.record} key={r.id}>
                  <div>
                    <strong>{r.skill}</strong>
                    <small>
                      {r.reason} · {r.step} of 4 follow-ups complete
                    </small>
                  </div>
                  <span>
                    {i < info.due
                      ? "Due now"
                      : "Next " +
                        new Date(r.due).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          timeZone: "America/Bogota",
                        })}
                  </span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className={s.panel}>
            <h2>You’re all caught up</h2>
            <p>Missed questions and guesses will appear here.</p>
            <Start settings={{ mode: "daily", count: 5 }}>Try a daily mix</Start>
          </div>
        )}
      </div>
    );
  return (
    <div className={s.stack}>
      <p>
        Self-study is separate from your class grades. Topic accuracy counts independent answers from your latest
        practice.
      </p>
      <div className={s.panel}>
        <h2>Recent sessions</h2>
        {recent.map((r) => (
          <Link className={s.record} href={studyPath + "?session=" + r.id} key={r.id}>
            <div>
              {modes[r.mode]}
              <small>
                {new Date(r.updated).toLocaleDateString("en-US", { timeZone: "America/Bogota" })} · {r.total}{" "}
                questions
              </small>
            </div>
            <span>{r.finished ? r.correct + " / " + r.total + " correct" : "Resume"} →</span>
          </Link>
        ))}
        {!recent.length && <Start settings={{ mode: "daily", count: 5 }}>Try a daily mix</Start>}
      </div>
      {!!skills.length && (
        <div className={s.panel}>
          <h2>By topic</h2>
          {skills.map((r) => (
            <Link
              className={s.record}
              key={r.skill}
              href={studyPath + "?view=learn&skill=" + encodeURIComponent(r.skill)}
            >
              <span>{r.skill}</span>
              <span>
                {r.correct} / {r.tries} →
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
