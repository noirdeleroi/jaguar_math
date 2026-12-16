import assert from "node:assert/strict";
import test from "node:test";
import { samples, checkAnswer, roundResult } from "../app/student/math-battle/samples.ts";
import { assess, newGame, play, view, recommendation, lobby } from "../app/student/math-battle/engine.ts";
import { banks } from "../app/student/math-battle/banks/index.ts";
import { examples } from "../app/student/math-battle/examples.ts";
import { topics, domains, isTopic } from "../app/student/math-battle/topics.ts";
import { questions } from "../app/student/math-battle/questions.ts";
import { invitation, publicDuel, transition, personalMatch } from "../app/student/math-battle/duel-engine.ts";
import { openClass, editClass, readyToReveal, gradeClass, classStudent, classTeacher } from "../app/student/math-battle/class-engine.ts";
import { challenge, classMisses, grade, lesson, personalMisses, queue } from "../app/student/math-battle/comeback/practice.ts";
import { textbookChapters } from "../data/sat-textbook.ts";

function classroom(count = 3) {
  let room = openClass({action:"open",level:2,count,timed:true});
  for (const [position,id] of ["a","b","c","d","e"].entries()) {
    room.players[id] = {player:{name:"Alias "+id},teacherName:"Private "+id,position,level:2,answers:{}};
  }
  const edit = (action,extra={}) => {
    room = editClass(room,{token:room.token,index:room.index,action,...extra},10000+room.index*50000);
    return room;
  };
  return {room,edit};
}

test("teacher pairs stay within levels, including moving the odd player and assigning CPU rivals",()=>{
  const {edit} = classroom();
  edit("level",{student:"d",level:5});
  assert.throws(()=>edit("pair",{student:"a",partner:"d"}));
  edit("level",{student:"c",level:5});
  edit("pair",{student:"e",partner:"b"});
  const s = edit("start");
  assert.equal(s.players.e.peer,"b");
  assert.equal(s.players.b.peer,"e");
  assert.equal(s.players.c.peer,"d");
  assert.deepEqual(s.players.a.cpu.sort(),[false,true,true]);
  assert.equal(s.deadline-s.starts,40000);
  assert.equal(classStudent(s,"a",s.starts).peer.name,"Luna · CPU");
  assert.throws(()=>edit("shuffle"));
});

test("class locks, reveals, answer keys and teacher names stay scoped to their audience",()=>{
  const {edit,room} = classroom();
  assert.deepEqual(classTeacher(room,0,true).roster,[]);
  const s = edit("start");
  const q = s.decks[2][0];
  const cmd = {action:"answer",index:0,token:s.token,input:q.answer};
  assert.equal(gradeClass(s,"a",cmd,s.starts-1),null);
  assert.equal(gradeClass(s,"a",cmd,s.deadline),null);
  assert.equal(gradeClass(s,"a",{...cmd,index:1},s.starts),null);
  assert.equal(gradeClass(s,"outsider",cmd,s.starts),null);
  s.players.a.answers[0] = gradeClass(s,"a",cmd,s.starts);
  assert.equal(gradeClass(s,"a",cmd,s.starts),null);
  assert.equal(classStudent(s,"a",s.starts).question,null);
  const waiting = classStudent(s,"b",s.starts);
  assert.equal(waiting.question.prompt,q.prompt);
  assert.ok(!JSON.stringify(waiting).includes("Private"));
  assert.ok(!JSON.stringify(waiting).includes(q.explanation));
  assert.ok(!JSON.stringify(waiting).includes(s.decks[2][1].prompt));
  assert.deepEqual(waiting.review,[]);
  assert.equal(readyToReveal(s,s.deadline-1),false);
  assert.equal(readyToReveal(s,s.deadline),true);
  const revealed = editClass(s,{action:"reveal",token:s.token,index:0},s.deadline);
  assert.equal(classStudent(revealed,"b",s.deadline).myHP,80);
  assert.equal(classStudent(revealed,"b",s.deadline).review[0].input,"");
  assert.deepEqual(classTeacher(revealed,s.deadline,true).results,[{correct:1,answered:1}]);
  assert.deepEqual(classTeacher(revealed,s.deadline,true).review,[]);
});

