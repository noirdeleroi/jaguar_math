import Link from "next/link";
import { Press_Start_2P } from "next/font/google";
import { requireStudent } from "@/lib/auth";
import { getAvatar } from "./data";
import { Editor } from "./editor";
import styles from "./studio.module.css";

const arcade = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--arcade" });
export const metadata = { title: "Avatar Studio | Jaguar Math" };

export default async function AvatarPage() {
  const student = await requireStudent();
  const avatar = await getAvatar(student.id);
  return (
    <main className={`${styles.page} ${arcade.variable}`}>
      <div className={styles.container}>
        <header className={styles.header}>
          <Link href="/student"><span aria-hidden="true">←</span> Dashboard</Link>
          <div className={styles.hearts} aria-hidden="true">
            {[1, 2, 3].map((i) => <svg key={i} viewBox="0 0 11 10">
              <path fill="#ff5485" d="M1 0h3v1h1v1h1V1h1V0h3v1h1v4h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0V1h1z" />
              <path fill="#ffbfcf" d="M2 1h2v1H2v2H1V2h1z" />
            </svg>)}
          </div>
        </header>
        <h1><span>Avatar Studio</span></h1>
        {avatar ? <Editor initial={avatar} /> : (
          <p role="alert">Your avatar couldn’t load. <Link href="/student/avatar">Try again</Link></p>
        )}
      </div>
    </main>
  );
}
