import { useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/client";
import { Crystal, usePracticeTotals } from "../aura";
import { useStreak } from "../streak/provider";
import { collection } from "../streak/rewards";
import { shopItems, type Avatar, type Shop } from "./catalog";
import { Character, ItemPreview } from "./character";
import s from "./studio.module.css";

type ShopItem = typeof shopItems[number];

export function ShopPanel({ shop, draft, worn, crowned, close, apply, refresh }: {
  shop: Shop;
  draft: Avatar;
  worn: number[];
  crowned: boolean;
  close: () => void;
  apply: (item: ShopItem, next: Shop, worn: number[]) => void;
  refresh: () => void;
}) {
  const { streak, failed, update } = useStreak();
  const { refresh: refreshAura } = usePracticeTotals();
  const [item, select] = useState(shopItems[0]);
  const [busy, start] = useTransition();
  const [error, setError] = useState("");
  const owned = shop.owned.includes(item.id);
  const { days, price } = shop.offers[item.id];
  const short = Math.max(0, price - shop.balance);
  const remaining = Math.max(0, days - (streak?.current_days ?? 0));
  const missing = [
    remaining && `${remaining} more day${remaining === 1 ? "" : "s"}`,
    short && `${short} more Aura`,
  ].filter(Boolean).join(" + ");
  const preview = { ...draft, [item.category]: item.id };
  const remove = collection(streak?.gifts ?? {}).filter(g => g.slot === item.category);
  const previewWorn = worn.filter(id => !remove.some(g => g.id === id));

  function unlock() {
    if (owned) return apply(item, shop, previewWorn);
    setError("");
    start(async () => {
      try {
        const { data, error } = await createClient().rpc("buy_avatar_item", { p_item: item.id })
          .abortSignal(AbortSignal.timeout(12000));
        if (!error && data) return apply(item, data, previewWorn);
        if (error?.message === "short_streak") {
          await update();
          setError("Check your current streak and try again.");
        } else if (error?.message === "low_aura") {
          setError("Your Aura balance changed. Check the new balance.");
        } else throw error;
      } catch {
        setError("Couldn’t confirm your unlock. Retrying won’t charge you twice.");
      } finally {
        refreshAura();
      }
      refresh();
    });
  }

  return (
    <fieldset className={s.studio} disabled={busy} aria-label="Aura shop">
      <div className={s.preview}>
        <div className={s.scene}>
          <div className={s.hero} key={item.id}>
            <Character avatar={preview} crowned={crowned && item.category !== "hat"}
              inventory={streak && { ...streak, worn: previewWorn }} />
          </div>
        </div>
        <div className={s.checkout} aria-live="polite">
          <strong>{item.name}</strong>
          <span>{owned ? "In your wardrobe" : `${days}-day streak + ${price} Aura`}</span>
          {crowned && item.category === "hat" && <span>Your daily crown takes priority.</span>}
          {!streak && failed ? <button onClick={() => void update()}>Retry streak</button> :
            <button disabled={!streak || (!owned && !!missing)} onClick={unlock}>
              {busy ? "Unlocking…" : !streak ? "Checking streak…" : owned ? "Wear in studio" :
                missing || `Unlock for ${price} Aura`}
            </button>}
          {error && <span role="alert">{error}</span>}
        </div>
      </div>
      <div className={s.wardrobe}>
        <div className={s.shopBar}>
          <button onClick={close}>← Wardrobe</button>
          <span>{streak ? `${streak.current_days}-day streak` : "Streak …"}</span>
          <span><Crystal /> {shop.balance} Aura</span>
        </div>
        <div className={`${s.grid} ${s.offers}`} role="group" aria-label="Try on items">
          {shopItems.map(option => {
            const offer = shop.offers[option.id];
            const kept = shop.owned.includes(option.id);
            return (
              <button key={option.id} aria-pressed={option.id === item.id}
                aria-label={`${option.name}, ${kept ? "owned" : offer.days + "-day streak and " + offer.price + " Aura"}`}
                onClick={() => { select(option); setError(""); }}>
                <span className={s.item}><ItemPreview category={option.category} id={option.id} /></span>
                {option.name}
                <span className={s.cost}>{kept ? "✓ Owned" : <>{offer.days}d <Crystal /> {offer.price}</>}</span>
              </button>
            );
          })}
        </div>
        <p className={s.hint}>Visit daily to build your streak. Solve questions for Aura. Unlocks are yours to keep.</p>
      </div>
    </fieldset>
  );
}
