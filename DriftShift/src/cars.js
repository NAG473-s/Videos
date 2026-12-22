import { raceFloor } from './race_floor.js';
const { PI, sin, cos, abs, min, max } = Math;
const lanes = [-6, 0, 6],
  real = 2,
  tone = [0xff5982, 0xffc33f, 0x24ecd5];
const tau = 2 * PI;
export function createRace(o) {
  const {
    T,
    scene,
    R,
    cam,
    group,
    box,
    ball,
    line,
    rod,
    ring,
    cyl,
    words,
    glow,
    shadow,
    bake,
    aim,
    view,
    at,
    V,
    car,
    rally,
    hero,
    ghost,
    lobby,
    garage,
    forest,
    bolt,
    impact,
    crew,
    bubbles,
    motes,
    light,
    roadLight,
    step,
    mix,
    sat,
    bounce,
    jolt,
    black,
    gold,
    steel,
    white,
    ice,
    red,
    navy,
    brass,
  } = o;
  roadLight();
  scene.background = o.col(0x151538);
  light.haze.value.set(0.103, 0.097, 0.241);
  light.mist.value = 0.013;
  light.sun.value.set(1, 0.937, 0.849);
  for (const g of [lobby, garage, forest, bolt, impact, bubbles, ...crew.map((b) => b.g)]) g.visible = false;
  const floor = raceFloor(o);
  const plum = 0x291543,
    trim = 0xffce73,
    aqua = 0x5affea,
    orchid = 0xea4db9;
  // A vaulted arcade with brass ribs, alternating lamps and chased neon arrows.
  const walls = group(scene);
  for (const s of [-1, 1]) {
    box(walls, s * 11.9, 6, 0, 0.7, 16, 172, 0x241439, 0, 0.12);
    for (const y of [0.23, 0.91, 4.9, 6.3, 9.3]) {
      box(walls, s * 10.99, y, 0, 0.58, 0.48, 172, navy, 0, 0.62);
      box(walls, s * 10.66, y, 0, 0.14, 0.105, 172, y > 5 ? orchid : trim, 0, 0.28, 0.96);
    }
    box(walls, s * 10.3, 0.14, 0, 0.8, 0.28, 172, brass);
  }
  bake(walls);
  const vault = group(scene);
  for (const s of [-1, 1]) {
    const p = group(vault);
    box(p, s * 10.68, 5.63, 0, 1.13, 11.27, 0.776, plum, 0.12, 0.48);
    box(p, s * 10.06, 5.5, 0, 0.126, 10.6, 0.19, trim, 0.05, 0.45, 0.53);
    for (const y of [0.6, 1.2, 5.21, 5.46, 8.52])
      box(p, s * 10.69, y, 0, 1.78, 0.179, 1.22, gold, 0.036, 0.65);
    box(p, s * 10.17, 3.8, 0, 0.781, 1.674, 0.92, 0xffae51, 0.12, 0.17, 1.34);
    glow(p, s * 9.67, 3.8, 0, 6, 0xff783a, 0.583);
    for (let i = 0; i < 3; i++) {
      const z = 2.3 + i * 1.37;
      for (let d of [-1, 1]) {
        box(
          p,
          10.81 * s,
          3.14 + 0.564 * d,
          z,
          0.19,
          1.47,
          0.292,
          i === 0 ? 0xffba70 : ice,
          0.03,
          0.24,
          0.94,
        ).rotation.x = -d * 0.656;
      }
    }
    box(p, 10.982 * s, 7.522, 4, 0.136, 1.712, 6.58, 0x194462);
    for (let j = 0; j < 7; j++) box(p, 10.81 * s, 7.522, 1.13 + j * 0.95, 0.106, 1.75, 0.073, brass);
    box(p, s * 10.149, 0.397, 4, 0.72, 0.554, 7.9, navy, 0.051, 0.23);
    for (let j = 0; j < 7; j++)
      box(p, 9.734 * s, 0.414, 0.67 + j * 1.112, 0.1, 0.277, 0.653, j % 2 ? white : ice, 0.014, 0.1, 1.14);
    bake(p);
  }
  const spans = Array.from({ length: 18 }, (_, i) => {
    if (!i) return vault;
    const arch = vault.clone();
    scene.add(arch);
    return arch;
  });
  const canopy = group(scene);
  box(canopy, 0, 13.18, 0, 23.5, 0.4, 172, 0x151437, 0, 0.14);
  for (const x of [-8, -5.34, -3.6, 3.6, 5.34, 8]) {
    box(canopy, x, 12.78, 0, 0.267, 0.435, 172, brass);
    box(canopy, x, 12.532, 0, 0.09, 0.064, 172, abs(x) < 4 ? 0xfc89c4 : gold, 0, 0.34, 0.92);
  }
  bake(canopy);
  const ceiling = group(scene);
  box(ceiling, 0, 12.393, 0, 12.51, 0.323, 0.636, navy);
  box(ceiling, 0, 12.161, 0.04, 12.51, 0.158, 0.149, orchid, 0, 0.22, 0.93);
  for (const s of [-1, 1]) {
    box(ceiling, 8.38 * s, 10.621, 0, 5.63, 0.65, 0.79, steel, 0.11, 0.44).rotation.z = -s * 0.674;
    box(ceiling, 8.31 * s, 10.03, 0, 5.61, 0.14, 0.16, orchid, 0, 0.28, 1).rotation.z = -s * 0.674;
    box(ceiling, s * 3.93, 12.021, 3, 0.113, 0.091, 3.779, aqua, 0, 0.29, 1.176);
  }
  box(ceiling, 0, 12.136, 4, 2.426, 0.434, 2.426, brass, 0.077, 0.329).rotation.y = 0.7854;
  box(ceiling, 0, 11.876, 4, 2.171, 0.119, 2.171, 0x584273, 0, 0.51).rotation.y = 0.7854;
  box(ceiling, 0, 11.749, 4, 1.43, 0.17, 1.43, trim, 0, 0.149, 1.32).rotation.y = 0.7854;
  bake(ceiling);
  const roofs = spans.map(() => {
    const panel = ceiling.clone();
    canopy.add(panel);
    return panel;
  });
  ceiling.visible = false;
  const end = group(scene, 0, 0, -76);
  box(end, 0, 6, 0, 24, 16, 0.22, plum);
  for (const x of lanes) {
    box(end, x, 3, 0.5, 5.334, 6, 0.487, steel);
    box(end, x, 2.65, 0.9, 4.569, 5.3, 0.51, black);
    box(end, x, 5.47, 1.25, 4.669, 0.23, 0.16, tone[x / 6 + 1], 0, 0.43, 1);
    glow(end, x, 3, 1.59, 14, tone[x / 6 + 1], 0.42);
  }
  bake(end);
  const banner = group(scene, 0, 5.54, -8);
  box(banner, 0, 0, 0, 10.91, 2.015, 0.412, brass, 0.162, 0.64);
  box(banner, 0, 0, 0.19, 10.66, 1.79, 0.187, black, 0.084);
  words(banner, 'FLOOR   03', 0, 0, 0.305, 6.758, 1.622, '#fff6d9');
  for (const s of [-1, 1]) {
    box(banner, 4.379 * s, 0, 0.31, 0.663, 0.663, 0.057, gold, 0.023, 0.34, 0.92).rotation.z = PI / 4;
    box(banner, 0, 0.872 * s, 0.257, 10.4, 0.069, 0.113, trim, 0, 0.39, 1);
    box(banner, 7.93 * s, 0, 0, 5.4, 0.278, 0.27, gold);
  }
  bake(banner);
  // One independent driver rig for each optical double. Its wheel and gloves
  // are a single articulated assembly which can travel away from the car.
  function driver(parent) {
    const g = group(parent),
      head = ghost.head.clone();
    g.add(head);
    head.position.set(0, 0, 0);
    cyl(g, 0, -0.939, 0, 0.55, 1.074, 0x0d88b0, 0.383, 0.268, 0.314);
    for (const s of [-1, 1]) {
      ball(g, 0.487 * s, -0.534, 0.011, 0.233, 0.119, 0.23, gold, 0.631);
      for (let i = 0; i < 3; i++)
        ball(g, 0.148 * s, -0.624 - i * 0.213, 0.476 - i * 0.041, 0.053, 0.064, 0.053, gold, 0.74);
    }
    const wheel = group(g, 0, -0.946, 0.76);
    ring(wheel, 0, 0, 0, 0.623, 0.089, 0x0d1126, 0.59);
    ring(wheel, 0, 0, 0, 0.64, 0.024, trim, 0.71);
    for (let i = 0; i < 3; i++) {
      const a = (i * tau) / 3;
      rod(wheel, V(0, 0, 0), V(0.579 * sin(a), -0.579 * cos(a), 0), 0.079, steel, 0.74);
    }
    cyl(wheel, 0, 0, 0.044, 0.222, 0.175, gold, 0.74).rotation.x = PI / 2;
    cyl(wheel, 0, 0, 0.137, 0.188, 0.041, red, 0.26).rotation.x = PI / 2;
    words(wheel, '47', 0, 0.002, 0.166, 0.296, 0.302);
    box(wheel, 0, 0.623, 0, 0.129, 0.19, 0.175, trim, 0.033, 0.69);
    const arms = [-1, 1].map((s) => {
      ball(wheel, s * 0.588, 0.156, 0.016, 0.151, 0.189, 0.174, 0x55ffed, 0.41, 0.42);
      for (let i = -1; i <= 1; i++)
        ball(
          wheel,
          s * (0.554 - i * 0.029),
          0.141 + i * 0.085,
          0.132,
          0.113,
          0.057,
          0.089,
          0x47eedc,
          0.39,
          0.45,
        );
      ball(wheel, s * 0.479, 0.239, 0.062, 0.083, 0.101, 0.121, 0x64ffed, 0.49, 0.43);
      const upper = group(g),
        lower = group(g);
      cyl(upper, 0, 0.5, 0, 0.148, 1, 0x168bab, 0.3, 0.28, 0.164);
      ball(lower, 0, 0, 0, 0.151, 0.153, 0.151, 0x148ba4, 0.26, 0.28);
      cyl(lower, 0, 0.5, 0, 0.135, 1, 0x1dbdc1, 0.536, 0.251, 0.151);
      cyl(lower, 0, 0.778, 0, 0.156, 0.132, gold, 0.66);
      bake(upper);
      bake(lower);
      return { upper, lower, s };
    });
    bake(g);
    bake(wheel);
    const tail = group(g, 0, -1.433, 0);
    for (let j = 0; j < 7; j++)
      ball(
        tail,
        0.034 * j,
        -0.076 * j,
        -0.067 * j,
        0.342 - 0.039 * j,
        0.206,
        0.36 - 0.042 * j,
        0x21cfc5,
        0.17,
        0.69,
      );
    bake(tail);
    glow(tail, 0, -0.171, -0.179, 3, 0x18ebeb, 0.48);
    glow(g, 0, 0.02, -0.691, 3.81, 0x22fefe, 0.366);
    function bone(part, u, v) {
      part.position.copy(u);
      const dir = v.clone().sub(u);
      part.scale.y = dir.length();
      part.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
    }
    return (t, i, flight) => {
      const k = step(flight, 0, 0.72),
        swing = t * 4.2 + i * 0.951;
      g.position.set(
        0.079 * sin(swing) + k * 0.732 * sin(flight * 4.5),
        2.968 + 0.048 * cos(6 * t) + k * (0.83 + 0.337 * sin(flight * 5)),
        0.023 + flight * 5.421,
      );
      g.scale.setScalar(0.889 + k * 0.218);
      g.rotation.set(
        0.062 + 0.13 * sin(flight * 6),
        0.142 * sin(3.2 * t + i),
        0.085 * cos(swing) + 0.21 * k * cos(4 * flight),
      );
      head.rotation.set(0.053 + 0.054 * cos(swing), 0.085 * sin(t * 4.7), 0.125 * sin(5 * t + i));
      tail.visible = k > 0.05;
      wheel.rotation.z = 0.208 * sin(swing) + k * 0.544 * sin(flight * 9);
      wheel.position.y = -0.936 + 0.049 * cos(swing) + 0.05 * k;
      for (const { upper, lower, s } of arms) {
        const wrist = V(s * 0.588, 0.156, 0)
          .applyQuaternion(wheel.quaternion)
          .add(wheel.position);
        const elbow = V(s * 0.776, -0.996 + 0.38 * (wrist.y + 0.914), 0.252);
        bone(upper, V(s * 0.464, -0.55, 0.026), elbow);
        bone(lower, elbow, wrist);
      }
    };
  }
  const fleet = [rally(), hero, rally()];
  const drivers = fleet.map((q) => driver(q.g));
  // Lane labels face the lens, moving with the car without covering its wake.
  const markers = lanes.map((x, i) => {
    const g = group(scene);
    cyl(g, 0, 0, 0, 1.121, 0.206, black, 0.33).rotation.x = PI / 2;
    ring(g, 0, 0, 0.135, 0.994, 0.081, tone[i], 0.5, 0.87);
    words(g, 'ABC'[i], 0, 0.036, 0.16, 1.573, 1.997, '#fffaf0');
    bake(g);
    const flash = glow(g, 0, 0, 0.119, 5.384, tone[i], 0.41);
    return { g, flash };
  });
  const gates = group(scene),
    bar = group(gates, 0, 0, 0);
  for (const s of [-1, 1]) {
    let post = group(gates, 3.019 * s, 0, 0);
    box(post, 0, 2.77, 0, 0.492, 5.54, 0.847, navy, 0.093, 0.642);
    box(post, 0, 2.71, 0.454, 0.287, 4.963, 0.097, trim, 0.02, 0.58);
    box(post, 0, 0.752, 0, 0.735, 1.504, 1.063, black, 0.119, 0.45);
    for (let i = 0; i < 4; i++)
      box(post, 0, 0.304 + i * 0.296, 0.546, 0.575, 0.136, 0.059, 0xffcb29, 0.02, 0.39, 0.66);
    box(post, 0, 5.439, 0, 0.865, 0.345, 1.13, gold, 0.058, 0.53);
    cyl(post, 0, 5.854, 0, 0.287, 0.532, red, 0.422, 0.893);
    glow(post, 0, 5.881, 0.133, 2.613, red, 0.511);
    bake(post);
  }
  box(bar, 0, 0, 0, 5.939, 0.664, 0.236, white, 0.098, 0.47);
  for (let i = -5; i <= 5; i++)
    box(bar, i * 0.524, 0, 0.121, 0.254, 0.651, 0.044, red, 0.012, 0.34, 0.58).rotation.z = -0.41;
  for (const s of [-1, 1]) box(bar, 0, 0.36 * s, 0, 5.9, 0.091, 0.276, black, 0.031, 0.45);
  cyl(bar, 0, 0, 0.187, 0.957, 0.145, white, 0.5, 0.5, 0.957, 8).rotation.set(PI / 2, PI / 8, 0, 'XYZ');
  cyl(bar, 0, 0, 0.267, 0.868, 0.121, 0xd7162e, 0.34, 0.81, 0.868, 8).rotation.set(PI / 2, PI / 8, 0, 'XYZ');
  words(bar, 'STOP', 0, 0.02, 0.339, 1.45, 0.812, '#ffffff');
  for (const s of [-1, 1]) {
    box(bar, s * 2.844, 0, 0.011, 0.451, 0.995, 0.879, steel, 0.052, 0.77);
    box(bar, s * 2.844, 0, 0.473, 0.316, 0.538, 0.078, red, 0, 0.42, 1.11);
    glow(bar, s * 2.844, 0, 0.583, 2.11, red, 0.475);
  }
  bake(bar);
  const portal = lanes.map((x, i) => {
    const g = group(scene, x, 1.58, 0),
      inner = group(g);
    ring(inner, 0, 0, 0, 3.141, 0.089, aqua, 0.23, 1.29);
    ring(inner, 0, 0, 0, 3.372, 0.033, ice, 0.13, 1.1);
    for (let j = 0; j < 21; j++) {
      const angle = (tau * j) / 21;
      box(
        inner,
        3.57 * sin(angle),
        3.57 * cos(angle),
        0,
        0.136,
        j % 3 ? 0.213 : 0.617,
        0.071,
        j % 3 ? white : ice,
        0,
        0.173,
        1,
      ).rotation.z = -angle;
    }
    bake(inner);
    const burst = glow(g, 0, 0, 0.384, 16, 0x49fffd, 0.9);
    return { g, inner, burst };
  });
  const shine = group(scene);
  for (let j = 0; j < 12; j++) {
    const star = group(shine);
    for (let v = 0; v < 2; v++)
      box(star, 0, 0, 0, 0.063, 0.563, 0.052, 0xfffffb, 0, 0.24, 1.6).rotation.z = (v * PI) / 2;
    bake(star);
    glow(star, 0, 0, 0.039, 1.165, aqua, 0.513);
  }
  const plumes = group(scene);
  // Brake smoke and flecks swept up by the two spinning heads.
  const particles = Array.from({ length: 78 }, (_, i) => {
    const dot = ball(plumes, 0, 0, 0, 1, 1, 1, i % 3 ? 0xfff0d7 : 0xffb06c, 0.25, 0.37, 6);
    // Each puff is a stand-alone mesh so it can expand and decelerate.
    const wrap = group(plumes);
    wrap.add(dot);
    bake(wrap);
    return wrap;
  });
  function shoot(t, output = true) {
    const pre = t < 1.692,
      gateShot = t >= 3.29 && t < 5.108,
      reveal = step(t, 13.43, 14.18);
    const slowing = step(t, 17.92, 19.86),
      speed = 1 - slowing,
      after = max(0, t - 21.87);
    const brake = sat((t - 17.92) / 1.94);
    const travel = 12.8 * (min(t, 17.92) + 1.94 * (brake - brake ** 3 + 0.5 * brake ** 4));
    const remaining = 12.8 * 18.89 - travel;
    const active = step(t, 5.5, 6.45) * (1 - step(t, 13.08, 14.4));
    const trail = step(t, 6.725, 7.625),
      pop = step(t, 1.72, 2.292);
    const time = t * 2.711;
    light.clock.value = t;
    light.mist.value = gateShot
      ? 0.024
      : 0.009 + 0.01 * (1 - step(t, 1.56, 2.672)) + 0.008 * step(t, 14, 15.2);
    banner.visible = t > 1.683 && t < 3.274;
    banner.position.set(0, 6.821, -11.3 + 2 * t);
    spans.forEach(
      (g, i) => (roofs[i].position.z = g.position.z = (i - 10) * 8 + (gateShot ? 0 : travel % 8)),
    );
    gates.visible = gateShot || t >= 17.727;
    gates.position.set(6, 0, gateShot ? 0 : 3.027 + remaining);
    bar.position.y = gateShot
      ? 1.6 + step(t, 3.782, 4.993) * 3.31
      : 4.913 - 4.016 * step(t, 18.09, 18.78) + 0.17 * abs(bounce(t - 18.78, 7));
    const wiggle = (t) => 1.197 * sin(t * 2.234) + 0.554 * cos(t * 3.1);
    const front = active * wiggle(t + 2.737 * real);
    floor(gateShot ? 0 : travel, 6, front + 0.16, trail);
    for (let i = 0; i < 3; i++) {
      const q = fleet[i],
        x = lanes[i],
        z = active * wiggle(t + 2.737 * i),
        fake = i !== real;
      const vanish = fake ? step(t, 13.67, 14.075) : 0;
      const phase = t + 0.331 * i;
      car(
        travel / 12.8,
        x,
        z,
        pre ? -0.372 + 0.251 * step(t, 0, 1.681) : 0.017 * cos(time + i) * active,
        speed,
        1,
        0,
        pre ? 0.41 : 0.036 * sin(phase * 6.8),
        q,
      );
      q.g.visible = !gateShot && (pre ? i === 1 : vanish < 1);
      const appear = pre ? 1 : max(0.002, pop);
      q.g.scale.setScalar(appear * (1 - 0.999 * vanish));
      q.body.rotation.x = 0.095 * sin(PI * brake) + 0.061 * bounce(t - 19.862, 6.8);
      q.brushes.forEach(({ s, brush }) => (brush.rotation.y = s * (3.46 * travel + min(t, 20.06) * 2)));
      drivers[i](t, i, after);
      const { g, inner, burst } = portal[i];
      const ct = fake && t > 13 ? t - 13.53 : t - 1.42;
      g.visible = ct > 0 && ct < 0.986;
      if (g.visible) {
        const d = ct / 0.986;
        g.position.z = z + 2.418;
        inner.scale.setScalar(0.246 + 1.01 * sin(PI * d));
        inner.rotation.z = d * 3.65;
        burst.material.opacity = 0.93 * sin(PI * d) ** 2;
      }
    }
    shine.visible = t >= 7.48 && t < 17.726;
    shine.children.forEach((s, i) => {
      const progress = (travel * 0.173 + i * 0.3178) % 1;
      s.position.set(6 + (i % 2 ? 1 : -1) * 1.83 + 0.512 * sin(i * 354), 0.093, front - 1 - progress * 10);
      s.scale.setScalar(0.067 + abs(sin(t * 4.74 + i * 6.937)) ** 7);
      s.rotation.set(-PI / 2, 0, t * 1.724);
    });
    plumes.visible = (t >= 14.565 && t < 17.73) || (t >= 18.606 && t < 20.654);
    if (plumes.visible)
      particles.forEach((s, i) => {
        const smoke = t >= 18,
          sign = i % 2 ? 1 : -1;
        const d = (t * (smoke ? 1.318 : 1.946) + i * 0.38196) % 1;
        const scatter = cos(1.498 * i);
        s.position.set(
          6 + sign * (smoke ? 1.141 + 0.816 * d : 1.89 + 0.65 * scatter + 0.492 * d),
          0.217 + d * (smoke ? 1.291 : 0.96) * (0.71 + 0.297 * cos(i * 5)),
          (smoke ? 1.454 : -0.419) - d * 3.5 + d * scatter,
        );
        const size =
          (smoke ? 0.316 : 0.055) *
          sin(PI * d) *
          (0.886 + 0.47 * sin(i * 28.3)) *
          (smoke ? 1 - step(t, 19.73, 20.613) : 1);
        s.scale.set(size, 0.858 * size, 1.31 * size);
      });
    // Tracking shots, then an overhead view long enough to compare the trails.
    if (pre) {
      const k = step(t, 0.214, 1.799);
      view(
        hero.g,
        [1.149 - k * 1.946, 3.082 - k * 0.864, 2.895 + 5.156 * k],
        [0, 2.69 - 0.912 * k, 0.298],
        48 + k * 16,
        -0.079 + 0.123 * k,
        1,
      );
    } else if (t < 3.29) {
      const k = step(t, 1.684, 3.4);
      aim(
        V(0.544 * sin(4 * t), 4.813 + k * 4, 11.575 + 15.93 * step(t, 1.684, 2.506)),
        V(0, 1.79, -0.261),
        64,
        0.078 * (1 - k),
        1,
      );
    } else if (gateShot) {
      const k = step(t, 3.29, 5.108);
      aim(
        V(8.09 - k * 2.695, 1.047 + k * 1.067, 5.86 + 4.872 * k),
        V(6, bar.position.y - 0.124, 0),
        68,
        -0.08 + 0.11 * k,
        1,
      );
    } else if (t < 14.785) {
      const k = step(t, 5.202, 7.791);
      const push = step(t, 13.469, 14.721);
      const angle = 0.106 + 1.034 * k + 0.154 * sin((t - 7.7) * 0.786) * k - 0.399 * push;
      const d = 29.34 - 1.204 * k + 0.669 * cos(1.631 * t) * k - 15.215 * push;
      const target = V(0.343 + 5.657 * push, 0.839 + 0.239 * (1 - k), -0.669 * k + 0.556 * push);
      aim(
        target.clone().add(V(1.081 * cos(t * 1.991) * (1 - k), d * sin(angle), d * cos(angle))),
        target,
        65,
        0.036 * (1 - k),
        1,
      );
    } else if (t < 16.101) {
      const k = step(t, 14.785, 16.101);
      aim(
        V(9.936 - 0.315 * k, 1.523 + k * 2.239, -2.945 - 0.845 * k),
        V(7.694, 0.52, -0.527 - k * 0.721),
        63,
        -0.134 + 0.106 * k,
        1,
      );
    } else if (t < 17.727) {
      const k = step(t, 16.101, 17.727);
      aim(V(6.34 - k * 0.684, 12.25 + 3.685 * k, 2.162), V(6, 0.261, -2.732), 59, 0.037 - 0.062 * k, 1);
    } else if (t < 19.941) {
      const k = step(t, 17.727, 19.907);
      const shake = jolt(t - 18.78, 6);
      aim(
        V(6 + 1.189 * cos(t * 2), 3.99 - 1.917 * k + shake * 0.132, 9.473 + remaining * 0.906),
        V(6, 1.9 - 0.406 * k, 1.92 + remaining * 0.354),
        66,
        -0.082 + 0.109 * k + 0.026 * shake,
        1,
      );
    } else if (t < 22.02) {
      const k = step(t, 19.94, 22.09);
      aim(
        V(8.69 - 4.21 * k, 2.153 + 1.127 * k, 9.776 - 0.68 * k),
        V(6, 1.804, 1.715),
        66,
        -0.071 + 0.117 * k,
        1,
      );
    } else {
      const k = step(t, 22.04, 23.468),
        z = 5.421 * after;
      const zoom = step(t, 23.62, 24.45) - 0.61 * step(t, 25.09, 26.35);
      aim(
        V(
          6.196 + 0.641 * sin(4.5 * after),
          3.604 + 0.214 * sin(after * 5) - 0.699 * zoom,
          9.636 + z - 5.15 * k - 0.903 * zoom,
        ),
        V(6 + 0.694 * sin(4.5 * after), 2.64 + 0.663 * k + 0.343 * sin(after * 5) - 0.214 * zoom, z + 0.388),
        61,
        0.064 * cos(6 * after),
        1,
      );
    }
    markers.forEach(({ g, flash }, i) => {
      const fade =
        step(t, 6.47 + 0.093 * i, 6.77 + 0.093 * i) *
        (1 - step(t, 13.474 + (i === real ? 0.746 : 0), 13.808 + (i === real ? 0.753 : 0)));
      const highlight =
        step(t, 6.888 + 0.41 * i, 7.04 + 0.41 * i) * (1 - step(t, 7.175 + 0.41 * i, 7.32 + 0.41 * i)) +
        (i === real ? reveal : 0);
      g.visible = fade > 0;
      g.position.set(lanes[i], 1.514, 6.03);
      g.quaternion.copy(cam.quaternion);
      g.scale.setScalar((1.21 + 0.182 * highlight) * max(0.001, fade));
      flash.material.opacity = 0.088 + highlight * 0.39;
    });
    // Keep the tracking camera clear of the roof as it rises over the lanes.
    canopy.position.y = max(0, cam.position.y - 10.77 + 3.46 * step(cam.position.x, 2.7, 5));
    canopy.visible = cam.position.y < 21;
    motes(t, false);
    R.render(scene, cam);
    if (output) return R.domElement.toDataURL('image/jpeg', 0.965);
  }
  return shoot;
}
