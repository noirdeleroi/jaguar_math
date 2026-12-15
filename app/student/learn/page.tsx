import { requireStudent } from "@/lib/auth";
import { DestinationPage, Options } from "../destination";
import { textbookPath } from "@/lib/textbook-path";

export const metadata = { title: "Learn | Jaguar Math" };

export default async function LearnPage() {
  await requireStudent();
  return (
    <DestinationPage name="learn" title="Learn">
      <Options label="Learning library" options={[
        [textbookPath, "SAT Math textbook", "Choose a chapter, watch the lesson and practice the topic."],
        ["/student/videos", "Video lessons", "Watch a teacher explain a math skill."],
        ["/student/sat-math", "SAT Math guide", "Explore the test format, timing and scoring."],
      ]} />
    </DestinationPage>
  );
}
