import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import sharp from "sharp";
import { catalog, categories, isAvatar, randomAvatar, starter, tileColumn } from "../app/student/avatar/catalog.ts";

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
    const ids = Object.keys(catalog[key]);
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
