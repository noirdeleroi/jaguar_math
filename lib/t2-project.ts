export type Activity = { start: string; members: string[] };
export type Participation = 1 | -1 | -2 | "reset";
export type Marks = { scores: (number | null)[]; audience: Record<string, Participation> };
export type T2Project = { teams: Activity[]; marks: Marks[]; revision: number };

// A week can have two activities. Start with its first unfinished team.
export function defaultActivity({ teams, marks }: T2Project, today: string) {
  const last = Math.max(0, teams.findLastIndex(team => team.start <= today));
  const pending = teams.findIndex((team, i) => team.start === teams[last].start && sharedPoints(marks[i]) === null);
  return pending < 0 ? last : pending;
}

export function validMarks(value: unknown, teams: Activity[]): value is Marks[] {
  if (!Array.isArray(value) || value.length !== teams.length) return false;
  const students = new Set(teams.flatMap(team => team.members));
  return value.every((item, index) => {
    if (!item || typeof item !== "object" || Object.keys(item).length !== 2) return false;
    const { scores, audience } = item;
    return Array.isArray(scores) && scores.length === 4 &&
      scores.every(score => score === null || (Number.isInteger(score) && score >= 0 && score <= 5)) &&
      !!audience && typeof audience === "object" && !Array.isArray(audience) &&
      Object.entries(audience).every(([id, mark]) => students.has(id) &&
        !teams[index].members.includes(id) && [1, -1, -2, "reset"].includes(mark as Participation));
  });
}

export function sharedPoints({ scores }: Marks) {
  if (scores.includes(null)) return null;
  return scores.reduce<number>((sum, score) => sum + (score ?? 0), 0);
}

export function studentGrade({ teams, marks }: T2Project, id: string) {
  const host = teams.findIndex(team => team.members.includes(id));
  if (host < 0) return null;
  // Recompute in activity order, including corrections to previous weeks.
  let participation = 3;
  for (const activity of marks) {
    const change = activity.audience[id];
    participation = change === "reset" ? 0 : Math.max(0, Math.min(5, participation + (change ?? 0)));
  }
  const shared = sharedPoints(marks[host]);
  return { participation, percent: shared === null ? null : (shared + participation) * 4 };
}

export function activityWeek(start: string) {
  const first = new Date(start + "T00:00:00Z");
  const last = new Date(first.getTime() + 5 * 86400000);
  const month = first.toLocaleString("en-US", { timeZone: "UTC", month: "short" });
  return `${month} ${first.getUTCDate()}–${last.getUTCDate()}`;
}
