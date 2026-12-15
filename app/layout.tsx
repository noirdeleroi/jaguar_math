import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { OfflineServiceWorker } from "@/app/components/offline-service-worker";
import { CafeAudioProvider } from "@/app/components/cafe-audio";
import "./globals.css";
import "./assessment-readiness.css";

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jaguar Math",
  description: "SAT Math lessons, practice, and progress tracking for Grades 11 and 12. SAT Reading and Writing is coming soon.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <OfflineServiceWorker />
        <CafeAudioProvider>{children}</CafeAudioProvider>
      </body>
    </html>
  );
}
