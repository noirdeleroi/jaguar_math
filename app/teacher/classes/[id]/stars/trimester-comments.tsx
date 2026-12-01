"use client";

import { useEffect, useRef, useState } from "react";
import { TRIMESTER_COMMENT_MAX_LENGTH, type TrimesterComment } from "@/lib/trimester-comments";
import styles from "./trimester-comments.module.css";

export function TrimesterCommentHeader({ onCopy, copied, disabled }: { onCopy: () => void; copied: boolean; disabled: boolean }) {
  return <th className={styles.heading} rowSpan={2} scope="col" data-trimester-comments="1">
    <strong>Trimester 1</strong><span>Comments</span>
    <button disabled={disabled} onClick={onCopy} type="button">{copied ? "✓ Copied" : "Copy all"}</button>
  </th>;
}

export function TrimesterCommentCell({ name, comment, onEdit }: { name: string; comment?: TrimesterComment; onEdit: () => void }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (resetTimer.current) clearTimeout(resetTimer.current); }, []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(comment?.body ?? "");
      setCopied(true); setError("");
      if (resetTimer.current) clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setCopied(false), 1800);
    } catch { setError("Open the comment to select and copy its text."); }
  }
  return <td className={styles.cell} data-trimester-comment={name}>
    <button aria-label={`Read or edit trimester comment for ${name}`} className={styles.preview} onClick={onEdit} title={comment?.body || "Write comment"} type="button">{comment?.body || "Write comment…"}</button>
    <div className={styles.actions}><button aria-label={`Copy trimester comment for ${name}`} disabled={!comment?.body} onClick={() => void copy()} type="button">{copied ? "✓ Copied" : "Copy"}</button><button aria-label={`Edit trimester comment for ${name}`} onClick={onEdit} type="button">Edit</button></div>
    <span aria-live="polite" className={styles.status}>{error || (copied ? "Comment copied" : "")}</span>
  </td>;
}

export function TrimesterCommentEditor({ classId, studentId, name, comment, onSaved, onClose }: { classId: string; studentId: string; name: string; comment?: TrimesterComment; onSaved: (value: TrimesterComment) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [body, setBody] = useState(comment?.body ?? "");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => { dialog.current?.showModal(); }, []);
  async function save() {
    setBusy(true); setMessage("");
    try {
      const response = await fetch(`/api/classes/${classId}/trimester-comments/${studentId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ body }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "The comment could not be saved.");
      onSaved({ body: result.body, updatedAt: result.updatedAt });
      onClose();
    } catch (cause) { setMessage(cause instanceof Error ? cause.message : "The comment could not be saved."); }
    finally { setBusy(false); }
  }
  return <dialog aria-labelledby="trimester-comment-title" className={styles.editor} onCancel={(event) => { event.preventDefault(); if (!busy) onClose(); }} ref={dialog}>
    <form onSubmit={(event) => { event.preventDefault(); void save(); }}>
      <header><div><small>Trimester 1 · Mathematics</small><h2 id="trimester-comment-title">{name}</h2></div><button aria-label="Close comment" disabled={busy} onClick={onClose} type="button">×</button></header>
      <label htmlFor="trimester-comment-body">Report comment</label>
      <textarea autoFocus id="trimester-comment-body" maxLength={TRIMESTER_COMMENT_MAX_LENGTH} onChange={(event) => setBody(event.target.value)} readOnly={busy} required rows={6} value={body} />
      <p aria-live="polite">{message || `${body.length}/${TRIMESTER_COMMENT_MAX_LENGTH} characters`}</p>
      <footer><button onClick={async () => { try { await navigator.clipboard.writeText(body); setMessage("Comment copied."); } catch { setMessage("Select the text above and copy it."); } }} type="button">Copy text</button><button disabled={busy} onClick={onClose} type="button">Cancel</button><button disabled={busy || !body.trim()} type="submit">{busy ? "Saving…" : "Save comment"}</button></footer>
    </form>
  </dialog>;
}
