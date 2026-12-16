import Link from "next/link";
import { requireStudent } from "@/lib/auth";
import { DestinationPage, Options } from "../destination";
import { graphingPath, quadraticsPath } from "../sat-math/practice/practice-data";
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
      <h2>Choose a practice mode</h2>
      <Options label="Practice modes" highlightFirst options={[
        ["/student/today", "Today", "Start or resume your personalized lessons and practice."],
        [quadraticsPath, "Quadratics", "Recommended by your teacher"],
        [studyPath + "?view=daily", "Daily mix", "Try 5 to 30 questions based on your recent answers."],
        [studyPath + "?view=build", "Topic practice", "Choose one or more SAT Math topics."],
        [studyPath + "?view=test", "SAT Math mock", "Take a timed mini mock, one module or the full Math section."],
        [studyPath + "?view=review", "Review mistakes", info.reviews.length
          ? info.reviews.length + " to revisit · " + info.due + " due" : "Retry missed or guessed questions."],
        [graphingPath, "Graphing", "Solve problems with the graphing calculator."],
      ]} />
      {resume && <Link className={s.resume} href={studyPath + "?session=" + resume.id} prefetch={false}>
        Resume {modes[resume.mode].toLowerCase()} · {resume.answered} of {resume.total} answered →
      </Link>}
      {info.unavailable && <p role="alert">Practice history couldn’t load. Refresh to try again.</p>}
      <nav className={s.links} aria-label="Progress">
        <Link href={studyPath + "?view=history"} prefetch={false}>Practice history</Link>
        <Link href="/student/progress" prefetch={false}>SAT progress</Link>
      </nav>
    </DestinationPage>
  );
}
