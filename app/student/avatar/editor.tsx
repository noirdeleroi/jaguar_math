"use client";

import { useEffect, useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { saveAvatar } from "./actions";
import { available, catalog, categories, isShopId, randomAvatar, type Avatar, type Category, type Shop } from "./catalog";
import { ShopPanel } from "./shop";
import { Crystal } from "../practice-progress";
import { Character, ItemPreview } from "./character";
import { useDailyCrowns } from "../crown/use-daily-crowns";
import { useStreak } from "../streak/provider";
import { collection } from "../streak/rewards";
import { PrizeIcon } from "../streak/art";
import styles from "./studio.module.css";

const labels = { animal: "Characters", outfit: "Outfits", hat: "Hats", extra: "Extras" };
const icons = { animal: "jaguar", outfit: "colombia", hat: "santa", extra: "hearts" };

export function Editor({ initial }: { initial: Avatar }) {
  const { crowned } = useDailyCrowns();
  const { streak, update } = useStreak();
  const [category, setCategory] = useState<Category>("animal");
  const [selection, setSelection] = useState<number[] | null>(null);
  const worn = selection ?? streak?.worn ?? [];
  const pieces = collection(streak?.gifts ?? {}).filter(item =>
    item.slot === category || (category === "extra" && item.slot === "watch"));
  const covered = pieces.some(item => item.slot === category && worn.includes(item.id));
  const router = useRouter();
  const [draft, setDraft] = useState(initial);
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);
  const changed = selection !== null || categories.some((key) => draft[key] !== initial[key]);
  const [shop, setShop] = useState<Shop | null>(null);
  const [shopping, setShopping] = useState(false);
  const [shopError, setShopError] = useState(false);
  const [reload, setReload] = useState(0);
  const [notice, setNotice] = useState("");
  const owned = shop?.owned ?? Object.values(initial).filter(isShopId);
  const items = Object.entries(catalog[category]).filter(([id]) => !isShopId(id) || owned.includes(id));

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const { data, error } = await createClient().rpc("my_avatar_shop").abortSignal(AbortSignal.timeout(12000));
        if (error || !data) throw error;
        if (active) {
          setShop(data);
          setShopError(false);
        }
      } catch {
        if (active) setShopError(true);
      }
    }
    void load();
    return () => { active = false; };
  }, [reload]);

  function change(next: Avatar) {
    setFailed(false);
    setNotice("");
    setDraft(next);
  }

  function cycle(direction: number) {
    const animals = available("animal", owned);
    const index = (animals.indexOf(draft.animal) + direction + animals.length) % animals.length;
    change({ ...draft, animal: animals[index] });
  }

  function save() {
    startTransition(async () => {
      setFailed(false);
      try {
        if (!changed || await saveAvatar(draft, selection)) {
          if (selection) await update();
          router.replace("/student");
          return;
        }
      } catch {
        // Preserve the draft on network failures so students can retry.
      }
      setFailed(true);
    });
  }

  if (shopping && shop) return (
    <ShopPanel shop={shop} draft={draft} worn={worn} crowned={crowned}
      refresh={() => setReload(n => n + 1)} close={() => setShopping(false)}
      apply={(item, next, nextWorn) => {
        setShop(next);
        setShopping(false);
        setCategory(item.category);
        if (nextWorn.length !== worn.length) setSelection(nextWorn);
        change({ ...draft, [item.category]: item.id });
        if (!owned.includes(item.id)) setNotice(`${item.name} unlocked! Save your avatar to wear it.`);
      }} />
  );

  return (
    <fieldset className={styles.studio} disabled={pending} aria-label="Customize your avatar">
      <div className={styles.preview}>
        <div className={styles.scene}>
          <div className={styles.hero} key={draft.animal}>
            <Character avatar={draft} crowned={crowned && category !== "hat"} inventory={streak && { ...streak, worn }} />
          </div>
        </div>
        <div className={styles.name}>
          <button aria-label="Previous character" onClick={() => cycle(-1)}>◀</button>
          <span aria-live="polite">
            {catalog.animal[draft.animal]}
            <span className="sr-only">, outfit {catalog.outfit[draft.outfit]}, hat {crowned && category !== "hat" ? "Daily crown" : catalog.hat[draft.hat]}, extra {catalog.extra[draft.extra]}</span>
          </span>
          <button aria-label="Next character" onClick={() => cycle(1)}>▶</button>
        </div>
        {crowned && (
          <div className={styles.crownNote} role="status">
            {category === "hat" ? "Hat preview · Your crown stays while you lead." : "Daily crown · Your hat returns when the crown moves."}
          </div>
        )}
      </div>

      <div className={styles.wardrobe}>
        <div className={styles.shopBar}>
          <button onClick={() => shop ? setShopping(true) : setReload(n => n + 1)} disabled={!shop && !shopError}>
            <span><ItemPreview category="animal" id="princess" /></span>
            <span><ItemPreview category="animal" id="dragon" /></span>
            {shop || !shopError ? "Aura shop" : "Retry shop"} →
          </button>
          <span>{streak ? `${streak.current_days}-day streak` : "Streak …"}</span>
          <span><Crystal /> {shop?.balance ?? "–"} Aura</span>
        </div>
        {notice && <div className={styles.crownNote} role="status">{notice}</div>}
        <div className={styles.tabs} role="group" aria-label="Category">
          {categories.map((key) => (
            <button key={key} aria-pressed={category === key} onClick={() => setCategory(key)}>
              <span><ItemPreview category={key} id={icons[key]} /></span>
              {labels[key]}
            </button>
          ))}
        </div>
        <div className={styles.grid} role="group" aria-label={labels[category]}>
          {pieces.map(item => (
            <button key={item.id} aria-pressed={worn.includes(item.id)}
              onClick={() => setSelection(worn.includes(item.id) ? worn.filter(id => id !== item.id) : [...worn, item.id])}>
              <span className={styles.item}><PrizeIcon tile={item.tile} /></span>
              {item.name}
              {worn.includes(item.id) && <span className={styles.check} aria-hidden="true">✓</span>}
            </button>
          ))}
          {items.map(([id, label]) => (
            <button key={id} aria-pressed={!covered && draft[category] === id} onClick={() => {
              if (covered) setSelection(worn.filter(key => !pieces.some(item => item.slot === category && item.id === key)));
              change({ ...draft, [category]: id });
            }}>
              <span className={styles.item}>
                {id === "none" ? <span className={styles.none} aria-hidden="true" /> : <ItemPreview category={category} id={id} />}
              </span>
              {label}
              {!covered && draft[category] === id && <span className={styles.check} aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
        <div className={styles.actions}>
          <button onClick={() => change(randomAvatar(owned))}>
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
              <path fillRule="evenodd" d="M2 1h12v1h1v12h-1v1H2v-1H1V2h1zM3 3v2h2V3zm8 0v2h2V3zM7 7v2h2V7zm-4 4v2h2v-2zm8 0v2h2v-2z" />
            </svg>
            Randomize
          </button>
          <button onClick={() => { setSelection(null); change(initial); }} disabled={!changed}>Reset</button>
          <button onClick={save} className={styles.save}>
            <svg aria-hidden="true" viewBox="0 0 12 10" fill="currentColor">
              <path d="M0 4h2v2h2V4h2V2h2V0h3v3H9v2H7v2H5v2H3V8H2V7H0z" />
            </svg>
            {pending ? "Saving…" : "Save avatar"}
          </button>
        </div>
        {failed && <p role="alert">Couldn’t save your avatar. Please try again.</p>}
      </div>
    </fieldset>
  );
}
