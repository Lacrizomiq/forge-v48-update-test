import test from 'node:test';
import assert from 'node:assert/strict';

import { add, remove } from './list.js';

test('add ajoute un élément à la liste', () => {
  const items = ['a'];
  const result = add(items, 'b');
  assert.equal(result, items);
  assert.deepEqual(items, ['a', 'b']);
});

test('remove retire un élément de la liste', () => {
  const items = ['a', 'b', 'c'];
  const result = remove(items, 'b');
  assert.equal(result, items);
  assert.deepEqual(items, ['a', 'c']);
});
