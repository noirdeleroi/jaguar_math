"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { usePracticeTotals, Crystal } from "../aura";
import { useStudentFrame } from "../cafe-header";
import { arcade } from "../arcade";
import { Board } from "./scene";
import { House, Sprite } from "./art";
import {
  animals,
  canPlace,
  changedTiles,
  crops,
  home,
  houses,
  label,
  milestone,
  names,
  type Island,
  type Offer,
  type Scene,
  type Summary,
  type Tile,
} from "./model";
import s from "./island.module.css";

type Mode = "Care" | "Build" | "Shop" | "Boat";
type Save = (action: string, data?: unknown) => Promise<Island | null>;
const errors: Record<string, string> = {
  low_aura: "You need more Aura. Practice to earn some, then try again.",
  hidden: "Sharing is paused for review.",
  full: "Storage is full.",
  unavailable: "Island access is paused during assessments. Come back after your assessment.",
  stale: "Your island changed or a new day started. Reload before making changes.",
  done: "Already cared for today.",
  nothing: "Nothing needs this right now.",
};

function Start({ save, busy }: { save: Save; busy: boolean }) {
  const [kind, pick] = useState("puppy"),
    [name, rename] = useState(names[0]);
  return (
    <>
      <h2>Make it yours</h2>
      <label>
        Island name
        <select value={name} onChange={(e) => rename(e.target.value)}>
          {names.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <h3>Choose your first companion</h3>
      <div className={s.pets}>
        {animals.map((a) => (
          <button key={a} onClick={() => pick(a)} aria-pressed={kind === a}>
            <Sprite kind={a} />
            {label(a)}
          </button>
        ))}
      </div>
      <p>
        Your tent, garden and first care are free. After today, water all plants for 1 Aura and feed all animals for 1
        Aura. Missed days just pause growth.
      </p>
      <button className={s.primary} disabled={busy} onClick={() => save("start", { name, kind })}>
        Start my island
      </button>
      <small>Private until you share it from the boat.</small>
    </>
  );
}

function Care({ island, save, busy }: { island: Island; save: Save; busy: boolean }) {
  const placed = island.items.filter((t) => t.pos !== null);
  const growing = placed.filter((t) => island.catalog[t.kind].category === "plants" && t.stage < 3);
  const pets = placed.filter((t) => animals.includes(t.kind));
  const ready = placed.filter((t) => crops.includes(t.kind) && t.stage === 3);
  return (
    <>
      <h2>Daily care</h2>
      {(
        [
          ["water", "Water all", island.watered, growing, "plants"],
          ["feed", "Feed all", island.fed, pets, "animals"],
        ] as const
      ).map(([action, title, done, items, group]) => (
        <button key={action} className={s.care} disabled={busy || done || !items.length} onClick={() => save(action)}>
          <Sprite kind={action === "water" ? "sunflower" : (pets[0]?.kind ?? "bunny")} />
          <span>
            {title}
            <small>
              {items.length} {items.length === 1 ? group.slice(0, -1) : group} ·{" "}
              {done ? "Back tomorrow" : items.length ? "Once today" : "Nothing to do"}
            </small>
          </span>
          <b>{done ? "✓ Done" : "1 Aura"}</b>
        </button>
      ))}
      {ready.length > 0 && (
        <button disabled={busy} onClick={() => save("harvest")}>
          Harvest {ready.length} · Free
        </button>
      )}
      <div className={s.stats}>
        <b>Basket · {island.harvests}</b>
        <span>Missed days pause growth.</span>
      </div>
      <h3>Growing on your island</h3>
      <div className={s.list}>
        {[...pets, ...growing, ...ready].map((t) => (
          <div key={t.id} className={s.row}>
            <Sprite kind={t.kind} stage={t.stage} />
            <strong>{label(t.kind)}</strong>
            <small>{milestone(t, island.catalog)}</small>
          </div>
        ))}
      </div>
      <Link href="/student/today" prefetch={false}>
        Practice to earn Aura →
      </Link>
    </>
  );
}

function Shop({
  island,
  save,
  busy,
  balance,
  place,
}: {
  island: Island;
  save: Save;
  busy: boolean;
  balance: number;
  place: (id: string) => void;
}) {
  const [tab, setTab] = useState<Offer["category"]>("plants");
  const [choice, choose] = useState<Offer | null>(null);
  if (choice)
    return (
      <>
        <h2>Confirm purchase</h2>
        <div className={s.preview}>
          {choice.kind === "home" ? <House level={island.house + 1} /> : <Sprite kind={choice.kind} />}
        </div>
        <h3>{choice.kind === "home" ? houses[island.house + 1] : label(choice.kind)}</h3>
        <p>
          {choice.kind === "home"
            ? "Your tent or cabin upgrades in place."
            : "Place it on one tile now or keep it in storage."}
        </p>
        <p>
          {balance >= choice.price
            ? "Balance after purchase · " + (balance - choice.price) + " Aura"
            : "You need " + (choice.price - balance) + " more Aura."}
        </p>
        <button
          className={s.primary}
          disabled={busy || balance < choice.price}
          onClick={async () => {
            const next = await save(choice.kind === "home" ? "upgrade" : "buy", { kind: choice.kind });
            if (!next) return;
            choose(null);
            const added = next.items.find((t) => !island.items.some((old) => old.id === t.id));
            if (added) place(added.id);
          }}
        >
          Buy for {choice.price} Aura
        </button>
        <button disabled={busy} onClick={() => choose(null)}>
          Cancel
        </button>
      </>
    );
  return (
    <>
      <h2>Island shop</h2>
      {island.house < 2 && (
        <button
          className={s.row}
          onClick={() => choose({ kind: "home", category: "decor", days: 0, price: (island.house + 1) * 20 })}
        >
          <House level={island.house + 1} />
          Upgrade to {houses[island.house + 1]} · {(island.house + 1) * 20} Aura
        </button>
      )}
      <div className={s.buttons}>
        {(["plants", "animals", "decor"] as const).map((t) => (
          <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>
            {label(t)}
          </button>
        ))}
      </div>
      <div className={s.list}>
        {Object.values(island.catalog)
          .filter((t) => t.category === tab)
          .sort((a, b) => a.price - b.price)
          .map((t) => (
            <button
              key={t.kind}
              className={s.row}
              aria-label={label(t.kind) + " · " + t.price + " Aura"}
              onClick={() => choose(t)}
            >
              <Sprite kind={t.kind} />
              <span>
                {label(t.kind)}
                {t.days > 0 && <small>{t.days} care days</small>}
              </span>
              <b>{t.price} Aura</b>
            </button>
          ))}
      </div>
      <Link href="/student/today" prefetch={false}>
        Practice to earn Aura →
      </Link>
    </>
  );
}

function Dock({
  island,
  save,
  busy,
  visit,
}: {
  island: Island;
  save: Save;
  busy: boolean;
  visit: (id: string) => void;
}) {
  const [page, turn] = useState(0);
  const [rows, list] = useState<Summary[] | null>(null);
  const [failed, fail] = useState(false);
  const [confirm, ask] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    void createClient()
      .rpc("visit_islands", { p_page: page })
      .abortSignal(AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]))
      .then(({ data, error }) => {
        if (!controller.signal.aborted) {
          list(data);
          fail(!!error);
        }
      });
    return () => controller.abort();
  }, [page]);
  return (
    <>
      <h2>Island ferry</h2>
      <p>
        {island.hidden
          ? "Sharing is paused by a teacher."
          : island.shared
            ? "All signed-in Jaguar Math students can visit. Find your island under " +
              island.name +
              " · " +
              island.id.slice(0, 5) +
              "."
            : "Your island is private. Only you can visit."}
      </p>
      {!island.hidden &&
        (confirm ? (
          <>
            <p>
              All signed-in Jaguar Math students, including students outside your class, can see your layout and
              avatar. Visits are view-only. Teachers can review reports.
            </p>
            <div className={s.buttons}>
              <button
                disabled={busy}
                onClick={async () => {
                  if (await save("share")) ask(false);
                }}
              >
                Confirm sharing
              </button>
              <button disabled={busy} onClick={() => ask(false)}>
                Cancel
              </button>
            </div>
          </>
        ) : (
          <button disabled={busy} onClick={() => (island.shared ? save("private") : ask(true))}>
            {island.shared ? "Make private" : "Share my island"}
          </button>
        ))}
      {island.shared && <button onClick={() => visit(island.id)}>Preview as visitor</button>}
      <h3>Visit shared islands</h3>
      {failed ? (
        <p>Ferry unavailable. Reopen the boat to try again.</p>
      ) : !rows ? (
        <p>Checking the docks…</p>
      ) : (
        <>
          {!rows.length && <p>No shared islands here yet.</p>}
          <div className={s.list}>
            {rows.slice(0, 8).map((r) => (
              <button key={r.id} className={s.row} onClick={() => visit(r.id)}>
                <House level={r.house} />
                {r.name} · {r.id.slice(0, 5)}
                <b>Visit →</b>
              </button>
            ))}
          </div>
          <div className={s.buttons}>
            {page > 0 && (
              <button
                onClick={() => {
                  list(null);
                  turn(page - 1);
                }}
              >
                Previous
              </button>
            )}
            {rows.length > 8 && (
              <button
                onClick={() => {
                  list(null);
                  turn(page + 1);
                }}
              >
                Next
              </button>
            )}
          </div>
        </>
      )}
    </>
  );
}

