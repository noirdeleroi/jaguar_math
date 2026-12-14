// Each list follows the column order of the 48px tiles in characters.png.
export const catalog = {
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
    santa: "Santa", elf: "Elf", beanie: "Beanie", crown: "Crown", bow: "Bow",
  },
  extra: {
    none: "None", shades: "Shades", glasses: "Glasses", hearts: "Hearts", flag: "Tricolor",
    headphones: "Headset", stars: "Stars", scarf: "Scarf", bowtie: "Bow tie", bag: "Mochila",
  },
} as const;

export type Category = keyof typeof catalog;
export type Avatar = { [K in Category]: keyof typeof catalog[K] };
export const categories = Object.keys(catalog) as Category[];
export const starter: Avatar = { animal: "jaguar", outfit: "colombia", hat: "none", extra: "none" };

export function isAvatar(value: unknown): value is Avatar {
  if (!value || typeof value !== "object") return false;
  return categories.every((category) => {
    const id = (value as Record<string, unknown>)[category];
    return typeof id === "string" && Object.hasOwn(catalog[category], id);
  });
}

function pick<K extends Category>(category: K): Avatar[K] {
  const ids = Object.keys(catalog[category]);
  return ids[Math.floor(Math.random() * ids.length)] as Avatar[K];
}

export function randomAvatar(): Avatar {
  return { animal: pick("animal"), outfit: pick("outfit"), hat: pick("hat"), extra: pick("extra") };
}
