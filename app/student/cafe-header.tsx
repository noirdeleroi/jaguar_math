"use client";

import Link from "next/link";
import { ItemPreview } from "./avatar/character";
import LogoutButton from "./logout-button";
import styles from "./student-dashboard.module.css";

export function CafeHeader({ children }: { children?: React.ReactNode }) {
  return (
    <header className={styles.header}>
      <Link href="/student" prefetch={false} className={styles.brand}>
        <span><ItemPreview category="animal" id="jaguar" /></span>Jaguar Math
      </Link>
      <div className={styles.account}>
        {children ?? <Link href="/student" prefetch={false}>← Dashboard</Link>}
        <LogoutButton />
      </div>
    </header>
  );
}
