import "server-only";
import { createClient } from "@/lib/supabase/server";
import { textbookChapters } from "@/data/sat-textbook";
import { chapterHref } from "@/lib/textbook-path";
import videos from "@/data/jaguar_math_skill_youtube_map.json";
import type { History } from "./plan";
import type { Lessons } from "./types";

export async function history() {
  const db = await createClient();
  const { data, error } = await db.rpc("sat_study_history");
  if (error) return null;
  return data as History;
}

export { overview, type Overview } from "./plan";

export function lessons(skills: string[]) {
  const result: Lessons = {};
  for (const chapter of textbookChapters) {
    if (!chapter.skill || (skills.length && !skills.includes(chapter.skill)) || result[chapter.skill]) continue;
    result[chapter.skill] = {
      title: chapter.title,
      href: chapterHref(chapter.slug),
      intro: chapter.intro,
      pitfall: chapter.pitfall,
      example: chapter.example,
      videos: chapter.videoSkills.map((key) => ({
        title: videos[key].youtube_video_title,
        url: videos[key].youtube_link,
      })),
    };
  }
  return result;
}
