"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./textbook.module.css";

type UnitIndex = { code: string; title: string; chapters: { slug: string; title: string; keywords: string }[] };

export default function ChapterContents({ units, basePath }: { units: UnitIndex[]; basePath: string }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const visible = units.map(unit => ({
    ...unit,
    chapters: unit.chapters.filter(chapter => {
      const text = `${unit.title} ${chapter.title} ${chapter.slug} ${chapter.keywords}`.toLowerCase();
      return words.every(word => text.includes(word));
    }),
  })).filter(unit => unit.chapters.length);
  const count = visible.reduce((sum, unit) => sum + unit.chapters.length, 0);

  return <>
    <label className={styles.searchLabel}>Find a chapter
      <input type="search" value={query} onChange={event => setQuery(event.target.value)}
        placeholder="Try quadratics or matrices" />
    </label>
    <p role="status" className={styles.searchStatus}>
      {words.length > 0 && (count ? `${count} matching ${count === 1 ? "chapter" : "chapters"}` : "No chapters found. Try a different topic.")}
    </p>
    {visible.length > 0 && <nav className={styles.unitLinks} aria-label="Jump to a textbook unit">
      {visible.map(unit => <a key={unit.code} href={`#${unit.code.toLowerCase()}`}>{unit.title}</a>)}
    </nav>}
    <div className={styles.units}>
      {visible.map(({ code, title, chapters }) => <section key={code} id={code.toLowerCase()} className={styles.unit}>
        <h3>{title}</h3>
        <ul>
          {chapters.map(chapter => <li key={chapter.slug}>
            <Link href={`${basePath}/${chapter.slug}`} prefetch={false}>{chapter.title}<span aria-hidden="true">→</span></Link>
          </li>)}
        </ul>
      </section>)}
    </div>
  </>;
}