test("five class rounds allow no skip, suppress tiny groups and give a private review",()=>{
  const {edit,room} = classroom(5);
  for (const id of ["c","d","e"]) delete room.players[id];
  let s = edit("start");
  for (let i=0;i<5;i++) {
    for (const id of ["a","b"]) s.players[id].answers[i]={correct:true,input:s.decks[2][i].answer};
    assert.ok(readyToReveal(s,s.starts));
    s = editClass(s,{action:"reveal",token:s.token,index:i},s.starts+1);
    if (i<4) s = editClass(s,{action:"next",token:s.token,index:i},s.starts+2);
  }
  assert.equal(s.stage,"finished");
  assert.equal(classStudent(s,"a",s.starts).myScore,5);
  assert.equal(classTeacher(s,s.starts).review[0].correct,null);
  assert.equal(classTeacher(s,s.starts,true).results[0].correct,null);
  assert.throws(()=>editClass(s,{action:"next",token:s.token,index:4},s.starts));
});

test("the five sample levels have one valid answer each", () => {
  assert.deepEqual(samples.map(q => q.answer), [
    "The number multiplying x", String(7 + 5), String(2 * (25 - 4) / 3),
    String((24 - 8) / (7 - 5)), String(15 / 3),
  ]);
  for (const q of samples) {
    assert.equal(checkAnswer(q, ""), null);
    assert.equal(checkAnswer(q, q.answer), true);
    if (q.choices) {
      assert.equal(new Set(q.choices).size, 4);
      assert.deepEqual(q.choices.filter(v => checkAnswer(q, v)), [q.answer]);
    }
  }
});

test("numeric preview separates malformed input from wrong answers", () => {
  for (const v of ["", " ", "0x8", "8e0", "8a", "8.1.2"]) assert.equal(checkAnswer(samples[3], v), null);
  for (const v of ["8", " 008 ", "8.00", "8,0", "+8"]) assert.equal(checkAnswer(samples[3], v), true);
  for (const v of ["0", "−8", "8.000000000000000001"]) assert.equal(checkAnswer(samples[3], v), false);
});

test("only an unmatched correct answer changes HP", () => {
  for (const a of [true, false]) {
    for (const b of [true, false]) {
      const result = roundResult(a, b);
      assert.equal(result.you, a || !b ? 100 : 80);
      assert.equal(result.cpu, b || !a ? 100 : 80);
    }
  }
});

test("500 distinct prompts have unique choices, numeric keys and worked solutions", () => {
  const seen = new Set();
  for (let n = 3; n <= 12; n++) {
    for (let level = 1; level <= 5; level++) {
      const bank = questions(level, n);
      assert.equal(bank.length, 10);
      for (const item of bank) {
        seen.add(item.prompt);
        assert.ok(item.hint && item.explanation);
        assert.equal(assess(item, item.answer), true);
        if (item.choices) {
          assert.equal(new Set(item.choices).size, 4, item.id);
          assert.equal(item.choices.filter(v => assess(item, v)).length, 1);
        } else {
          assert.match(item.answer, /^-?\d+$/);
          assert.equal(assess(item, String(2 * Number(item.answer)) + "/2"), true);
          assert.equal(assess(item, item.answer + ".000"), true);
          assert.equal(assess(item, item.answer + ".00000000000001"), false);
          for (const invalid of ["", "1/0", "NaN", "4e2", "-"]) assert.equal(assess(item, invalid), null);
        }
      }
    }
    const keys = level => questions(level, n).map(q => q.answer);
    assert.deepEqual(keys(2), [n,n+2,n,2*n,-n,n+5,n+2,2*n,n-2,4*n].map(String));
    assert.deepEqual(keys(4), [2*n,n,n-2,n,n,n,10*n,-4*n,n,n].map(String));
    assert.deepEqual(keys(5), [n,2*n+5,11*n,n+3,n+1,n,3*n-1,12*n,12*n+9,n+1].map(String));
  }
  assert.equal(seen.size, 500);
});

