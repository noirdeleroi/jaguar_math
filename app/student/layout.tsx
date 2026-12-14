import { StreakProvider } from "./streak/provider";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return <StreakProvider>{children}</StreakProvider>;
}
