import { redirect } from "next/navigation";
import Link from "next/link";
import { requireStudent } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { PracticeProgress } from "../practice-progress";
import { isPracticeId, type PracticeTopic } from "../sat-math/practice/practice-data";
import { history, lessons, overview } from "./data";
import { studyPath } from "./plan";
import { DailyMix } from "./study-home";
import { Builder, Records, TestSetup } from "./setup";
import Runner from "./runner";
import type { Session } from "./types";
import s from "./study.module.css";

export const metadata = { title: "SAT Math self-study | Jaguar Math" };

type Params = { view?: string; session?: string; skill?: string; parent?: string };
const titles = {
  daily: "Daily mix",
  learn: "Learn a topic",
  build: "Build a set",
  review: "Review mistakes",
  test: "Test yourself",
  history: "Practice history",
};

async function Content({ view, session, skill, parent }: Params) {
  if (session) {
    const db = await createClient();
    const { data } = isPracticeId(session) ? await db.rpc("get_sat_study", { p_id: session }) : { data: null };
    const run = data as Session | null;
    if (!run?.questions?.length)
      return (
        <p role="alert">
          This session is unavailable. <Link href={studyPath}>Return to self-study</Link>
        </p>
      );
    const skills = run.questions.map((q) => q.skill);
    return (
      <>
        {parent && isPracticeId(parent) && (
          <Link className={s.resume} href={studyPath + "?session=" + parent}>
            ← Return to original session
          </Link>
        )}
        <Runner
          key={run.id}
          initial={run}
          parent={parent}
          lessons={lessons(run.mode === "mock" ? [] : [...skills, "Quadratics"])}
        />
      </>
    );
  }
  if (view === "test") return <TestSetup />;
  if (view === "learn" || view === "build") {
    const db = await createClient();
    const { data, error } = await db.rpc("sat_practice_topic_options").order("skill");
    if (error || !data?.length) return <p role="alert">Topics couldn’t load. Please refresh.</p>;
    const topics = data as PracticeTopic[];
    return (
      <Builder
        key={view + skill}
        learn={view === "learn"}
        initial={skill}
        topics={topics}
        lessons={lessons(topics.map((t) => t.skill))}
      />
    );
  }
  const info = overview(await history());
  if (view === "review" || view === "history") return <Records info={info} review={view === "review"} />;
  return <DailyMix info={info} />;
}

export default async function StudyPage({ searchParams }: { searchParams: Promise<Params> }) {
  await requireStudent();
  const params = await searchParams;
  const title =
    params.view && Object.hasOwn(titles, params.view) ? titles[params.view as keyof typeof titles] : null;
  if (!params.session && !title) redirect("/student/practice");
  const learn = params.view === "learn";
  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <header className={s.header}>
          <Link href="/student" className="auth-brand">
            <span className="brand-mark" aria-hidden>
              ∑
            </span>
            Jaguar Math
          </Link>
          <Link href={learn ? "/student/learn" : "/student/practice"}>
            ← {learn ? "Learn" : "Practice"}
          </Link>
        </header>
        <PracticeProgress>
          {!params.session && (
            <div className={s.heading}>
              <p className={s.label}>SAT Math · Independent practice</p>
              <h1>{title ?? "Study at your own pace"}</h1>
            </div>
          )}
          <Content {...params} />
        </PracticeProgress>
        {!params.session && (
          <nav className={s.footer} aria-label="Learning library">
            <Link href="/student/sat-math/textbook">SAT textbook</Link>
            <Link href="/student/videos">Video lessons</Link>
            <Link href="/student/sat-math/practice">Continuous practice</Link>
            <Link href="/student/sat-math">SAT guide</Link>
          </nav>
        )}
      </div>
    </main>
  );
}
