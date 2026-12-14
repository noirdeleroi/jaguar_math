import { Press_Start_2P } from "next/font/google";
import { requireStudent } from "@/lib/auth";
import { Cafe } from "./cafe";
import { cafePeriod } from "./time";

const arcade = Press_Start_2P({ weight: "400", subsets: ["latin"] });
export const metadata = { title: "Café Jaguar | Jaguar Math" };

export default async function CafePage() {
  await requireStudent();
  return <Cafe titleFont={arcade.className} initialPeriod={cafePeriod(new Date())} />;
}
