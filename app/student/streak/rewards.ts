export type Choice = 0 | 1;
export type Inventory = {
  gifts: Record<number, Choice>;
  equipped: number | null;
  worn: number[];
};
export type Streak = Inventory & {
  student_id: string;
  visited_on: string;
  current_days: number;
  best_days: number;
  waiting: number[];
  first_visit: boolean;
  lost: number;
};

// Stable pair IDs preserve saved choices. Only the database schedules awards.
type Slot = "hand" | "pet" | "plant" | "extra" | "outfit" | "watch" | "hat";
type Pair = [number, Slot, string, string];
const pairs: Record<number, Pair> = {
  2: [0, "hand", "Coffee", "Tea"],
  5: [2, "hand", "Arepa", "Empanada"],
  7: [4, "hand", "Hummingbird", "Morpho butterfly"],
  14: [6, "hand", "Guitar", "Maracas"],
  21: [8, "hand", "Tree frog", "Sea turtle"],
  30: [10, "hand", "Lucky star", "Crescent moon"],
  101: [16, "plant", "Blooming cactus", "Monstera"],
  102: [18, "pet", "Churro the pup", "Luna the cat"],
  103: [20, "extra", "Glacier shades", "Sunset shades"],
  104: [22, "outfit", "Lightning tee", "Andes tee"],
  105: [24, "watch", "Gold watch", "Neon watch"],
  106: [26, "hat", "Galaxy cap", "Toucan hat"],
};
const medal: Pair = [12, "hand", "Gold medal", "Amethyst medal"];

export function gift(id: number, choice: Choice) {
  const [tile, slot, left, right] = pairs[id] ?? medal;
  return { id, choice, slot, name: choice ? right : left, tile: tile + choice };
}

export function collection(gifts: Inventory["gifts"]) {
  return Object.keys(gifts).map(Number).map(id => gift(id, gifts[id]));
}

export function gear(inventory: Inventory) {
  return collection(inventory.gifts).filter(item => inventory.worn.includes(item.id));
}

export function cafePrizes(inventory: Inventory, crowned: boolean) {
  const items = collection(inventory.gifts);
  const pet = items.find(item => item.slot === "pet");
  const priority = [2, 101, inventory.equipped];
  const rank = (id: number) => priority.includes(id) ? priority.indexOf(id) : priority.length;
  const desk = items.filter(item => item.slot === "plant" || item.slot === "hand")
    .sort((a, b) => rank(a.id) - rank(b.id)).slice(0, 3);
  const shelf = items.filter(item => item !== pet && !desk.includes(item)
    && (!inventory.worn.includes(item.id) || (crowned && item.slot === "hat")));
  return { desk, pet, shelf };
}

export function daysLabel(count: number) {
  return count === 1 ? "1 day" : `${count} days`;
}
