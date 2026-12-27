import type { Avatar } from "../avatar/catalog";

export type Tile = { id: string; kind: string; pos: number | null; flipped: boolean; stage: number; growth?: number };
export type Summary = { id: string; name: string | null; house: number };
export type Scene = Summary & { avatar: Avatar | null; items: Tile[] };
export type Offer = { kind: string; category: "animals" | "plants" | "decor"; price: number; days: number };
export type Island = Scene & {
  revision: number;
  day: string;
  watered: boolean;
  fed: boolean;
  shared: boolean;
  hidden: boolean;
  harvests: number;
  catalog: Record<string, Offer>;
};
export const names = ["Coral Cove", "Mango Bay", "Moon Lagoon", "Starfish Point", "Palm Haven", "Sunset Key"];
export const animals = ["puppy", "kitten", "bunny", "turtle", "fox"];
export const crops = ["apple", "coconut", "carrot", "tomato", "strawberry"];
export const houses = ["Tent", "Cabin", "Cottage"];
export const label = (kind: string) => kind[0].toUpperCase() + kind.slice(1);
export const tileName = (pos: number) => "Tile " + ((pos % 16) + 1) + ", " + (Math.floor(pos / 16) + 1);

export function land(pos: number) {
  const x = pos % 16,
    y = Math.floor(pos / 16);
  return Number.isInteger(pos) && pos >= 0 && pos < 256 && Math.min(x, 15 - x) + Math.min(y, 15 - y) >= 3;
}
export function home(pos: number) {
  return pos % 16 >= 7 && pos % 16 <= 9 && pos >= 64 && pos < 112;
}
export function canPlace(pos: number, items: Tile[], id: string) {
  return (
    land(pos) && !home(pos) && !(pos % 16 === 8 && pos >= 112) && !items.some((t) => t.id !== id && t.pos === pos)
  );
}
export function changedTiles(items: Tile[], original: Tile[]) {
  return items
    .filter((t, index) => t.pos !== original[index].pos || t.flipped !== original[index].flipped)
    .map(({ id, pos, flipped }) => ({ id, pos, flipped }));
}
export function milestone(t: Tile, catalog: Record<string, Offer>) {
  const { category, days } = catalog[t.kind],
    growth = t.growth ?? 0;
  if (category === "animals") {
    const target = [3, 7, 14].find((n) => n > growth);
    if (!target) return "Adult · " + growth + " feeds";
    return target - growth + " more to " + (target === 3 ? "follow you" : target === 7 ? "learn a trick" : "grow up");
  }
  if (category === "plants")
    return growth >= days
      ? crops.includes(t.kind)
        ? "Ready to harvest"
        : "Full bloom"
      : days - growth + " more watering" + (days - growth === 1 ? "" : "s");
  return "Decoration";
}
