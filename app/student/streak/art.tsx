import { gift, type Choice } from "./rewards";
import styles from "./art.module.css";

export function Pixel({ tile, day }: { tile: number; day?: number }) {
  return (
    <span className={styles.pixel} aria-hidden="true"
      style={{ backgroundPosition: `${(tile % 4) * 100 / 3}% ${Math.floor(tile / 4) * 100 / 3}%` }}>
      {day && day > 30 && <b>{day}</b>}
    </span>
  );
}

export function Gift({ day, choice }: { day: number; choice: Choice }) {
  const { tile } = gift(day, choice);
  return <Pixel tile={tile} day={day} />;
}
