import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_TEACHER_CAFE_E2E !== "1") throw new Error("Set RUN_TEACHER_CAFE_E2E=1.");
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
  const email = `teacher-cafe-${randomUUID()}@example.test`, password = randomUUID();
  const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
  users.push(user.id);
  checked(await admin.from("profiles").update({ full_name: name, role, must_change_password: false }).eq("id", user.id));
  checked(await client.auth.signInWithPassword({ email, password }));
  return { id: user.id, client, cookies, name };
}

const base = process.env.TEACHER_CAFE_BASE ?? "http://127.0.0.1:3884";
const shop = async user => checked(await user.client.rpc("my_cafe_shop", { p_class_id: classes[0] }));

try {
  const teacher = await account("Teacher", "teacher"), student = await account("Luna Sol");
  const outsider = await account("Other Teacher", "teacher");
  for (const name of ["Math Club", "11A"]) {
    const { id } = checked(await admin.from("classes").insert({
      name, grade_level: 11, academic_year: randomUUID(), teacher_id: teacher.id,
    }).select("id").single());
    classes.push(id);
  }
  checked(await admin.from("class_members").insert({ class_id: classes[0], student_id: student.id }));
  const room = await shop(teacher);
  assert.equal(room.rooms.length, 2);
  assert.equal(room.seats.length, 1);
  const [{ seat, name, me }] = room.seats;
  assert.equal(name, "Luna Sol");
  assert.equal(me, false);
  assert.equal((await shop(student)).seats[0].name, "Luna");
  const give = (user, p_action, args = {}) => user.client.rpc("teacher_cafe_action", {
    p_class_id: classes[0], p_seat: seat, p_request: randomUUID(), p_action, ...args,
  });
  assert.equal((await outsider.client.rpc("my_cafe_shop", { p_class_id: classes[0] })).error.code, "42501");
  for (const user of [student, outsider]) {
    for (const action of ["ship", "sun", "aura"]) {
      assert.equal((await give(user, action)).error.code, "42501");
    }
  }
  assert.equal((await give(teacher, "ship", { p_class_id: classes[1] })).error.code, "42501");
  assert.equal((await give(teacher, "fake")).error.code, "22023");
  assert.equal((await give(teacher, "aura", { p_amount: -1 })).error.code, "22023");
  const credit = { p_amount: 31, p_request: randomUUID() };
  (await Promise.all([give(teacher, "aura", credit), give(teacher, "aura", credit)])).forEach(checked);
  assert.equal((await shop(student)).balance, 31);
  assert.equal(checked(await student.client.rpc("my_avatar_shop")).balance, 31);
  assert.equal(checked(await student.client.rpc("my_practice_progress")).today, 0);
  checked(await give(teacher, "ship"));
  checked(await give(teacher, "ship"));
  assert.deepEqual((await shop(student)).seats[0].prizes, [{ kind: "ship", count: 2 }]);
  const first = checked(await give(teacher, "love")).effects[seat].active;
  const next = checked(await give(teacher, "ghost", { p_effect: first.id })).effects[seat].active;
  assert.equal(next.kind, "ghost");
  assert.equal((await give(teacher, "clear", { p_effect: first.id })).error.message, "spell_changed");
  checked(await give(teacher, "clear", { p_effect: next.id }));
  assert.equal((await shop(student)).effects[seat].active, undefined);
  const inbox = checked(await student.client.rpc("student_notification_inbox", { p_unread_only: false, p_limit: 24 }));
  assert.equal(inbox.notifications.filter(n => n.kind === "teacher_gift").length, 3);
  assert.match(inbox.notifications.find(n => n.kind === "cafe_spell").body, /Your teacher/);
  console.log("PASS teacher scope, credits, retries, prizes, spells and notifications");

  if (process.env.PLAYWRIGHT_MODULE) {
    const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const errors = [];
    async function visit(user, path, width) {
      const context = await browser.newContext({ viewport: { width, height: 850 } });
      await context.addCookies(Array.from(user.cookies, ([name, value]) => ({ name, value, url: base })));
      const page = await context.newPage();
      page.on("pageerror", e => errors.push(e.message));
      await page.goto(base + path);
      return page;
    }
    async function check(page, label) {
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), label);
      if (process.env.TEACHER_CAFE_SHOTS) {
        await page.screenshot({ path: process.env.TEACHER_CAFE_SHOTS + "/" + label + ".png" });
      }
    }
    const page = await visit(teacher, "/teacher", 1280);
    const click = name => page.getByRole("button", { name, exact: true }).click();
    await page.locator("summary").filter({ hasText: "Café" }).click();
    const menu = page.getByRole("navigation", { name: "Class cafés" });
    await menu.getByText("11A").waitFor();
    await check(page, "menu");
    await menu.getByText("Math Club").click();
    const table = page.getByRole("button", { name: /Luna Sol/ });
    await table.waitFor();
    await check(page, "room");
    await table.click();
    await page.getByLabel("Aura amount").fill("17");
    await click("Give 17 Aura");
    await page.getByText("17 Aura sent to Luna Sol!").waitFor();
    await click("Spells");
    await click("Cast Sunshine");
    await page.getByText("Sunshine sent to Luna Sol!").waitFor();
    await check(page, "spells");
    await page.setViewportSize({ width: 360, height: 760 });
    await click("Prizes");
    await click("Ember Dragon");
    await check(page, "prizes");
    await click("Give Ember Dragon");
    await page.getByText("Ember Dragon sent to Luna Sol!").waitFor();
    await click("Close");
    await check(page, "mobile");
    await page.getByLabel("Class", { exact: true }).selectOption(classes[1]);
    await page.getByText("No students in this class yet.").waitFor();

    checked(await student.client.rpc("student_streak"));
    const gift = checked(await student.client.rpc("student_notification_inbox", { p_unread_only: false, p_limit: 24 }))
      .notifications.find(n => n.title.includes("Ember Dragon"));
    const recipient = await visit(student, gift.href, 390);
    await recipient.getByRole("dialog").getByText("Ember Dragon").waitFor();
    assert.equal(await recipient.getByLabel("Teacher powers").count(), 0);
    await check(recipient, "recipient");
    const updated = await shop(student);
    assert.equal(updated.balance, 48);
    assert.equal(updated.effects[seat].active.kind, "sun");
    assert.deepEqual(errors, []);
    console.log("PASS teacher and student UI on", base);
  }
} finally {
  if (browser) await browser.close();
  if (classes.length) checked(await admin.from("classes").delete().in("id", classes));
  for (const id of users) checked(await admin.auth.admin.deleteUser(id));
}
