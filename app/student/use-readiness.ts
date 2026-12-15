import { useCallback, useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { buildReadiness, roundedReadiness, type Readiness } from "@/lib/sat-readiness";

export function useReadiness(studentId: string, path: string) {
  const [stats, setStats] = useState<Readiness | null>(null);
  const [failed, setFailed] = useState(false);
  const [gain, setGain] = useState<{ id: number; amount: number } | null>(null);
  const previous = useRef<number | null>(null);
  const request = useRef(0);
  const refresh = useCallback(async () => {
    const id = ++request.current;
    try {
      const { data, error } = await createClient().rpc("my_sat_readiness")
        .abortSignal(AbortSignal.timeout(10000));
      if (id !== request.current) return;
      if (error || data?.studentId !== studentId) throw new Error("Readiness unavailable");
      const next = buildReadiness(data);
      const amount = roundedReadiness(next.readiness - (previous.current ?? next.readiness));
      if (amount > 0) setGain({ id, amount });
      if (amount < 0) setGain(null);
      previous.current = next.readiness;
      setStats(next);
      setFailed(false);
    } catch {
      if (id === request.current) setFailed(true);
    }
  }, [studentId]);

  // The student frame survives navigation. Recheck releases on return, and
  // refresh in place when the practice runner confirms a grade.
  const onProgress = path === "/student/progress";
  useEffect(() => {
    const timer = setTimeout(refresh, 0);
    function resume() {
      if (document.visibilityState === "visible") void refresh();
    }
    window.addEventListener("online", resume);
    document.addEventListener("visibilitychange", resume);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("online", resume);
      document.removeEventListener("visibilitychange", resume);
    };
  }, [refresh, onProgress]);
  useEffect(() => {
    if (!gain) return;
    const timer = setTimeout(() => setGain(null), 2100);
    return () => clearTimeout(timer);
  }, [gain]);
  return { stats, failed, gain, refresh };
}
