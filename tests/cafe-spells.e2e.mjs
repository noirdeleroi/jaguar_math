import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_SPELLS_E2E !== "1") throw new Error("Set RUN_SPELLS_E2E=1.");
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
  const email = `spell-${randomUUID()}@example.test`, password = randomUUID();
  const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
  users.push(user.id);
  checked(await admin.from("profiles").update({ full_name: name, must_change_password: false }).eq("id", user.id));
  checked(await client.auth.signInWithPassword({ email, password }));
  return { id: user.id, client, cookies, name };
}

const shop = async (student, room = classes[0]) =>
  checked(await student.client.rpc("my_cafe_shop", { p_class_id: room }));
const cast = (student, seat, kind, effect = null) => student.client.rpc("use_cafe_spell", {
  p_class_id: classes[0], p_seat: seat, p_spell: kind, p_effect: effect,
});

async function seed(student, amount, animal, hat) {
  const day = checked(await student.client.rpc("my_practice_progress")).day;
  if (amount) checked(await admin.from("practice_checks").insert(
    Array.from({ length: amount }, () => ({
      student_id: student.id, question_id: randomUUID(), practice_day: day, solved: true,
    }))
  ));
  checked(await admin.from("student_avatars").insert({
    student_id: student.id, animal, hat, outfit: "colombia", extra: "none",
  }));
}

