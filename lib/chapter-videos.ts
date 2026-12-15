import type { textbookChapters } from "../data/sat-textbook";
import videos from "../data/jaguar_math_skill_youtube_map.json" with { type: "json" };

export function chapterVideos(chapter: typeof textbookChapters[number]) {
  const list = chapter.videoSkills.map(key => ({
    title: videos[key].youtube_video_title,
    url: videos[key].youtube_link,
  }));
  if (chapter.leadVideo) list.unshift(chapter.leadVideo);
  if (chapter.supplementaryVideos) list.push(...chapter.supplementaryVideos);
  return list.filter((video, i) => list.findIndex(other => other.url === video.url) === i);
}
