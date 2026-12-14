import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_NOTIFICATIONS_E2E !== "1") throw new Error("Set RUN_NOTIFICATIONS_E2E=1.");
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
  const email = `alerts-${randomUUID()}@example.test`, password = randomUUID();
  const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
  users.push(user.id);
  checked(await admin.from("profiles").update({ full_name: name, must_change_password: false }).eq("id", user.id));
  checked(await client.auth.signInWithPassword({ email, password }));
  return { id: user.id, client, cookies, name };
}

const base = process.env.NOTIFY_QA_BASE ?? "http://127.0.0.1:3679";
const inbox = async (user, unread = false) => checked(await user.client.rpc("student_notification_inbox", {
  p_unread_only: unread, p_limit: 24,
}));
const shop = async (user, id) => checked(await user.client.rpc("my_cafe_shop", { p_class_id: id }));

try {
  const a = await account("Sofía"), b = await account("Mateo");
  for (const [name, members] of [["11A", [a]], ["11B", [a, b]]]) {
    const { id } = checked(await admin.from("classes").insert({
      name, grade_level: 11, academic_year: randomUUID(),
    }).select("id").single());
    classes.push(id);
    checked(await admin.from("class_members").insert(members.map(user => ({ class_id: id, student_id: user.id }))));
  }
  const day = checked(await b.client.rpc("my_practice_progress")).day;
  const yesterday = new Date(Date.parse(day) - 86400000).toISOString().slice(0, 10);
  checked(await admin.from("student_streaks").insert({
    student_id: a.id, visited_on: yesterday, current_days: 6, best_days: 6,
  }));
  checked(await a.client.rpc("student_streak"));
  checked(await a.client.rpc("student_streak"));
  const prize = await inbox(a);
  assert.equal(prize.unreadCount, 1);
  assert.equal(prize.notifications[0].kind, "streak_prize");
  assert.match(prize.notifications[0].title, /7-day/);
  checked(await admin.from("practice_checks").insert(Array.from({ length: 30 }, () => ({
    student_id: b.id, question_id: randomUUID(), practice_day: day, solved: true,
  }))));
  const room = await shop(b, classes[1]);
  const recipient = room.seats.find(s => !s.me);
  const errors = [];
  let page;
  const shot = async name => {
    if (process.env.NOTIFY_SCREENSHOTS) await page.screenshot({ path: process.env.NOTIFY_SCREENSHOTS + "/" + name + ".png" });
  };
  const button = name => page.getByRole("button", { name });
  if (process.env.PLAYWRIGHT_MODULE) {
    const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const context = await browser.newContext({ viewport: { width: 390, height: 840 } });
    await context.addCookies(Array.from(a.cookies, ([name, value]) => ({ name, value, url: base })));
    page = await context.newPage();
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(base + "/student/cafe");
    await button(/Notifications, 1 unread/).waitFor();
    await page.getByRole("combobox", { name: "Class", exact: true }).waitFor();
    await page.waitForTimeout(1300);
  }
  const cast = () => b.client.rpc("use_cafe_spell", {
    p_class_id: classes[1], p_seat: recipient.seat, p_spell: "love", p_effect: null,
  });
  const receipt = checked(await cast());
  assert.ok((await cast()).error);
  const notices = checked(await a.client.from("student_notifications").select("*").eq("kind", "cafe_spell"));
  assert.equal(notices.length, 1);
  const [spell] = notices;
  assert.equal(spell.source_id, receipt.effects[recipient.seat].active.id);
  assert.match(spell.body, /anonymous classmate sent you Love in 11B/);
  assert.ok(spell.href.includes(classes[1]));
  assert.ok(!JSON.stringify(spell).includes(b.id) && !JSON.stringify(spell).includes(b.name));
  assert.deepEqual((await inbox(b)).notifications, []);
  assert.deepEqual(checked(await b.client.from("student_notifications").select("*").eq("student_id", a.id)), []);
  const id = randomUUID(), at = new Date().toISOString();
  checked(await admin.from("sat_study_sessions").insert({
    student_id: a.id, mode: "daily", ids: [id], results: [{ id, at, answeredAt: at, isCorrect: true }],
  }));
  const feed = await inbox(a, true);
  assert.equal(feed.unreadCount, 4);
  assert.equal(feed.notifications.filter(n => n.kind === "daily_crown").length, 2);
  console.log("PASS private spell, no sender data, prize, two classes, replay protection and unread count.");
  if (page) {
    await button(/Notifications, 4 unread/).waitFor({ timeout: 12000 });
    await shot("live");
    await button(/Notifications, 4 unread/).click();
    await button(/Unread \(4\)/).click();
    await shot("inbox");
    await button(/A spell landed/).click();
    await page.getByRole("dialog").getByText("Love", { exact: true }).waitFor();
    assert.equal(await page.getByLabel("Class", { exact: true }).inputValue(), classes[1]);
    await page.keyboard.press("Escape");
    await button(/Notifications, 3 unread/).click();
    await button(/7-day streak!/).click();
    await button("Close prizes").waitFor();
    await button("Close prizes").click();
    await page.setViewportSize({ width: 1280, height: 850 });
    await button(/Notifications, 2 unread/).click();
    await button(/You earned the daily crown!.*11A/).click();
    await page.getByRole("dialog").getByText("Daily crown", { exact: true }).waitFor();
    await page.keyboard.press("Escape");
    await button(/Notifications, 1 unread/).click();
    await button(/^All$/).click();
    await button(/A spell landed/).waitFor();
    await shot("desktop");
    await button("Mark all read").click();
    await button(/Unread \(0\)/).waitFor();
    assert.equal((await inbox(a, true)).notifications.length, 0);
    assert.deepEqual(errors, []);
    console.log("PASS realtime, filters, room links, profile, prizes, individual and bulk reads on", base);
  }
} finally {
  if (browser) await browser.close();
  if (classes.length) checked(await admin.from("classes").delete().in("id", classes));
  for (const id of users) checked(await admin.auth.admin.deleteUser(id));
}
