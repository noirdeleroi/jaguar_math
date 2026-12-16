"use client";

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { Press_Start_2P } from "next/font/google";
import { Crystal, usePracticeTotals, type Totals } from "./aura";
export { Crystal, usePracticeTotals } from "./aura";
import { useStudentFrame } from "./cafe-header";
import { Gift, Pixel } from "./streak/art";
import { useStreak } from "./streak/provider";
import { daysLabel } from "./streak/rewards";
import s from "./practice-progress.module.css";

const arcade = Press_Start_2P({ weight: "400", subsets: ["latin"] });
const Progress = createContext<() => void>(() => {});
export const usePracticeProgress = () => useContext(Progress);

export const badges = [
  [10, "First spark", 1], [13, "Gem collector", 10], [4, "High flyer", 50],
  [12, "Gold medal", 100], [11, "Moon shot", 250], [15, "Aura champion", 500],
] as const;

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

export function PracticeProgress({ children, resultId, focused }: {
  children: ReactNode; resultId?: string; focused?: boolean;
}) {
  const { streak } = useStreak();
  const { readiness: { refresh: refreshReadiness } } = useStudentFrame();
  const { totals, failed, gain, refresh } = usePracticeTotals();
  const onGrade = useCallback(() => {
    refresh();
    void refreshReadiness();
  }, [refresh, refreshReadiness]);
  useEffect(() => {
    if (resultId) onGrade();
  }, [resultId, onGrade]);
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
          {focused && <span role="status" className={s.reward}>
            {gain && <span key={gain.id}>+{gain.amount} Aura</span>}
          </span>}
        </div>
        <Achievements totals={totals} retry={() => void refresh()} failed={failed} />
      </aside>
      {children}
    </Progress.Provider>
  );
}
