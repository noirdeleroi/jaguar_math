import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { StudentCurrentTopic } from "@/lib/student-current-topic";
import type { StudentNotification } from "@/lib/student-notifications";
import type { Avatar } from "./avatar/catalog";

type Details = {
  studentId: string;
  avatar: Avatar | null;
  notifications: StudentNotification[];
  unreadCount: number;
  currentTopic: StudentCurrentTopic | null;
};

// Stagger classroom visits and keep profile failures independent of navigation.
export function useDashboardDetails(studentId: string, refreshKey: string) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{ data?: Details; failed?: boolean }>({});
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]);
        const { data, error } = await createClient().rpc("student_dashboard_details").abortSignal(signal);
        if (error || data?.studentId !== studentId) throw new Error("Dashboard details unavailable");
        if (!controller.signal.aborted) setResult({ data });
      } catch {
        if (!controller.signal.aborted) setResult({ failed: true });
      }
    }, attempt ? 0 : 100 + Math.random() * 800);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [attempt, studentId, refreshKey]);
  return { ...result, retry: () => { setResult({}); setAttempt(n => n + 1); } };
}
