import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_CROWN_E2E !== "1") throw new Error("Set RUN_CROWN_E2E=1.");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const checked = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
const users = [], classes = [];
let browser, assignmentId;

async function account() {
  const cookies = new Map();
  const client = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { cookies: {
    getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
    setAll: entries => entries.forEach(({ name, value }) => cookies.set(name, value)),
  } });
  const email = `crown-${randomUUID()}@example.test`, password = randomUUID();
  const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
  users.push(user.id);
  checked(await admin.from("profiles").update({ full_name: "Alex Rivera", must_change_password: false }).eq("id", user.id));
  checked(await client.auth.signInWithPassword({ email, password }));
  return { id: user.id, client, cookies, standings: async () => checked(await client.rpc("my_daily_crowns")) };
}

try {
  const a = await account(), b = await account(), c = await account();
  assert.deepEqual((await a.standings()).classes, []);
  const year = randomUUID();
  for (const [name, group] of [["11A", [a, b]], ["11B", [c]]]) {
    const { id } = checked(await admin.from("classes").insert({ name, grade_level: 11, academic_year: year }).select("id").single());
    classes.push(id);
    checked(await admin.from("class_members").insert(group.map(({ id: student_id }) => ({ class_id: id, student_id }))));
  }
  const ids = checked(await admin.from("sat_bank_items").select("question_id").eq("state", "published").limit(6)).map(q => q.question_id);
  assert.equal(ids.length, 6);
  const yesterday = new Date(Date.now() - 86400000).toISOString();
  const run = async student => checked(await admin.from("sat_practice_runs").insert({
    student_id: student.id, question_ids: ids, created_at: yesterday,
  }).select("id").single()).id;
  const answer = async (student, id, position) => {
    const key = checked(await admin.from("question_keys").select("correct_answer").eq("question_id", ids[position]).single());
    assert.equal(checked(await student.client.rpc("answer_sat_practice_question", {
      p_run_id: id, p_question_id: ids[position], p_answer: key.correct_answer,
    })), true);
  };
  const study = async (student, questions, at = new Date().toISOString()) => checked(await admin.from("sat_study_sessions").insert({
    student_id: student.id, ids: questions, mode: "daily",
    results: questions.map(id => ({ id, at, isCorrect: true })),
  }));
  const aRun = await run(a), bRun = await run(b);
  const expect = async (student, solved, lead, crowned, index = 0) => {
    const result = await student.standings();
    assert.equal(result.solved, solved);
    assert.deepEqual(result.classes, [{ id: classes[index], name: index ? "11B" : "11A", lead, crowned }]);
  };

  await study(c, ids);
  await expect(c, 6, 6, true, 1);
  await study(a, ids, yesterday);
  checked(await admin.from("sat_practice_run_answers").insert({
    run_id: aRun, position: 6, is_correct: false, student_answer: "wrong", correct_answer: "other",
  }));
  await expect(a, 0, 0, false);
  await answer(a, aRun, 0);
  await expect(a, 1, 1, true);
  await answer(b, bRun, 0);
  await study(a, [ids[0]]);
  await expect(b, 1, 1, false);
  await expect(a, 1, 1, true);
  await answer(b, bRun, 1);
  await expect(b, 2, 2, true);
  await expect(a, 1, 2, false);
  // Private results and incomplete mocks must never affect the public lead.
  assignmentId = checked(await admin.from("assignments").insert({
    title: "Crown test " + randomUUID(), kind: "quiz", status: "closed",
    show_score_after_submit: false, show_answers_after_submit: false,
  }).select("id").single()).id;
  const attempt = checked(await admin.from("attempts").insert({
    assignment_id: assignmentId, student_id: a.id, attempt_number: 1,
    status: "submitted", submitted_at: new Date().toISOString(),
  }).select("id").single());
  checked(await admin.from("responses").insert({
    attempt_id: attempt.id, question_id: ids[4], is_correct: true, student_answer: "test",
  }));
  checked(await admin.from("sat_study_sessions").insert({
    student_id: a.id, ids, mode: "mock",
    results: [{ id: ids[5], at: new Date().toISOString(), isCorrect: true }],
  }));
  await expect(a, 1, 2, false);
  await answer(a, aRun, 1);
  await expect(a, 2, 2, false);
  await expect(b, 2, 2, true);
  console.log("PASS class boundaries, prior day, wrong answers, duplicates, ties and overtaking.");

  if (process.env.PLAYWRIGHT_MODULE) {
    const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
    const base = process.env.CROWN_QA_BASE ?? "http://localhost:3000";
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const context = await browser.newContext({ viewport: { width: 1280, height: 820 } });
    await context.addCookies(Array.from(a.cookies, ([name, value]) => ({ name, value, url: base })));
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const shot = async name => {
      if (process.env.CROWN_SCREENSHOTS) await page.screenshot({ path: `${process.env.CROWN_SCREENSHOTS}/${name}.png` });
    };
    await page.goto(base + "/student");
    const summary = page.locator("summary").filter({ hasText: "11A · Daily crown" });
    await page.getByText("Tied at 2 · Solve 1 more to win").waitFor();
    await shot("tie");
    await answer(a, aRun, 2);
    await page.getByText("You hold the crown · 3 solved").waitFor({ timeout: 35000 });
    await shot("winner");
    await page.getByRole("link", { name: /wearing the daily crown/ }).click();
    await page.getByText(/Your hat returns/).waitFor();
    await shot("studio");
    await page.getByRole("button", { name: "Hats", exact: true }).click();
    assert.equal(await page.getByRole("button", { name: "Crown" }).count(), 0);
    await page.getByRole("button", { name: "Beanie" }).click();
    await page.getByRole("button", { name: "Save avatar" }).click();
    await summary.waitFor();
    await page.setViewportSize({ width: 375, height: 810 });
    await shot("mobile");
    await summary.click();
    await shot("rules");
    await study(b, [ids[2], ids[3]]);
    await page.reload();
    await page.getByText("You 3 · Lead 4 · Solve 2 more").waitFor();
    await shot("passed");
    assert.equal(await page.getByRole("link", { name: /wearing the daily crown/ }).count(), 0);
    assert.equal(checked(await a.client.from("student_avatars").select("hat").single()).hat, "beanie");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 375);
    assert.deepEqual(errors, []);
    console.log("PASS", base, "live handoff, studio, wardrobe and mobile dashboard.");
  }
  checked(await admin.from("assignments").update({ show_score_after_submit: true }).eq("id", assignmentId));
  if (browser) {
    await expect(a, 4, 4, false);
    await expect(b, 4, 4, true);
  } else {
    await expect(a, 3, 3, true);
  }
  checked(await admin.from("class_members").insert({ class_id: classes[1], student_id: a.id }));
  assert.equal((await a.standings()).classes.length, 2);
  await expect(c, 6, 6, true, 1);
} finally {
  if (browser) await browser.close();
  if (assignmentId) {
    checked(await admin.from("attempts").delete().eq("assignment_id", assignmentId));
    checked(await admin.from("assignments").delete().eq("id", assignmentId));
  }
  if (classes.length) checked(await admin.from("classes").delete().in("id", classes));
  for (const id of users) checked(await admin.auth.admin.deleteUser(id));
}
