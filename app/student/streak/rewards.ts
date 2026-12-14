export type Choice = 0 | 1;
export type Streak = {
  student_id: string;
  visited_on: string;
  current_days: number;
  best_days: number;
  gifts: Record<number, Choice>;
  equipped: number | null;
  first_visit: boolean;
};

// Pairs are permanent. Saved choices refer to their side within the milestone.
const pairs = [
  [2, "Coffee", "Tea"],
  [5, "Arepa", "Empanada"],
  [7, "Hummingbird", "Morpho butterfly"],
  [14, "Guitar", "Maracas"],
  [21, "Tree frog", "Sea turtle"],
  [30, "Lucky star", "Crescent moon"],
] as const;

export function gift(day: number, choice: Choice) {
  const index = pairs.findIndex(([milestone]) => milestone === day);
  if (index >= 0) return { name: pairs[index][choice === 0 ? 1 : 2], tile: index * 2 + choice };
  return { name: choice ? "Amethyst medal" : "Gold medal", tile: 12 + choice };
}

export function milestones(best: number) {
  const days: number[] = pairs.map(([day]) => day);
  for (let day = 40; day <= best + 10; day += 10) days.push(day);
  return days;
}

export function rewards(streak: Streak) {
  const days = milestones(streak.best_days);
  const unlocked = days.filter((day) => day <= streak.best_days);
  const waiting = unlocked.filter((day) => streak.gifts[day] === undefined);
  return { days, waiting, next: days[unlocked.length], target: waiting[0] ?? days[unlocked.length] };
}

export function daysLabel(count: number) {
  return count === 1 ? "1 day" : `${count} days`;
}