function Visit({ id, leave, preview }: { id: string; leave: () => void; preview: boolean }) {
  const [scene, show] = useState<Scene | null>(null),
    [failed, fail] = useState(false);
  const [status, say] = useState("Walk around or select an item to inspect it.");
  useEffect(() => {
    const controller = new AbortController();
    let checking = false;
    async function check() {
      if (checking || document.hidden) return;
      checking = true;
      const { data, error } = await createClient()
        .rpc("visit_islands", { p_id: id })
        .abortSignal(AbortSignal.any([controller.signal, AbortSignal.timeout(7000)]));
      checking = false;
      if (controller.signal.aborted) return;
      if (error || !data) {
        show(null);
        fail(true);
        controller.abort();
        return;
      }
      if (!document.hidden) show(data);
    }
    function resume() {
      if (document.hidden) show(null);
      else void check();
    }
    void check();
    const timer = setInterval(check, 20000);
    document.addEventListener("visibilitychange", resume);
    window.addEventListener("focus", check);
    return () => {
      controller.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("focus", check);
    };
  }, [id]);
  return (
    <div className={s.layout}>
      {scene && (
        <Board
          scene={scene}
          onTile={(p, t) => say(t ? label(t.kind) : home(p) ? houses[scene.house] : "Exploring " + scene.name)}
        />
      )}
      <section className={s.panel}>
        <h2>{failed ? "Island unavailable" : scene ? "Visiting " + scene.name : "Setting sail…"}</h2>
        {scene && (
          <>
            <p>View only · {scene.id.slice(0, 5)}</p>
            <p role="status">{status}</p>
          </>
        )}
        <button className={s.primary} onClick={leave}>
          Return home
        </button>
        {!preview && scene && (
          <button
            onClick={async () => {
              if (!window.confirm("Report this layout to a teacher for review?")) return;
              const { error } = await createClient().rpc("visit_islands", { p_id: id, p_report: true });
              say(error ? "Could not send report." : "Reported to teachers.");
            }}
          >
            Report inappropriate layout
          </button>
        )}
      </section>
    </div>
  );
}

