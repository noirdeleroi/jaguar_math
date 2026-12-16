import { useEffect, useRef, useState } from "react";

export type Impact = "hit" | "hurt" | "block" | "miss";
export type Result = "victory" | "defeat" | "draw";

// A short look-ahead keeps the beat on the audio clock even during React updates.
function createBand() {
  const ctx = new AudioContext();
  const music = ctx.createGain();
  const fx = ctx.createGain();
  music.connect(ctx.destination);
  fx.connect(ctx.destination);
  function note(bus: GainNode, at: number, hz: number, length: number, volume: number,
                wave: OscillatorType = "triangle", end = hz) {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(hz, at);
    osc.frequency.exponentialRampToValueAtTime(end, at + length);
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(volume, at + .006);
    env.gain.exponentialRampToValueAtTime(.0001, at + length);
    osc.connect(env).connect(bus);
    osc.start(at);
    osc.stop(at + length);
  }

  let beat = 0, next = 0;
  const roots = [110, 87.31, 130.81, 98];
  const hook = [12, 19, 24, 19, 22, 19, 15, 19, 12, 19, 24, 28, 26, 24, 19, 16];
  function schedule() {
    if (ctx.state !== "running" || !music.gain.value) return;
    next = Math.max(next, ctx.currentTime);
    while (next < ctx.currentTime + .15) {
      const bar = Math.floor(beat / 8);
      const root = roots[bar % 4];
      const pos = beat % 8;
      if (pos % 4 === 0 || pos === 5) note(music, next, 155, .16, .12, "sine", 42);
      if (pos % 4 === 2) note(music, next, 320, .09, .035, "sawtooth", 94);
      if (pos % 2) note(music, next, 6800, .04, .009, "square", 3300);
      note(music, next, root * (pos === 3 || pos === 6 ? 2 : 1), .18, .075);
      if (pos !== 4 && (bar % 2 || pos !== 7)) {
        const pitch = hook[beat % hook.length] + (bar >= 4 && pos % 2 ? 12 : 0);
        note(music, next, root * 2 ** (pitch / 12), .15, .021, "square");
      }
      next += 30 / 158;
      beat = (beat + 1) % 64;
    }
  }
  function play(impact?: Impact, result?: Result) {
    const t = ctx.currentTime;
    if (impact === "hit" || impact === "hurt") {
      note(fx,t,210,.22,.08,"sawtooth",1400);
      note(fx,t+.2,280,.32,.32,"sine",38);
      note(fx,t+.2,860,.13,.12,"square",85);
      note(fx,t+.26,impact === "hit" ? 660 : 240,.22,.09,"triangle",impact === "hit" ? 1320 : 60);
    } else if (impact === "block") {
      [659,988,1318].forEach((hz,i)=>note(fx,t+i*.055,hz,.34,.12,"sine"));
    } else if (impact === "miss") note(fx,t,294,.32,.08,"triangle",98);
    if (result) {
      const melody = result === "victory" ? [523,659,784,1047,784,1047,1319] :
        result === "defeat" ? [392,370,330,294,196] : [523,659,523,659];
      melody.forEach((hz,i)=>{
        const at = t + .54 + i*.105;
        note(fx,at,hz,i === melody.length-1 ? .75 : .2,.07,"square");
        note(fx,at,hz/2,.36,.13);
      });
    }
  }
  return { ctx, music, fx, schedule, play,
    tick: (left: number)=>note(fx,ctx.currentTime,left ? 880 : 330,left ? .09 : .32,.09,"sine",left ? 1100 : 82) };
}

export function useBattleAudio(active: boolean, impact?: Impact, result?: Result) {
  const band = useRef<ReturnType<typeof createBand> | null>(null);
  const [music,setMusic] = useState(true);
  const [sound,setSound] = useState(true);
  const [enabled,setEnabled] = useState(false);
  useEffect(()=>{
    function unlock() {
      if (!window.AudioContext) return;
      if (!band.current) {
        band.current = createBand();
        setEnabled(true);
      }
      if (band.current.ctx.state === "suspended") void band.current.ctx.resume().catch(()=>{});
    }
    function visibility() {
      const ctx = band.current?.ctx;
      if (ctx) void (document.hidden ? ctx.suspend() : ctx.resume()).catch(()=>{});
    }
    document.addEventListener("click",unlock,true);
    document.addEventListener("keydown",unlock,true);
    document.addEventListener("visibilitychange",visibility);
    return ()=>{
      document.removeEventListener("click",unlock,true);
      document.removeEventListener("keydown",unlock,true);
      document.removeEventListener("visibilitychange",visibility);
      void band.current?.ctx.close();
      band.current = null;
    };
  },[]);
  useEffect(()=>{
    const b = band.current;
    if (!b) return;
    b.fx.gain.value = Number(sound);
    b.music.gain.value = Number(active && music);
    if (active && music) {
      b.schedule();
      const loop = setInterval(b.schedule,60);
      return ()=>clearInterval(loop);
    }
  },[enabled,active,music,sound]);
  useEffect(()=>{
    if (impact || result) band.current?.play(impact,result);
  },[impact,result]);
  return {music,setMusic,sound,setSound,tick:(n:number)=>band.current?.tick(n)};
}
