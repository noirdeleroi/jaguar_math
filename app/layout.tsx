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
  description: "Mathematics practice and progress tracking for Grade 11 and Grade 12 students.",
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
