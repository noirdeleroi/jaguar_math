import { DestinationPage } from "../destination";
import StudentAssessments from "./student-assessments";
import { requireStudent } from "@/lib/auth";
import { getStudentAssignments } from "@/lib/student-assignments";

export const metadata = { title: "Assessments | Jaguar Math" };

type AssessmentFilter = "todo" | "in-progress" | "completed" | "all";

function assessmentFilter(value: string | string[] | undefined): AssessmentFilter {
  const filter = Array.isArray(value) ? value[0] : value;
  return filter === "todo" || filter === "in-progress" || filter === "completed" || filter === "all" ? filter : "todo";
}

export default async function AssessmentsPage({ searchParams }: { searchParams: Promise<{ filter?: string | string[] }> }) {
  await requireStudent();
  const { filter } = await searchParams;
  const { assignments } = await getStudentAssignments();
  return (
    <DestinationPage name="assessments" title="Assessments">
      <StudentAssessments assignments={assignments} initialFilter={assessmentFilter(filter)} />
    </DestinationPage>
  );
}
