"use client";

import Link from "next/link";
import { useEffect, useEffectEvent, useRef, useState, useTransition } from "react";
import AssessmentGrapherLauncher from "@/app/components/grapher/AssessmentGrapherLauncher";
import { Character, AvatarSprite } from "../avatar/character";
import { catalog, type Avatar } from "../avatar/catalog";
import { useDailyCrowns } from "../crown/use-daily-crowns";
import { discardMatch, makeMove, startMatch } from "./actions";
import type { Lobby, PublicMatch, Move, Settings } from "./engine";
import { samples } from "./samples";
import { rivals, seconds } from "./rules";
import { topicNames, type Topic } from "./topics";
import { TopicPicker } from "./topic-picker";
import { comebackHref, comebackPath } from "./comeback/links";
import { BattleArena } from "./arena";
import s from "./battle.module.css";

type State = { lobby: Lobby; match: PublicMatch | null };
type Review = PublicMatch["review"];

function Arena({ avatar, rival, match, expire }: { avatar: Avatar; rival: number; match: PublicMatch | null; expire:()=>void }) {
  const { crowned } = useDailyCrowns();
  const enemy = rivals[rival];
  const combo = match?.review.slice(-3);
  return <BattleArena rival={rival} active={!!match && !match.paused && !match.finished}
    last={match?.review[match.index]} finalScore={match?.finished ? match.you-match.cpu : undefined}
    clock={match?.deadline ? {until:match.deadline, now:match.serverTime, duration:match.seconds, expire} : undefined}
    streak={combo?.length === 3 && combo.every(r=>r.correct)}
    fighters={[
      {name:"You", label:"Your "+catalog.animal[avatar.animal]+" avatar", hp:match?.yourHP ?? 100,
        portrait:<Character avatar={avatar} crowned={crowned}/>},
      {name:enemy.name,hp:match?.cpuHP ?? 100,portrait:<AvatarSprite avatar={enemy} crowned={false}/>},
    ]}/>;
}

export function ReviewList({ rounds, match, group, timeoutLabel = "Time expired" }: {
  rounds: Review; match:string; group?:string; timeoutLabel?:string;
}) {
  return <ol className={s.review}>
    {rounds.map((r, i) => <li key={i}>
      <strong>{i + 1}. {r.correct ? "Correct" : "Missed"}{r.hinted ? " · Hint used" : ""}</strong>
      <p>{r.prompt}</p>
      <p>Your answer · {r.input || (r.reason === "timeout" ? timeoutLabel : "Solution shown")}</p>
      <p><b>Answer · {r.answer}.</b> {r.explanation}</p>
      {!r.correct && <Link className={s.retry} prefetch={false} href={comebackHref(match,i,group)}>
        Practice round {i+1} →
      </Link>}
    </li>)}
  </ol>;
}

function Advice({ advice }: Pick<Lobby, "advice">) {
  if (!advice.count) return <p>Choose any level. Start with Basics if you’re unsure.</p>;
  return <p>Level {advice.level} · {advice.correct}/{advice.count} correct without help.{" "}
    {advice.ready ? advice.level === advice.suggested ? "Keep practicing here." : `Try Level ${advice.suggested} next.` :
      "Finish 10 different questions without help for a suggestion."}</p>;
}

