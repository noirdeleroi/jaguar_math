// Opt-in linked-database/browser test. All synthetic classes and users are removed.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import nextEnv from "@next/env";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_CLASSWORK_HISTORY_E2E !== "1") throw new Error("Set RUN_CLASSWORK_HISTORY_E2E=1 to run isolated linked-project checks.");
nextEnv.loadEnvConfig(process.cwd());
const base = process.env.PROJECT_TEST_BASE_URL || "http://localhost:3100";
const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const checked = (result) => { if (result.error) throw new Error(result.error.message); return result.data; };
const users = [], sessions = [], run = randomUUID().slice(0, 8), password = `${randomUUID()}Aa1!`;
let classId, browser;

try {
  for (const role of ["teacher", "teacher", "student"]) {
    const user = checked(await admin.auth.admin.createUser({ email: `cw-history-${run}-${users.length}@example.test`, password, email_confirm: true })).user;
    users.push(user);
    checked(await admin.from("profiles").update({ role, full_name: `${role} ${run}`, must_change_password: false }).eq("id", user.id));
    const jar = new Map();
    const client = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { cookies: { getAll: () => [...jar].map(([name, value]) => ({ name, value })), setAll: (cookies) => cookies.forEach((cookie) => jar.set(cookie.name, cookie.value)) } });
    checked(await client.auth.signInWithPassword({ email: user.email, password }));
    sessions.push({ client, jar });
  }
  const teacher = sessions[0].client;
  classId = checked(await teacher.from("classes").insert({ name: `Classwork history ${run}`, grade_level: 11, academic_year: "2026", teacher_id: users[0].id }).select("id").single()).id;
  checked(await teacher.from("class_members").insert({ class_id: classId, student_id: users[2].id, nickname: "History Student", nickname_is_custom: true }));
  const topic = checked(await admin.from("classroom_weeks").select("id,label").eq("class_id", classId).order("sort_order").limit(1).single());
  checked(await teacher.from("classroom_weeks").update({ grading_mode: "classwork", classwork_default_grade: 80, is_current: true }).eq("id", topic.id));
  const endpoint = `/api/classes/${classId}/topics/${topic.id}/classwork-grades/${users[2].id}`;
  const getHistory = async () => checked(await teacher.from("classroom_topic_classwork_history").select("change_date,total_change").eq("week_id", topic.id).order("change_date", { ascending: false }));
  assert.deepEqual(await getHistory(), []);
  checked(await teacher.rpc("adjust_classwork_grade", { p_week_id: topic.id, p_student_id: users[2].id, p_delta: 1 }));
  assert.equal((await getHistory())[0].total_change, 1, "first change starts from topic default");
  const concurrent = await Promise.all(Array.from({ length: 6 }, () => teacher.rpc("adjust_classwork_grade", { p_week_id: topic.id, p_student_id: users[2].id, p_delta: -1 })));
  concurrent.forEach(checked);
  assert.equal((await getHistory()).length, 1);
  assert.equal((await getHistory())[0].total_change, -5);
  checked(await teacher.from("classroom_topic_classwork_grades").update({ grade: 100 }).eq("week_id", topic.id).eq("student_id", users[2].id));
  checked(await teacher.rpc("adjust_classwork_grade", { p_week_id: topic.id, p_student_id: users[2].id, p_delta: 1 }));
  assert.equal((await getHistory())[0].total_change, 20, "clamped/no-op saves add no change");
  checked(await teacher.from("classroom_topic_classwork_grades").update({ grade: 80 }).eq("week_id", topic.id).eq("student_id", users[2].id));
  assert.equal((await getHistory())[0].total_change, 0, "a net-zero day remains one row");
  checked(await admin.from("classroom_topic_classwork_history").insert({ week_id: topic.id, student_id: users[2].id, change_date: "2020-12-21", total_change: -8 }));
  for (const session of sessions.slice(1)) {
    assert.deepEqual(checked(await session.client.from("classroom_topic_classwork_history").select("*").eq("week_id", topic.id)), []);
    assert.ok((await session.client.rpc("adjust_classwork_grade", { p_week_id: topic.id, p_student_id: users[2].id, p_delta: 1 })).error);
  }
  assert.ok((await teacher.from("classroom_topic_classwork_history").update({ total_change: 999 }).eq("week_id", topic.id)).error, "history cannot be edited by the client");
  console.log("PASS: default baseline, concurrent adjustments, clamping, daily aggregation and teacher-only RLS");

  const pw = process.env.PLAYWRIGHT_MODULE ? await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href) : createRequire(import.meta.url)("playwright");
  browser = await (pw.default ?? pw).chromium.launch({ channel: "chrome", headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  await context.addCookies([...sessions[0].jar].map(([name, value]) => ({ name, value, url: base })));
  const page = await context.newPage();
  page.setDefaultTimeout(30000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const request = async (method, payload) => {
    const response = await context.request.fetch(`${base}${endpoint}`, { method, ...(payload ? { data: payload } : {}) });
    return { status: response.status(), data: await response.json() };
  };
  assert.equal((await request("PATCH", { delta: -8 })).status, 400);
  await page.goto(`${base}/teacher/classes/${classId}`);
  const historyButton = page.getByRole("button", { name: `Open classwork grade history for History Student in ${topic.label}`, exact: true });
  await historyButton.waitFor();
  assert.equal(await historyButton.count(), 1);
  assert.equal(await page.getByRole("dialog").count(), 0, "history stays hidden by default");
  await page.getByRole("button", { name: `Increase History Student's classwork grade by 1 percent`, exact: true }).evaluate((button) => { for (let i = 0; i < 5; i++) button.click(); });
  await page.getByRole("button", { name: `Decrease History Student's classwork grade by 1 percent`, exact: true }).evaluate((button) => { for (let i = 0; i < 8; i++) button.click(); });
  await historyButton.click(); // waits for all queued saves
  const dialog = page.getByRole("dialog", { name: `History Student · History`, exact: true });
  await dialog.getByRole("cell", { name: "-3", exact: true }).waitFor();
  assert.equal(await dialog.locator("tbody tr").count(), 2);
  assert.equal(await dialog.getByRole("cell", { name: "21 December 2020", exact: true }).count(), 1);
  assert.equal((await request("GET")).data.history[0].totalChange, -3);
  assert.equal(checked(await teacher.from("classroom_topic_classwork_grades").select("grade").eq("week_id", topic.id).eq("student_id", users[2].id).single()).grade, 77);
  const artifactDir = join(tmpdir(), `classwork-history-${run}`);
  await mkdir(artifactDir, { recursive: true });
  await page.screenshot({ path: join(artifactDir, "history.png") });
  console.log(`Screenshot: ${join(artifactDir, "history.png")}`);
  await page.keyboard.press("Escape");
  assert.equal(await page.getByRole("dialog").count(), 0);
  await page.reload();
  await historyButton.click();
  await dialog.getByRole("cell", { name: "-3", exact: true }).waitFor();
  await dialog.getByRole("button", { name: "Close classwork grade history", exact: true }).click();
  assert.equal(await historyButton.textContent(), "77%");
  assert.deepEqual(errors, []);
  console.log(`PASS: ${base} hidden popup, rapid +5/-8, two date rows, reload, Escape/close and no browser errors`);
} finally {
  await browser?.close();
  if (classId) checked(await admin.from("classes").delete().eq("id", classId));
  for (const user of users.reverse()) checked(await admin.auth.admin.deleteUser(user.id));
  console.log("Cleaned up all synthetic test data.");
}
