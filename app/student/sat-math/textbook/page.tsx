import type { Metadata } from "next";
import ChapterContents from "./chapter-contents";
import { articleBySkill, textbook, textbookChapters, textbookPath } from "@/data/sat-textbook";
import { skillDisplayName } from "@/lib/skill-display-names";
import { requireStudent } from "@/lib/auth";
import styles from "./textbook.module.css";

export const metadata: Metadata = { title: "SAT Math Textbook | Jaguar Math" };

export default async function SatTextbookPage() {
  await requireStudent();
  return <>
    <section className={styles.cover}>
      <p className={styles.kicker}>Learn and practice</p>
      <h1>SAT Math Textbook</h1>
      <p>Find a lesson for each of the {articleBySkill.size} Jaguar Math skills. Watch a video, follow a worked example, and try a problem.</p>
      <a className={styles.coverAction} href="#contents">Browse {textbookChapters.length} chapters <span aria-hidden="true">↓</span></a>
    </section>
    <section className={styles.contents} id="contents" aria-labelledby="contents-title">
      <h2 id="contents-title">Contents</h2>
      <ChapterContents basePath={textbookPath} units={textbook.map(({ code, title, chapters }) => ({
        code, title, chapters: chapters.map(({ slug, title, skillCode, relatedVideoSkills }) => ({
          slug, title, keywords: [
            skillCode, skillCode && skillDisplayName(skillCode),
            ...(relatedVideoSkills ?? []).map(code => code.split(".")[1].replaceAll("_", " ")),
          ].join(" "),
        })),
      }))} />
    </section>
  </>;
}
