import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_PRACTICE_UX_E2E !== "1") throw new Error("Set RUN_PRACTICE_UX_E2E=1.");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const checked = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
const cookies = new Map();
const student = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { cookies: {
  getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
  setAll: entries => entries.forEach(({ name, value }) => cookies.set(name, value)),
} });
const email = `practice-ux-${randomUUID()}@example.test`;
const password = randomUUID();
const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
let browser;
try {
  checked(await admin.from("profiles").update({ role: "student", must_change_password: false }).eq("id", user.id));
  checked(await student.auth.signInWithPassword({ email, password }));
  checked(await student.rpc("student_streak"));
  const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
  const base = process.env.PRACTICE_QA_BASE ?? "http://127.0.0.1:3596";
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.setDefaultTimeout(12000);
  await page.context().addCookies(Array.from(cookies, ([name, value]) => ({ name, value, url: base })));
  const button = name => page.getByRole("button", { name, exact: typeof name === "string" });
  const search = page.getByRole("searchbox", { name: "Find a topic" });
  const topics = page.getByRole("group", { name: "Matching topics" }).getByRole("button");
  const shot = async name => {
    if (process.env.PRACTICE_SCREENSHOTS) await page.screenshot({ path: process.env.PRACTICE_SCREENSHOTS + "/ux-" + name + ".png" });
  };
  async function visible(control) {
    await control.waitFor();
    await page.waitForFunction(el => {
      const rect = el.getBoundingClientRect();
      return rect.y >= 0 && rect.bottom <= innerHeight && rect.x >= 0 && rect.right <= innerWidth &&
        el.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
    }, await control.elementHandle(), { timeout: 4000 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Horizontal overflow");
  }
  try {
    await page.goto(base + "/student/practice");
    await page.getByRole("link", { name: /Quadratics/ }).click();
    await page.getByRole("heading", { name: "Quadratics practice" }).waitFor();
    await page.getByRole("link", { name: "Browse all practice topics" }).click();
    await search.waitFor();
    await page.getByText("1 day", { exact: true }).first().waitFor({ timeout: 4000 }).catch(() => {});
    await shot("topics");
    await button("Algebra").click();
    await button("Mix this area").click();
    await button("Change topic").click();
    await search.fill("quad");
    await topics.filter({ hasText: "Quadratics" }).first().click();
    await visible(button("Start practice"));
    console.log("PASS area and topic selection");

    const reader = base + "/student/study?view=learn";
    const article = page.locator("main article");
    const chapters = page.getByRole("navigation", { name: "Textbook chapters" });
    const findChapter = chapters.getByRole("searchbox", { name: "Find a chapter" });
    await page.goto(reader);
    await visible(article.getByRole("heading", { name: "Isolate the variable" }));
    await visible(article.locator("iframe"));
    assert.ok((await chapters.boundingBox()).x < (await article.boundingBox()).x);
    assert.match(await chapters.locator('[aria-current="page"]').innerText(), /Linear equations in one variable/);
    await shot("reader");
    const firstVideo = await article.locator("iframe").getAttribute("src");
    await article.getByRole("button", { pressed: false }).first().click();
    assert.notEqual(await article.locator("iframe").getAttribute("src"), firstVideo);

    await page.setViewportSize({ width: 390, height: 780 });
    await visible(article.locator("iframe"));
    await shot("guided");
    await button("Chapters").click();
    await findChapter.fill("not-a-skill");
    await chapters.getByText(/No chapters found/).waitFor();
    await findChapter.fill("linear");
    await chapters.getByRole("link", { name: "Linear functions", exact: true }).click();
    await article.getByRole("heading", { name: "Linear functions", exact: true }).waitFor();
    await findChapter.waitFor({ state: "hidden" });
    await visible(article.locator("iframe"));
    await button("Start practice").click();
    await button("Check answer").waitFor();
    await page.getByRole("heading", { name: "Linear functions", exact: true }).waitFor();
    console.log("PASS textbook, video selection and matching practice");

    await page.goto(base + "/student/sat-math/textbook/basic-integration");
    await page.waitForURL(reader + "&chapter=basic-integration");
    await article.getByText("Try it yourself").waitFor();
    assert.equal(await button("Start practice").count(), 0);
    await page.goto(reader + "&skill=Percentages");
    await article.getByRole("heading", { name: "Percentages", exact: true }).waitFor();
    await article.getByRole("link", { name: "Customize practice" }).click();
    await page.getByRole("checkbox", { name: "Percentages", checked: true }).waitFor();
    console.log("PASS chapter and skill links, textbook-only exercises and practice customization");

    await page.goto(base + "/student/practice");
    await page.getByRole("link", { name: /Topic practice/ }).click();
    const groups = page.getByRole("group", { name: "Matching topics" });
    await groups.waitFor();
    assert.deepEqual(await groups.locator("legend").allTextContents(), [
      "Algebra", "Advanced Math", "Problem-Solving and Data Analysis", "Geometry and Trigonometry",
    ]);
    const bank = checked(await student.rpc("sat_practice_topic_options"));
    assert.equal(await groups.getByRole("checkbox").count(), bank.filter(t => t.domain !== "GRAPHING").length);
    const linear = groups.getByRole("checkbox", { name: "Linear functions", exact: true });
    const percent = groups.getByRole("checkbox", { name: "Percentages", exact: true });
    await linear.check();
    await button("Clear all").click();
    assert.equal(await linear.isChecked(), false);
    await search.fill("linear");
    await linear.check();
    await search.fill("percent");
    await percent.check();
    await button("Selected (2)").click();
    assert.equal(await groups.getByRole("checkbox", { checked: true }).count(), 2);
    assert.equal(await groups.getByRole("checkbox").count(), 2);
    await shot("multi");
    await button("Show all topics").click();
    await percent.uncheck();
    await percent.check();
    await page.getByRole("combobox", { name: /Format/ }).selectOption("numeric");
    await button(/^Start set/).click();
    await button("Check answer").waitFor();
    await page.getByRole("heading", { name: "Linear functions", exact: true }).waitFor();
    if (await button("Open graphing calculator").isVisible()) await button("Open graphing calculator").click();
    await visible(button("Check answer"));
    await button("Go to answer").click();
    await page.locator('[id^="fields-"] input').fill("1");
    await visible(button("Check answer"));
    await shot("study");
    await page.locator('[id^="fields-"] input').press("Enter");
    await visible(button(/Next question/));
    await button(/Next question/).click();
    await page.getByRole("heading", { name: "Percentages", exact: true }).waitFor();
    await visible(button("Check answer"));
    console.log("PASS custom topic selection, calculator, check and advance");

    await page.setViewportSize({ width: 320, height: 620 });
    await page.goto(base + "/student/study?view=build");
    await button(/^Quiz/).click();
    await button("Start quiz").click();
    await visible(button(/^Next/));
    assert.equal(await button("Check answer").count(), 0);
    await button(/^Next/).click();
    await button(/Back$/).click();
    await button("Review").click();
    await visible(button("Submit answers"));
    await shot("review");
    await button("Keep working").click();
    await visible(button(/^Next/));
    console.log("PASS quiz navigation and review without early feedback");

    await page.goto(base + "/student/sat-math/practice?topic=graphing");
    await button("Start graphing practice").click();
    await button("Check answer").waitFor();
    await shot("initial");
    await page.getByRole("heading", { name: /Question 1 of/ }).evaluate(el => el.scrollIntoView());
    await visible(button("Check answer"));
    await shot("graph");
    await button("Go to answer").click();
    const answer = page.locator("#continuous-fields input").first();
    if (await answer.getAttribute("type") === "radio") await page.locator("#continuous-fields label").first().click();
    else await answer.fill("1");
    await visible(button("Check answer"));
    await shot("answer");
    await page.getByRole("link", { name: "Café", exact: true }).click();
    await page.getByRole("link", { name: "Back to practice session" }).click();
    await button("Check answer").waitFor();
    assert.ok(await button("Check answer").isEnabled(), "Retain the unchecked answer after visiting the café");
    await button("Check answer").click();
    await visible(button(/Next question/));
    await button(/Next question/).click();
    await visible(button("Check answer"));
    await shot("next");
    console.log("PASS 320px continuous graphing controls, check and next", base);
  } catch (error) {
    await shot("failure");
    throw error;
  }
} finally {
  await browser?.close();
  checked(await admin.auth.admin.deleteUser(user.id));
}
