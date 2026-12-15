import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { buildReadiness } from "../lib/sat-readiness.ts";

if (process.env.RUN_READINESS_E2E !== "1") throw new Error("Enable RUN_READINESS_E2E to create a temporary student.");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const cookies = new Map();
const db = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
  cookies: {
    getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
    setAll: entries => entries.forEach(({ name, value }) => cookies.set(name, value)),
  },
});
function checked({ data, error }) {
  if (error) throw new Error(error.message);
  return data;
}
const rpc = async (name, args) => checked(await db.rpc(name, args));
const stats = async () => buildReadiness(await rpc("my_sat_readiness"));
const email = "readiness-" + randomUUID() + "@example.test";
const password = randomUUID() + "aA1!";
let student, browser;
try {
  student = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true })).user.id;
  checked(await admin.from("profiles").update({ role: "student", must_change_password: false }).eq("id", student));
  checked(await db.auth.signInWithPassword({ email, password }));
  assert.equal((await stats()).total, 0);
  const bank = (await rpc("sat_study_catalog")).filter(row => row[5] === "multiple_choice");
  // Reserve an unseen topic for a measurable first gain on every randomized run.
  const ids = bank.filter(row => row[3] !== bank[0][3]).slice(0, 66).map(row => row[0]);
  ids.push(bank[0][0]);
  const keys = Object.fromEntries(checked(await admin.from("question_keys").select("question_id,correct_answer")
    .in("question_id", ids)).map(row => [row.question_id, row.correct_answer]));
  const start = (items, mode = "study") => rpc("start_sat_study", {
    p_mode: mode, p_ids: items, p_seconds: mode === "mock" ? 2100 : null,
    p_standard: mode === "mock" ? ids.slice(22, 44) : null,
    p_challenge: mode === "mock" ? ids.slice(44, 66) : null,
  });
  const submit = (id, items, position = 0) => rpc("save_sat_study", {
    p_id: id, p_position: position, p_submit: true,
    p_drafts: Object.fromEntries(items.map(q => [q, { answer: keys[q] }])),
  });
  const mock = await start(ids.slice(0, 22), "mock");
  await submit(mock, ids.slice(0, 17));
  assert.equal((await stats()).total, 0, "Module one stays private");
  await submit(mock, ids.slice(44, 59), 22);
  const scored = await stats();
  assert.equal(scored.total, 44);
  assert.equal(scored.correct, 32);
  assert.equal(scored.mocks[0].skipped, 12);
  await submit(await start([ids[19]]), [ids[19]]);
  assert.equal((await stats()).readiness, scored.readiness, "Same-day retry cannot overwrite mock");
  assert.equal((await stats()).current.total, 45);
  console.log("PASS unfinished mock exclusion, completed mock including skips, deduplication and activity");

  if (process.env.PLAYWRIGHT_MODULE) {
    const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
    const base = process.env.PROGRESS_QA_BASE ?? "http://127.0.0.1:3495";
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const page = await browser.newPage({ viewport: { width: 1280, height: 920 } });
    const errors = [];
    page.on("pageerror", err => errors.push(err.message));
    page.setDefaultTimeout(18000);
    await page.context().addCookies(Array.from(cookies, ([name, value]) => ({ name, value, url: base })));
    await page.goto(base + "/student/progress");
    const bar = page.getByRole("banner").getByRole("link", { name: /SAT Math readiness/ });
    await bar.getByText(scored.readiness + "%", { exact: true }).waitFor();
    await page.getByRole("heading", { name: "SAT Math readiness" }).waitFor();
    await page.getByText("32 / 44", { exact: true }).waitFor();
    await page.getByRole("button", { name: /33 correct out of 45/ }).click();
    await page.getByText(/33 correct · 12 missed/).waitFor();
    for (const width of [1280, 1331, 1151, 961, 876, 736, 390, 320]) {
      await page.setViewportSize({ width, height: 920 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "overflow at " + width);
      if (process.env.PROGRESS_SCREENSHOTS && [1280, 390].includes(width)) {
        await page.screenshot({ path: process.env.PROGRESS_SCREENSHOTS + "/stats-" + width + ".png", fullPage: true });
      }
    }
    await page.locator("main details").first().locator("summary").click();
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    assert.equal((await page.getByRole("banner").boundingBox()).y, 0);
    await page.setViewportSize({ width: 1120, height: 780 });
    await page.goto(base + "/student/study?session=" + await start([ids[66]]));
    await bar.getByText(scored.readiness + "%", { exact: true }).waitFor();
    await page.locator('input[type="radio"][value="' + keys[ids[66]] + '"]').check();
    await page.getByRole("button", { name: "Check answer", exact: true }).click();
    await bar.getByText(/^\+[\d.]+ pts$/).waitFor();
    await bar.click();
    const next = await stats();
    await page.getByRole("heading", { name: "SAT Math readiness" }).waitFor();
    await bar.getByText(next.readiness + "%", { exact: true }).waitFor();
    assert.ok(next.readiness > scored.readiness);
    assert.deepEqual(errors, []);
    console.log("PASS responsive header, progress page, live practice gain and navigation", base);
  }
} finally {
  await browser?.close();
  if (student) checked(await admin.auth.admin.deleteUser(student));
}
