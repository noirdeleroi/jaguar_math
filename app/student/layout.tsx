import { requireStudent } from "@/lib/auth";
import { StreakProvider } from "./streak/provider";
import { Presence } from "./cafe/presence";
import { StudentFrame } from "./cafe-header";

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const student = await requireStudent();
  return (
    <StreakProvider>
      <Presence />
      <StudentFrame key={student.id} studentId={student.id} name={student.full_name?.trim().split(/\s+/)[0] || "Student"}>
        {children}
      </StudentFrame>
    </StreakProvider>
  );
}
