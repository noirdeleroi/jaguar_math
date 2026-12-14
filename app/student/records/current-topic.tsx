"use client";

import { useDashboardDetails } from "../use-dashboard-data";
import s from "../destination.module.css";

export function CurrentTopic({ studentId }: { studentId: string }) {
  const { data, failed, retry } = useDashboardDetails(studentId);
  if (failed) return <button className={s.topic} onClick={retry}>Retry current topic</button>;
  const topic = data?.currentTopic;
  if (!topic) return null;
  return (
    <section className={s.topic} aria-label="Current topic">
      <strong>Current topic · {topic.topic}</strong>
      <p>{topic.className} · {topic.label}</p>
      {topic.focus && <p>{topic.focus}</p>}
      <p>{topic.gradingMode === "classwork"
        ? `Classwork grade · ${topic.classworkGrade}%`
        : `${topic.stars} ${topic.stars === 1 ? "star" : "stars"} · ${topic.skulls} ${topic.skulls === 1 ? "skull" : "skulls"}`}</p>
    </section>
  );
}
