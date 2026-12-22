// Floor 02. Each shuffle exchanges two adjacent desk bells on separate arcs.
import moves from './bell_moves.json' with { type: 'json' };
const { sin, cos, abs, min, max, PI: p } = Math,
  tau = p * 2;
const spacing = 2.15;
export function location(id, t) {
  let slot = id;
  for (const [at, a, b, d] of moves) {
    if (t < at) break;
    if (slot !== a && slot !== b) continue;
    const to = slot === a ? b : a;
    if (t < at + d) {
      const x = (t - at) / d;
      const f = 0.28 * x + 0.72 * x * x * (3 - 2 * x);
      const angle = p * f;
      return [
        spacing * (slot - 1 + (to - slot) * (1 - cos(angle)) * 0.5),
        (slot === a ? 1 : -1) * 1.46 * sin(angle),
        sin(angle) * 0.038 * (to - slot),
      ];
    }
    slot = to;
  }
  return [spacing * (slot - 1), 0, 0];
}
export function createBellGame(o) {
  const {
    T,
    R,
    w,
    h,
    cam,
    scene,
    V,
    group,
    box,
    ball,
    ring,
    cyl,
    rod,
    words,
    bake,
    glow,
    shadow,
    mesh,
    aim,
    view,
    at,
    lobby,
    garage,
    forest,
    ghost,
    hero,
    bolt,
    impact,
    crew,
    bubbles,
    foam,
    motes,
    car,
    track,
    light,
    roadLight,
    doors,
    step,
    sat,
    mix,
    bounce,
    jolt,
    gold,
    brass,
    navy,
    black,
    red,
    ice,
    white,
    deep,
    col,
    steel,
  } = o;
  const trim = 0xffce67,
    metal = 0xe99126;
  roadLight();
  light.mist.value = 0.032;
  garage.visible = forest.visible = ghost.g.visible = bolt.visible = impact.visible = false;
  crew.forEach((b) => (b.g.visible = false));
  const desk = group(lobby, 0, 2, 0);
  const felt = group(desk);
  box(felt, 0, -1.147, 0, 7.428, 2.104, 5.51, 0x23122b, 0.135);
  box(felt, 0, -0.243, 0, 7.61, 0.456, 5.704, 0x933a1f, 0.14, 0.53);
  box(felt, 0, -0.263, 0, 7.633, 0.1, 5.742, gold, 0.045, 0.58);
  box(felt, 0, -0.073, 0, 7.487, 0.134, 5.633, 0x121833, 0.058);
  box(felt, 0, -0.038, 0, 7.26, 0.08, 5.42, 0x135065, 0.04, 0.05);
  for (let s of [-1, 1]) {
    for (let n = 0; n < 2; n++) {
      box(felt, 0, 0.006, s * (2.62 - 0.071 * n), 7.07 - 0.14 * n, 0.01, 0.031, n ? 0xa57b54 : trim);
      box(felt, s * (3.52 - 0.071 * n), 0.006, 0, 0.03, 0.01, 5.262 - 0.14 * n, n ? 0xa57b54 : trim);
    }
    for (let j = 0; j < 20; j++) {
      const x = -3.247 + j * 0.343;
      box(felt, x, 0.009, 2.4 * s, 0.067, 0.012, 0.067, 0x66afae).rotation.y = p / 4;
    }
    for (let x of [-3.23, 3.23]) {
      box(felt, x, 0.016, s * 2.35, 0.294, 0.012, 0.294, gold).rotation.y = p / 4;
      box(felt, x, 0.023, s * 2.35, 0.184, 0.01, 0.184, navy).rotation.y = p / 4;
    }
  }
  for (let x = -3; x <= 3; x++) box(felt, x, -1.169, 2.758, 0.05, 1.479, 0.064, brass);
  for (let y of [-0.71, -1.81]) box(felt, 0, y, 2.787, 7.2, 0.083, 0.061, gold);
  box(felt, 0, -1.226, 2.816, 3.68, 0.928, 0.17, gold, 0.074);
  box(felt, 0, -1.226, 2.915, 3.57, 0.82, 0.078, navy, 0.032);
  words(felt, 'FLOOR   02', 0, -1.199, 2.962, 3.24, 0.864);
  for (let j = -1; j <= 1; j++) {
    const x = j * spacing;
    ring(felt, x, 0.014, 0, 0.934, 0.017, 0x78a9ad, 0.4, 0.32, 64).rotation.x = p / 2;
    for (let s of [-1, 1]) {
      for (let z of [1.035, -1.035])
        box(felt, x + s * 0.131, 0.016, z, 0.039, 0.018, 0.039, 0x91cdcb).rotation.y = p / 4;
    }
  }
  bake(felt);
  // Bright knurled base and polished, hollow brass bell.
  function makeBell() {
    const base = group(desk),
      g = group(base);
    const outline = [
      [0.836, 0.159],
      [0.85, 0.238],
      [0.813, 0.295],
      [0.735, 0.341],
      [0.662, 0.431],
      [0.612, 0.61],
      [0.583, 0.726],
      [0.522, 0.814],
      [0.432, 0.897],
      [0.285, 0.972],
      [0.156, 1.001],
      [0.01, 1.01],
    ];
    mesh(
      g,
      new T.LatheGeometry(
        outline.map(([x, y]) => new T.Vector2(x, y)),
        64,
      ),
      0,
      0,
      0,
      0xffb226,
      0.97,
      0.021,
    );
    cyl(g, 0, 0.105, 0, 0.873, 0.151, black, 0.64, 0, 0.852, 48);
    for (let [y, r, d, c] of [
      [0.078, 0.843, 0.041, brass],
      [0.161, 0.848, 0.032, trim],
      [0.207, 0.826, 0.046, metal],
      [0.327, 0.754, 0.033, trim],
      [0.396, 0.685, 0.02, brass],
      [0.955, 0.332, 0.031, trim],
    ]) {
      ring(g, 0, y, 0, r, d, c, 0.82, 0.04, 48).rotation.x = p / 2;
    }
    for (let a = 0; a < tau - 0.01; a += tau / 32)
      box(g, sin(a) * 0.861, 0.113, cos(a) * 0.861, 0.054, 0.052, 0.041, ice, 0, 0.41, 0.81).rotation.y = a;
    cyl(g, 0, 1.021, 0, 0.182, 0.098, brass, 0.55, 0, 0.218);
    cyl(g, 0, 1.141, 0, 0.075, 0.194, navy, 0.75);
    const button = group(g, 0, 1.237, 0);
    cyl(button, 0, 0, 0, 0.228, 0.095, deep, 0.66);
    ball(button, 0, 0.031, 0, 0.237, 0.108, 0.237, 0xf73a28, 0.9);
    ring(button, 0, -0.018, 0, 0.228, 0.019, trim).rotation.x = p / 2;
    bake(button);
    bake(g);
    const shade = shadow(base, 0, 0.031, 0, 2.66, 2.66, 0.97);
    const dark = shadow(base, 0, 0.032, 0, 2.036, 2.036, 0.72);
    return { base, g, button, shade, dark };
  }
  const bells = Array.from({ length: 3 }, makeBell);
  function key(parent) {
    const g = group(parent);
    ring(g, -0.388, 0, 0, 0.237, 0.078, trim, 0.9, 0.16);
    box(g, 0.231, 0, 0, 0.817, 0.145, 0.126, 0xffc333, 0.037, 0.81, 0.21);
    box(g, 0.259, 0.03, 0.063, 0.732, 0.038, 0.012, 0xfff0a3, 0.003, 0.5, 0.75);
    for (let x of [0.267, 0.51]) box(g, x, -0.133, 0, 0.135, 0.229, 0.127, gold, 0.025, 0.66, 0.23);
    box(g, -0.389, 0, 0, 0.386, 0.383, 0.119, red, 0.093, 0.65, 0.27);
    words(g, '47', -0.389, 0.006, 0.065, 0.296, 0.302);
    return bake(g);
  }
  const token = key(desk);
  const shine = glow(desk, 0, 0.283, 0, 2.196, 0xffc32b, 0.66);
  const keyShadow = shadow(desk, 0, 0.035, 0, 1.91, 0.944);
  const places = [-1, 0, 1].map((s, i) => {
    const panel = group(desk, s * spacing, 0.036, 1.732);
    box(panel, 0, 0, 0, 1.237, 0.865, 0.074, trim, 0.031, 0.75);
    box(panel, 0, 0, 0.039, 1.153, 0.801, 0.065, 0x10142b, 0.03);
    words(panel, String(i + 1), 0, 0.017, 0.089, 0.908, 0.967);
    bake(panel);
    const lit = glow(panel, 0, 0, 0.152, 2.571, ice, 0.38);
    return { panel, lit };
  });
  // Separate shoulder, elbow and wrist joints keep the sleeves attached during the shuffle.
  const actor = group(lobby),
    head = ghost.head;
  actor.add(head);
  cyl(actor, 0, -0.992, 0, 0.573, 1.156, 0x189fbc, 0.4, 0.25, 0.381);
  for (let s of [-1, 1]) {
    ball(actor, s * 0.559, -0.521, 0.01, 0.26, 0.115, 0.271, gold, 0.55);
    for (let i = 0; i < 3; i++)
      ball(actor, 0.148 * s, -0.681 - i * 0.201, 0.509 - i * 0.035, 0.068, 0.07, 0.07, trim, 0.62);
  }
  glow(actor, 0, 0.07, -0.815, 4.478, 0x26fff5, 0.41);
  bake(actor);
  function limb(p1, p2, group) {
    const v = p2.clone().sub(p1);
    group.position.copy(p1);
    group.scale.y = v.length();
    group.quaternion.setFromUnitVectors(V(0, 1, 0), v.normalize());
  }
  const arms = [-1, 1].map((s) => {
    const upper = group(actor),
      forearm = group(actor),
      hand = group(actor);
    cyl(upper, 0, 0.5, 0, 0.149, 1, 0x127797, 0.48, 0.21, 0.186);
    bake(upper);
    cyl(forearm, 0, 0.5, 0, 0.148, 1, 0x1bacc0, 0.45, 0.28, 0.169);
    cyl(forearm, 0, 0.832, 0, 0.165, 0.135, trim, 0.61);
    cyl(forearm, 0, 0.686, 0, 0.168, 0.034, gold, 0.55);
    ball(forearm, 0, 0, 0, 0.162, 0.172, 0.165, 0x127797, 0.45, 0.12);
    bake(forearm);
    ball(hand, 0, 0.014, 0, 0.189, 0.16, 0.213, 0x50fce6, 0.5, 0.45);
    ball(hand, -s * 0.152, 0.049, 0.043, 0.082, 0.107, 0.099, 0x50fce6, 0.54, 0.5);
    for (let i = -1; i <= 1; i++)
      ball(hand, s * i * 0.11, -0.055, 0.131, 0.069, 0.102, 0.127, 0x50fce6, 0.49, 0.42);
    bake(hand);
    return (time, action, driving) => {
      let a = sin(time * 6 + s * 1.72),
        k = cos(time * 7 + s),
        j = action;
      let wrist = driving
        ? V(0.373 * s, -0.877, 0.588)
        : V(s * (0.971 + 0.21 * j * k), -0.78 + j * (0.34 + 0.196 * a) + 0.078 * k, 0.871 + 0.21 * j);
      let elbow = V(s * (driving ? 0.799 : 1.021 + 0.153 * j), -0.991 + 0.161 * j * k, 0.162 + 0.09 * j * a);
      limb(V(s * 0.49, -0.53, 0.022), elbow, upper);
      limb(elbow, wrist, forearm);
      hand.position.copy(wrist);
      hand.rotation.z = -s * 0.27 + 0.15 * a;
    };
  });
  const pin = key(head);
  pin.position.set(-0.014, 0.537, 0.457);
  pin.rotation.z = -0.131;
  pin.scale.setScalar(0.365);
  const stars = group(desk);
  for (let i = 0; i < 58; i++) {
    const a = i * 2.4,
      r = 1.63 + (i % 11) * 0.177;
    let b = box(
      stars,
      sin(a) * r,
      cos(a) * r,
      0.363 * sin(i * 7),
      0.033 + (i % 4) * 0.02,
      0.216,
      0.038,
      [gold, white, ice, red][i % 4],
      0,
      0.15,
      0.86,
    );
    b.rotation.z = i * 0.79;
  }
  bake(stars);
  const handwheel = group(hero.g, 0, 2.083, 0.207);
  ring(handwheel, 0, 0, 0, 0.471, 0.052, black, 0.71);
  for (let a = 0; a < tau; a += tau / 3)
    rod(handwheel, V(), V(0.467 * sin(a), 0.467 * cos(a), 0), 0.043, steel);
  cyl(handwheel, 0, 0, 0, 0.117, 0.124, gold).rotation.x = p / 2;
  bake(handwheel);
  handwheel.scale.setScalar(0.69);
  const neon = group(desk);
  for (let x of [-4.26, 4.26]) {
    cyl(neon, x, 1.494, -4.24, 0.25, 7.92, 0x24345e);
    for (let y of [-0.4, 1.37, 3.76, 4.56]) cyl(neon, x, y, -4.24, 0.367, 0.12, gold);
    cyl(neon, x, 2.554, -4.24, 0.077, 1.96, 0xffef99, 0.19, 1.3);
    glow(neon, x, 2.554, -4.046, 4.9, 0xff8726, 0.6);
  }
  bake(neon);
  const chooseCam = (eye, target, fov, roll = 0) => aim(V(...eye), V(...target), fov, roll, 1);
  function image(t, output = true) {
    const driving = (t >= 3.29 && t < 4.96) || (t >= 20.96 && t < 24.35);
    const flashback = t >= 24.35;
    const tt = flashback ? 0.36 + (t - 24.35) * 0.43 : t;
    const prize = t >= 16.04 && t < 20.96;
    const shuffle = step(tt, 5.1, 6.64) - step(tt, 16.05, 16.78);
    const stance = step(tt, 6.16, 6.78) - step(tt, 12.55, 13.23);
    const open = 1 - step(tt, 5.85, 6.35) + step(tt, 16.04, 16.539);
    desk.visible = !driving;
    // Keep the lift signage out of the caption area during the hat insert.
    doors[0].parent.visible = !flashback;
    bubbles.visible = false;
    track.mode.value = driving ? 2 : 0;
    track.arc.value = 6;
    hero.g.visible = driving;
    handwheel.visible = t > 20.96;
    const atWheel = t >= 20.96 && t < 24.35;
    actor.visible = !(driving && !atWheel);
    const a = sin(tt * 2.431);
    if (!atWheel) {
      if (actor.parent !== lobby) lobby.add(actor);
      actor.position.set(0.131 * a, 4.784 + 0.094 * sin(tt * 4) - 0.434 * shuffle, -2.899 + 0.104 * a);
      actor.scale.setScalar(1.71);
      actor.rotation.set(0.103 + 0.094 * shuffle, 0.11 * a, -0.061 * cos(tt * 3));
    } else {
      if (actor.parent !== hero.g) hero.g.add(actor);
      actor.position.set(0, 2.89 + 0.063 * sin(t * 16), -0.295);
      actor.scale.setScalar(0.81);
      actor.rotation.set(0.133, -0.082, 0.144 * cos(tt * 4));
    }
    head.position.set(0, 0.026 * sin(tt * 6.53), 0.08);
    head.rotation.set(
      0.029 + 0.16 * step(tt, 4.95, 6.2) - 0.35 * shuffle,
      0.102 * cos(2 * tt) + 0.231 * sin(tt * 5) * stance,
      0.148 * sin(tt * 2.9),
    );
    if (flashback) head.rotation.z = -0.091;
    pin.visible = !atWheel;
    arms.forEach((move) => move(t, stance, atWheel));
    const levity = 0.048 * sin(tt * 5.58);
    for (let i = 0; i < 3; i++) {
      const { base, g, shade, dark, button } = bells[i];
      const [x, z, r] = location(i, tt);
      const lift =
        i === 1 ? open * (1.324 + levity + 0.175 * step(tt, 1.08, 2.08) + 0.26 * step(tt, 15.92, 16.04)) : 0;
      base.position.set(x, 0, z);
      g.position.y = lift + 0.131 * abs(bounce(tt - 6.35, 7)) * (i === 1 ? 1 : 0);
      g.rotation.z = r + (i === 1 ? 0.051 * open * a : 0);
      dark.material.opacity = 0.77 / (1 + lift * 5);
      shade.material.opacity = 0.97 / (1 + lift * 2.7);
      button.position.y = 1.234 - 0.081 * max(0, sin((tt - 6.34) * 24)) * Number(tt > 6.34 && tt < 6.47);
      const { panel, lit } = places[i];
      const active = tt > 12.85 && tt < 14.634 ? Math.floor((tt - 12.85) / 0.547) === i : prize && i === 0;
      panel.visible = tt >= 5 && tt <= 20.92;
      panel.rotation.x = -1.145;
      panel.scale.setScalar((0.822 + step(tt, 12.516, 12.93) * 0.158) * (active ? 1.18 : 1));
      lit.visible = active;
    }
    // The key stays inside the same physical shell along the entire path.
    const [keyX, keyZ] = location(1, tt);
    token.visible = open > 0.055;
    const keyHeight = 0.14 + open * (0.565 + levity);
    token.position.set(keyX, keyHeight, keyZ + 0.214);
    token.rotation.set(
      -1.48 + open * 1.105,
      0.328 * sin(tt * 4.44) * open,
      0.319 + 0.141 * sin(tt * 3) + tau * step(tt, 16.185, 17.025),
    );
    token.scale.setScalar(0.882 + open * (0.244 + 0.059 * cos(tt * 3.86)));
    shine.visible = token.visible;
    shine.position.set(keyX, keyHeight, keyZ - 0.042);
    keyShadow.position.set(keyX, 0.042, keyZ + 0.204);
    stars.visible = tt >= 16.07 && tt < 17.327;
    stars.position.copy(token.position);
    stars.rotation.z = tt * 1.7;
    stars.scale.setScalar(0.902 * step(tt, 16.07, 17.327));
    if (driving) {
      if (atWheel) {
        const s = t - 20.96,
          k = -0.65 + 1.84 * s;
        car(t, 7.51 * cos(k), 7.51 * sin(k), -k - 0.6, 1.18, 1, 0, 0.89);
        handwheel.rotation.z = 0.357 * sin(s * 4.8);
        foam(t, null, 1.44);
        if (s < 1.38)
          view(
            hero.g,
            [1.34 - s * 1.93, 2.667, 8.843 - s * 1.11],
            [0, 1.81, 0.2],
            54,
            -0.068 + 0.069 * s,
            1.34,
          );
        else if (s < 2.427)
          view(hero.g, [1.31 - (s - 1.38) * 1.63, 2.833, 3.315], [0, 2.63, 0], 41, 0.082, 1.19);
        else view(hero.g, [-3.4, 1.03, 7.602], [0, 1.64, 0.44], 47, 0.144, 1.64);
      } else {
        const j = step(t, 3.29, 4.96);
        car(t, 0, 0, -0.698 + 0.577 * j, 0, 1, 1, 0.066);
        view(
          hero.g,
          [4.17 - 3.231 * j, 1.453 + 1.048 * j, 7.473],
          [0, 1.193, 0],
          44,
          -0.13 + 0.174 * j,
          1.54,
        );
      }
    } else if (tt < 2.08) {
      const j = step(tt, 0, 2.08);
      chooseCam(
        [-0.381 + 0.541 * j, 5.44 + j * 0.67, 4.773 + j * 2.211],
        [0, 3.213 + 0.088 * j, -0.471],
        59 + 7 * j,
        -0.072 + 0.097 * j,
      );
    } else if (tt < 3.29 || flashback) {
      chooseCam(
        [0.715 - 0.77 * step(tt, 2.08, 3.29), 5.198, 0.287],
        [actor.position.x, 4.696, -2.79],
        75 - 2 * step(tt, 2.08, 3.29),
        0.068,
      );
    } else if (tt < 16.04) {
      const j = step(tt, 5.16, 6.728);
      chooseCam(
        [0, 5.476 + 5.013 * j, 8.944 - 4.302 * j],
        [0, 2.795 - 0.57 * j, -0.083],
        68 - 0.756 * j,
        -0.01 + 0.01 * j,
      );
    } else if (tt < 18.907) {
      const j = step(tt, 16.04, 16.955);
      chooseCam(
        [-2.36 * j, 10.489 - 5.22 * j, 4.642 + 0.633 * j],
        [-2.15 * j, 2.226 + 0.501 * j, 0.133],
        67.244 - 26 * j - 0.906 * (tt - 16.04),
        -0.089 * j,
      );
    } else {
      const j = step(tt, 18.907, 20.96);
      actor.visible = false;
      bells[1].g.position.y = 3.831;
      chooseCam(
        [-3.068 + j * 1.39, 4.104 - j * 0.103, 2.987 + 0.45 * j],
        [-2.15, 2.713, 0.254],
        48,
        0.051 * cos(tt * 6),
      );
    }
    if (flashback) {
      const j = step(t, 24.35, 25.535);
      head.rotation.x = -0.04;
      head.rotation.y = 0.035;
      const aimAt = at(head, 0, 0.176 + 0.307 * j, 0.014);
      aim(aimAt.clone().add(V(0.05, 1.12, 4.334 - 1.029 * j)), aimAt, 55 - 4 * j, -0.054, 1);
    }
    motes(t, false);
    R.render(scene, cam);
    if (output) return R.domElement.toDataURL('image/jpeg', 0.965);
  }
  return image;
}
