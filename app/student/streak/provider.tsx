"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { type Choice, type Streak } from "./rewards";
import { Pixel } from "./art";
import styles from "./celebration.module.css";

type Operation = { p_action: "claim" | "wear"; p_day: number; p_choice: Choice } | { p_action: "equip"; p_day: number | null };

type StreakState = {
  streak: Streak | null;
  failed: boolean;
  dismiss: () => void;
  update: (operation?: Operation) => Promise<Streak | null>;
};

const Context = createContext<StreakState | null>(null);

export function useStreak() {
  const state = useContext(Context);
  if (!state) throw new Error("Missing student layout");
  return state;
}

export function StreakProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [streak, setStreak] = useState<Streak | null>(null);
  const [failed, setFailed] = useState(false);
  const [celebration, setCelebration] = useState<Streak | null>(null);
  const pending = useRef(false);
  const nextDay = useRef(0);
  const lastAttempt = useRef(0);
  const sequence = useRef(0);

  const update = useCallback(async (operation?: Operation) => {
    if (pending.current && !operation) return null;
    // A gift request supersedes a background refresh.
    const request = ++sequence.current;
    pending.current = true;
    try {
      const { data, error } = await createClient().rpc("student_streak", operation ?? {})
        .abortSignal(AbortSignal.timeout(12000));
      if (error || !data) throw new Error("Streak unavailable");
      const result = data as Streak;
      if (request === sequence.current) {
        setFailed(false);
        setStreak(result);
        // The database owns the calendar. This timer only decides when to refresh.
        nextDay.current = Date.parse(result.visited_on + "T00:00:00-05:00") + 86400000;
      }
      if (result.first_visit) setCelebration(result);
      return result;
    } catch {
      if (request === sequence.current && !operation) setFailed(true);
      return null;
    } finally {
      if (request === sequence.current) pending.current = false;
    }
  }, []);

  useEffect(() => {
    // Only real visible visits count. Prefetching a student link never calls the RPC.
    function refresh() {
      if (document.visibilityState !== "visible" || !navigator.onLine || Date.now() < nextDay.current) return;
      if (Date.now() - lastAttempt.current < 15000) return;
      lastAttempt.current = Date.now();
      void update();
    }
    function checkDay() {
      if (nextDay.current && Date.now() >= nextDay.current) refresh();
    }
    const initial = setTimeout(refresh, 500 + Math.random() * 1400);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("online", refresh);
    window.addEventListener("pointerdown", checkDay);
    window.addEventListener("keydown", checkDay);
    return () => {
      clearTimeout(initial);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("online", refresh);
      window.removeEventListener("pointerdown", checkDay);
      window.removeEventListener("keydown", checkDay);
    };
  }, [pathname, update]);

  // Count direct assignment visits too, but never interrupt an assessment.
  const quiet = pathname.startsWith("/student/assignments/") || pathname === "/student/study";
  useEffect(() => {
    if (!celebration || quiet) return;
    const timer = setTimeout(() => setCelebration(null), 4200);
    return () => clearTimeout(timer);
  }, [celebration, quiet]);

  return (
    <Context.Provider value={{ streak, failed, update, dismiss: () => setCelebration(null) }}>
      {children}
      {celebration && !quiet && !(pathname === "/student" && celebration.waiting.length) && (
        <div role="status" className={styles.toast}>
          <div><Pixel tile={14} /></div>
          <span>
            <strong>{celebration.current_days === 1 ? "Great start!" : `${celebration.current_days}-day streak!`}</strong>
            {celebration.lost ? `${celebration.lost} prize${celebration.lost === 1 ? "" : "s"} lost during your break. You can earn them back!` :
              celebration.waiting.length ? "A surprise is waiting on your dashboard!" : "You showed up today. Keep it going!"}
          </span>
          <i aria-hidden="true" />
        </div>
      )}
    </Context.Provider>
  );
}
