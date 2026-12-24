import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { plan, routes, sample, run, winner, end } from './track_path.js';

test('each start has its own exit and the driver names the only winning lane', () => {
  const script = JSON.parse(readFileSync(new URL('../Floor-05/narration.json', import.meta.url)));
  assert.deepEqual(
    routes.map((r) => r.lane),
    [1, 2, 0],
  );
  assert.equal(routes.filter((r) => r.lane === plan.starLane).length, 1);
  assert.equal(script.find((row) => row[0] === 'choose')[1], 'I pick track ' + 'ABC'[winner] + '!');
  assert.equal(run(plan.launch).x, (winner - 1) * plan.spacing);
  assert.equal(run(plan.finish).x, (plan.starLane - 1) * plan.spacing);
});

test('each bridge crosses the other road with room for a car below the deck', () => {
  const spoken = [];
  plan.bridges.forEach(({ lanes, above }, i) => {
    const crossing = routes.filter((r) => lanes.includes(r.path[i].from));
    assert.equal(crossing.length, 2);
    const top = crossing.find((r) => r.path[i].from === above);
    const bottom = crossing.find((r) => r !== top);
    const [p, q] = [top, bottom].map((r) => sample(r.id, r.path[i].z));
    assert.ok(Math.abs(p.x - q.x) < 1e-8);
    assert.ok(p.y - 0.185 > q.y + 0.231 * 2.15);
    if (top.id === winner) spoken.push('over');
    if (bottom.id === winner) spoken.push('under');
  });
  assert.deepEqual(spoken, ['over', 'under', 'over']);
});

test('the car follows the route continuously and reaches each crossing on cue', () => {
  let prev = run(plan.launch);
  for (let f = 1; f <= Math.ceil((plan.finish - plan.launch) * 24); f++) {
    const p = run(plan.launch + f / 24);
    assert.ok(p.z > prev.z && Math.hypot(p.x - prev.x, p.y - prev.y, p.z - prev.z) < 0.2);
    prev = p;
  }
  assert.equal(prev.z, end);
  for (const [t, i] of [
    [15.24, 0],
    [16.42, 1],
    [18.39, 3],
  ]) {
    assert.ok(Math.abs(run(t).z - routes[winner].path[i].z) < 0.12);
  }
});
