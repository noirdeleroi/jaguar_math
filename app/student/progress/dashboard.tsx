"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { roundedReadiness, type Readiness } from "@/lib/sat-readiness";
import { useStudentFrame } from "../cafe-header";
import { Character } from "../avatar/character";
import { isAvatar, starter } from "../avatar/catalog";
import { Pixel } from "../streak/art";
import { arcade } from "../arcade";
import { SatSections } from "../sat-sections";
import s from "./progress.module.css";

const percent = (n: number | null) => n === null ? "—" : roundedReadiness(n) + "%";
const practice = (skill: string) => "/student/study?view=build&skill=" + encodeURIComponent(skill);

function Meter({ value, name }: { value: number; name: string }) {
  return (
    <div className={s.meter} role="progressbar" aria-label={name} aria-valuenow={roundedReadiness(value)}>
      <i style={{ width: value + "%" }} />
    </div>
  );
}

function Overview({ stats }: { stats: Readiness }) {
  const { details, readiness: { gain } } = useStudentFrame();
  const avatar = isAvatar(details.data?.avatar) ? details.data.avatar : starter;
  const { total, readiness, accuracy, correct, topicCount, covered, supported } = stats;
  return (
    <section className={s.hero}>
      <div className={s.score}>
        <h1>SAT Math readiness</h1>
        <div className={s.number}>
          <strong>{percent(readiness)}</strong>
          <span>{!total ? "Start here" : supported < 5 ? "Early estimate" :
            supported < 15 ? "Building evidence" : "Broad evidence"}</span>
        </div>
        <Meter name="Overall readiness" value={readiness} />
        <p>{!total ? "Try a daily mix to start measuring your skills." :
          "You have enough recent practice in " + supported + " of " + topicCount + " topics. " +
          (covered < topicCount ? "Untested topics add no points yet." : "Keep testing yourself on fresh questions.")}</p>
        <dl>
          <div><dt>Accuracy</dt><dd>{percent(accuracy)}</dd></div>
          <div><dt>Correct</dt><dd>{correct}</dd></div>
          <div><dt>Missed</dt><dd>{total - correct}</dd></div>
          <div><dt>Topics</dt><dd>{covered}/{topicCount}</dd></div>
        </dl>
      </div>
      <div className={s.scene} aria-hidden="true">
        <span key={gain?.id} className={gain ? s.jump : undefined}><Character avatar={avatar} crowned={false} /></span>
      </div>
    </section>
  );
}

function Quest({ stats }: { stats: Readiness }) {
  const { focus, total } = stats;
  const missed = focus.total - focus.correct;
  return (
    <section className={s.quest}>
      <div className={s.icon}><Pixel tile={10} /></div>
      <div>
        <h2>Next quest</h2>
        <strong>{total ? focus.skill : "Start a daily mix"}</strong>
        <p>{!total ? "Answer a few questions across different topics to find your next target." :
          !focus.total ? "Try this untested topic to fill a gap in your estimate." :
          missed ? "You missed " + missed + " of " + focus.total + " here. Try a new set to check your understanding." :
          "Try harder questions to strengthen your result here."}</p>
      </div>
      <Link className={s.button} prefetch={false} href={total ? practice(focus.skill) : "/student/study?view=daily"}>Practice →</Link>
    </section>
  );
}

function Domains({ stats }: { stats: Readiness }) {
  return (
    <section>
      <h2>Math domains</h2>
      <p>Open a domain to find a topic and practice it.</p>
      {stats.domains.map((d, i) => (
        <details className={s.domain} key={d.name}>
          <summary>
            <span className={s.icon}><Pixel tile={[13, 11, 7, 4][i]} /></span>
            <span>
              <strong>{d.name}</strong>
              <small>{Math.round(d.weight * 100)}% of Math · {d.covered}/{d.topics.length} topics</small>
            </span>
            <b>{d.total ? percent(d.readiness) : "—"}</b>
            <Meter value={d.readiness} name={d.name} />
          </summary>
          {d.topics.map(t => (
            <Link className={s.row} key={t.skill} href={practice(t.skill)} prefetch={false}>
              <span>{t.skill}<small>{t.total ? t.correct + " of " + t.total + " correct · " +
                (t.recent >= 5 ? "Good coverage" : "Needs more practice") : "Not tested yet"}</small></span>
              <b>{t.total ? percent(t.readiness) : "Try"} →</b>
            </Link>
          ))}
        </details>
      ))}
    </section>
  );
}

