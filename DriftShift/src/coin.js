// Floor 08 • The last coin. Use the same toll booth and token as the last shot of Floor 07.
import { plaza } from './midnight.js';
import { gap, path } from './cup_path.js';
const { PI, sin, cos, abs } = Math;
export function createCoin(o) {
  const {
    scene,
    R,
    cam,
    group,
    V,
    box,
    ball,
    ring,
    cyl,
    words,
    glow,
    shadow,
    bake,
    aim,
    step,
    sat,
    bounce,
    jolt,
    motes,
    gold,
    white,
  } = o;
  const {
    night,
    aqua,
    pink,
    lemon,
    rand,
    symbol,
    token,
    float,
    toll,
    arm,
    one,
    two,
    drive,
  } = plaza(o);
  const table = group(scene, 0, 1.57, 6);
  const grape = 0x29184d,
    velvet = 0x194358,
    ruby = 0xe00836;
  box(table, 0, -0.55, 0, 11.74, 1.012, 8.8, grape, 0.37);
  box(table, 0, -0.284, 0, 11.83, 0.135, 8.76, gold, 0.045, 0.71, 0.24);
  box(table, 0, -0.083, 0, 11.61, 0.189, 8.42, velvet, 0.144);
  for (const s of [-1, 1]) {
    box(table, s * 5.59, 0, 0, 0.098, 0.072, 7.97, lemon, 0.03, 0.43, 0.83);
    box(table, 0, 0, s * 3.93, 11.23, 0.072, 0.089, lemon, 0.03, 0.43, 0.83);
    for (let i = -11; i <= 11; i++) {
      ball(table, i * 0.473, -0.545, s * 4.394, 0.082, 0.082, 0.091, white, 0.51, 1.19, 7);
      if (i % 2 === 0) glow(table, i * 0.473, -0.52, s * 4.44, 0.631, gold, 0.31);
    }
  }
  for (const i of [-1, 0, 1]) {
    ring(table, i * gap, 0.013, 0, 1.556, 0.046, 0x2698a7, 0.48, 0.28, 48).rotation.x = PI / 2;
    for (let k = 0; k < 8; k++) {
      let a = (k * PI) / 4;
      ball(table, i * gap + 1.528 * sin(a), 0.046, 1.528 * cos(a), 0.069, 0.026, 0.069, gold, 0.56, 0.75, 6);
    }
    for (const s of [-1, 1]) {
      const pin = group(table, i * gap, 0.049, 2.45);
      box(pin, s * 0.172, 0, 0, 0.473, 0.038, 0.157, lemon, 0.022, 0.21, 0.65).rotation.y = -s * 0.69;
      bake(pin);
    }
  }
  const logo = group(table, 0, 0.052, 3.212);
  words(logo, 'MIDNIGHT  •  08', 0, 0, 0, 4, 0.731, '#f9d485').rotation.x = -PI / 2;
  bake(table);
  function cup() {
    const g = group(table);
    cyl(g, 0, 1.31, 0, 1.023, 2.48, ruby, 0.72, 0.083, 1.364, 48);
    cyl(g, 0, 1.31, 0, 1.054, 2.45, ruby, 0.6, 0.068, 1.387, 48);
    for (const [y, r, d, c] of [
      [0.132, 1.338, 0.12, gold],
      [0.352, 1.326, 0.054, lemon],
      [0.426, 1.317, 0.034, white],
      [2.217, 1.081, 0.067, lemon],
      [2.445, 1.034, 0.105, gold],
    ]) {
      ring(g, 0, y, 0, r, d, c, 0.842, 0.24, 44).rotation.x = PI / 2;
    }
    cyl(g, 0, 2.531, 0, 1.013, 0.111, night, 0.53, 0.12, 1.036, 48);
    ring(g, 0, 2.592, 0, 0.882, 0.042, lemon, 0.51, 0.63, 48).rotation.x = PI / 2;
    const crest = group(g, 0, 2.593, 0);
    crest.rotation.x = -PI / 2;
    symbol(crest, 0, 0, 0, 0, 0.69, lemon, 0.82);
    bake(crest);
    const front = group(g, 0, 1.321, 1.226);
    front.rotation.x = -0.147;
    cyl(front, 0, 0, 0, 0.729, 0.19, grape, 0.56, 0.11, 0.73, 32).rotation.x = PI / 2;
    ring(front, 0, 0, 0.089, 0.718, 0.061, gold, 0.72, 0.42);
    symbol(front, 0, 0, 0, 0.09, 0.533, lemon, 0.72);
    bake(front);
    for (let i = 0; i < 18; i++) {
      let a = (i * PI) / 9;
      ball(g, 1.12 * sin(a), 2.047, 1.12 * cos(a), 0.049, 0.049, 0.049, white, 0.71, 0.46, 7);
    }
    const shade = shadow(table, 0, 0.04, 0, 4.43, 4.43, 0.97);
    return { g: bake(g), shade };
  }
  const cups = Array.from({ length: 3 }, cup);
  const burst = Array.from({ length: 56 }, (_, i) => {
    let g = group(scene);
    box(g, 0, 0, 0, 0.086, 0.25, 0.056, [white, lemon, aqua, pink][i % 4], 0.012, 0.74, 0.5);
    return { g: bake(g), k: rand(), a: rand() * PI * 2 };
  });
  const tokenShade = shadow(table, 0, 0.078, 0, 2.18, 1.39);
  return function frame(t, output = true) {
    const first = t < 3.788,
      play = !first && t < 16.35;
    table.visible = play;
    toll.visible = !play;
    const cover = step(t, 4.39, 4.96),
      show = step(t, 14.986, 15.414),
      hop = step(t, 15.24, 15.93);
    const winning = path(1, t);
    token.visible = t < 4.96 || (t > 14.94 && t < 17.168);
    burst.forEach(({ g, k, a }) => {
      const f = sat((t - 15.122 - k * 0.248) / 1.266);
      g.visible = play && f > 0 && f < 1;
      g.position.set(
        gap + cos(a) * (2.18 + 1.22 * k) * f,
        2.388 + (7 + 6 * k) * f - 11.138 * f * f,
        6 + sin(a) * 2.348 * f,
      );
      g.rotation.set(k * 11 + 6 * f, 4 * f, a + 11 * f);
    });
    one.visible = true;
    two.visible = false;
    if (first) {
      const push = step(t, 0, 1.95),
        pull = step(t, 1.82, 3.753);
      toll.position.set(0, 0, 4);
      drive(t, 0.14, 2.91, -0.117, 0.18, 0.84);
      float(t, 0.331, 5.486, 3.2, 1.046);
      token.position.set(0.13 - 0.18 * push, 3.108 + 0.12 * cos(t * 5) - 2.376 * pull, 7.32 - 1.92 * pull);
      token.rotation.set(0.086, PI * 2 * step(t, 0.037, 1.27) + 0.23 * sin(5 * t), 0.091 * sin(4 * t));
      token.scale.setScalar(0.68 + 0.39 * push - 0.63 * pull);
      arm.rotation.z = 0;
      aim(
        V(
          0.56 - 0.736 * push - 1.71 * pull,
          3.324 + 0.221 * push - 1.06 * pull,
          10.63 + 0.29 * push + 1.15 * pull,
        ),
        V(0, 3.076, 7.35 - 3.1 * pull),
        61.3,
        0.085 - 0.149 * push + 0.111 * pull,
        1,
      );
    } else if (play) {
      const land = step(t, 3.811, 4.2),
        high = step(t, 4.83, 5.248),
        reveal = step(t, 15.03, 16.06);
      const squash = bounce(t - 4.958, 6.2);
      drive(t, -0.21, 0.21, -0.217, 0.09, 1);
      float(t, 1.704 * (1 - high) + 0.12, 5.24 + high * 0.44, 1.87, 1.396);
      token.position.set(winning.x, 2.434 + hop * 1.14 + 0.07 * cos(9 * t), 6 + 0.83 * hop);
      token.rotation.set(-0.267 - 0.449 * hop, 0.23 * sin(t * 4.4) + hop * 2 * PI, 0.038);
      token.scale.setScalar(0.946 + 0.324 * hop);
      tokenShade.position.x = winning.x;
      tokenShade.visible = token.visible;
      cups.forEach(({ g, shade }, i) => {
        const { x, z, spin } = path(i, t);
        const lift = i === 1 ? 2.12 * (1 - cover) + 4.09 * show + abs(squash) * 0.103 : 0;
        g.position.set(x, 0.036 + lift + 2.49 * (1 - land), z);
        g.rotation.set(0, spin, 0.056 * spin + (i === 1 ? 0.26 * show : 0));
        g.scale.set(1 + 0.068 * squash, 1 - 0.115 * squash, 1 + 0.068 * squash);
        shade.position.set(x, 0.045, z);
        shade.material.opacity = 0.97 - lift * 0.178;
      });
      const angle = 0.329 + 0.596 * high - 0.327 * reveal;
      const radius = 16.32 + 0.137 * high + 0.18 * cos(t * 2.35) - 8.99 * reveal;
      const x = (gap - 0.03) * reveal;
      aim(
        V(x + 0.81 * (1 - high) - 0.87 * reveal, 2.91 + radius * sin(angle), 6 + radius * cos(angle)),
        V(x, 2.96 + 0.44 * reveal, 6 + 0.32 * reveal),
        65.42,
        -0.039 * (1 - high) + 0.071 * reveal,
        1,
      );
    } else {
      const pay = step(t, 16.35, 17.14),
        rise = step(t, 17.15, 17.91),
        drop = step(t, 18.48, 18.924);
      const slam = jolt(t - 18.92, 8);
      toll.position.set(0, 0, 4);
      float(t, 0.14 + (1 - drop) * 0.43, 5.41 + 0.101 * slam, 3.16, 1.122);
      drive(t, 0.14, 1.05 + 1.878 * step(t, 17.22, 18.98), -0.112, 0.19 + 0.76 * rise * (1 - drop), 0.856);
      one.visible = t < 18.76;
      two.visible = !one.visible;
      arm.rotation.z = 1.469 * (rise - drop) + 0.065 * abs(slam);
      const size = step(t, 18.75, 19.03) + 0.207 * bounce(t - 19.03, 5);
      two.scale.setScalar(0.01 + size * 0.984);
      two.position.y = 3.539 + 0.073 * sin(t * 3.5);
      token.position.set(-0.22 - 2.398 * pay, 2.846 + 0.742 * sin(PI * pay) - 1.362 * pay, 6.47 - 1.98 * pay);
      token.scale.setScalar(0.77 - 0.536 * pay);
      token.rotation.set(PI * 0.5 * pay, PI * 4 * pay, -0.18 * (1 - pay));
      const zoom = step(t, 16.35, 17.081) - step(t, 17.144, 17.95),
        snap = step(t, 19.33, 20.91);
      aim(
        V(-1.27 - 1.24 * zoom + 2.411 * snap, 2.667 + 0.676 * snap, 12.69 - 4.46 * zoom - 2.28 * snap),
        V(-2.53 * zoom, 2.89 - 1.28 * zoom + 0.576 * snap, 4.48),
        62.14 + 3.36 * slam,
        0.061 - 0.132 * snap - 0.03 * slam,
        1,
      );
    }
    motes(t, false);
    R.render(scene, cam);
    if (output) return R.domElement.toDataURL('image/jpeg', 0.965);
  };
}
