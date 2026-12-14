"use client";

import { useRef, useState } from "react";
import taxonomy from "@/data/sat_taxonomy.json";
import type { PracticeTopic } from "../sat-math/practice/practice-data";
import s from "./topic-picker.module.css";

const areas = taxonomy.domains;
const shortNames: Record<string, string> = {
  ALGEBRA: "Algebra",
  ADVANCED_MATH: "Advanced math",
  PROBLEM_SOLVING_DATA_ANALYSIS: "Data analysis",
  GEOMETRY_TRIGONOMETRY: "Geometry & trig",
};

type Props = {
  topics: PracticeTopic[];
  selected: string[];
  onSelect: (skills: string[]) => void;
  multiple?: boolean;
  titles?: Record<string, string>;
  // Only the continuous bank accepts a whole domain as a selection.
  domain?: string;
  onMix?: (domain: string) => void;
};

function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function TopicPicker({ topics, selected, onSelect, multiple, titles, domain, onMix }: Props) {
  const [open, setOpen] = useState(multiple || !selected.length);
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("");
  const [onlySelected, setOnlySelected] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const filters = areas.filter(({ code }) => topics.some(t => t.domain === code));
  const terms = normalize(query).split(" ").filter(Boolean);
  const matches = topics.filter(t => {
    if (onlySelected && !selected.includes(t.skill)) return false;
    if (area && area !== t.domain) return false;
    const group = areas.find(a => a.code === t.domain)?.name ?? "";
    const text = normalize([t.skill, titles?.[t.skill], group, shortNames[t.domain]].join(" "));
    return terms.every(term => text.includes(term));
  });
  const mixed = areas.find(a => a.code === domain)?.name ?? "All topics";
  const canClose = !!domain || selected.length > 0;

  function reset() {
    setQuery("");
    setArea("");
    setOnlySelected(false);
    results.current?.scrollTo(0, 0);
  }

  function finish() {
    setOpen(false);
    reset();
    requestAnimationFrame(() => {
      root.current?.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
      root.current?.scrollIntoView({ block: "nearest" });
    });
  }

  function toggle(skill: string) {
    if (!multiple) {
      onSelect([skill]);
      finish();
      return;
    }
    const next = selected.includes(skill) ? selected.filter(item => item !== skill) : [...selected, skill];
    onSelect(next);
    if (!next.length) setOnlySelected(false);
  }

  return (
    <div className={s.picker} id="topics" ref={root}>
      <div className={s.top}>
        <strong>{multiple ? "Choose topics" : open ? "Choose a topic" : selected[0] ?? mixed}</strong>
        {multiple ? selected.length > 0 && (
          <button type="button" className={s.change} onClick={() => { onSelect([]); reset(); }}>Clear all</button>
        ) : !open ? (
          <button type="button" className={s.change} onClick={() => {
            setOpen(true);
            requestAnimationFrame(() => {
              search.current?.focus({ preventScroll: true });
              root.current?.scrollIntoView({ block: "start" });
            });
          }}>Change topic</button>
        ) : canClose && <button type="button" className={s.change} onClick={finish}>Done</button>}
      </div>
      {multiple && <p>Check one or more topics, or leave all unchecked for a mix of everything.</p>}
      {open && <>
        <div className={s.search}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="10" cy="10" r="7" /><path d="M15 15l6 6" />
          </svg>
          <input ref={search} type="search" aria-label="Find a topic" placeholder="Search topics or skills"
            value={query} onChange={e => { setQuery(e.target.value); results.current?.scrollTo(0, 0); }}
            onKeyDown={e => {
              if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                e.preventDefault();
                if (matches.length === 1) toggle(matches[0].skill);
                else results.current?.querySelector<HTMLElement>("input, button")?.focus();
              }
            }} />
        </div>
        {!multiple && <div className={s.filters} role="group" aria-label="Filter by SAT area">
          {[{ code: "", name: "All" }, ...filters].map(({ code, name }) => (
            <button key={code} type="button" aria-pressed={!onlySelected && area === code}
              onClick={() => { setArea(code); setOnlySelected(false); results.current?.scrollTo(0, 0); }}>
              {shortNames[code] ?? name}
            </button>
          ))}
        </div>}
        <div className={s.count}>
          <span role="status">{matches.length} {matches.length === 1 ? "topic" : "topics"}</span>
          {multiple && selected.length > 0 && <button type="button" aria-pressed={onlySelected}
            onClick={() => { reset(); setOnlySelected(!onlySelected); }}>
            {onlySelected ? "Show all topics" : `Selected (${selected.length})`}
          </button>}
          {onMix && <button type="button" onClick={() => { onMix(area); finish(); }}>
            {area ? "Mix this area" : "Mix all topics"}
          </button>}
        </div>
        <div ref={results} className={multiple ? s.groups : s.results} role="group" aria-label="Matching topics">
          {multiple ? filters.map(({ code, name }) => {
            const group = matches.filter(t => t.domain === code);
            if (!group.length) return null;
            return (
              <fieldset key={code}>
                <legend>{name}</legend>
                <div className={s.checklist}>
                  {group.map(t => (
                    <label key={t.skill}>
                      <input type="checkbox" checked={selected.includes(t.skill)} onChange={() => toggle(t.skill)} />
                      {t.skill}
                    </label>
                  ))}
                </div>
              </fieldset>
            );
          }) : matches.map(t => {
            const picked = selected.includes(t.skill);
            return (
              <button type="button" key={t.domain + t.skill} aria-pressed={picked}
                onClick={() => toggle(t.skill)}>
                <span>
                  <strong>{t.skill}</strong>
                  <small>{t.is_collection ? "Collection" : shortNames[t.domain] ?? t.domain} · {t.available} {t.available === 1 ? "question" : "questions"}</small>
                </span>
                <b aria-hidden="true">{picked ? "✓" : "›"}</b>
              </button>
            );
          })}
          {!matches.length && <div className={s.empty}>No matching topics.
            <button type="button" onClick={() => { reset(); search.current?.focus(); }}>Reset search</button>
          </div>}
        </div>
      </>}
    </div>
  );
}
