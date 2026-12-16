import { requireStudent } from "@/lib/auth";
import { DestinationPage, Options } from "../destination";
import { textbookPath } from "@/lib/textbook-path";
import { foundationsPath } from "@/lib/foundations";

export const metadata = { title: "Learn | Jaguar Math" };

export default async function LearnPage() {
  await requireStudent();
  return (
    <DestinationPage name="learn" title="Learn">
      <Options label="Learning library" options={[
        ["/student/today", "Today", "Follow your next lesson and practice at your own pace."],
        [textbookPath, "SAT Math textbook", "Choose a chapter, watch the lesson and practice the topic."],
        [foundationsPath, "Foundations", "Take a short diagnostic, follow your lesson path and see saved progress."],
        ["/student/videos", "Video lessons", "Watch a teacher explain a math skill."],
        ["/student/sat-math", "SAT Math guide", "Explore the test format, timing and scoring."],
      ]} />
    </DestinationPage>
  );
}
