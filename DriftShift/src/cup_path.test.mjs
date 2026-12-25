import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gap, swaps, path } from './cup_path.js';
test('the middle cup ends on the right, with a continuous visible path and room for the rims', () => {
  assert.equal(path(1, 5).x, 0);
  assert.equal(path(1, 10).x, gap);
  assert.equal(swaps.length, 6);
  for (let i = 5000; i < 10000; i++) {
    const t = i / 1000;
    for (let id = 0; id < 3; id++) {
      const a = path(id, t),
        b = path(id, t + 0.001);
      assert.ok(Math.hypot(a.x - b.x, a.z - b.z) < 0.013);
      const c = path((id + 1) % 3, t);
      assert.ok(Math.hypot(a.x - c.x, a.z - c.z) > 2.94);
    }
  }
});
