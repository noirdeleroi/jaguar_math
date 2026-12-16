import { redirect } from "next/navigation";
import Link from "next/link";
import { requireStudent } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { textbookPath } from "@/lib/textbook-path";
import TextbookReader, { findChapter } from "../sat-math/textbook/reader";
import { PracticeProgress } from "../practice-progress";
import { isPracticeId, type PracticeTopic } from "../sat-math/practice/practice-data";
import { history, lessons, overview } from "./data";
import { chapterForSet, lessonFocus } from "@/data/sat-lesson-focus";
import { family, studyPath } from "./plan";
import { DailyMix } from "./study-home";
import { Builder, Records, TestSetup } from "./setup";
import Runner from "./runner";
import type { Session } from "./types";
import s from "./study.module.css";

type Props = { searchParams: Promise<Params> };

export async function generateMetadata({ searchParams }: Props) {
  const params = await searchParams;
  if (!params.session && params.view === "learn") {
    return { title: `${findChapter(params)?.title ?? "Contents"} | SAT Math Textbook` };
  }
  return { title: "SAT Math self-study | Jaguar Math" };
}

type Params = { view?: string; session?: string; skill?: string; chapter?: string; parent?: string };
const titles = {
  daily: "Daily mix",
  build: "Topic practice",
  review: "Review mistakes",
  test: "SAT Math mock",
  history: "Practice history",
};

async function Content({ view, session, skill, parent, chapter }: Params) {
  if (session) {
    const db = await createClient();
    const { data } = isPracticeId(session) ? await db.rpc("get_sat_study", { p_id: session }) : { data: null };
    const run = data as Session | null;
    if (!run?.questions?.length)
      return (
        <p role="alert">
          This session is unavailable. <Link href="/student/practice">Return to practice options</Link>
        </p>
      );
    let focus: string | undefined;
    if (run.mode === "learn") {
      if (chapter && lessonFocus.has(chapter)) focus = chapter;
      else {
        // History links predate chapter URLs. Recover the exact lesson on resume.
        const { data: catalog } = await db.rpc("sat_study_catalog");
        const ids = new Set(run.questions.map(q => q.id));
        const keys = new Set<string>();
        for (const [id, code] of catalog ?? []) if (ids.has(id)) keys.add(family(code));
        focus = chapterForSet(keys);
      }
    }
    const skills = run.questions.flatMap(q => [q.skill, ...(q.collections ?? [])]);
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
          lessons={lessons(run.mode === "mock" ? [] : skills, focus)}
        />
      </>
    );
  }
  if (view === "test") return <TestSetup />;
  if (view === "build") {
    const db = await createClient();
    const { data, error } = await db.rpc("sat_practice_topic_options").order("skill");
    if (error || !data?.length) return <p role="alert">Topics couldn’t load. Please refresh.</p>;
    const topics = data as PracticeTopic[];
    return (
      <Builder
        key={view + skill}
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

export default async function StudyPage({ searchParams }: Props) {
  await requireStudent();
  const params = await searchParams;
  if (!params.session && params.view === "learn") return <TextbookReader {...params} />;
  const title =
    params.view && Object.hasOwn(titles, params.view) ? titles[params.view as keyof typeof titles] : null;
  if (!params.session && !title) redirect("/student/practice");
  return (
    <main className={s.page}>
      <div className={s.wrap}>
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
            <Link href={textbookPath}>SAT Math textbook</Link>
            <Link href="/student/videos">Video lessons</Link>
            <Link href="/student/sat-math/practice">Continuous practice</Link>
            <Link href="/student/sat-math">SAT Math guide</Link>
          </nav>
        )}
      </div>
    </main>
  );
}