function LobbyPanel({ lobby, settings, change, start, busy }: {
  lobby: Lobby; settings: Settings; change: (settings: Settings) => void; start: () => void; busy: boolean;
}) {
  const { level, rival, topic = "linear" } = settings;
  return <>
    <nav className={s.mode} aria-label="Battle mode">
      <span aria-current="page">Computer</span>
      <Link href={`/student/math-battle?live=1&topic=${topic}&level=${level}`} prefetch={false}>Challenge a classmate →</Link>
      <Link href="/student/math-battle/class" prefetch={false}>Class battle</Link>
    </nav>
    <div className={s.topic}>
      <TopicPicker topic={topic} disabled={busy} onChange={next=>change({...settings,topic:next,level:lobby.byTopic[next].suggested})}/>
      <Link href={`/student/math-battle?preview=1&topic=${topic}&level=${level}`}>Try a sample</Link>
    </div>
    {topic==="mixed" && <p>Five topics across all four SAT Math domains.</p>}
    <Advice advice={lobby.byTopic[topic]} />
    <div className={s.levels} role="group" aria-label="Choose a level">
      {samples.map((item, i) => <button key={item.name} aria-pressed={level === i + 1} disabled={busy}
        aria-label={`Level ${i+1} · ${item.name}`} onClick={() => change({ ...settings, level: i + 1 })}>
        <b>{i + 1}</b>{item.short}
      </button>)}
    </div>
    <div className={s.tag}>Choose your rival</div>
    <div className={s.rivals} role="group" aria-label="Computer opponent">
      {rivals.map((r, i) => <button key={r.name} disabled={busy} aria-pressed={i === rival} onClick={() => change({ ...settings, rival: i })}>
        <span><AvatarSprite avatar={r} crowned={false} /></span>
        <strong>{r.name}</strong><small>{r.rank} · {i + 2}/5</small>
      </button>)}
    </div>
    <p>{rivals[rival].name} gets {rival+2} of 5 right. When only one player is correct, the other loses 20 HP. Most correct wins.</p>
    <div className={s.timerOption}>{seconds[level-1]}s per question · Unanswered rounds count as misses</div>
    <button className={s.action} disabled={busy} onClick={start}>{busy ? "Opening arena…" : `Play 5 rounds · Level ${level}`}</button>
    <Link className={s.comebacks} prefetch={false} href={comebackPath}>
      <span><b>Comebacks &amp; badges</b><small>Practice missed rounds with new questions</small></span>
      <span aria-hidden="true">→</span>
    </Link>
    {lobby.history.length > 0 && <details className={s.log}>
      <summary>Recent battles</summary>
      {lobby.history.map(row => <details key={row.id}>
        <summary>{new Date(row.date).toLocaleDateString("en-US", { timeZone: "America/Bogota", month: "short", day: "numeric" })} · {topicNames[row.topic]} · Level {row.level} · {row.opponent ?? rivals[row.rival]?.name} · {row.you}–{row.cpu}{row.review.length < 5 && " · Finished early"}</summary>
        <ReviewList match={row.id} rounds={row.review} />
      </details>)}
    </details>}
    <footer>Private practice · No effect on grades or Aura</footer>
  </>;
}

function outcome(round: Review[number]) {
  if (round.correct) return round.cpu ? "Both correct · Shields up!" : "Correct · Rival loses 20 HP";
  return round.cpu ? "You lose 20 HP" : "Both missed · No damage";
}

function Advance({next, busy, holding}:{next:()=>void;busy:boolean;holding:boolean}) {
  const [left,setLeft] = useState(5);
  const [reading,setReading] = useState(false);
  const advance = useEffectEvent(next);
  useEffect(()=>{
    if (busy || reading || holding || left <= 0) return;
    const timer = setTimeout(()=>{
      if (document.hidden) { setReading(true); return; }
      if (left === 1) advance();
      setLeft(left-1);
    },1000);
    return ()=>clearTimeout(timer);
  },[busy,reading,holding,left]);
  return <>
    <button disabled={busy} className={s.action} onClick={next}>Next round →</button>
    {!holding && !reading && left > 0 && <button type="button" className={s.hold} onClick={()=>setReading(true)}>
      Next in {left}s · Stay on review
    </button>}
  </>;
}

