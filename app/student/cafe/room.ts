import type { Avatar } from "../avatar/catalog";
import type { Inventory } from "../streak/rewards";

export type Student = Inventory & {
  seat: string;
  name: string;
  online: boolean;
  me: boolean;
  crowned: boolean;
  avatar: Avatar;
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
