import Link from "next/link";
import { arcade } from "./student/arcade";
import { ItemPreview } from "./student/avatar/character";
import { MenuIcon } from "./student/menu-icon";
import styles from "./landing.module.css";

const destinations = [
  ["practice", "Daily practice", "Topics and daily mixes", "/student/practice"],
  ["assessments", "Classwork", "Homework and tests", "/student/assessments?filter=all"],
  ["progress", "SAT progress", "Skills and readiness", "/student/progress"],
] as const;

function Trophy() {
  return (
    <svg viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#402039" d="M6 2h20v3h5v10h-2v2h-3v2h-5v2h-2v3h5v3h2v4H6v-4h2v-3h5v-3h-2v-2H6v-2H3v-2H1V5h5z"/>
      <path fill="#e88527" d="M3 7h26v7h-2v2h-3v1H8v-1H5v-2H3z"/>
      <path fill="#fff3bf" d="M5 9h22v4h-2v1H7v-1H5z"/>
      <path fill="#ffbd29" d="M8 4h16v11h-2v2h-2v2h-3v6h4v2H11v-2h4v-6h-3v-2h-2v-2H8z"/>
      <path fill="#fcf68a" d="M8 4h16v2H8zm2 3h2v7h-2z"/>
      <path fill="#df6926" d="M22 6h2v9h-2v2h-2v2h-6v-2h4v-2h2v-2h2z"/>
      <path fill="#fffce0" d="M15 7h2v2h2v2h-2v3h-2v-3h-2V9h2z"/>
      <path fill="#994032" d="M9 26h14v3H9z"/>
      <path fill="#ffcf53" d="M12 26h8v2h-8z"/>
    </svg>
  );
}

function Chalkboard() {
  return (
    <div className={styles.board}>
      <p className={styles.grade}>
        <span className={styles.hearts} aria-hidden="true">
          {[1, 2, 3].map(id => (
            <svg key={id} viewBox="0 0 13 12" shapeRendering="crispEdges">
              <path fill="#291829" d="M2 0h3v1h1v1h1V1h1V0h3v1h1v1h1v4h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5v-1H4V9H3V8H2V7H1V6H0V2h1V1h1z"/>
              <path fill="#ff5043" d="M2 1h3v1h1v1h1V2h1V1h3v1h1v4h-1v1h-1v1H9v1H8v1H7v1H6v-1H5V9H4V8H3V7H2V6H1V2h1z"/>
              <path fill="#ffb586" d="M2 2h2v1H3v1H2z"/>
            </svg>
          ))}
        </span>
        Grades 11 &amp; 12
      </p>
      <h1>Level up <span>your math.</span></h1>
      <p className={styles.description}>
        Keep up with classwork and get ready for SAT Math with guided lessons, daily practice, and timed mock tests.
      </p>
      <Link className={styles.start} href="/student/study" prefetch={false}>
        <svg aria-hidden="true" viewBox="0 0 12 14" fill="currentColor">
          <path d="M0 0h3v2h3v2h3v2h3v2H9v2H6v2H3v2H0z"/>
        </svg>
        Start SAT self-study
      </Link>
      <span className={styles.chalk} aria-hidden="true" />
    </div>
  );
}

export default function Home() {
  return (
    <main className={`${styles.page} ${arcade.variable}`}>
      <header className={styles.header}>
        <nav aria-label="Main navigation" className={styles.bar}>
          <Link className={styles.brand} href="/">
            <ItemPreview category="animal" id="jaguar" />
            Jaguar Math
          </Link>
          <Link className={styles.login} href="/login">
            Student Login
            <svg aria-hidden="true" viewBox="0 0 14 12" fill="currentColor">
              <path d="M7 0h2v2h2v2h2v4h-2v2H9v2H7V9h2V7H0V5h9V3H7z"/>
            </svg>
          </Link>
        </nav>
      </header>

      <div className={styles.scene}>
        <div className={styles.terrace}>
          <Chalkboard />
          <div className={styles.mascot} aria-hidden="true">
            <span className={styles.steam} />
            <span className={styles.sparkle} />
            <span className={styles.sparkle} />
            <span className={styles.sparkle} />
          </div>
        </div>
      </div>

      <nav className={styles.menu} aria-label="Student activities">
        {destinations.map(([icon, title, detail, href]) => (
          <Link href={href} key={icon} className={styles.card} prefetch={false}>
            {icon === "progress" ? <Trophy /> : <MenuIcon name={icon} />}
            <span><strong>{title}</strong>{detail}</span>
            <svg aria-hidden="true" viewBox="0 0 8 12" fill="currentColor">
              <path d="M0 0h3v2h2v2h2v4H5v2H3v2H0V9h2V7h2V5H2V3H0z"/>
            </svg>
          </Link>
        ))}
      </nav>
    </main>
  );
}
