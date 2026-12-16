"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { chapterHref } from "@/lib/textbook-path";
import { foundationsPath } from "@/lib/foundations";
import styles from "./textbook.module.css";

type UnitIndex = {
  code: string;
  title: string;
  chapters: { slug: string; title: string; number: number; keywords: string }[];
};

export default function ChapterContents({ units, current }: { units: UnitIndex[]; current: string }) {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const previous = useRef(current);
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const visible = units.map(unit => ({
    ...unit,
    chapters: unit.chapters.filter(chapter => {
      const text = `${unit.title} ${chapter.title} ${chapter.slug} ${chapter.keywords}`.toLowerCase();
      return words.every(word => text.includes(word));
    }),
  })).filter(unit => unit.chapters.length);
  const count = visible.reduce((sum, unit) => sum + unit.chapters.length, 0);

  useEffect(() => {
    if (previous.current !== current) {
      window.scrollTo(0, 0);
      previous.current = current;
    }
    const container = list.current;
    if (!container) return;
    const active = container.querySelector<HTMLElement>("[aria-current]");
    if (query || !active) container.scrollTop = 0;
    else if (active.offsetTop < container.scrollTop || active.offsetTop + active.offsetHeight > container.scrollTop + container.clientHeight) {
      container.scrollTop = active.offsetTop - container.clientHeight / 3;
    }
  }, [current, query, expanded]);

  return <nav className={styles.contents} aria-label="Textbook chapters" id="contents">
    <div className={styles.bookTitle}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14" />
      </svg>
      SAT Math textbook
      <button type="button" aria-expanded={expanded} aria-controls="chapter-index"
        onClick={() => setExpanded(!expanded)}>{expanded ? "Close" : "Chapters"}</button>
    </div>
    <div id="chapter-index" className={styles.index} data-expanded={expanded}>
      <Link href={foundationsPath} prefetch={false} className={styles.pathLink}>Foundations path &amp; diagnostic →</Link>
      <input type="search" value={query} onChange={event => setQuery(event.target.value)}
        aria-label="Find a chapter" placeholder="Find a chapter" />
      <p role="status" className={styles.searchStatus}>
        {words.length > 0 && (count ? `${count} matching ${count === 1 ? "chapter" : "chapters"}` : "No chapters found. Try a different topic.")}
      </p>
      <div ref={list} className={styles.units}>
        {visible.map(({ code, title, chapters }) => <section key={code} className={styles.unit}>
          <h2>{title}</h2>
          <ul>
            {chapters.map(chapter => <li key={chapter.slug}>
              <Link href={chapterHref(chapter.slug)} prefetch={false}
                aria-current={chapter.slug === current ? "page" : undefined}
                onNavigate={() => { setExpanded(false); setQuery(""); }}>
                <span aria-hidden="true">{String(chapter.number).padStart(2, "0")}</span>{chapter.title}
              </Link>
            </li>)}
          </ul>
        </section>)}
      </div>
    </div>
  </nav>;
}
