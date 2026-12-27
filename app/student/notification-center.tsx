"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { StudentNotification, StudentNotificationKind } from "@/lib/student-notifications";
import { createClient } from "@/lib/supabase/client";
import { usePracticeTotals } from "./aura";
import { markAllStudentNotificationsRead, markStudentNotificationRead } from "./actions";
import { SpellArt } from "./cafe/spell-art";
import { PrizeIcon } from "./streak/art";
import s from "./notification-center.module.css";

const iconByKind: Record<StudentNotificationKind, React.ReactNode> = {
  island_ready: "🏝️",
  daily_crown: <span className={s.crown} />,
  cafe_spell: <SpellArt kind="wand" />,
  teacher_gift: <span className={s.prize}><PrizeIcon tile={15} /></span>,
  streak_prize: <span className={s.prize}><PrizeIcon tile={28} /></span>,
  assessment_new: "＋",
  assessment_score_released: "%",
  assessment_review_released: "✓",
  assessment_pdf_released: "↓",
  star_gained: "★",
  skull_gained: "☠",
  homework_status: "H",
  classwork_status: "C",
  classwork_note: "!",
};

function relativeTime(value: string) {
  const seconds = Math.round((new Date(value).getTime() - Date.now()) / 1000);
  const formatter = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });
  if (Math.abs(seconds) < 60) return "Just now";
  const minutes = Math.round(seconds / 60);
  if (Math.abs(minutes) < 60) return formatter.format(minutes, "minute");
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) return formatter.format(hours, "hour");
  const days = Math.round(hours / 24);
  if (Math.abs(days) < 7) return formatter.format(days, "day");
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(value));
}

function Icon({ kind }: { kind: StudentNotificationKind }) {
  return <span className={`notification-icon notification-icon-${kind} ${s.icon}`} aria-hidden="true">
    {iconByKind[kind]}
  </span>;
}

type Inbox = { notifications: StudentNotification[]; unreadCount: number };
type Props = {
  initialNotifications: StudentNotification[];
  initialUnreadCount: number;
  studentId: string;
  onVisitCafe: () => void;
};

const pageSize = 24;

