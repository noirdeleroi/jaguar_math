"use client";

import type { ReactNode } from "react";
import s from "./action-bar.module.css";

export function ActionBar({ children, label = "Practice controls" }: { children: ReactNode; label?: string }) {
  return <div role="group" aria-label={label} className={s.bar}>{children}</div>;
}

// A graph or a long worked example can put the answer fields several screens away.
export function AnswerJump({ target, disabled }: { target: string; disabled?: boolean }) {
  function jump() {
    const fields = document.getElementById(target);
    if (!fields) return;
    const input = fields.querySelector<HTMLInputElement>("input:checked") ?? fields.querySelector<HTMLInputElement>("input");
    input?.focus({ preventScroll: true });
    const anchor = input?.closest("label") ?? fields;
    anchor.scrollIntoView({ block: "center" });
  }

  return (
    <button type="button" className={s.jump} onClick={jump} disabled={disabled}
      aria-label="Go to answer" aria-controls={target} title="Go to answer">
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M3 13 14 2l4 4L7 17l-5 1zM11 5l4 4M3 13l4 4" />
      </svg>
      <span>Answer</span>
    </button>
  );
}
