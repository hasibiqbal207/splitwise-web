import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";
import Group from "../dist/src/models/group.model.js";
import {
  generateAccessToken,
  validateToken,
} from "../dist/src/utils/apiAuthentication.js";
import { groupUserValidation } from "../dist/src/utils/validation.js";

// node:test isolates each test file in its own process.
process.env.DISABLE_API_AUTH = "false";
process.env.ACCESS_TOKEN_SECRET = randomUUID();

test("missing authorization stops the request", (t) => {
  const next = t.mock.fn();
  const res = { status: t.mock.fn(() => res), json: t.mock.fn() };
  validateToken({ headers: {}, originalUrl: "/test" }, res, next);
  assert.deepEqual(res.status.mock.calls[0].arguments, [403]);
  assert.equal(next.mock.callCount(), 0);
});

test("a signed request passes the caller's identity to the next handler", (t) => {
  const user = { id: "ada", email: "ada@example.test" };
  const token = generateAccessToken(user);
  const req = { headers: { authorization: `Bearer ${token}` } };
  const next = t.mock.fn();
  validateToken(req, {}, next);
  assert.equal(next.mock.callCount(), 1);
  assert.equal(req.user.id, user.id);
  assert.equal(req.user.email, user.email);
});

test("group access requires membership in the requested group", async (t) => {
  const email = "ada@example.test";
  t.mock.method(Group, "findOne", async ({ _id }) =>
    _id === "trip" ? { groupMembers: [email] } : null
  );
  assert.equal(await groupUserValidation(email, "trip"), true);
  assert.equal(await groupUserValidation("bo@example.test", "trip"), false);
  assert.equal(await groupUserValidation(email, "missing"), false);
});
