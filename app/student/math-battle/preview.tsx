"use client";

import { useEffect, useRef, useState } from "react";
import { catalog, type Avatar } from "../avatar/catalog";
import { AvatarSprite, Character } from "../avatar/character";
import { useDailyCrowns } from "../crown/use-daily-crowns";
import { type samples as original, checkAnswer, roundResult } from "./samples";
import { topicNames, type Topic } from "./topics";
import s from "./battle.module.css";

const rival: Avatar = { animal: "capybara", outfit: "hoodie", hat: "beanie", extra: "none" };

export function BattlePreview({ avatar,topic,level,samples }: { avatar: Avatar;topic:Topic;level:number;samples:typeof original }) {
  const { crowned } = useDailyCrowns();
  const [index, setIndex] = useState(level-1);
  const [value, setValue] = useState("");
  const [locked, setLocked] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const levels = useRef<HTMLDivElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const sample = samples[index];
  const correct = checkAnswer(sample, value);
  const result = locked && correct !== null ? roundResult(correct, sample.cpuCorrect) : null;

  useEffect(() => {
    if (locked) {
      nextButton.current?.focus({ preventScroll: true });
      nextButton.current?.scrollIntoView({ block: "nearest" });
    }
  }, [locked]);

  function choose(next: number) {
    setIndex(next);
    setLocked(false);
    setValue("");
    setInvalid(false);
  }

  return (
    <section className={s.game} aria-label={topicNames[topic]+" preview"}>
      <div className={s.arena}>
        <div className={s.player}>
          <div className={s.score}>You <span>{result?.you ?? 100} HP</span>
            <div><i style={{ width: `${result?.you ?? 100}%` }} /></div>
          </div>
          <div className={s.sprite} role="img" aria-label={`Your ${catalog.animal[avatar.animal]} avatar`}>
            <Character avatar={avatar} crowned={crowned} />
          </div>
        </div>
        <span className={s.vs} aria-hidden="true">VS</span>
        <div className={s.player}>
          <div className={s.score}>CPU <span>{result?.cpu ?? 100} HP</span>
            <div><i style={{ width: `${result?.cpu ?? 100}%` }} /></div>
          </div>
          <div className={s.sprite} role="img" aria-label="Computer capybara">
            <AvatarSprite avatar={rival} crowned={false} />
          </div>
        </div>
      </div>
      <div className={s.body}>
        <div className={s.topic}><h2>{topicNames[topic]}</h2><span>Untimed</span></div>
        <p>Try any level. If only one player answers correctly, the other loses 20 HP. Each sample resets HP.</p>
        <div className={s.levels} ref={levels} role="group" aria-label="Choose a level">
          {samples.map((entry, i) => (
            <button key={entry.name} type="button" aria-label={`Level ${i + 1} · ${entry.name}`}
              aria-pressed={i === index} onClick={() => { if (i !== index) choose(i); }}>
              <b>{i + 1}</b>{entry.short}
            </button>
          ))}
        </div>
        <form onSubmit={event => {
          event.preventDefault();
          if (locked) return;
          if (correct === null) setInvalid(true);
          else setLocked(true);
        }}>
          <div aria-live="polite">
            <div className={s.tag}>Level {index + 1} · {sample.name}</div>
            <h3 id="sample-prompt">{sample.prompt}</h3>
          </div>
          {sample.choices ? (
            <div key={index} className={s.choices} data-words={index === 0} role="group" aria-labelledby="sample-prompt">
              {sample.choices.map((choice, i) => (
                <button type="button" key={choice} aria-pressed={choice === value}
                  data-key={locked && choice === sample.answer} disabled={locked}
                  onClick={() => { setValue(choice); setInvalid(false); }}>
                  <span>{"ABCD"[i]}</span>{choice}
                </button>
              ))}
            </div>
          ) : (
            <input aria-labelledby="sample-prompt" inputMode="decimal" autoComplete="off" placeholder="Enter a number"
              value={value} readOnly={locked} onChange={event => { setValue(event.target.value); setInvalid(false); }} />
          )}
          {invalid && <p role="alert">{sample.choices ? "Choose an answer first." : "Enter a number, such as 3 or 3.5."}</p>}
          <div role="status">
            {result && (
              <div className={s.feedback} data-correct={correct}>
                <strong>{result.message}</strong>
                <p><b>Answer · {sample.answer}.</b> {sample.explanation}</p>
              </div>
            )}
          </div>
          {result ? (
            <button type="button" key="next" ref={nextButton} className={s.action} onClick={() => {
              const next = (index + 1) % samples.length;
              choose(next);
              levels.current?.querySelectorAll("button")[next].focus();
            }}>{index === samples.length - 1 ? "Try level 1" : `Try level ${index + 2}`} →</button>
          ) : <button key="lock" className={s.action} type="submit">Lock in answer</button>}
        </form>
        <footer>Practice preview · Answers and results aren’t saved.</footer>
      </div>
    </section>
  );
}
