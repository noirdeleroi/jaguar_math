"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import AssessmentGrapherLauncher from "@/app/components/grapher/AssessmentGrapherLauncher";
import { Character } from "../avatar/character";
import { isAvatar, starter, type Avatar } from "../avatar/catalog";
import { useDailyCrowns } from "../crown/use-daily-crowns";
import { ReviewList } from "./battle";
import type { DuelView, Intent, Player, Session } from "./duel-engine";
import { samples } from "./samples";
import { topicNames, type Topic } from "./topics";
import { TopicPicker } from "./topic-picker";
import { seconds } from "./rules";
import s from "./battle.module.css";

function Portrait({ player }: { player: Player }) {
  return <Character avatar={isAvatar(player.avatar) ? player.avatar : starter} crowned={!!player.crowned} inventory={player.inventory} />;
}

export function Arena({ avatar, duel }: { avatar: Avatar; duel?: Pick<DuelView,"review" | "index" | "myHP" | "theirHP"> & { you?: Player; peer?: Player } }) {
  const { crowned } = useDailyCrowns();
  const last = duel?.review[duel.index];
  const effect = !last ? "idle" : last.correct ? last.cpu ? "block" : "win" : last.cpu ? "lose" : "miss";
  return <div className={s.arena} data-rival="1" data-effect={effect}>
    {[duel?.myHP ?? 100, duel?.theirHP ?? 100].map((hp,i) => {
      const player = i ? duel?.peer : duel?.you;
      const name = i ? player?.name ?? "Classmate" : "You";
      return <div className={s.player} key={i}>
        <div className={s.score}><b className={s.peerName}>{name}</b><span>{hp} HP</span>
          <div><i style={{ width: hp + "%" }} /></div>
        </div>
        <div className={s.sprite} role="img" aria-label={name}>
          {player ? <Portrait player={player} /> : i ? <span className={s.unknown}>?</span> :
            <Character avatar={avatar} crowned={crowned} />}
        </div>
      </div>;
    })}
    <span className={s.vs} aria-hidden="true">VS</span>
    <span key={duel?.review.length} className={s.pulse} aria-hidden="true">✦</span>
  </div>;
}

// A new user action supersedes an in-flight poll. Never let an older response
// overwrite a lock or a newly accepted invitation.
function useSession() {
  const [session, setSession] = useState<Session>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [received, setReceived] = useState(0);
  const request = useRef<AbortController | null>(null);
  const send = useCallback(async (intent: Intent) => {
    const poll = intent.action === "sync";
    if (poll && request.current) return;
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    if (!poll) { setBusy(true); setError(""); }
    try {
      const response = await fetch("/student/math-battle/duel", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(intent),
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(9000)]),
      });
      const result = await response.json();
      if (controller.signal.aborted) return;
      if (!response.ok) {
        setError(result.error || "Couldn’t sync. Try again.");
        return;
      }
      setReceived(performance.now());
      setSession(result);
      if (!poll) setError("");
      else setError(old => old.startsWith("Connection") ? "" : old);
    } catch {
      if (!controller.signal.aborted) setError("Connection interrupted. Check your connection and retry.");
    } finally {
      if (request.current === controller) {
        request.current = null;
        setBusy(false);
      }
    }
  }, []);
  const online = session?.online;
  const stage = session?.duel?.stage;
  useEffect(() => {
    const refresh = () => {
      if (!document.hidden && navigator.onLine) void send({ action: "sync" });
    };
    const initial = setTimeout(refresh, 0);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("online", refresh);
    return () => {
      clearTimeout(initial);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("online", refresh);
      request.current?.abort();
      request.current = null;
    };
  }, [send]);
  useEffect(() => {
    if (!online) return;
    const timer = setInterval(() => {
      if (!document.hidden && navigator.onLine) void send({ action: "sync" });
    }, stage ? 1400 : 3500);
    return () => clearInterval(timer);
  }, [online, stage, send]);
  return { session, busy, error, send, received };
}

type Submit = (intent: Intent) => void;

