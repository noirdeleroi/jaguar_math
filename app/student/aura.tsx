"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import s from "./practice-progress.module.css";

export type Totals = { day: string; today: number; week: number; aura: number; balance: number };
type Gain = { id: number; amount: number };
type Wallet = { totals: Totals | null; failed: boolean; gain: Gain | null; refresh: () => void };
const Context = createContext<Wallet | null>(null);

export function usePracticeTotals() {
  const wallet = useContext(Context);
  if (!wallet) throw new Error("Missing student wallet");
  return wallet;
}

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

// One balance for the entire student layout, including navigation between
// questions and results. Only a change in lifetime earnings is a reward.
export function AuraProvider({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [totals, setTotals] = useState<Totals | null>(null);
  const [failed, setFailed] = useState(false);
  const [gain, setGain] = useState<Gain | null>(null);
  const previous = useRef<number | null>(null);
  const sequence = useRef(0);
  const loading = useRef(false);
  const queued = useRef(false);

  const refresh = useCallback(async () => {
    // A grade can arrive during the initial balance fetch. Finish that read
    // first, then recheck once so the starting balance isn't discarded.
    if (loading.current) {
      queued.current = true;
      return;
    }
    loading.current = true;
    do {
      queued.current = false;
      try {
        const { data, error } = await createClient().rpc("my_practice_progress_with_balance")
          .abortSignal(AbortSignal.timeout(10000));
        if (error || !data) throw new Error();
        const next = data as Totals;
        const amount = next.aura - (previous.current ?? next.aura);
        if (amount > 0) setGain({ id: ++sequence.current, amount });
        previous.current = next.aura;
        setTotals(next);
        setFailed(false);
      } catch {
        setFailed(true);
      }
    } while (queued.current);
    loading.current = false;
  }, []);

  useEffect(() => {
    const initial = setTimeout(refresh, 0);
    function resume() {
      if (!document.hidden) void refresh();
    }
    // Also catch changes from other tabs or a missed teacher notification.
    const poll = setInterval(resume, 90000);
    document.addEventListener("visibilitychange", resume);
    window.addEventListener("online", resume);
    return () => {
      clearTimeout(initial);
      clearInterval(poll);
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("online", resume);
    };
  }, [refresh, path]);

  useEffect(() => {
    if (!totals) return;
    const midnight = Date.parse(totals.day + "T00:00:00-05:00") + 86400000;
    const timer = setTimeout(refresh, Math.max(60000, midnight - Date.now()));
    return () => clearTimeout(timer);
  }, [totals, refresh]);

  useEffect(() => {
    if (!gain) return;
    const timer = setTimeout(() => setGain(null), 1600);
    return () => clearTimeout(timer);
  }, [gain]);

  return <Context.Provider value={{ totals, failed, gain, refresh }}>{children}</Context.Provider>;
}

export function AuraBalance() {
  const { totals, failed, gain, refresh } = usePracticeTotals();
  return (
    <div className={s.wallet} role="group" aria-label="Aura balance" title="Aura available to spend">
      <span key={gain?.id} className={gain ? s.growing : s.gem}><Crystal /></span>
      <strong>{totals?.balance ?? "–"}</strong> Aura
      {failed && <button type="button" aria-label="Retry Aura balance" onClick={refresh}>↻</button>}
      <span role="status" className={s.reward}>
        {gain && <span key={gain.id}>+{gain.amount} Aura</span>}
      </span>
    </div>
  );
}
