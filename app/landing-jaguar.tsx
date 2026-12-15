"use client";

import { useEffect, useState, type ReactNode } from "react";
import styles from "./landing.module.css";

function Butterfly() {
  return (
    <span className={styles.butterfly} aria-hidden="true">
      <svg viewBox="0 0 22 16" shapeRendering="crispEdges">
        {[0, 1].map(side => (
          <g key={side} transform={side ? "translate(22 0) scale(-1 1)" : undefined}>
            <path fill="#231931" d="M0 1h5v1h2v2h2v2h2v7H9v2H4v-1H3v-4h1V9H2V7H1V5H0z"/>
            <path fill="#2461cf" d="M2 3h3v1h2v2h2v4H6V8H4V7H2zm3 8h4v1H8v1H5z"/>
            <path fill="#29ddea" d="M2 3h3v1h2v2h1v2H6V7H4V6H2zm3 8h2v1H5z"/>
            <path fill="#fff9c5" d="M2 3h2v2H2z"/>
            <path fill="#231931" d="M8 1h1v2H8zm1 2h1v2H9zm1 2h1v9h-1z"/>
          </g>
        ))}
      </svg>
    </span>
  );
}

export function LandingJaguar({ children }: { children: ReactNode }) {
  const [greeting, setGreeting] = useState(false);

  useEffect(() => {
    if (!greeting) return;
    const timer = window.setTimeout(() => setGreeting(false), 1800);
    return () => window.clearTimeout(timer);
  }, [greeting]);

  return (
    <div className={styles.mascot} data-greeting={greeting}>
      <span className={styles.steam} />
      <span className={styles.sparkle} />
      <span className={styles.sparkle} />
      <span className={styles.sparkle} />
      <Butterfly />
      <button type="button" aria-label="Say hello to the jaguar" onClick={() => setGreeting(true)} />
      {greeting && <span className={styles.reply}>{children}</span>}
      <span className="sr-only" role="status">{greeting && "The jaguar winks and sends you a heart."}</span>
    </div>
  );
}
