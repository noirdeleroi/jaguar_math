import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import sharp from "sharp";
import { available, basics, categories, isAvatar, isShopId, randomAvatar, shopItems, shopTiles, starter, tileColumn } from "../app/student/avatar/catalog.ts";

test("the crown is reserved and the bow keeps its original sprite", () => {
  assert.equal(isAvatar({ ...starter, hat: "crown" }), false);
  assert.equal(tileColumn("hat", "bow"), 9);
  assert.equal(tileColumn("hat", "crown"), -1);
});

test("avatars default to a jaguar and require a real item from each category", () => {
  assert.equal(starter.animal, "jaguar");
  assert.ok(isAvatar(starter));
  for (const key of categories) {
    for (const invalid of [undefined, null, "constructor", ["none"], "", 5, "unknown"]) {
      assert.equal(isAvatar({ ...starter, [key]: invalid }), false);
    }
  }
  assert.equal(isAvatar(null), false);
  for (let i = 0; i < 100; i++) assert.ok(isAvatar(randomAvatar()));
});

test("every selectable layer has pixel art, except the transparent None options", async () => {
  const png = readFileSync(new URL("../public/avatar/characters.png", import.meta.url));
  const { data, info } = await sharp(png).extractChannel("alpha").raw().toBuffer({ resolveWithObject: true });
  assert.equal(info.width, 480);
  assert.equal(info.height, 240);
  ["animal", ...categories].forEach((key, row) => {
    const ids = Object.keys(basics[key]);
    assert.equal(ids.length, key === "hat" ? 9 : 10);
    ids.forEach((id) => {
      const col = tileColumn(key, id);
      let visible = false;
      for (let y = 0; y < 48; y++) {
        const start = (row * 48 + y) * info.width + col * 48;
        if (data.subarray(start, start + 48).some(Boolean)) visible = true;
      }
      assert.equal(visible, id !== "none", key + "/" + id);
    });
  });
});

test("shop items require ownership in wardrobe, arrows and random looks", () => {
  assert.equal(shopItems.length, 12);
  for (const { category, id } of shopItems) {
    assert.ok(isAvatar({ ...starter, [category]: id }));
    assert.equal(available(category, []).includes(id), false);
    assert.ok(available(category, [id]).includes(id));
    assert.equal(tileColumn(category, id), -1);
  }
  for (let i = 0; i < 100; i++) {
    assert.deepEqual(Object.values(randomAvatar()).filter(isShopId), []);
    assert.ok(Object.values(randomAvatar(["bear"])).filter(isShopId).every(id => id === "bear"));
  }
});

test("the Aura sheet has distinct heads, bodies, diadem and accessories", async () => {
  const png = readFileSync(new URL("../public/avatar/aura.png", import.meta.url));
  const tiles = [5, ...Object.values(shopTiles), ...shopItems.filter(i => i.category === "animal").map(i => shopTiles[i.id] + 6)];
  const images = new Set();
  for (const index of tiles) {
    const raw = await sharp(png).extract({ left: index % 6 * 48, top: Math.floor(index / 6) * 48, width: 48, height: 48 }).raw().toBuffer();
    assert.ok(raw.some((byte, i) => i % 4 === 3 && byte > 0));
    images.add(raw.toString("base64"));
  }
  assert.equal(images.size, 18);
});
