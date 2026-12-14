import { gift, type Choice } from "./rewards";
import styles from "./art.module.css";

export function Pixel({ tile }: { tile: number }) {
  const index = tile % 16;
  return (
    <span className={styles.pixel} data-prize={tile >= 16} aria-hidden="true"
      style={{ backgroundPosition: `${(index % 4) * 100 / 3}% ${Math.floor(index / 4) * 100 / 3}%` }} />
  );
}

// The wearable sprites share the 48px avatar grid. Crop only the thumbnails.
const crops: Record<number, number[]> = {
  20: [24, 19, 33], 21: [24, 19, 33], 22: [24, 34, 30], 23: [24, 34, 30],
  24: [14, 35, 12], 25: [14, 35, 12], 26: [24, 9, 34], 27: [24, 8, 30],
};

export function PrizeIcon({ tile }: { tile: number }) {
  if (tile < 16) return <Pixel tile={tile} />;
  const [x, y, size] = crops[tile] ?? [24, 24, tile >= 28 ? 21 : 24];
  return (
    <span className={styles.crop} aria-hidden="true">
      <span style={{ width: `${4800 / size}%`, left: `${50 - x * 100 / size}%`, top: `${50 - y * 100 / size}%` }}>
        <Pixel tile={tile} />
      </span>
    </span>
  );
}

export function Gift({ day, choice }: { day: number; choice: Choice }) {
  return <PrizeIcon tile={gift(day, choice).tile} />;
}
