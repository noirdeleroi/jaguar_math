"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useStudentFrame } from "./cafe-header";
import { Character } from "./avatar/character";
import { catalog, isAvatar, starter } from "./avatar/catalog";
import { Pixel } from "./streak/art";
import { StreakBar } from "./streak/streak-bar";
import { DailyCrown } from "./crown/daily-crown";
import { useDailyCrowns } from "./crown/use-daily-crowns";
import { Achievements, badges, Crystal, usePracticeTotals } from "./practice-progress";
import { arcade } from "./arcade";
import { MenuIcon } from "./menu-icon";
import styles from "./student-dashboard.module.css";

type Props = { studentId: string; nickname: string; classes: string[]; pending: number };

function BadgeBoard() {
  const { totals, failed, refresh } = usePracticeTotals();
  const earned = badges.filter(([, , target]) => totals && totals.aura >= target).length;
  return (
    <Achievements className={styles.board} totals={totals} failed={failed} retry={() => void refresh()}>
      <span className={styles.boardTitle}>Achievements</span>
      <span id="aura-balance" className={styles.stat} title="Aura available to spend"><Crystal />{totals?.balance ?? "–"} Aura</span>
      <span id="earned-badges" className={styles.sub}>
        {failed ? "Refresh progress" : totals ? earned + " of " + badges.length + " badges" : "Loading badges…"}
      </span>
      <span className={styles.shelf}>
        {badges.map(([tile, name, target]) => (
          <span key={name} title={name + " · " + target + " Aura"} data-locked={!totals || totals.aura < target}>
            <Pixel tile={tile} />
          </span>
        ))}
        <b aria-hidden="true">›</b>
      </span>
    </Achievements>
  );
}

export default function StudentDashboard({ studentId, nickname, classes, pending }: Props) {
  const prizeNotice = useSearchParams().get("prizes");
  const { details } = useStudentFrame();
  const avatar = isAvatar(details.data?.avatar) ? details.data.avatar : starter;
  const { standings, crowned } = useDailyCrowns();
  const menu = [
    ["records", "Class Records", "Topics and grades"],
    ["assessments", "Assessments", pending ? pending + " pending" : "Work and results"],
    ["practice", "Practice", "SAT Math drills and tests"],
    ["learn", "Learn", "SAT Math lessons"],
  ] as const;

  return (
    <main className={`${styles.page} ${arcade.variable}`}>
      <div className={styles.scene}>
        <h1 className={styles.player}>
          <Link prefetch={false} href="/student/avatar"
            aria-label={`Edit avatar, ${catalog.animal[avatar.animal]}${crowned ? " wearing the daily crown" : ""}, ${nickname}`}
            title="Edit avatar">
            <span className={styles.avatar}><Character avatar={avatar} crowned={crowned} /></span>
            <span className={styles.name}>
              <strong>{nickname}</strong>
              {classes.length > 0 && <small>{classes.join(" · ")}</small>}
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 17.25V21h3.75L18 9.75 14.25 6 3 17.25ZM21 6.75a1 1 0 0 0 0-1.5L18.75 3a1 1 0 0 0-1.5 0l-2 2L19 8.75Z" />
              </svg>
            </span>
          </Link>
        </h1>
        <StreakBar key={prizeNotice} studentId={studentId} showPrizes={Boolean(prizeNotice)} />
        <BadgeBoard />
      </div>

      <nav className={styles.menu} aria-label="Student dashboard">
        <Link href="/student/today" prefetch={false} className={styles.today}>
          <span><Pixel tile={10} /></span>
          <strong>Today</strong>
          <small>Lessons and practice picked for you</small>
          <b>Start or resume →</b>
        </Link>
        {menu.map(([route, label, detail]) => (
          <Link key={route} prefetch={false} href={`/student/${route}${route === "assessments" ? "?filter=all" : ""}`}
            aria-label={label} aria-describedby={route + "-detail"} className={styles.card}>
            <MenuIcon name={route} />
            <strong>{label}</strong>
            <small id={route + "-detail"} data-pending={route === "assessments" && pending > 0}>{detail}</small>
          </Link>
        ))}
      </nav>
      <Link href="/student/island" prefetch={false} className={styles.island}>
        <span aria-hidden="true">🏝️</span>
        <strong>My Island</strong>
        <small>Build, grow and visit friends</small>
        <b aria-hidden="true">→</b>
      </Link>
      <Link href="/student/math-battle" prefetch={false} className={styles.battle}>
        <span aria-hidden="true"><Pixel tile={18} /></span>
        <strong>Math Battle</strong>
        <span aria-hidden="true"><Pixel tile={19} /></span>
        <b aria-hidden="true">→</b>
      </Link>
      <DailyCrown standings={standings} />
    </main>
  );
}
