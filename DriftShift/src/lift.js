// Floor 11 • The leaking balloon. The driver has an unusual repair kit.
import { coast } from './coast.js';
import { streamers } from './pig.js';
import { inflated, leakAt } from './arcade_motion.js';
const { cos, sin, PI } = Math;
export function createLift(o) {
  const { R, cam, scene, group, V, box, ball, line, bake, glow, aim, sat, step, bounce, hero, white } = o;
  const { orbs, drive, pilot } = coast(o);
  const confetti = streamers(o, 175);
  // Wind slips over the car. White cartoon gusts come from one puncture.
  const wind = Array.from({ length: 26 }, (_, i) => {
    const g = group(scene);
    box(g, 0, 0, 0, 0.022, 0.49 + (i % 7) * 0.15, 0.019, 0xefffff, 0, 0.1, 0.79);
    return bake(g);
  });
  const air = Array.from({ length: 12 }, (_, i) => {
    const g = group(scene);
    ball(g, 0, 0, -0.013, 0.16, 0.22, 0.157, 0x156cce, 0.14, 0.164, 12);
    ball(g, 0, 0.017, 0.065, 0.132, 0.187, 0.153, 0xf5ffff, 0.22, 0.993, 12);
    return bake(g);
  });
  const target = group(orbs[0].g, -0.819, -0.911, 1.026);
  ball(target, 0, 0, 0, 0.088, 0.083, 0.061, 0x410a22, 0.22, 0.03);
  bake(target);
  const gum = 0xff46aa,
    patch = group(target);
  for (let k = 0; k < 8; k++) {
    let a = (k * 2 * PI) / 8,
      s = 0.181 + 0.036 * sin(1.59 * k);
    ball(patch, 0.26 * cos(a), 0.292 * sin(a), 0.112, s, s * 0.86, 0.127, gum, 0.493, 0.224, 12);
  }
  ball(patch, 0, 0, 0.174, 0.339, 0.339, 0.209, 0xff65b6, 0.59, 0.22, 22);
  ball(patch, -0.083, 0.112, 0.342, 0.083, 0.046, 0.039, 0xffdcf6, 0.38, 0.82, 12);
  bake(patch);
  const wad = group(scene);
  ball(wad, 0, 0, 0, 0.301, 0.359, 0.308, gum, 0.616, 0.14);
  bake(wad);
  const bubble = group(pilot.g, 0, -0.418, 1.1);
  ball(bubble, 0, 0, 0, 1, 1, 1, 0xff4baf, 0.519, 0.396, 32);
  ball(bubble, -0.443, 0.41, 0.763, 0.196, 0.137, 0.067, 0xffdbff, 0.52, 0.79, 16).rotation.set(
    -0.51,
    -0.47,
    0.349,
  );
  ball(bubble, -0.227, 0.61, 0.774, 0.064, 0.057, 0.032, white, 0.43, 0.814, 8);
  bake(bubble);
  const burst = Array.from({ length: 17 }, (_, i) => {
    const g = group(pilot.g);
    ball(g, 0, 0, 0, 0.166, 0.216, 0.127, gum, 0.49, 0.517, 12);
    return bake(g);
  });
  const fleck = group(pilot.g);
  for (let i = 0; i < 5; i++) {
    ball(
      fleck,
      0.33 * sin(i * 1.17),
      -0.193 + 0.24 * cos(i * 1.17),
      1.412,
      0.187,
      0.134,
      0.078,
      gum,
      0.56,
      0.47,
      13,
    );
  }
  bake(fleck);
  return function frame(t, output = true) {
    const repair = step(t, 18.45, 18.784),
      up = step(t, 18.84, 23.812);
    const drop = step(t, 0, 2.899),
      y = 14.52 - 9.17 * drop - 0.666 * t + 0.28 * cos(t * 2.479) + 14.886 * up,
      x = 0.851 * sin(t * 0.718);
    const tilt = 0.197 * sin(t * 1.739) * (1 - up);
    drive(t, x, y, 0, 0.171 * sin(t * 2.391), 0.559, 0.886, 0.14);
    pilot.pose(
      t,
      0.104 * sin(t * 3.86),
      0.066 * cos(t * 4.43),
      Math.pow(0.5 + 0.5 * cos(t * 2.76 + 1.6), 62),
    );
    hero.g.rotation.set(-0.124 + 0.093 * cos(t * 2.647), 0.213 * cos(1.743 * t), tilt);
    hero.g.updateMatrixWorld(true);
    orbs.forEach(({ g, tie, m }, i) => {
      const lift = i === 1 ? 0.891 : 0.014;
      const size = inflated(t, i);
      g.position.set(
        x + (i - 1) * 3.212 + 0.114 * sin(t * 2 + i),
        y + 7.08 + lift + 0.298 * sin(t * 2.518 + i * 1.79),
        -0.65 + 0.15 * cos(i + t),
      );
      m.scale.setScalar(0.85 + 0.213 * bounce(t - 11.074 - 0.601 * i, 4));
      const anchor = hero.g.localToWorld(V((i - 1) * 0.84, 1.971, -0.453));
      tie(anchor, size);
    });
    const leak = target.getWorldPosition(V());
    const last = leakAt.filter((at) => t >= at).at(-1) ?? -2;
    air.forEach((g, i) => {
      const f = sat((t - last - 0.024 * i) / 0.594);
      g.visible = f > 0 && f < 1;
      g.position
        .copy(leak)
        .add(
          V(
            (0.638 + 0.443 * sin(i * 65)) * f,
            -2.61 * f + 0.266 * sin(i + 8 * f) * f,
            1.268 * f + 0.19 * cos(i),
          ),
        );
      g.rotation.z = 0.211 + 0.111 * sin(i + t);
      g.scale.setScalar(0.06 + Math.pow(sin(PI * f), 0.673) * (1.294 + 0.518 * cos(i * 2)));
    });
    wind.forEach((g, i) => {
      const speed = t < 2.2 ? 6.394 : 1.757;
      const f = (t * speed + i * 23.11) % 16;
      g.visible = t < 16.04 && f > 0.1;
      g.position.set(
        x + (i % 2 ? 1 : -1) * (3.769 + 0.78 * sin(46 * i) + 0.81 * cos(i)),
        y - 3 + f,
        1.7 * sin(i * 2.93),
      );
      g.scale.y = 0.379 + 0.74 * (1 - drop);
    });
    const toss = step(t, 17.721, 18.552);
    wad.visible = toss > 0 && toss < 1;
    wad.position.set(x, y + 2.446, 1.684).lerp(leak, toss);
    wad.position.y += 1.956 * sin(toss * PI);
    patch.visible = t >= 18.545;
    patch.scale.setScalar(0.224 + repair + 0.267 * bounce(t - 18.653, 6));
    const pop = step(t, 21.34, 22.753),
      burstTime = t - 22.831;
    bubble.visible = t >= 21.34 && burstTime < 0;
    bubble.scale.setScalar(0.032 + 1.182 * pop);
    bubble.position.z = 1.415 + 0.824 * pop;
    burst.forEach((g, i) => {
      const u = sat(burstTime / 0.642),
        a = (i * 2 * PI) / 17;
      g.visible = u > 0 && u < 1;
      g.position.set(
        (0.38 + 2.813 * u) * sin(a),
        -0.206 + (0.411 + 2.894 * u) * cos(a) - 2.087 * u * u,
        1.797 + 0.835 * u * cos(i),
      );
      g.scale.setScalar(1 - u);
    });
    fleck.visible = burstTime >= 0;
    confetti(t - 19.257, x, y + 2.8, 0.2, 0.808);
    if (t < 1.959) {
      const k = step(t, 0, 1.971);
      aim(
        V(x + 2.24 - 4.628 * k, y + 4.619 - 2.962 * k, 6.91 + 0.628 * k),
        V(x, y + 1.516, 0),
        62.94,
        0.152 - 0.233 * k,
        1,
      );
    } else if (t < 16.073) {
      const k = step(t, 1.959, 3.08),
        bob = 0.391 * sin(t * 1.22);
      aim(
        V(
          x + 0.297 + 1.681 * (1 - k) + 0.38 * sin(t * 0.71),
          y + 6.156 + 1.45 * cos(t * 0.62),
          12.716 + 3.567 * k + bob,
        ),
        V(x + 0.046, y + 4.31 + 0.092 * sin(t * 2), 0),
        65.853,
        0.086 * (1 - k) + 0.021 * sin(t * 1.231),
        1,
      );
    } else if (t < 19.35) {
      const k = step(t, 16.073, 17.084),
        impact = bounce(t - 18.55, 7);
      const center = orbs[0].g.position.clone();
      const focus = V(x, y + 4.36, 0).lerp(center, k);
      focus.y -= 0.53 * k;
      aim(
        V(focus.x + 1.307 * k, focus.y + 0.681, 16.02 - 10.594 * k),
        focus,
        64.121 + impact * 4.2,
        -0.067 * k,
        1,
      );
    } else if (t < 21.189) {
      aim(V(x + 2.304, y + 2.921, 15.619), V(x, y + 4.366, 0), 65.921, 0.079, 1);
    } else {
      const k = step(t, 21.189, 22.653);
      aim(
        V(x + 0.737 - 1.42 * k, y + 2.986, 5.84 - 1.222 * k),
        V(x, y + 2.07, 0.371),
        60.931 + 0.054 * sin(t * 6),
        -0.063 + 0.132 * k,
        1,
      );
    }
    o.motes(t, false);
    R.render(scene, cam);
    if (output) return R.domElement.toDataURL('image/jpeg', 0.965);
  };
}