export default function NotificationCenter({ initialNotifications, initialUnreadCount, studentId, onVisitCafe }: Props) {
  const router = useRouter();
  const { refresh: refreshAura } = usePracticeTotals();
  const path = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const bellRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [limit, setLimit] = useState(pageSize);
  const [inbox, setInbox] = useState<Inbox>({ notifications: initialNotifications, unreadCount: initialUnreadCount });
  const [preview, setPreview] = useState<StudentNotification | null>(null);
  const [revision, refresh] = useState(0);
  const [failed, setFailed] = useState(false);
  const [readError, setReadError] = useState(false);
  const [isPending, startTransition] = useTransition();

  // Reconcile the whole count after reconnects and multi-row "mark all" updates.
  // The dashboard can load before the realtime subscription becomes active.
  useEffect(() => {
    const supabase = createClient();
    const sync = () => { if (!document.hidden) refresh(n => n + 1); };
    // The server issues one notice together with the student's private island.
    // Reconcile even if the insert happened before realtime connected.
    void supabase.rpc("prepare_my_island").abortSignal(AbortSignal.timeout(8000))
      .then(({ data }) => { if (data) sync(); });
    const filter = { schema: "public", table: "student_notifications", filter: `student_id=eq.${studentId}` };
    const channel = supabase.channel(`student-notifications:${studentId}`)
      .on("postgres_changes", { ...filter, event: "INSERT" }, ({ new: row }) => {
        sync();
        if (!document.hidden && (row.kind === "teacher_gift" || row.kind === "assessment_score_released")) refreshAura();
        if (!document.hidden && !row.read_at && (row.kind === "daily_crown" || row.kind === "cafe_spell" || row.kind === "teacher_gift" || row.kind === "island_ready")) {
          setPreview({ id: row.id, kind: row.kind, title: row.title, body: row.body,
            href: row.href, createdAt: row.created_at, readAt: null });
        }
      })
      .on("postgres_changes", { ...filter, event: "UPDATE" }, ({ new: row }) => {
        if (row.read_at) setPreview(current => current?.id === row.id ? null : current);
        sync();
      })
      .subscribe(status => { if (status === "SUBSCRIBED") sync(); });
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("online", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("online", sync);
      void supabase.removeChannel(channel);
    };
  }, [studentId, refreshAura]);

  useEffect(() => {
    if (!open && revision === 0) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      const { data, error } = await createClient().rpc("student_notification_inbox", {
        p_unread_only: unreadOnly, p_limit: limit,
      }).abortSignal(AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]));
      if (controller.signal.aborted) return;
      setFailed(Boolean(error || !data));
      if (!error && data) setInbox(data);
    }, 120);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [revision, open, unreadOnly, limit]);

  useEffect(() => {
    if (!preview) return;
    const timer = setTimeout(() => setPreview(null), 6500);
    return () => clearTimeout(timer);
  }, [preview]);

  useEffect(() => {
    if (!open) return;
    function closeOnOutsideClick(event: Event) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        bellRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("focusin", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("focusin", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  function markRead(notification?: StudentNotification) {
    setReadError(false);
    startTransition(async () => {
      try {
        const result = notification ? await markStudentNotificationRead(notification.id) : await markAllStudentNotificationsRead();
        if ("error" in result) setReadError(true);
      } catch {
        setReadError(true);
      } finally {
        refresh(n => n + 1);
      }
    });
  }

  function visit(notification: StudentNotification) {
    setOpen(false);
    setPreview(null);
    if (!notification.readAt) markRead(notification);
    if (notification.href.startsWith("/student/cafe?")) onVisitCafe();
    // Reopening the same alert should also reopen its dismissed dialog.
    const target = new URL(notification.href, window.location.origin);
    if (target.pathname === "/student/") target.pathname = "/student";
    if (target.href === window.location.href) {
      const key = target.searchParams.has("prizes") ? "prizes" : "notice";
      if (target.searchParams.has(key)) target.searchParams.set(key, notification.id);
    }
    router.push(target.pathname + target.search + target.hash);
  }

  const { unreadCount } = inbox;
  const notifications = unreadOnly ? inbox.notifications.filter(item => !item.readAt) : inbox.notifications;
  const quiet = path === "/student/study" || path.includes("/practice") || path.startsWith("/student/assignments/");
  return (
    <div className="notification-center" ref={containerRef}>
      <button ref={bellRef} aria-expanded={open} aria-haspopup="dialog"
        aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : "Notifications"}
        className={`notification-bell ${open ? "is-open" : ""}`}
        onClick={() => { setOpen(!open); setPreview(null); }} type="button">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></svg>
        {unreadCount > 0 && <span>{unreadCount > 99 ? "99+" : unreadCount}</span>}
      </button>
      {preview && !quiet && !open && (
        <div className={s.toast} role="status">
          <button type="button" onClick={() => visit(preview)}>
            <Icon kind={preview.kind} /><span><strong>{preview.title}</strong>{preview.body}</span>
          </button>
          <button type="button" aria-label="Dismiss notification" onClick={() => setPreview(null)}>×</button>
        </div>
      )}
      {open && (
        <section aria-label="Student notifications" className={`notification-popover ${s.panel}`} role="dialog">
          <header role="presentation">
            <h2>Notifications</h2>
            {unreadCount > 0 && <button disabled={isPending} onClick={() => markRead()} type="button">Mark all read</button>}
          </header>
          <div className={s.filters} role="group" aria-label="Filter notifications">
            {[false, true].map(only => (
              <button key={String(only)} aria-pressed={unreadOnly === only} type="button"
                onClick={() => { setUnreadOnly(only); setLimit(pageSize); }}>
                {only ? `Unread (${unreadCount})` : "All"}
              </button>
            ))}
          </div>
          {failed && <button className={s.retry} type="button" onClick={() => refresh(n => n + 1)}>Couldn’t refresh. Try again</button>}
          {readError && <p role="alert" className={s.retry}>Couldn’t mark as read. Please try again.</p>}
          {notifications.length ? (
            <div className="notification-list">
              {notifications.map(item => (
                <button className={item.readAt ? "" : "is-unread"} key={item.id} onClick={() => visit(item)} type="button">
                  <Icon kind={item.kind} />
                  <span className="notification-copy">
                    <strong>{item.title}</strong>
                    <small>{item.body}</small>
                    <time dateTime={item.createdAt} title={new Date(item.createdAt).toLocaleString()}>{relativeTime(item.createdAt)}</time>
                  </span>
                  {!item.readAt && <i aria-label="Unread" />}
                </button>
              ))}
              {notifications.length === limit && limit < 120 && (
                <button type="button" className={s.more} onClick={() => setLimit(limit + pageSize)}>Show older notifications</button>
              )}
            </div>
          ) : (
            <div className="notification-empty">
              <span aria-hidden="true">✓</span><strong>You’re all caught up.</strong>
              <p>{unreadOnly ? "No unread notifications." : "Your results, class updates, crowns, spells and streak rewards will appear here."}</p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
