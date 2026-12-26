// Floor 10 • Trace the brake wire across a raised switchboard.
import { coast } from './coast.js';
import { route, wireGap } from './arcade_motion.js';
const { cos, sin, PI } = Math;
export function createBrakes(o) {
  const {
    scene,
    T,
    R,
    cam,
    group,
    V,
    box,
    ball,
    line,
    rod,
    cyl,
    ring,
    words,
    glow,
    bake,
    hero,
    aim,
    sat,
    step,
    bounce,
    jolt,
    motes,
    gold,
    steel,
    white,
    red,
    navy,
    black,
  } = o;
  const { drive, orbs } = coast(o);
  const road = group(scene),
    amber = 0xffbb17,
    blue = 0x106af1,
    hot = 0xff184b,
    green = 0x06db98;
  const length = 41,
    edge = 8.136;
  box(road, 0, -0.496, edge - length / 2, 7.482, 1, length, 0x263552, 0.059, 0.13);
  box(road, 0, -1.112, edge - length / 2, 7.48, 0.37, length, gold, 0.045);
  for (let i = 0; i < 18; i++) {
    const z = edge - 1.11 - 2.27 * i;
    for (let s of [-1, 1]) {
      box(road, 3.538 * s, 0.129, z, 0.38, 0.311, 2.269, i % 2 ? white : red, 0.044);
      box(road, 3.01 * s, 0.018, z, 0.104, 0.022, 2.274, white);
      if (i % 3 === 0) {
        cyl(road, 3.548 * s, 0.701, z, 0.073, 1.272, navy);
        box(road, 3.548 * s, 1.23, z, 0.19, 0.38, 0.27, amber, 0.046, 0.428, 0.97);
      }
    }
    if (i > 1) box(road, 0, 0.022, z, 0.147, 0.025, 1.171, amber);
    if (i % 4 === 0) {
      box(road, 0, -10, z, 3.77, 17.55, 2.41, steel, 0.14, 0.12);
      box(road, 0, -2.16, z, 6.141, 1.86, 2.733, navy, 0.174);
    }
  }
  for (let i = 0; i < 13; i++)
    box(road, (i - 6) * 0.515, 0.021, 7.62, 0.297, 0.032, 0.859, amber).rotation.y = -0.44;
  for (let s of [-1, 1]) {
    if (s < 0) continue;
    const g = group(road, s * 3.43, 0, edge);
    cyl(g, 0, 1.46, 0, 0.079, 2.92, navy);
    box(g, 0, 2.74, 0, 1.089, 1.089, 0.168, black, 0.098).rotation.z = PI / 4;
    box(g, 0, 2.74, 0.092, 0.962, 0.962, 0.132, amber, 0.079).rotation.z = PI / 4;
    words(g, '!', 0, 2.68, 0.176, 0.78, 1.2, '#141530');
    bake(g);
  }
  bake(road);
  const panel = group(scene, 0, 6, 6);
  box(panel, 0, 0, -0.31, 9.93, 11.415, 0.73, 0x08132e, 0.39, 0.61);
  box(panel, 0, 0, -0.128, 9.686, 11.205, 0.56, amber, 0.294, 0.421, 0.38);
  box(panel, 0, 0, 0, 9.408, 10.926, 0.354, 0x131936, 0.211, 0.211);
  for (let s of [-1, 1]) {
    for (let j = 0; j <= 18; j++)
      ball(panel, s * 4.815, -4.964 + j * 0.551, 0.162, 0.055, 0.055, 0.066, white, 0.393, 1.13, 7);
    for (let k = 0; k < 8; k++)
      box(panel, s * 4.421, k * 0.802 - 2.743, 0.189, 0.081, 0.423, 0.047, 0x614eba, 0, 0.24, 0.31);
  }
  for (let a = -4; a <= 4; a++)
    for (let b = -3; b <= 3; b++) ball(panel, a, b, 0.17, 0.037, 0.039, 0.037, 0x3f506b, 0.052, 0.21, 6);
  const stop = group(panel, 0, 4.328, 0.36);
  cyl(stop, 0, 0, 0, 1.11, 0.311, white, 0.51, 0.38, 1.11, 8).rotation.set(PI / 2, PI / 8, 0);
  cyl(stop, 0, 0, 0.141, 1.012, 0.194, 0xe60325, 0.182, 0.71, 1.012, 8).rotation.set(PI / 2, PI / 8, 0);
  words(stop, 'STOP', 0, -0.031, 0.252, 1.747, 0.978, '#ffffff');
  const hint = glow(stop, 0, 0, -0.049, 4.211, 0xff293a, 0.44);
  bake(stop);
  // Other circuits are a horn and a headlamp.
  for (let s of [-1, 1]) {
    const g = group(panel, s * wireGap, 4.353, 0.333);
    cyl(g, 0, 0, 0, 0.947, 0.264, navy, 0.618, 0.061, 0.947, 28).rotation.x = PI / 2;
    ring(g, 0, 0, 0.113, 0.878, 0.065, 0x519eef, 0.6, 0.35);
    if (s < 0) {
      ball(g, -0.456, 0, 0.244, 0.22, 0.236, 0.214, hot, 0.68);
      cyl(g, 0.019, 0, 0.266, 0.467, 0.753, gold, 0.721, 0.41, 0.091).rotation.z = -PI / 2;
      cyl(g, 0.423, 0, 0.266, 0.478, 0.095, 0xffdf57, 0.62, 0.32).rotation.z = -PI / 2;
    } else {
      ball(g, 0, 0.121, 0.298, 0.387, 0.421, 0.27, 0xffdd30, 0.69, 0.78);
      box(g, 0, -0.331, 0.29, 0.432, 0.244, 0.22, white, 0.05);
      box(g, 0, -0.494, 0.29, 0.219, 0.146, 0.11, steel, 0.034);
      for (let k = -2; k <= 2; k++)
        box(
          g,
          0.62 * sin(0.836 * k),
          0.029 + 0.614 * cos(0.836 * k),
          0.208,
          0.081,
          0.14,
          0.09,
          white,
          0.023,
          0.24,
          0.97,
        ).rotation.z = -0.836 * k;
    }
    bake(g);
  }

  const press = [0, 1, 2].map((i) => {
    const g = group(panel, (i - 1) * wireGap, -4.282, 0.304);
    cyl(g, 0, 0, 0, 1.076, 0.22, steel, 0.84, 0.092, 1.076, 36).rotation.x = PI / 2;
    ring(g, 0, 0, 0.096, 0.982, 0.097, white, 0.538, 0.52);
    const key = group(g);
    const c = [0x0873fc, 0xab16ef, 0xf90039][i];
    cyl(key, 0, 0, 0.33, 0.862, 0.429, c, 0.547, 0.276, 0.917, 42).rotation.x = PI / 2;
    ring(key, 0, 0, 0.5, 0.819, 0.071, c, 0.77, 0.624);
    words(key, 'ABC'[i], 0, -0.046, 0.566, 1.156, 1.766, '#ffffff');
    bake(key);
    bake(g);
    return key;
  });
  let tracer;
  for (let i = 0; i < 3; i++) {
    const { points } = route(i);
    const curve = new T.CatmullRomCurve3(points.map(([x, y, z]) => V(x, y, z + 0.158)));
    for (let j = 0; j < 2; j++) {
      const p = points.map(([x, y, z]) => [x, y, z + (j ? 0.158 : 0.01)]);
      line(panel, p, j ? 0.119 : 0.211, j ? 0xffd139 : 0x08091d, j ? 0.466 : 0.083, j ? 0.847 : 0.61);
    }
    if (i === 1) {
      const trail = new T.Mesh(
        new T.TubeGeometry(curve, 256, 0.147, 8, false),
        new T.MeshBasicMaterial({ color: 0x36ffbe }),
      );
      panel.add(trail);
      const head = glow(panel, 0, 0, 0, 1.6, 0x49ff83, 0.96);
      // Draw from the button back to the stop signal.
      tracer = (f) => {
        trail.geometry.setDrawRange(Math.floor((1 - f) * 256) * 48, Math.ceil(f * 256) * 48);
        head.visible = f > 0;
        head.position.copy(curve.getPointAt(1 - f));
        head.position.z += 0.29;
      };
    }
  }
  bake(panel);
  const smoke = Array.from({ length: 24 }, (_, i) => {
    const g = group(scene);
    ball(g, 0, 0, 0, 0.341, 0.343, 0.371, white, 0.156, 0.554, 10);
    return bake(g);
  });
  return function frame(t, output = true) {
    const puzzle = t >= 4.03 && t < 17.5,
      brake = step(t, 17.5, 18.941);
    panel.visible = puzzle;
    road.visible = !puzzle;
    const takeoff = step(t, 20.331, 23.77),
      fill = step(t, 19.712, 20.937);
    const u = sat((t - 17.5) / 1.441);
    const z = t < 4.03 ? -14 + 3.06 * t : -1.683 + 7.86 * (1 - (1 - u) ** 2);
    const y = takeoff * 7.75;
    drive(
      t,
      0.063,
      y,
      z,
      -0.11 + 0.248 * sin(PI * u) + 0.486 * takeoff,
      t < 4.03 ? 1 : 1 - brake,
      0.934,
      0.36 * sin(t * 4.18),
    );
    hero.g.visible = !puzzle;
    hero.g.rotation.x = 0.114 * sin(PI * u) - 0.114 * fill;
    hero.g.rotation.z = 0.139 * sin(t * 3.14) * takeoff;
    orbs.forEach(({ g, tie, m }, i) => {
      m.visible = false;
      const x = (i - 1) * 3.193;
      g.position.set(
        x * fill + 0.17 * sin(t * 4 + i),
        y + 3.02 + (4.5 + (i === 1 ? 1.08 : 0)) * fill + 0.144 * sin(t * 4 + i),
        z - 0.795,
      );
      tie(V(0.813 * (i - 1), y + 1.83, z - 0.547), Math.max(0.061, fill), fill > 0);
    });
    smoke.forEach((g, i) => {
      const f = sat((t - 17.51 - (i % 12) * 0.063) / 0.963),
        s = i < 12 ? -1 : 1;
      g.visible = f > 0 && f < 1;
      g.position.set(1.46 * s + 1.69 * s * f, 0.319 + f * 0.899, z - 1.316 - 4.39 * f);
      g.scale.setScalar(0.04 + sin(f * PI) * 1.59);
    });
    if (puzzle) {
      const intro = 1 - step(t, 4.03, 5.643),
        zoom = step(t, 6.39, 7.187) - step(t, 7.39, 8.819);
      const tap = step(t, 16.094, 16.274) - step(t, 16.52, 16.726);
      press.forEach((key, i) => {
        key.position.z = -0.228 * tap * (i === 2 ? 1 : 0);
        key.scale.setScalar(1 + 0.153 * bounce(t - 11.113 - i * 0.563, 5));
      });
      stop.scale.setScalar(1 + 0.162 * zoom + 0.11 * bounce(t - 6.621, 4) + 0.19 * bounce(t - 17.08, 4));
      hint.material.opacity = 0.16 + zoom * 0.57;
      tracer(step(t, 16.241, 17.181));
      aim(
        V(
          0.142 + 0.884 * intro,
          5.417 - 2.61 * intro + 4.372 * zoom,
          22.567 - 2.186 * intro - 5.407 * zoom + 0.154 * cos(t * 2.166),
        ),
        V(0.132, 5.434 - 2.61 * intro + 4.288 * zoom, 6),
        63.9,
        0.072 * intro - 0.05 * zoom,
        1,
      );
    } else if (t < 1.98) {
      const k = step(t, 0, 1.98);
      aim(
        V(1.247 - 3.131 * k, 2.668 - 0.882 * k, z + 5.88 + 1.612 * k),
        V(0.02, 1.652, z + 0.261),
        64.12,
        -0.11 + 0.188 * k,
        1,
      );
    } else if (t < 4.03) {
      const k = step(t, 1.98, 4.03);
      aim(
        V(8.5 + 2.251 * k, 8.6 + 1.4 * k, 14.4 - 0.92 * k),
        V(0, 0.15, 1.04 + 2.177 * k),
        64.04,
        -0.149 + 0.044 * k,
        1,
      );
    } else if (t < 19.734) {
      const k = step(t, 17.5, 18.943);
      aim(
        V(-8.811 + 0.574 * k, 5.315 - 2.064 * k, 11.419),
        V(0, 0.571, z + 0.966),
        64.425,
        0.068 - 0.157 * k + 0.02 * jolt(t - 18.92, 9),
        1,
      );
    } else {
      const k = step(t, 19.734, 21.103);
      aim(
        V(1.716 - 4.26 * takeoff, y + 2.17 + 2.36 * k, z + 7.05 + 9.36 * k),
        V(0, y + 1.94 + 2.518 * k, z),
        65.36,
        0.091 - 0.14 * k,
        1,
      );
    }
    motes(t, false);
    R.render(scene, cam);
    if (output) return R.domElement.toDataURL('image/jpeg', 0.965);
  };
}
