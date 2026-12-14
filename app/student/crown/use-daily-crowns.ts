import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Standings } from "./standings";

// Only the dashboard and Avatar Studio need to follow changes to the class lead.
export function useDailyCrowns() {
  const [standings, setStandings] = useState<Standings | null>(null);
  useEffect(() => {
    let active = true;
    let loading = false;
    let midnight: ReturnType<typeof setTimeout>;

    async function refresh() {
      if (!active || loading || document.hidden) return;
      loading = true;
      try {
        const { data, error } = await createClient().rpc("my_daily_crowns")
          .abortSignal(AbortSignal.timeout(10000));
        if (!active || error || !data) return;
        const result = data as Standings;
        setStandings(result);
        clearTimeout(midnight);
        const remaining = Date.parse(result.resets_at) - Date.now();
        if (remaining > 0) {
          midnight = setTimeout(() => {
            setStandings(null);
            void refresh();
          }, remaining + 100);
        }
      } catch {
        // A temporary network error should not block the dashboard or avatar editing.
      } finally {
        loading = false;
      }
    }

    void refresh();
    const poll = setInterval(refresh, 20000);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      active = false;
      clearInterval(poll);
      clearTimeout(midnight);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);
  return { standings, crowned: standings?.classes.some((entry) => entry.crowned) ?? false };
}
