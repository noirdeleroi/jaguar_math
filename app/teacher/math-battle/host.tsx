"use client";

import { useState } from "react";
import Link from "next/link";
import { useClassBattle } from "@/app/student/math-battle/use-class-battle";
import type { TeacherRoom, Action } from "@/app/student/math-battle/class-engine";
import { samples } from "@/app/student/math-battle/samples";
import { seconds } from "@/app/student/math-battle/rules";
import { topicNames, type Topic } from "@/app/student/math-battle/topics";
import { TopicPicker } from "@/app/student/math-battle/topic-picker";
import { Countdown } from "@/app/student/math-battle/live";
import s from "./host.module.css";

type Group = {id:string; name:string};
type Prompts = Record<Topic,string[]>;
type Controls = {send:(cmd:Action)=>void;busy:boolean};
const levels = samples.map((sample,i)=><option key={i} value={i+1}>{i+1} · {sample.name}</option>);

export function Host({classes,projector,prompts}:{classes:Group[];projector:boolean;prompts:Prompts}) {
  const [i,select] = useState(0);
  const group = classes[i];
  return <div className={projector ? s.projector : s.host}>
    {!projector && <div className={s.toolbar}>
      <Link prefetch={false} href="/teacher">← Dashboard</Link>
      <label>Class <select value={i} onChange={e=>select(Number(e.target.value))}>
        {classes.map((c,i)=><option value={i} key={c.id}>{c.name}</option>)}
      </select></label>
      <a href={"/teacher/math-battle?project="+group.id} target="_blank" rel="noopener">Projector view ↗</a>
    </div>}
    <Session key={group.id} group={group} projector={projector} prompts={prompts}/>
  </div>;
}

function Setup({busy,send,again,prompts}:{again:boolean;prompts:Prompts}&Controls) {
  const [topic,setTopic] = useState<Topic>("linear");
  const [level,setLevel] = useState(3);
  const [count,setCount] = useState(5);
  const [timed,setTimed] = useState(true);
  return <section className={s.card}>
    <h2>{again ? "Host another battle" : "Set up a class battle"}</h2>
    <p>Students open Math Battle → Class battle. Assign levels and pairs privately once they join.</p>
    <TopicPicker topic={topic} onChange={setTopic} disabled={busy}/>
    <div className={s.fields}>
      <label>Starting level<select value={level} onChange={e=>setLevel(Number(e.target.value))}>{levels}</select></label>
      <label>Length<select value={count} onChange={e=>setCount(Number(e.target.value))}>
        <option value={3}>3 rounds · Warm-up</option><option value={5}>5 rounds · Full battle</option>
      </select></label>
      <label>Timing<select value={Number(timed)} onChange={e=>setTimed(e.target.value==="1")}>
        <option value="1">{seconds[level-1]}s per question</option><option value="0">Teacher paced</option>
      </select></label>
    </div>
    <aside><b>Example</b> · {prompts[topic][level-1]}</aside>
    {topic==="mixed" && <p>{count===3 ? "Three different SAT Math domains." : "Five topics across all four SAT Math domains."}</p>}
    <p>{timed ? "The longest timer among the assigned levels applies to everyone." : "Reveal answers when the class is ready."} You start each next round.</p>
    {again && <p>Opening a new lobby replaces the current review for everyone.</p>}
    <button className={s.primary} disabled={busy} onClick={()=>send({action:"open",topic,level,count,timed})}>Open lobby</button>
  </section>;
}

function Roster({room:r,send,busy}:{room:TeacherRoom}&Controls) {
  return <section className={s.card}>
    <div className={s.toolbar}><h2>Pairs · {r.total} joined</h2>
      <button disabled={busy || r.total < 2} onClick={()=>send({action:"shuffle"})}>Shuffle pairs</button>
    </div>
    <p>Students pair within their level. Luna plays any unpaired student. Check the pairs after everyone has joined.</p>
    {r.roster.map((p,i)=><div key={p.id} className={s.seat} data-first={r.roster[i-1]?.id !== p.peer || !p.peer}>
      <strong>{p.name}</strong>
      <select aria-label={"Level for "+p.name} value={p.level} disabled={busy}
        onChange={e=>send({action:"level",student:p.id,level:Number(e.target.value)})}>{levels}</select>
      <select aria-label={"Partner for "+p.name} value={p.peer ?? ""} disabled={busy}
        onChange={e=>send({action:"pair",student:p.id,partner:e.target.value})}>
        {!p.peer && <option value="">Luna · CPU</option>}
        {r.roster.filter(row=>row.level===p.level && row.id!==p.id).map(row=>
          <option value={row.id} key={row.id}>vs {row.name}</option>)}
      </select>
    </div>)}
    <button disabled={busy || !r.total} className={s.primary} onClick={()=>send({action:"start"})}>Start battle</button>
  </section>;
}

