import { requireStudent } from "@/lib/auth";
import { getStudentSatProgress } from "@/lib/student-sat-progress";
import { skillDisplayName } from "@/lib/skill-display-names";
import Link from "next/link";
import Dashboard from "./dashboard";
import s from "./progress.module.css";

export const metadata = { title: "SAT Math progress | Jaguar Math" };

export default async function StudentProgressPage() {
  const student = await requireStudent();
  return <Dashboard><ClassSkills studentId={student.id} /></Dashboard>;
}

// Keep the original skill-level classroom breakdown separate from bank accuracy.
async function ClassSkills({ studentId }: { studentId: string }) {
  const progress = await getStudentSatProgress(studentId).catch(() => null);
  if (!progress) return <p>Classroom skill details couldn’t load.</p>;
  const skills = new Map(progress.domains.flatMap(d => d.topics.flatMap(t => t.skills.map(skill => [skill.code, skill] as const))));
  return (
    <details className={s.info}>
      <summary>Classroom skills · {progress.assessedSkills} / {progress.totalSkills} assessed</summary>
      <p>These percentages show points earned on released classwork. Select a skill to visit the video library.</p>
      {[...skills.values()].sort((a, b) => b.attempted - a.attempted).map(skill => (
        <Link key={skill.code} className={s.row} href={"/student/videos?skill=" + encodeURIComponent(skill.code)} prefetch={false}>
          <span>{skillDisplayName(skill.code)}<small>{skill.evidenceLabel}</small></span>
          <b>{skill.readiness === null ? "—" : Math.round(skill.readiness) + "%"}</b>
        </Link>
      ))}
    </details>
  );
}
