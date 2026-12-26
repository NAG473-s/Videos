// Drift Shift • A little ceramic bank with a slot, articulated ears and a spring tail.
const { sin, cos, PI } = Math;
export function piggy(o, parent) {
  const { group, cyl, box, ball, line, bake, white, black, gold } = o;
  const g = group(parent),
    body = group(g),
    ceramic = 0xff849c,
    lip = 0xf74372,
    rose = 0xb41f4b,
    eyes = [],
    ears = [];
  ball(body, 0, 0, 0, 1.235, 1.055, 1.17, ceramic, 0.57, 0.061, 36);
  box(body, 0, 1.031, -0.084, 0.919, 0.076, 0.24, rose, 0.034, 0.5);
  box(body, 0, 1.077, -0.084, 0.791, 0.028, 0.133, 0x23152a, 0.014);
  for (let s of [-1, 1]) {
    const ear = group(body, 0.759 * s, 0.69, -0.04);
    ball(ear, 0, 0.199, 0, 0.334, 0.5, 0.195, ceramic, 0.39, 0.093, 20);
    ball(ear, 0, 0.201, 0.094, 0.246, 0.349, 0.144, lip, 0.32, 0.11, 20);
    bake(ear);
    ears.push(ear);
    for (const z of [-1, 1]) {
      cyl(body, s * 0.668, -0.821, z * 0.539, 0.273, 0.54, ceramic, 0.4, 0.06, 0.207, 16);
      cyl(body, s * 0.668, -1.056, z * 0.539, 0.237, 0.16, lip, 0.41, 0.19, 0.204, 16);
    }
    const eye = group(body, s * 0.508, 0.225, 1.046);
    eye.rotation.y = 0.387 * s;
    ball(eye, 0, 0, 0, 0.158, 0.207, 0.097, 0x1d1025, 0.375, 0.069, 24);
    ball(eye, -0.04, 0.081, 0.084, 0.049, 0.054, 0.03, white, 0.452, 1.1, 10);
    ball(eye, 0.055, -0.059, 0.087, 0.021, 0.023, 0.013, white, 0.428, 1.1, 8);
    bake(eye);
    eyes.push(eye);
    const blush = ball(body, s * 0.801, -0.113, 0.864, 0.196, 0.1, 0.049, 0xff4277, 0.138, 0.509);
    blush.rotation.y = s * 0.78;
    for (let k = 0; k < 2; k++)
      ball(
        body,
        s * (0.791 + k * 0.062),
        -0.103,
        0.927 - 0.065 * k,
        0.02,
        0.032,
        0.019,
        0xffacc0,
        0.4,
        0.8,
        8,
      );
  }
  const muzzle = group(body, 0, -0.153, 1.114);
  ball(muzzle, 0, 0, 0, 0.583, 0.412, 0.311, lip, 0.378, 0.21, 28);
  ball(muzzle, 0, 0.023, 0.124, 0.53, 0.352, 0.211, 0xff7392, 0.39, 0.116, 28);
  for (let s of [-1, 1]) {
    ball(muzzle, s * 0.209, 0.029, 0.299, 0.105, 0.148, 0.055, rose, 0.396, 0.063, 16);
    ball(muzzle, s * 0.202, 0.049, 0.319, 0.071, 0.095, 0.044, 0x52092a, 0.235, 0.12, 16);
  }
  bake(muzzle);
  line(
    body,
    [
      [-0.267, -0.511, 0.997],
      [-0.13, -0.599, 0.974],
      [0, -0.617, 0.964],
      [0.125, -0.599, 0.974],
      [0.268, -0.511, 0.997],
    ],
    0.032,
    0x811331,
  );
  const tail = group(body, 0, 0.012, -1.085);
  line(
    tail,
    [
      [0, 0, 0],
      [0.317, 0.079, -0.286],
      [0.387, 0.341, -0.479],
      [0.167, 0.463, -0.581],
      [-0.044, 0.326, -0.61],
      [0.024, 0.133, -0.639],
      [0.232, 0.101, -0.677],
      [0.419, 0.242, -0.833],
    ],
    0.074,
    lip,
    0.352,
    0.158,
  );
  bake(tail);
  bake(body);
  function pose(t, turn = 0, tilt = 0, blink = 0) {
    body.rotation.set(0.078 * sin(3.12 * t) + tilt, turn, 0.057 * cos(t * 3.84));
    tail.rotation.z = 0.274 * sin(t * 9);
    eyes.forEach((e) => (e.scale.y = 1 - 0.931 * blink));
    ears.forEach((e, i) => (e.rotation.z = (i * 2 - 1) * (-0.51 + 0.16 * cos(t * 6.8 + i))));
    muzzle.scale.setScalar(1 + 0.036 * sin(7 * t));
  }
  return { g, pose };
}

export function marker(o, parent, i, color) {
  const { group, ring, cyl, words, glow, bake } = o;
  const g = group(parent);
  cyl(g, 0, 0, 0, 0.778, 0.263, 0x10102d, 0.56, 0.14, 0.778, 32).rotation.x = PI / 2;
  ring(g, 0, 0, 0.154, 0.716, 0.089, color, 0.491, 1.085);
  words(g, 'ABC'[i], 0, -0.031, 0.179, 1.087, 1.349, '#ffffff');
  glow(g, 0, 0, -0.188, 2.994, color, 0.371);
  return bake(g);
}

export function streamers(o, seed = 691) {
  const { group, scene, box, bake, sat, white, gold, ice } = o;
  let rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const bits = Array.from({ length: 69 }, (_, i) => {
    const a = group(scene);
    box(
      a,
      0,
      0,
      0,
      0.074,
      0.248,
      0.041,
      [0xff4147, 0x45ffbc, gold, 0xff53cc, white, ice][i % 6],
      0,
      0.6,
      0.77,
    );
    return { g: bake(a), x: rand() * 2 - 1, z: rand() * 2 - 1, y: rand(), delay: rand() * 0.132 };
  });
  return (delta, x, y, z, scale = 1) => {
    bits.forEach((b) => {
      const u = sat((delta - b.delay) / 1.583);
      b.g.visible = u > 0 && u < 1;
      b.g.position.set(
        x + scale * b.x * 5.89 * u,
        y + scale * ((10.93 + 7.86 * b.y) * u - 19 * u * u),
        z + scale * b.z * 3 * u,
      );
      b.g.rotation.set(b.z + u * 14, u * 11 + b.y, b.x + 9 * u);
      b.g.scale.setScalar(scale * (1 - u * u));
    });
  };
}
