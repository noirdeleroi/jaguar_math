import assert from "node:assert/strict";
import test from "node:test";
import { activityWeek, defaultActivity, sharedPoints, studentGrade, validMarks } from "../lib/t2-project.ts";

function fixture() {
  const teams = [["a","b","c"],["d","e"],["f","g"],["h","i"],["j","k"],["l","m"]]
    .map((members, i) => ({ members, start: new Date(Date.UTC(2027, 0, 18 + 7*i)).toISOString().slice(0,10) }));
  return { teams, revision: 0, marks: teams.map(() => ({ scores: [null,null,null,null], audience: {} })) };
}

test("T2 shared grades stay blank until complete, and include zero and individual participation", () => {
  const p = fixture();
  p.marks[0].scores = [5,5,0,null];
  assert.deepEqual(studentGrade(p,"a"), { participation: 3, percent: null });
  p.marks[0].scores[3] = 5;
  assert.equal(sharedPoints(p.marks[0]),15);
  p.marks[2].audience = { b: 1, c: -2 };
  assert.deepEqual(["a","b","c"].map(id => studentGrade(p,id).percent), [72,76,64]);
  assert.equal(studentGrade(p, "unknown"), null);
  assert.equal(validMarks(p.marks, p.teams), true);
});

test("T2 participation caps after each activity, supports recovery and corrections", () => {
  const p = fixture();
  [1,1,1,-2,1].forEach((mark,i) => { p.marks[i+1].audience.a = mark; });
  assert.equal(studentGrade(p,"a").participation,4);
  p.marks[3].audience.a = "reset";
  assert.equal(studentGrade(p,"a").participation,1);
  delete p.marks[4].audience.a;
  p.marks[3].audience.a = -1;
  assert.equal(studentGrade(p,"a").participation,5);
});

test("T2 rejects host, outsider and malformed scores", () => {
  const { teams, marks } = fixture();
  assert.equal(validMarks(marks.slice(1),teams),false);
  for (const audience of [{a:1},{x:1},{d:2},{e:0},{f:"1"},null,[]]) {
    assert.equal(validMarks([{...marks[0],audience},...marks.slice(1)],teams),false);
  }
  for (const scores of [[1,2,3],[1,2,3,4,5],[6,1,1,1],[-1,2,3,4],[0,0,0,0.5],["0",1,2,3]]) {
    assert.equal(validMarks([{...marks[0],scores},...marks.slice(1)],teams),false);
  }
});

test("T2 displays the assigned Monday through Saturday", () => {
  assert.equal(activityWeek("2027-01-18"), "Jan 18–23");
  assert.equal(activityWeek("2027-03-08"), "Mar 8–13");
});

test("T2 keeps two activities in the same week independent", () => {
  const p = fixture();
  const week = p.teams[0].start;
  p.teams[1].start = week;
  assert.equal(defaultActivity(p, week), 0);
  p.marks[0] = { scores: [4,4,4,4], audience: { d: 1, f: 1 } };
  assert.equal(defaultActivity(p, week), 1);
  assert.equal(studentGrade(p, "d").percent, null);
  p.marks[1] = { scores: [5,5,5,5], audience: { a: 1, f: 1 } };
  assert.equal(validMarks(p.marks, p.teams), true);
  assert.equal(studentGrade(p, "f").participation, 5);
  assert.equal(studentGrade(p, "a").percent, 80);
  assert.equal(studentGrade(p, "d").percent, 96);
  assert.equal(defaultActivity(p, p.teams[2].start), 2);
});
