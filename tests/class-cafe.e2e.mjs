import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_CAFE_E2E !== "1") throw new Error("Set RUN_CAFE_E2E=1.");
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
  const email = `cafe-${randomUUID()}@example.test`, password = randomUUID();
  const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
  users.push(user.id);
  checked(await admin.from("profiles").update({ full_name: name, must_change_password: false }).eq("id", user.id));
  checked(await client.auth.signInWithPassword({ email, password }));
  return { id: user.id, client, cookies, name };
}

try {
  const a = await account("Sofía"), b = await account("Mateo"), c = await account("Lucas");
  const cafe = async (id = null) => checked(await a.client.rpc("my_class_cafe", { p_class_id: id }));
  assert.deepEqual(await cafe(), { room: null, rooms: [], seats: [] });
  const year = randomUUID();
  for (const [name, group] of [["11A", [a, b]], ["11B", [c]]]) {
    const { id } = checked(await admin.from("classes").insert({ name, grade_level: 11, academic_year: year }).select("id").single());
    classes.push(id);
    checked(await admin.from("class_members").insert(group.map(student => ({
      class_id: id, student_id: student.id, nickname: student.name,
    }))));
  }
  assert.equal((await a.client.rpc("my_class_cafe", { p_class_id: classes[1] })).error?.code, "42501");
  assert.ok((await a.client.from("student_presence").select("*")).error);
  assert.ok((await a.client.rpc("class_solve_standings", {
    viewer: c.id, classroom: classes[1], include_week: true,
  })).error);
  const initial = await cafe();
  assert.equal(initial.seats.length, 2);
  assert.ok(initial.seats[0].me && initial.seats[0].online);
  assert.equal(initial.seats[1].online, false);
  assert.ok(initial.seats.every(student => !student.crowned));
  assert.ok(!JSON.stringify(initial).includes(b.id));

  const now = new Date();
  const local = new Date(now.getTime() - 5 * 3600000);
  const yesterday = new Date(now.getTime() - 86400000);
  const gifts = { 2: 0, 5: 1, 7: 1, 14: 0 };
  checked(await admin.from("student_streaks").insert({
    student_id: b.id, visited_on: local.toISOString().slice(0, 10),
    best_days: 14, current_days: 7, gifts, equipped: 5,
  }));
  checked(await admin.from("student_avatars").insert({
    student_id: b.id, animal: "capybara", outfit: "ruana", hat: "cap", extra: "glasses",
  }));
  const ids = [randomUUID(), randomUUID(), randomUUID()];
  checked(await admin.from("sat_study_sessions").insert({
    student_id: b.id, ids, mode: "daily",
    results: [now, now, yesterday, new Date(now.getTime() - 7 * 86400000)].map((at, i) => ({
      id: ids[Math.max(0, i - 1)], at: now.toISOString(), answeredAt: at.toISOString(), isCorrect: true,
    })),
  }));
  checked(await b.client.rpc("student_presence_ping"));
  const peer = (await cafe()).seats[1];
  assert.ok(peer.online && peer.crowned && !peer.me);
  assert.equal(peer.streak, 7);
  assert.equal(peer.avatar.animal, "capybara");
  assert.equal(peer.today, 1);
  assert.equal(peer.week, local.getUTCDay() === 1 ? 1 : 2);
  assert.deepEqual(peer.gifts, gifts);
  checked(await admin.from("student_presence").update({ seen_at: yesterday.toISOString() }).eq("student_id", b.id));
  assert.equal((await cafe()).seats[1].online, false);
  checked(await admin.from("class_members").insert({ class_id: classes[1], student_id: a.id, nickname: a.name }));
  assert.equal((await cafe()).rooms.length, 2);
  const other = await cafe(classes[1]);
  assert.ok(other.seats.every(student => !student.crowned));
  assert.notEqual(other.seats[0].seat, initial.seats[0].seat);
  assert.equal(other.seats[1].name, c.name);
  console.log("PASS class privacy, multiple rooms, online expiry, avatar, gifts, solve periods and crown.");

  if (process.env.PLAYWRIGHT_MODULE) {
    const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
    const base = process.env.CAFE_QA_BASE ?? "http://localhost:3000";
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const context = await browser.newContext({ viewport: { width: 1280, height: 820 } });
    await context.addCookies(Array.from(a.cookies, ([name, value]) => ({ name, value, url: base })));
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(base + "/student");
    await page.getByRole("link", { name: "Café", exact: true }).click();
    await page.waitForURL("**/student/cafe");
    const leader = page.getByRole("button", { name: /Mateo.*Offline.*Daily crown/i });
    await leader.waitFor();
    assert.equal(await page.locator("button[data-champion=true]").count(), 1);
    assert.equal(await leader.getAttribute("data-place"), "1");
    const second = page.locator('button[data-place="2"]');
    assert.ok((await leader.boundingBox()).y < (await second.boundingBox()).y);
    const music = page.getByRole("button", { name: "Café music" });
    assert.ok(await page.locator("audio").evaluate(el => el.paused && el.muted));
    await music.click();
    await page.waitForFunction(() => {
      const audio = document.querySelector("audio");
      return !audio.paused && !audio.muted && audio.currentTime > 0;
    });
    await music.click();
    assert.ok(await page.locator("audio").evaluate(el => el.paused && el.muted));
    const picker = page.getByLabel("Choose soundtrack");
    await picker.click();
    const panel = page.getByRole("region", { name: "Café soundtrack" });
    for (const [name, file] of [["Rain", "rain"], ["Ocean waves", "waves"], ["Café sounds", "cafe"], ["Lo-fi radio", "lofi"]]) {
      await panel.getByRole("button", { name: "Play " + name }).click();
      await page.waitForFunction(file => {
        const audio = document.querySelector("audio");
        return audio.currentSrc.endsWith("/" + file + ".mp3") && !audio.paused && !audio.muted && audio.currentTime > 0;
      }, file);
    }
    await panel.getByRole("slider").press("ArrowRight");
    await page.keyboard.press("Escape");
    await panel.waitFor({ state: "hidden" });
    const track = await page.locator("audio").elementHandle();
    const position = await track.evaluate(el => el.currentTime);
    await page.getByRole("navigation", { name: "Student navigation" }).getByText("Practice").click();
    await page.waitForURL("**/student/practice");
    assert.ok(await track.evaluate((el, t) => el.isConnected && el.currentTime > t && el.volume === .51 && !el.paused, position));
    await page.getByRole("button", { name: "Pause Lo-fi radio" }).click();
    assert.ok(await track.evaluate(el => el.paused && el.muted));
    await page.getByRole("button", { name: "Play Lo-fi radio" }).click();
    await page.getByRole("link", { name: "Café", exact: true }).click();
    await page.waitForURL("**/student/cafe");
    assert.ok(await track.evaluate(el => el.isConnected && !el.paused && !el.muted));
    await music.click();
    await leader.click();
    const dialog = page.getByRole("dialog");
    await dialog.getByText("7 days").waitFor();
    await dialog.getByText("Coffee", { exact: false }).waitFor();
    assert.equal(await dialog.getByRole("listitem").count(), 4);
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await page.setViewportSize({ width: 320, height: 710 });
    await picker.click();
    await panel.waitFor();
    assert.ok(await panel.evaluate(el => el.getBoundingClientRect().left >= 0 && el.getBoundingClientRect().right <= innerWidth));
    await page.keyboard.press("Escape");
    await page.getByLabel("Class", { exact: true }).selectOption(classes[1]);
    await page.getByRole("button", { name: /Lucas.*Offline/i }).click();
    await dialog.getByText("0 days").waitFor();
    await dialog.getByRole("button", { name: "Close" }).click();
    assert.equal(await page.locator("button[data-champion=true]").count(), 0);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const practice = page.locator("main").getByRole("link", { name: "Practice", exact: true });
    assert.equal(await practice.getAttribute("href"), "/student/practice");
    const scene = page.locator("main [data-period]");
    assert.ok(await scene.evaluate(el => el.getAnimations({ subtree: true }).length > 0));
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await scene.evaluate(el => el.getAnimations({ subtree: true }).length), 0);
    // A tab left open should catch up to Bogotá time when the student returns.
    for (const [utcHour, period] of [[10, "dawn"], [12, "day"], [22, "sunset"], [23, "evening"], [1, "night"]]) {
      await page.clock.setFixedTime(new Date(Date.UTC(2026, 11, 14, utcHour)));
      await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
      await page.locator(`main [data-period="${period}"]`).waitFor({ timeout: 3000 });
    }
    assert.deepEqual(errors, []);
    console.log("PASS dashboard to café, all soundtracks, continuous playback through practice, profile, keyboard, mobile and class switch on " + base);
  }
} finally {
  if (browser) await browser.close();
  if (classes.length) checked(await admin.from("classes").delete().in("id", classes));
  for (const id of users) checked(await admin.auth.admin.deleteUser(id));
}
