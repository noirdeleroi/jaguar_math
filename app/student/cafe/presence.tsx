"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

// A visible student tab keeps the student online. Hidden tabs, lost connections
// and sign-outs expire server-side without needing a reliable unload event.
export function Presence() {
  useEffect(() => {
    let pending = false;
    let last = 0;
    async function ping() {
      if (pending || document.hidden || !navigator.onLine || Date.now() - last < 25000) return;
      pending = true;
      last = Date.now();
      try {
        await createClient().rpc("student_presence_ping").abortSignal(AbortSignal.timeout(8000));
      } catch {
        // Presence is optional. Retry on the next interval or when the tab returns.
      } finally {
        pending = false;
      }
    }
    // Keep the gap below the 90-second online threshold, including jitter.
    const initial = setTimeout(ping, 3500 + Math.random() * 6000);
    const timer = setInterval(ping, 50000 + Math.random() * 10000);
    document.addEventListener("visibilitychange", ping);
    window.addEventListener("online", ping);
    return () => {
      clearTimeout(initial);
      clearInterval(timer);
      document.removeEventListener("visibilitychange", ping);
      window.removeEventListener("online", ping);
    };
  }, []);
  return null;
}
