import assert from "node:assert/strict";
import test from "node:test";
import { samples, checkAnswer, roundResult } from "../app/student/math-battle/samples.ts";
import { assess, newGame, play, view, recommendation } from "../app/student/math-battle/engine.ts";
import { questions } from "../app/student/math-battle/questions.ts";
import { invitation, publicDuel, transition, personalMatch } from "../app/student/math-battle/duel-engine.ts";
import { openClass, editClass, readyToReveal, gradeClass, classStudent, classTeacher } from "../app/student/math-battle/class-engine.ts";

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
  assert.equal(s.deadline-s.starts,150000);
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

test("pause preserves the deadline, hints stay private and expired rounds cannot score", () => {
  const m = match(1, 0, [], true);
  m.game = play(m.game, { move: "hint" }, now);
  assert.ok(view(m).question.hint);
  m.game = play(m.game, { move: "pause" }, now + 10000);
  assert.equal(view(m).question, null);
  assert.equal(play(m.game, { move: "answer", input: "1" }, now), null);
  m.game = play(m.game, { move: "resume" }, now + 60000);
  assert.equal(m.game.deadline, now + 80000);
  m.game = play(m.game, { move: "answer", input: m.game.rounds[0].answer }, now + 80001);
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
  const state = { ...invitation(4, true, now), players: [{name:"Host"}, {name:"Guest"}] };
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
