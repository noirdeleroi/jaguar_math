"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Press_Start_2P } from "next/font/google";
import { createClient } from "@/lib/supabase/client";
import { useStudentFrame } from "./cafe-header";
import { Gift, Pixel } from "./streak/art";
import { useStreak } from "./streak/provider";
import { daysLabel } from "./streak/rewards";
import s from "./practice-progress.module.css";

const arcade = Press_Start_2P({ weight: "400", subsets: ["latin"] });
type Totals = { day: string; today: number; week: number; aura: number; balance: number };
const Progress = createContext<(correct: boolean) => void>(() => {});
export const usePracticeProgress = () => useContext(Progress);

export const badges = [
  [10, "First spark", 1], [13, "Gem collector", 10], [4, "High flyer", 50],
  [12, "Gold medal", 100], [11, "Moon shot", 250], [15, "Aura champion", 500],
] as const;

export function Crystal() {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#1489ad" d="M6 0h4v2h2v2h2v3h1v3h-2v2h-2v2H9v2H7v-2H5v-2H3v-2H1V7h1V4h2V2h2z" />
      <path fill="#57ffe0" d="M6 1h4v2h2v2h1v2H3V5h1V3h2z" />
      <path fill="#25cede" d="M2 7h12v2h-2v2h-2v2H9v1H7v-1H6v-2H4V9H2z" />
      <path fill="#adfff3" d="M7 2h2v2h1v3H6V4h1zM6 8h4v2H9v3H7v-3H6z" />
      <path fill="white" d="M5 3h2v2H5zM3 5h2v2H3zM2 7h12v1H2z" />
    </svg>
  );
}

