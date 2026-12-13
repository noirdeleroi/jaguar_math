import "server-only";
import { createClient } from "@/lib/supabase/server";
import { textbookChapters, textbookPath } from "@/data/sat-textbook";
import videos from "@/data/jaguar_math_skill_youtube_map.json";
import { progress, type History } from "./plan";
import type { Lessons } from "./types";

export async function history() {
  const db = await createClient();
  const { data, error } = await db.rpc("sat_study_history");
  if (error) return null;
  return data as History;
}

export function overview(data: History | null) {
  const { skills, reviews, due } = progress(data?.events ?? [], Date.now());
  return {
    skills,
    reviews: reviews.map(([, row]) => row),
    due: due.length,
    recent: data?.recent ?? [],
    unavailable: !data,
  };
}
export type Overview = ReturnType<typeof overview>;

export function lessons(skills: string[]) {
  const result: Lessons = {};
  for (const chapter of textbookChapters) {
    if (!chapter.skill || (skills.length && !skills.includes(chapter.skill)) || result[chapter.skill]) continue;
    result[chapter.skill] = {
      title: chapter.title,
      href: textbookPath + "/" + chapter.slug,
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
