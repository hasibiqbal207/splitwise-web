import assert from "node:assert/strict";
import test from "node:test";
import Group from "../dist/src/models/group.model.js";
import {
  revertSplit,
  simplifyDebts,
  splitNewExpense,
} from "../dist/src/utils/split.js";

test("an empty or settled account produces no transfer", () => {
  assert.deepEqual(simplifyDebts({}), []);
  assert.deepEqual(simplifyDebts({ Ada: 0 }), []);
});

test("settling two debtors rounds the transfers to cents", () => {
  const balances = { Ada: 1, Bo: -0.7, Cy: -(1 - 0.7) };
  assert.deepEqual(simplifyDebts(balances), [
    ["Bo", "Ada", 0.7],
    ["Cy", "Ada", 0.3],
  ]);
});

test("splitting and reverting a non-divisible expense restores the group", async (t) => {
  const initial = { groupTotal: 12, split: { Ada: 2, Bo: -2, Cy: 0 } };
  let stored = structuredClone(initial);
  t.mock.method(Group, "findOne", async () => structuredClone(stored));
  t.mock.method(Group, "updateOne", async (filter, group) => {
    assert.deepEqual(filter, { _id: "trip" });
    stored = structuredClone(group);
  });

  const members = ["Ada", "Bo", "Cy"];
  const added = await splitNewExpense("trip", 10, "Ada", members);
  assert.equal(added.success, true);
  assert.equal(stored.groupTotal, 22);
  const cents = members.map((name) => Math.round(stored.split[name] * 100));
  assert.deepEqual(cents, [866, -533, -333]);

  const reverted = await revertSplit("trip", 10, "Ada", members);
  assert.equal(reverted.success, true);
  assert.deepEqual(stored, initial);
});
