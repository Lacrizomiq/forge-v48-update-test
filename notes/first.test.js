const test = require("node:test");
const assert = require("node:assert/strict");
const { first } = require("./first.js");

test("first returns the first item", () => {
  assert.equal(first(["a", "b"]), "a");
  assert.equal(first([0, 1]), 0);
});

test("first returns null for an empty list", () => {
  assert.equal(first([]), null);
});

test("first returns the only item of a one-element list", () => {
  assert.equal(first(["a"]), "a");
});
