import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_PROGRESS_E2E !== "1") throw new Error("Set RUN_PROGRESS_E2E=1 to use a temporary student.");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const cookies = new Map();
const client = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
  cookies: {
    getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
    setAll: entries => entries.forEach(({ name, value }) => cookies.set(name, value)),
  },
});
function checked({ data, error }) {
  if (error) throw new Error(error.message);
  return data;
}
const rpc = async (name, args) => checked(await client.rpc(name, args));
const progress = () => rpc("my_practice_progress");
const start = (ids, mode = "study") => rpc("start_sat_study", {
  p_mode: mode, p_ids: ids, p_seconds: null, p_standard: null, p_challenge: null,
});
const submit = (id, drafts) => rpc("save_sat_study", {
  p_id: id, p_position: 0, p_drafts: drafts, p_submit: true,
});
const email = "practice-progress-" + randomUUID() + "@example.test";
const password = randomUUID() + "aA1!";
let student, browser, classId, questionId;
const assignments = [];
try {
  student = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true })).user.id;
  checked(await admin.from("profiles").update({ role: "student", must_change_password: false }).eq("id", student));
  checked(await client.auth.signInWithPassword({ email, password }));
  const { day } = await progress();
  const expected = (today, aura) => ({ day, today, week: today, aura });
  assert.deepEqual(await progress(), expected(0, 0));
  const [first, second, third, fourth] = (await rpc("sat_study_catalog"))
    .filter(row => row[5] === "multiple_choice").slice(0, 4).map(row => row[0]);
  const keys = Object.fromEntries(checked(await admin.from("question_keys").select("question_id,correct_answer")
    .in("question_id", [first, second, third, fourth])).map(row => [row.question_id, row.correct_answer]));
  assert.ok((await client.from("practice_checks").insert({
    student_id: student, practice_day: day, question_id: first, solved: true,
  })).error);
  await submit(await start([first]), { [first]: { answer: "wrong" } });
  assert.deepEqual(await progress(), expected(1, 0));
  const correct = { [first]: { answer: keys[first] } };
  await submit(await start([first]), correct);
  await submit(await start([first]), correct);
  assert.deepEqual(await progress(), expected(1, 1));
  const quiz = await start([second, third], "quiz");
  await submit(quiz, { [second]: { answer: keys[second] } });
  assert.deepEqual(await progress(), expected(2, 2), "Blank questions should not count");
  console.log("PASS verified answers, correction, daily deduplication, blank quiz answers and write protection");

  if (process.env.PLAYWRIGHT_MODULE) {
    const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
    const base = process.env.PROGRESS_QA_BASE ?? "http://127.0.0.1:3492";
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const page = await browser.newPage({ viewport: { width: 1180, height: 780 } });
    const errors = [];
    page.on("pageerror", err => errors.push(err.message));
    page.setDefaultTimeout(15000);
    await page.context().addCookies(Array.from(cookies, ([name, value]) => ({ name, value, url: base })));
    const shot = async name => {
      if (process.env.PROGRESS_SCREENSHOTS) await page.screenshot({ path: process.env.PROGRESS_SCREENSHOTS + "/" + name + ".png" });
    };
    const bar = page.getByRole("complementary", { name: "Practice progress" });
    const reward = page.getByRole("banner").getByText("+1 Aura", { exact: true });
    await page.goto(base + "/student/study?session=" + await start([fourth]));
    await bar.getByText("1 day", { exact: true }).waitFor();
    await bar.locator("b").first().getByText("2", { exact: true }).waitFor();
    await shot("desktop");
    await page.locator('input[type="radio"][value="' + keys[fourth] + '"]').check();
    await page.getByRole("button", { name: "Check answer", exact: true }).click();
    await reward.waitFor();
    await shot("gain");
    assert.deepEqual(await progress(), expected(3, 3));
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 670 });
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      const header = await page.getByRole("banner").boundingBox();
      const progressTop = (await bar.boundingBox()).y;
      assert.equal(header.y, 0);
      assert.ok(progressTop >= header.height && progressTop <= header.height + 8);
      await shot("mobile-" + width);
    }
    await bar.getByRole("button", { name: "Achievements" }).click();
    await page.getByRole("dialog").getByText("✓ Earned").waitFor();
    await shot("achievements");
    await page.keyboard.press("Escape");
    assert.equal(await page.getByRole("dialog").count(), 0);
    const run = checked(await admin.from("sat_practice_runs").insert({
      student_id: student, question_ids: [third],
    }).select("id").single());
    await page.goto(base + "/student/sat-math/practice?run=" + run.id);
    await bar.locator("b").last().getByText("3", { exact: true }).waitFor();
    await page.locator('input[type="radio"][value="' + keys[third] + '"]').check();
    await page.getByRole("button", { name: "Check answer", exact: true }).click();
    await reward.waitFor();
    await shot("continuous");
    assert.deepEqual(await progress(), expected(4, 4));
    console.log("PASS self-study, correct-answer animation, sticky mobile bar, achievements and SAT practice", base);

    classId = checked(await admin.from("classes").insert({
      name: "11A", grade_level: 11, academic_year: randomUUID(),
    }).select("id").single()).id;
    checked(await admin.from("class_members").insert({ class_id: classId, student_id: student }));
    questionId = checked(await admin.from("questions").insert({
      prompt: "What is 2 + 2?", type: "numeric", difficulty: 2,
    }).select("id").single()).id;
    checked(await admin.from("question_keys").insert({ question_id: questionId, correct_answer: "4" }));
    for (const kind of ["homework", "test"]) {
      const id = checked(await admin.from("assignments").insert({
        title: "Progress check", status: "published", kind, exam_mode: kind === "test",
      }).select("id").single()).id;
      assignments.push(id);
      checked(await admin.from("assignment_classes").insert({ assignment_id: id, class_id: classId }));
      checked(await admin.from("assignment_questions").insert({ assignment_id: id, question_id: questionId, position: 1 }));
    }
    await rpc("start_attempt", { p_assignment_id: assignments[0] });
    await page.goto(base + "/student/assessments?filter=all");
    const inProgress = page.getByRole("button", { name: "In progress", exact: true });
    await inProgress.click();
    await page.getByRole("link", { name: /Continue/ }).first().click();
    await page.getByRole("link", { name: "← Assessments" }).click();
    await inProgress.waitFor();
    assert.equal(await inProgress.getAttribute("aria-pressed"), "true");
    await page.getByRole("link", { name: /Continue/ }).first().click();
    await bar.locator("b").last().getByText("4", { exact: true }).waitFor();
    const check = page.getByRole("button", { name: /Check answer & solution/ });
    await page.getByLabel("Your answer").fill("5");
    await check.click();
    await bar.locator("b").first().getByText("5", { exact: true }).waitFor();
    assert.deepEqual(await progress(), expected(5, 4));
    await page.getByLabel("Your answer").fill("4");
    await check.click();
    await reward.waitFor();
    await shot("homework");
    await reward.waitFor({ state: "hidden" });
    await Promise.all([
      page.waitForResponse(r => r.url().includes("my_practice_progress")),
      check.click(),
    ]);
    assert.equal(await reward.count(), 0);
    assert.deepEqual(await progress(), expected(5, 5));
    await page.goto(base + "/student/assignments/" + assignments[1]);
    await page.getByRole("heading", { name: "Progress check" }).first().waitFor();
    assert.equal(await bar.count(), 0);
    assert.equal(await page.getByRole("navigation", { name: "Student navigation" }).count(), 0);
    assert.deepEqual(errors, []);
    console.log("PASS homework checks, retries and exam exclusion");
  }
} finally {
  await browser?.close();
  if (assignments.length) {
    checked(await admin.from("attempts").delete().in("assignment_id", assignments));
    checked(await admin.from("assignments").delete().in("id", assignments));
  }
  if (questionId) checked(await admin.from("questions").delete().eq("id", questionId));
  if (classId) checked(await admin.from("classes").delete().eq("id", classId));
  if (student) checked(await admin.auth.admin.deleteUser(student));
}
