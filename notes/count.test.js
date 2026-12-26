const test = require("node:test");
const assert = require("node:assert/strict");
const { count, unique } = require("./count.js");

test("count returns the number of items", () => {
  assert.equal(count([]), 0);
  assert.equal(count(["a", "b", "c"]), 3);
});

test("unique returns items without duplicates, keeping order", () => {
  assert.deepEqual(unique([1, 2, 1, 3, 2]), [1, 2, 3]);
  assert.deepEqual(unique([]), []);
});
