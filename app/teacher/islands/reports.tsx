"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Board } from "@/app/student/island/scene";
import type { Scene } from "@/app/student/island/model";

type Report = Scene & { shared: boolean; hidden: boolean };

export function Reports() {
  const [reports, setReports] = useState<Report[] | null>(null);
  const [status, setStatus] = useState("Loading…");
  const update = useCallback(async (id?: string, action?: string) => {
    const { data, error } = await createClient()
      .rpc("review_islands", { p_id: id, p_action: action })
      .abortSignal(AbortSignal.timeout(12000));
    if (!error) setReports(data);
    setStatus(error ? "Could not refresh reports. Please reload." : data.length ? "" : "No open reports.");
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => void update(), 0);
    return () => clearTimeout(timer);
  }, [update]);
  return (
    <>
      <p role="status">{status}</p>
      {reports?.map((r) => (
        <article key={r.id} className="teacher-section">
          <h2>
            {r.name} · {r.id.slice(0, 5)} · {r.hidden ? "Hidden" : r.shared ? "Shared" : "Private"}
          </h2>
          <div style={{ maxWidth: 480 }}>
            <Board scene={r} />
          </div>
          {!r.hidden && (
            <button className="teacher-button" onClick={() => update(r.id, "hide")}>
              Hide island
            </button>
          )}
          <button className="teacher-button" onClick={() => update(r.id, "clear")}>
            Clear reports
          </button>
        </article>
      ))}
    </>
  );
}
