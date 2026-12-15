"use client";

import { useState } from "react";
import type { Avatar } from "../../avatar/catalog";
import type { StudentRoom } from "../class-engine";
import { ReviewList } from "../battle";
import { Arena, Countdown, Round } from "../live";
import { useClassBattle } from "../use-class-battle";
import { samples } from "../samples";
import { topicNames } from "../topics";
import s from "../battle.module.css";

type SchoolClass = {id:string; name:string};

export function ClassPlayer({classes,avatar}:{classes:SchoolClass[];avatar:Avatar}) {
  const [index,select] = useState(0);
  const group = classes[index];
  return <>
    {classes.length > 1 && <label className={s.tools}>Your class
      <select value={index} onChange={e=>select(Number(e.target.value))}>
        {classes.map((c,i)=><option key={c.id} value={i}>{c.name}</option>)}
      </select>
    </label>}
    <Player key={group.id} group={group} avatar={avatar}/>
  </>;
}

function Player({group,avatar}:{group:SchoolClass;avatar:Avatar}) {
  const {room:r,send,error,busy,received,loading} = useClassBattle<StudentRoom>(group.id);
  const last = r?.review.at(-1);
  const playing = r?.joined && r.stage !== "lobby";
  const timer = (until:number) => <Countdown key={until} until={until} now={r!.now} received={received}/>;
  return <section className={s.game}>
    <Arena avatar={avatar} duel={playing ? r : undefined}/>
    <div className={s.body}>
      <div className={s.topic}><div className={s.tag}>{group.name}{r && " · "+topicNames[r.topic]}</div>
        {playing && <b>{r.myScore} – {r.theirScore}</b>}</div>
      {error && <p role="alert">{error}</p>}
      {loading ? <p>Checking for a class battle…</p> :
        !r ? <><h2>Waiting for your teacher</h2><p>Stay here. The lobby will appear when it opens.</p></> :
        r.stage === "lobby" ? <>
          <h2>{r.joined ? "You’re in!" : "Ready to play?"}</h2>
          <p>{r.count} rounds · {r.seconds ? r.seconds+"s per round" : "Teacher paced"} · {r.total} joined</p>
          {r.joined ? <>
            <p>Your level · {r.level} · {samples[r.level-1].name}</p>
            <p>Your teacher will start the battle. Solve each question and lock in your answer. Speed gives no bonus.</p>
            <button className={s.back} disabled={busy} onClick={()=>send({action:"leave"})}>Leave lobby</button>
          </> : <button className={s.action} disabled={busy} onClick={()=>send({action:"join"})}>Join class battle</button>}
        </> : !r.joined ? <p>Joining has closed. Wait here for your teacher’s next battle.</p> :
        <>
          <div className={s.topic}>
            <b>Round {r.index+1}/{r.count} · Level {r.level}</b>
            {r.stage === "question" && r.deadline && r.now >= r.starts && timer(r.deadline)}
          </div>
          {r.stage === "question" ? r.question ?
            <Round key={r.token+r.index} duel={r} busy={busy} send={send}/> :
            r.locked ? <h3 role="status">Answer locked. Waiting for the class…</h3> :
              <h3 role="status">Get ready · {timer(r.starts)}</h3> : last && <>
            <div className={s.feedback} data-correct={last.correct} role="status">
              <strong>{last.correct ? last.cpu ? "Both correct · Shields up!" : "Correct · Rival loses 20 HP" :
                last.cpu ? "You lose 20 HP" : "Both missed · No damage"}</strong>
              <p>{last.prompt}</p>
              <p>{last.input ? "You chose "+last.input+"." : "No answer locked."} <b>Answer · {last.answer}.</b></p>
              <p>{last.explanation}</p>
            </div>
            {r.stage === "finished" ? <>
              <h2 className={s.result}>{r.myScore === r.theirScore ? "Draw" : r.myScore > r.theirScore ? "Victory!" : r.peer?.name+" wins"} · {r.myScore}/{r.count} correct</h2>
              <details className={s.log}><summary>Review your answers</summary><ReviewList match={r.token} group={group.id} rounds={r.review} timeoutLabel="No answer locked"/></details>
            </> : <p>Waiting for your teacher to start the next round.</p>}
          </>}
        </>}
    </div>
  </section>;
}
