import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_DUEL_E2E !== "1") throw new Error("Set RUN_DUEL_E2E=1.");
const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
const base = process.env.DUEL_PRODUCTION === "1" ? "https://jaguar-math.vercel.app" : "http://127.0.0.1:3817";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const users = [];
let classroom, browser;
const checked = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
async function student(name, animal, width) {
  const cookies = new Map();
  const client = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { cookies: {
    getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
    setAll: entries => entries.forEach(({ name, value }) => cookies.set(name, value)),
  } });
  const email = `duel-${randomUUID()}@example.test`, password = randomUUID();
  const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
  users.push(user.id);
  checked(await admin.from("profiles").update({ full_name: name, must_change_password: false }).eq("id", user.id));
  checked(await client.auth.signInWithPassword({ email, password }));
  checked(await client.rpc("student_streak"));
  checked(await client.rpc("save_student_style", {
    p_avatar: { animal, outfit: "colombia", hat: "cap", extra: "none" }, p_worn: [],
  }));
  const context = await browser.newContext({ viewport: { width, height: 870 } });
  await context.addCookies(Array.from(cookies, ([name, value]) => ({ name, value, url: base })));
  const page = await context.newPage();
  page.setDefaultTimeout(18000);
  page.on("pageerror", e => errors.push(e.message));
  const api = async data => (await context.request.post(base + "/student/math-battle/duel", { data })).json();
  const button = name => page.getByRole("button", {name, exact:true});
  return { client, page, api, button, id:user.id };
}
const errors = [];
async function shot(p, name) {
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  if (process.env.DUEL_SHOTS) await p.screenshot({ path: process.env.DUEL_SHOTS + "/" + name + ".png", fullPage:true });
}
try {
  browser = await chromium.launch({channel:"chrome",headless:true});
  const a = await student("Sol","rabbit",1152), b = await student("Leo","jaguar",360), c = await student("Other","dog",390);
  classroom = checked(await admin.from("classes").insert({
    name:"Duel pilot", grade_level:11, academic_year:randomUUID(),
  }).select("id").single()).id;
  checked(await admin.from("class_members").insert([a,b].map(p=>({class_id:classroom,student_id:p.id}))));
  assert.ok((await a.client.from("math_duels").select("*")).error);
  assert.ok((await c.client.rpc("math_duel_sync",{p_student:a.id,p_op:"sync"})).error);
  const open = async p => {
    await p.page.goto(base+"/student/math-battle?live=1");
    await p.button("Available for battle").click();
    await p.button("Turn off invites").waitFor();
  };
  await Promise.all([open(a),open(b)]);
  const lobby = await a.api({action:"sync"});
  await a.page.getByRole("combobox",{name:/Topic/}).selectOption("geometry");
  assert.equal(lobby.roster.length,1);
  assert.equal(lobby.roster[0].player.avatar.animal,"jaguar");
  assert.deepEqual((await c.api({action:"join"})).roster,[]);
  assert.ok((await c.api({action:"invite",peer:lobby.roster[0].ticket,level:1,timed:false})).error);
  await a.button("Challenge").click();
  await b.button("Accept challenge").waitFor();
  await b.page.getByText(/Geometry · Level/).waitFor();
  await shot(b.page,"invite");
  await b.page.getByText("Suggest another level").click();
  await b.page.getByLabel("Propose level").selectOption("4");
  await b.button("Send proposal").click();
  await a.button("Accept challenge").click();
  await Promise.all([a.button("I’m ready").click(),b.button("I’m ready").click()]);
  const state = async () => checked(await admin.from("math_duels").select("state").eq("host",a.id).single()).state;
  const first = await state();
  assert.equal(first.level,4);
  assert.equal(first.topic,"geometry");
  assert.ok(first.rounds.every(q=>q.id.startsWith("geometry-4-")));
  const choose = async (p,q,value) => {
    await p.button("Lock in answer").waitFor();
    assert.equal(await p.page.locator("#duel-prompt").innerText(),q.prompt);
    if (q.choices) await p.page.locator('main [aria-labelledby="duel-prompt"] button').nth(
      (p===a ? q.choices : q.guestChoices).indexOf(value)).click();
    else await p.page.getByRole("textbox").fill(value);
  };
  for (const [i,q] of first.rounds.entries()) {
    await Promise.all([choose(a,q,q.answer),choose(b,q,i === 0 ? q.choices?.find(v=>v!==q.answer) ?? "991" : q.answer)]);
    if (!i) {
      await shot(b.page,"question");
      await a.button("Lock in answer").click();
      await a.page.getByText(/Answer locked/).waitFor();
      const duplicate = await a.api({action:"answer",token:first.token,index:0,input:"991"});
      assert.ok(duplicate.duel.locked);
      const sync = await b.api({action:"sync"});
      assert.ok(sync.duel.opponentLocked);
      assert.deepEqual(sync.duel.review,[]);
      assert.ok(!JSON.stringify(sync).includes(q.explanation));
      assert.ok(!JSON.stringify(sync).includes(first.rounds[1].prompt));
      await a.page.context().setOffline(true);
      await b.page.getByText(/Reconnecting ·/).waitFor({timeout:25000});
      await a.page.context().setOffline(false);
      await a.page.reload();
      await a.page.getByText(/Answer locked/).waitFor();
      await choose(b,q,q.choices?.find(v=>v!==q.answer) ?? "991");
      await b.button("Lock in answer").click();
    } else {
      await Promise.all([a.button("Lock in answer").click(),b.button("Lock in answer").click()]);
    }
    if (i<4) {
      await Promise.all([a.button("Next round →").waitFor(),b.button("Next round →").waitFor()]);
      const [left,right] = await Promise.all([a.api({action:"sync"}),b.api({action:"sync"})]);
      assert.equal(left.duel.myScore,right.duel.theirScore);
      assert.equal(right.duel.myScore,left.duel.theirScore);
      assert.equal(left.duel.myHP,right.duel.theirHP);
      assert.equal(right.duel.myHP,left.duel.theirHP);
      await Promise.all([a.button("Next round →").click(),b.button("Next round →").click()]);
    }
  }
  await a.page.getByText("Victory! · 5/5 correct").waitFor();
  await b.page.getByText("Sol wins · 4/5 correct").waitFor();
  await b.button("Good game!").click();
  await a.page.getByText("Leo · Good game!", {exact:true}).waitFor();
  await shot(a.page,"victory");
  const results = checked(await admin.from("math_duel_results").select("id").eq("host",a.id));
  assert.equal(results.length,1);
  assert.ok((await b.client.from("math_duel_results").select("*")).error);
  await a.button("Ask for a rematch").click();
  await b.button("Accept rematch").click();
  await a.button("I’m ready").waitFor();
  const rematch = await state();
  assert.notEqual(first.token, rematch.token);
  assert.equal(rematch.topic,"geometry");
  assert.equal(new Set([...first.rounds,...rematch.rounds].map(q=>q.family)).size,10);
  await a.button("Leave duel").click();
  await b.page.getByText(/Duel ended early/).waitFor();
  await b.page.goto(base+"/student/math-battle");
  await b.page.getByText("Recent battles",{exact:true}).click();
  await b.page.getByText(/Sol · 4–5/).click();
  await b.page.getByRole("link",{name:"Practice round 1 →"}).click();
  await b.page.locator("#retry-prompt").waitFor();
  await b.page.getByText("First Duel",{exact:true}).waitFor();
  const comebackURL = b.page.url();
  await a.page.goto(comebackURL);
  await a.page.getByRole("heading",{name:"Round unavailable"}).waitFor();
  await a.page.getByText("Earned",{exact:true}).filter({visible:true}).nth(1).waitFor();
  await c.page.goto(comebackURL);
  await c.page.getByRole("heading",{name:"Round unavailable"}).waitFor();
  await Promise.all([open(a),open(b)]);
  await a.page.getByRole("button",{name:/^Level 1 ·/}).click();
  await a.page.getByText(/15s per question/).waitFor();
  await a.button("Challenge").click();
  await b.button("Accept challenge").click();
  await Promise.all([a.button("I’m ready").click(),b.button("I’m ready").click()]);
  const paced = checked(await admin.from("math_duels").select("state").eq("host",a.id)
    .order("updated_at",{ascending:false}).limit(1).single()).state;
  assert.ok(paced.timed && paced.level === 1);
  await choose(a,paced.rounds[0],paced.rounds[0].answer);
  await a.button("Lock in answer").click();
  await b.page.getByText(/Time expired/).waitFor({timeout:45000});
  await a.page.getByText(/Correct · Rival loses 20 HP/).waitFor();
  const [winner,late] = await Promise.all([a.api({action:"sync"}),b.api({action:"sync"})]);
  assert.equal(winner.duel.myScore,1);
  assert.equal(late.duel.theirScore,1);
  assert.equal(winner.duel.theirHP,80);
  assert.equal(late.duel.myHP,80);
  assert.equal(late.duel.review[0].reason,"timeout");
  assert.deepEqual(errors,[]);
  console.log("PASS",base,"two students, class isolation, negotiation, privacy, duplicate, disconnect, reload, simultaneous locks, scoring, reactions, history, rematch and timeout");
} finally {
  await browser?.close();
  if (classroom) checked(await admin.from("classes").delete().eq("id",classroom));
  for (const id of users) checked(await admin.auth.admin.deleteUser(id));
}
