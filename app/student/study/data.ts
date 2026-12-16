import "server-only";
import { createClient } from "@/lib/supabase/server";
import { textbookChapters } from "@/data/sat-textbook";
import { chapterHref } from "@/lib/textbook-path";
import { chapterVideos } from "@/lib/chapter-videos";
import type { History, Item } from "./plan";
import type { Lessons } from "./types";

export async function history() {
  const db = await createClient();
  const { data, error } = await db.rpc("sat_study_history");
  if (error) return null;
  return data as History;
}

export async function catalog(): Promise<Item[] | null> {
  const db = await createClient();
  const { data, error } = await db.rpc("sat_study_catalog");
  if (error || !data) return null;
  type Row = [string, string, string, string, number, string, string[], boolean];
  return data.map(([id, code, domain, skill, difficulty, type, collections, graph]: Row) => ({
    id, code, domain, skill, difficulty, type, collections, graph,
  }));
}

export { overview, type Overview } from "./plan";

export function lessons(skills: string[], focus?: string) {
  const result: Lessons = {};
  for (const chapter of textbookChapters) {
    if (focus && chapter.slug !== focus) continue;
    const topics = focus ? ["chapter"] : [chapter.skill, chapter.practiceTopic].filter(
      (topic): topic is string => !!topic && (!skills.length || skills.includes(topic)) && !result[topic],
    );
    if (!topics.length) continue;
    const lesson = {
      title: chapter.title,
      href: chapterHref(chapter.slug),
      intro: chapter.intro,
      pitfall: chapter.pitfall,
      example: chapter.example,
      videos: chapterVideos(chapter),
    };
    for (const topic of new Set(topics)) result[topic] = lesson;
  }
  return result;
}
