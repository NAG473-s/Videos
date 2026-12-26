// Single timeline for the two drops. Take two plays the same arc in slow motion.
export const drops = [
  { at: 5.82, speed: 1 },
  { at: 9.11, speed: 0.77 },
];
export function fall(t, i) {
  const { at, speed } = t >= 8.33 ? drops[1] : drops[0];
  if (t < at) {
    const u = Math.max(0, Math.min(1, (t - (at === 5.82 ? 4.42 : 8.33)) / (at === 5.82 ? 0.94 : 0.73)));
    return 3.34 * u * u * (3 - 2 * u);
  }
  const f = (t - at) * speed;
  if (f < 0.54) return 3.34 * (1 - (f / 0.54) ** 2);
  // Smaller coefficient of restitution for the coin-filled ceramic bank.
  const e = i === 1 ? 0.176 : 0.747;
  let d = f - 0.54;
  for (let k = 1; k <= 5; k++) {
    const h = 3.34 * e ** (2 * k),
      length = 1.08 * e ** k;
    if (d < length) return (4 * h * d * (length - d)) / (length * length);
    d -= length;
  }
  return 0;
}

// The stop circuit starts in the middle. Store the order of the four wire crossings once.
export const wireGap = 3.24;
export const swaps = [0, 1, 0, 1];
export function route(i) {
  let slot = i;
  const points = [[wireGap * (slot - 1), 3.49, 0.261]];
  for (const [k, left] of swaps.entries()) {
    const top = 3.292 - k * 1.63,
      x = wireGap * (slot - 1);
    const change = slot === left ? 1 : slot === left + 1 ? -1 : 0;
    slot += change;
    const dest = wireGap * (slot - 1);
    points.push([x, top, 0.261]);
    for (let j = 1; j <= 16; j++) {
      let u = j / 16;
      const f = u * u * (3 - 2 * u);
      points.push([
        x + (dest - x) * f,
        top - 1.566 * u,
        0.261 + (change === 1 ? 0.741 * Math.sin(Math.PI * u) ** 4 : 0),
      ]);
    }
  }
  points.push([wireGap * (slot - 1), -3.49, 0.261]);
  return { slot, points };
}
export const leakAt = [5.244, 7.736, 9.538, 12.077, 14.67, 16.399];
export function inflated(t, i) {
  if (i !== 0) return 1;
  const ease = (x) => {
    const a = Math.max(0, Math.min(x, 1));
    return a * a * (3 - 2 * a);
  };
  const losses = leakAt.reduce((amount, time) => amount + 0.052 * ease((t - time) / 0.52), 0);
  return 1 - losses + 6 * 0.052 * ease((t - 18.622) / 0.709);
}
