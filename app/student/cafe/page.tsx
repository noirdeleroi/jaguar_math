import { Press_Start_2P } from "next/font/google";
import { requireStudent } from "@/lib/auth";
import { Cafe } from "./cafe";
import { cafePeriod } from "./time";

const arcade = Press_Start_2P({ weight: "400", subsets: ["latin"] });
export const metadata = { title: "Café Jaguar | Jaguar Math" };

export default async function CafePage({ searchParams }: PageProps<"/student/cafe">) {
  await requireStudent();
  const { class: room, notice } = await searchParams;
  const initialRoom = typeof room === "string" && /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(room) ? room : null;
  return <Cafe key={initialRoom + ":" + notice} initialRoom={initialRoom} showMyTable={Boolean(initialRoom && notice)}
    titleFont={arcade.className} initialPeriod={cafePeriod(new Date())} />;
}
