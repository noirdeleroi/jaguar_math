import { requireStudent } from "@/lib/auth";
import { IslandGame } from "./game";

export const metadata = { title: "My Island | Jaguar Math" };

export default async function IslandPage() {
  await requireStudent();
  return <IslandGame />;
}
