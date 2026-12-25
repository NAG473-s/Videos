// Fixed camera during the shuffle. A half-circle trades two neighboring positions.
// The middle cup contains the token and is tracked continuously even while hidden.
export const gap = 3.48;
export const swaps = [
  [5.26, 1, 1],
  [6.09, 0, -1],
  [6.88, 1, -1],
  [7.61, 0, 1],
  [8.36, 0, 1],
  [9.08, 1, -1],
];
export function path(id, t) {
  let lane = id;
  for (const [start, left, dir] of swaps) {
    if (t < start) break;
    if (lane !== left && lane !== left + 1) continue;
    const side = lane === left ? -1 : 1;
    const u = (t - start) / 0.655;
    if (u >= 1) {
      lane -= side;
      continue;
    }
    const angle = Math.PI * (u - 0.068 * Math.sin(2 * Math.PI * u));
    return {
      x: (left - 0.5 + 0.5 * side * Math.cos(angle)) * gap,
      z: dir * side * gap * 0.5 * Math.sin(angle),
      spin: -dir * side * 0.17 * Math.sin(angle),
    };
  }
  return { x: gap * (lane - 1), z: 0, spin: 0 };
}
