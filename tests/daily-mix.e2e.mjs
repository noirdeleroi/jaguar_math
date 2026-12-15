import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_DAILY_MIX_E2E !== "1") throw new Error("Set RUN_DAILY_MIX_E2E=1.");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const checked = ({ data, error }) => {
  if (error) throw new Error(error.message);
  return data;
};
const cookies = new Map();
const student = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
  cookies: {
    getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
    setAll: (entries) => entries.forEach(({ name, value }) => cookies.set(name, value)),
  },
});
const email = `daily-mix-${randomUUID()}@example.test`;
const password = randomUUID();
const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
let browser;
try {
  checked(
    await admin.from("profiles").update({ role: "student", must_change_password: false }).eq("id", user.id),
  );
  checked(await student.auth.signInWithPassword({ email, password }));
  checked(await student.rpc("student_streak"));
  const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
  const base = process.env.PRACTICE_QA_BASE ?? "http://127.0.0.1:3596";
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.setDefaultTimeout(12000);
  await page.context().addCookies(Array.from(cookies, ([name, value]) => ({ name, value, url: base })));
  const button = (name) => page.getByRole("button", { name, exact: typeof name === "string" });
  const shot = async (name) => {
    if (process.env.PRACTICE_SCREENSHOTS)
      await page.screenshot({ path: process.env.PRACTICE_SCREENSHOTS + "/ux-" + name + ".png" });
  };
  async function visible(control) {
    await control.waitFor();
    await page.waitForFunction(
      (el) => {
        const rect = el.getBoundingClientRect();
        return (
          rect.y >= 0 &&
          rect.bottom <= innerHeight &&
          rect.x >= 0 &&
          rect.right <= innerWidth &&
          el.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2))
        );
      },
      await control.elementHandle(),
      { timeout: 4000 },
    );
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      "Horizontal overflow",
    );
  }
  try {
    await page.setViewportSize({ width: 1280, height: 820 });
    await page.goto(base + "/student/study?view=daily");
    await page.getByRole("radio", { name: /10 questions/ }).check();
    await page.getByText("10 Mixed practice", { exact: true }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    await shot("daily-desktop");
    await page.setViewportSize({ width: 320, height: 650 });
    await page.getByRole("radio", { name: /30 questions/ }).check();
    await page.getByText("30 Mixed practice", { exact: true }).waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await shot("daily-small");
    await page.setViewportSize({ width: 390, height: 800 });
    await page.getByRole("radio", { name: /^5 questions/ }).check();
    await page.evaluate(() => window.scrollTo(0, 0));
    await shot("daily-phone");
    await page.getByRole("button", { name: /Start practice/ }).click();
    await page.waitForURL(/study\?session=/);
    const session = page.url();
    const fields = page.locator('[id^="fields-"] input').first();
    const feedback = page.getByRole("region", { name: "Answer feedback" });
    for (let i = 1; i <= 5; i++) {
      await page.getByText(`Question ${i} of 5`, { exact: true }).waitFor();
      await visible(button("Check answer"));
      assert.ok(await button("Check answer").isDisabled());
      if (i === 2) await shot("daily-narrow");
      await button("Go to answer").click();
      if ((await fields.getAttribute("type")) === "radio") await fields.check();
      else await fields.fill("13");
      if (i === 1) {
        await shot("daily-choice");
        await button(/Bookmark/).click();
        await page.getByLabel("Mark for review").selectOption("I guessed");
        await page.getByText("Saved", { exact: true }).waitFor();
        await page.goto(base + "/student/study?view=daily");
        await page.getByRole("link", { name: /Resume daily mix/ }).click();
        await page.waitForURL(session);
        await button(/Bookmarked/).waitFor();
        assert.equal(await page.getByLabel("Mark for review").inputValue(), "I guessed");
      }
      if (i === 2) {
        await button("Previous question").click();
        await feedback.waitFor();
        await button(/Next question/).click();
        await button("Check answer").waitFor();
      }
      await visible(button("Check answer"));
      if (i % 2) await fields.press("Enter");
      else await button("Check answer").click();
      await visible(feedback.getByRole("heading"));
      if (i === 1) await shot("daily-feedback");
      const next = button(i === 5 ? /See results/ : /Next question/);
      await visible(next);
      await next.click();
      if (i === 1) await page.setViewportSize({ width: 320, height: 640 });
      if (i === 3) await page.setViewportSize({ width: 1280, height: 820 });
      if (i === 4) await shot("daily-long");
    }
    await page.getByRole("heading", { name: /of 5 correct/ }).waitFor();
    await page.goto(base + "/student/study?view=daily");
    await page.getByText("Today’s plan").waitFor();
    await shot("daily-plan");
    console.log("PASS daily mix size, autosave, resume, keyboard, previous, grading and results");
  } catch (error) {
    await shot("failure");
    throw error;
  }
} finally {
  await browser?.close();
  checked(await admin.auth.admin.deleteUser(user.id));
}
