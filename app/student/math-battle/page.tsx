import { requireStudent } from "@/lib/auth";
import { arcade } from "../arcade";
import { getAvatar } from "../avatar/data";
import { BattlePreview } from "./preview";
import { Battle } from "./battle";
import { LiveBattle } from "./live";
import { initialBattle } from "./store";
import { examples } from "./examples";
import { isTopic } from "./topics";
import Link from "next/link";
import s from "./battle.module.css";

export const metadata = { title: "Math Battle | Jaguar Math" };

export default async function MathBattlePage({ searchParams }: { searchParams: Promise<{ preview?: string; live?: string; topic?:string; level?:string }> }) {
  const student = await requireStudent();
  const { preview, live, topic:chosen, level:requested } = await searchParams;
  const [avatar, initial] = await Promise.all([getAvatar(student.id), initialBattle()]);
  const topic = isTopic(chosen) ? chosen : initial?.lobby.topic ?? "linear";
  const level = [1,2,3,4,5].includes(Number(requested)) ? Number(requested) : initial?.lobby.byTopic[topic].suggested ?? 2;
  return (
    <main className={`${s.page} ${arcade.variable}`}>
      <div className={s.shell}>
        <header className={s.header}>
          <h1>Math Battle</h1>
          {preview === "1" && <Link href={`/student/math-battle?topic=${topic}&level=${level}`}>← Play</Link>}
        </header>
        {!initial ? <p>Finish your exam before playing Math Battle.</p> :
          avatar ? preview === "1" ? <BattlePreview avatar={avatar} topic={topic} level={level} samples={examples(topic)} /> :
          live === "1" ? <LiveBattle avatar={avatar} initialTopic={topic} suggested={level} /> :
          <Battle avatar={avatar} initial={initial} initialTopic={topic} initialLevel={level}/> : (
          <p role="alert">Your avatar couldn’t load. <a href="/student/math-battle">Try again</a></p>
        )}
      </div>
    </main>
  );
}
