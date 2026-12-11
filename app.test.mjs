import assert from 'node:assert/strict';
import { test } from 'node:test';
import { envelope } from './app.mjs';
assert.deepEqual(envelope(.25, .25, .5, .5, .25), [[0,0],[.25,1],[.5,.5],[1,.5],[1.25,0]]);
assert.deepEqual(envelope(1, 1, 0, 1, 1).at(-1), [4, 0]);

test('rejects negative and nonfinite times and out-of-range levels', () => {
  assert.throws(() => envelope(-1, .1, .8, 0, 1), RangeError);
  assert.throws(() => envelope(1, .1, 1.1, 0, 1), RangeError);
  assert.throws(() => envelope(1, .1, .8, Infinity, 1), RangeError);
});
