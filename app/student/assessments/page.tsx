import { DestinationPage } from "../destination";
import StudentAssessments from "./student-assessments";
import { requireStudent } from "@/lib/auth";
import { getStudentAssignments } from "@/lib/student-assignments";

export const metadata = { title: "Assessments | Jaguar Math" };

export default async function AssessmentsPage() {
  await requireStudent();
  const { assignments } = await getStudentAssignments();
  return (
    <DestinationPage name="assessments" title="Assessments">
      <StudentAssessments assignments={assignments} />
    </DestinationPage>
  );
}