const now = Date.parse("2026-12-15T12:00:00Z");

test("comebacks cover all 350 families using six reserved variants and published lessons",()=>{
  const chapters = new Set(textbookChapters.map(c=>c.slug));
  for (const [skill,bank] of Object.entries(banks)) for(let level=1;level<=5;level++) {
    const seen = new Set(Array.from({length:11},(_,i)=>bank(level,i+3)).flat().map(q=>q.prompt));
    const versions = Array.from({length:6},(_,i)=>bank(level,i+14));
    for (let family=0;family<10;family++) {
      const item = {skill,level,family,match:"00000000-0000-4000-8000-000000000000",round:0};
      assert.ok(chapters.has(lesson(item)),lesson(item));
      for(let i=0;i<6;i++){
        const q = challenge(item,i);
        const source = versions[i][family];
        assert.equal(q.prompt,source.prompt);
        assert.ok(!seen.has(q.prompt),source.id);
        seen.add(q.prompt);
        assert.deepEqual(Object.keys(q).sort(),["attempts","choices","prompt"]);
        assert.equal(grade(item,i,source.answer).correct,true);
        assert.equal(grade(item,i,""),null);
        if(q.choices) {
          assert.equal(new Set(q.choices).size,4);
          assert.equal(q.choices.filter(v=>grade(item,i,v).correct).length,1);
        } else {
          assert.equal(grade(item,i,"999999").correct,false);
          assert.equal(grade(item,i,source.answer+"/1").correct,true);
        }
        if(level>1 && skill!=="linear") assert.equal(Number(source.answer),keys(i+14)[skill][level-2][family]);
      }
    }
  }
});

test("comeback queue uses only completed misses and a mixed question's real family",()=>{
  const game = newGame({topic:"mixed",level:4,timed:false,rival:1},[],now);
  const m = {game,id:crypto.randomUUID(),level:4,finished_at:null};
  game.rounds.forEach((q,i)=>q.response={correct:i===3,reason:["timeout","reveal","solve","solve","solve"][i],input:""});
  assert.deepEqual(personalMisses([m]),[]);
  m.finished_at = new Date(now).toISOString();
  const before = structuredClone(m);
  const misses = personalMisses([m]);
  assert.deepEqual(misses.map(r=>r.round),[0,1,2,4]);
  for (const row of misses) {
    const source = game.rounds[row.round];
    assert.ok(source.id.startsWith(row.skill+"-4-"+row.family+"-"));
  }
  const progress = [{match_id:m.id,round_index:0,attempts:2,solved_at:m.finished_at}];
  assert.equal(queue(misses,progress).pending,3);
  assert.equal(queue(misses,progress).current.item.round,1);
  assert.equal(queue(misses,progress,misses[0]).current.solved,true);
  assert.equal(queue(misses,progress,{match:m.id,round:3}).current,undefined);
  assert.deepEqual(m,before);
});

test("class comebacks only expose the student's missed rounds once the class finishes",()=>{
  const {edit} = classroom();
  const s = edit("start");
  assert.deepEqual(classMisses(s,"a","group"),[]);
  s.stage="finished";
  s.players.a.answers[0]={correct:true,input:"own"};
  s.players.b.answers[1]={correct:false,input:"private"};
  const misses = classMisses(s,"a","group");
  assert.deepEqual(misses.map(q=>q.round),[1,2]);
  assert.ok(!JSON.stringify(misses).includes("private"));
  assert.deepEqual(classMisses(s,"other","group"),[]);
});