export function Round({ duel, send, busy }: {
  duel: Pick<DuelView, "level" | "question" | "token" | "opponentLocked">;
  send: (intent: { action:"answer"; input:string }) => void; busy: boolean;
}) {
  const [answer, setAnswer] = useState("");
  const question = duel.question!;
  return <form onSubmit={e => { e.preventDefault(); send({ action: "answer", input: answer }); }}>
    <h3 id="duel-prompt">{question.prompt}</h3>
    {question.choices ? <div className={s.choices} role="group" aria-labelledby="duel-prompt" data-words={duel.level === 1}>
      {question.choices.map((option, i) =>
        <button key={option} type="button" disabled={busy} aria-pressed={answer === option} onClick={() => setAnswer(option)}>
          <span>{"ABCD"[i]}</span>{option}
        </button>)}
    </div> : <input type="text" autoComplete="off" aria-labelledby="duel-prompt" maxLength={40} disabled={busy}
        placeholder="Enter a number or fraction" value={answer} onChange={e => setAnswer(e.target.value)} />}
    <button className={s.action} type="submit" disabled={busy || !answer.trim()}>Lock in answer</button>
    <div className={s.tools}>
      {duel.level >= 3 && <AssessmentGrapherLauncher attemptId={`duel-${duel.token}`} disabled={busy} />}
      <span role="status">{duel.opponentLocked ? "Classmate locked in" : "Both solving"}</span>
    </div>
  </form>;
}

export function Countdown({ until, now, received }: { until: number; now: number; received: number }) {
  const [left, setLeft] = useState(Math.ceil((until - now) / 1000));
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, Math.ceil((until - now - performance.now() + received) / 1000)));
    const timer = setInterval(tick, 200);
    return () => clearInterval(timer);
  }, [until, now, received]);
  return <span role="timer" className={s.clock}>{left}s</span>;
}

function DuelPanel({ duel: d, busy, send, received }: { duel: DuelView; busy: boolean; send: Submit; received: number }) {
  const [counter, setCounter] = useState(d.level);
  const last = d.review[d.index];
  const timer = (until: number) => <Countdown key={until} until={until} now={d.now} received={received} />;
  const settings = <p>{topicNames[d.topic]} · Level {d.level} · {samples[d.level-1].name} · {d.timed ? seconds[d.level-1]+"s per round" : "Untimed"}</p>;
  const button = (action: Intent["action"], text: string) =>
    <button className={s.action} disabled={busy} onClick={() => send({ action })}>{text}</button>;
  const quit = <button className={s.back} disabled={busy} onClick={() => send({ action: "leave" })}>
    {d.stage === "invite" ? d.proposed ? "Cancel invitation" : "Decline" : d.stage === "finished" ? "Finish duel" : "Leave duel"}
  </button>;
  if (d.stage === "invite") return <>
    <div className={s.tag}>Invitation · {timer(d.expires)}</div>
    <h2>{d.proposed ? `Waiting for ${d.peer.name}` : `${d.peer.name} challenges you!`}</h2>
    {settings}
    <p>Five rounds. Only a correct answer against a miss takes 20 HP. Equal scores draw. No hints or speed bonuses.</p>
    <details className={s.log}><summary>See a sample</summary>{d.sample}</details>
    {!d.proposed && <>
      {button("accept","Accept challenge")}
      <details className={s.log}><summary>Suggest another level</summary>
        <div className={s.tools}>
          <select aria-label="Propose level" value={counter} onChange={e => setCounter(Number(e.target.value))}>
            {samples.map((sample,i) => <option value={i+1} key={i}>{i+1} · {sample.name}</option>)}
          </select>
          <button disabled={busy || counter === d.level} onClick={() => send({ action:"counter", level:counter })}>Send proposal</button>
        </div>
      </details>
    </>}
    {quit}
  </>;
  if (d.stage === "ready") return <>
    <div className={s.tag}>Challenge accepted</div>
    <h2>Ready for five rounds?</h2>
    {settings}
    <p>Only a correct answer against a miss takes 20 HP from your opponent. Equal scores draw. Speed doesn’t change the score.</p>
    <p role="status">{d.peerFlag ? `${d.peer.name} is ready.` : "Waiting for your classmate."}</p>
    {d.myFlag ? <h3>You’re ready!</h3> : button("ready","I’m ready")}
    {quit}
  </>;
  return <>
    <div className={s.topic}>
      <div className={s.tag}>Round {d.index + 1}/5 · Level {d.level} · {topicNames[d.topic]}</div>
      {!d.pausedUntil && d.deadline && d.now >= d.starts && timer(d.deadline)}
      <b>{d.myScore} – {d.theirScore}</b>
    </div>
    {d.pausedUntil ? <h3 role="status">Reconnecting · {timer(d.pausedUntil)}</h3> :
      d.stage === "question" ? d.question ?
        <Round key={d.index} duel={d} busy={busy} send={send} /> :
        d.locked ? <h3 role="status">Answer locked. Waiting for {d.peer.name}…</h3> :
        <h3 role="status">Get ready · {timer(d.starts)}</h3> :
        last && <>
          <div className={s.feedback} data-correct={last.correct} role="status">
            <strong>{last.correct ? last.cpu ? "Both correct · Shields up!" : "Correct · Rival loses 20 HP" :
              last.cpu ? "You lose 20 HP" : "Both missed · No damage"}</strong>
            <p>{last.prompt}</p>
            <p>{last.input ? `You chose ${last.input}.` : "Time expired."} <b>Answer · {last.answer}.</b></p>
            <p>{last.explanation}</p>
          </div>
          {d.stage === "finished" ? <>
            <h2 className={s.result}>{d.myScore === d.theirScore ? d.myScore === 5 ? "Perfect draw!" : "Draw" :
              d.myScore > d.theirScore ? "Victory!" : `${d.peer.name} wins`} · {d.myScore}/5 correct</h2>
            <p>Saved to Recent battles. Only you can review your answers.</p>
            <div role="status">{d.peerReaction && <p><b>{d.peer.name}</b> · {d.peerReaction}</p>}</div>
            {d.myReaction ? <p>You sent “{d.myReaction}”</p> :
              <div className={s.tools} role="group" aria-label="Send a reaction">
                {(["Good game!", "Nice solve!"] as const).map(reaction =>
                  <button key={reaction} disabled={busy} onClick={() => send({ action:"react", reaction })}>{reaction}</button>)}
              </div>}
            {d.myFlag ? <h3>Rematch requested</h3> : button("rematch",d.peerFlag ? "Accept rematch" : "Ask for a rematch")}
            <details className={s.log}><summary>Review all five rounds</summary><ReviewList match={d.token} rounds={d.review} /></details>
          </> : d.myFlag ? <h3>Waiting for {d.peer.name}…</h3> : button("next","Next round →")}
        </>}
    {d.stage === "finished" ? quit : <details className={s.log}><summary>End early</summary>
      <p>Leaving ends this duel for both players. No win or loss will be recorded.</p>{quit}</details>}
  </>;
}

