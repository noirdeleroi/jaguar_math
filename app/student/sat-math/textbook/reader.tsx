import { lessonFocus } from "@/data/sat-lesson-focus";
import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import MathText from "@/app/components/math-text";
import { textbook, textbookChapters, type WorkedExample } from "@/data/sat-textbook";
import { chapterVideos } from "@/lib/chapter-videos";
import { chapterHref } from "@/lib/textbook-path";
import { prerequisites } from "@/lib/foundations";
import { readProgress, foundationChapters } from "../../learn/foundations/progress";
import { FoundationStatus, FoundationTracker } from "./foundation-tracker";
import { skillDisplayName } from "@/lib/skill-display-names";
import { Start } from "../../study/study-home";
import { studyPath } from "../../study/plan";
import ChapterContents from "./chapter-contents";
import CalculatorDrills, { CalculatorLink, FoundationPractice } from "./calculator-drills";
import ConceptCheck from "./concept-check";
import LessonDiagram from "./lesson-diagram";
import LessonVideos from "./lesson-videos";
import styles from "./textbook.module.css";

const numbers = new Map(textbookChapters.map(({ slug }, index) => [slug, index + 1]));
const units = textbook.map(({ code, title, chapters }) => ({
  code, title,
  chapters: chapters.map(({ slug, title, skill, practiceTopic, skillCode, relatedVideoSkills }) => ({
    slug, title, number: numbers.get(slug)!,
    keywords: [
      skill, practiceTopic, skillCode, skillCode && skillDisplayName(skillCode),
      ...(relatedVideoSkills ?? []).map(code => code.split(".")[1].replaceAll("_", " ")),
    ].join(" "),
  })),
}));

type Selection = { chapter?: string; skill?: string };

export function findChapter({ chapter, skill }: Selection) {
  if (chapter) return textbookChapters.find(entry => entry.slug === chapter);
  if (skill) return textbookChapters.find(entry => entry.skill === skill || entry.practiceTopic === skill || entry.skillCode === skill);
  return textbookChapters[0];
}

function Example({ example, number }: { example: WorkedExample; number?: number }) {
  return <section className={styles.example}>
    {number && <span className={styles.kicker}>Worked example {number}</span>}
    <h2>{example.title ?? "Worked example"}</h2>
    <p><MathText>{example.question}</MathText></p>
    <ol>{example.steps.map(step => <li key={step}><MathText>{step}</MathText></li>)}</ol>
  </section>;
}

