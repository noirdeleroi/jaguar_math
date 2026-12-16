import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

if (process.env.RUN_CLASS_E2E !== "1") throw new Error("Set RUN_CLASS_E2E=1.");
const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
const base = process.env.CLASS_PRODUCTION === "1" ? "https://jaguar-math.vercel.app" : "http://127.0.0.1:3817";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const admin = createClient(url, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const users = [];
let classroom, browser;
const checked = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
async function account(name, animal, width) {
  const cookies = new Map();
  const client = createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { cookies: {
    getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
    setAll: entries => entries.forEach(({ name, value }) => cookies.set(name, value)),
  } });
  const email = `class-${randomUUID()}@example.test`, password = randomUUID();
  const { user } = checked(await admin.auth.admin.createUser({ email, password, email_confirm: true }));
  users.push(user.id);
  checked(await admin.from("profiles").update({ role: animal ? "student" : "teacher", full_name: name, must_change_password: false }).eq("id", user.id));
  checked(await client.auth.signInWithPassword({ email, password }));
  if (animal) checked(await client.rpc("student_streak"));
  if (animal) checked(await client.rpc("save_student_style", {
    p_avatar: { animal, outfit: "colombia", hat: "cap", extra: "none" }, p_worn: [],
  }));
  const context = await browser.newContext({ viewport: { width, height: 870 } });
  await context.addCookies(Array.from(cookies, ([name, value]) => ({ name, value, url: base })));
  const page = await context.newPage();
  page.setDefaultTimeout(25000);
  page.on("pageerror", e => errors.push(e.message));
  const api = async data => (await context.request.post(base + "/api/class-battle", { data:{classId:classroom,...data} })).json();
  const button = name => page.getByRole("button", {name, exact:true});
  return { client, page, api, button, id:user.id };
}
const errors = [];
async function shot(p, name) {
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  if (process.env.CLASS_SHOTS) await p.screenshot({ path: process.env.CLASS_SHOTS + "/" + name + ".png", fullPage:true });
}

