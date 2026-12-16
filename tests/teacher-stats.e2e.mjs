import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_STATS_E2E !== "1") throw new Error("Set RUN_STATS_E2E=1 to create temporary test accounts.");
const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
const base = process.env.STATS_PRODUCTION === "1" ? "https://jaguar-math.vercel.app" : "http://127.0.0.1:3846";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const users = [];
let browser, classes = [];

function checked({ data, error }) {
  if (error) throw new Error(error.message);
  return data;
}

async function account(name, role = "student") {
  const email = `stats-${randomUUID()}@example.test`, password = randomUUID();
  const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
  users.push(user.id);
  checked(await admin.from("profiles").update({ role, full_name: name, must_change_password: false }).eq("id", user.id));
  const cookies = new Map();
  const client = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
      setAll: entries => entries.forEach(({ name, value }) => cookies.set(name, value)),
    },
  });
  checked(await client.auth.signInWithPassword({ email, password }));
  return { id: user.id, client, cookies };
}

try {
  const teacher = await account("Stats Teacher", "teacher");
  const other = await account("Other Teacher", "teacher");
  const active = await account("Ana Martínez");
  const reader = await account("Sam Rivera");
  const earlier = await account("Dani Torres");
  const stats = async user => checked(await user.client.rpc("teacher_visit_stats"));
  assert.deepEqual((await stats(teacher)).students, []);
  assert.equal((await active.client.rpc("teacher_visit_stats")).error?.code, "42501");

  classes = checked(await admin.from("classes").insert(["11A", "11B"].map(name => ({
    name, teacher_id: teacher.id, grade_level: 11, academic_year: randomUUID(),
  }))).select("id")).map(row => row.id);
  checked(await admin.from("class_members").insert([
    ...classes.map(class_id => ({ class_id, student_id: active.id })),
    { class_id: classes[0], student_id: reader.id },
    { class_id: classes[1], student_id: earlier.id },
  ]));
  checked(await active.client.rpc("student_presence_ping"));
  const { visited_on: today } = checked(await reader.client.rpc("student_streak"));
  const monday = new Date(today).getUTCDay() === 1;
  const yesterday = new Date(Date.parse(today) - 86400000).toISOString().slice(0, 10);
  checked(await admin.from("student_streaks").insert({ student_id: earlier.id, visited_on: yesterday }));
  const question = randomUUID();
  const run = checked(await admin.from("sat_practice_runs").insert({
    student_id: active.id, question_ids: [question, question, randomUUID(), randomUUID()],
  }).select("id").single());
  checked(await admin.from("sat_practice_run_answers").insert([1, 2, 3, 4].map(position => ({
    run_id: run.id, position, student_answer: "1", correct_answer: position === 3 ? "2" : "1",
    is_correct: position !== 3, answered_at: position === 4 ? yesterday + "T12:00:00-05:00" : new Date().toISOString(),
  }))));

  const { students } = await stats(teacher);
  assert.deepEqual((await stats(other)).students, []);
  assert.equal(students.length, monday ? 2 : 3);
  assert.deepEqual(students.filter(s => s.today).map(s => s.name), ["Ana Martínez", "Sam Rivera"]);
  assert.deepEqual(students[0].classes, ["11A", "11B"]);
  assert.equal(students[0].online, true);
  assert.equal(students[0].solvedToday, 1);
  assert.equal(students[0].solvedWeek, monday ? 1 : 2);
  assert.equal(students[1].solvedWeek, 0);

  browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.context().addCookies(Array.from(teacher.cookies, ([name, value]) => ({ name, value, url: base })));
  await page.goto(base + "/teacher");
  await page.getByRole("link", { name: "Stats", exact: true }).click();
  await page.waitForURL(base + "/teacher/stats");
  await page.getByText("Online now", { exact: true }).waitFor();
  const rows = page.locator("main tbody tr");
  assert.equal(await rows.count(), students.length);
  assert.equal(await rows.first().getByRole("link").getAttribute("href"), "/teacher/students/" + active.id);
  assert.deepEqual(await rows.first().locator("td").allTextContents(), ["Online now", "1", monday ? "1" : "2"]);
  assert.match(await page.getByRole("button", { name: /^This week/ }).innerText(), monday ? /2 students online\s*1 problem solved/ : /3 students online\s*2 problems solved/i);
  for (const width of [1366, 375, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "overflow at " + width);
    if (process.env.STATS_SCREENSHOTS) await page.screenshot({ path: process.env.STATS_SCREENSHOTS + "/" + width + ".png", fullPage: true });
  }
  await page.getByRole("button", { name: /^Today/ }).click();
  await page.getByRole("heading", { name: "Visitors today" }).waitFor();
  assert.equal(await rows.count(), 2);
  assert.match(await rows.last().innerText(), /Sam Rivera/);
  assert.deepEqual(errors, []);
  console.log("PASS", base, "teacher isolation, visits, deduplication, solve totals, period filter, responsive layout");
} finally {
  await browser?.close();
  if (classes.length) checked(await admin.from("classes").delete().in("id", classes));
  for (const id of users) checked(await admin.auth.admin.deleteUser(id));
}