// Reference solutions by family, independently of the question generator.
const keys = n => ({
  functions:[
    [n+2,n,n,3*n,2*n,n+2,n,n+1,n,n],
    [n,4*n-7,n,n+20,n,n,n,n+6,2*n+5,7*n],
    [7*n+1,3*n-4,3*n+1,n,5*n+1,2*n+4,n+7,8*n,n+6,2*n+2],
    [14*n/2,n+2,n,3*n+2,3*n,2*(-3*n-5)+4,7*n+7,(n+5)*10,4-3*n,n-3],
  ],
  expressions:[
    [n+2,3*n,n*n,2*n+3,n,2*n,n+7,n+1,n,3*(n+1)],
    [2*n+4,7+2*n,n+1,n+1,n*n,n+2,n*(n+2),-n*n,2*n-3,4*n],
    [10-3*n,4*n,n,2*(n+3),3*n-5,n+4,n,n+6,n+2,3*n],
    [-3*n-18,3*n,-3*n,n*n-2,4*n+1,n-2,(n-4)**2,-8+2*n+5,n**3,n+1],
  ],
  percentages:[
    [n,n,n,n,n+10,5*n,10*n,n+6,100-n,10*n],
    [4*n,13*n,2*n,4*n+4,3*n,10*n,4*n,27*n,5*(20-n),2*n],
    [10*n,20*n,5*n,99*n,25*n,10*n,121*n,2*n,12*n,5*n],
    [4*(20+n)-100,9*n,n,10*n,5*n,8*n,10*n,40*n,125*n,10*n],
  ],
  quadratics:[
    [n,n+4,n,-n,n+1,n*n+1,-n-1,n,n+3,2*n**2],
    [n,-n,10-2*n,n+2,n,-n,n,4*n,-4*n,n],
    [n,n,7-n*n,n+2,n*n,n,n,n*n+1,16+4*n,n+1],
    [3-2*n-n*n,n*n+4,3*(2-n),2*n,2*n*(n-2)-5,2*n,n*n-1,-n*n,2*(n+2)+6,2*n*n+3],
  ],
  data:[
    [n+1,n,n,n,n+4,n+2,n,4*n,20-n,n+2],
    [n+2,n+1,5*n,5*n,10*n,n+1,2*n+15,n-1,n+8,n-2],
    [n+10,n+4,5*n,4*n+4,n+12,5*n+3,3*n,n+15,20-n,5],
    [62*(n+2)-60*n-70,n*n,26*(n+3)-12*(2*n+5),n*(n-1),5*n,n,2+3*n,4*n*n,3*n,4*(n+3)-1],
  ],
  geometry:[
    [4*n,3*n,2*n,n+1,2*n,n*n,180-n,6*n,100*n,n+5],
    [5*n,100-n,n*n,n,n+3,n**3,n,4*n,3*n,70-n],
    [4*n,9*n,n*n,(3*n)**2,n-2,3*n,9*n,n,6*(n+2),5*n],
    [n*n+16+9,27*n,2*n*n,4*n,n,3*n*n,12*n,(n+4)*(n+8)-n*(n+4),5*n*n,4*(3*n)**2],
  ],
});

