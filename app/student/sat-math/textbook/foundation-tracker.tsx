"use client";

import Link from "next/link";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { checkCount, foundationsPath, lessonProgress, lessonTotal, practiceCount, type Credits } from "@/lib/foundations";
import { saveFoundation } from "../../learn/foundations/actions";
import { usePracticeTotals } from "../../aura";
import styles from "./textbook.module.css";

type Tracker = {
  initial: Credits;
  record: (slot: number, response: string) => void;
  earned: ReadonlySet<number>;
  saving: boolean;
  retry?: () => void;
  unavailable: boolean;
};

const TrackerContext = createContext<Tracker | null>(null);
export function useTracker() {
  return useContext(TrackerContext);
}

export function FoundationTracker({ chapter, initial, children }: {
  chapter: string; initial: Credits | null; children: ReactNode;
}) {
  // Keep the initial answers stable during retries and server refreshes.
  const [start] = useState(initial ?? {});
  const { refresh } = usePracticeTotals();
  const [earned, setEarned] = useState(() => new Set(Object.keys(start).map(Number)));
  const pending = useRef(new Set<number>());
  const [saving, setSaving] = useState(0);
  const [failed, setFailed] = useState<Credits>({});

  async function record(slot: number, value: string) {
    if (earned.has(slot) || pending.current.has(slot)) return;
    pending.current.add(slot);
    setSaving(n => n+1);
    const ok = await saveFoundation(chapter, slot, value).catch(() => false);
    pending.current.delete(slot);
    if (ok) {
      setEarned(previous => new Set(previous).add(slot));
      refresh();
    }
    setFailed(prev => {
      const copy = { ...prev };
      if (ok) delete copy[slot];
      else copy[slot] = value;
      return copy;
    });
    setSaving(n => n-1);
  }

  function retry() {
    for (const [slot, value] of Object.entries(failed)) void record(Number(slot), value);
  }

  return <TrackerContext.Provider value={{
    initial: start, record, earned,
    saving: saving > 0, retry: Object.keys(failed).length ? retry : undefined,
    unavailable: initial === null,
  }}>{children}</TrackerContext.Provider>;
}

export function FoundationStatus({ compact = false }: { compact?: boolean }) {
  const tracker = useTracker();
  if (!tracker) return null;
  const { saving, earned, retry, unavailable } = tracker;
  const saved = earned.size;
  const { checks, practice, nextCheck } = lessonProgress(earned);
  return <div className={styles.credit}>
    <span role="status">
      {saving ? "Saving…" : retry ? "Some answers haven’t saved." : unavailable ? "Earlier progress couldn’t load. Refresh to check it." :
        saved === lessonTotal ? "✓ Lesson complete" : saved + " of " + lessonTotal + " correct answers saved"}
    </span>
    {retry && !saving && <button type="button" onClick={retry}>Retry saving</button>}
    {!compact && !unavailable && saved < lessonTotal && <>
      <span>Checks {checks}/{checkCount} · Practice {practice}/{practiceCount}</span>
      {nextCheck >= 0 && <a href={"#foundation-check-" + nextCheck}>
        {nextCheck === 0 ? "Go to quick check" : "Go to review question " + nextCheck}
      </a>}
    </>}
    {!compact && <Link href={foundationsPath} prefetch={false}>My Foundations path →</Link>}
  </div>;
}