function Summary({room:r}:{room:TeacherRoom}) {
  const ranked = r.review.filter(q=>q.correct!==null).sort((a,b)=>a.correct!/a.total-b.correct!/b.total);
  const focus = ranked.find(q=>q.correct!==q.total);
  return <section className={s.card}>
    <h2>{r.stage === "finished" ? "Class review" : "Discuss this round"}</h2>
    {focus && <aside><b>Revisit round {focus.round} · Level {focus.level}</b><p>{focus.prompt}</p>
      <strong>{focus.correct} of {focus.total} correct</strong><p>{focus.explanation}</p></aside>}
    <p>Accuracy is hidden for groups smaller than three. Unanswered questions count as misses.</p>
    {r.review.map(q=><details key={q.level+"-"+q.round}>
      <summary>Round {q.round} · Level {q.level} · {q.correct === null ? "Small group" :
        q.correct+"/"+q.total+" correct · "+(q.total-q.answered!)+" unanswered"}</summary>
      <p>{q.prompt}</p><p><b>Answer · {q.answer}</b> {q.explanation}</p>
    </details>)}
  </section>;
}

function Session({group,projector,prompts}:{group:Group;projector:boolean;prompts:Prompts}) {
  const {room:r,loading,error,send,busy,received} = useClassBattle<TeacherRoom>(group.id,projector);
  const [confirm,setConfirm] = useState(false);
  const stage = r?.stage;
  const timer = (until:number) => <Countdown key={until} until={until} now={r!.now} received={received}/>;
  return <>
    <header className={s.banner}>
      <div>{group.name}{r && " · "+topicNames[r.topic]}</div>
      <h1>Math Battle</h1>
      {!r ? <p>{loading ? "Checking session…" : "Waiting for a lobby"}</p> : <>
        <p>{r.count} rounds · {r.seconds ? r.seconds+"s per question" : "Teacher paced"}</p>
        {stage === "lobby" ? <><h2>{r.total} joined</h2><p>Open Math Battle → Class battle</p></> : <>
          <h2>{stage === "finished" ? "Battle complete" : "Round "+(r.index+1)+" / "+r.count}{" "}
            {stage === "question" && (r.now < r.starts ? timer(r.starts) : r.deadline && timer(r.deadline))}</h2>
          <p>{r.submitted} of {r.total} answers locked</p>
          <progress aria-label="Answers locked" value={r.submitted} max={r.total}/>
        </>}
      </>}
    </header>
    {error && <p role="alert">{error}</p>}
    {r && r.results.length > 0 && <div className={s.scores}>{r.results.map((q,i)=>
      <div key={i}>Round {i+1}<strong>{q.correct === null ? q.answered+" in" : Math.round(100*q.correct/r.total)+"%"}</strong>
        {q.correct === null ? "Answered" : "Correct"}</div>)}</div>}
    {!projector && !loading && <>
      {r && stage !== "finished" && <div className={s.bar}>
        {stage === "review" && <button disabled={busy} className={s.primary} onClick={()=>send({action:"next"})}>Next round →</button>}
        {stage === "question" && <button disabled={busy || r.now < r.starts} className={s.primary}
          onClick={()=>send({action:"reveal"})}>End round & reveal</button>}
        {confirm ? <><button disabled={busy} onClick={()=>{setConfirm(false);send({action:"close"});}}>Confirm end for everyone</button>
          <button onClick={()=>setConfirm(false)}>Keep playing</button></> :
          <button disabled={busy} onClick={()=>setConfirm(true)}>End session</button>}
      </div>}
      {r && stage === "lobby" && <Roster room={r} busy={busy} send={send}/>}
      {r && (stage === "review" || stage === "finished") && <Summary room={r}/>}
      {(!r || stage === "finished") && <Setup busy={busy} send={send} again={!!r} prompts={prompts}/>}
    </>}
  </>;
}
