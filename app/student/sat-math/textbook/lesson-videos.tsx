"use client";

import { useState } from "react";
import { youtubeEmbedUrl } from "@/lib/youtube-embed";
import styles from "./textbook.module.css";

type LessonVideo = { title: string; url: string };

export default function LessonVideos({ videos }: { videos: LessonVideo[] }) {
  const [selected, setSelected] = useState(0);
  const playing = videos[selected];
  if (!playing) return null;

  return <section id="lesson-videos" aria-labelledby="video-heading" className={styles.videos}>
    <div className={styles.videoHeading}>
      <h2 id="video-heading">{videos.length > 1 ? "Lesson videos" : "Lesson video"}</h2>
      <a href={playing.url} target="_blank" rel="noreferrer">YouTube <span aria-hidden="true">↗</span></a>
    </div>
    <iframe title={playing.title} src={youtubeEmbedUrl(playing.url)} loading="lazy"
      allow="encrypted-media; picture-in-picture" allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin" />
    {videos.length > 1 && videos.map((video, index) => (
      <button key={video.url} type="button" className={styles.videoButton}
        aria-pressed={selected === index} onClick={() => setSelected(index)}>
        <span aria-hidden="true">▶</span>{video.title}
      </button>
    ))}
  </section>;
}
