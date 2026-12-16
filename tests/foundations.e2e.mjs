// Use a temporary student. Run with RUN_FOUNDATIONS_E2E=1, PLAYWRIGHT_MODULE,
// and optionally FOUNDATIONS_QA_BASE. Pass --play to test YouTube playback.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { textbookChapters } from "../data/sat-textbook.ts";
import { chapterVideos } from "../lib/chapter-videos.ts";
import { foundationsPath, prerequisites } from "../lib/foundations.ts";
import { chapterHref } from "../lib/textbook-path.ts";
import { youtubeEmbedUrl } from "../lib/youtube-embed.ts";

if (process.env.RUN_FOUNDATIONS_E2E !== "1") throw Error("Set RUN_FOUNDATIONS_E2E=1 to create a temporary student.");
const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
const base = process.env.FOUNDATIONS_QA_BASE ?? "http://127.0.0.1:3758";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const jar = new Map();
const student = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
  cookies: {
    getAll: () => Array.from(jar, ([name, value]) => ({ name, value })),
    setAll: entries => entries.forEach(({ name, value }) => jar.set(name, value)),
  },
});
function checked({ data, error }) {
  if (error) throw Error(error.message);
  return data;
}

const email = "learn-found8-" + randomUUID() + "@example.test";
const password = randomUUID() + "Aa1!";
const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
let browser;
try {
  checked(await admin.from("profiles").update({ role: "student", must_change_password: false }).eq("id", user.id));
  checked(await student.auth.signInWithPassword({ email, password }));
  const readiness = async () => checked(await student.rpc("my_sat_readiness")).groups;
  const before = await readiness();
  browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--mute-audio"] });
  const page = await browser.newPage();
  page.setDefaultTimeout(30000);
  await page.context().addCookies(Array.from(jar, ([name, value]) => ({ name, value, url: base })));
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const article = page.locator("main article:visible");
  const links = locator => locator.getByRole("link").evaluateAll(nodes => nodes.map(node => node.getAttribute("href")));
  const played = new Set();
  let states = 0;

  for (const chapter of textbookChapters.filter(c => c.foundationSets)) {
    const { slug, title } = chapter;
    const result = await page.goto(base + chapterHref(slug), { waitUntil: "domcontentloaded" });
    assert.equal(result.status(), 200, slug);
    await article.getByRole("heading", { name: title, exact: true }).waitFor();
    const index = textbookChapters.indexOf(chapter);
    const neighbors = [textbookChapters[index-1], textbookChapters[index+1]].filter(Boolean);
    assert.deepEqual(await links(page.getByRole("navigation", { name: "Chapter navigation" })),
      neighbors.map(c => chapterHref(c.slug)), slug);
    assert.deepEqual(await links(article.getByRole("navigation", { name: "Prerequisite lessons" })),
      prerequisites.get(slug).map(chapterHref), slug);
    assert.equal(await article.locator(".katex-error").count(), 0, slug);
    assert.equal(await article.locator('[role="group"]').count(), 4, slug);
    const figure = article.locator("figure").filter({ has: page.getByRole("button") });
    const buttons = figure.getByRole("button");
    const count = await buttons.count();
    assert.ok(count >= 2, slug);
    const caption = figure.locator("figcaption");
    const captions = new Set([await caption.innerText()]);
    await page.setViewportSize({ width: 320, height: 840 });
    for (let i = 1; i <= count; i++) {
      const previous = await caption.innerText();
      await buttons.nth(i%count).click();
      await page.waitForFunction(text => document.querySelector("main article figure figcaption")?.innerText !== text, previous);
      captions.add(await caption.innerText());
      const clipped = await figure.locator("svg").evaluate(svg => {
        const rect = svg.getBoundingClientRect();
        return Array.from(svg.querySelectorAll("text")).filter(t => {
          const b = t.getBoundingClientRect();
          return b.width && (b.left < rect.left-2 || b.right > rect.right+2 || b.top < rect.top-2 || b.bottom > rect.bottom+2);
        }).map(t => t.textContent);
      });
      assert.deepEqual(clipped, [], slug);
      states++;
    }
    assert.equal(captions.size, count, slug);
    for (const width of [320, 768, 1280]) {
      await page.setViewportSize({ width, height: 840 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1), slug);
    }
    for (const [i, video] of chapterVideos(chapter).entries()) {
      const src = youtubeEmbedUrl(video.url);
      await article.locator("#lesson-videos button[aria-pressed]").nth(i).click();
      assert.equal(await article.locator("#lesson-videos a").getAttribute("href"), video.url, slug);
      assert.equal(await article.locator("iframe").getAttribute("src"), src, slug);
      if (process.argv.includes("--play") && !played.has(src)) {
        const frame = page.frameLocator("article iframe");
        await frame.getByRole("button", { name: "Play video", exact: true }).first().click();
        const videoElement = frame.locator("video").first();
        await videoElement.evaluate(el => new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(Error("Playback timed out")), 15000);
          const start = el.currentTime;
          el.ontimeupdate = () => {
            if (el.currentTime > start+1) {
              clearTimeout(timer);
              resolve();
            }
          };
        }));
        played.add(src);
      }
    }
    console.log("Checked", slug);
  }

  // Earn credit out of sequence, reload and use the practice section to find the missing checks.
  const chapter = textbookChapters.find(c => c.slug === "simplifying-fractions");
  await page.setViewportSize({ width: 360, height: 844 });
  await page.goto(base + chapterHref(chapter.slug), { waitUntil: "domcontentloaded" });
  const practice = article.locator("#foundation-practice");
  const choices = practice.locator("button[aria-pressed]");
  const item = chapter.foundationSets[0][0];
  await choices.nth(3 + item.choices.indexOf(item.answer)).click();
  const balance = (checks, solved) => practice.getByText("Checks " + checks + "/4 · Practice " + solved + "/15", { exact: true }).waitFor();
  await balance(0, 1);
  await page.reload({ waitUntil: "domcontentloaded" });
  await balance(0, 1);
  for (const [slot, question] of [chapter.lesson.quick, ...chapter.lesson.review].entries()) {
    const target = "#foundation-check-" + slot;
    await practice.locator('a[href="' + target + '"]').click();
    await page.waitForURL(url => url.hash === target);
    const group = article.locator(target);
    await group.getByRole("button").nth(question.choices.findIndex(c => !c.correct)).click();
    await group.getByText("Try again.", { exact: true }).waitFor();
    await balance(slot, 1);
    await group.getByRole("button").nth(question.choices.findIndex(c => c.correct)).click();
    await balance(slot+1, 1);
  }
  assert.equal(await practice.locator('a[href^="#foundation-check-"]').count(), 0);
  await practice.getByRole("link", { name: /My Foundations path/ }).click();
  await page.waitForURL(base + foundationsPath);
  await page.getByText("5 / 19 →", { exact: true }).waitFor();
  assert.deepEqual(await readiness(), before);
  assert.deepEqual(errors, []);
  console.log("PASS", { states, played: played.size, base });
} finally {
  try {
    await browser?.close();
  } finally {
    checked(await admin.auth.admin.deleteUser(user.id));
  }
}
