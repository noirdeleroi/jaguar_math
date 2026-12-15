import type { Avatar } from "../avatar/catalog";
import type { Inventory } from "../streak/rewards";

export const spells = {
  cloud: { name: "Drizzle", price: 10, note: "A tiny rain cloud with a serious case of the sniffles." },
  sun: { name: "Sunshine", price: 10, note: "A pocket sun that insists it’s morning." },
  bubbles: { name: "Bubble bath", price: 10, note: "A few runaway bubbles from the café sink." },
  ghost: { name: "Boo!", price: 10, note: "A shy little ghost trying very hard to be spooky." },
  love: { name: "Love", price: 30, note: "A stream of little hearts floats up around your classmate." },
} as const;
export type Spell = keyof typeof spells;
export const teacherPrizes = {
  ship: { name: "Pi-rate Ship", note: "For charting a clever new route to the answer." },
  compass: { name: "Golden Compass", note: "For helping a classmate find their way." },
  axolotl: { name: "Orbit Axolotl", note: "For asking a question that took the whole class further." },
  dragon: { name: "Ember Dragon", note: "For sticking with a fiery challenge." },
} as const;
export type TeacherPrize = keyof typeof teacherPrizes;
export type Enchantment = {
  protectedUntil: string;
  active?: { kind: Spell; endsAt: string; id: string };
};

export type Student = Inventory & {
  seat: string;
  magic?: Enchantment;
  prizes: { kind: TeacherPrize; count: number }[];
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
  earned: number;
  balance: number;
  effects: Record<string, Enchantment>;
  asOf: string;
};

const byName = new Intl.Collator("es-CO", { sensitivity: "base" });

// The daily crown takes the top table. Before the first solve, all seats
// follow the same streak ranking. Seat IDs break ties between identical names.
export function seating(seats: Student[]) {
  return [...seats].sort((a, b) =>
    Number(b.crowned) - Number(a.crowned) ||
    b.streak - a.streak ||
    b.today - a.today ||
    byName.compare(a.name, b.name) ||
    a.seat.localeCompare(b.seat)
  );
}
