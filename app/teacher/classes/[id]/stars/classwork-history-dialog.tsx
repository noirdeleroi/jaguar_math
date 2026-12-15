"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./class-gradebook.module.css";

type HistoryEntry = { date: string; totalChange: number };

export default function ClassworkHistoryDialog({ classId, topicId, topicLabel, studentId, studentName, onClose }: {
  classId: string; topicId: string; topicLabel: string; studentId: string; studentName: string; onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`/api/classes/${classId}/topics/${topicId}/classwork-grades/${studentId}`, { cache: "no-store", signal: controller.signal });
        const result = await response.json() as { history?: HistoryEntry[]; error?: string };
        if (!response.ok || !Array.isArray(result.history)) throw new Error(result.error || "History could not be loaded.");
        setHistory(result.history);
      } catch (cause) {
        if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : "History could not be loaded.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [classId, topicId, studentId, attempt]);

  return <dialog aria-labelledby="classwork-history-title" className={`${styles.columnDialog} ${styles.classworkHistoryDialog}`} onCancel={onClose} ref={dialogRef}>
    <button aria-label="Close classwork grade history" className={styles.dialogClose} onClick={onClose} type="button">×</button>
    <p className={styles.dialogEyebrow}>{topicLabel} · Classwork grade</p>
    <h2 id="classwork-history-title">{studentName} · History</h2>
    <p>Private daily totals · Colombia time</p>
    {loading ? <p role="status">Loading history…</p> : error ? <div role="alert"><p>{error}</p><button onClick={() => setAttempt((value) => value + 1)} type="button">Try again</button></div> : history.length ? <table className={styles.classworkHistoryTable}>
      <thead><tr><th>Date</th><th>Total change</th></tr></thead>
      <tbody>{history.map((entry) => <tr key={entry.date}><td>{new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${entry.date}T00:00:00Z`))}</td><td>{entry.totalChange > 0 ? "+" : ""}{entry.totalChange}</td></tr>)}</tbody>
    </table> : <p>No changes recorded yet. History starts with new grade changes.</p>}
  </dialog>;
}
