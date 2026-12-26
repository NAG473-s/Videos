// Floor 09 • A three-way bounce test at the tollgate.
import { plaza } from './midnight.js';
import { piggy, marker, streamers } from './pig.js';
import { fall } from './arcade_motion.js';
const { sin, cos, abs, PI } = Math;
export function createBank(o) {
  const {
    R,
    cam,
    scene,
    group,
    V,
    box,
    ball,
    ring,
    cyl,
    words,
    bake,
    glow,
    shadow,
    step,
    sat,
    jolt,
    bounce,
    motes,
    aim,
    hero,
    white,
    gold,
    navy,
    red,
  } = o;
  const { drive, arm, one, two, token, float, ghost, toll, night, pink, aqua, lemon, symbol } = plaza(o);
  const confetti = streamers(o);
  one.visible = false;
  two.visible = true;
  const tokens = [token, token.clone()];
  scene.add(tokens[1]);
  const show = group(scene);
  const purple = 0x5c207f;
  const colors = [aqua, 0xffba24, 0xfa47d5],
    space = 3.741;
  const banks = colors.map((c, i) => {
    const x = (i - 1) * space;
    let pad = group(show, x, 0, 4);
    for (let [y, r, h, ink] of [
      [0.22, 1.78, 0.44, navy],
      [0.34, 1.798, 0.116, c],
      [0.67, 1.604, 0.546, purple],
      [0.886, 1.7, 0.177, gold],
      [1.019, 1.63, 0.163, night],
      [1.134, 1.526, 0.097, c],
    ])
      cyl(pad, 0, y, 0, r, h, ink, 0.53, ink === c ? 0.91 : 0.116, r, 36);
    ring(pad, 0, 1.195, 0, 1.476, 0.075, c, 0.32, 1).rotation.x = PI / 2;
    for (let k = -6; k <= 6; k++) {
      const a = (PI * k) / 14;
      ball(pad, 1.621 * sin(a), 0.627, 1.621 * cos(a), 0.068, 0.068, 0.068, white, 0.133, 1, 7);
    }
    const badge = marker(o, pad, i, c);
    badge.position.set(0, 0.69, 1.788);
    shadow(show, x, 0.023, 4, 5.25, 4.35);
    const shade = shadow(show, x, 1.196, 4, 3.8, 3.62, 0.89);
    for (let side of [-1, 1]) {
      box(show, x + side * 1.624, 3.33, 2, 0.117, 6.661, 0.21, night);
      for (let n = 0; n < 14; n++)
        box(show, x + side * 1.604, n * 0.446 + 0.51, 2.123, 0.133, 0.079, 0.09, c, 0, 0.41, 0.89);
    }
    const pig = piggy(o, show);
    bake(pad);
    return { x, pad, badge, pig, shade };
  });
  // Fairground fascia, prize stars, stage lamps.
  box(show, 0, 8.39, 1.93, 11.67, 1.791, 0.677, purple, 0.3, 0.56);
  box(show, 0, 8.39, 2.221, 11.429, 1.536, 0.441, night, 0.21);
  for (let s of [-1, 1]) {
    for (let j = -13; j <= 13; j++) {
      ball(show, j * 0.401, 8.381 + s * 0.691, 2.41, 0.066, 0.066, 0.079, white, 0.321, 1.1, 8);
      if (j % 2 === 0) glow(show, j * 0.401, 8.381 + s * 0.691, 2.51, 0.693, 0xffb33e, 0.425);
    }
    symbol(show, 0, 4.7 * s, 8.41, 2.458, 0.414, lemon, 0.86);
  }
  words(show, 'PIGGY   BANKS', 0, 8.375, 2.48, 7.16, 1.31, '#ffde40');
  bake(show);
  const pilot = piggy(o, hero.g);
  function ride(t) {
    pilot.g.position.set(0, 2.46, -0.09);
    pilot.g.scale.setScalar(0.717);
    pilot.pose(t, 0.163 * cos(t * 6), -0.14, step(t, 22, 22.09) - step(t, 22.12, 22.24));
  }
  return function frame(t, output = true) {
    const intro = t < 2.17,
      out = t >= 20.947;
    show.visible = !(intro || out);
    toll.visible = hero.g.visible = ghost.g.visible = !show.visible;
    pilot.g.visible = out;
    const winner = step(t, 16.114, 17.607),
      payout = step(t, 18.922, 19.65);
    const impact = jolt(t - 6.36, 8) + jolt(t - 9.811, 8);
    confetti(t - 16.21, 0, 2.33, 4.316, 1.07);
    tokens.forEach((p, i) => {
      p.visible = t >= 18.96 && !out;
      const s = i * 2 - 1,
        u = step(t, 18.948 + i * 0.159, 19.701 + i * 0.131);
      p.position.set(s * (0.154 + 0.934 * u), 3.637 + 1.023 * sin(u * 2.821) - 1.912 * u, 4.05 + 2.301 * u);
      p.rotation.set(-0.188, s * (2 * PI * u + 0.26 * sin(t * 7)), s * 0.111);
      p.scale.setScalar(0.083 + 0.879 * u);
    });
    banks.forEach(({ x, pig, badge, shade }, i) => {
      const y = fall(t, i),
        height = t < 16 ? y : i === 1 ? 0.44 * sin(PI * sat((t - 16.24) / 0.76)) : 0;
      const blink = step(t, 3.126 + 0.23 * i, 3.248 + 0.23 * i) - step(t, 3.271 + 0.23 * i, 3.339 + 0.23 * i);
      const land = bounce(t - 6.354, 6) + bounce(t - 9.81, 6) + bounce(t - 16.992, 8);
      const k = 1 - 0.182 * land + 0.051 * sin(t * 5.35 + i);
      pig.g.scale.set(1.115 / Math.sqrt(k), 1.115 * k, 1.115 / Math.sqrt(k));
      const turn = 0.181 * sin(t * 2.57 + i) + 0.193 * (1 - i);
      pig.g.position.set(x, 1.261 + 1.219 * k + height, 4);
      pig.pose(t, turn, 0.025 * height + 0.117 * land, blink);
      badge.scale.setScalar(
        0.943 + 0.36 * bounce(t - 11.061 - 0.612 * i, 4) + (i === 1 ? 0.19 * step(t, 16.01, 16.28) : 0),
      );
      shade.material.opacity = 0.88 / (1 + height);
    });
    if (intro) {
      const push = step(t, 0, 2.18);
      toll.position.set(0, 0, 4);
      arm.rotation.z = 0.11 * abs(bounce(t - 0.135, 4));
      drive(t, 0.072, 2.66, -0.137, 0.16, 0.877);
      float(t, 0.063, 5.438, 3.13, 1.08);
      aim(
        V(-1.35 + 2.037 * push, 2.151 + 0.667 * push, 12.084 - 1.433 * push),
        V(0, 2.903 + 0.469 * push, 4.32),
        62.28,
        0.094 - 0.153 * push,
        1,
      );
    } else if (!out) {
      const opening = step(t, 2.17, 4.612),
        replay = step(t, 8.209, 8.91);
      const distance = 21.177 + 0.487 * cos(t * 1.643) + 0.49 * replay - 10.69 * winner + 1.76 * payout;
      aim(
        V(
          -1.15 * (1 - opening) + 0.38 * sin(t) - 0.8 * winner + 1.016 * payout,
          4.85 + 0.431 * cos(t) - 1.033 * winner + 0.182 * payout,
          distance,
        ),
        V(0.264 * (1 - winner), 3.853 + 0.3 * opening - 1.615 * winner + 0.429 * payout, 4.17),
        65.941 + 2.079 * impact,
        0.047 * (1 - opening) + 0.057 * sin(t * 2) * winner + 0.024 * impact,
        1,
      );
    } else {
      const go = step(t, 20.947, 23.581);
      arm.rotation.z = 1.525;
      toll.position.set(0, 0, 1.48);
      two.visible = false;
      drive(t, 0, 4.61 + go * 7.893, -0.33 + 0.675 * go, 0.974, 0.931, 0.313 * sin(5 * t));
      ride(t);
      float(t, -1.89 + go * 0.648, 3.924, 1 + go * 5.88, 1.291);
      aim(
        V(-2.611 + 5.351 * go, 2.969 - 0.65 * go, 11.73 + go * 5.98),
        V(0, 1.578 + 0.577 * go, 4.73 + 7.897 * go),
        64.84,
        -0.09 + 0.178 * go,
        1,
      );
    }
    motes(t, false);
    R.render(scene, cam);
    if (output) return R.domElement.toDataURL('image/jpeg', 0.965);
  };
}
