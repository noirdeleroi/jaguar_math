"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

// A visible student tab keeps the student online. Hidden tabs, lost connections
// and sign-outs expire server-side without needing a reliable unload event.
export function Presence() {
  useEffect(() => {
    async function ping() {
      if (document.hidden || !navigator.onLine) return;
      try {
        await createClient().rpc("student_presence_ping").abortSignal(AbortSignal.timeout(8000));
      } catch {
        // Presence is optional. Retry on the next interval or when the tab returns.
      }
    }
    void ping();
    const timer = setInterval(ping, 40000);
    document.addEventListener("visibilitychange", ping);
    window.addEventListener("online", ping);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", ping);
      window.removeEventListener("online", ping);
    };
  }, []);
  return null;
}
