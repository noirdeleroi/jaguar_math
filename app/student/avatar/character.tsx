import { isShopId, shopTiles, tileColumn, type Avatar, type Category } from "./catalog";
import styles from "./character.module.css";
import { useStreak } from "../streak/provider";
import { Gift, Pixel } from "../streak/art";
import { gear, type Inventory } from "../streak/rewards";

const rows = { body: 0, animal: 1, outfit: 2, hat: 3, extra: 4 };

function AuraTile({ index }: { index: number }) {
  return <span className={`${styles.tile} ${styles.aura}`}
    style={{ backgroundPosition: `${index % 6 * 20}% ${Math.floor(index / 6) * 50}%` }} />;
}

function Tile({ layer, id }: { layer: Category | "body"; id: string }) {
  if (isShopId(id)) return <AuraTile index={shopTiles[id] + (layer === "body" ? 6 : 0)} />;
  // Column 8 is a temporary award, never a saved wardrobe item.
  const column = layer === "hat" && id === "crown" ? 8 : tileColumn(layer === "body" ? "animal" : layer, id);
  return <span className={styles.tile} style={{ backgroundPosition: `${column * 100 / 9}% ${rows[layer] * 25}%` }} />;
}

type Look = { avatar: Avatar; crowned: boolean; inventory?: Inventory | null };

export function AvatarSprite({ avatar, crowned, inventory, royal = false }: Look & { royal?: boolean }) {
  const wearing = inventory ? gear(inventory) : [];
  const wings = avatar.extra === "aurora" && !wearing.some(item => item.slot === "extra");
  function layer(slot: "outfit" | "extra" | "hat" | "watch") {
    const item = wearing.find(piece => piece.slot === slot);
    if (item) return <span className={styles.tile} data-gear={slot}><Pixel tile={item.tile} /></span>;
    if (slot === "hat" && avatar.hat === "none" && avatar.animal === "princess") return <AuraTile index={5} />;
    return slot === "watch" ? null : <Tile layer={slot} id={avatar[slot]} />;
  }
  return (
    <span className={styles.character} aria-hidden="true">
      {wings && layer("extra")}
      <Tile layer="body" id={avatar.animal} />
      {layer("outfit")}
      <Tile layer="animal" id={avatar.animal} />
      {!royal && (crowned ? <Tile layer="hat" id="crown" /> : layer("hat"))}
      {!wings && layer("extra")}
      {layer("watch")}
    </span>
  );
}

export function Character({ avatar, crowned, inventory }: Look) {
  const { streak } = useStreak();
  const look = inventory ?? streak;
  return (
    <span className={styles.character} aria-hidden="true">
      <AvatarSprite avatar={avatar} crowned={crowned} inventory={look} />
      {look && look.gifts[102] !== undefined && (
        <span className={styles.pet}><Gift day={102} choice={look.gifts[102]} /></span>
      )}
      {look?.equipped && (
        <span className={styles.gift}>
          <Gift day={look.equipped} choice={look.gifts[look.equipped]} />
        </span>
      )}
    </span>
  );
}

// Crop each item around its position on the full sprite for the option grid.
const crops: Record<string, number[]> = {
  animal: [24, 17, 34], outfit: [24, 34, 30], hat: [24, 8, 40], extra: [24, 19, 34],
  flower: [34, 10, 21], bow: [29, 10, 19], bag: [21, 34, 25], scarf: [24, 32, 25], bowtie: [24, 30, 19],
  crown: [24, 8, 25],
  princess: [24, 15, 34], dragon: [24, 16, 40], astro: [24, 16, 37],
  aurora: [24, 28, 48], stardust: [39, 27, 32], comet: [24, 8, 36],
};

export function ItemPreview({ category, id }: { category: Category; id: string }) {
  const [x, y, size] = crops[id] ?? crops[category];
  return (
    <span className={styles.crop} aria-hidden="true">
      <span style={{ width: `${4800 / size}%`, left: `${50 - x * 100 / size}%`, top: `${50 - y * 100 / size}%` }}>
        <Tile layer={category} id={id} />
        {id === "princess" && <AuraTile index={5} />}
      </span>
    </span>
  );
}
