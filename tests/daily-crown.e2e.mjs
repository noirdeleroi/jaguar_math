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
    results: questions.map(id => ({ id, at, answeredAt: at, isCorrect: true })),
  }));
  const aRun = await run(a), bRun = await run(b);
  const crowns = async student => checked(await student.client.from("student_notifications")
    .select("student_id,source_id,body").eq("kind", "daily_crown"));
  const expect = async (student, solved, lead, crowned, index = 0) => {
    const result = await student.standings();
    assert.equal(result.solved, solved);
    assert.deepEqual(result.classes, [{ id: classes[index], name: index ? "11B" : "11A", lead, crowned }]);
  };

  const currentSeat = async student => checked(await student.client.rpc("my_class_cafe")).seats.find(s => s.me);
  const old = new Date(Date.now() - 14 * 86400000).toISOString();
  const future = new Date(Date.now() + 3600000).toISOString();
  const keyFor = async id => checked(await admin.from("question_keys").select("correct_answer")
    .eq("question_id", id).single()).correct_answer;
  // Finishing a quiz today does not re-date old, untimed or future answers.
  const quiz = checked(await admin.from("sat_study_sessions").insert({
    student_id: c.id, mode: "quiz", ids: ids.slice(0, 4),
    drafts: {
      [ids[0]]: { answer: await keyFor(ids[0]), answeredAt: old },
      [ids[1]]: { answer: await keyFor(ids[1]) },
      [ids[2]]: { answer: await keyFor(ids[2]), answeredAt: future },
    },
  }).select("id,drafts").single());
  const save = async (drafts, submit) => assert.equal(checked(await c.client.rpc("save_sat_study", {
    p_id: quiz.id, p_position: 0, p_drafts: drafts, p_submit: submit,
  })), true);
  const drafts = { ...quiz.drafts, [ids[3]]: { answer: await keyFor(ids[3]), answeredAt: old } };
  await save(drafts, false);
  const recorded = checked(await admin.from("sat_study_sessions").select("drafts").eq("id", quiz.id).single())
    .drafts[ids[3]].answeredAt;
  assert.ok(recorded && Date.parse(recorded) > Date.parse(yesterday));
  await expect(c, 0, 0, false, 1);
  await save(drafts, true);
  const results = checked(await admin.from("sat_study_sessions").select("results").eq("id", quiz.id).single()).results;
  assert.ok(results.every(r => r.isCorrect));
  assert.equal(results[3].answeredAt, recorded);
  await expect(c, 1, 1, true, 1);
  assert.equal((await currentSeat(c)).week, 1);
  await study(c, ids);
  await expect(c, 6, 6, true, 1);
  await study(a, ids, yesterday);
  checked(await admin.from("sat_practice_run_answers").insert({
    run_id: aRun, position: 6, is_correct: false, student_answer: "wrong", correct_answer: "other",
  }));
  await expect(a, 0, 0, false);
  assert.deepEqual(await crowns(a), []);
  await answer(a, aRun, 0);
  await expect(a, 1, 1, true);
  const first = await crowns(a);
  assert.equal(first.length, 1);
  assert.equal(first[0].source_id, classes[0]);
  assert.equal(first[0].student_id, a.id);
  assert.match(first[0].body, /11A with 1 problem solved/);
  await answer(b, bRun, 0);
  await study(a, [ids[0]]);
  await expect(b, 1, 1, false);
  assert.deepEqual(await crowns(b), []);
  assert.deepEqual(await crowns(a), first);
  await expect(a, 1, 1, true);
  await answer(b, bRun, 1);
  await expect(b, 2, 2, true);
  assert.equal((await crowns(b)).length, 1);
  await expect(a, 1, 2, false);
  // Private results and incomplete mocks must never affect the public lead.
  assignmentId = checked(await admin.from("assignments").insert({
    title: "Crown test " + randomUUID(), kind: "quiz", status: "published",
    show_score_after_submit: false, show_answers_after_submit: false,
  }).select("id").single()).id;
  const attempt = checked(await admin.from("attempts").insert({
    assignment_id: assignmentId, student_id: a.id, attempt_number: 1,
    started_at: old,
  }).select("id").single());
  const snapshot = await Promise.all(ids.slice(3).map(async question_id => ({
    question_id, student_answer: await keyFor(question_id), client_revision: 1,
  })));
  checked(await admin.from("attempt_questions").insert(snapshot.map(({ question_id }, i) => ({
    question_id, attempt_id: attempt.id, position: i + 1, slot_position: i + 1, points: 1,
  }))));
  // One previously saved answer, one new answer, one untimed import.
  checked(await a.client.rpc("save_response_batch", { p_attempt_id: attempt.id, p_responses: snapshot.slice(0, 2) }));
  const response = id => admin.from("responses").select("student_answered_at,is_correct")
    .eq("attempt_id", attempt.id).eq("question_id", id).single();
  const original = checked(await response(ids[4])).student_answered_at;
  assert.ok(original);
  checked(await admin.from("responses").update({ student_answered_at: old })
    .eq("attempt_id", attempt.id).eq("question_id", ids[3]));
  checked(await admin.from("responses").insert({ attempt_id: attempt.id, ...snapshot[2] }));
  checked(await a.client.rpc("submit_attempt_snapshot", {
    p_attempt_id: attempt.id, p_responses: snapshot, p_client_submitted_at: new Date().toISOString(), p_timed: false,
  }));
  for (const [i, time] of [old, original, null].entries()) {
    const row = checked(await response(ids[i + 3]));
    assert.equal(row.is_correct, true);
    assert.equal(row.student_answered_at && Date.parse(row.student_answered_at), time && Date.parse(time));
  }
  checked(await admin.from("sat_study_sessions").insert({
    student_id: a.id, ids, mode: "mock",
    results: [{ id: ids[5], at: new Date().toISOString(), answeredAt: new Date().toISOString(), isCorrect: true }],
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
  const seat = await currentSeat(a);
  assert.deepEqual(await crowns(a), first, "Regaining a crown should not repeat its alert");
  assert.equal(seat.today, browser ? 4 : 3);
  assert.equal(seat.week, seat.today + (new Date(Date.now() - 5 * 3600000).getUTCDay() === 1 ? 0 : 6));
  console.log("PASS answer times, unchanged snapshots, missing timestamps, late grading and weekly credit.");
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
