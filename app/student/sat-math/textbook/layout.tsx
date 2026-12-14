import type { ReactNode } from "react";
import styles from "./textbook.module.css";

export default function TextbookLayout({ children }: { children: ReactNode }) {
  return <main className={`student-page ${styles.page}`}>
    <div className={`student-container ${styles.container}`}>
      {children}
    </div>
  </main>;
}
