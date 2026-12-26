import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fall, drops, route, inflated, leakAt, wireGap } from './arcade_motion.js';

test('both drops start level, land together and identify B by the smaller rebound', () => {
  for (const { at, speed } of drops) {
    for (let i = 0; i < 3; i++) {
      assert.equal(fall(at, i), 3.34);
      assert.ok(fall(at + 0.54 / speed, i) < 1e-8);
      const peak = Math.max(
        ...Array.from({ length: 811 }, (_, k) => fall(at + (0.54 + k / 1000) / speed, i)),
      );
      assert.ok(i === 1 ? peak < 0.11 : peak > 1.8);
    }
  }
});
test('three independent paths, one distinct destination each, stop terminates at C', () => {
  const routes = [0, 1, 2].map(route);
  assert.equal(routes[1].slot, 2);
  assert.equal(new Set(routes.map((r) => r.slot)).size, 3);
  for (let i = 0; i < 3; i++) {
    const path = routes[i].points;
    assert.equal(path[0][0], wireGap * (i - 1));
    assert.equal(path.at(-1)[0], wireGap * (routes[i].slot - 1));
    const other = routes[(i + 1) % 3].points;
    path.forEach((a) => other.forEach((b) => assert.ok(Math.hypot(...a.map((v, j) => v - b[j])) > 0.42)));
  }
});
test('only A leaks, visible with each puff, and the repair restores the original size', () => {
  for (const t of leakAt) {
    assert.ok(inflated(t, 0) > inflated(t + 0.6, 0));
    for (let i = 1; i <= 2; i++) assert.equal(inflated(t + 0.6, i), 1);
  }
  assert.equal(inflated(0, 0), 1);
  assert.equal(inflated(20, 0), 1);
});
