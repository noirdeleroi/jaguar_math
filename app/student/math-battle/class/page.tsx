import { requireStudent } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { getAvatar } from "../../avatar/data";
import { arcade } from "../../arcade";
import { ClassPlayer } from "./player";
import s from "../battle.module.css";

export const metadata = { title:"Join class battle | Jaguar Math" };

export default async function ClassPage() {
  const student = await requireStudent();
  const [avatar, {data,error}] = await Promise.all([
    getAvatar(student.id),
    createAdminClient().from("class_members").select("classes!inner(id,name)").eq("student_id",student.id),
  ]);
  if (error) throw new Error("Could not load your classes.");
  const classes = data.flatMap(row=>row.classes).sort((a,b)=>a.name.localeCompare(b.name));
  return <main className={`${s.page} ${arcade.variable}`}>
    <div className={s.shell}>
      <header className={s.header}><h1>Class Battle</h1></header>
      {avatar && classes.length ? <ClassPlayer classes={classes} avatar={avatar}/> :
        <p>{avatar ? "Join a class before playing." : "Couldn’t load your avatar."}</p>}
    </div>
  </main>;
}
