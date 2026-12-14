import { tileColumn, type Avatar, type Category } from "./catalog";
import styles from "./character.module.css";
import { useStreak } from "../streak/provider";
import { Gift } from "../streak/art";

const rows = { body: 0, animal: 1, outfit: 2, hat: 3, extra: 4 };

function Tile({ layer, id }: { layer: Category | "body"; id: string }) {
  // Column 8 is a temporary award, never a saved wardrobe item.
  const column = layer === "hat" && id === "crown" ? 8 : tileColumn(layer === "body" ? "animal" : layer, id);
  return <span className={styles.tile} style={{ backgroundPosition: `${column * 100 / 9}% ${rows[layer] * 25}%` }} />;
}

export function AvatarSprite({ avatar, crowned }: { avatar: Avatar; crowned: boolean }) {
  return (
    <span className={styles.character} aria-hidden="true">
      <Tile layer="body" id={avatar.animal} />
      <Tile layer="outfit" id={avatar.outfit} />
      <Tile layer="animal" id={avatar.animal} />
      <Tile layer="hat" id={crowned ? "crown" : avatar.hat} />
      <Tile layer="extra" id={avatar.extra} />
    </span>
  );
}

export function Character({ avatar, crowned }: { avatar: Avatar; crowned: boolean }) {
  const { streak } = useStreak();
  return (
    <span className={styles.character} aria-hidden="true">
      <AvatarSprite avatar={avatar} crowned={crowned} />
      {streak?.equipped && (
        <span className={styles.gift}>
          <Gift day={streak.equipped} choice={streak.gifts[streak.equipped]} />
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
};

export function ItemPreview({ category, id }: { category: Category; id: string }) {
  const [x, y, size] = crops[id] ?? crops[category];
  return (
    <span className={styles.crop} aria-hidden="true">
      <span style={{ width: `${4800 / size}%`, left: `${50 - x * 100 / size}%`, top: `${50 - y * 100 / size}%` }}>
        <Tile layer={category} id={id} />
      </span>
    </span>
  );
}
