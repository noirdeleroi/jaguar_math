import { foundationsPath } from "@/lib/foundations";
import { foundationChapters, readProgress } from "./progress";
import LearningPath from "./learning-path";
import s from "./path.module.css";

export const metadata = { title: "Your Foundations path | Jaguar Math" };

export default async function FoundationsPage() {
  const progress = await readProgress();
  const titles = Object.fromEntries([...foundationChapters].map(([slug, chapter]) => [slug, chapter.title]));
  return <main className={s.page}>
    <div className={s.wrap}>
      {progress ? <LearningPath initial={progress} titles={titles} /> :
        <section role="alert">
          <h1>Foundations</h1>
          <p>We couldn’t load your saved progress. Your previous answers are still on your account.</p>
          <a className={s.cta} href={foundationsPath}>Try again</a>
        </section>}
    </div>
  </main>;
}