export default async function TextbookReader(selection: Selection) {
  const chapter = findChapter(selection);
  if (!chapter) notFound();
  const { lesson, practiceTopic } = chapter;
  const examples = lesson ? chapter.moreExamples ?? [] : [chapter.example, ...(chapter.moreExamples ?? [])];
  const index = textbookChapters.indexOf(chapter);
  const previous = textbookChapters[index - 1];
  const next = textbookChapters[index + 1];
  const related = textbookChapters.filter(entry =>
    chapter.related?.includes(entry.slug) ||
    (entry.skillCode && chapter.relatedVideoSkills?.includes(entry.skillCode))
  );
  const videos = chapterVideos(chapter);

  const before = prerequisites.get(chapter.slug) ?? [];
  const content = <main className={styles.page}>
    <ChapterContents units={units} current={chapter.slug} />
    <div className={styles.reader} key={chapter.slug}>
      <article className={styles.chapter}>
        <header className={styles.chapterHeader}>
          <p className={styles.kicker}>{chapter.unit} · Chapter {index + 1} of {textbookChapters.length}</p>
          <h1>{chapter.title}</h1>
          <p className={styles.lead}><MathText>{chapter.intro}</MathText></p>
          {chapter.foundationSets && <>
            <FoundationStatus />
            {before.length > 0 && <nav className={styles.before} aria-label="Prerequisite lessons">
              <strong>Helpful first</strong>
              {before.map(slug => <Link key={slug} prefetch={false} href={chapterHref(slug)}>
                {foundationChapters.get(slug)?.title}
              </Link>)}
            </nav>}
          </>}
          {chapter.drills && <div className={styles.guideLinks}>
            <CalculatorLink />
            <a href="#guided-drills">Go to five drills ↓</a>
          </div>}
          {chapter.foundationSets && <div className={styles.guideLinks}>
            <a className={styles.calculatorLink} href="#foundation-practice">Practice · 3 sets of 5 ↓</a>
            {chapter.reference && <a href={chapter.reference.url} target="_blank" rel="noopener noreferrer">{chapter.reference.title} ↗</a>}
          </div>}
        </header>
        <LessonVideos videos={videos} />
        <div className={styles.theory}>
          {chapter.sections.map(({ title, text, figure, table, diagram }, i) => <Fragment key={title}>
            <section className={styles.explanation}>
              <h2>{title}</h2>
              <p><MathText>{text}</MathText></p>
              {diagram && <LessonDiagram kind={diagram} />}
              {figure && <figure className={styles.figure}>
                <Image src={figure.src} width={figure.width} height={figure.height} sizes="(max-width: 760px) 90vw, 660px" alt={figure.alt} />
                <figcaption>{figure.caption}</figcaption>
              </figure>}
              {table && <div className={styles.tableScroll}><table className={styles.table}>
                <caption>{table.caption}</caption>
                <thead><tr>{table.headers.map(cell => <th scope="col" key={cell}>{cell}</th>)}</tr></thead>
                <tbody>{table.rows.map(([label, ...cells]) => <tr key={label}>
                  <th scope="row">{label}</th>
                  {cells.map((cell, i) => <td key={i}><MathText>{cell}</MathText></td>)}
                </tr>)}</tbody>
              </table></div>}
            </section>
            {lesson && i === 0 && <>
              <Example example={chapter.example} number={1} />
              <ConceptCheck item={lesson.quick} label="Quick check" slot={0} />
            </>}
          </Fragment>)}
          {examples.map((example, i) => <Example key={example.question} example={example} number={lesson ? i + 2 : undefined} />)}
          <aside className={styles.pitfall}>
            <h2>Common mistake</h2>
            <p><MathText>{chapter.pitfall}</MathText></p>
          </aside>
          {lesson && <>
            <section className={styles.review}>
              <h2>Check your understanding</h2>
              <p>Choose an answer for feedback. Try as often as you like.</p>
              {lesson.review.map((item, i) => <ConceptCheck key={item.question} item={item} slot={i+1}
                label={`Question ${i + 1} of ${lesson.review.length}`} />)}
              <FoundationStatus compact />
            </section>
            <section className={styles.takeaways}>
              <h2>Key takeaways</h2>
              <ul>{lesson.takeaways.map(point => <li key={point}><MathText>{point}</MathText></li>)}</ul>
            </section>
          </>}
          <section className={styles.checkpoint}>
            <h2>{lesson ? "Extra challenge" : "Try it yourself"}</h2>
            {[chapter.check, ...(chapter.moreChecks ?? [])].map(check => <div key={check.question} className={styles.exercise}>
              <p><MathText>{check.question}</MathText></p>
              <details><summary>Show solution</summary><p><MathText>{check.solution}</MathText></p></details>
            </div>)}
          </section>
        </div>
        {chapter.drills && <CalculatorDrills drills={chapter.drills} />}
        {chapter.foundationSets && <FoundationPractice sets={chapter.foundationSets} />}
        {practiceTopic && <aside className={styles.practice}>
          <div>
            <h2>Practice this topic</h2>
            <p>{lessonFocus.has(chapter.slug) ? chapter.title : practiceTopic} · 5 questions with feedback</p>
          </div>
          <div className={styles.actions}>
            <Start settings={{ mode: "learn", chapter: chapter.slug, count: 5, topics: [practiceTopic] }}>Start practice</Start>
            <Link href={studyPath + "?view=build&skill=" + encodeURIComponent(practiceTopic)}>
              {lessonFocus.has(chapter.slug) ? "Broader review · " + practiceTopic : "Customize practice"}
            </Link>
          </div>
        </aside>}
      </article>
      {related.length > 0 && <nav aria-label="Related chapters" className={styles.unitLinks}>
        <strong>Related chapters</strong>
        {related.map(entry => <Link key={entry.slug} href={chapterHref(entry.slug)}>{entry.title}</Link>)}
      </nav>}
      <nav aria-label="Chapter navigation" className={styles.chapterNav}>
        {previous ? <Link href={chapterHref(previous.slug)}><small>← Previous chapter</small>{previous.title}</Link> : <span />}
        {next && <Link href={chapterHref(next.slug)}><small>Next chapter →</small>{next.title}</Link>}
      </nav>
    </div>
  </main>;
  if (!chapter.foundationSets) return content;
  const progress = await readProgress(chapter.slug);
  return <FoundationTracker key={chapter.slug} chapter={chapter.slug}
    initial={progress ? progress.lessons[chapter.slug] ?? {} : null}>
    {content}
  </FoundationTracker>;
}