try {
  browser = await chromium.launch({channel:"chrome",headless:true,args:["--disable-gpu","--js-flags=--max-old-space-size=160"]});
  const host = await account("Teacher",null,1220);
  const a = await account("Sol","rabbit",1080), b = await account("Leo","jaguar",360), c = await account("Iris","dog",390);
  const students = [a,b,c];
  classroom = checked(await admin.from("classes").insert({
    name:"Algebra club", teacher_id:host.id, grade_level:11, academic_year:randomUUID(),
  }).select("id").single()).id;
  assert.ok((await a.api({action:"sync"})).error);
  assert.ok((await b.client.from("class_battles").select("*")).error);
  checked(await admin.from("class_members").insert(students.map(p=>({class_id:classroom,student_id:p.id}))));
  assert.ok((await a.api({action:"open",count:3,level:3,timed:false})).error);
  await host.page.goto(base+"/teacher");
  await host.page.getByRole("link",{name:"Host Math Battle"}).click();
  const page = host.page;
  await host.button("Open lobby").waitFor().catch(async e=>{
    console.log(page.url(),(await page.locator("main").innerText()).slice(0,350));
    throw e;
  });
  await page.getByRole("combobox",{name:/Topic/}).selectOption("percentages");
  await page.getByRole("combobox",{name:/Length/}).selectOption("3");
  await page.getByText("30s per question",{exact:true}).waitFor();
  await host.button("Open lobby").click();
  await host.button("Start battle").waitFor();
  await Promise.all(students.map(async p=>{
    await p.page.goto(base+"/student/math-battle/class");
    await p.button("Join class battle").click();
    await p.button("Leave lobby").waitFor();
  }));
  await page.getByText("Pairs · 3 joined").waitFor();
  await host.button("Shuffle pairs").click();
  const level = page.getByLabel("Level for Iris");
  await level.selectOption("2");
  await c.page.getByText(/Your level · 2/).waitFor();
  await level.selectOption("3");
  await c.page.getByText(/Your level · 3/).waitFor().catch(async error=>{
    console.log("Host and student sync",await level.inputValue(),await page.locator("main [role=alert]").allTextContents(),
      await c.page.locator("main [role=alert]").allTextContents());
    throw error;
  });
  await page.getByLabel("Partner for Sol").selectOption(b.id);
  await page.waitForFunction(id=>document.querySelector('[aria-label="Partner for Leo"]').value===id,a.id);
  await shot(page,"host");
  const projection = await host.api({action:"sync",projector:true});
  assert.deepEqual(projection.room.roster,[]);
  assert.ok(!JSON.stringify(projection).includes("Iris"));
  await host.button("Start battle").click();
  const state = async ()=>checked(await admin.from("class_battles").select("state").eq("class_id",classroom).single()).state;
  await host.button("End round & reveal").waitFor();
  const first = await state();
  assert.equal(first.players[a.id].peer,b.id);
  assert.ok(first.players[c.id].cpu);
  assert.equal(first.count,3);
  assert.equal(first.topic,"percentages");
  assert.ok(first.decks[3].every(q=>q.id.startsWith("percentages-3-")));
  for (const [index,q] of first.decks[3].entries()) {
    await Promise.all(students.map(async p=>{
      await p.button("Lock in answer").waitFor();
      assert.equal(await p.page.locator("#duel-prompt").innerText(),q.prompt);
      const wrong = index===0 && p!==a;
      const choices = first.players[p.id].choices[index];
      const answer = wrong ? choices?.find(v=>v!==q.answer) ?? "991" : q.answer;
      if (choices) await p.page.locator('main [aria-labelledby="duel-prompt"] button').nth(choices.indexOf(answer)).click();
      else await p.page.getByRole("textbox").fill(answer);
    }));
    if (!index) {
      await shot(b.page,"class-mobile");
      await a.button("Lock in answer").click();
      await a.page.getByText(/Answer locked/).waitFor();
      const pending = await b.api({action:"sync"});
      assert.equal(pending.room.review.length,0);
      assert.ok(!JSON.stringify(pending).includes(q.explanation));
      assert.ok(!JSON.stringify(pending).includes(first.decks[3][1].prompt));
      assert.ok(!JSON.stringify(pending).includes(a.id));
      await a.page.reload();
      await a.page.getByText(/Answer locked/).waitFor();
    }
    await Promise.all((index ? students : [b,c]).map(p=>p.button("Lock in answer").click()));
    if (index<2) {
      await Promise.all(students.map(p=>p.page.getByText(/Waiting for your teacher to start/).waitFor()));
      await host.button("Next round →").click();
    }
  }
  await page.getByText("Class review",{exact:true}).waitFor();
  await page.getByText("Revisit round 1 · Level 3").waitFor();
  await a.page.getByText(/Victory! · 3\/3/).waitFor();
  await b.page.getByText(/Sol wins · 2\/3/).waitFor();
  await c.page.getByText("Draw · 2/3 correct").waitFor();
  await b.page.getByText("Review your answers").click();
  await b.page.getByRole("link",{name:"Practice round 1 →"}).click();
  await b.page.locator("#retry-prompt").waitFor();
  await b.page.getByText(/Percentages · Level 3 · Round 1/).waitFor();
  const classPractice = b.page.url();
  await Promise.all(students.map(p=>p.page.close()));
  const projector = await page.context().newPage();
  await projector.goto(base+"/teacher/math-battle?project="+classroom);
  await projector.getByText("Battle complete").waitFor();
  await projector.getByText("Algebra club · Percentages").waitFor();
  await projector.getByText("33%").waitFor();
  await shot(projector,"projector");
  await shot(page,"class-review");
  assert.ok(!(await projector.locator("main").innerText()).includes("Sol"));
  const summary = await host.api({action:"sync",projector:true});
  assert.equal(summary.room.review.length,0);
  assert.deepEqual(summary.room.results.map(q=>q.correct),[1,3,3]);
  await host.button("Open lobby").click();
  const reopened = await host.api({action:"sync"});
  await a.api({action:"join",token:reopened.room.token});
  await page.getByText("Pairs · 1 joined").waitFor();
  await host.button("Start battle").click();
  await page.getByText(/Round 1 \/ 5/).waitFor();
  page.once("dialog", dialog=>dialog.accept());
  await host.button("Finish battle").click();
  await page.getByText("Class review",{exact:true}).waitFor();
  const short = await host.api({action:"sync"});
  assert.equal(short.room.count,1);
  assert.equal(short.room.results.length,1);
  await host.button("Open lobby").click();
  await host.button("End session").click();
  await host.button("Confirm end for everyone").click();
  await host.button("Open lobby").waitFor();
  await b.page.context().request.get(classPractice).then(async result=>{
    assert.match(await result.text(),/Round unavailable/);
  });
  assert.deepEqual(errors,[]);
  console.log("PASS",base,"teacher, three simultaneous students, enrollment, pairing, private levels, CPU, reload, 3 rounds, projector, review, restart and close");
} finally {
  await browser?.close();
  if (classroom) checked(await admin.from("classes").delete().eq("id",classroom));
  for (const id of users) checked(await admin.auth.admin.deleteUser(id));
}
