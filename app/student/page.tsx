import { requireStudent } from "@/lib/auth";
import { getStudentSatProgress } from "@/lib/student-sat-progress";
import { getStudentAssignments } from "@/lib/student-assignments";
import { getStudentNotifications } from "@/lib/student-notifications";
import { getStudentCurrentTopic } from "@/lib/student-current-topic";
import { history, overview } from "./study/data";
import StudentDashboard from "./student-dashboard";
import { getAvatar } from "./avatar/data";
import { starter } from "./avatar/catalog";

export default async function StudentPage() {
  const student = await requireStudent();
  const [{ assignments, classes, classrooms }, satProgress, notificationState, study, avatar] = await Promise.all([
    getStudentAssignments(), getStudentSatProgress(student.id), getStudentNotifications(), history(), getAvatar(student.id),
  ]);
  const classroom = classrooms.find((item) => item.gradeLevel === student.grade_level) ?? classrooms[0];
  const currentTopic = classroom ? await getStudentCurrentTopic(student.id, classroom.id) : null;
  return <StudentDashboard avatar={avatar ?? starter} study={overview(study)} assignments={assignments} classes={classes} currentTopic={currentTopic} nickname={classroom?.nickname || student.full_name?.trim().split(/\s+/)[0] || "student"} notifications={notificationState.notifications} unreadNotificationCount={notificationState.unreadCount} satSummary={{ readiness: satProgress.readiness, assessedSkills: satProgress.assessedSkills, totalSkills: satProgress.totalSkills }} studentId={student.id} />;
}
