// Each list follows the column order of the 48px tiles in characters.png.
export const basics = {
  animal: {
    jaguar: "Jaguar", cat: "Cat", dog: "Dog", armadillo: "Armadillo", vulture: "Vulture",
    rabbit: "Rabbit", chicken: "Chicken", pig: "Pig", capybara: "Capybara", monkey: "Monkey",
  },
  outfit: {
    none: "None", colombia: "Colombia", ruana: "Ruana", coffee: "Cafetero", fiesta: "Fiesta",
    santa: "Santa", snow: "Snowflake", elf: "Elf", hoodie: "Hoodie", overalls: "Overalls",
  },
  hat: {
    none: "None", vueltiao: "Vueltiao", aguadeno: "Aguadeño", flower: "Hibiscus", cap: "Cap",
    santa: "Santa", elf: "Elf", beanie: "Beanie", bow: "Bow",
  },
  extra: {
    none: "None", shades: "Shades", glasses: "Glasses", hearts: "Hearts", flag: "Tricolor",
    headphones: "Headset", stars: "Stars", scarf: "Scarf", bowtie: "Bow tie", bag: "Mochila",
  },
} as const;

// Tile indices in aura.png. The five matching bodies are one row below the heads.
export const shopTiles = {
  bear: 0, astro: 1, princess: 2, moonfox: 3, dragon: 4,
  prism: 11, rose: 12, solar: 13, comet: 14, phoenix: 15, aurora: 16, stardust: 17,
};
export type ShopId = keyof typeof shopTiles;
export type Shop = { balance: number; owned: ShopId[]; offers: Record<ShopId, { days: number; price: number }> };

export const catalog = {
  animal: { ...basics.animal, bear: "Honey Bear", astro: "Pulse Bot", princess: "Princess", moonfox: "Moon Fox", dragon: "Jade Dragon" },
  outfit: { ...basics.outfit, rose: "Rose Gown", solar: "Sun Armor" },
  hat: { ...basics.hat, comet: "Comet Hat", phoenix: "Phoenix" },
  extra: { ...basics.extra, prism: "Prism Visor", stardust: "Star Wand", aurora: "Aurora Wings" },
};

export type Category = keyof typeof catalog;
export type Avatar = { [K in Category]: keyof typeof catalog[K] };
export const categories = Object.keys(catalog) as Category[];
export function isShopId(id: string): id is ShopId {
  return Object.hasOwn(shopTiles, id);
}

export const shopItems = categories.flatMap(category =>
  Object.entries(catalog[category]).flatMap(([id, name]) => isShopId(id) ? [{ id, name, category }] : []));

export function available<K extends Category>(category: K, owned: ShopId[]) {
  return Object.keys(catalog[category]).filter(id => !isShopId(id) || owned.includes(id)) as Avatar[K][];
}

export function tileColumn(category: Category, id: string) {
  // Hat column 8 is reserved for the crown.
  if (category === "hat" && id === "bow") return 9;
  return Object.keys(basics[category]).indexOf(id);
}
export const starter: Avatar = { animal: "jaguar", outfit: "colombia", hat: "none", extra: "none" };

export function isAvatar(value: unknown): value is Avatar {
  if (!value || typeof value !== "object") return false;
  return categories.every((category) => {
    const id = (value as Record<string, unknown>)[category];
    return typeof id === "string" && Object.hasOwn(catalog[category], id);
  });
}

export function randomAvatar(owned: ShopId[] = []): Avatar {
  function pick<K extends Category>(category: K): Avatar[K] {
    const ids = available(category, owned);
    return ids[Math.floor(Math.random() * ids.length)];
  }
  return { animal: pick("animal"), outfit: pick("outfit"), hat: pick("hat"), extra: pick("extra") };
}
