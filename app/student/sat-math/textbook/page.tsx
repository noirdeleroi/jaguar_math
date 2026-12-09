import type { Metadata } from "next";
import Link from "next/link";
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
      <p>Choose a skill, follow a worked example, and try the matching questions from the practice bank.</p>
      <a className={styles.coverAction} href="#contents">Browse {textbookChapters.length} chapters <span aria-hidden="true">↓</span></a>
    </section>
    <section className={styles.contents} id="contents" aria-labelledby="contents-title">
      <h2 id="contents-title">Contents</h2>
      <nav className={styles.unitLinks} aria-label="Jump to a textbook unit">
        {textbook.map(unit => <a key={unit.code} href={`#${unit.code.toLowerCase()}`}>{unit.title}</a>)}
      </nav>
      <div className={styles.units}>
        {textbook.map(({ code, title, chapters }) => <section key={code} id={code.toLowerCase()} className={styles.unit}>
          <h3>{title}</h3>
          <ul>
            {chapters.map(({ slug, title: chapterTitle }) => <li key={slug}>
              <Link href={`${textbookPath}/${slug}`} prefetch={false}>{chapterTitle}<span aria-hidden="true">→</span></Link>
            </li>)}
          </ul>
        </section>)}
      </div>
    </section>
  </>;
}
