import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import MathText from "@/app/components/math-text";
import { textbookChapters, textbookPath } from "@/data/sat-textbook";
import videoMap from "@/data/jaguar_math_skill_youtube_map.json";
import LessonVideos from "../lesson-videos";
import { requireStudent } from "@/lib/auth";
import { practicePath } from "../../practice/practice-data";
import styles from "../textbook.module.css";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const chapter = textbookChapters.find((entry) => entry.slug === slug);
  return { title: chapter ? `${chapter.title} | SAT Math Textbook` : "SAT Math Textbook | Jaguar Math" };
}

export default async function SatChapterPage({ params }: Props) {
  await requireStudent();
  const { slug } = await params;
  const index = textbookChapters.findIndex((entry) => entry.slug === slug);
  const chapter = textbookChapters[index];
  if (!chapter) notFound();
  const previous = textbookChapters[index - 1];
  const next = textbookChapters[index + 1];
  const related = textbookChapters.filter(entry =>
    chapter.related?.includes(entry.slug) ||
    (entry.skillCode && chapter.relatedVideoSkills?.includes(entry.skillCode))
  );
  const practiceHref = chapter.skill ? `${practicePath}?chapter=${encodeURIComponent(chapter.slug)}` : null;
  const videos = Array.from(new Map(chapter.videoSkills.map(skill => {
    const { youtube_link: url, youtube_video_title: title } = videoMap[skill];
    return [url, { title, url }] as const;
  })).values());

  return <div className={styles.reader}>
    <Link className={styles.back} href={textbookPath}>← Textbook contents</Link>
    <article className={styles.chapter}>
      <header className={styles.chapterHeader}>
        <p className={styles.kicker}>{chapter.unit}</p>
        <h1>{chapter.title}</h1>
        <p className={styles.lead}><MathText>{chapter.intro}</MathText></p>
        <div className={styles.chapterActions}>
          <a className={styles.inlineAction} href="#lesson-videos">Watch a lesson <span aria-hidden="true">↓</span></a>
          {practiceHref && <Link className={styles.inlineAction} href={practiceHref}>Practice this skill <span aria-hidden="true">→</span></Link>}
        </div>
      </header>
      {chapter.sections.map(({ title, text, figure, table }) => <section key={title} className={styles.explanation}>
        <h2>{title}</h2>
        <p><MathText>{text}</MathText></p>
        {figure && <figure className={styles.figure}>
          <Image src={figure.src} width={figure.width} height={figure.height} sizes="(max-width: 760px) 90vw, 660px" alt={figure.alt} />
          <figcaption>{figure.caption}</figcaption>
        </figure>}
        {table && <table className={styles.table}>
          <caption>{table.caption}</caption>
          <thead><tr>{table.headers.map(cell => <th scope="col" key={cell}>{cell}</th>)}</tr></thead>
          <tbody>{table.rows.map(([label, ...cells]) => <tr key={label}>
            <th scope="row">{label}</th>
            {cells.map((cell, i) => <td key={i}><MathText>{cell}</MathText></td>)}
          </tr>)}</tbody>
        </table>}
      </section>)}
      <LessonVideos key={chapter.slug} videos={videos} />
      {related.length > 0 && <nav aria-label="Related chapters" className={styles.unitLinks}>
        {related.map(entry => <Link key={entry.slug} href={`${textbookPath}/${entry.slug}`}>{entry.title}</Link>)}
      </nav>}
      {[chapter.example, ...(chapter.moreExamples ?? [])].map(example => <section key={example.question} className={styles.example}>
        <h2>{example.title ?? "Worked example"}</h2>
        <p><MathText>{example.question}</MathText></p>
        <ol>{example.steps.map((step) => <li key={step}><MathText>{step}</MathText></li>)}</ol>
      </section>)}
      <aside className={styles.pitfall}>
        <h2>Common mistake</h2>
        <p><MathText>{chapter.pitfall}</MathText></p>
      </aside>
      <section className={styles.checkpoint}>
        <h2>Try it yourself</h2>
        {[chapter.check, ...(chapter.moreChecks ?? [])].map(check => <div key={check.question} className={styles.exercise}>
          <p><MathText>{check.question}</MathText></p>
          <details><summary>Show solution</summary><p><MathText>{check.solution}</MathText></p></details>
        </div>)}
      </section>
      {practiceHref && <aside className={styles.practice}>
        <div><h2>Keep practicing</h2><p>{chapter.skill === "Quadratics" ? "Try questions from the full quadratics collection." : "Build a set from the question bank for this skill."}</p></div>
        <Link href={practiceHref} className={styles.coverAction}>Practice this skill <span aria-hidden="true">→</span></Link>
      </aside>}
    </article>
    <nav aria-label="Chapter navigation" className={styles.chapterNav}>
      {previous ? <Link href={`${textbookPath}/${previous.slug}`}><small>← Previous chapter</small>{previous.title}</Link> : <span />}
      {next && <Link href={`${textbookPath}/${next.slug}`}><small>Next chapter →</small>{next.title}</Link>}
    </nav>
  </div>;
}
