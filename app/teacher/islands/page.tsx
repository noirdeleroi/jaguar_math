import { requireTeacher } from "@/lib/auth";
import { Reports } from "./reports";

export default async function ReportsPage() {
  await requireTeacher();
  return (
    <main className="teacher-main">
      <h1>Island reports</h1>
      <p>
        Only reported layouts appear here. Hiding an island stops visits. Clearing reports lets the owner choose to
        share again.
      </p>
      <Reports />
    </main>
  );
}
