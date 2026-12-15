import { requireStudent } from "@/lib/auth";
import { arcade } from "../arcade";
import { getAvatar } from "../avatar/data";
import { BattlePreview } from "./preview";
import s from "./battle.module.css";

export const metadata = { title: "Math Battle preview | Jaguar Math" };

export default async function MathBattlePage() {
  const student = await requireStudent();
  const avatar = await getAvatar(student.id);
  return (
    <main className={`${s.page} ${arcade.variable}`}>
      <div className={s.shell}>
        <header className={s.header}>
          <h1>Math Battle</h1>
          <span>Preview</span>
        </header>
        {avatar ? <BattlePreview avatar={avatar} /> : (
          <p role="alert">Your avatar couldn’t load. <a href="/student/math-battle">Try again</a></p>
        )}
      </div>
    </main>
  );
}
