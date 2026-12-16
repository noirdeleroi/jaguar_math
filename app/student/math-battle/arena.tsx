"use client";

import { useEffect, useEffectEvent, useState, type ReactNode } from "react";
import { useBattleAudio, type Impact, type Result } from "./battle-audio";
import type { PublicMatch } from "./engine";
import s from "./battle.module.css";

type Clock = { until: number; now: number; received?: number; duration?: number; expire?: () => void };

export function Countdown({ until, now, received, duration, expire, tick }: Clock & { tick?: (n:number)=>void }) {
  const [ms,setMs] = useState(Math.max(0,until-now));
  const left = Math.ceil(ms/1000);
  const onExpire = useEffectEvent(()=>expire?.());
  const onTick = useEffectEvent((n:number)=>tick?.(n));
  useEffect(()=>{
    const end = (received ?? performance.now()) + until - now;
    let retry = 0;
    function update() {
      const time = performance.now();
      const remaining = Math.max(0,end-time);
      setMs(remaining);
      // A busy submit, early wakeup or lost response must never strand a round at zero.
      if (!remaining && time >= retry) {
        retry = time + 1500;
        onExpire();
      }
    }
    const timer = setInterval(update,100);
    const alarm = setTimeout(update,Math.max(0,end-performance.now()));
    document.addEventListener("visibilitychange",update);
    return ()=>{
      clearInterval(timer);
      clearTimeout(alarm);
      document.removeEventListener("visibilitychange",update);
    };
  },[until,now,received]);
  useEffect(()=>{
    if (left <= 5) onTick(left);
  },[left]);
  if (!duration) return <span role="timer" className={s.clock}>{left}s</span>;
  return <div className={s.fuse} data-urgent={left <= 5}>
    <div><i style={{transform:"scaleX("+Math.min(1,ms/(duration*1000))+")"}} /></div>
    <strong role="timer">{left ? left+"s" : "TIME!"}</strong>
  </div>;
}

type Fighter = { name:string; label?:string; hp:number; portrait:ReactNode };
type Props = {
  fighters:[Fighter,Fighter]; rival?:number; active:boolean; clock?:Clock;
  last?:Pick<PublicMatch["review"][number],"correct"|"cpu">;
  finalScore?:number; streak?:boolean;
};

export function BattleArena({fighters,rival=1,active,clock,last,finalScore,streak}:Props) {
  const impact:Impact|undefined = !last ? undefined : last.correct ? last.cpu ? "block" : "hit" : last.cpu ? "hurt" : "miss";
  const result:Result|undefined = finalScore === undefined ? undefined :
    finalScore === 0 ? "draw" : finalScore > 0 ? "victory" : "defeat";
  const audio = useBattleAudio(active,impact,result);
  const target = impact === "hit" ? 1 : impact === "hurt" ? 0 : -1;
  const winner = result === "victory" ? 0 : result === "defeat" ? 1 : -1;
  return <>
    <div className={s.arena} data-rival={rival} data-effect={impact ?? "idle"} data-result={result}>
      {fighters.map(({name,label,hp,portrait},i)=>(
        <div key={i} className={s.player} data-side={i} data-role={target < 0 ? undefined : i === target ? "target" : "attack"}
          data-finish={winner < 0 ? undefined : i === winner ? "winner" : "loser"}>
          <div className={s.score}><b className={s.peerName}>{name}</b><span>{hp} HP</span>
            <div><i style={{width:hp+"%"}} /></div>
          </div>
          <div className={s.sprite} role="img" aria-label={label ?? name} data-streak={i === 0 && streak}>
            <div className={s.actor}>{portrait}</div>
            {i === target && <div aria-hidden="true" className={s.burst}><b>−20</b></div>}
            {impact === "block" && <div className={s.shield} aria-hidden="true"/>}
            {winner >= 0 && <div aria-hidden="true" className={s.stars}>{i === winner ? "✦ ★ ✦" : "✧ ✧ ✧"}</div>}
          </div>
        </div>
      ))}
      <span className={s.vs} aria-hidden="true">{result ? result === "draw" ? "TIE" : "K.O." : "VS"}</span>
      {target >= 0 && <div className={s.bolt} aria-hidden="true"><i /></div>}
      {result && <div className={s.confetti} aria-hidden="true">{Array.from({length:24},(_,i)=>
        <i key={i} style={{left:(i*4+3)+"%",animationDelay:(.55+(i*7%13)*.07)+"s"}}/>)}</div>}
    </div>
    <div className={s.mixer}>
      <button type="button" aria-pressed={audio.music} onClick={()=>audio.setMusic(!audio.music)}>♫ Music{!audio.music && " off"}</button>
      <button type="button" aria-pressed={audio.sound} onClick={()=>audio.setSound(!audio.sound)}>SFX{!audio.sound && " off"}</button>
      {clock && <Countdown key={clock.until} {...clock} tick={audio.tick}/>}
    </div>
  </>;
}
