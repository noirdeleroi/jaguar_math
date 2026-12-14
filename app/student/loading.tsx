"use client";

import { useEffect, useState } from "react";
import { StudentRouteLoading } from "@/app/components/route-loading";

export default function Loading() {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 8000);
    return () => clearTimeout(timer);
  }, []);
  if (!slow) return <StudentRouteLoading />;
  return <main className="auth-page"><section className="auth-card" role="status">
    <h1>This is taking longer than usual.</h1>
    <p>We’re still loading your page. You can wait or try again.</p>
    <button className="submit-button" onClick={() => window.location.reload()}>Try again</button>
  </section></main>;
}
