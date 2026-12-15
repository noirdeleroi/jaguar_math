import { requireStudent } from "@/lib/auth";
import { arcade } from "../arcade";
import { getAvatar } from "../avatar/data";
import { BattlePreview } from "./preview";
import { Battle } from "./battle";
import { initialBattle } from "./store";
import Link from "next/link";
import s from "./battle.module.css";

export const metadata = { title: "Math Battle | Jaguar Math" };

export default async function MathBattlePage({ searchParams }: { searchParams: Promise<{ preview?: string }> }) {
  const student = await requireStudent();
  const preview = (await searchParams).preview === "1";
  const [avatar, initial] = await Promise.all([getAvatar(student.id), initialBattle()]);
  return (
    <main className={`${s.page} ${arcade.variable}`}>
      <div className={s.shell}>
        <header className={s.header}>
          <h1>Math Battle</h1>
          {preview && <Link href="/student/math-battle">← Play</Link>}
        </header>
        {!initial ? <p>Finish your exam before playing Math Battle.</p> :
          avatar ? preview ? <BattlePreview avatar={avatar} /> : <Battle avatar={avatar} initial={initial} /> : (
          <p role="alert">Your avatar couldn’t load. <a href="/student/math-battle">Try again</a></p>
        )}
      </div>
    </main>
  );
}
