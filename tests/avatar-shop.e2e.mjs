import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { shopItems, starter } from "../app/student/avatar/catalog.ts";

if (process.env.RUN_AVATAR_E2E !== "1") throw new Error("Set RUN_AVATAR_E2E=1.");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const cookies = new Map();
const student = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { cookies: {
  getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
  setAll: entries => entries.forEach(({ name, value }) => cookies.set(name, value)),
} });
const checked = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
const email = `shop-${randomUUID()}@example.test`, password = randomUUID();
const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
const buy = p_item => student.rpc("buy_avatar_item", { p_item });
const shop = async () => checked(await student.rpc("my_avatar_shop"));
let browser;
try {
  checked(await admin.from("profiles").update({ full_name: "Aurora", must_change_password: false }).eq("id", user.id));
  checked(await student.auth.signInWithPassword({ email, password }));
  const { visited_on } = checked(await student.rpc("student_streak"));
  const setDays = async (days, date = visited_on) => checked(await admin.from("student_streaks")
    .update({ visited_on: date, current_days: days, best_days: 30 }).eq("student_id", user.id));
  const save = look => student.from("student_avatars").upsert({ student_id: user.id, ...look });
  const offers = (await shop()).offers;
  assert.deepEqual(Object.keys(offers).sort(), shopItems.map(i => i.id).sort());
  for (const { category, id } of shopItems) {
    assert.ok(offers[id].days > 1 && offers[id].price > 0);
    const look = { ...starter, [category]: id };
    assert.equal((await save(look)).error?.code, "23514");
    assert.equal((await student.rpc("save_student_style", { p_avatar: look, p_worn: [] })).error?.code, "23514");
  }
  checked(await save({ ...starter, outfit: "none" }));
  await setDays(14);
  assert.equal((await buy("bear")).error.message, "low_aura");
  checked(await admin.from("practice_checks").insert(Array.from({ length: 140 }, () => ({
    student_id: user.id, question_id: randomUUID(), practice_day: visited_on, solved: true,
  }))));
  await setDays(14, new Date(Date.parse(visited_on) - 86400000).toISOString().slice(0,10));
  assert.equal((await buy("bear")).error.message, "short_streak");
  await setDays(2);
  assert.equal((await buy("bear")).error.message, "short_streak");
  await setDays(3);
  const responses = await Promise.all([buy("bear"), buy("bear")]);
  for (const response of responses) assert.equal(checked(response).balance, 125);
  assert.equal(checked(await student.rpc("my_cafe_shop")).balance, 125);
  assert.equal(checked(await student.rpc("my_practice_progress")).aura, 140);
  assert.equal((await save({ ...starter, hat: "bear" })).error?.code, "23514");
  await setDays(1);
  checked(await save({ ...starter, animal: "bear", outfit: "none" }));
  assert.deepEqual((await shop()).owned, ["bear"]);
  console.log("PASS streak, balance, concurrent checkout, both save paths, shared spending and permanent ownership.");

  await setDays(12);
  if (process.env.PLAYWRIGHT_MODULE) {
    const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
    const base = process.env.AVATAR_QA_BASE ?? "http://127.0.0.1:3416";
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const context = await browser.newContext({ viewport: { width: 1366, height: 850 } });
    await context.addCookies(Array.from(cookies, ([name, value]) => ({ name, value, url: base })));
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const button = name => page.getByRole("button", { name, exact: true });
    const shot = async name => {
      await page.waitForTimeout(450);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      if (process.env.AVATAR_SHOTS) await page.screenshot({ fullPage: true, path: process.env.AVATAR_SHOTS + "/" + name + ".png" });
    };
    assert.equal((await page.goto(base + "/student/avatar")).status(), 200);
    await button("Honey Bear").waitFor();
    await page.locator("fieldset").getByText("12-day streak", { exact: true }).waitFor();
    await shot("studio");
    await button("Aura shop →").click();
    await button(/^Jade Dragon,/).click();
    assert.ok(await button("2 more days").isDisabled());
    await shot("dragon");
    await button(/^Princess,/).click();
    await shot("princess");
    await button("Unlock for 45 Aura").click();
    await button("Princess").waitFor();
    assert.equal((await shop()).balance, 80);
    await button("Aura shop →").click();
    await button(/^Aurora Wings,/).click();
    for (const width of [390, 320, 900]) {
      await page.setViewportSize({ width, height: 844 });
      await shot("wings-" + width);
    }
    await button("Unlock for 80 Aura").click();
    await button("Aurora Wings").waitFor();
    await button("Save avatar").click();
    await page.waitForURL(base + "/student");
    await page.goto(base + "/student/avatar");
    await button("Princess").waitFor();
    assert.equal(await button("Princess").getAttribute("aria-pressed"), "true");
    await button("Extras").click();
    assert.equal(await button("Aurora Wings").getAttribute("aria-pressed"), "true");
    await shot("saved");
    assert.deepEqual(errors, []);
    console.log("PASS authenticated shop, previews, purchases, narrow layouts, save and reload on " + base);
  } else {
    checked(await buy("princess"));
    checked(await buy("aurora"));
  }
  assert.equal((await shop()).balance, 0);
  assert.equal((await buy("prism")).error.message, "low_aura");
} finally {
  if (browser) await browser.close();
  checked(await admin.auth.admin.deleteUser(user.id));
}
