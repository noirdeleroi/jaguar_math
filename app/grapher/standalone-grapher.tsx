"use client";

import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import styles from "./grapher-page.module.css";

const JaguarGrapher = dynamic(() => import("@/app/components/grapher/JaguarGrapher"), {
  ssr: false,
  loading: () => <p role="status">Opening Jaguar Grapher…</p>,
});

export default function StandaloneGrapher() {
  const router = useRouter();

  return <main className={styles.page}>
    <div className={styles.shell}>
      <JaguarGrapher
        onRequestClose={() => router.push("/")}
        storageKey="jaguar:grapher:standalone:v1"
      />
    </div>
  </main>;
}
