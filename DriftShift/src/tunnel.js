// Floor 07 • The toll pass. One sequence is both the answer key and the pass artwork.
import { plaza } from './midnight.js';
const { PI, sin, cos, abs } = Math;
const codes = [
  [0, 1, 2],
  [1, 0, 2],
  [0, 2, 1],
];
export function createTunnel(o) {
  const {
    scene,
    R,
    cam,
    group,
    V,
    box,
    ring,
    cyl,
    words,
    glow,
    bake,
    aim,
    step,
    sat,
    bounce,
    jolt,
    motes,
    white,
    red,
    navy,
    black,
  } = o;
  const { night, aqua, pink, lemon, sky, symbol, token, ghost, float, toll, one, drive } = plaza(o);
  const set = group(scene);
  const skyblue = 0x218bff,
    mint = 0x14efad,
    colors = [pink, skyblue, mint];
  function code(g, list) {
    box(g, 0, 0, 0, 3.54, 1.34, 0.38, night, 0.16);
    return list.map((v, j) => {
      const glyph = group(g, j - 1, 0, 0.2);
      symbol(glyph, v, 0, 0, 0, 0.447, lemon, 1);
      return bake(glyph);
    });
  }
  const doors = codes.map((sequence, i) => {
    const c = colors[i],
      x = (i - 1) * 4.37;
    const g = group(set, x, 0, 0);
    for (const s of [-1, 1]) {
      box(g, 2.025 * s, 2, -5, 0.32, 4, 10, navy);
      box(g, 2 * s, 2.12, -0.1, 0.37, 4.24, 0.74, navy, 0.12);
      box(g, 1.857 * s, 1.72, 0.23, 0.102, 3.44, 0.15, c, 0.047, 0.35, 1.2);
      box(g, 1.75 * s, 0.018, 1.35, 0.052, 0.026, 17.92, c, 0, 0.3, 0.86);
      for (let j = 0; j < 7; j++) {
        box(g, 1.84 * s, 1.65, -1.23 * j - 0.87, 0.04, 3.4, 0.11, c, 0, 0.2, 0.95);
        box(g, 1.99 * s, j * 0.425 + 0.29, 0.31, 0.16, 0.193, 0.086, white, 0.035, 0.15, 0.86).rotation.z =
          s * 0.48;
      }
      for (let j = 0; j < 4; j++) glow(g, 1.8 * s, j + 0.16, 0.32, 1.56, c, 0.37);
    }
    for (let j = 0; j < 7; j++) box(g, 0, 3.31, -1.23 * j - 0.87, 3.73, 0.14, 0.12, c, 0, 0.27, 1.2);
    box(g, 0, 3.69, -5, 4.34, 0.69, 10, black);
    box(g, 0, 1.83, -10.04, 4.34, 4.2, 0.26, night);
    for (let j = 0; j < 3; j++)
      for (let s of [-1, 1])
        box(g, s * 0.31, 0.023, 1.42 + 1.54 * j, 0.77, 0.033, 0.206, c, 0, 0.17, 0.89).rotation.y = -s * 0.53;
    box(g, 0, 4.46, 0, 4.19, 2.05, 0.89, sky, 0.18, 0.52);
    box(g, 0, 4.55, 0.4, 3.84, 1.59, 0.38, c, 0.16, 0.55, 0.88);
    const badge = group(g, 0, 4.56, 0.54);
    code(badge, sequence);
    bake(badge);
    const marker = group(g, 0, 6.17, 0.23);
    cyl(marker, 0, 0, 0, 0.91, 0.35, night, 0.655, 0.13, 0.91, 36).rotation.x = PI / 2;
    ring(marker, 0, 0, 0.17, 0.86, 0.101, c, 0.58, 1);
    words(marker, 'ABC'[i], 0, -0.033, 0.23, 1.33, 1.59, '#ffffff');
    glow(marker, 0, 0.14, -0.27, 3.79, c, 0.46);
    bake(marker);
    const trap = group(g, 0, 3.56, -0.415);
    box(trap, 0, 1.56, 0, 3.72, 3.24, 0.65, 0x9b102b, 0.09, 0.63);
    for (let k = 0; k < 6; k++)
      box(trap, 0, 0.52 + k * 0.366, 0.33, 3.495, 0.177, 0.088, red, 0.04, 0.68, 0.23);
    for (let k = -2; k <= 2; k++) cyl(trap, k * 0.737, -0.42, 0, 0.394, 0.91, 0xf2f9ff, 0.84, 0.12, 0.02, 5);
    box(trap, 0, 0.056, 0.39, 3.69, 0.506, 0.19, black, 0.046);
    for (let k = -3; k <= 3; k++)
      box(trap, k * 0.487, 0.05, 0.491, 0.24, 0.477, 0.05, lemon).rotation.z = -0.42;
    for (let s of [-1, 1])
      box(trap, 0, 1.53, 0.511, 0.338, 1.64, 0.12, white, 0.055, 0.4, 0.87).rotation.z = (s * PI) / 4;
    bake(trap);
    bake(g);
    const shine = glow(g, 0, 1.37, 0.64, 5.82, 0x53ff94, 0.36);
    const hazard = group(g, 0, 4.55, 0.65);
    box(hazard, 0, 0, 0, 3.54, 1.34, 0.38, night, 0.16);
    words(hazard, 'DANGER', 0, 0, 0.24, 3.25, 1.25, '#ffb31c');
    bake(hazard);
    return { trap, badge, marker, shine, x, hazard };
  });
  bake(set);
  const pass = group(scene);
  box(pass, 0, 0, 0, 4.12, 2.24, 0.28, lemon, 0.23, 0.75, 0.49);
  box(pass, 0, 0, 0.08, 3.94, 2.056, 0.22, 0xae520a, 0.18);
  box(pass, 0, 0, 0.167, 3.79, 1.94, 0.15, lemon, 0.12, 0.53, 0.74);
  const stamp = group(pass, 0, -0.195, 0.214);
  const glyphs = code(stamp, codes[0]);
  bake(stamp);
  words(pass, 'TUNNEL PASS', 0, 0.698, 0.26, 2.84, 0.49, '#13122d');
  for (let s of [-1, 1])
    for (let n = 0; n < 3; n++)
      box(pass, 1.46 * s + n * 0.117 * s, 0.691, 0.25, 0.058, 0.244, 0.042, night).rotation.z = -0.18;
  bake(pass);
  const sparks = Array.from({ length: 42 }, (_, i) => {
    const a = group(scene);
    box(a, 0, 0, 0, 0.068, 0.216, 0.063, [lemon, white, pink, aqua][i % 4], 0.02, 0.52, 0.76);
    return bake(a);
  });
  return function frame(t, output = true) {
    const opener = t < 2.025,
      close = t >= 2.025 && t < 6.95,
      go = step(t, 15.46, 17.82),
      end = t >= 17.84;
    set.visible = !end;
    toll.visible = end;
    const hit = jolt(t - 0.88, 7) + jolt(t - 15.29, 7);
    const slam = step(t, 0.49, 0.88) - step(t, 1.25, 1.93);
    doors.forEach(({ trap, badge, marker, shine, hazard }, i) => {
      marker.visible = badge.visible = !opener;
      hazard.visible = opener;
      const crushed = opener ? slam : i === 0 ? 0 : step(t, 15.017, 15.29);
      trap.position.y = 3.57 - 2.744 * crushed + 0.125 * abs(hit) * crushed;
      const pulse = bounce(t - 9.775 - i * 0.674, 4);
      marker.scale.setScalar(1 + 0.36 * pulse + (i === 0 ? 0.34 * step(t, 15, 15.25) : 0));
      badge.position.y = 4.56 + 0.042 * sin(3 * t + i);
      shine.visible = i === 0 && t > 15;
      shine.material.opacity = 0.27 + 0.11 * sin(10 * t);
    });
    const re = step(t, 6.96, 7.77);
    const chart = t >= 2.025 && t < 15.23;
    pass.visible = chart;
    ghost.g.visible = close || end;
    token.visible = end;
    sparks.forEach((p, i) => {
      const u = sat((t - 15.04 - (i % 4) * 0.048) / 1.21);
      p.visible = u > 0 && u < 1;
      p.position.set(
        -4.37 + 3.46 * sin(i * 7.112) * u,
        3.11 + u * (8.61 + 2.42 * cos(i * 4.55)) - 10.77 * u * u,
        1 + u * 5 * (0.56 + 0.4 * cos(i * 2.7)),
      );
      p.rotation.set(7 * u + i, 2 * u, i + 6 * u);
    });
    if (opener) {
      const run = step(t, 0, 1.56);
      drive(
        t,
        0.19 - 0.56 * run,
        1.68 + 4.81 * run,
        0.17 - 0.68 * run,
        1 - run * 0.86,
        0.874,
        0.94 * sin(run * PI),
      );
      aim(
        V(1.34 - 2.8 * run, 1.52 + 1.01 * run, 8.35 + 5.23 * run),
        V(-0.047, 1.64 + 0.16 * run, 2.9 + 3.68 * run),
        62 + 4.2 * hit,
        0.091 - 0.143 * run + 0.035 * hit,
        1,
      );
    } else if (close) {
      drive(t, -0.12, 6.3, -0.23, 0.29, 0.878, 0.22);
      const up = step(t, 2.029, 2.58),
        look = step(t, 3.81, 4.31);
      float(t, 0.05, 4.39, 5.95, 1.28);
      pass.position.set(0, 2.62 - 2.89 * (1 - up) + 0.066 * cos(t * 4.21), 7.66);
      pass.rotation.set(0.013, -0.156 + 0.121 * sin(3.63 * t) + 0.18 * look, -0.058 + 0.044 * cos(3 * t));
      glyphs.forEach((g, i) => g.scale.setScalar(1 + 0.243 * bounce(t - [4.27, 5.01, 5.97][i], 4)));
      aim(
        V(0.88 - 1.071 * look, 3.29 - 0.5 * look, 15.59 - 0.83 * look),
        V(0, 2.94 - 0.239 * look, 7.59),
        62,
        0.043 * cos(t * 1.6),
        1,
      );
    } else if (!end) {
      let shift = step(t, 15.45, 16.76),
        zoom = step(t, 15.16, 17.56),
        driveIn = step(t, 16.41, 17.84);
      const x = -4.37 * shift,
        z = 8 - 3.93 * go - 9.63 * driveIn;
      drive(
        t,
        x,
        z,
        PI + 0.097 * sin(t * 3) + 1.08 * sin(PI * shift),
        0.22 + 0.88 * step(t, 15.38, 15.89),
        0.62,
        0.82 * sin(PI * shift),
      );
      pass.position.set(0.03, 1.18 + 0.063 * cos(4.5 * t) - 3.4 * step(t, 14.95, 15.23), 4.4);
      pass.rotation.set(-0.309, 0, 0.029 * cos(t * 3.1));
      pass.scale.setScalar(1.022 + 0.077 * bounce(t - 7.63, 3));
      aim(
        V(
          0.39 - 4.81 * zoom - 1.42 * sin(PI * shift),
          5.35 + 1.05 * re - 4.64 * zoom,
          21.09 + 1.09 * re + 1.57 * sin(PI * zoom) + 0.28 * cos(t * 1.62) - 18.2 * zoom,
        ),
        V(
          -4.37 * zoom - 1.11 * sin(PI * zoom),
          1.99 - 0.84 * zoom - 0.55 * sin(PI * zoom),
          1.04 - 4.17 * zoom,
        ),
        66.8 + 3 * hit,
        0.045 * (1 - re) - 0.099 * sin(PI * shift) + 0.021 * hit,
        1,
      );
    } else {
      const pull = step(t, 17.84, 18.42),
        reveal = step(t, 19.53, 20.075);
      toll.position.set(0, 0, 4);
      float(t, 0.37, 5.53, 3.24, 1.008);
      one.position.y = 3.45 + 0.108 * sin(t * 3);
      drive(t, 0.11, 2.88 * pull, -0.13, 0.77 - 0.68 * pull, 0.83);
      token.position.set(-0.55 + 0.67 * reveal, 0.34 + 2.73 * reveal + 0.084 * sin(t * 5), 7.35);
      token.rotation.set(0.108, (1 - reveal) * PI * 2 + 0.32 * sin(t * 6), -0.127);
      token.scale.setScalar(0.694 * reveal + 0.01);
      aim(
        V(-1.62 + 2.17 * reveal, 2.42 + 0.76 * reveal, 12.11 - 0.88 * pull - 1.09 * reveal),
        V(0, 2.97 + 0.19 * reveal, 4.52 + 2.9 * reveal),
        61.3,
        0.069 - 0.122 * reveal,
        1,
      );
    }
    motes(t, false);
    R.render(scene, cam);
    if (output) return R.domElement.toDataURL('image/jpeg', 0.965);
  };
}
