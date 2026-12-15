"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStudentFrame } from "../cafe-header";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { AvatarSprite } from "../avatar/character";
import { MenuIcon } from "../menu-icon";
import { isAvatar, starter } from "../avatar/catalog";
import { Pixel, PrizeIcon } from "../streak/art";
import { cafePrizes, collection, daysLabel } from "../streak/rewards";
import { useStreak } from "../streak/provider";
import type { Streak } from "../streak/rewards";
import { TeacherPowers } from "../../teacher/cafe/powers";
import { PrizeArt } from "./prize-art";
import { FlowingHearts, SpellArt } from "./spell-art";
import { Scenery } from "./scenery";
import { GildedDesk, Laurels } from "./table-art";
import type { CafePeriod } from "./time";
import { ShopBar, SpellShop, TableMagic } from "./spell-shop";
import magic from "./spells.module.css";
import { spells, seating, teacherPrizes, type Student, type CafeRoom } from "./room";
import s from "./cafe.module.css";

function Music() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  async function toggle() {
    const track = audio.current;
    if (!track) return;
    if (!track.paused) {
      track.muted = true;
      track.pause();
      return;
    }
    setFailed(false);
    track.muted = false;
    track.volume = 0.5;
    try {
      await track.play();
    } catch {
      if (track.error) setFailed(true);
    }
  }

  return (
    <div>
      <audio ref={audio} loop muted={!playing} preload="none" src="/cafe/valle.mp3"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" onClick={toggle} aria-pressed={playing} aria-label="Café music">
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 20 20" fill="currentColor">
          <path d="M6 3h5V2h6v13h-1v1h-4v-1h-1v-3h1v-1h3V6h-4v1H8v10H7v1H3v-1H2v-3h1v-1h3Z" />
        </svg>
        <span>Music</span> {failed ? "Retry" : playing ? "On" : "Off"}
      </button>
    </div>
  );
}

function Portrait({ student }: { student: Student }) {
  const avatar = isAvatar(student.avatar) ? student.avatar : starter;
  return (
    <span className={s.portrait} data-spell={student.magic?.active?.kind}>
      <AvatarSprite avatar={avatar} inventory={student} royal={student.crowned} crowned={false} />
      {student.crowned && <span className={s.crown} aria-hidden="true" />}
      {student.magic?.active?.kind === "love" ? <FlowingHearts /> : student.magic?.active && <span className={magic.floating} data-royal={student.crowned}>
        <SpellArt kind={student.magic.active.kind} />
      </span>}
    </span>
  );
}

function Table({ student, place, open }: { student: Student; place: number; open: () => void }) {
  const { name, online, me, crowned } = student;
  const { desk, pet, shelf } = cafePrizes(student, crowned);
  const prize = student.prizes[0]?.kind;
  const title = [name, me && "You", online ? "Online" : "Offline", crowned && "Daily crown",
    student.magic?.active && spells[student.magic.active.kind].name,
    prize && teacherPrizes[prize].name,
    `${student.streak}-day streak`, `${student.today} solved today`].filter(Boolean).join(" · ");
  return (
    <button className={s.table} type="button" aria-label={title} title={title}
      onClick={open} data-me={me} data-champion={crowned} data-place={place} aria-haspopup="dialog">
      {place === 1 && <Laurels />}
      <span className={s.chair} />
      <Portrait student={student} />
      {prize && <span className={s.award} title={teacherPrizes[prize].name}><PrizeArt kind={prize} /></span>}
      <span className={s.desk}>
        {place <= 4 && <GildedDesk />}
        {desk.map(item => (
          <span key={item.id} title={item.name}>
            <PrizeIcon tile={item.tile} />
          </span>
        ))}
      </span>
      {pet && <span className={s.pet} title={pet.name}><PrizeIcon tile={pet.tile} /></span>}
      {shelf.length > 0 && <span className={s.shelf}>
        {shelf.map(item => <span key={item.id} title={item.name}><PrizeIcon tile={item.tile} /></span>)}
      </span>}
      <span className={s.plate}>
        <i className={s.dot} data-online={online} /><b>{name}</b>{me && <small>You</small>}
      </span>
    </button>
  );
}

