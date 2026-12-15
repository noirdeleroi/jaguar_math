// Opt-in database/browser checks. Synthetic fixtures are always removed.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import nextEnv from "@next/env";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_TRIMESTER_COMMENTS_E2E !== "1") throw new Error("Set RUN_TRIMESTER_COMMENTS_E2E=1.");
nextEnv.loadEnvConfig(process.cwd());
const base = process.env.PROJECT_TEST_BASE_URL || "http://localhost:3100";
const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const check = (result) => { if (result.error) throw new Error(result.error.message); return result.data; };
const users = [], sessions = [], run = randomUUID().slice(0, 8), password = `${randomUUID()}Aa1!`;
let classId, browser;

try {
  for (const role of ["teacher", "teacher", "student"]) {
    const user = check(await admin.auth.admin.createUser({ email: `trimester-${run}-${users.length}@example.test`, password, email_confirm: true })).user;
    users.push(user);
    check(await admin.from("profiles").update({ role, full_name: `${role} ${run}`, must_change_password: false }).eq("id", user.id));
    const jar = new Map();
    const client = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { cookies: { getAll: () => [...jar].map(([name, value]) => ({ name, value })), setAll: (cookies) => cookies.forEach((cookie) => jar.set(cookie.name, cookie.value)) } });
    check(await client.auth.signInWithPassword({ email: user.email, password }));
    sessions.push({ client, jar });
  }
  const teacher = sessions[0].client;
  classId = check(await teacher.from("classes").insert({ name: `Trimester QA ${run}`, grade_level: 11, academic_year: "2026-27", teacher_id: users[0].id }).select("id").single()).id;
  check(await teacher.from("class_members").insert({ class_id: classId, student_id: users[2].id, nickname: "Comment Student", nickname_is_custom: true }));
  check(await teacher.from("classroom_weeks").update({ is_current: false }).eq("class_id", classId));
  check(await teacher.from("classroom_weeks").insert([
    { class_id: classId, label: "T3", sort_order: 3, title: "QA Topic 3", created_by: users[0].id, is_current: true },
    { class_id: classId, label: "T4", sort_order: 4, title: "QA Topic 4", created_by: users[0].id, is_current: false },
  ]));
  const original = "Comment Student has shown progress. Keep practising.";
  check(await teacher.from("classroom_trimester_comments").insert({ class_id: classId, student_id: users[2].id, trimester: 1, body: original }));
  for (const { client } of sessions.slice(1)) {
    assert.deepEqual(check(await client.from("classroom_trimester_comments").select("*").eq("class_id", classId)), []);
    assert.ok((await client.from("classroom_trimester_comments").insert({ class_id: classId, student_id: users[2].id, trimester: 2, body: "Forbidden" })).error);
    assert.deepEqual(check(await client.from("classroom_trimester_comments").update({ body: "Forbidden" }).eq("class_id", classId).select()), []);
  }
  console.log("PASS: comments are readable and writable only by the class teacher");

  const pw = process.env.PLAYWRIGHT_MODULE ? await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href) : createRequire(import.meta.url)("playwright");
  browser = await (pw.default ?? pw).chromium.launch({ channel: "chrome", headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, permissions: ["clipboard-read", "clipboard-write"] });
  await context.addCookies([...sessions[0].jar].map(([name, value]) => ({ name, value, url: base })));
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${base}/teacher/classes/${classId}`);
  const table = page.locator('table:not([aria-hidden="true"])').filter({ has: page.locator('[data-trimester-comments="1"]') });
  const header = table.locator('[data-trimester-comments="1"]');
  await header.waitFor();
  assert.deepEqual(await header.evaluate((cell) => [cell.previousElementSibling.textContent.includes("T3"), cell.nextElementSibling.textContent.includes("T4")]), [true, true]);
  const cell = table.locator('[data-trimester-comment="Comment Student"]');
  assert.ok(await cell.evaluate((element) => element.getBoundingClientRect().width) <= 180, "comment column stays compact");
  await cell.getByRole("button", { name: "Copy trimester comment for Comment Student", exact: true }).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), original);
  await cell.getByRole("button", { name: "Edit trimester comment for Comment Student", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Comment Student", exact: true });
  await dialog.waitFor();
  const edited = "Comment Student has improved. Continue careful practice.";
  await dialog.getByLabel("Report comment", { exact: true }).fill(edited);
  await dialog.getByRole("button", { name: "Save comment", exact: true }).click();
  await dialog.waitFor({ state: "detached" });
  assert.equal(check(await teacher.from("classroom_trimester_comments").select("body").eq("class_id", classId).single()).body, edited);
  await page.reload();
  await header.waitFor();
  await header.getByRole("button", { name: "Copy all", exact: true }).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), edited);
  const topicToggle = header.locator("xpath=preceding-sibling::th[1]").getByRole("button");
  if (await topicToggle.getAttribute("aria-expanded") === "true") await topicToggle.click();
  assert.equal(await cell.count(), 1, "comments remain available with T3 collapsed");
  await topicToggle.click();
  await topicToggle.click();
  assert.equal(await cell.count(), 1);
  await cell.getByRole("button", { name: "Edit trimester comment for Comment Student", exact: true }).click();
  await dialog.waitFor();
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "detached" });
  const endpoint = `${base}/api/classes/${classId}/trimester-comments/${users[2].id}`;
  assert.equal((await context.request.put(endpoint, { data: { body: " " } })).status(), 400);
  assert.equal((await context.request.put(endpoint, { data: { body: "x".repeat(1201) } })).status(), 400);
  const forbidden = await fetch(endpoint, { method: "PUT", headers: { "Content-Type": "application/json", Cookie: [...sessions[1].jar].map(([name, value]) => `${name}=${value}`).join("; ") }, body: JSON.stringify({ body: "Forbidden" }), redirect: "manual" });
  assert.equal(forbidden.status, 404, "another teacher cannot write through the API");
  assert.deepEqual(errors, []);
  console.log(`PASS: ${base} placement, compact width, copying, editing, persistence, collapsed T3 and keyboard close`);
} finally {
  await browser?.close();
  if (classId) check(await admin.from("classes").delete().eq("id", classId));
  for (const user of users.reverse()) check(await admin.auth.admin.deleteUser(user.id));
  console.log("Removed all synthetic fixtures.");
}
