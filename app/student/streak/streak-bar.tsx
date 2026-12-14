import { useEffect, useRef, useState } from "react";
import { Press_Start_2P } from "next/font/google";
import { useStreak } from "./provider";
import { Pixel, PrizeIcon } from "./art";
import { collection, daysLabel, gift, type Choice, type Streak } from "./rewards";
import styles from "./streak.module.css";
import dashboard from "../student-dashboard.module.css";

const arcade = Press_Start_2P({ weight: "400", subsets: ["latin"] });

export function StreakBar({ studentId, showPrizes }: { studentId: string; showPrizes: boolean }) {
  const { streak, failed, update, dismiss } = useStreak();
  const [open, setOpen] = useState<boolean | null>(showPrizes ? true : null);
  if (!streak || studentId !== streak.student_id) {
    return (
      <div className={dashboard.board} role="status">
        {failed ? <button onClick={() => update()}>Couldn’t load your streak. Retry</button> : "Loading your streak…"}
      </div>
    );
  }

  const ready = streak.waiting.length > 0;
  const items = collection(streak.gifts);
  return (
    <>
      <button className={dashboard.board} onClick={() => { dismiss(); setOpen(true); }}
        aria-haspopup="dialog" aria-describedby="visit-streak best-streak" aria-label={ready ? "Open present" : "My prize collection"}>
        <span className={dashboard.boardTitle}>Visit streak</span>
        <span id="visit-streak" className={dashboard.stat}>
          <span><Pixel tile={14} /></span>{daysLabel(streak.current_days)}
        </span>
        <span id="best-streak" className={dashboard.sub}>Best · {daysLabel(streak.best_days)}</span>
        <span className={dashboard.shelf} data-ready={ready}>
          {ready || !items.length ? <>
            <span><PrizeIcon tile={28} /></span>{ready ? "Open present" : "My prizes"}
          </> : items.map(item => (
            <span key={item.id} title={item.name} aria-label={item.name} role="img">
              <PrizeIcon tile={item.tile} />
            </span>
          ))}
          <b aria-hidden="true">›</b>
        </span>
      </button>
      {(open ?? (ready && streak.first_visit)) && <GiftDialog streak={streak} keepOpen={() => setOpen(true)} close={() => setOpen(false)} />}
    </>
  );
}

function GiftDialog({ streak, close, keepOpen }: { streak: Streak; close: () => void; keepOpen: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { update } = useStreak();
  const items = collection(streak.gifts);
  const pending = streak.waiting[0];
  const [phase, setPhase] = useState(pending ? "wrapped" : "browse");
  const [selected, select] = useState(items.at(-1)?.id);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const item = items.find(piece => piece.id === selected);
  const wearing = item && (item.slot === "hand" ? streak.equipped === item.id : streak.worn.includes(item.id));
  const claiming = phase === "choose";
  const won = phase === "won";

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  async function save() {
    if (busy || (claiming && choice === null) || (!claiming && !item)) return;
    setBusy(true);
    setMessage("");
    const result = await update(claiming
      ? { p_action: "claim", p_day: pending, p_choice: choice! }
      : item!.slot === "hand" ? { p_action: "equip", p_day: wearing ? null : item!.id }
      : { p_action: "wear", p_day: item!.id, p_choice: wearing ? 0 : 1 });
    setBusy(false);
    if (!result) {
      setMessage("Couldn’t save. Try again.");
    } else if (claiming) {
      select(pending);
      setChoice(null);
      setPhase("won");
      if (result.gifts[pending] !== choice) setMessage("Your choice from another device was saved first.");
    } else {
      setMessage(wearing ? "Back in your collection." : "Your avatar is wearing it!");
    }
  }

  return (
    <dialog className={styles.dialog} ref={dialog} aria-labelledby="streak-title"
      onCancel={close} onClick={(event) => { if (event.target === dialog.current) close(); }}>
      <div className={styles.panel}>
        <button className={styles.close} aria-label="Close prizes" onClick={close}>×</button>
        <h2 className={arcade.className} id="streak-title" aria-live="polite">
          {phase === "wrapped" ? "Surprise!" : claiming ? "Pick one!" : won ? "It’s yours!" : "My prizes"}
        </h2>
        {phase === "wrapped" ? <>
          <p className={styles.stats}>Your streak earned you a present.</p>
          <button className={styles.open} onClick={() => { keepOpen(); setPhase("choose"); }}>
            <span className={styles.burst}><PrizeIcon tile={28} /></span>
            <strong>Unwrap</strong>
          </button>
        </> : claiming ? <>
          <div className={styles.reveal}><PrizeIcon tile={29} /></div>
          <div className={styles.options}>
            {([0, 1] as const).map(side => {
              const prize = gift(pending, side);
              return (
                <button key={side} aria-pressed={choice === side} disabled={busy}
                  onClick={() => { setChoice(side); setMessage(""); }}>
                  <span><PrizeIcon tile={prize.tile} /></span>{prize.name}
                </button>
              );
            })}
          </div>
          <button className={styles.confirm} onClick={save} disabled={busy || choice === null}>
            {busy ? "Saving…" : choice === null ? "Choose a prize" : "Keep " + gift(pending, choice).name}
          </button>
        </> : <>
          {!won && <div className={styles.grid} role="group" aria-label="Collected prizes">
            {items.map(piece => (
              <button key={piece.id} aria-label={piece.name} title={piece.name} aria-pressed={piece.id === selected}
                disabled={busy} onClick={() => { select(piece.id); setMessage(""); }}>
                <PrizeIcon tile={piece.tile} />
              </button>
            ))}
          </div>}
          {item ? <>
            <div key={item.id} className={won ? styles.burst : styles.preview}>
              <PrizeIcon tile={item.tile} />
            </div>
            <h3>{item.name}</h3>
            {item.slot === "pet" ? <p>Your new friend sits beside you.</p> :
              item.slot === "plant" ? <p>Growing on your café table.</p> :
              <button className={styles.confirm} disabled={busy} onClick={save}>
                {busy ? "Saving…" : wearing ? "Take off" : item.slot === "hand" ? "Hold prize" : "Wear prize"}
              </button>}
          </> : <p>Visit each day to grow your streak.</p>}
          {pending && <button className={styles.another} onClick={() => { setMessage(""); setPhase("wrapped"); }}>Another surprise →</button>}
          {won && <button className={styles.another} onClick={close}>Done</button>}
        </>}
        <div role="status" className={styles.message}>{message}</div>
        <p className={styles.rules}>Miss a full day and your streak resets. You lose one prize per missed day until you return. Your best streak stays.</p>
      </div>
    </dialog>
  );
}
