"use client";

import { useEffect, useRef } from "react";
import { stations, useCafeAudio } from "@/app/components/cafe-audio";
import s from "./music.module.css";

const icons = {
  valle: "M3 4h14v2H3zM2 6h16v10H2zM4 8v5h2V8zm4 0v5h4V8zm6 0v5h2V8zM5 3l8-2v2H5z",
  lofi: "M5 2h10v2H5zM3 4h2v3H3zm12 0h2v3h-2zM1 7h2v8H1zm16 0h2v8h-2zM4 10h3v7H4zm9 0h3v7h-3z",
  rain: "M7 2h6v2h2v2h2v2h2v4H1V8h2V6h4zM4 14h2v3H4zm5 1h2v4H9zm5-1h2v3h-2z",
  cafe: "M2 7h13v1h4v6h-4v2h-2v2H5v-2H3v-3H2zm13 3v2h2v-2zM5 2h2v3H5zm5-1h2v4h-2z",
  waves: "M1 6h3V4h4v2h4V4h4v2h3v3h-4V7h-2v2H7V7H5v2H1zm0 7h3v-2h4v2h4v-2h4v2h3v3h-4v-2h-2v2H7v-2H5v2H1z",
};

export function Music() {
  const { station, playing, failed, volume, adjust, toggle } = useCafeAudio();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const panel = menu.current!;
    function outside(event: Event) {
      if (event.target instanceof Node && !panel.contains(event.target)) panel.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && panel.open) {
        panel.open = false;
        panel.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <div className={s.player}>
      <button type="button" aria-label="Café music" aria-pressed={playing}
        title={(playing ? "Pause " : "Play ") + station.name} onClick={() => toggle()}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
          <path d={playing ? "M3 2h4v14H3zM11 2h4v14h-4z" : "M4 2v14l12-7z"} />
        </svg>
      </button>
      <details ref={menu}>
        <summary aria-label="Choose soundtrack" title="Choose soundtrack">
          <span>{failed ? "Retry" : playing ? station.name : "Music"}</span>
          <svg aria-hidden="true" width="12" height="8" viewBox="0 0 12 8">
            <path d="m1 1 5 5 5-5" stroke="currentColor" fill="none" strokeWidth="2" />
          </svg>
        </summary>
        <section className={s.panel} aria-label="Café soundtrack">
          <div className={s.title}>
            Café radio
            <span className={s.meter} data-playing={playing} aria-hidden="true"><i /><i /><i /><i /><i /></span>
          </div>
          {stations.map(item => {
            const active = station === item;
            const pause = active && playing;
            return (
              <button type="button" key={item.id} aria-pressed={pause} data-selected={active}
                aria-label={(pause ? "Pause " : "Play ") + item.name} onClick={() => toggle(item)}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 20 20" fill="currentColor" fillRule="evenodd">
                  <path d={icons[item.id]} />
                </svg>
                <div>{item.name}<small>{item.description}</small></div>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 18 18" fill="currentColor">
                  <path d={pause ? "M3 2h4v14H3zM11 2h4v14h-4z" : "M4 2v14l12-7z"} />
                </svg>
              </button>
            );
          })}
          <label>Volume
            <input type="range" min="0" max="100" value={volume} aria-label="Music volume"
              onChange={event => adjust(event.target.valueAsNumber)} />
            <output>{volume}%</output>
          </label>
          {failed && <p role="alert">Can’t load this track. Tap to retry.</p>}
        </section>
      </details>
    </div>
  );
}