export function IslandGame() {
  const [island, setIsland] = useState<Island | null>(null),
    [busy, setBusy] = useState(false);
  const [mode, change] = useState<Mode>("Care"),
    [guest, visit] = useState("");
  const [message, say] = useState(""),
    [problem, warn] = useState("");
  const [history, edit] = useState<Tile[][]>([]),
    [selected, select] = useState("");
  const [zoom, setZoom] = useState(false);
  const { totals, refresh } = usePracticeTotals();
  const { details } = useStudentFrame();
  const [reload, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    void createClient()
      .rpc("my_island")
      .abortSignal(AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]))
      .then(({ data, error }) => {
        if (controller.signal.aborted) return;
        if (error || !data) warn(errors[error?.message ?? ""] ?? "Could not open your island.");
        else {
          setIsland(data);
          warn("");
        }
      });
    return () => controller.abort();
  }, [reload]);
  // Refresh when the school day rolls over. Keep unsaved layouts intact.
  const day = island?.day;
  useEffect(() => {
    if (!day || busy || history.length || guest || problem) return;
    const tomorrow = Date.parse(day + "T00:00:00-05:00") + 86400000;
    const timer = setTimeout(() => retry((n) => n + 1), Math.max(60000, tomorrow - Date.now() + 1000));
    return () => clearTimeout(timer);
  }, [day, busy, history.length, guest, problem, reload]);
  const save: Save = async (action, data = {}) => {
    if (!island || busy) return null;
    setBusy(true);
    warn("");
    say("");
    const result = await createClient()
      .rpc("my_island", { p_action: action, p_data: data, p_revision: island.revision, p_day: island.day })
      .abortSignal(AbortSignal.timeout(12000));
    setBusy(false);
    if (result.error || !result.data) {
      const reason = result.error?.message ?? "";
      if (reason === "unavailable") setIsland(null);
      warn(errors[reason] ?? "Could not confirm the save. Reload to check your island.");
      return null;
    }
    setIsland(result.data);
    refresh();
    say(
      (
        {
          start: "Welcome! Your first watering and feeding are on us.",
          feed: "Everyone has eaten!",
          water: "Your garden grew!",
          harvest: "Harvest added to your basket.",
          buy: "Purchased! Pick a tile or leave it in storage.",
          upgrade: "Home upgraded!",
          layout: "Layout saved.",
          share: "Island shared.",
          private: "Your island is private.",
        } as Record<string, string>
      )[action],
    );
    return result.data;
  };
  function switchMode(next: Mode) {
    if (busy || (history.length && !window.confirm("Discard unsaved layout edits?"))) return;
    change(next);
    edit([]);
    select("");
    say("");
    setZoom(false);
  }
  const items = history.at(-1) ?? island?.items ?? [];
  const picked = items.find((t) => t.id === selected);
  const build = mode === "Build";
  function update(patch: Partial<Tile>) {
    edit([...history, items.map((t) => (t.id === selected ? { ...t, ...patch } : t))]);
  }
  function tile(pos: number, t?: Tile) {
    if (!island?.name || busy) return;
    if (!build) {
      say(t ? label(t.kind) + " · " + milestone(t, island.catalog) : home(pos) ? houses[island.house] : "");
      return;
    }
    if (t) {
      select(t.id);
      say("");
      return;
    }
    if (!picked) {
      say("Select an item first.");
      return;
    }
    if (!canPlace(pos, items, selected)) {
      say("Keep the home and dock path clear.");
      return;
    }
    update({ pos });
    say("Placed. Save when ready.");
  }
  const initial: Tile[] = [
    ["pine", 50],
    ["pine", 60],
    ["apple", 99],
    ["pond", 188],
    ["sunflower", 165],
    ["sunflower", 166],
    ["puppy", 154],
  ].map(([kind, pos]) => ({ id: String(pos), kind: String(kind), pos: Number(pos), flipped: false, stage: 3 }));
  const look = details.data?.avatar;
  return (
    <main className={s.page + " " + arcade.variable}>
      <header className={s.title}>
        <div>
          <small>Jaguar Islands</small>
          <h1>{guest ? "Island visit" : (island?.name ?? "My Island")}</h1>
        </div>
        {!guest && (
          <span>
            <Crystal />
            {totals?.balance ?? "–"} Aura
          </span>
        )}
      </header>
      {guest ? (
        <Visit
          id={guest}
          preview={guest === island?.id}
          leave={() => {
            visit("");
            retry(reload + 1);
          }}
        />
      ) : (
        <div className={s.layout}>
          {island && (
            <div className={s.viewport} data-zoom={build && zoom}>
              <Board
                scene={{ ...island, items: island.name ? items : initial }}
                avatar={look}
                build={build}
                selected={selected}
                onTile={island.name ? tile : undefined}
                onBoat={island.name ? () => switchMode("Boat") : undefined}
              />
            </div>
          )}
          <section className={s.panel} aria-busy={busy}>
            {problem && (
              <div role="alert">
                {problem}{" "}
                <button
                  onClick={() => {
                    if (switchModeUnlessDirty()) {
                      retry(reload + 1);
                      refresh();
                    }
                  }}
                >
                  Reload
                </button>
              </div>
            )}
            {!island ? (
              !problem && <p>Opening your island…</p>
            ) : (
              <>
                {island.name && (
                  <div className={s.buttons}>
                    {(["Care", "Build", "Shop", "Boat"] as const).map((m) => (
                      <button key={m} disabled={busy} aria-pressed={mode === m} onClick={() => switchMode(m)}>
                        {m}
                      </button>
                    ))}
                  </div>
                )}
                {(message || busy) && (
                  <div className={s.status} role="status">
                    {busy ? "Saving…" : message}
                  </div>
                )}
                {!island.name ? (
                  <Start save={save} busy={busy} />
                ) : mode === "Care" ? (
                  <Care island={island} save={save} busy={busy} />
                ) : mode === "Shop" ? (
                  <Shop
                    island={island}
                    save={save}
                    busy={busy}
                    balance={totals?.balance ?? 0}
                    place={(id) => {
                      change("Build");
                      select(id);
                    }}
                  />
                ) : mode === "Boat" ? (
                  <Dock island={island} save={save} busy={busy} visit={visit} />
                ) : (
                  <>
                    <div className={s.stats}>
                      <h2>Build</h2>
                      <button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
                        {zoom ? "Fit island" : "Zoom in"}
                      </button>
                    </div>
                    <p>
                      {picked
                        ? label(picked.kind) + " selected. Tap a free tile to place it."
                        : "Choose an object on the map or from the list."}
                    </p>
                    <select aria-label="Owned items" value={selected} onChange={(e) => select(e.target.value)}>
                      <option value="">Choose item…</option>
                      {items.map((t, n) => (
                        <option key={t.id} value={t.id}>
                          {label(t.kind)} #{n + 1} · {t.pos === null ? "In storage" : "Placed"}
                        </option>
                      ))}
                    </select>
                    <div className={s.buttons}>
                      <button disabled={busy || !picked} onClick={() => update({ flipped: !picked?.flipped })}>
                        Flip
                      </button>
                      <button disabled={busy || picked?.pos == null} onClick={() => update({ pos: null })}>
                        Store
                      </button>
                      <button disabled={busy || !history.length} onClick={() => edit(history.slice(0, -1))}>
                        Undo
                      </button>
                    </div>
                    <button
                      className={s.primary}
                      disabled={busy || !history.length}
                      onClick={async () => {
                        const diff = changedTiles(items, island.items);
                        if (!diff.length || (await save("layout", diff))) {
                          edit([]);
                          select("");
                          change("Care");
                        }
                      }}
                    >
                      Save layout
                    </button>
                    <button disabled={busy} onClick={() => switchMode("Care")}>
                      Cancel
                    </button>
                    <small>
                      Moving and storing are free. Stored plants and animals pause growth. The tent and dock path stay
                      in place.
                    </small>
                  </>
                )}
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );

  function switchModeUnlessDirty() {
    if (history.length && !window.confirm("Discard your draft and reload?")) return false;
    edit([]);
    select("");
    change("Care");
    setIsland(null);
    warn("");
    say("");
    return true;
  }
}
