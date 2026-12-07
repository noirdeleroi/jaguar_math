import Link from "next/link";
import type { ReactNode } from "react";
import { textbookPath } from "@/data/sat-textbook";
import LogoutButton from "../../logout-button";
import styles from "./textbook.module.css";

export default function TextbookLayout({ children }: { children: ReactNode }) {
  return <main className={`student-page ${styles.page}`}>
    <div className={`student-container ${styles.container}`}>
      <header className="student-header">
        <Link className="auth-brand" href="/student"><span className="brand-mark" aria-hidden="true">∑</span>Jaguar Math</Link>
        <nav className="student-header-actions" aria-label="Student navigation">
          <Link href={textbookPath}>Textbook</Link>
          <Link href="/student/sat-math/practice">Practice</Link>
          <LogoutButton />
        </nav>
      </header>
      {children}
    </div>
  </main>;
}
