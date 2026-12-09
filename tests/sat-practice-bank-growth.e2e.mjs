import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_SAT_GROWTH_E2E !== "1") throw new Error("Set RUN_SAT_GROWTH_E2E=1.");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const checked = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
const cookies = new Map();
const student = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { cookies: {
  getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
  setAll: entries => entries.forEach(({ name, value }) => cookies.set(name, value)),
} });
const email = `run-growth-${randomUUID()}@example.test`;
const password = randomUUID();
const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
let browser;
try {
  checked(await admin.from("profiles").update({ role: "student", must_change_password: false }).eq("id", user.id));
  checked(await student.auth.signInWithPassword({ email, password }));
  const scope = { p_domain: "ADVANCED_MATH", p_skill: "Quadratics" };
  const eligible = checked(await admin.from("sat_bank_items").select("question_id")
    .eq("state", "published").eq("sat_domain", scope.p_domain).contains("practice_collections", [scope.p_skill])
    .order("item_code")).map(row => row.question_id);
  assert.ok(eligible.length > 5);
  const original = eligible.slice(0, 5);
  const createRun = async ids => checked(await admin.from("sat_practice_runs").insert({
    student_id: user.id, sat_domain: scope.p_domain, sat_skill: scope.p_skill, question_ids: ids,
  }).select("id").single()).id;
  const get = async (id, view = "question") => checked(await student.rpc("get_my_sat_practice_run", { p_run_id: id, p_view: view }));
  const storedIds = async id => checked(await admin.from("sat_practice_runs").select("question_ids").eq("id", id).single()).question_ids;
  const key = checked(await admin.from("question_keys").select("correct_answer").eq("question_id", original[0]).single()).correct_answer;
  const answerFirst = async id => checked(await student.rpc("answer_sat_practice_question", {
    p_run_id: id, p_question_id: original[0], p_answer: key,
  }));

  const id = await createRun(original);
  assert.equal(checked(await student.rpc("start_sat_practice_run", scope)), id);
  if (process.env.PLAYWRIGHT_MODULE) {
    const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
    const base = process.env.SAT_QA_BASE ?? "http://localhost:3000";
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const context = await browser.newContext();
    await context.addCookies(Array.from(cookies, ([name, value]) => ({ name, value, url: base })));
    const page = await context.newPage();
    await page.goto(`${base}/student/sat-math/practice?run=${id}`);
    await page.getByText(`0 of ${eligible.length} answered`, { exact: true }).waitFor();
    await page.reload();
    await page.getByText(`0 of ${eligible.length} answered`, { exact: true }).waitFor();
  }

  const result = await get(id);
  assert.equal(result.total, eligible.length);
  assert.equal(result.entries[0].question.id, original[0]);
  const expanded = await storedIds(id);
  assert.deepEqual(expanded.slice(0, 5), original);
  assert.deepEqual(new Set(expanded), new Set(eligible));
  assert.equal(expanded.length, eligible.length);

  assert.equal(await answerFirst(id), true);
  // Model an already-started, scored session saved before the import.
  checked(await admin.from("sat_practice_runs").update({ question_ids: original }).eq("id", id));
  const [next, feedback] = await Promise.all([get(id), get(id, "feedback")]);
  assert.equal(next.entries[0].question.id, original[1]);
  assert.deepEqual([feedback.answered, feedback.correct, feedback.total], [1, 1, eligible.length]);
  assert.equal(feedback.entries[0].result.answer, key);
  const refreshed = await storedIds(id);
  assert.equal(refreshed.length, eligible.length);
  await get(id, "results");
  assert.deepEqual(await storedIds(id), refreshed);

  // Submit from a tab still displaying the last question of an old session.
  const last = await createRun([original[0]]);
  assert.equal(await answerFirst(last), true);
  assert.deepEqual([(await get(last)).answered, (await get(last)).total], [1, eligible.length]);
  // A historical session already complete before opening keeps its original result.
  checked(await admin.from("sat_practice_runs").update({ question_ids: [original[0]] }).eq("id", last));
  const completed = await get(last, "results");
  assert.deepEqual([completed.total, completed.correct, completed.entries.length], [1, 1, 1]);
  console.log(`PASS: resumed 5 → ${eligible.length}, preserved order and scores, concurrent reads, stale submission and completed history.`);
} finally {
  if (browser) await browser.close();
  checked(await admin.auth.admin.deleteUser(user.id));
}
