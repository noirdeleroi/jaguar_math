import { requireTeacher } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { arcade } from "@/app/student/arcade";
import { Host } from "./host";
import { samplePrompts } from "@/app/student/math-battle/examples";

export const metadata = {title:"Host Math Battle | Jaguar Math"};

export default async function TeacherBattle({searchParams}:{searchParams:Promise<{project?:string}>}) {
  const teacher = await requireTeacher();
  const { project } = await searchParams;
  const client = await createClient();
  const {data,error} = await client.from("classes").select("id,name").eq("teacher_id",teacher.id).order("name");
  if (error) throw new Error("Couldn’t load classes.");
  const classes = (data ?? []).filter(c=>!project || c.id === project);
  return <main className={`teacher-main ${arcade.variable}`}>
    {classes.length ? <Host classes={classes} projector={!!project} prompts={samplePrompts()}/> : <p>No available classes.</p>}
  </main>;
}