function Profile({ student, seats, close, shop, teacherRoom, refresh }: {
  student: Student; seats: Student[]; close: () => void; shop: () => void;
  teacherRoom?: string; refresh: (updated?: CafeRoom) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { name, gifts, streak, crowned, online } = student;
  useEffect(() => {
    const panel = dialog.current!;
    panel.showModal();
    return () => panel.close();
  }, []);
  return (
    <dialog className={s.profile} ref={dialog} onCancel={close} aria-labelledby="student-name"
      onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div>
        <div className={s.hero} data-magic={Boolean(student.magic?.active)}>
          <Portrait student={student} />
          <button type="button" aria-label="Close" onClick={close}>×</button>
        </div>
        <section>
          <h2 id="student-name">{name}</h2>
          <div className={s.status}>
            <i className={s.dot} data-online={online} />{online ? "Online" : "Offline"}
            {crowned && <strong>Daily crown</strong>}
          </div>
          {teacherRoom
            ? <TeacherPowers room={teacherRoom} student={student} refresh={refresh} />
            : <TableMagic student={student} open={shop} />}
          {student.prizes.length > 0 && <div className={s.collection}>
            <h3>Teacher prizes</h3>
            <ul>
              {student.prizes.map(({ kind, count }) => (
                <li key={kind} title={teacherPrizes[kind].note}>
                  <span><PrizeArt kind={kind} /></span>
                  {teacherPrizes[kind].name}{count > 1 && " ×" + count}
                </li>
              ))}
            </ul>
          </div>}
          <div className={s.streak}>
            <span><Pixel tile={14} /></span> Visit streak <strong>{daysLabel(streak)}</strong>
          </div>
          <h3>Problems solved</h3>
          {(["today", "week"] as const).map(period => {
            const high = Math.max(1, ...seats.map(peer => peer[period]));
            return (
              <div key={period} className={s.stat}>
                {period === "today" ? "Today" : "This week"} <strong>{student[period]}</strong>
                <div aria-hidden="true"><span style={{ width: student[period] / high * 100 + "%" }} /></div>
              </div>
            );
          })}
          <p>A full bar marks the class high for that period. The week starts Monday in Bogotá.</p>
          {Object.keys(gifts).length > 0 && <>
            <h3>Streak gifts</h3>
            <ul>
              {collection(gifts).map(item => (
                <li key={item.id}>
                  <span><PrizeIcon tile={item.tile} /></span>
                  {item.name}
                </li>
              ))}
            </ul>
          </>}
        </section>
      </div>
    </dialog>
  );
}

type RoomProps = {
  titleFont: string; initialPeriod: CafePeriod; initialRoom: string | null; showMyTable?: boolean;
};

export function Cafe(props: RoomProps) {
  const { streak } = useStreak();
  const { cafeReturn } = useStudentFrame();
  return <CafeRoomView {...props} streak={streak} cafeReturn={cafeReturn} />;
}

export function CafeRoomView({ titleFont, initialPeriod, initialRoom, showMyTable = false, teacher = false, streak, cafeReturn }: RoomProps & {
  teacher?: boolean; streak?: Streak | null; cafeReturn?: string | null;
}) {
  const router = useRouter();
  const [room, setRoom] = useState<CafeRoom | null>(null);
  const [request, setRequest] = useState({ id: initialRoom });
  const openOnArrival = useRef(showMyTable);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [shop, setShop] = useState<string | null>(null);

  function openShop(seat: string) {
    setSelected(null);
    setShop(seat);
  }

  function refresh(updated?: CafeRoom) {
    if (updated) setRoom(updated);
    // Cancel the previous poll so its older snapshot cannot undo a purchase.
    setRequest({ id: updated?.room ?? room?.room ?? null });
  }

  useEffect(() => {
    let active = true, pending = false;
    let last = 0;
    async function load() {
      if (document.hidden || pending || (last && Date.now() - last < 10000)) return;
      last = Date.now();
      pending = true;
      try {
        const { data, error } = await createClient().rpc("my_cafe_shop", { p_class_id: request.id })
          .abortSignal(AbortSignal.timeout(12000));
        if (!teacher && active && request.id && error?.code === "42501") {
          // A stored notification can outlive membership of its classroom.
          openOnArrival.current = false;
          enter(null);
          return;
        }
        if (error || !data) throw new Error("Class unavailable");
        if (active) {
          setRoom(data);
          setFailed(false);
          if (openOnArrival.current) {
            openOnArrival.current = false;
            setSelected((data as CafeRoom).seats.find(student => student.me)?.seat ?? null);
          }
        }
      } catch {
        if (active) {
          setSelected(null);
          setShop(null);
          setRoom(null);
          setFailed(true);
        }
      } finally {
        pending = false;
      }
    }
    void load();
    const interval = setInterval(load, 35000 + Math.random() * 10000);
    document.addEventListener("visibilitychange", load);
    window.addEventListener("online", load);
    return () => {
      active = false;
      clearInterval(interval);
      document.removeEventListener("visibilitychange", load);
      window.removeEventListener("online", load);
    };
  }, [request, teacher]);

  function enter(id: string | null) {
    setSelected(null);
    setShop(null);
    setRoom(null);
    setFailed(false);
    setRequest({ id });
  }

  // Refresh at server-defined expiry boundaries between regular polls.
  useEffect(() => {
    if (!room?.room) return;
    const next = Math.min(...Object.values(room.effects).map(effect =>
      Date.parse(effect.active?.endsAt ?? effect.protectedUntil)));
    if (!Number.isFinite(next)) return;
    const timer = setTimeout(() => setRequest({ id: room.room }), Math.max(500, next - Date.parse(room.asOf)));
    return () => clearTimeout(timer);
  }, [room]);

  const seats = (room?.seats ?? []).map(seat => ({
    ...seat,
    magic: room?.effects[seat.seat],
    ...(seat.me && streak ? {
      streak: streak.current_days, gifts: streak.gifts, worn: streak.worn, equipped: streak.equipped,
    } : {}),
  }));
  const tables = seating(seats).map((student, index) => (
    <Table key={student.seat} student={student} place={index + 1} open={() => setSelected(student.seat)} />
  ));
  const guest = seats.find(student => student.seat === selected);
  return (
    <main className={s.cafe}>
      <header className={s.header}>
        <Link href={teacher ? "/teacher" : cafeReturn ?? "/student"} prefetch={false} data-session={!!cafeReturn} aria-label={cafeReturn ? "Back to practice session" : "Dashboard"}>
          <b>←</b><span>{cafeReturn ? "Session" : "Dashboard"}</span>
        </Link>
        <h1 className={titleFont}><span><Pixel tile={0} /></span>Café Jaguar</h1>
        <Music />
      </header>
      <div className={s.window}>
        <Scenery initialPeriod={initialPeriod} />
        <div className={s.sign}>
          {room?.room ? <>
            {room.rooms.length > 1 ? (
              <select aria-label="Class" value={room.room} onChange={event => teacher
                ? router.push("/teacher/cafe?class=" + event.target.value) : enter(event.target.value)}>
                {room.rooms.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
              </select>
            ) : <strong>{room.rooms[0].name}</strong>}
            <span><i className={s.dot} data-online="true" />{seats.filter(student => student.online).length} / {seats.length} online</span>
          </> : <span role="status">{failed ? "Café unavailable" : room ? "No class yet" : "Setting the tables…"}</span>}
        </div>
      </div>
      <div className={magic.bar}>
        {teacher ? <div className={s.guide}>
          <SpellArt kind="wand" />
          <div><strong>Teacher powers</strong>
            <span>Pick a table to give Aura, cast spells or award prizes.</span></div>
        </div> : <>
        <Link href="/student/practice" prefetch={false} className={magic.practice}>
          <MenuIcon name="practice" /> Practice
          <svg aria-hidden="true" viewBox="0 0 10 10" width="15" fill="currentColor">
            <path d="M3 0h2v2h2v2h2v2H7v2H5v2H3V8h2V6H0V4h5V2H3z" />
          </svg>
        </Link>
        {room?.room && <ShopBar room={room} me={seats.find(student => student.me)} open={openShop} />}
        </>}
      </div>
      {failed && <button className={s.retry} type="button" onClick={() => enter(teacher ? request.id : null)}>Try again</button>}
      {teacher && room && !tables.length && <p className={s.hint}>{room.room ? "No students in this class yet." : "Create a class to open a café."}</p>}
      {room && !room.room ? (
        !teacher && <p className={s.hint}>Your table will be ready when you join a class.</p>
      ) : room && (
        <div className={s.floor}>
          <div className={s.featured}>{tables[0]}</div>
          {tables.length > 1 && <div className={s.featured}>{tables.slice(1, 4)}</div>}
          {tables.length > 4 && <div className={s.tables}>{tables.slice(4)}</div>}
        </div>
      )}
      {guest && <Profile student={guest}
        teacherRoom={teacher ? room?.room ?? undefined : undefined} refresh={refresh}
        seats={seats} close={() => setSelected(null)} shop={() => openShop(guest.seat)} />}
      {!teacher && room?.room && shop !== null && <SpellShop room={room} seats={seats} initial={shop}
        font={titleFont} close={() => setShop(null)} refresh={refresh} />}
    </main>
  );
}
