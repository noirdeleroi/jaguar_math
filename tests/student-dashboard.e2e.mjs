import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_DASHBOARD_E2E !== "1") throw new Error("Set RUN_DASHBOARD_E2E=1 to use a temporary student.");
const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
const base = process.env.DASHBOARD_QA_BASE ?? "http://127.0.0.1:3593";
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

const email = "dashboard-" + randomUUID() + "@example.test";
const password = randomUUID() + "aA1!";
let student, browser, classId;
try {
  student = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true })).user.id;
  checked(await admin.from("profiles").update({ role: "student", full_name: "Sofía", must_change_password: false }).eq("id", student));
  classId = checked(await admin.from("classes").insert({
    name: "11A", grade_level: 11, academic_year: randomUUID(),
  }).select("id").single()).id;
  checked(await admin.from("class_members").insert({ class_id: classId, student_id: student }));
  checked(await client.auth.signInWithPassword({ email, password }));
  checked(await client.rpc("student_streak"));
  checked(await admin.from("student_streaks").update({
    current_days: 7, best_days: 12, gifts: { 2: 0, 5: 1, 7: 0 }, equipped: 2,
  }).eq("student_id", student));
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 830 } });
  await context.addCookies(Array.from(cookies, ([name, value]) => ({ name, value, url: base })));
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const link = name => page.getByRole("link", { name, exact: true });
  const button = name => page.getByRole("button", { name, exact: true });
  async function checkReadingSoon() {
    const notice = button("SAT Reading and Writing Coming soon");
    const path = new URL(page.url()).pathname;
    if (path !== "/" && !["/student/learn", "/student/practice", "/student/progress"].includes(path)) {
      assert.equal(await notice.count(), 0, "Unexpected Reading and Writing header on " + path);
      return;
    }
    await notice.waitFor();
    assert.ok(await notice.isDisabled());
    assert.equal(await notice.getAttribute("title"), "Coming soon");
    assert.equal(await notice.evaluate(el => el.closest("a")), null);
    if (path !== "/") {
      const sections = page.getByRole("group", { name: "SAT sections" });
      assert.equal(await sections.getByRole("button", { name: "SAT Reading and Writing Coming soon" }).count(), 1);
      assert.equal(await sections.locator('[aria-current="true"]').textContent(), "SAT Math");
    }
  }
  async function check(name) {
    await page.locator('main h1').first().waitFor();
    await checkReadingSoon();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(250);
    const header = page.getByRole("banner").filter({ has: page.getByRole("navigation", { name: "Student navigation" }) });
    assert.equal(await header.count(), 1);
    assert.ok(await header.evaluate(el => el.scrollWidth <= el.clientWidth), name + " header overflow");
    if (process.env.DASHBOARD_SCREENSHOTS) {
      await page.screenshot({ path: process.env.DASHBOARD_SCREENSHOTS + "/" + name + ".png", fullPage: !name.startsWith("nav-") });
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), name + " overflow");
  }
  await page.goto(base);
  await checkReadingSoon();
  assert.equal(await link("Start SAT Math").getAttribute("href"), "/student/practice");
  await page.goto(base + "/student");
  await page.getByRole("main").getByText("Sofía", { exact: true }).waitFor();
  await page.getByText("7 days", { exact: true }).waitFor();
  await page.getByText("0 Aura", { exact: true }).waitFor();
  await page.locator("summary").filter({ hasText: "11A · Daily crown" }).waitFor();
  const menu = page.getByRole("navigation", { name: "Student dashboard" });
  assert.equal(await menu.getByRole("link").count(), 4);
  for (const width of [1280, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 830 });
    await check("dashboard-" + width);
  }
  await button("Achievements").click();
  await button("Close achievements").click();
  await button("My prize collection").click();
  await button("Close prizes").click();
  await button("Notifications").click();
  await check("notifications");
  await page.keyboard.press("Escape");
  for (const [name, path] of [["Class Records", "records"], ["Assessments", "assessments"], ["Learn", "learn"], ["Practice", "practice"]]) {
    await menu.getByRole("link", { name, exact: true }).click();
    await page.getByRole("heading", { level: 1, name, exact: true }).waitFor();
    assert.equal(new URL(page.url()).pathname, "/student/" + path);
    await check(path + "-phone");
    await page.setViewportSize({ width: 1280, height: 830 });
    await check(path);
    if (path === "practice") break;
    await link("← Dashboard").click();
    await menu.waitFor();
    await page.setViewportSize({ width: 320, height: 830 });
  }
  const modes = page.getByRole("navigation", { name: "Practice modes" });
  assert.deepEqual(await modes.locator("a strong").allTextContents(), [
    "Quadratics", "Daily mix", "Topic practice", "SAT Math mock", "Review mistakes", "Graphing",
  ]);
  assert.match(await modes.getByRole("link").first().innerText(), /Recommended by your teacher/);
  const progress = page.getByRole("navigation", { name: "Progress", exact: true });
  assert.equal(await progress.getByRole("link", { name: "Practice history" }).getAttribute("href"), "/student/study?view=history");
  assert.equal(await progress.getByRole("link", { name: "SAT progress" }).getAttribute("href"), "/student/progress");
  await page.getByRole("link", { name: /Daily mix/ }).click();
  await page.getByRole("radio", { name: /10 questions/ }).check();
  await page.getByText("10 Mixed practice", { exact: true }).waitFor();
  await page.getByRole("button", { name: /Start practice/ }).waitFor();
  await link("← Practice options").click();
  await modes.getByRole("link", { name: /Topic practice/ }).click();
  await page.getByRole("heading", { name: "Topic practice" }).waitFor();
  await check("topic-practice");
  await page.getByRole("link", { name: "← Practice options", exact: true }).click();
  await page.getByRole("link", { name: /Daily mix/ }).click();
  await page.getByRole("button", { name: /Start practice/ }).click();
  await page.waitForURL(/study\?session=/);
  await link("← Practice options").click();
  await page.getByRole("link", { name: /Resume/ }).waitFor();
  const nav = page.getByRole("navigation", { name: "Student navigation" });
  const tab = name => nav.getByRole("link", { name, exact: true });
  const account = page.locator('summary[aria-label="Student menu"]');
  const shortcuts = page.getByRole("navigation", { name: "More destinations" });
  await page.setViewportSize({ width: 320, height: 670 });
  await tab("Café").click();
  await button("Café music").waitFor();
  await check("nav-cafe");
  await tab("Practice").click();
  await page.getByRole("heading", { name: "Choose a practice mode" }).waitFor();
  await page.getByRole("link", { name: /Resume/ }).click();
  await page.waitForURL(/study\?session=/);
  const session = page.url();
  await button("Check answer").waitFor();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await check("nav-session");
  assert.ok((await nav.boundingBox()).y < 20);
  await tab("Café").click();
  await link("Back to practice session").waitFor();
  await check("nav-cafe-session");
  await link("Back to practice session").click();
  await page.waitForURL(session);
  await check("nav-return");
  await tab("Practice").click();
  await modes.getByRole("link", { name: /SAT Math mock/ }).click();
  await page.getByRole("heading", { name: "SAT Math mock" }).waitFor();
  await link("← Practice options").click();
  await page.waitForURL("**/student/practice");
  await tab("Learn").click();
  const library = page.getByRole("navigation", { name: "Learning library" });
  await library.getByRole("link", { name: /SAT Math textbook/ }).waitFor();
  assert.deepEqual(await library.locator("strong").allTextContents(), ["SAT Math textbook", "Foundations", "Video lessons", "SAT Math guide"]);
  await library.getByRole("link", { name: /Foundations/ }).click();
  await page.getByRole("heading", { name: "Your Foundations path" }).waitFor();
  await button("Start diagnostic").click();
  await page.getByText("Question 1 of 8", { exact: true }).waitFor();
  await button("Cancel").click();
  await link("← Learn").click();
  await library.getByRole("link", { name: /SAT Math textbook/ }).click();
  await page.waitForURL("**/student/study?view=learn");
  await page.locator("main article iframe").waitFor();
  await link("← Learn").click();
  await account.click();
  await shortcuts.waitFor();
  await check("nav-menu");
  await page.keyboard.press("Escape");
  await shortcuts.waitFor({ state: "hidden" });
  for (const [label, path] of [
    ["Assessments", "assessments"], ["Class Records", "records"], ["Practice history", "study"],
    ["SAT progress", "progress"], ["Video lessons", "videos"], ["SAT Math guide", "sat-math"], ["SAT Math textbook", "study"],
  ]) {
    await account.click();
    await shortcuts.getByRole("link", { name: label, exact: true }).click();
    await page.waitForURL(url => url.pathname === "/student/" + path);
    await shortcuts.waitFor({ state: "hidden" });
    await check("nav-" + path.replace("/", "-"));
  }
  await button("Chapters").click();
  await link("Linear functions").click();
  await page.waitForURL("**/study?view=learn&chapter=linear-functions");
  await page.getByRole("heading", { name: "Linear functions", exact: true }).waitFor();
  await check("nav-chapter");
  await account.click();
  await shortcuts.getByRole("link", { name: /Edit avatar/ }).click();
  await page.waitForURL("**/student/avatar");
  await check("nav-avatar");
  await page.getByRole("banner").getByRole("link", { name: "Dashboard", exact: true }).click();
  await menu.waitFor();
  for (const width of [375, 736, 861, 1011, 1161, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await check("nav-" + width);
  }
  assert.deepEqual(errors, []);
  console.log("PASS student dashboard, mobile, dialogs, destinations and practice setup on", base);
} finally {
  if (browser) await browser.close();
  if (classId) checked(await admin.from("classes").delete().eq("id", classId));
  if (student) checked(await admin.auth.admin.deleteUser(student));
}