test("3,500 distinct playable prompts cover seven topics without reusing preview questions",()=>{
  const seen = new Set(), ids = new Set();
  for (const [topic,bank] of Object.entries(banks)) {
    for (let level=1;level<=5;level++) for(let n=3;n<=12;n++) {
      const set = bank(level,n);
      assert.equal(set.length,10);
      assert.equal(new Set(set.map(q=>q.family)).size,10);
      if(level>1 && topic!=="linear") assert.deepEqual(set.map(q=>Number(q.answer)),keys(n)[topic][level-2],topic+" "+level+" "+n);
      for (const q of set) {
        assert.ok(!seen.has(q.prompt) && !ids.has(q.id),q.id);
        seen.add(q.prompt);
        ids.add(q.id);
        assert.ok(q.explanation && q.hint && !/NaN|undefined|Infinity|#/.test(JSON.stringify(q)));
        assert.equal(assess(q,q.answer),true);
        if(q.choices) {
          assert.equal(new Set(q.choices).size,4,q.id);
          assert.equal(q.choices.filter(c=>assess(q,c)).length,1);
        } else {
          assert.match(q.answer,/^-?\d+$/);
          assert.equal(assess(q,2*Number(q.answer)+"/2"),true);
          assert.equal(assess(q,q.answer+".00000001"),false);
        }
      }
    }
  }
  assert.equal(seen.size,3500);
  for (const topic of topics) for(const sample of examples(topic)) {
    assert.ok(!seen.has(sample.prompt),sample.prompt);
    assert.equal(checkAnswer(sample,sample.answer),true);
  }
});

test("mixed battles cover four domains with five different skills and fresh rematch families",()=>{
  for (const level of [1,2,3,4,5]) for (const topic of topics) {
    const settings = {level,topic,timed:false,rival:1};
    const first = newGame(settings,[],now);
    const second = newGame(settings,[{level,game:first}],now);
    assert.equal(new Set([...first.rounds,...second.rounds].map(q=>q.family)).size,10);
    if(topic==="mixed"){
      const skills = first.rounds.map(q=>q.id.split("-")[0]);
      assert.equal(new Set(skills).size,5);
      const areas = skills.map(key=>domains.findIndex(group=>group.includes(key)));
      assert.equal(new Set(areas.slice(0,3)).size,3);
      assert.equal(new Set(areas).size,4);
    }
  }
});

test("topic advice is independent, including matches saved before topic selection",()=>{
  const original = perfect(match(3,1));
  delete original.game.topic;
  const extra = { ...original, id:"extra", game:newGame({level:3,topic:"geometry",rival:0,timed:false},[],now) };
  perfect(extra);
  const home = lobby([extra,original],now);
  assert.equal(home.topic,"geometry");
  assert.equal(home.advice.count,5);
  assert.equal(home.byTopic.linear.count,5);
  assert.equal(home.byTopic.data.count,0);
  assert.equal(home.history[1].topic,"linear");
  for(const bad of ["constructor","__proto__","",false,null,123]) {
    assert.equal(isTopic(bad),false);
    assert.throws(()=>openClass({level:3,topic:bad,count:3,timed:true}));
  }
});
function match(level, rival, recent = [], timed = false) {
  return { id: String(recent.length), level, rival, finished_at: null, revision: 0,
    game: newGame({ level, rival, timed }, recent, now) };
}
function perfect(m) {
  for (let i = 0; i < 5; i++) {
    if (i) m.game = play(m.game, { move: "next" }, now);
    m.game = play(m.game, { move: "answer", input: m.game.rounds[i].answer }, now);
    assert.equal(play(m.game, { move: "answer", input: "1" }, now), null);
  }
  m.finished_at = new Date(now).toISOString();
  return m;
}
test("each rival's score is set in advance and two matches use ten distinct families", () => {
  for (let level = 1; level <= 5; level++) {
    for (let rival = 0; rival < 3; rival++) {
      const first = match(level, rival);
      const before = view(first);
      assert.deepEqual(Object.keys(before.question).sort(), ["choices", "hint", "prompt"]);
      assert.equal(before.question.hint, null);
      assert.deepEqual(before.review, []);
      const score = view(perfect(first));
      assert.equal(score.cpu, rival + 2);
      assert.equal(score.you, 5);
      assert.equal(score.yourHP, 100);
      assert.equal(score.cpuHP, 40 + 20 * rival);
      const next = perfect(match(level, rival, [first]));
      assert.equal(new Set([...first.game.rounds, ...next.game.rounds].map(r => r.family)).size, 10);
      assert.equal(recommendation([next, first], level, now).suggested, Math.min(5, level + 1));
    }
  }
});

test("all five rounds enforce a fresh clock, even if the client asks for untimed play",()=>{
  for (const [i,limit] of [15,20,30,35,40].entries()) {
    let game = newGame({level:i+1,rival:0,timed:false},[],now);
    let starts = now;
    for (let index=0;index<5;index++) {
      assert.equal(game.deadline,starts+limit*1000);
      assert.equal(play(game,{move:"timeout"},game.deadline-1),null);
      starts = game.deadline;
      game = play(game,{move:"timeout"},starts);
      assert.equal(game.rounds[index].response.reason,"timeout");
      assert.equal(game.deadline,null);
      assert.equal(play(game,{move:"timeout"},starts),null);
      if (index < 4) game = play(game,{move:"next"},starts);
    }
    assert.equal(play(game,{move:"next"},starts),null);
  }
});

test("finishing early scores only played rounds and never reveals the next question",()=>{
  const m = match(2,0);
  assert.equal(play(m.game,{move:"finish"},now),null);
  const scored = play(m.game,{move:"answer",input:m.game.rounds[0].answer},now);
  const next = play(scored,{move:"next"},now);
  for (const g of [scored,next,play(next,{move:"pause"},now)]) {
    const game = play(g,{move:"finish"},now);
    const result = view({...m,game,finished_at:new Date(now).toISOString()});
    assert.equal(result.index,0);
    assert.equal(result.review.length,1);
    assert.equal(result.question,null);
    assert.equal(result.you,1);
    assert.equal(result.deadline,null);
    assert.equal(result.paused,false);
  }
});

test("teacher can finish a timed class early without adding unseen questions to practice",()=>{
  const {edit}=classroom();
  const started=edit("start");
  const done=editClass(started,{action:"finish",index:0,token:started.token},started.starts);
  assert.equal(done.stage,"finished");
  assert.equal(done.count,1);
  assert.equal(classTeacher(done,now).results.length,1);
  assert.equal(classMisses(done,"a","group").length,1);
  assert.equal(openClass({level:2,count:3,timed:false}).timed,true);
});

test("pause preserves the deadline, hints stay private and expired rounds cannot score", () => {
  const m = match(1, 0, [], true);
  m.game = play(m.game, { move: "hint" }, now);
  assert.ok(view(m).question.hint);
  m.game = play(m.game, { move: "pause" }, now + 10000);
  assert.equal(view(m).question, null);
  assert.equal(play(m.game, { move: "answer", input: "1" }, now), null);
  m.game = play(m.game, { move: "resume" }, now + 60000);
  assert.equal(m.game.deadline, now + 65000);
  m.game = play(m.game, { move: "answer", input: m.game.rounds[0].answer }, now + 65001);
  assert.equal(view(m).review[0].reason, "timeout");
  assert.equal(view(m).you, 0);
});

test("advice ignores rival strength, duplicate items, help, timeouts and old attempts", () => {
  const first = perfect(match(3, 0));
  const next = perfect(match(3, 2, [first]));
  const advice = () => recommendation([next, first], 3, now);
  assert.equal(recommendation([first, first], 3, now).count, 5);
  assert.equal(advice().suggested, 4);
  next.game.rounds.forEach(r => r.response.correct = false);
  assert.equal(advice().suggested, 3);
  first.game.rounds[0].response.correct = false;
  assert.equal(advice().suggested, 2);
  first.game.rounds[1].hinted = true;
  first.game.rounds[2].response.reason = "timeout";
  first.game.rounds[3].response.reason = "reveal";
  assert.equal(advice().count, 7);
  assert.equal(advice().ready, false);
  assert.equal(recommendation([first, next], 3, now + 31 * 86400000).count, 0);
});

function duel() {
  const state = { ...invitation(4, now), players: [{name:"Host"}, {name:"Guest"}] };
  const room = { side: 0, now, otherSeen: now, previousSeen: now, state };
  function act(side, action, extra = {}) {
    room.side = side;
    const next = transition(room, { action, token: room.state.token, index: room.state.index, ...extra });
    if (next) room.state = next;
    return publicDuel(room);
  }
  function start() {
    act(1, "accept");
    act(1, "ready");
    act(0, "ready");
    room.now += 3501;
  }
  return { act, room, start };
}

test("only the recipient can accept a fresh proposal and both must ready up", () => {
  const { act, room } = duel();
  const original = room.state.token;
  assert.equal(act(0,"accept").stage, "invite");
  assert.equal(act(1,"counter",{level:3}).level, 3);
  assert.equal(act(0,"accept",{token:original}).stage, "invite");
  assert.equal(act(0,"accept").stage, "ready");
  assert.equal(act(0,"ready").stage, "ready");
  assert.equal(act(0,"ready").stage, "ready");
  assert.equal(act(1,"ready").question, null);
  room.now += 3501;
  assert.equal(act(1,"sync").question.prompt,act(0,"sync").question.prompt);
  const expired = duel();
  expired.room.now += 60001;
  assert.equal(expired.act(1,"accept").stage,"closed");
});

test("live answers are private, immutable and scoped to a match and round", () => {
  const { act, room, start } = duel();
  start();
  const item = room.state.rounds[0];
  if (item.choices) {
    assert.notDeepEqual(item.choices, item.guestChoices);
    assert.deepEqual(new Set(item.choices), new Set(item.guestChoices));
  }
  assert.equal(act(0,"react",{reaction:"Good game!"}).myReaction,undefined);
  const first = act(0,"answer",{input:item.answer});
  assert.equal(first.locked,true);
  assert.equal(first.question,null);
  assert.deepEqual(first.review,[]);
  const guest = act(1,"sync");
  assert.ok(guest.opponentLocked);
  assert.deepEqual(Object.keys(guest.question).sort(),["choices","prompt"]);
  assert.ok(!JSON.stringify(guest).includes(item.explanation));
  assert.ok(!JSON.stringify(guest).includes(room.state.rounds[1].prompt));
  act(0,"answer",{input:"999"});
  const wrong = item.choices?.find(v => v !== item.answer) ?? "999";
  const revealed = act(1,"answer",{input:wrong});
  assert.equal(revealed.myHP, 80);
  assert.equal(revealed.review[0].input, wrong);
  assert.equal(act(0,"sync").review[0].input,item.answer);
  assert.equal(act(0,"next").stage,"review");
  assert.equal(act(1,"next").index,1);
  room.now += 3501;
  assert.equal(act(0,"answer",{index:0,input:item.answer}).locked,false);
});

test("live timeout and one reconnect pause retain a locked answer", () => {
  const { act, room, start } = duel();
  start();
  act(0,"answer",{input:room.state.rounds[0].answer});
  const deadline = room.state.deadline;
  room.now += 14000;
  room.previousSeen = room.now;
  assert.ok(act(0,"sync").pausedUntil);
  room.otherSeen = room.now;
  assert.ok(act(0,"sync").locked);
  assert.ok(room.state.deadline > deadline);
  room.now = room.otherSeen = room.previousSeen = room.state.deadline;
  const result = act(1,"answer",{input:room.state.rounds[0].answer});
  assert.equal(result.review[0].reason,"timeout");
  assert.equal(result.theirScore,1);
  assert.equal(result.myScore,0);
  room.now += 41000;
  assert.equal(act(0,"sync").stage,"closed");
});

test("five shared questions give matching results and rematches require both players", () => {
  const { act, room, start } = duel();
  start();
  for (let i=0;i<5;i++) {
    const input = room.state.rounds[i].answer;
    room.previousSeen = room.otherSeen = room.now;
    act(0,"answer",{input});
    act(1,"answer",{input});
    if (i < 4) { act(0,"next"); act(1,"next"); room.now += 3501; }
  }
  const before = room.state;
  assert.equal(act(1,"sync").myScore,5);
  assert.equal(act(0,"sync").theirScore,5);
  assert.equal(personalMatch(before,1,"done").opponent,"Host");
  assert.equal(act(1,"react",{reaction:"other text"}).myReaction,undefined);
  assert.equal(act(1,"react",{reaction:"Good game!"}).myReaction,"Good game!");
  assert.equal(act(1,"react",{reaction:"Nice solve!"}).myReaction,"Good game!");
  assert.equal(act(0,"sync").peerReaction,"Good game!");
  assert.equal(act(0,"rematch").stage,"finished");
  assert.equal(act(1,"rematch").stage,"ready");
  assert.notEqual(room.state.token,before.token);
  assert.equal(act(0,"sync").peerReaction,undefined);
  assert.equal(new Set([...before.rounds,...room.state.rounds].map(q => q.family)).size,10);
});
