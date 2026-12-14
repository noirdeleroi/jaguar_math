import assert from "node:assert/strict";
import test from "node:test";
import { seating } from "../app/student/cafe/room.ts";
import { cafePrizes, collection, gear, gift } from "../app/student/streak/rewards.ts";

test("café seating puts the crown first, then streak, today's solves and Spanish name order", () => {
  const seats = [
    { seat: "1", name: "Zoe", streak: 2, today: 8, me: true, online: true },
    { seat: "2", name: "Sara", streak: 3, today: 4 },
    { seat: "3", name: "Ángel", streak: 3, today: 4 },
    { seat: "4", name: "Luna", streak: 3, today: 5 },
    { seat: "5", name: "José", streak: 0, today: 10, crowned: true },
    { seat: "6", name: "Sara", streak: 3, today: 4 },
  ].map(seat => ({ crowned: false, ...seat }));
  const order = roster => seating(roster).map(student => student.seat);
  assert.deepEqual(order(seats), ["5", "4", "3", "2", "6", "1"]);
  assert.deepEqual(order([...seats].reverse()), order(seats));
  assert.deepEqual(order(seats.map(s => ({ ...s, crowned: false }))), ["4", "3", "2", "6", "1", "5"]);
  assert.equal(seats[0].name, "Zoe");
  assert.deepEqual(order([]), []);
});

test("existing choices survive and students see only collected prizes", () => {
  assert.deepEqual(collection({}), []);
  assert.deepEqual(collection({ 2: 1, 7: 0, 14: 1 }).map(item => item.name), ["Tea", "Hummingbird", "Maracas"]);
  for (const id of [2, 5, 7, 14, 21, 30, 40, 100, 101, 102, 103, 104, 105, 106]) {
    assert.notEqual(gift(id, 0).name, gift(id, 1).name);
    assert.notEqual(gift(id, 0).tile, gift(id, 1).tile);
  }
});

test("wearable layers combine, and losing a prize removes its layer", () => {
  const inventory = { gifts: { 103: 0, 104: 1, 105: 0, 106: 1 }, worn: [103,104,105,106] };
  assert.deepEqual(gear(inventory).map(item => item.slot), ["extra", "outfit", "watch", "hat"]);
  delete inventory.gifts[104];
  assert.deepEqual(gear(inventory).map(item => item.slot), ["extra", "watch", "hat"]);
});

test("every café prize gets a place, including hats temporarily hidden by the crown", () => {
  const inventory = {
    gifts: { 2: 0, 5: 1, 14: 1, 101: 0, 102: 1, 103: 1, 104: 0, 105: 1, 106: 0 },
    equipped: 14, worn: [104, 105, 106],
  };
  const { desk, pet, shelf } = cafePrizes(inventory, true);
  assert.deepEqual(desk.map(item => item.name), ["Coffee", "Blooming cactus", "Maracas"]);
  assert.equal(pet.name, "Luna the cat");
  assert.deepEqual(shelf.map(item => item.id), [5, 103, 106]);
  assert.deepEqual(cafePrizes(inventory, false).shelf.map(item => item.id), [5, 103]);
});
