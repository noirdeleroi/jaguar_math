"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import AssessmentGrapherLauncher from "@/app/components/grapher/AssessmentGrapherLauncher";
import { Character } from "../../avatar/character";
import type { Avatar } from "../../avatar/catalog";
import { useDailyCrowns } from "../../crown/use-daily-crowns";
import { topicNames } from "../topics";
import { comebackPath } from "./links";
import { submitComeback } from "./actions";
import type { challenge, grade, Miss, Records } from "./practice";
import s from "../battle.module.css";
import c from "./session.module.css";

type Question = ReturnType<typeof challenge>;
type Props = {
  avatar:Avatar; records:Records; pending:number; group?:string; unavailable:boolean;
  question:Question|null; item?:Miss; lessonHref?:string; nextHref?:string;
};

const badges = [
  {title:"First Duel", goal:"Finish a classmate duel", color:"#67e7ff", path:"M2 2h2v2h2v2h4V4h2V2h2v5h-2v2h-2v2h3v3h-3v-2H6v2H3v-3h3V9H4V7H2z"},
  {title:"Five Clean Solves", goal:"Get 5/5 without help", color:"#ffda6e", path:"M7 1h2v3h2v2h4v2h-2v2h-2v2h1v3H9v-2H7v2H4v-3h1v-2H3V8H1V6h4V4h2z"},
  {title:"Comeback", goal:"Solve a missed skill", color:"#79ffb5", path:"M3 2h2v2h6V2h2v2h2v6h-2v2h-2v2H5v-2H3v-2H1V4h2z"},
];

function TrophyCase({records}:{records:Records}) {
  const earned = [records.duels>0, records.best===5, records.solved>0];
  return <section className={c.records} aria-label="Private badges">
    <h2>My badges <span>{earned.filter(Boolean).length}/3</span></h2>
    <div className={c.badges}>{badges.map((badge,i)=>
      <div key={badge.title} data-earned={earned[i]}>
        <svg viewBox="0 0 16 16" width="36" height="36" aria-hidden="true" shapeRendering="crispEdges">
          <path d={badge.path} fill={earned[i] ? badge.color : "#86788b"}/>
          {i===2 && <path fill="#30243d" d="M4 8h2v2h1v-2h2V6h2v2h-1v2H8v2H6v-1H4z"/>}
        </svg>
        <strong>{badge.title}</strong>
        <small>{earned[i] ? "Earned" : badge.goal}</small>
      </div>)}</div>
    <p>{records.matches} {records.matches===1 ? "match" : "matches"} · Best unassisted score {records.matches ? records.best+"/5" : "—"}</p>
  </section>;
}

export function Comeback({avatar,records,pending,group,unavailable,item,question,lessonHref,nextHref}:Props) {
  const {crowned} = useDailyCrowns();
  const [q,setQuestion] = useState(question);
  const [input,setInput] = useState("");
  const [feedback,setFeedback] = useState<ReturnType<typeof grade>>(null);
  const [retry,setRetry] = useState<Question|null>(null);
  const [error,setError] = useState("");
  const [busy,transition] = useTransition();
  const solved = !!item && (!q || feedback?.correct);
  const total = records.solved + Number(!!feedback?.correct);
  const remaining = pending - Number(!!feedback?.correct);
  const back = group ? "/student/math-battle/class" : "/student/math-battle";
  function submit() {
    if (!q || !item || feedback || busy) return;
    setError("");
    transition(async ()=>{
      try {
        const response = await submitComeback({match:item.match,round:item.round,group:item.group},q.attempts,input);
        if ("error" in response) {setError(response.error);return;}
        setFeedback(response.result);
        setRetry(response.next);
      } catch {
        setError("Couldn’t confirm your answer. Reload to check progress.");
      }
    });
  }
  return <>
    <section className={s.game} aria-label="Comeback practice">
      <div className={`${s.arena} ${c.scene}`} data-effect={feedback?.correct ? "win" : "idle"}>
        <div className={s.sprite} data-streak={solved || undefined} role="img" aria-label="Your avatar">
          <Character avatar={avatar} crowned={crowned}/>
        </div>
        <div className={c.board}>
          <strong>{total} solved</strong>
          <span>{remaining} to practice</span>
        </div>
      </div>
      <div className={s.body}>
        {!item ? <>
          <h2>{unavailable ? "Round unavailable" : "All caught up!"}</h2>
          <p>{unavailable ? "This round isn’t in your current review." :
            "Missed, skipped and timed-out rounds appear here for another try."}</p>
          {unavailable && <Link href={comebackPath} prefetch={false}>See current practice →</Link>}
        </> : <>
          <div className={s.tag}>{topicNames[item.skill]} · Level {item.level} · Round {item.round+1}</div>
          <details className={c.original}>
            <summary>Review the original solution</summary>
            <p>{item.prompt}</p><p><b>Answer · {item.answer}</b> {item.explanation}</p>
          </details>
          {q && <h3 id="retry-prompt">{q.prompt}</h3>}
          {q && !feedback && <form onSubmit={e=>{e.preventDefault();submit();}}>
            {q.choices ? <div className={s.choices} role="group" aria-labelledby="retry-prompt" data-words={item.level===1}>
              {q.choices.map((option,i)=><button type="button" key={option} disabled={busy}
                aria-pressed={input===option} onClick={()=>setInput(option)}><span>{"ABCD"[i]}</span>{option}</button>)}
            </div> : <input type="text" aria-labelledby="retry-prompt" autoComplete="off" maxLength={40}
              value={input} placeholder="Enter a number or fraction" disabled={busy} onChange={e=>setInput(e.target.value)}/>}
            <button className={s.action} type="submit" disabled={busy || !input.trim()}>{busy ? "Checking…" : "Check answer"}</button>
          </form>}
          {error && <p role="alert">{error} <button onClick={()=>window.location.reload()}>Reload</button></p>}
          {(solved || feedback) && <div className={s.feedback} data-correct={solved} role="status">
            <strong>{solved ? feedback ? records.solved ? "Comeback complete!" : "Comeback badge earned!" : "Already solved!" :
              "Not quite. Check the steps below."}</strong>
            {feedback && <><p>You chose {input}. <b>Answer · {feedback.answer}</b></p><p>{feedback.explanation}</p></>}
          </div>}
          {retry && <button className={s.action} onClick={()=>{
            setQuestion(retry);setInput("");setFeedback(null);setRetry(null);
            document.getElementById("retry-prompt")?.scrollIntoView({block:"center"});
          }}>Try another version</button>}
          <div className={s.tools}>
            {item.level>=3 && !feedback && q && <AssessmentGrapherLauncher attemptId={"retry-"+item.match+"-"+item.round} disabled={busy}/>}
            {lessonHref && <Link href={lessonHref} target="_blank" rel="noopener" prefetch={false}>Open lesson ↗</Link>}
            {nextHref && <Link href={nextHref} prefetch={false}>Next skill →</Link>}
          </div>
        </>}
        <footer>Untimed · Your original score stays the same. {group ? "Class review lasts until the next lobby." : "Practice from your last 50 battles."}</footer>
        <Link className={c.back} href={back} prefetch={false}>{group ? "← Back to class" : "← Back to Math Battle"}</Link>
      </div>
    </section>
    <TrophyCase records={{...records,solved:total}}/>
  </>;
}
