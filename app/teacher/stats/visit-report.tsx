"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./stats.module.css";

type Visitor = {
  id: string;
  name: string;
  classes: string[];
  today: boolean;
  online: boolean;
  day: string | null;
  seenAt: string | null;
  solvedToday: number;
  solvedWeek: number;
};

export type VisitStats = { asOf: string; students: Visitor[] };

const time = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Bogota", hour: "numeric", minute: "2-digit",
});
const weekday = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short" });

function lastVisit(student: Visitor) {
  if (student.online) return <span className={styles.online}>Online now</span>;
  const day = student.today ? "Today" : student.day ? weekday.format(new Date(student.day)) : "This week";
  return student.seenAt ? day + " · " + time.format(new Date(student.seenAt)) : day;
}

export default function VisitReport({ stats }: { stats: VisitStats }) {
  const router = useRouter();
  const [period, setPeriod] = useState<"Today" | "This week">("This week");
  useEffect(() => {
    const refresh = () => { if (!document.hidden) router.refresh(); };
    const timer = window.setInterval(refresh, 60000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [router]);

  const week = stats.students;
  const today = week.filter(student => student.today);
  const visitors = period === "Today" ? today : week;
  const summaries = [
    { label: "Today", count: today.length, solved: today.reduce((sum, s) => sum + s.solvedToday, 0) },
    { label: "This week", count: week.length, solved: week.reduce((sum, s) => sum + s.solvedWeek, 0) },
  ] as const;

  return <>
    <div className={styles.periods} role="group" aria-label="Show visitors by period">
      {summaries.map(({ label, count, solved }) => (
        <button key={label} type="button" aria-pressed={period === label} onClick={() => setPeriod(label)}>
          <strong>{label}</strong>
          <span><b>{count}</b> {count === 1 ? "student" : "students"} online</span>
          <span><b>{solved}</b> {solved === 1 ? "problem" : "problems"} solved</span>
        </button>
      ))}
    </div>
    <section className={styles.report}>
      <div className={styles.heading}>
        <h2>Visitors {period.toLowerCase()}</h2>
        <span>Updated {time.format(new Date(stats.asOf))} · Bogotá</span>
      </div>
      {visitors.length ? (
        <table className={styles.table}>
          <thead><tr>
            <th scope="col">Student</th>
            <th scope="col">Last visit</th>
            <th scope="col">Solved today</th>
            <th scope="col">Solved this week</th>
          </tr></thead>
          <tbody>
            {visitors.map(student => (
              <tr key={student.id}>
                <th scope="row">
                  <Link prefetch={false} href={`/teacher/students/${student.id}`}>{student.name}</Link>
                  <small>{student.classes.join(", ")}</small>
                </th>
                <td>{lastVisit(student)}</td>
                <td>{student.solvedToday}</td>
                <td>{student.solvedWeek}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <p className={styles.empty}>No students have visited {period.toLowerCase()} yet.</p>}
    </section>
    <p className={styles.note}>Class Café counts each correctly solved problem once per student per day.</p>
  </>;
}
