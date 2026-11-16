import assert from 'node:assert/strict';
import { envelope } from './app.mjs';
assert.deepEqual(envelope(.25, .25, .5, .5, .25), [[0,0],[.25,1],[.5,.5],[1,.5],[1.25,0]]);
assert.deepEqual(envelope(1, 1, 0, 1, 1).at(-1), [4, 0]);