try {
  const a = await account("Sofía"), b = await account("Mateo"), c = await account("Luna");
  const d = await account("Leo"), e = await account("Emilia"), f = await account("Felipe");
  for (const [name, group] of [["11A", [a, b, c, d, e, f]], ["11B", [a, b]]]) {
    const { id } = checked(await admin.from("classes").insert({
      name, grade_level: 11, academic_year: randomUUID(),
    }).select("id").single());
    classes.push(id);
    checked(await admin.from("class_members").insert(group.map(user => ({ class_id: id, student_id: user.id }))));
  }
  await Promise.all([
    seed(a, 40, "jaguar", "none"), seed(b, 10, "dog", "cap"), seed(c, 0, "cat", "bow"),
    seed(d, 10, "capybara", "beanie"), seed(e, 10, "rabbit", "flower"), seed(f, 30, "monkey", "santa"),
  ]);
  // The recipient leads the class so both the crown and spell render together.
  const problem = randomUUID(), now = new Date().toISOString();
  checked(await admin.from("sat_study_sessions").insert({
    student_id: b.id, ids: [problem], mode: "daily", finished_at: now,
    results: [{ id: problem, answer: "1", answeredAt: now, at: now, isCorrect: true }],
  }));
  const initial = await shop(a);
  assert.ok(initial.seats.find(s => s.name === b.name).crowned);
  const seat = person => initial.seats.find(s => s.name === person.name).seat;
  assert.equal(initial.balance, 40);
  assert.equal((await cast(a, seat(a), "cloud")).error.code, "42501");
  assert.equal((await cast(a, seat(b), "rain")).error.message, "invalid_spell");
  assert.equal((await cast(c, seat(b), "sun")).error.message, "low_aura");
  const other = await shop(a, classes[1]);
  assert.equal((await cast(a, other.seats[1].seat, "ghost")).error.code, "42501");
  assert.equal((await c.client.rpc("my_cafe_shop", { p_class_id: classes[1] })).error.code, "42501");
  assert.equal((await shop(a)).balance, 40);

  const base = process.env.SPELLS_QA_BASE ?? "http://127.0.0.1:3594";
  const errors = [];
  async function visit(student, width) {
    const context = await browser.newContext({ viewport: { width, height: 850 } });
    await context.addCookies(Array.from(student.cookies, ([name, value]) => ({ name, value, url: base })));
    const page = await context.newPage();
    page.on("pageerror", error => errors.push(error.message));
    checked(await student.client.rpc("student_streak"));
    await page.goto(base + "/student/cafe");
    await page.getByRole("button", { name: /Spell shop/ }).waitFor();
    return page;
  }
  async function shot(page, name) {
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(350);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), name);
    if (process.env.SPELLS_SCREENSHOTS) {
      await page.screenshot({ path: process.env.SPELLS_SCREENSHOTS + "/" + name + ".png", fullPage: true });
    }
  }
  const button = (page, name) => page.getByRole("button", { name });
  async function checkSeating(page) {
    const rows = await page.locator("button[data-place]").evaluateAll(tables =>
      tables.map(table => table.getBoundingClientRect().top));
    assert.equal(rows.length, 6);
    assert.ok(rows[0] < rows[1] && rows[1] === rows[2] && rows[2] === rows[3]);
    assert.ok(rows[3] < rows[4] && rows[4] === rows[5]);
    assert.equal(await button(page, /Mateo.*Daily crown/).getAttribute("data-place"), "1");
  }
  if (process.env.PLAYWRIGHT_MODULE) {
    const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const page = await visit(a, 1280);
    await checkSeating(page);
    await button(page, /Mateo/).click();
    await button(page, /Cast a spell/).click();
    await shot(page, "shop");
    await button(page, /Cast Drizzle on Mateo/).click();
    await button(page, "Back to café").click();
    await button(page, /Spell shop.*30 Aura/).click();
    await button(page, "Sunshine").click();
    await page.getByLabel("Classmate").selectOption({ label: "Luna" });
    await button(page, /Cast Sunshine on Luna/).click();
    await button(page, "Back to café").click();
    await button(page, /Luna.*Sunshine/).waitFor();
    await shot(page, "spell-tables");
    await page.goto(base + "/student");
    await button(page, "Achievements").click();
    await page.getByText("40 Aura earned").waitFor();
    assert.equal(await page.getByText("✓ Earned").count(), 2);
  } else {
    checked(await cast(a, seat(b), "cloud"));
    checked(await cast(a, seat(c), "sun"));
  }
  const after = await shop(a);
  assert.equal(after.balance, 20);
  assert.equal((await cast(a, seat(d), "love")).error.message, "low_aura");
  assert.equal((await shop(a)).balance, 20);
  if (browser) {
    const page = await visit(f, 390);
    await button(page, /Sofía/).click();
    await button(page, /Cast a spell/).click();
    await button(page, /Love.*30 Aura/).click();
    await shot(page, "love-shop");
    await button(page, /Cast Love on Sofía.*30 Aura/).click();
    await button(page, "Back to café").click();
    const hearts = button(page, /Sofía.*Love/).locator('[data-spell="love"] svg');
    await hearts.waitFor();
    assert.equal(await hearts.evaluate(el => el.getAnimations({ subtree: true }).length), 10);
    await shot(page, "love-table");
    await button(page, /Sofía.*Love/).click();
    await shot(page, "love-profile");
    await page.keyboard.press("Escape");
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await hearts.evaluate(el => el.getAnimations({ subtree: true }).length), 0);
    await page.context().close();
  } else checked(await cast(f, seat(a), "love"));
  const love = await shop(f);
  assert.equal(love.balance, 0);
  assert.equal(love.earned, 30);
  assert.equal(love.effects[seat(a)].active.kind, "love");
  assert.equal((await shop(a)).effects[seat(a)].active.kind, "love");
  assert.equal(after.earned, 40);
  assert.equal((await shop(a, classes[1])).balance, 20);
  assert.deepEqual((await shop(a, classes[1])).effects, {});
  const spell = after.effects[seat(b)].active;
  const length = Date.parse(spell.endsAt) - Date.parse(after.asOf);
  assert.ok(length <= 7 * 86400000 && length > 7 * 86400000 - 120000);
  assert.equal(spell.kind, "cloud");
  assert.equal((await cast(a, seat(b), "clear", spell.id)).error.code, "42501");
  assert.equal((await cast(b, seat(b), "clear", randomUUID())).error.message, "no_spell");
  assert.equal((await cast(a, seat(b), "ghost")).error.message, "protected");
  assert.equal((await cast(c, seat(c), "clear", after.effects[seat(c)].active.id)).error.message, "low_aura");
  assert.ok(!JSON.stringify(after).includes(b.id));
  console.log("PASS class boundaries, target restrictions, costs, lifetime badges and seven-day duration.");

  const race = await Promise.all([cast(a, seat(d), "bubbles"), cast(e, seat(d), "bubbles")]);
  assert.equal(race.filter(result => !result.error).length, 1);
  assert.equal(race.find(result => result.error).error.message, "protected");
  assert.equal((await shop(a)).balance + (await shop(e)).balance, 20);
  const double = await Promise.all([cast(d, seat(e), "ghost"), cast(d, seat(f), "ghost")]);
  assert.equal(double.filter(result => !result.error).length, 1);
  assert.equal(double.find(result => result.error).error.message, "low_aura");
  assert.equal((await shop(d)).balance, 0);
  if (browser) {
    const page = await visit(b, 390);
    await checkSeating(page);
    await shot(page, "spell-mobile");
    await page.setViewportSize({ width: 1280, height: 850 });
    await shot(page, "spell-party");
    await page.setViewportSize({ width: 390, height: 850 });
    await button(page, /My spell.*Drizzle/).click();
    await shot(page, "spell-clear");
    await button(page, /Clear spell.*2 Aura/).click();
    await button(page, "Back to café").click();
    await button(page, /Spell shop.*9 Aura/).click();
    await page.setViewportSize({ width: 320, height: 680 });
    await shot(page, "shop-small");
    assert.ok(await page.getByRole("dialog").evaluate(el => el.scrollWidth <= el.clientWidth));
    assert.ok(await button(page, /Cast Drizzle/).isDisabled());
    await button(page, /Love.*30 Aura/).click();
    await page.getByText(/21 more Aura needed/).waitFor();
    assert.ok(await button(page, /Cast Love/).isDisabled());
    await page.keyboard.press("Escape");
    await page.goto(base + "/student");
    await button(page, "Achievements").click();
    await page.getByText("11 Aura earned").waitFor();
    assert.equal(await page.getByText("✓ Earned").count(), 2);
    assert.deepEqual(errors, []);
  } else checked(await cast(b, seat(b), "clear", spell.id));
  assert.equal((await cast(b, seat(b), "clear", spell.id)).error.message, "no_spell");
  assert.equal((await cast(a, seat(b), "sun")).error.message, "protected");
  const cleared = await shop(b);
  assert.equal(cleared.balance, 9);
  assert.equal(cleared.earned, 11);
  assert.equal(cleared.effects[seat(b)].active, undefined);
  assert.equal(Date.parse(cleared.effects[seat(b)].protectedUntil) - Date.parse(spell.endsAt), 86400000);
  console.log("PASS concurrent spending, no stacking, early clear, protection and retained badges on", base);
} finally {
  if (browser) await browser.close();
  if (classes.length) checked(await admin.from("classes").delete().in("id", classes));
  for (const id of users) checked(await admin.auth.admin.deleteUser(id));
}