export function Achievements({ totals, retry, failed, children, className }: {
  totals: Totals | null;
  retry: () => void;
  failed: boolean;
  children?: ReactNode;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { streak, failed: streakFailed, update } = useStreak();

  return (
    <>
      <button className={className ?? s.trophy} type="button" aria-label="Achievements" aria-haspopup="dialog"
        aria-describedby={children ? "aura-balance earned-badges" : undefined}
        onClick={() => dialog.current?.showModal()}>
        {children ?? <><span className={s.icon}><Pixel tile={15} /></span><span>Achievements</span></>}
      </button>
      <dialog ref={dialog} className={s.dialog} aria-labelledby="practice-achievements"
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        <div className={s.panel}>
          <button type="button" className={s.close} aria-label="Close achievements" onClick={() => dialog.current?.close()}>×</button>
          <h2 id="practice-achievements"><span className={arcade.className}>Achievements</span></h2>
          <strong className={s.balance}><Crystal /> {totals?.balance ?? "–"} Aura available</strong>
          <p>Spend Aura on avatar items, spells and café voices.</p>
          <p>Earn 1 Aura per question solved each day. Fixing a mistake counts too! Teachers can also give you Aura in the café.</p>
          <p><strong>{totals?.aura ?? "–"} Aura earned</strong> in total. Spending Aura never takes away your badges.</p>
          {totals && <ul className={s.badges}>
            {badges.map(([tile, name, target]) => {
              const earned = totals.aura >= target;
              return (
                <li key={target} data-earned={earned}>
                  <span className={s.icon}><Pixel tile={tile} /></span>
                  {name}
                  <small>{earned ? "✓ Earned" : target + " Aura"}</small>
                </li>
              );
            })}
          </ul>}
          {streak && <>
            <p className={s.best}>Visit streak · {daysLabel(streak.current_days)}<br />Personal best · {daysLabel(streak.best_days)}</p>
            {Object.keys(streak.gifts).length > 0 && <div className={s.gifts} role="group" aria-label="Streak prizes">
              {Object.entries(streak.gifts).map(([day, choice]) => (
                <span className={s.icon} key={day}><Gift day={Number(day)} choice={choice} /></span>
              ))}
            </div>}
          </>}
          {(failed || streakFailed) && <button type="button" className={s.retry}
            onClick={() => { retry(); if (streakFailed) void update(); }}>Couldn’t refresh progress. Try again</button>}
          <p>Weeks start Monday · Bogotá time</p>
        </div>
      </dialog>
    </>
  );
}

export function usePracticeTotals(resultId?: string) {
  const [totals, setTotals] = useState<Totals | null>(null);
  const [failed, setFailed] = useState(false);
  const [gain, setGain] = useState<{ id: number; amount: number } | null>(null);
  const previous = useRef<Totals | null>(null);
  const request = useRef(0);
  const refresh = useCallback(async (correct: boolean | "results" = false) => {
    const id = ++request.current;
    try {
      const { data, error } = await createClient().rpc("my_practice_progress_with_balance")
        .abortSignal(AbortSignal.timeout(10000));
      if (id !== request.current) return;
      if (error || !data) throw new Error();
      const next = data as Totals;
      const amount = next.aura - (previous.current?.aura ?? next.aura);
      if (correct === true || (correct === "results" && amount > 0)) setGain({ id, amount });
      previous.current = next;
      setTotals(next);
      setFailed(false);
    } catch {
      if (id === request.current) setFailed(true);
    }
  }, []);

  useEffect(() => {
    const initial = setTimeout(() => void refresh(resultId ? "results" : false), 0);
    function resume() {
      if (document.visibilityState === "visible") void refresh();
    }
    document.addEventListener("visibilitychange", resume);
    window.addEventListener("online", resume);
    return () => {
      clearTimeout(initial);
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("online", resume);
    };
  }, [refresh, resultId]);

  useEffect(() => {
    if (!totals) return;
    const midnight = Date.parse(totals.day + "T00:00:00-05:00") + 86400000;
    const timer = setTimeout(() => void refresh(), Math.max(60000, midnight - Date.now()));
    return () => clearTimeout(timer);
  }, [totals, refresh]);

  useEffect(() => {
    if (!gain) return;
    const timer = setTimeout(() => setGain(null), 1600);
    return () => clearTimeout(timer);
  }, [gain]);

  return { totals, failed, gain, refresh };
}

export function PracticeProgress({ children, resultId }: { children: ReactNode; resultId?: string }) {
  const { streak } = useStreak();
  const { readiness: { refresh: refreshReadiness } } = useStudentFrame();
  const { totals, failed, gain, refresh } = usePracticeTotals(resultId);
  useEffect(() => {
    if (resultId) void refreshReadiness();
  }, [resultId, refreshReadiness]);
  const onGrade = useCallback((correct: boolean) => {
    void refresh(correct);
    void refreshReadiness();
  }, [refresh, refreshReadiness]);
  return (
    <Progress.Provider value={onGrade}>
      <aside aria-label="Practice progress" className={s.bar}>
        <div className={s.questions}>
          <span className={s.stat}><b>{totals?.today ?? "–"}</b><span><span>Questions </span>today</span></span>
          <span className={s.stat}><b>{totals?.week ?? "–"}</b><span><span>Questions </span>this week</span></span>
        </div>
        <div className={s.metric}>
          <span className={s.icon}><Pixel tile={14} /></span>
          <span className={s.stat}><b>{streak ? daysLabel(streak.current_days) : "–"}</b><span>Visit streak</span></span>
        </div>
        <div className={s.metric}>
          <span key={gain?.id} className={gain ? s.growing : s.gem}><Crystal /></span>
          <span className={s.stat}><b>{totals?.balance ?? "–"}</b><span>Aura balance</span></span>
          <span role="status" className={s.reward}>
            {gain && gain.amount > 0 && <span key={gain.id}>+{gain.amount} Aura</span>}
          </span>
        </div>
        <Achievements totals={totals} retry={() => void refresh()} failed={failed} />
      </aside>
      {children}
    </Progress.Provider>
  );
}
