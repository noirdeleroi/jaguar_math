import { useEffect, useRef, useState } from "react";
import { Press_Start_2P } from "next/font/google";
import { useStreak } from "./provider";
import { Gift, Pixel } from "./art";
import { daysLabel, gift, rewards, type Choice, type Streak } from "./rewards";
import styles from "./streak.module.css";

const arcade = Press_Start_2P({ weight: "400", subsets: ["latin"] });

export function StreakBar({ studentId }: { studentId: string }) {
  const { streak, failed, update, dismiss } = useStreak();
  const [open, setOpen] = useState(false);
  if (!streak || studentId !== streak.student_id) {
    return (
      <div className={styles.placeholder} role="status">
        {failed ? <button onClick={() => update()}>Couldn’t load your streak. Retry</button> : "Loading your streak…"}
      </div>
    );
  }

  const { waiting, next, target } = rewards(streak);
  const ready = waiting.length > 0;
  return (
    <>
      <button className={styles.bar} onClick={() => { dismiss(); setOpen(true); }} aria-haspopup="dialog">
        <span className={styles.stat}>
          <span><Pixel tile={14} /></span>
          <span>Current streak<strong>{daysLabel(streak.current_days)}</strong></span>
        </span>
        <span className={styles.stat}>
          <span><Pixel tile={15} /></span>
          <span>Best streak<strong>{daysLabel(streak.best_days)}</strong></span>
        </span>
        <span className={styles.goal}>
          <span className={styles.pair}>
            <Gift day={target} choice={0} />
            <Gift day={target} choice={1} />
          </span>
          <span>
            {ready ? (waiting.length === 1 ? `Day ${target} gift unlocked!` : `${waiting.length} gifts unlocked!`) :
              `Next gift on day ${next}`}
            {ready ? <small>Choose one to keep</small> :
              <span className={styles.track}><span style={{ width: `${100 * streak.current_days / next}%` }} /></span>}
          </span>
        </span>
        <span className={styles.cta} data-ready={ready}>{ready ? "Pick a gift" : "View gifts"} <span aria-hidden="true">→</span></span>
      </button>
      {open && <GiftDialog streak={streak} close={() => setOpen(false)} />}
    </>
  );
}

function GiftDialog({ streak, close }: { streak: Streak; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const selectedDay = useRef<HTMLButtonElement>(null);
  const { update } = useStreak();
  const { days, target, waiting } = rewards(streak);
  const [day, setDay] = useState(target);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const owned = streak.gifts[day];
  const locked = day > streak.best_days;
  const wearing = streak.equipped === day;

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  useEffect(() => {
    selectedDay.current?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [day]);

  function selectDay(value: number) {
    setDay(value);
    setChoice(null);
    setMessage("");
  }

  async function save() {
    if (busy || locked || (owned === undefined && choice === null)) return;
    setBusy(true);
    setMessage("");
    const result = await update(owned !== undefined
      ? { p_action: "equip", p_day: wearing ? null : day }
      : { p_action: "claim", p_day: day, p_choice: choice! });
    setBusy(false);
    if (!result) {
      setMessage("Couldn’t save your gift. Try again.");
    } else if (owned === undefined && result.gifts[day] !== choice) {
      setMessage("You already chose this gift on another device.");
    } else {
      setMessage(result.equipped === day ? "Your avatar is wearing it!" : "Back in your collection.");
    }
  }

  return (
    <dialog className={styles.dialog} ref={dialog} aria-labelledby="streak-title"
      onCancel={close} onClick={(event) => { if (event.target === dialog.current) close(); }}>
      <div className={styles.panel}>
        <button className={styles.close} aria-label="Close gifts" onClick={close}>×</button>
        <h2 className={arcade.className} id="streak-title">Streak gifts</h2>
        <p className={styles.stats}>Current {daysLabel(streak.current_days)} · Best {daysLabel(streak.best_days)}</p>
        <div role="group" aria-label="Streak milestones" className={styles.days}>
          {days.map((value) => (
            <button key={value} ref={value === day ? selectedDay : undefined} disabled={busy}
              aria-pressed={value === day} onClick={() => selectDay(value)}
              aria-label={`Day ${value}, ${streak.gifts[value] !== undefined ? "collected" : value <= streak.best_days ? "ready" : "locked"}`}>
              <span>Day</span>{value}
              {streak.gifts[value] !== undefined ? <b>✓</b> : value <= streak.best_days && <b>!</b>}
            </button>
          ))}
        </div>
        <h3>{owned !== undefined ? `Day ${day} · Collected` : locked ? `Reach a ${day}-day streak` : "Pick one to keep"}</h3>
        <p>{owned !== undefined ? "Yours to keep, even after a break." : locked ?
          `${daysLabel(day - streak.current_days)} to go. Here’s what you can choose.` :
          "Your pick is permanent. You can take it off anytime."}</p>
        <div className={styles.options}>
          {owned !== undefined ? (
            <div className={styles.collected}>
              <span><Gift day={day} choice={owned} /></span>
              {gift(day, owned).name}
            </div>
          ) : ([0, 1] as const).map((side) => (
            <button key={side} aria-pressed={choice === side} disabled={locked || busy}
              onClick={() => { setChoice(side); setMessage(""); }}>
              <span><Gift day={day} choice={side} /></span>
              {gift(day, side).name}
            </button>
          ))}
        </div>
        {!locked && (
          <button className={styles.confirm} onClick={save} disabled={busy || (owned === undefined && choice === null)}>
            {busy ? "Saving…" : owned !== undefined ? (wearing ? "Take off" : "Wear gift") :
              choice === null ? "Choose a gift above" : `Keep ${gift(day, choice).name}`}
          </button>
        )}
        <div role="status" className={styles.message}>{message}</div>
        {waiting.length > 0 && !waiting.includes(day) &&
          <button className={styles.another} disabled={busy} onClick={() => selectDay(waiting[0])}>Pick day {waiting[0]} gift →</button>}
        <p className={styles.rules}>Visit daily to keep your streak. A missed day resets the count. Your best streak and unlocked gifts stay. Days start at midnight in Bogotá.</p>
      </div>
    </dialog>
  );
}
