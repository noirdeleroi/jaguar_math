import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_ISLAND_E2E !== "1") throw new Error("Set RUN_ISLAND_E2E=1");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const ids = [];
const check = ({ data, error }) => {
  if (error) throw new Error(error.message);
  return data;
};
async function account() {
  const email = "island-" + randomUUID() + "@example.test",
    password = randomUUID();
  const {
    user: { id },
  } = check(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
  ids.push(id);
  check(
    await admin.from("profiles").update({ full_name: "Island tester", must_change_password: false }).eq("id", id),
  );
  const cookies = new Map();
  const client = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
      setAll: (entries) => entries.forEach(({ name, value }) => cookies.set(name, value)),
    },
  });
  check(await client.auth.signInWithPassword({ email, password }));
  return { client, cookies, id };
}
let browser;
try {
  const { client, cookies, id } = await account();
  const guest = (await account()).client;
  const read = async () => check(await client.rpc("my_island"));
  const act = (state, p_action, p_data = {}) =>
    client.rpc("my_island", {
      p_action,
      p_data,
      p_revision: state.revision,
      p_day: state.day,
    });
  const wallet = async () => check(await client.rpc("my_practice_progress_with_balance")).balance;
  const base = process.env.ISLAND_QA_BASE || "http://127.0.0.1:3827";
  let page;
  if (process.env.PLAYWRIGHT_MODULE) {
    const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const context = await browser.newContext({ viewport: { width: 1366, height: 920 } });
    await context.addCookies(Array.from(cookies, ([name, value]) => ({ name, value, url: base })));
    page = await context.newPage();
    page.setDefaultTimeout(16000);
    page.on("pageerror", (err) => console.log("Page error", err.message));
    assert.equal((await page.goto(base + "/student")).status(), 200);
    await page
      .getByRole("link", { name: /My Island/ })
      .first()
      .waitFor();
    await page.getByRole("button", { name: /Notifications, .*unread/i }).click();
    await page.getByRole("button", { name: /You have an island now!/ }).click();
    await page.waitForURL("**/student/island");
    await page.getByRole("button", { name: "Start my island" }).click();
    await page.getByRole("button", { name: "Build", exact: true }).waitFor();
  }
  await Promise.all([client.rpc("prepare_my_island"), client.rpc("prepare_my_island")]).then((rows) =>
    rows.forEach(check),
  );
  const notices = check(await client.rpc("student_notification_inbox", { p_unread_only: false, p_limit: 24 }));
  assert.equal(
    notices.notifications.filter((n) => n.title === "You have an island now!" && n.href === "/student/island").length,
    1,
  );
  let state = await read();
  if (!state.name) state = check(await act(state, "start", { name: "Mango Bay", kind: "fox" }));
  assert.equal(state.items.length, 26);
  assert.equal(await wallet(), 0);
  assert.equal((await act(state, "water")).error.message, "done");
  assert.equal((await act(state, "buy", { kind: "carrot" })).error.message, "low_aura");
  assert.equal((await read()).items.length, 26);
  assert.equal((await act({ ...state, day: "2001-01-01" }, "feed")).error.message, "stale");
  const paths = state.items.filter((t) => t.kind === "path");
  const move = (item, pos) => ({ id: item.id, pos, flipped: false });
  for (const pos of [0, 88, 248, 256]) assert.ok((await act(state, "layout", [move(paths[0], pos)])).error);
  assert.ok((await act(state, "layout", [move(paths[0], 33), move(paths[1], 33)])).error);
  state = check(await act(state, "layout", [move(paths[0], 33), move(paths[1], 34)]));
  state = check(await act(state, "layout", [move(paths[0], 34), move(paths[1], 33)]));
  check(
    await admin.from("practice_checks").insert(
      Array.from({ length: 25 }, () => ({
        student_id: id,
        question_id: randomUUID(),
        practice_day: state.day,
        solved: true,
      })),
    ),
  );
  const attempts = await Promise.all([act(state, "upgrade"), act(state, "upgrade")]);
  assert.equal(attempts.filter((r) => !r.error).length, 1);
  assert.equal(await wallet(), 5);
  state = await read();
  assert.equal(state.house, 1);
  const visit = () => guest.rpc("visit_islands", { p_id: state.id });
  assert.equal((await visit()).error.message, "private");
  assert.ok((await guest.rpc("review_islands")).error);
  const other = check(await guest.rpc("my_island"));
  const guestState = check(await guest.rpc("my_island", {
    p_action:"start", p_day:other.day, p_revision:other.revision,
    p_data:{name:"Palm Haven",kind:"bunny"},
  }));
  state = check(await act(state, "share"));
  const view = check(await visit());
  assert.deepEqual(Object.keys(view).sort(), ["avatar", "house", "id", "items", "name"]);
  assert.ok(view.items.every((t) => t.pos !== null && !("growth" in t)));
  assert.ok(
    (
      await guest.rpc("my_island", {
        p_action: "layout",
        p_revision: guestState.revision,
        p_day: state.day,
        p_data: [move(paths[0], 36)],
      })
    ).error,
  );
  state = check(await act(state, "private"));
  assert.equal((await visit()).error.message, "private");
  console.log("PASS private setup, notification, wallet, concurrent upgrade, tile rules and cross-student access");
  if (process.env.ISLAND_TEST_ROLLOVER === "1") {
    // Only adjust the two date markers for the disposable account created above.
    assert.ok(process.env.SUPABASE_ACCESS_TOKEN);
    assert.match(id, /^[a-f0-9-]{36}$/);
    const project = new URL(url).hostname.split(".")[0];
    const result = await fetch("https://api.supabase.com/v1/projects/" + project + "/database/query", {
      method: "POST",
      headers: { Authorization: "Bearer " + process.env.SUPABASE_ACCESS_TOKEN, "Content-Type": "application/json" },
      body: JSON.stringify({
        query:
          "update student_internal.islands set watered=watered-30, fed=fed-30 where owner='" +
          id +
          "' returning revision",
      }),
    });
    assert.equal(result.status, 201);
    assert.equal((await result.json()).length, 1);
    state = await read();
    assert.equal(state.watered, false);
    assert.equal(state.items.find((t) => t.kind === "apple").growth, 1);
    const care = await Promise.all([act(state, "water"), act(state, "water")]);
    assert.equal(care.filter((r) => !r.error).length, 1);
    state = await read();
    assert.equal(state.items.find((t) => t.kind === "apple").growth, 2);
    assert.ok(state.items.filter((t) => t.kind === "sunflower").every((t) => t.stage === 3));
    assert.equal((await act(state, "water")).error.message, "done");
    state = check(await act(state, "feed"));
    assert.equal(state.items.find((t) => state.catalog[t.kind].category === "animals").growth, 2);
    assert.equal(await wallet(), 3);
    console.log("PASS month away, single watering under concurrency, feeding, shared wallet");
  }
  if (page) {
    const shot = async (name) => {
      await page.waitForTimeout(450);
      if (process.env.ISLAND_SHOTS)
        await page.screenshot({ path: process.env.ISLAND_SHOTS + "/" + name + ".png", fullPage: true });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    };
    const button = (name) => page.getByRole("button", { name, exact: true });
    await page.reload();
    await button("Build").waitFor();
    await shot("desktop");
    await page.setViewportSize({ width: 375, height: 812 });
    await shot("phone");
    await button("Shop").click();
    await button("Sunflower · 1 Aura").click();
    await button("Buy for 1 Aura").click();
    await button("Save layout").waitFor();
    await shot("build");
    await button("Tile 4, 9").click();
    await button("Save layout").click();
    await page.getByText("Layout saved.", { exact: true }).waitFor();
    assert.equal(await wallet(), process.env.ISLAND_TEST_ROLLOVER === "1" ? 2 : 4);
    assert.ok((await read()).items.some((t) => t.kind === "sunflower" && t.pos === 131));
    await button("Boat").click();
    await button("Share my island").click();
    await button("Confirm sharing").click();
    await button("Preview as visitor").click();
    await button("Return home").waitFor();
    assert.equal(await button("Shop").count(),0);
    assert.equal(await button("Build").count(),0);
    await button("Return home").click();
    await button("Make private").click();
    await button("Share my island").waitFor();
    assert.equal((await visit()).error.message,"private");
    await page.goto(base + "/student/cafe");
    await page.getByRole("link", { name: "My Island", exact: true }).first().click();
    await button("Build").waitFor();
    await page.goto(base + "/student");
    await page
      .getByRole("link", { name: /My Island/ })
      .first()
      .click();
    await button("Build").waitFor();
    console.log("PASS dashboard, Café, alert, mobile shop and persistence", base);
  }
} finally {
  await browser?.close();
  for (const id of ids) check(await admin.auth.admin.deleteUser(id));
}
