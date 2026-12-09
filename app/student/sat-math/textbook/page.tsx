import type { Metadata } from "next";
import ChapterContents from "./chapter-contents";
import { textbook, textbookChapters, textbookPath } from "@/data/sat-textbook";
import { requireStudent } from "@/lib/auth";
import styles from "./textbook.module.css";

export const metadata: Metadata = { title: "SAT Math Textbook | Jaguar Math" };

export default async function SatTextbookPage() {
  await requireStudent();
  return <>
    <section className={styles.cover}>
      <p className={styles.kicker}>Learn and practice</p>
      <h1>SAT Math Textbook</h1>
      <p>Choose a topic to read a lesson, watch a video, and try a problem. Explore precalculus and calculus in the extension units.</p>
      <a className={styles.coverAction} href="#contents">Browse {textbookChapters.length} chapters <span aria-hidden="true">↓</span></a>
    </section>
    <section className={styles.contents} id="contents" aria-labelledby="contents-title">
      <h2 id="contents-title">Contents</h2>
      <ChapterContents basePath={textbookPath} units={textbook.map(({ code, title, chapters }) => ({
        code, title, chapters: chapters.map(({ slug, title, videoSkills }) => ({
          slug, title, keywords: videoSkills.map(skill => skill.split(".")[1].replaceAll("_", " ")).join(" "),
        })),
      }))} />
    </section>
  </>;
}
