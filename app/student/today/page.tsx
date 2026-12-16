import { requireStudent } from "@/lib/auth";
import { arcade } from "../arcade";
import Today from "./today";
import s from "./today.module.css";

export const metadata = { title: "Today | Jaguar Math" };

export default async function TodayPage() {
  const student = await requireStudent();
  return (
    <main className={s.page + " " + arcade.variable}>
      <Today key={student.id} />
    </main>
  );
}
