import { redirect } from "next/navigation";
import { textbookPath } from "@/lib/textbook-path";

export default function SatTextbookPage() {
  redirect(textbookPath);
}
