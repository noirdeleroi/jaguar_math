import type { Avatar } from "../avatar/catalog";
import type { Choice } from "../streak/rewards";

export type Student = {
  seat: string;
  name: string;
  online: boolean;
  me: boolean;
  crowned: boolean;
  avatar: Avatar;
  gifts: Record<number, Choice>;
  equipped: number | null;
  streak: number;
  today: number;
  week: number;
};

export type CafeRoom = {
  rooms: { id: string; name: string }[];
  room: string | null;
  seats: Student[];
};

// Place the viewer and the class champion up front. Keep the other seats in
// roster order so changes to online status don't move a table mid-click.
export function seating(seats: Student[]) {
  const priority = (s: Student) => s.me ? 0 : s.crowned ? 1 : 2;
  return [...seats].sort((a, b) => priority(a) - priority(b));
}

export function displayGifts({ gifts, equipped }: Student) {
  const days = Object.keys(gifts).map(Number).sort((a, b) => b - a);
  // Keep the first drink on the table beside the active and latest rewards.
  const visible = new Set<number>();
  if (gifts[2] !== undefined) visible.add(2);
  if (equipped && gifts[equipped] !== undefined) visible.add(equipped);
  for (const day of days) visible.add(day);
  return [...visible].slice(0, 3);
}
