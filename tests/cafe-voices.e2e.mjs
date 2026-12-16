import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_VOICES_E2E !== "1") throw new Error("Set RUN_VOICES_E2E=1.");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const checked = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
const users = [], classes = [];
let browser;

async function account(name, role = "student") {
  const cookies = new Map();
  const client = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { cookies: {
    getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
    setAll: entries => entries.forEach(({ name, value }) => cookies.set(name, value)),
  } });
  const email = `bear-voices-${randomUUID()}@example.test`, password = randomUUID();
  const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
  users.push(user.id);
  checked(await admin.from("profiles").update({ full_name: name, role, must_change_password: false }).eq("id", user.id));
  checked(await client.auth.signInWithPassword({ email, password }));
  return { id: user.id, client, cookies, name };
}

const base = process.env.VOICES_BASE ?? "http://127.0.0.1:3897";
const shop = async user => checked(await user.client.rpc("my_cafe_shop", { p_class_id: classes[0] }));
const play = (user, voice, id = randomUUID()) => user.client.rpc("play_cafe_voice", {
  p_class_id: classes[0], p_voice: voice, p_request: id,
});

try {
  const teacher = await account("Bear", "teacher"), student = await account("Luna"), other = await account("Sol");
  const { id } = checked(await admin.from("classes").insert({
    teacher_id: teacher.id, name: "Math Club", grade_level: 11, academic_year: randomUUID(),
  }).select("id").single());
  classes.push(id);
  checked(await admin.from("class_members").insert({ class_id: id, student_id: student.id }));
  assert.ok((await student.client.from("cafe_voice_clips").select("voice")).error);
  assert.equal((await play(other, "omg")).error.code, "42501");
  assert.equal((await play(student, "bad")).error.code, "22023");
  assert.equal((await play(student, "omg")).error.message, "low_aura");
  const clips = {};
  for (const voice of ["omg", "chopchop"]) {
    clips[voice] = checked(await play(teacher, voice)).mp3;
    const size = Buffer.from(clips[voice], "base64").length;
    assert.ok(size > 1000 && size < 10000);
  }
  assert.notEqual(clips.omg, clips.chopchop);
  const [{ seat }] = (await shop(teacher)).seats;
  const credit = async amount => checked(await teacher.client.rpc("teacher_cafe_action", {
    p_class_id: id, p_seat: seat, p_action: "aura", p_amount: amount, p_request: randomUUID(),
  }));
  const progress = async () => checked(await student.client.rpc("my_practice_progress_with_balance"));
  await credit(11);
  assert.equal((await progress()).balance, 11);
  const request = randomUUID();
  const retry = await Promise.all([play(student, "omg", request), play(student, "omg", request)]);
  for (const receipt of retry.map(checked)) {
    assert.equal(receipt.mp3, clips.omg);
    assert.equal(receipt.balance, 6);
  }
  assert.equal((await progress()).balance, 6);
  assert.equal((await play(student, "chopchop", request)).error.code, "22023");
  const race = await Promise.all([play(student, "omg"), play(student, "chopchop")]);
  assert.equal(race.filter(r => r.error?.message === "low_aura").length, 1);
  assert.equal(race.filter(r => r.data?.balance === 1).length, 1);
  assert.equal(checked(await student.client.rpc("my_avatar_shop")).balance, 1);
  assert.equal((await shop(student)).earned, 11);
  const { balance, aura } = await progress();
  assert.deepEqual({ balance, aura }, { balance: 1, aura: 11 });
  console.log("PASS class access, private clips, teacher previews, concurrent plays, retries and wallet");

  if (process.env.PLAYWRIGHT_MODULE) {
    checked(await student.client.rpc("student_streak"));
    const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const errors = [];
    async function visit(user, path, width) {
      const context = await browser.newContext({ viewport: { width, height: 800 } });
      await context.addCookies(Array.from(user.cookies, ([name, value]) => ({ name, value, url: base })));
      const page = await context.newPage();
      page.on("pageerror", e => errors.push(e.message));
      await page.addInitScript(() => {
        window.started = [];
        const start = AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start = function (...args) {
          const result = start.apply(this, args);
          window.started.push([this.buffer.duration, this.context.state, this.buffer.numberOfChannels]);
          return result;
        };
      });
      await page.goto(base + "/" + path + "/cafe?class=" + id);
      await page.getByRole("button", { name: /Bear Barista/ }).waitFor();
      return page;
    }
    async function check(page, name) {
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      if (process.env.VOICE_SHOTS) await page.screenshot({ path: process.env.VOICE_SHOTS + "/" + name + ".png" });
    }
    const page = await visit(student, "student", 360);
    const click = name => page.getByRole("button", { name }).click();
    async function checkDashboard(available, earned) {
      await page.goto(base + "/student");
      await page.getByRole("button", { name: "Achievements" }).getByText(available + " Aura", { exact: true }).waitFor();
      await click("Achievements");
      const dialog = page.getByRole("dialog", { name: "Achievements" });
      await dialog.getByText(available + " Aura available").waitFor();
      await dialog.getByText(earned + " Aura earned").waitFor();
      assert.equal(await dialog.getByText("✓ Earned").count(), 2);
    }
    await checkDashboard(1, 11);
    const subscribed = page.waitForResponse(r => r.url().includes("student_notification_inbox"));
    await page.goto(base + "/student/study?view=build");
    const bar = page.getByRole("complementary", { name: "Practice progress" });
    const wallet = page.getByRole("banner").getByRole("group", { name: "Aura balance" });
    const balanceInHeader = value => wallet.locator("strong").getByText(String(value), { exact: true }).waitFor();
    await bar.getByText("Aura balance").waitFor();
    await bar.locator("b").last().getByText("1", { exact: true }).waitFor();
    await balanceInHeader(1);
    await page.getByRole("button", { name: /Notifications/ }).waitFor();
    await subscribed;
    await credit(9);
    await wallet.getByText("+9 Aura", { exact: true }).waitFor();
    await balanceInHeader(10);
    await page.goto(base + "/student/cafe?class=" + id);
    await page.getByRole("button", { name: /Bear Barista/ }).waitFor();
    await check(page, "cafe-mobile");
    await click(/Bear Barista/);
    await page.getByText("10 Aura available").waitFor();
    await check(page, "voices-mobile");
    // Drop the first response after the database commits the charge.
    await page.route("**/rpc/play_cafe_voice", async route => {
      await route.fetch();
      await route.abort();
    }, { times: 1 });
    await click(/Play OMG/);
    await click(/Retry OMG/);
    await page.getByText("5 Aura available").waitFor();
    await click(/Play ChopChop/);
    await page.getByText(/Earn 5 more Aura/).waitFor();
    assert.ok(await page.getByRole("button", { name: /Play OMG/ }).isDisabled());
    const starts = await page.evaluate(() => window.started);
    assert.equal(starts.length, 2);
    for (const [duration, state, channels] of starts) {
      assert.ok(duration > .55 && duration < .8);
      assert.equal(state, "running");
      assert.equal(channels, 1);
    }
    assert.ok(starts[0][0] > starts[1][0]);
    await click("Close voices");
    await balanceInHeader(0);
    assert.equal(await wallet.getByRole("status").innerText(), "");
    await page.getByRole("button", { name: /Spell shop.*0 Aura/ }).waitFor();
    assert.equal((await shop(student)).balance, 0);
    await checkDashboard(0, 20);
    await page.context().close();
    const preview = await visit(teacher, "teacher", 1280);
    await check(preview, "cafe-desktop");
    await preview.getByRole("button", { name: /Bear Barista/ }).click();
    await preview.getByText("Free teacher preview").waitFor();
    await preview.getByRole("button", { name: "Play OMG" }).click();
    await preview.waitForFunction(() => window.started.length === 1);
    await check(preview, "voices-desktop");
    assert.deepEqual(errors, []);
    console.log("PASS mobile student playback, dropped response, zero balance and desktop teacher preview", starts, base);
  }
} finally {
  if (browser) await browser.close();
  if (classes.length) checked(await admin.from("classes").delete().in("id", classes));
  for (const id of users) checked(await admin.auth.admin.deleteUser(id));
}
