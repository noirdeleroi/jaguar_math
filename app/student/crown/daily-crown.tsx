import Link from "next/link";
import { ItemPreview } from "../avatar/character";
import { crownStatus, type Standings } from "./standings";
import styles from "./daily-crown.module.css";

export function DailyCrown({ standings }: { standings: Standings | null }) {
  if (!standings?.classes.length) return null;
  const { classes, solved } = standings;
  const held = classes.filter((item) => item.crowned);
  const featured = held[0] ?? classes.reduce((a, b) => a.lead < b.lead ? a : b);

  return (
    <details className={styles.crown} data-held={held.length > 0}>
      <summary>
        <span className={styles.icon}><ItemPreview category="hat" id="crown" /></span>
        <span aria-live="polite">
          <strong>{featured.name} · Daily crown</strong>
          {crownStatus(featured, solved)}
        </span>
      </summary>
      <div className={styles.rules}>
        {classes.length > 1 && classes.map((item) => (
          <div key={item.id}><strong>{item.name}</strong> · {crownStatus(item, solved)}</div>
        ))}
        Get one more right than the leader to take the crown. Each question counts once a day across
        practice, self-study and submitted work with visible scores. The contest resets at midnight in Bogotá.
        <Link href="/student/sat-math/practice">Practice now →</Link>
      </div>
    </details>
  );
}
