"use client";

import Link from "next/link";
import { useDashboardDetails } from "./use-dashboard-data";
import { Character } from "./avatar/character";
import { catalog, isAvatar, starter } from "./avatar/catalog";
import { Pixel } from "./streak/art";
import { StreakBar } from "./streak/streak-bar";
import { DailyCrown } from "./crown/daily-crown";
import { useDailyCrowns } from "./crown/use-daily-crowns";
import { Achievements, badges, Crystal, usePracticeTotals } from "./practice-progress";
import { arcade } from "./arcade";
import { CafeHeader } from "./cafe-header";
import { MenuIcon } from "./menu-icon";
import NotificationCenter from "./notification-center";
import styles from "./student-dashboard.module.css";

type Props = { studentId: string; nickname: string; classes: string[]; pending: number };

function BadgeBoard() {
  const { totals, failed, refresh } = usePracticeTotals();
  const earned = badges.filter(([, , target]) => totals && totals.aura >= target).length;
  return (
    <Achievements className={styles.board} totals={totals} failed={failed} retry={() => void refresh()}>
      <span className={styles.boardTitle}>Achievements</span>
      <span id="aura-balance" className={styles.stat} title="Total Aura earned"><Crystal />{totals?.aura ?? "–"} Aura</span>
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
  const details = useDashboardDetails(studentId);
  const avatar = isAvatar(details.data?.avatar) ? details.data.avatar : starter;
  const { standings, crowned } = useDailyCrowns();
  const menu = [
    ["records", "Class Records", "Topics and grades"],
    ["assessments", "Assessments", pending ? pending + " pending" : "Work and results"],
    ["practice", "Practice", "Choose a mode"],
    ["learn", "Learn", "Lessons and videos"],
  ] as const;

  return (
    <main className={`${styles.page} ${arcade.variable}`}>
      <CafeHeader>
        <Link prefetch={false} href="/student/cafe"><span><Pixel tile={0} /></span>Café</Link>
        {details.data && <NotificationCenter initialNotifications={details.data.notifications}
          initialUnreadCount={details.data.unreadCount} studentId={studentId} />}
        {details.failed && <button className={styles.retry} onClick={details.retry} title="Retry notifications and profile">Retry</button>}
      </CafeHeader>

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
        <StreakBar studentId={studentId} />
        <BadgeBoard />
      </div>

      <nav className={styles.menu} aria-label="Student dashboard">
        {menu.map(([route, label, detail]) => (
          <Link key={route} prefetch={false} href={`/student/${route}${route === "assessments" ? "?filter=all" : ""}`}
            aria-label={label} aria-describedby={route + "-detail"} className={styles.card}>
            <MenuIcon name={route} />
            <strong>{label}</strong>
            <small id={route + "-detail"} data-pending={route === "assessments" && pending > 0}>{detail}</small>
          </Link>
        ))}
      </nav>
      <DailyCrown standings={standings} />
    </main>
  );
}
