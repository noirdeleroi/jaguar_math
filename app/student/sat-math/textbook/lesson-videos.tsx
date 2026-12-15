"use client";

import { useState } from "react";
import { youtubeEmbedUrl } from "@/lib/youtube-embed";
import styles from "./textbook.module.css";

type LessonVideo = { title: string; url: string };

export default function LessonVideos({ videos }: { videos: LessonVideo[] }) {
  const [selected, setSelected] = useState(0);
  const [fromBeginning, setFromBeginning] = useState(false);
  const playing = videos[selected];
  if (!playing) return null;
  const embed = new URL(youtubeEmbedUrl(playing.url));
  const timed = embed.searchParams.has("start");
  if (fromBeginning) embed.searchParams.delete("start");

  return <section id="lesson-videos" aria-labelledby="video-heading" className={styles.videos}>
    <div className={styles.videoHeading}>
      <h2 id="video-heading">{videos.length > 1 ? "Lesson videos" : "Lesson video"}</h2>
      <a href={playing.url} target="_blank" rel="noreferrer">YouTube <span aria-hidden="true">↗</span></a>
    </div>
    <iframe title={playing.title} src={embed.href} loading="lazy"
      allow="encrypted-media; picture-in-picture" allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin" />
    {timed && <button type="button" className={styles.videoButton}
      onClick={() => setFromBeginning(!fromBeginning)}>
      {fromBeginning ? "Return to lesson timestamp" : "Clip not loading? Load full video"}
    </button>}
    {videos.length > 1 && videos.map((video, index) => (
      <button key={video.url} type="button" className={styles.videoButton}
        aria-pressed={selected === index} onClick={() => {
          setSelected(index);
          setFromBeginning(false);
        }}>
        <span aria-hidden="true">▶</span>{video.title}
      </button>
    ))}
  </section>;
}
