// The map, the chase and the illuminated answer all sample one switching track.
import plan from './track_plan.json' with { type: 'json' };
export { plan };
const { spacing, span, bridges, starLane } = plan;
const lanes = [0, 1, 2];
export const half = (span * bridges.length) / 2;
export const end = half + 0.94;
export const routes = lanes.map((id) => {
  let lane = id;
  const path = bridges.map(({ lanes: [a, b], above }, i) => {
    const source = lane;
    if (lane === a) lane = b;
    else if (lane === b) lane = a;
    const height = source === lane ? 0 : source === above ? 0.73 : -0.5;
    return { from: source, to: lane, height, z: (i + 0.5) * span - half };
  });
  return { id, path, lane };
});
export const winner = routes.findIndex((r) => r.lane === starLane);
export function sample(index, z) {
  const route = routes[index];
  const i = Math.max(0, Math.min(bridges.length - 1, Math.floor((z + half) / span)));
  const { from, to, height } = route.path[i];
  const u = Math.min(1, Math.max(0, (z + half) / span - i));
  const phase = u * Math.PI;
  const x = spacing * (from - 1 + (to - from) * (1 - Math.cos(phase)) * 0.5);
  const dx = (spacing * (to - from) * Math.PI * Math.sin(phase)) / (2 * span);
  const y = 1 + height * Math.sin(phase) ** 2;
  const dy = (height * Math.PI * Math.sin(2 * phase)) / span;
  return { x, y, z, yaw: Math.atan(dx), pitch: -Math.atan2(dy, Math.hypot(1, dx)) };
}
// Ease the motor into a run, then hold the same speed along each straight and bend.
const lengths = [0],
  samples = 600;
for (let i = 1; i <= samples; i++) {
  const p = sample(winner, end * ((2 * (i - 1)) / samples - 1)),
    q = sample(winner, end * ((2 * i) / samples - 1));
  lengths.push(lengths.at(-1) + Math.hypot(q.x - p.x, q.y - p.y, q.z - p.z));
}
export function run(t) {
  const u = Math.min(1, Math.max(0, (t - plan.launch) / (plan.finish - plan.launch)));
  const ramp = 0.11;
  const distance = (lengths.at(-1) * (u < ramp ? (u * u) / (2 * ramp) : u - ramp / 2)) / (1 - ramp / 2);
  let lo = 0,
    hi = samples;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (lengths[mid] < distance) lo = mid;
    else hi = mid;
  }
  const f = (distance - lengths[lo]) / (lengths[hi] - lengths[lo]);
  return { ...sample(winner, end * ((2 * (lo + f)) / samples - 1)), distance };
}
