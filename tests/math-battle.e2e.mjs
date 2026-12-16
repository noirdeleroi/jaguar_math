import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { banks } from "../app/student/math-battle/banks/index.ts";

if (process.env.RUN_BATTLE_E2E !== "1") throw new Error("Set RUN_BATTLE_E2E=1.");
const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
const base = process.env.BATTLE_PRODUCTION === "1" ? "https://jaguar-math.vercel.app" : "http://127.0.0.1:3817";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const cookies = new Map();
const student = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { cookies: {
  getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
  setAll: entries => entries.forEach(({ name, value }) => cookies.set(name, value)),
} });
function checked({ error, data }) {
  if (error) throw new Error(error.message);
  return data;
}

async function checkExamAccess(page, studentId) {
  const paper = randomUUID(), test = randomUUID();
  const at = minutes => new Date(Date.now() + minutes * 60000).toISOString();
  const params = { p_student: studentId };
  const access = async (expected, label) => {
    assert.equal(checked(await admin.rpc("math_battle_eligible", params)), expected, label);
    const duel = checked(await admin.rpc("math_duel_sync", { ...params, p_op: "peek" }));
    assert.equal(!duel.error, expected, "duel: " + label);
  };
  assert.ok((await student.rpc("math_battle_eligible", params)).error);
  try {
    checked(await admin.from("assignments").insert({
      id: paper, title: "Temporary battle access check", kind: "paper", status: "published",
      paper_started_at: at(-3000), paper_writing_ends_at: at(-2980),
    }));
    checked(await admin.from("attempts").insert({
      assignment_id: paper, student_id: studentId, attempt_number: 1, started_at: at(-3001),
    }));
    await access(true, "old paper with no answer release");
    await page.goto(base + "/student/math-battle");
    await page.getByRole("button", { name: /Play 5 rounds/ }).waitFor();

    const updatePaper = async values => checked(await admin.from("assignments").update(values).eq("id", paper));
    await updatePaper({ paper_writing_paused_at: at(-2990) });
    await access(false, "paused writing");
    await updatePaper({ paper_writing_paused_at: null, paper_started_at: at(-5), paper_writing_ends_at: at(15) });
    await access(false, "active writing");
    await page.reload();
    await page.getByText("Finish your exam before playing Math Battle.", { exact: true }).filter({visible:true}).waitFor();
    await updatePaper({ paper_writing_ends_at: at(0) });
    await access(false, "waiting for teacher to release answers");
    await updatePaper({ questions_released_at: at(0), paper_answer_duration_seconds: 600 });
    await access(false, "answer entry");
    checked(await admin.from("attempts").update({ expires_at: at(-1) }).eq("assignment_id", paper));
    await access(true, "expired answer entry");

    checked(await admin.from("assignments").insert({
      id: test, title: "Temporary online exam check", kind: "test", status: "published",
    }));
    checked(await admin.from("attempts").insert({
      assignment_id: test, student_id: studentId, attempt_number: 1, expires_at: at(20),
    }));
    await access(false, "another active exam");
    await updatePaper({ status: "closed" });
    checked(await admin.from("attempts").update({ expires_at: at(-1) }).eq("assignment_id", test));
    await access(true, "online exam expired");
  } finally {
    checked(await admin.from("attempts").delete().eq("student_id", studentId).in("assignment_id", [paper, test]));
    checked(await admin.from("assignments").delete().in("id", [paper, test]));
  }
}

