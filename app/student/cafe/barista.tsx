import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Crystal } from "../practice-progress";
import s from "./barista.module.css";

const voices = [
  { id: "omg", name: "OMG", quote: "Oh my God!" },
  { id: "chopchop", name: "ChopChop", quote: "Chop chop!" },
] as const;
type Voice = typeof voices[number];
const price = 5;

function Speaker() {
  return <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">
    <path d="M1 7h4V5h2V3h3v14H7v-2H5v-2H1zm11-1h2v2h1v4h-1v2h-2v-2h1V8h-1zm3-3h2v2h1v2h1v6h-1v2h-1v2h-2v-2h1v-2h1V7h-1V5h-1z" />
  </svg>;
}

export function Barista({ room, balance, teacher, onBalance }: {
  room: string; balance: number; teacher: boolean; onBalance: (balance?: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<AudioContext | null>(null);
  const [busy, setBusy] = useState<Voice | null>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const [retries, setRetries] = useState<Partial<Record<Voice["id"], string>>>({});
  const short = !teacher && balance < price;

  useEffect(() => () => {
    void player.current?.close();
    player.current = null;
  }, []);

  async function play(voice: Voice) {
    if (busy) return;
    const id = retries[voice.id] ?? crypto.randomUUID();
    setBusy(voice);
    setError("");
    let requested = false;
    try {
      // Unlock audio during the click, before committing a purchase.
      const context = player.current ??= new AudioContext();
      if (context.state !== "running") await context.resume();
      if (context.state !== "running") throw new Error("Audio unavailable");
      requested = true;
      const result = await createClient().rpc("play_cafe_voice", {
        p_class_id: room, p_voice: voice.id, p_request: id,
      }).abortSignal(AbortSignal.timeout(12000));
      if (context !== player.current) return;
      if (result.error?.message === "low_aura") {
        setRetries(current => ({ ...current, [voice.id]: undefined }));
        setError("You need 5 Aura to play a voice.");
        onBalance();
        return;
      }
      if (result.error?.code === "42501" || result.error?.message === "voice_offline") {
        setError("This voice is unavailable. No Aura spent.");
        return;
      }
      if (result.error || !result.data) throw new Error("Unconfirmed play");
      const { mp3, balance: remaining } = result.data;
      if (!teacher) onBalance(remaining);
      const bytes = Uint8Array.from(atob(mp3), c => c.charCodeAt(0));
      const source = context.createBufferSource();
      source.buffer = await context.decodeAudioData(bytes.buffer);
      source.connect(context.destination);
      if (context !== player.current || context.state !== "running") throw new Error("Audio interrupted");
      await new Promise<void>(resolve => {
        source.onended = () => resolve();
        source.start();
        setPlaying(true);
      });
      setRetries(current => ({ ...current, [voice.id]: undefined }));
    } catch {
      if (requested) setRetries(current => ({ ...current, [voice.id]: id }));
      setError(requested ? "Try " + voice.name + " again at no extra cost." : "Enable audio and try again. No Aura spent.");
    } finally {
      setPlaying(false);
      setBusy(null);
    }
  }

  return <>
    <div className={s.spot}>
      <button type="button" className={s.bear} aria-label="Bear Barista · Teacher voices" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        <span><Speaker />Voices</span>
      </button>
    </div>
    <dialog ref={dialog} className={s.menu} aria-labelledby="voices-title"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div>
        <header>
          <button type="button" className={s.close} aria-label="Close voices" onClick={() => dialog.current?.close()}>×</button>
          <div className={s.portrait} aria-hidden="true" />
          <div>
            <h2 id="voices-title">Bear Barista</h2>
            <strong>{teacher ? "Free teacher preview" : <><Crystal /> {balance} Aura available</>}</strong>
          </div>
        </header>
        <section>
          <h3>Teacher voices</h3>
          <p aria-live="polite">{playing && busy ? busy.quote : teacher ? "Only you hear the clip." : "Only you hear it. 5 Aura per play."}</p>
          {voices.map(voice => {
            const again = !!retries[voice.id];
            const active = voice === busy;
            return <button key={voice.id} className={s.voice} type="button" onClick={() => play(voice)}
              disabled={!!busy || (short && !again)} data-playing={active && playing}
              aria-label={(again ? "Retry " : "Play ") + voice.name + (teacher || again ? "" : " · 5 Aura")}>
              <span><Speaker /></span>
              {voice.name}
              <strong>{active ? playing ? "Playing…" : "Loading…" : again ? "Retry" : teacher ? "Preview" : <><Crystal /> {price} Aura</>}</strong>
            </button>;
          })}
          <div role="status">
            {error || (short && !busy
              ? <Link href="/student/practice">Earn {price - balance} more Aura in Practice →</Link>
              : null)}
          </div>
        </section>
      </div>
    </dialog>
  </>;
}
