import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { textbookChapters } from "../data/sat-textbook.ts";
import { buildReadiness } from "../lib/sat-readiness.ts";

if (process.env.RUN_TODAY_E2E !== "1") throw new Error("Enable RUN_TODAY_E2E for a temporary student.");
const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
const base = process.env.TODAY_BASE ?? "http://127.0.0.1:3774";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const cookies = new Map();
const db = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { cookies: {
  getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
  setAll: entries => entries.forEach(({ name, value }) => cookies.set(name, value)),
} });
function checked({ data, error }) {
  if (error) throw new Error(error.message);
  return data;
}
const email = "today-" + randomUUID() + "@example.test";
const password = randomUUID() + "aA1!";
let student, browser, page;
try {
  student = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true })).user.id;
  checked(await admin.from("profiles").update({ role: "student", must_change_password: false }).eq("id", student));
  checked(await db.auth.signInWithPassword({ email, password }));
  const bookmark = async () => checked(await admin.from("today_progress").select("*").eq("student_id", student).single());
  const stats = async () => buildReadiness(checked(await db.rpc("my_sat_readiness")));
  browser = await chromium.launch({ channel: "chrome", headless: true });
  page = await browser.newPage({ viewport: { width: 1120, height: 850 } });
  await page.context().addCookies(Array.from(cookies, ([name, value]) => ({ name, value, url: base })));
  page.setDefaultTimeout(35000);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const button = name => page.locator("main").getByRole("button", { name });
  const check = button(/^Check answer$/);
  const wallet = page.getByRole("banner").getByRole("group", { name: "Aura balance" });
  const balance = n => wallet.locator("strong").getByText(String(n), { exact: true }).waitFor();
  const reward = wallet.getByText("+1 Aura", { exact: true });
  const shot = async name => {
    if (process.env.TODAY_SCREENSHOTS) await page.screenshot({ path: process.env.TODAY_SCREENSHOTS + "/" + name + ".png", fullPage: true });
  };
  const screen = async (width, name) => {
    await page.setViewportSize({ width, height: 850 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "overflow at " + width);
    await shot(name);
  };
  if (process.env.TODAY_DASHBOARD) {
    await page.goto(base + "/student", { waitUntil: "domcontentloaded" });
    await page.locator('main a[href="/student/today"]').waitFor();
    await shot("dashboard");
    await page.locator('main a[href="/student/today"]').click();
  } else await page.goto(base + "/student/today", { waitUntil: "domcontentloaded" });
  await check.waitFor();
  await balance(0);
  assert.equal(await reward.count(), 0);
  assert.ok((await db.from("today_progress").select("*")).error);
  const first = await bookmark();
  const answer = async (step, ok) => {
    const key = step.slot === undefined
      ? checked(await admin.from("question_keys").select("correct_answer").eq("question_id", step.id).single()).correct_answer
      : String(textbookChapters.find(c => c.slug === step.chapter).foundationSets.flat()[step.slot - 4].answer);
    const radios = page.locator('main input[type="radio"]');
    if (await radios.count()) {
      const values = await radios.evaluateAll(nodes => nodes.map(n => n.value));
      const index = values.findIndex(v => (v === key) === ok);
      assert.ok(index >= 0);
      await radios.nth(index).locator("..").click();
    } else await page.locator('main input[name="today"]').fill(ok ? key : "999998");
  };
  await answer(first.step, true);
  await button(/Pause/).click();
  await button(/Resume/).waitFor();
  assert.ok((await bookmark()).draft);
  await page.reload({ waitUntil: "domcontentloaded" });
  await check.waitFor();
  assert.equal((await bookmark()).revision, first.revision);
  assert.ok(await check.isEnabled());
  await page.getByRole("link", { name: "Café", exact: true }).click();
  const cafeToday = page.locator("main").getByRole("link", { name: "Today", exact: true });
  await cafeToday.waitFor();
  assert.equal(await cafeToday.getAttribute("href"), "/student/today");
  await screen(1120, "cafe");
  await screen(320, "cafe-phone");
  await cafeToday.click();
  await check.waitFor();
  assert.equal((await bookmark()).revision, first.revision);
  assert.ok(await check.isEnabled(), "Return from the café with the saved answer");
  await screen(1120, "today");
  for (const width of [1920, 1661, 1551, 1541, 1421, 1151, 1061, 911, 910, 420, 320]) {
    await page.setViewportSize({ width, height: 850 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Header overflow at " + width);
    const box = await wallet.boundingBox();
    assert.ok(box.x >= 0 && box.x + box.width <= width, "Aura visible at " + width);
  }
  await screen(320, "phone");
  await screen(390, "mobile");
  let earned = 0;
  const advance = async (right, next = /Next question/) => {
    if (!right) await reward.waitFor({ state: "hidden" });
    await check.click();
    await page.getByRole("heading", { name: right ? "Correct!" : "Not quite", exact: true }).waitFor();
    if (right) {
      await reward.waitFor();
      await balance(++earned);
    } else {
      await balance(earned);
      assert.equal(await reward.count(), 0);
    }
    await button(next).click();
  };
  for (let i = 0; i < 5; i++) {
    await check.waitFor();
    const row = await bookmark();
    assert.equal(row.step.skill, first.step.skill);
    if (i) await answer(row.step, true);
    if (!i) {
      await check.click();
      await button(/Next question/).waitFor();
      await reward.waitFor();
      await balance(++earned);
      assert.ok(await wallet.evaluate(el => el.getAnimations({ subtree: true }).length > 0));
      await shot("earned-aura");
      await page.reload({ waitUntil: "domcontentloaded" });
      await balance(1);
      assert.equal(await reward.count(), 0);
      await button(/Next question/).click();
    } else await advance(true, i === 4 ? /Next topic/ : /Next question/);
  }
  await check.waitFor();
  const second = await bookmark();
  assert.notEqual(second.step.skill, first.step.skill);
  const topic = (await stats()).domains.flatMap(d => d.topics).find(t => t.skill === first.step.skill);
  assert.equal(topic.streak, 5);
  assert.ok(topic.readiness > 65);
  assert.equal(checked(await db.rpc("check_today_sat", { p_revision: first.revision, p_answer: "1", p_helped: false })), null);
  assert.equal(checked(await db.rpc("my_practice_progress")).aura, 5);
  console.log("PASS resume, feedback, five distinct answers, progression, stale tab and Aura", topic.readiness);
  for (let i = 0; i < 2; i++) {
    await check.waitFor();
    await answer((await bookmark()).step, false);
    await advance(false);
  }
  await button(/Skip to practice/).waitFor();
  await screen(390, "review");
  assert.ok(await page.locator("main iframe").count());
  await button(/Skip to practice/).click();
  for (let i = 0; i < 3; i++) {
    await check.waitFor();
    const row = await bookmark();
    assert.equal(row.step.kind, "Foundations");
    await answer(row.step, true);
    await advance(true, i === 2 ? /Back to SAT/ : /Next question/);
  }
  await check.waitFor();
  assert.equal((await bookmark()).step.skill, second.step.skill);
  assert.equal((await bookmark()).step.slot, undefined);
  const credits = checked(await db.from("foundation_progress").select("chapter,slot,response"));
  assert.equal(credits.length, 3);
  assert.equal(checked(await db.rpc("my_practice_progress_with_balance")).balance, 8);
  // The same textbook slot cannot pay twice, and placement is unscored.
  checked(await admin.from("foundation_progress").upsert([
    { student_id: student, ...credits[0] },
    { student_id: student, chapter: "diagnostic-v1", slot: -1, response: "01230123" },
  ]));
  assert.equal(checked(await db.rpc("my_practice_progress_with_balance")).balance, 8);
  assert.equal((await stats()).total, 7);
  assert.equal((await bookmark()).answered, 10);
  assert.deepEqual(errors, []);
  console.log("PASS two misses, video, skippable lesson, three saved basics and return to SAT", base);
} catch (error) {
  if (page) console.error((await page.locator("main").innerText({ timeout: 2000 }).catch(() => "No main")).slice(0, 550));
  throw error;
} finally {
  try { await browser?.close(); }
  finally { if (student) checked(await admin.auth.admin.deleteUser(student)); }
}
