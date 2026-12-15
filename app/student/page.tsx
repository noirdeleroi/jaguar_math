import { requireStudent } from "@/lib/auth";
import { getStudentAssignments } from "@/lib/student-assignments";
import StudentDashboard from "./student-dashboard";

export default async function StudentPage() {
  const student = await requireStudent();
  const { assignments, classes, classrooms } = await getStudentAssignments();
  const classroom = classrooms.find((item) => item.gradeLevel === student.grade_level) ?? classrooms[0];
  return <StudentDashboard key={student.id} studentId={student.id}
    nickname={classroom?.nickname || student.full_name?.trim().split(/\s+/)[0] || "student"}
    classes={classes} pending={assignments.filter((item) => item.actionable).length} />;
}
