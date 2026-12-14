import { StreakProvider } from "./streak/provider";
import { Presence } from "./cafe/presence";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return <StreakProvider><Presence />{children}</StreakProvider>;
}
