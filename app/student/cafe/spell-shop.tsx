import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Crystal } from "../practice-progress";
import { spells, type CafeRoom, type Spell, type Student } from "./room";
import { SpellArt } from "./spell-art";
import s from "./spells.module.css";

const clearPrice = 2;
const kinds = Object.keys(spells) as Spell[];
const startingPrice = Math.min(...kinds.map(id => spells[id].price));

function when(iso: string) {
  return new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

export function ShopBar({ room, me, open }: {
  room: CafeRoom;
  me?: Student;
  open: (seat: string) => void;
}) {
  const active = me?.magic?.active;
  return (
    <>
      <button className={s.shopButton} onClick={() => open("")} aria-haspopup="dialog">
        <SpellArt kind="wand" /> Spell shop <span><Crystal />{room.balance} Aura</span>
      </button>
      {me && active && (
        <button className={s.mine} onClick={() => open(me.seat)} aria-haspopup="dialog">
          <SpellArt kind={active.kind} /> My spell · {spells[active.kind].name} ›
        </button>
      )}
    </>
  );
}

export function TableMagic({ student, open }: { student: Student; open: () => void }) {
  const { me, magic } = student;
  if (!magic && me) return null;
  if (!magic) return (
    <button className={s.invite} type="button" onClick={open} aria-haspopup="dialog">
      <SpellArt kind="wand" /> Cast a spell · from {startingPrice} Aura
    </button>
  );
  const { active } = magic;
  return (
    <div className={s.effect}>
      {active ? <>
        <strong><SpellArt kind={active.kind} />{spells[active.kind].name}</strong>
        <p>Fades {when(active.endsAt)}</p>
        {me && <button className={s.invite} onClick={open}>Clear spell · {clearPrice} Aura</button>}
      </> : <strong>Protected until {when(magic.protectedUntil)}</strong>}
    </div>
  );
}

const failures: Record<string, string> = {
  low_aura: "You need a little more Aura. Solve a few questions and come back!",
  protected: "Another spell got there first. This table is protected. You kept your Aura.",
  no_spell: "That spell is already gone. You kept your Aura.",
  unavailable: "That table is no longer available.",
};

type Props = {
  room: CafeRoom;
  seats: Student[];
  initial: string;
  close: () => void;
  refresh: (updated?: CafeRoom) => void;
  font: string;
};

export function SpellShop({ room, seats, initial, close, refresh, font }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [seat, choose] = useState(initial);
  const [kind, pick] = useState<Spell>("cloud");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState("");
  const target = seats.find(student => student.seat === seat);
  const mine = target?.me;
  const active = target?.magic?.active;
  const peers = seats.filter(student => !student.me);
  const cost = mine ? clearPrice : spells[kind].price;
  const short = cost - room.balance;
  const allowed = target && (mine ? Boolean(active) : !target.magic);

  useEffect(() => {
    const panel = dialog.current!;
    panel.showModal();
    return () => panel.close();
  }, []);

  async function checkout() {
    if (busy || !allowed || short > 0 || receipt) return;
    setBusy(true);
    setError("");
    try {
      const { data, error } = await createClient().rpc("use_cafe_spell", {
        p_class_id: room.room, p_seat: seat, p_spell: mine ? "clear" : kind,
        p_effect: mine ? active?.id : null,
      }).abortSignal(AbortSignal.timeout(15000));
      if (error || !data) {
        setError(failures[error?.message ?? ""] ?? "Couldn’t confirm that purchase. Check your table and balance before trying again.");
        refresh();
        return;
      }
      refresh(data);
      setReceipt(mine ? "Poof! Your spell is gone." : target.name + " got " + spells[kind].name.replace(/!$/, "") + "!");
    } catch {
      setError("Connection lost. Check your table and balance before trying again.");
      refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog ref={dialog} className={s.shop} aria-labelledby="shop-title"
      onCancel={event => { if (busy) event.preventDefault(); else close(); }}
      onClick={event => { if (!busy && event.target === dialog.current) close(); }}>
      <div>
        <header>
          <button className={s.close} aria-label="Close spell shop" disabled={busy} onClick={close}>×</button>
          <h2 id="shop-title" className={font}>{mine ? "My spell" : "Spell shop"}</h2>
          <div className={s.wallet}><Crystal />{room.balance} Aura available</div>
          <p>{room.earned} earned · Your badges stay yours.</p>
        </header>
        <section>
          {receipt ? (
            <div className={s.result} role="status">
              <SpellArt kind={mine ? "wand" : kind} />
              <h3>{receipt}</h3>
              {target?.magic && <p>{mine ? "Protected until " + when(target.magic.protectedUntil)
                : active && "Fades " + when(active.endsAt)}</p>}
              <button onClick={close} className={s.buy}>Back to café</button>
            </div>
          ) : <>
            {mine ? (
              <div className={s.result}>
                {active && target.magic ? <>
                  <SpellArt kind={active.kind} />
                  <h3>{spells[active.kind].name}</h3>
                  <p>{spells[active.kind].note}</p>
                  <p>It fades for free on {when(active.endsAt)}. Clear it now and your table stays protected until {when(target.magic.protectedUntil)}.</p>
                </> : <p>All clear! No spell to remove.</p>}
              </div>
            ) : <>
              <p>Pick a spell · Lasts 7 days</p>
              <div className={s.choices} role="group" aria-label="Spells">
                {kinds.map(id => (
                  <button key={id} data-spell={id} aria-pressed={kind === id} disabled={busy} onClick={() => { pick(id); setError(""); }}>
                    <SpellArt kind={id} /><span>{spells[id].name}<small>{spells[id].price} Aura</small></span>
                  </button>
                ))}
              </div>
              <p className={s.description} aria-live="polite">{spells[kind].note}</p>
              <label>Classmate
                <select value={target ? seat : ""} disabled={busy} onChange={event => { choose(event.target.value); setError(""); }}>
                  <option value="">Choose a table…</option>
                  {peers.map(peer => (
                    <option key={peer.seat} value={peer.seat} disabled={Boolean(peer.magic)}>
                      {peer.name}{peer.magic ? " · Protected" : ""}
                    </option>
                  ))}
                </select>
              </label>
              {target?.magic ? <p>This table is protected. Pick another classmate.</p> :
                !peers.some(peer => !peer.magic) ? <p>No open tables right now. Try again later.</p> :
                <p>They can clear it for {clearPrice} Aura. One spell per table every 8 days.</p>}
            </>}
            {short > 0 && <p className={s.short}>{short} more Aura needed. <Link href="/student/practice">Practice →</Link></p>}
            {error && <p className={s.error} role="alert">{error}</p>}
            <button className={s.buy} type="button" disabled={busy || !allowed || short > 0} onClick={checkout}>
              {busy ? "Working magic…" : mine ? `Clear spell · ${cost} Aura`
                : `Cast ${spells[kind].name}${target ? " on " + target.name : ""} · ${cost} Aura`}
            </button>
          </>}
        </section>
      </div>
    </dialog>
  );
}
