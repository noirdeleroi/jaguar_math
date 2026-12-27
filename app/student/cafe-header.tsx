"use client";

import { textbookPath } from "@/lib/textbook-path";
import { MusicToggle } from "@/app/components/cafe-audio";
import Link, { useLinkStatus } from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { arcade } from "./arcade";
import { AuraBalance, AuraProvider } from "./aura";
import { ItemPreview, AvatarSprite } from "./avatar/character";
import { isAvatar, starter } from "./avatar/catalog";
import { MenuIcon } from "./menu-icon";
import LogoutButton from "./logout-button";
import NotificationCenter from "./notification-center";
import { Pixel } from "./streak/art";
import { useStreak } from "./streak/provider";
import { useDashboardDetails } from "./use-dashboard-data";
import { useReadiness } from "./use-readiness";
import { isPracticeId, practicePath } from "./sat-math/practice/practice-data";
import s from "./cafe-header.module.css";

const classroom = [
  ["records", "Class Records", "/student/records"],
  ["assessments", "Assessments", "/student/assessments?filter=all"],
] as const;

const destinations = [
  ["cafe", "Café", "/student/cafe"],
  ["practice", "Practice", "/student/practice"],
  ["learn", "Learn", "/student/learn"],
  ...classroom,
] as const;

const shortcuts = [
  ["My Island", "/student/island"],
  ["Today", "/student/today"],
  ["Practice history", "/student/study?view=history"],
  ["SAT progress", "/student/progress"],
  ["SAT Math textbook", textbookPath],
  ["Video lessons", "/student/videos"],
  ["SAT Math guide", "/student/sat-math"],
] as const;

type BankDrafts = { id: string; answers: Record<string, string> };
type Frame = {
  bankDrafts: BankDrafts | null;
  setBankDrafts: (drafts: BankDrafts) => void;
  studentId: string;
  name: string;
  details: ReturnType<typeof useDashboardDetails>;
  readiness: ReturnType<typeof useReadiness>;
  cafeReturn: string | null;
  setCafeReturn: (href: string | null) => void;
};

const Context = createContext<Frame | null>(null);

export function useStudentFrame() {
  const value = useContext(Context);
  if (!value) throw new Error("Missing student frame");
  return value;
}

export function StudentFrame({ children, studentId, name }: { children: ReactNode; studentId: string; name: string }) {
  const path = usePathname();
  // Unchecked bank answers stay in this signed-in tab when students visit the café.
  const [bankDrafts, setBankDrafts] = useState<BankDrafts | null>(null);
  const [cafeReturn, setCafeReturn] = useState<string | null>(null);
  const readiness = useReadiness(studentId, path);
  const details = useDashboardDetails(studentId, path === "/student" || path === "/student/records" ? path : "");
  return (
    <Context.Provider value={{ studentId, name, details, readiness, cafeReturn, setCafeReturn, bankDrafts, setBankDrafts }}>
      <AuraProvider>
        {/* Assignment pages decide whether it is safe to show navigation during a test. */}
        {!path.startsWith("/student/assignments/") && <StudentHeader />}
        {children}
      </AuraProvider>
    </Context.Provider>
  );
}

function sectionFor(path: string) {
  if (path.startsWith("/student/assignments/")) return "assessments";
  if (path === practicePath || path === "/student/study" || path === "/student/progress") return "practice";
  if (path.startsWith("/student/sat-math") || path === "/student/videos") return "learn";
  return path.split("/")[2] || "dashboard";
}

