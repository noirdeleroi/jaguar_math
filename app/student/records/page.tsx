import { requireStudent } from "@/lib/auth";
import { getStudentClassroomRecord } from "@/lib/student-classroom-record";
import StudentRecordsView from "./records-view";
import { DestinationPage } from "../destination";
import { CurrentTopic } from "./current-topic";

export const metadata = { title: "Class Records | Jaguar Math" };

export default async function StudentRecordsPage() {
  const student = await requireStudent();
  const record = await getStudentClassroomRecord(student.id);
  return (
    <DestinationPage name="records" title="Class Records">
      <CurrentTopic key={student.id} studentId={student.id} />
      <StudentRecordsView record={record} />
    </DestinationPage>
  );
}