export function LiveBattle({ avatar, suggested, initialTopic }: { avatar: Avatar; suggested:number; initialTopic:Topic }) {
  const [topic,setTopic] = useState(initialTopic);
  const { session, busy, send, received, error } = useSession();
  const [level, setLevel] = useState(suggested);
  const [timed, setTimed] = useState(false);
  const duel = session?.duel;
  const surface = useRef<HTMLElement>(null);
  useEffect(() => {
    if (duel?.stage) surface.current?.scrollIntoView({ block: "start" });
  }, [duel?.stage, duel?.index]);
  return <section ref={surface} className={s.game} aria-label="Classmate duel">
    <Arena avatar={avatar} duel={duel} />
    <div className={s.body}>
      {duel ? <DuelPanel key={duel.token} duel={duel} busy={busy} received={received}
        send={intent => void send({ ...intent, token:duel.token, index:duel.index })} /> : <>
        <nav className={s.mode} aria-label="Battle mode">
          <Link prefetch={false} href={`/student/math-battle?topic=${topic}&level=${level}`}>← Computer</Link><span aria-current="page">Classmates</span>
          <Link prefetch={false} href="/student/math-battle/class">Class battle</Link>
        </nav>
        {session?.notice && <div role="status" className={s.feedback}>{session.notice}</div>}
        <TopicPicker topic={topic} onChange={setTopic} disabled={busy}/>
        <p>Five rounds with a classmate. Open this page on both devices and switch on availability to find each other.</p>
        <div className={s.levels} role="group" aria-label="Choose a level">
          {samples.map((item,i) => <button key={item.name} disabled={busy} aria-pressed={level === i+1}
            aria-label={`Level ${i+1} · ${item.name}`} onClick={() => setLevel(i+1)}><b>{i+1}</b>{item.short}</button>)}
        </div>
        <label className={s.timerOption}><input type="checkbox" checked={timed} disabled={busy}
          onChange={e => setTimed(e.target.checked)} /> Add a timer · {seconds[level-1]}s per question</label>
        {!session?.online ? <button className={s.action} disabled={busy} onClick={() => send({action:"join"})}>Available for battle</button> : <>
          <div className={s.presence}><strong>● Available</strong><button disabled={busy} onClick={() => send({action:"off"})}>Turn off invites</button></div>
          {!session.roster?.length && <p role="status">Waiting for classmates to join…</p>}
          {session.roster?.map(p => <div className={s.person} key={p.ticket}>
            <div><Portrait player={p.player} /></div>
            <strong>{p.player.name}<small>{p.className}</small></strong>
            <button disabled={busy} onClick={() => send({ action:"invite", peer:p.ticket, topic, level, timed })}>Challenge</button>
          </div>)}
        </>}
        <footer>Invitations last 60 seconds. Only classmates can see you here.</footer>
      </>}
      {error && <p role="alert">{error} <button disabled={busy} onClick={() => send({ action:"sync" })}>Refresh</button></p>}
    </div>
  </section>;
}
