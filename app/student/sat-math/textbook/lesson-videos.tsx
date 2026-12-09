"use client";

import { useState } from "react";
import { youtubeEmbedUrl } from "@/lib/youtube-embed";
import styles from "./textbook.module.css";

type LessonVideo = { title: string; url: string };

export default function LessonVideos({ videos }: { videos: LessonVideo[] }) {
  const [playing, setPlaying] = useState<LessonVideo | null>(null);
  const [first, ...more] = videos;
  if (!first) return null;

  function videoButton(video: LessonVideo) {
    return <button key={video.url} type="button" className={styles.videoButton}
      aria-pressed={playing?.url === video.url} onClick={() => setPlaying(video)}>
      <span aria-hidden="true">▶</span>{video.title}
    </button>;
  }

  return <section id="lesson-videos" aria-labelledby="video-heading" className={styles.videos}>
    <h2 id="video-heading">{more.length ? "Lesson videos" : "Lesson video"}</h2>
    {videoButton(first)}
    {more.length > 0 && <details>
      <summary>More videos ({more.length})</summary>
      {more.map(videoButton)}
    </details>}
    {playing && <div className={styles.player}>
      <iframe title={playing.title} src={youtubeEmbedUrl(playing.url, true)}
        allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin" />
      <a href={playing.url} target="_blank" rel="noreferrer">Watch on YouTube <span aria-hidden="true">↗</span></a>
    </div>}
  </section>;
}