const email = `battle-${randomUUID()}@example.test`, password = randomUUID();
const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
let browser;
try {
  checked(await admin.from("profiles").update({ full_name: "Battle Test", must_change_password: false }).eq("id", user.id));
  checked(await student.auth.signInWithPassword({ email, password }));
  checked(await student.rpc("student_streak"));
  checked(await student.rpc("save_student_style", {
    p_avatar: { animal: "rabbit", outfit: "colombia", hat: "cap", extra: "glasses" }, p_worn: [],
  }));
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const context = await browser.newContext({ viewport: { width: 1366, height: 850 } });
  await context.addCookies(Array.from(cookies, ([name, value]) => ({ name, value, url: base })));
  const page = await context.newPage();
  page.setDefaultTimeout(25000);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const button = name => page.getByRole("button", { name, exact: true });
  const shot = async name => {
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (process.env.BATTLE_SHOTS) await page.screenshot({ fullPage: true, path: process.env.BATTLE_SHOTS + "/" + name + ".png" });
  };
  const visit = async () => {
    const response = await page.goto(base + "/student/math-battle?preview=1");
    assert.equal(response.status(), 200);
    await page.getByRole("img", { name: "Your Rabbit avatar" }).waitFor();
    await page.locator('main [aria-label="Computer capybara"]').waitFor();
    await page.waitForLoadState("load");
  };
  await page.addInitScript(()=>{
    const start = OscillatorNode.prototype.start;
    window.battleNotes = [];
    OscillatorNode.prototype.start = function(...args) {
      window.battleNotes.push(this.type);
      return start.apply(this,args);
    };
  });
  await checkExamAccess(page, user.id);
  await visit();
  await shot("desktop");
  const level = n => page.getByRole("button", { name: new RegExp("^Level " + n) });
  const lock = button("Lock in answer");
  await level(1).click();
  await page.getByText("The number multiplying x", { exact: false }).first().waitFor();
  await page.setViewportSize({ width: 320, height: 720 });
  await shot("words");
  await page.getByRole("button", { name: /The number multiplying x/ }).click();
  await lock.click();
  await page.getByText("Only you got it right.", { exact: false }).waitFor();
  await button("Try level 2 →").click();
  await page.getByRole("button", { name: /35/ }).click();
  await lock.click();
  await page.getByText("You lose 20 HP.", { exact: false }).waitFor();
  await level(3).click();
  await page.getByRole("button", { name: /42/ }).click();
  await lock.click();
  await page.getByText("Both missed.", { exact: false }).waitFor();
  await level(4).click();
  await lock.click();
  await page.locator("main [role=alert]").waitFor();
  await page.getByRole("textbox").fill("8.0");
  await page.keyboard.press("Enter");
  await page.getByText("Both correct!", { exact: false }).waitFor();
  await shot("narrow");
  await level(5).click();
  await page.getByRole("textbox").fill("5");
  await lock.click();
  await page.getByText("Only you got it right.", { exact: false }).waitFor();
  await page.setViewportSize({ width: 390, height: 844 });
  await shot("challenge");
  // Exercise rare combinations without granting the temporary account any rewards.
  await page.route("**/rpc/student_streak", route => route.fulfill({ json: {
    gifts: { 102: 1, 105: 0 }, worn: [105], equipped: null, visited_on: "2099-01-01", current_days: 7,
  } }));
  await page.route("**/rpc/my_daily_crowns", route => route.fulfill({ json: {
    classes: [{ crowned: true }], resets_at: new Date(Date.now() + 60000).toISOString(),
  } }));
  await visit();
  const hero = page.getByRole("img", { name: "Your Rabbit avatar" });
  await hero.locator('[data-gear="watch"]').waitFor();
  await hero.locator('[data-prize="true"]').first().waitFor();
  await page.waitForFunction(() => [...document.querySelectorAll('main [role="img"] span')].some(
    el => el.style.backgroundPosition.startsWith("88.88") && el.style.backgroundPosition.endsWith("75%")));
  await shot("gear");
  await page.goto(base + "/student");
  await page.getByRole("link", { name: "Math Battle" }).click();
  await button("Play 5 rounds · Level 2").waitFor();
  const topic = page.getByRole("combobox",{name:/Topic/});
  await topic.selectOption("quadratics");
  await page.getByRole("link",{name:"Try a sample"}).click();
  await page.locator("#sample-prompt").filter({hasText:"x²"}).waitFor();
  await page.getByRole("link",{name:"← Play"}).click();
  await topic.waitFor();
  assert.equal(await topic.inputValue(),"quadratics");
  await shot("lobby");
  await level(5).click();
  await page.getByRole("button", { name: /Jade Dragon/ }).click();
  await page.getByText(/40s per question/).waitFor();
  await button("Play 5 rounds · Level 5").click();
  await page.waitForFunction(()=>window.battleNotes.includes("square"));
  await button("♫ Music").click();
  await button("♫ Music off").click();
  await button("SFX").click();
  await button("SFX off").click();
  await button("Pause").click();
  await button("Resume battle").waitFor();
  await page.reload();
  await button("Resume battle").click();
  await page.getByRole("timer").waitFor();
  await page.getByRole("button", { name: /Grapher/ }).waitFor();
  await shot("active");
  const active = async () => checked(await admin.from("math_battles").select("game,revision")
    .eq("student_id", user.id).is("finished_at", null).single());
  assert.ok((await student.from("math_battles").select("id")).error);
  const second = await context.newPage();
  await second.goto(base + "/student/math-battle");
  const before = await active();
  assert.equal(before.game.topic,"quadratics");
  assert.ok(before.game.rounds.every(q=>q.id.startsWith("quadratics-5-")));
  await button("Hint").click();
  await button("Show solution & skip").waitFor();
  await second.getByRole("button", { name: "Pause", exact: true }).click();
  await second.getByRole("button", { name: "Show solution & skip" }).waitFor();
  assert.equal((await active()).revision, before.revision + 1);
  await second.close();
  await button("Show solution & skip").click();
  await button("Next round →").click();
  const ids = new Set(before.game.rounds.map(r => r.family));
  for (let i = 1; i <= 5; i++) {
    await lock.waitFor();
    const { game } = await active();
    assert.equal(game.topic,"quadratics");
    assert.equal(game.index, i % 5);
    assert.ok(game.deadline && game.seconds === 40);
    const item = game.rounds[game.index];
    if (i === 5) assert.ok(game.rounds.every(r => !ids.has(r.family)));
    if (item.choices) {
      await page.locator('main [aria-labelledby="battle-prompt"] button').nth(item.choices.indexOf(item.answer)).click();
    } else {
      await page.getByRole("textbox").fill(item.answer);
    }
    await lock.click();
    if (i === 4) {
      await page.getByText("Draw · 4/5 correct", { exact: true }).waitFor();
      await page.getByText("Review all five rounds").click();
      await shot("review");
      await page.setViewportSize({ width: 1366, height: 850 });
      await button("Rematch · New questions").click();
    } else if (i < 4) {
      await button("Next round →").click().catch(async error=>{
        console.log("Round",i+1,item.id,await page.locator("main [role=alert]").allTextContents());
        throw error;
      });
    }
  }
  await button("Next round →").waitFor();
  await shot("result");
  await button("Next round →").click();
  await button("Pause").click();
  await button("Finish battle").click();
  await button("Discard match & return to lobby").click();
  await page.getByText("Recent battles", { exact: true }).click();
  await page.getByText(/Quadratics · Level 5 · Jade Dragon/).waitFor();
  await topic.selectOption("mixed");
  await button("Play 5 rounds · Level 2").click();
  await lock.waitFor();
  const mixed = (await active()).game;
  assert.equal(mixed.topic,"mixed");
  assert.equal(new Set(mixed.rounds.map(q=>q.id.split("-")[0])).size,5);
  await button("Pause").click();
  await button("Finish battle").click();
  await button("Discard match & return to lobby").click();
  await button("Play 5 rounds · Level 2").waitFor();
  assert.equal(checked(await admin.from("math_battles").select("id").eq("student_id", user.id)).length, 1);
  const saved = async ()=>checked(await admin.from("math_battles").select("id,revision,game").eq("student_id",user.id).single());
  const original = await saved();
  assert.ok((await student.from("math_comebacks").select("*")).error);
  assert.ok((await student.rpc("math_battle_records",{p_student:user.id})).error);
  await page.setViewportSize({width:360,height:850});
  await page.getByRole("link",{name:/Comebacks & badges/}).click();
  const prompt = page.locator("#retry-prompt");
  await prompt.waitFor();
  assert.notEqual(await prompt.innerText(),original.game.rounds[0].prompt);
  await page.getByText("1 to practice",{exact:true}).waitFor();
  assert.match(await page.getByRole("link",{name:/Open lesson/}).getAttribute("href"),/view=learn&chapter=/);
  await shot("comeback");
  const old = await context.newPage();
  await old.goto(page.url());
  await old.locator("#retry-prompt").waitFor();
  const answerRetry = async (target,correct)=>{
    const text = await target.locator("#retry-prompt").innerText();
    const question = Array.from({length:6},(_,i)=>banks.quadratics(5,i+14)).flat().find(q=>q.prompt===text);
    assert.ok(question);
    const answer = correct ? question.answer : question.choices?.find(v=>v!==question.answer) ?? "999999";
    if (question.choices) {
      const options = target.locator('main [aria-labelledby="retry-prompt"] button');
      const labels = await options.allTextContents();
      await options.nth(labels.findIndex(v=>v.slice(1).trim()===answer)).click();
    } else await target.getByRole("textbox").fill(answer);
    await target.getByRole("button",{name:"Check answer"}).click();
  };
  const first = await prompt.innerText();
  await answerRetry(page,false);
  await button("Try another version").waitFor();
  await answerRetry(old,true);
  await old.getByText(/This question has changed/).waitFor();
  await old.close();
  await button("Try another version").click();
  assert.notEqual(first,await prompt.innerText());
  await answerRetry(page,true);
  await page.getByText("Comeback badge earned!").waitFor();
  await shot("badge");
  assert.deepEqual(await saved(),original);
  await page.reload();
  await page.getByText("All caught up!").waitFor();
  await page.getByText("1 solved",{exact:true}).waitFor();
  assert.deepEqual(checked(await admin.rpc("math_battle_records",{p_student:user.id})),
    {matches:1,duels:0,best:4,solved:1});
  assert.equal(checked(await admin.from("math_comebacks").select("attempts").eq("student_id",user.id).single()).attempts,2);
  await page.goto(base + "/student/math-battle?level=1");
  await button("Play 5 rounds · Level 1").click();
  await page.getByRole("timer").waitFor();
  await button("Hint").click();
  await button("Show solution & skip").click();
  await button("Next round →").click();
  await page.getByText(/Time expired/).waitFor();
  await shot("timeout");
  await page.getByText(/Round 3\/5/).waitFor();
  await button("Finish battle").click();
  await button("Save & finish").click();
  await page.getByText(/0\/2 correct · Finished early/).waitFor();
  await page.locator('[data-result="defeat"], [data-result="draw"]').waitFor();
  await page.locator('[data-finish="loser"],[data-result="draw"]').waitFor();
  await page.waitForTimeout(1200);
  await shot("finished-early");
  await button("Choose level & rival").click();
  await page.getByText("Recent battles", {exact:true}).click();
  await page.locator("summary").filter({hasText:"Finished early"}).waitFor();
  await page.goto(base + "/student/cafe");
  await page.getByRole("link", { name: "Math Battle" }).waitFor();
  assert.deepEqual(errors, []);
  console.log("PASS", base, "saved avatar, simulated crown and gifts, preview, private match, stale tab, pause, review, rematch and both entrances");
} finally {
  try { await browser?.close(); } finally { checked(await admin.auth.admin.deleteUser(user.id)); }
}
