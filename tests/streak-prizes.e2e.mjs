import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_PRIZES_E2E !== "1") throw new Error("Set RUN_PRIZES_E2E=1.");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const checked = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
const users = [], classes = [];
let browser;

async function account(name) {
  const cookies = new Map();
  const client = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { cookies: {
    getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
    setAll: entries => entries.forEach(({ name, value }) => cookies.set(name, value)),
  } });
  const email = `prizes-${randomUUID()}@example.test`, password = randomUUID();
  const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
  users.push(user.id);
  checked(await admin.from("profiles").update({ full_name: name, must_change_password: false }).eq("id", user.id));
  checked(await client.auth.signInWithPassword({ email, password }));
  return { id: user.id, client, cookies, name };
}

try {
  const a = await account("Sofía"), b = await account("Mateo");
  const group = checked(await admin.from("classes").insert({
    name: "11A", grade_level: 11, academic_year: randomUUID(),
  }).select("id").single());
  classes.push(group.id);
  checked(await admin.from("class_members").insert([a,b].map(user => ({
    class_id: group.id, student_id: user.id, nickname: user.name,
  }))));
  const visit = async (args = {}) => checked(await a.client.rpc("student_streak", args));
  const peer = async () => checked(await b.client.rpc("my_class_cafe")).seats.find(seat => !seat.me);
  const first = await visit();
  const earlier = n => new Date(Date.parse(first.visited_on) - n * 86400000).toISOString().slice(0, 10);
  const set = async (days, values = {}) => checked(await admin.from("student_streaks")
    .update({ visited_on: earlier(days), ...values }).eq("student_id", a.id));
  const claim = (id, side) => visit({ p_action: "claim", p_day: id, p_choice: side });
  const baseAvatar = { animal: "jaguar", outfit: "colombia", extra: "glasses", hat: "vueltiao" };
  assert.deepEqual(first.waiting, []);
  assert.ok((await a.client.rpc("save_student_style", { p_avatar: baseAvatar, p_worn: [104] })).error);
  assert.ok((await a.client.rpc("student_streak", { p_action: "wear", p_day: 103, p_choice: 1 })).error);
  await set(1);
  const visits = await Promise.all([visit(), visit()]);
  assert.equal(visits.filter(res => res.first_visit).length, 1);
  assert.deepEqual(visits[0].waiting, [2]);
  assert.deepEqual((await claim(2, 0)).gifts, { 2: 0 });
  assert.deepEqual((await claim(2, 1)).gifts, { 2: 0 });
  const gifts = { 2: 0, 101: 1, 102: 0, 103: 1, 104: 0, 105: 1 };
  const worn = [103, 104, 105];
  await set(2, { current_days: 11, best_days: 11, gifts, worn });
  const absent = await peer();
  assert.equal(absent.streak, 0);
  assert.deepEqual(absent.worn, [103,104]);
  assert.equal(absent.gifts[105], undefined);
  const returned = await visit();
  assert.deepEqual(returned.gifts, absent.gifts);
  assert.equal(returned.lost, 1);
  assert.equal(returned.best_days, 11);
  assert.equal(returned.current_days, 1);
  assert.equal((await visit()).lost, 0);
  assert.ok((await a.client.rpc("student_streak", { p_action: "claim", p_day: 105, p_choice: 0 })).error);
  await set(10);
  assert.deepEqual((await peer()).gifts, {});
  const reset = await visit();
  assert.deepEqual(reset.worn, []);
  assert.equal(reset.equipped, null);
  assert.deepEqual(reset.waiting, []);
  await set(1);
  assert.deepEqual((await visit()).waiting, [2]);
  console.log("PASS simultaneous visits, eligibility, expiry while offline, return, loss and re-earning.");

  if (process.env.PLAYWRIGHT_MODULE) {
    await set(1, { current_days: 12, best_days: 12, waiting: [], gifts: { ...gifts, 5: 0, 7: 1 }, worn });
    checked(await a.client.rpc("save_student_style", { p_avatar: baseAvatar, p_worn: worn }));
    checked(await admin.from("student_streaks").insert({
      student_id: b.id, visited_on: first.visited_on, current_days: 13, best_days: 13, equipped: 2,
      gifts: {2: 1,101: 0,102: 1,103: 0,104: 1,105: 0,106: 1}, worn: [...worn, 106],
    }));
    const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
    const base = process.env.PRIZES_QA_BASE ?? "http://127.0.0.1:3398";
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const context = await browser.newContext({ viewport: { width: 1280, height: 840 } });
    await context.addCookies(Array.from(a.cookies, ([name, value]) => ({ name, value, url: base })));
    const page = await context.newPage();
    const errors = [];
    page.setDefaultTimeout(20000);
    page.on("pageerror", error => errors.push(error.message));
    const button = name => page.getByRole("button", { name, exact: true });
    const shot = async name => {
      await page.waitForTimeout(650);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      if (process.env.PRIZES_SCREENSHOTS) await page.screenshot({ path: process.env.PRIZES_SCREENSHOTS + "/" + name + ".png" });
    };
    await page.goto(base + "/student");
    await button("Unwrap").waitFor();
    assert.doesNotMatch(await page.locator("body").innerText(), /Next gift|Day 13|Galaxy cap|Toucan hat|tomorrow for/i);
    await shot("wrapped");
    await button("Unwrap").click();
    await shot("choice");
    await button("Galaxy cap").click();
    await button("Keep Galaxy cap").click();
    await button("Wear prize").waitFor();
    await shot("won");
    await button("Wear prize").click();
    await button("Take off").waitFor();
    await button("Done").click();
    assert.equal(await button("My prize collection").locator("[role=img]").count(), 9);
    await shot("shelf");
    await page.setViewportSize({ width: 375, height: 830 });
    await shot("mobile");
    await page.getByRole("link", { name: "Café", exact: true }).click();
    await page.getByRole("button", { name: /Mateo/ }).waitFor();
    await shot("tables");
    await page.getByRole("button", { name: /Sofía/ }).click();
    assert.equal(await page.getByRole("listitem").count(), 9);
    assert.doesNotMatch(await page.getByRole("dialog").innerText(), /Day [0-9]/);
    await page.keyboard.press("Escape");
    await page.goto(base + "/student/avatar");
    await page.locator('[data-gear="watch"]').waitFor();
    await button("Extras").click();
    await shot("studio");
    await button("Neon watch").waitFor();
    await button("Neon watch").click();
    await button("Save avatar").click();
    await page.waitForURL(base + "/student");
    assert.deepEqual((await peer()).worn, [103,104,106]);
    assert.deepEqual(errors, []);
    console.log("PASS surprise, prize choice, combined wearables, dashboard, café and studio on " + base);
  }
} finally {
  if (browser) await browser.close();
  if (classes.length) checked(await admin.from("classes").delete().in("id", classes));
  for (const id of users) checked(await admin.auth.admin.deleteUser(id));
}
