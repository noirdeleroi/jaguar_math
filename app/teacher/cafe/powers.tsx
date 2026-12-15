import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Crystal } from "@/app/student/practice-progress";
import { SpellArt } from "@/app/student/cafe/spell-art";
import { PrizeArt } from "@/app/student/cafe/prize-art";
import { spells, teacherPrizes, type CafeRoom, type Spell, type Student, type TeacherPrize } from "@/app/student/cafe/room";
import s from "./powers.module.css";

const tabs = ["Aura", "Spells", "Prizes"] as const;
const kinds = Object.keys(spells) as Spell[];
const prizes = Object.keys(teacherPrizes) as TeacherPrize[];

export function TeacherPowers({ room, student, refresh }: {
  room: string; student: Student; refresh: (room?: CafeRoom) => void;
}) {
  const [tab, setTab] = useState<typeof tabs[number]>("Aura");
  const [amount, setAmount] = useState("25");
  const [spell, setSpell] = useState<Spell>("sun");
  const [prize, setPrize] = useState<TeacherPrize>("ship");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const retry = useRef<{ key: string; id: string } | null>(null);
  const active = student.magic?.active;
  const valid = /^\d+$/.test(amount) && Number(amount) > 0 && Number(amount) <= 2147483647;
  const action = tab === "Aura" ? "aura" : tab === "Spells" ? spell : prize;
  const label = tab === "Aura" ? (valid ? Number(amount) + " Aura" : "Aura")
    : tab === "Spells" ? spells[spell].name : teacherPrizes[prize].name;

  async function send(clear = false) {
    if (busy) return;
    setBusy(true);
    setMessage("");
    const key = JSON.stringify([room, student.seat, clear ? "clear" : action, tab === "Aura" ? Number(amount) : null]);
    if (retry.current?.key !== key) retry.current = { key, id: crypto.randomUUID() };
    try {
      const { data, error } = await createClient().rpc("teacher_cafe_action", {
        p_class_id: room, p_seat: student.seat, p_action: clear ? "clear" : action,
        p_amount: tab === "Aura" ? Number(amount) : null,
        p_request: retry.current.id, p_effect: active?.id ?? null,
      }).abortSignal(AbortSignal.timeout(15000));
      if (error?.message === "spell_changed") {
        setMessage("The spell changed. Check the table and try again.");
        refresh();
      } else if (error?.code === "42501") {
        setMessage("This table is no longer available.");
      } else if (error || !data) {
        throw new Error("Unconfirmed");
      } else {
        retry.current = null;
        refresh(data);
        setMessage(clear ? "Spell cleared." : label + " sent to " + student.name + "!");
      }
    } catch {
      setMessage("Couldn’t confirm delivery. Check the table or retry.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <fieldset className={s.panel} disabled={busy} aria-label="Teacher powers">
      <div className={s.tabs}>
        {tabs.map(item => <button key={item} type="button" aria-pressed={tab === item}
          onClick={() => { setTab(item); setMessage(""); }}>{item}</button>)}
      </div>
      {tab === "Aura" && <>
        <div className={s.amount}>
          {[10, 25, 50].map(n => <button type="button" key={n} aria-pressed={amount === String(n)}
            onClick={() => { setAmount(String(n)); setMessage(""); }}>+{n}</button>)}
          <input aria-label="Aura amount" inputMode="numeric" value={amount} placeholder="Custom"
            onChange={event => { setAmount(event.target.value); setMessage(""); }} />
        </div>
        <p>{valid ? "Unlimited gifts. Students can spend Aura in either shop." : "Enter a positive whole number up to 2,147,483,647."}</p>
      </>}
      {tab === "Spells" && <>
        {active && <div className={s.current}>{spells[active.kind].name} is active
          <button type="button" onClick={() => send(true)}>Clear spell</button></div>}
        <div className={s.options}>
          {kinds.map(id => <button type="button" key={id} aria-pressed={spell === id}
            onClick={() => { setSpell(id); setMessage(""); }}>
            <SpellArt kind={id} />{spells[id].name}
          </button>)}
        </div>
        <p>Lasts 7 days. Teacher spells cost nothing and bypass protection.</p>
      </>}
      {tab === "Prizes" && <>
        <div className={s.prizes}>
          {prizes.map(id => <button type="button" key={id} aria-pressed={prize === id}
            onClick={() => { setPrize(id); setMessage(""); }}>
            <PrizeArt kind={id} />{teacherPrizes[id].name}
          </button>)}
        </div>
        <p>{teacherPrizes[prize].note} Yours to give, theirs to keep.</p>
      </>}
      <button className={s.send} type="button" disabled={tab === "Aura" && !valid} onClick={() => send()}>
        {tab === "Aura" && <Crystal />}
        {busy ? "Sending…" : (tab === "Spells" ? active ? "Replace with " : "Cast " : "Give ") + label}
      </button>
      <div role="status">{message}</div>
    </fieldset>
  );
}
