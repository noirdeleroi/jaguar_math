import { redirect } from "next/navigation";
import { chapterHref } from "@/lib/textbook-path";

export default async function SatChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  redirect(chapterHref((await params).slug));
}
