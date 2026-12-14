import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { progressFromSummary } from "@/lib/sat-progress";
import type { StudentCurrentTopic } from "@/lib/student-current-topic";
import type { StudentNotification } from "@/lib/student-notifications";
import type { Avatar } from "./avatar/catalog";
import { overview } from "./study/plan";

type Details = {
  studentId: string;
  avatar: Avatar | null;
  notifications: StudentNotification[];
  unreadCount: number;
  currentTopic: StudentCurrentTopic | null;
};

const requests = {
  details: async (studentId: string, signal: AbortSignal) => {
    const { data, error } = await createClient().rpc("student_dashboard_details").abortSignal(signal);
    if (error || data?.studentId !== studentId) throw new Error("Dashboard details unavailable");
    return data as Details;
  },
  progress: async (studentId: string, signal: AbortSignal) => {
    const { data, error } = await createClient().rpc("student_sat_summary", { p_student: studentId }).abortSignal(signal);
    if (error || !data) throw new Error("Progress unavailable");
    return progressFromSummary(data);
  },
  history: async (_studentId: string, signal: AbortSignal) => {
    const { data, error } = await createClient().rpc("sat_study_history").abortSignal(signal);
    if (error || !data) throw new Error("History unavailable");
    return overview(data);
  },
};

// Start only after hydration. A failed panel never triggers a full page refresh.
function useDashboardData<T>(
  studentId: string, load: (id: string, signal: AbortSignal) => Promise<T>,
  delay: number, onScreen = false,
) {
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{ data?: T; failed?: boolean }>({});
  useEffect(() => {
    if (onScreen && !target) return;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    function start() {
      timer = setTimeout(async () => {
        try {
          const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]);
          const data = await load(studentId, signal);
          if (!controller.signal.aborted) setResult({ data });
        } catch {
          if (!controller.signal.aborted) setResult({ failed: true });
        }
      }, attempt ? 0 : delay + Math.random() * 800);
    }
    let observer: IntersectionObserver | undefined;
    if (onScreen && target && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          observer?.disconnect();
          start();
        }
      }, { rootMargin: "120px" });
      observer.observe(target);
    } else start();
    return () => {
      observer?.disconnect();
      controller.abort();
      clearTimeout(timer);
    };
  }, [attempt, delay, load, studentId, onScreen, target]);
  return { ...result, target: setTarget, retry: () => { setResult({}); setAttempt(n => n + 1); } };
}

export function useDashboardPanels(studentId: string) {
  const details = useDashboardData(studentId, requests.details, 100);
  const progress = useDashboardData(studentId, requests.progress, 1600, true);
  const study = useDashboardData(studentId, requests.history, 900, true);
  return { details, progress, study };
}
