"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import s from "./cafe-audio.module.css";

export const stations = [
  { id: "valle", name: "Valle", description: "Acoustic guitar" },
  { id: "lofi", name: "Lo-fi radio", description: "Mellow keys & beats" },
  { id: "rain", name: "Rain", description: "Raindrops on the window" },
  { id: "cafe", name: "Café sounds", description: "Chatter & clinking cups" },
  { id: "waves", name: "Ocean waves", description: "Rolling surf" },
] as const;

type Station = typeof stations[number];
type Player = {
  station: Station;
  playing: boolean;
  failed: boolean;
  volume: number;
  adjust: (volume: number) => void;
  toggle: (choice?: Station) => void;
};

const Context = createContext<Player | null>(null);
const storageKey = "jaguar-cafe-audio";

export function useCafeAudio() {
  const player = useContext(Context);
  if (!player) throw new Error("Missing café audio provider");
  return player;
}

function source(station: Station) {
  return "/cafe/" + station.id + ".mp3";
}

export function CafeAudioProvider({ children }: { children: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [station, setStation] = useState<Station>(stations[0]);
  const [volume, setVolume] = useState(50);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState(false);
  const path = usePathname();
  const signedOut = path === "/login";

  function adjust(level: number) {
    setVolume(level);
    if (audio.current) audio.current.volume = level / 100;
  }

  function play(el: HTMLAudioElement) {
    setFailed(false);
    el.muted = false;
    el.play().catch(error => {
      // A pause or a second choice can interrupt an in-flight play().
      if (error.name !== "AbortError" && el.paused) {
        el.muted = true;
        setPlaying(false);
        setFailed(error.name !== "NotAllowedError");
      }
    });
  }

  function toggle(choice = station) {
    const el = audio.current;
    if (!el) return;
    if (choice === station && !el.paused && !el.error) {
      el.pause();
      el.muted = true;
      return;
    }
    if (el.getAttribute("src") !== source(choice) || el.error) {
      setSelected(true);
      setStation(choice);
      el.src = source(choice);
    }
    el.volume = volume / 100;
    play(el);
  }

  useEffect(() => {
    const el = audio.current!;
    if (signedOut) {
      el.pause();
      el.removeAttribute("src");
      el.load();
      queueMicrotask(() => {
        setSelected(false);
        setPlaying(false);
        setFailed(false);
        setStation(stations[0]);
        setVolume(50);
      });
      try { sessionStorage.removeItem(storageKey); } catch { /* Storage is optional. */ }
      return;
    }
    // Client navigation keeps this element alive. Restore only on a new document.
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey) || "null");
      const choice = stations.find(item => item.id === saved?.id);
      if (choice) {
        el.src = source(choice);
        el.currentTime = saved.time;
        el.volume = saved.volume;
        queueMicrotask(() => {
          setSelected(true);
          setStation(choice);
          setVolume(Math.round(el.volume * 100));
          if (saved.playing) play(el);
        });
      }
    } catch { /* Continue with the default station if storage is unavailable. */ }
    function remember() {
      const choice = stations.find(item => source(item) === el.getAttribute("src"));
      if (!choice) return;
      try {
        sessionStorage.setItem(storageKey, JSON.stringify({
          id: choice.id, time: el.currentTime, volume: el.volume, playing: !el.paused,
        }));
      } catch { /* Playback still works without storage. */ }
    }
    window.addEventListener("pagehide", remember);
    return () => window.removeEventListener("pagehide", remember);
  }, [signedOut]);

  return (
    <Context.Provider value={{ station, playing, volume, failed, toggle, adjust }}>
      <audio ref={audio} loop muted={!playing} preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={e => { if (e.currentTarget.paused) setPlaying(false); }}
        onError={e => { if (e.currentTarget.error) { setFailed(true); setPlaying(false); } }} />
      {children}
      {!signedOut && selected && <MusicToggle floating />}
    </Context.Provider>
  );
}

export function MusicToggle({ floating = false }: { floating?: boolean }) {
  const { station, playing, failed, toggle } = useCafeAudio();
  const label = (failed ? "Retry" : playing ? "Pause" : "Play") + " " + station.name;
  return (
    <button type="button" className={floating ? s.floating : s.toggle} title={label}
      aria-label={label} aria-pressed={playing} onClick={() => toggle()}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M5 5h5V3h8v10h-1v2h-5v-1h-1v-3h1v-1h4V7h-5v1H7v9H6v1H2v-1H1v-3h1v-1h3Z" />
        <path d={playing ? "M15 17h3v7h-3zM20 17h3v7h-3z" : "M16 16v8l7-4z"} />
      </svg>
    </button>
  );
}