function Activity({ stats }: { stats: Readiness }) {
  const { current, previous, week } = stats;
  const max = Math.max(1, ...week.map(d => d.total));
  const [index, select] = useState<number | null>(null);
  const day = index === null ? null : week[index];
  return (
    <section className={s.card}>
      <h2>Last 7 days</h2>
      <p aria-live="polite">{day ? day.day + " · " + day.correct + " correct · " + (day.total - day.correct) + " missed" :
        current.total ? current.correct + " of " + current.total + " correct, including retries." : "No scored attempts in the last 7 days."}</p>
      <div className={s.week}>
        {week.map((d, i) => (
          <button key={d.day} aria-label={d.day + " · " + d.correct + " correct out of " + d.total}
            aria-pressed={index === i} onClick={() => select(index === i ? null : i)}>
            <b>{d.total}</b>
            <span><i style={{ height: d.total / max * 100 + "%" }}><span style={{ height: (d.accuracy ?? 0) + "%" }} /></i></span>
            {d.day}
          </button>
        ))}
      </div>
      <div className={s.legend}><span>Correct</span><span>Missed</span></div>
      <p>Accuracy <b>{percent(current.accuracy)}</b> · Previous 7 days <b>{percent(previous.accuracy)}</b></p>
      <Link className={s.action} href="/student/study?view=history" prefetch={false}>Practice history →</Link>
    </section>
  );
}

function Mocks({ stats }: { stats: Readiness }) {
  return (
    <section className={s.card}>
      <h2>Timed mocks <span>· {stats.mockCount}</span></h2>
      <p>{stats.mockCount ? "Recent results include skipped questions. Select one to review." :
        "Check your pace with a mini mock, one module or a full Math mock."}</p>
      {stats.mocks.map(m => (
        <Link className={s.row} key={m.id} href={"/student/study?session=" + m.id} prefetch={false}>
          <span>{m.total === 44 ? "Full Math" : m.total === 22 ? "Module" : "Mini mock"}
            <small>{m.day} · {m.skipped} skipped</small></span>
          <b>{m.correct} / {m.total}</b>
        </Link>
      ))}
      <Link className={s.action} href="/student/study?view=test" prefetch={false}>Take a mock →</Link>
    </section>
  );
}

function Method() {
  return (
    <details className={s.info}>
      <summary>How is readiness calculated?</summary>
      <p>Jaguar Math estimates how much of the syllabus you’ve demonstrated. For a scaled SAT score, try a full-length practice test in Bluebook.</p>
      <p>Accuracy counts each distinct question once. We use your latest day and the first result that day,
        giving priority to mocks, then quizzes, released classwork and practice. Skips on finished tests count as misses.
        Activity includes retries. Dates use Bogotá time.</p>
      <p>Readiness combines all 19 topics, weighted equally within each domain. Untested topics add no points yet.
        Each topic starts with two extra questions in the denominator to keep small samples conservative.
        A quiz counts 1.25× and a mock counts 2×. Results lose half their weight every 60 days.</p>
      <p>Hard questions give more credit for a hit and a smaller penalty for a miss. Easy questions do the reverse.
        To go beyond 75% on a topic, solve medium or hard questions. Classroom partial credit counts toward readiness.</p>
      <p>A topic has good coverage at five questions after adjusting for age. The estimate is early below five
        well-covered topics and broad at 15 or more. A high accuracy on a few topics can still mean low overall readiness.</p>
    </details>
  );
}

export default function Dashboard({ children }: { children: ReactNode }) {
  const { readiness: { stats, failed, refresh } } = useStudentFrame();
  return (
    <main className={s.page + " " + arcade.variable}>
      <div className={s.wrap}>
        <SatSections />
        {failed && <p role="alert">Couldn’t refresh your stats. <button className={s.action} onClick={refresh}>Try again</button></p>}
        {!stats && !failed && <p role="status">Loading SAT Math progress…</p>}
        {stats && <>
          <Overview stats={stats} />
          <Quest stats={stats} />
          <div className={s.grid}>
            <div>
              <Domains stats={stats} />
              <section className={s.card}>
                <h2>Accuracy by difficulty</h2>
                <p>{stats.total} distinct questions</p>
                {stats.levels.map(level => (
                  <div className={s.row} key={level.name}>
                    <span>{level.name}</span><span>{level.correct} / {level.total}</span>
                    <b>{percent(level.accuracy)}</b>
                  </div>
                ))}
              </section>
            </div>
            <div>
              <Activity stats={stats} />
              <Mocks stats={stats} />
              <Link className={s.action} href="/student/study?view=review" prefetch={false}>Review practice mistakes →</Link>
            </div>
          </div>
          <Method />
        </>}
        {children}
      </div>
    </main>
  );
}
