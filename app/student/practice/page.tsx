import Link from "next/link";
import { requireStudent } from "@/lib/auth";
import { DestinationPage, Options } from "../destination";
import { graphingPath, practicePath, quadraticsPath } from "../sat-math/practice/practice-data";
import { history, overview } from "../study/data";
import { modes, studyPath } from "../study/plan";
import s from "../destination.module.css";

export const metadata = { title: "Practice | Jaguar Math" };

export default async function PracticePage() {
  await requireStudent();
  const info = overview(await history());
  const resume = info.recent.find((session) => !session.finished);
  return (
    <DestinationPage name="practice" title="Practice">
      {resume && <Link className={s.resume} href={studyPath + "?session=" + resume.id} prefetch={false}>
        Resume {modes[resume.mode].toLowerCase()} · {resume.answered} of {resume.total} answered →
      </Link>}
      <div className={s.quick}>
        <h2>Choose a practice mode</h2>
        <Link href={practicePath + "#topics"} prefetch={false}>Browse all topics →</Link>
      </div>
      <Options label="Practice modes" options={[
        [studyPath + "?view=daily", "Daily mix", "Try 5 to 30 questions based on your recent answers."],
        [studyPath + "?view=build", "Build a set", "Pick topics, difficulty and question types."],
        [studyPath + "?view=review", "Review mistakes", info.reviews.length
          ? info.reviews.length + " to revisit · " + info.due + " due" : "Retry missed or guessed questions."],
        [studyPath + "?view=test", "Test yourself", "Take a timed module or a full SAT Math mock."],
        [practicePath, "Continuous practice", "Work through the SAT question bank at your pace."],
        [studyPath + "?view=learn&from=practice", "Guided practice", "Study a worked example before you try a skill."],
      ]} />
      {info.unavailable && <p role="alert">Practice history couldn’t load. Refresh to try again.</p>}
      <h2>Focus on a topic</h2>
      <Options label="Topic practice" options={[
        [quadraticsPath, "Quadratics", "Practice factoring, roots and parabolas."],
        [graphingPath, "Graphing", "Solve problems with the graphing calculator."],
      ]} />
      <nav className={s.links} aria-label="Progress">
        <Link href={studyPath + "?view=history"} prefetch={false}>Practice history</Link>
        <Link href="/student/progress" prefetch={false}>SAT progress</Link>
      </nav>
    </DestinationPage>
  );
}
