import { requireStudent } from "@/lib/auth";
import { DestinationPage, Options } from "../destination";
import { studyPath } from "../study/plan";

export const metadata = { title: "Learn | Jaguar Math" };

export default async function LearnPage() {
  await requireStudent();
  return (
    <DestinationPage name="learn" title="Learn">
      <Options label="Learning library" options={[
        [studyPath + "?view=learn", "Learn a topic", "Choose a skill for a lesson and guided practice."],
        ["/student/sat-math/textbook", "SAT textbook", "Read worked examples by chapter."],
        ["/student/videos", "Video lessons", "Watch a teacher explain a math skill."],
        ["/student/sat-math", "SAT guide", "Explore the test format, timing and scoring."],
      ]} />
    </DestinationPage>
  );
}
