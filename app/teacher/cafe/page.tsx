import { arcade } from "@/app/student/arcade";
import { CafeRoomView } from "@/app/student/cafe/cafe";
import { cafePeriod } from "@/app/student/cafe/time";
import { requireTeacher } from "@/lib/auth";

export const metadata = { title: "Teacher Café | Jaguar Math" };

export default async function TeacherCafePage({ searchParams }: PageProps<"/teacher/cafe">) {
  await requireTeacher();
  const { class: room } = await searchParams;
  const id = typeof room === "string" && /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(room) ? room : null;
  return <CafeRoomView key={id} teacher initialRoom={id} titleFont={arcade.className}
    initialPeriod={cafePeriod(new Date())} />;
}