export function Battle({ initial, avatar, initialTopic, initialLevel }: { initial: State; avatar: Avatar; initialTopic:Topic; initialLevel:number }) {
  const [lobby, setLobby] = useState(initial.lobby);
  const [match, setMatch] = useState(initial.match);
  const [settings, setSettings] = useState<Settings>({
    topic:initialTopic, level:initialLevel, rival: initial.lobby.history.length ? 1 : 0,
  });
  const [finishing,setFinishing] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [busy, transition] = useTransition();
  const surface = useRef<HTMLElement>(null);
  const question = match?.question;
  const last = match?.review[match.index];

  function run(request: () => Promise<{ match: PublicMatch | null; lobby?: Lobby } | { error: string }>) {
    if (busy) return;
    setError("");
    transition(async () => {
      try {
        const result = await request();
        if ("error" in result) { setError(result.error); return; }
        setFinishing(false);
        const next = result.match;
        if (result.lobby) setLobby(result.lobby);
        if (!next) {
          setInput("");
          setMatch(null);
          return;
        }
        if (match?.index !== next.index || match?.id !== next.id || !next.question) setInput("");
        setMatch(next);
        if (!next.question?.hint || !match?.question) surface.current?.scrollIntoView({ block: "start" });
      } catch {
        setError("Couldn’t confirm your round. Retry or reload to recover your saved progress.");
      }
    });
  }

  function move(type: Move) {
    if (!match) return;
    run(() => makeMove({ id: match.id, revision: match.revision, move: type, input: type === "answer" ? input : undefined }));
  }
  function start(options: Settings) {
    run(() => startMatch(options));
  }
  const rival = match?.rival ?? settings.rival;
  const level = match?.level ?? settings.level;
  return <section className={s.game} ref={surface} aria-label="Computer battle" aria-busy={busy}>
    <Arena match={match} avatar={avatar} rival={rival} expire={()=>move("timeout")} />
    <div className={s.body}>
      {!match ? <LobbyPanel lobby={lobby} settings={settings} change={setSettings} busy={busy} start={() => start(settings)} /> :
        match.paused ? <>
          <h2>Paused · Round {match.index + 1} of 5</h2>
          <div className={s.tag}>{topicNames[match.topic]}</div>
          <p>Your match is saved. You can come back later.</p>
            <Link href="/student/math-battle/class" prefetch={false}>Join class battle →</Link>
          <button disabled={busy} className={s.action} onClick={() => move("resume")}>Resume battle</button>
          <button className={s.back} disabled={busy} onClick={()=>setFinishing(true)}>Finish battle</button>
        </> : <>
          <div className={s.topic}>
            <div className={s.tag}>Round {match.index + 1}/5 · {topicNames[match.topic]} · {samples[level - 1].name}</div>
            <b>{match.you} – {match.cpu}</b>
          </div>
          {question && <form key={match.index} onSubmit={e => { e.preventDefault(); move("answer"); }}>
            <h3 id="battle-prompt" aria-live="polite">{question.prompt}</h3>
            {question.choices ? <div className={s.choices} role="group" aria-labelledby="battle-prompt" data-words={level === 1}>
              {question.choices.map((option, i) => <button key={option} type="button" aria-pressed={input === option}
                disabled={busy} onClick={() => { setInput(option); setError(""); }}>
                <span>{"ABCD"[i]}</span>{option}
              </button>)}
            </div> : <input type="text" aria-labelledby="battle-prompt" autoComplete="off" maxLength={40}
              placeholder="Enter a number or fraction" value={input} disabled={busy}
              onChange={e => { setInput(e.target.value); setError(""); }} />}
            {question.hint && <div className={s.feedback} role="status"><b>Hint · </b>{question.hint}</div>}
            <button type="submit" disabled={busy} className={s.action}>Lock in answer</button>
            <div className={s.tools}>
              <button type="button" disabled={busy} onClick={() => move("pause")}>Pause</button>
              <button type="button" disabled={busy} onClick={()=>setFinishing(true)}>Finish battle</button>
              {!question.hint ? <button type="button" disabled={busy} onClick={() => move("hint")}>Hint</button> :
                <button type="button" disabled={busy} onClick={() => move("reveal")}>Show solution & skip</button>}
              {level >= 3 && <AssessmentGrapherLauncher attemptId={`battle-${match.id}`} disabled={busy} />}
            </div>
            <footer>Hints and skips won’t count toward your level suggestion.</footer>
          </form>}
          {last && <div aria-live="polite">
            <div className={s.feedback} data-correct={last.correct}>
              <strong>{outcome(last)}</strong>
              <p>{last.prompt}</p>
              <p>{last.input ? `You chose ${last.input}.` : last.reason === "timeout" ? "Time expired." : "Solution shown."} <b>Answer · {last.answer}.</b></p>
              <p>{last.explanation}</p>
            </div>
            {match.finished ? <>
              <h2 className={s.result}>{match.you === match.cpu ? "Draw" : match.you > match.cpu ? "Victory!" : "Rival wins"} · {match.you}/{match.review.length} correct{match.review.length < 5 && " · Finished early"}</h2>
              <Advice advice={lobby.byTopic[match.topic]} />
              <button className={s.action} disabled={busy} onClick={() => start({ topic:match.topic, level, rival })}>Rematch · New questions</button>
              <button className={s.back} disabled={busy} onClick={() => {
                setSettings({ topic:match.topic, level: lobby.byTopic[match.topic].suggested, rival });
                setMatch(null);
                setError("");
              }}>Choose level & rival</button>
              <details className={s.log}><summary>{match.review.length === 5 ? "Review all five rounds" : "Review played rounds"}</summary><ReviewList match={match.id} rounds={match.review} /></details>
            </> : <>
              <Advance next={()=>move("next")} busy={busy} holding={finishing}/>
              <button className={s.back} disabled={busy} onClick={()=>setFinishing(true)}>Finish battle</button>
            </>}
          </div>}
        </>}
      {match && !match.finished && finishing && <dialog ref={el=>{if (el && !el.open) el.showModal();}} className={s.finish} aria-label="Finish early" onCancel={()=>setFinishing(false)}>
        <strong>Finish now?</strong>
        <p>{match.review.length ? "Save the score from completed rounds only." : "No rounds completed yet. Leave without saving a result?"}</p>
        <div className={s.tools}>
          {!!match.review.length && <button disabled={busy} onClick={()=>move("finish")}>Save & finish</button>}
          {(match.paused || !match.review.length) && <button disabled={busy} onClick={()=>run(()=>discardMatch(match.id,match.revision))}>
            Discard match & return to lobby
          </button>}
          <button disabled={busy} onClick={()=>setFinishing(false)}>Keep playing</button>
        </div>
        {error && <p role="alert">{error}</p>}
      </dialog>}
      {!finishing && error && <p role="alert">{error}</p>}
    </div>
  </section>;
}