function AccountMenu({ section }: { section: string }) {
  const { details, name } = useStudentFrame();
  const { streak } = useStreak();
  const avatar = isAvatar(details.data?.avatar) ? details.data.avatar : starter;
  const panel = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  useEffect(() => {
    function outside(e: Event) {
      if (panel.current?.open && e.target instanceof Node && !panel.current.contains(e.target)) panel.current.open = false;
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && panel.current?.open) {
        panel.current.open = false;
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <details className={s.account} ref={panel} data-section={section}>
      <summary ref={trigger} aria-label="Student menu">
        <span className={s.face}><AvatarSprite avatar={avatar} crowned={false} inventory={streak} /></span>
        <span className={s.student}>{name}</span>
        <span className={s.more}>Menu</span>
        <svg aria-hidden="true" viewBox="0 0 12 8" width="12"><path d="m1 1 5 5 5-5" stroke="currentColor" fill="none" strokeWidth="2" /></svg>
      </summary>
      <nav className={s.panel} aria-label="More destinations" onClick={e => {
        if (panel.current && e.target instanceof Element && e.target.closest("a")) panel.current.open = false;
      }}>
        <Link className={s.profile} href="/student/avatar" prefetch={false}>
          <span className={s.face}><AvatarSprite avatar={avatar} crowned={false} inventory={streak} /></span>
          <span><strong>{name}</strong>Edit avatar</span>
          {streak && <small>{streak.current_days}-day streak</small>}
        </Link>
        <Link href="/student" prefetch={false}>Dashboard</Link>
        {classroom.map(([key, title, href]) => (
          <Link key={key} className={s.compact} href={href} prefetch={false}
            aria-current={key === section ? "location" : undefined}><MenuIcon name={key} />{title}</Link>
        ))}
        {shortcuts.map(([title, href]) => <Link key={href} href={href} prefetch={false}>{title}</Link>)}
        <LogoutButton />
      </nav>
    </details>
  );
}

function Pending() {
  const { pending } = useLinkStatus();
  return pending ? <i className={s.pending} aria-hidden="true" /> : null;
}

function SectionLinks({ path, section }: { path: string; section: string }) {
  const query = useSearchParams();
  if (section === "dashboard" || section === "cafe" || section === "avatar") return null;
  const reading = path === "/student/study" && query.get("view") === "learn";
  const filter = query.get("filter");
  const list = filter === "todo" || filter === "in-progress" || filter === "completed" ? filter : "all";
  const [back, href] = path.startsWith("/student/assignments/") ? ["Assessments", "/student/assessments?filter=" + list]
    : path.startsWith("/student/math-battle/") ? ["Math Battle", "/student/math-battle"]
    : path === "/student/" + section ? ["Dashboard", "/student"]
    : section === "learn" ? ["Learn", "/student/learn"]
    : ["Practice options", "/student/practice"];
  const related = href === "/student/practice"
    ? [path === practicePath && !query.size ? ["SAT progress", "/student/progress"] : ["Browse topics", practicePath + "#topics"], ["History", "/student/study?view=history"]]
    : section === "learn" && href !== "/student"
      ? [["Textbook", textbookPath], ["Videos", "/student/videos"]]
      : [];
  return (
    <nav className={s.trail} aria-label="Section navigation">
      <div>
        <Link href={href} prefetch={false} className={s.back}>← {back}<Pending /></Link>
        {related.filter(([, url]) => url !== path && url !== path + "?" + query && !(reading && url === textbookPath))
          .map(([label, url]) => <Link key={url} href={url} prefetch={false}>{label}</Link>)}
      </div>
    </nav>
  );
}

function ReadinessLink() {
  const { readiness: { stats, failed, gain, refresh } } = useStudentFrame();
  const path = usePathname();
  useEffect(() => {
    // Secure assessments remount the header only after the attempt ends.
    if (path.startsWith("/student/assignments/")) void refresh();
  }, [path, refresh]);
  const value = stats?.readiness;
  const label = value === undefined ? (failed ? "Unavailable" : "Loading") : value + "%";
  return (
    <Link href="/student/progress" prefetch={false} className={s.readiness} aria-label={"SAT Math readiness " + label}>
      <span>SAT Math readiness</span>
      <span className={s.track} aria-hidden="true">
        <i key={value === undefined ? "loading" : "loaded"} style={{ width: (value ?? 0) + "%" }} />
        {gain && <b key={gain.id} />}
      </span>
      <strong>{value === undefined ? (failed ? "↻" : "…") : label}</strong>
      <span className={s.gain} role="status">
        {gain && <span key={gain.id}>+{gain.amount} pts</span>}
      </span>
    </Link>
  );
}

export function StudentHeader() {
  const path = usePathname();
  const query = useSearchParams();
  const fromLearn = path === "/student/study" && query.get("view") === "learn" && query.get("from") !== "practice";
  const section = fromLearn ? "learn" : sectionFor(path);
  const { details, studentId, setCafeReturn } = useStudentFrame();
  function rememberPractice() {
    if (section === "cafe") return;
    const url = new URL(window.location.href);
    const session = path === "/student/study" ? url.searchParams.get("session")
      : path === practicePath ? url.searchParams.get("run") : null;
    setCafeReturn(path === "/student/today" || (session && isPracticeId(session)) ? path + url.search : null);
  }

  return (
    <>
      <header className={`${s.header} ${arcade.variable}`}>
        <div className={s.inner}>
          <Link className={s.brand} prefetch={false} href="/student" aria-label="Dashboard"
            aria-current={section === "dashboard" ? "page" : undefined} title="Dashboard">
            <span><ItemPreview category="animal" id="jaguar" /></span>
            <strong>Jaguar Math</strong><small>Home</small>
          </Link>
          <nav aria-label="Student navigation" className={s.tabs}>
            {destinations.map(([key, title, href]) => (
              <Link key={key} prefetch={false} href={href}
                onNavigate={key === "cafe" ? rememberPractice : undefined}
                aria-current={section === key ? (path === href.split("?")[0] ? "page" : "location") : undefined}
                title={key === "practice" ? "Practice options" : title}>
                {key === "cafe" ? <span><Pixel tile={0} /></span> : <MenuIcon name={key} />}
                {title}<Pending />
              </Link>
            ))}
          </nav>
          <div className={s.meters}>
            <ReadinessLink />
            <AuraBalance />
          </div>
          <div className={s.tools}>
            <MusicToggle />
            <div className={s.bell}>
              {details.data && <NotificationCenter studentId={studentId} onVisitCafe={rememberPractice}
                initialNotifications={details.data.notifications} initialUnreadCount={details.data.unreadCount} />}
              {details.failed && !details.data && <button onClick={details.retry} aria-label="Retry notifications">↻</button>}
            </div>
            <AccountMenu key={path} section={section} />
          </div>
        </div>
      </header>
      <SectionLinks path={path} section={section} />
    </>
  );
}
