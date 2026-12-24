// Floor 05 • a tabletop race with a toy-shop Christmas tree.
import { wheelDriver } from './wheel_driver.js';
import { end, plan, run, sample, winner } from './track_path.js';
const { PI, cos, sin, abs, max, min, exp } = Math,
  tau = 2 * PI;
export function createTracks(o) {
  const {
    T,
    scene,
    R,
    V,
    cam,
    group,
    box,
    ball,
    line,
    rod,
    ring,
    cyl,
    mesh,
    words,
    glow,
    shadow,
    bake,
    aim,
    car,
    hero,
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
    gold,
    brass,
    white,
    ice,
    red,
    navy,
    black,
    steel,
  } = o;
  roadLight();
  for (const g of [lobby, garage, forest, bolt, impact, bubbles, ...crew.map((b) => b.g)]) g.visible = false;
  scene.background = o.col(0x201837);
  light.haze.value.set(0.126, 0.083, 0.231);
  light.mist.value = 0.013;
  light.sun.value.set(1, 0.944, 0.821);
  const ruby = 0xe32441,
    copper = 0xab562b,
    trim = 0xffd76d,
    honey = 0xffef99,
    mint = 0x5ef7e0,
    cream = 0xfff8d7,
    plum = 0x351b42;
  let seed = 4147;
  function rand() {
    return (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  }
  function star(g, x, y, z, r) {
    const facets = [];
    for (let i = 0; i < 10; i++) {
      const point = (k) => [
        r * sin((k * PI) / 5) * (k % 2 ? 0.487 : 1),
        r * cos((k * PI) / 5) * (k % 2 ? 0.487 : 1),
        0,
      ];
      facets.push(
        0,
        0,
        r * 0.392,
        ...point(i + 1),
        ...point(i),
        0,
        0,
        -r * 0.392,
        ...point(i),
        ...point(i + 1),
      );
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(facets, 3));
    geo.computeVertexNormals();
    return mesh(g, geo, x, y, z, 0xffbb17, 0.92, 0.34);
  }
  function ornament(g, x, y, z, r, color) {
    ball(g, x, y, z, r, r * 1.03, r, color, 0.96, 0.04, 18);
    cyl(g, x, y + r, z, 0.24 * r, 0.19 * r, gold, 0.82);
    ring(g, x, y + 1.23 * r, z, r * 0.144, r * 0.035, trim, 0.79, 0, 14);
    ring(g, x, y, z, r * 1.001, r * 0.033, gold, 0.84).rotation.x = PI / 2;
    for (const s of [-1, 1])
      ring(g, x, y + r * 0.168 * s, z, r * 0.988, r * 0.012, honey, 0.664, 0.45).rotation.x = PI / 2;
  }
  const shop = group(scene),
    board = group(shop);
  // A plum velvet table, with a chased brass frame and recessed lights.
  box(board, 0, -0.394, 0, 13, 0.83, 24, 0x672134, 0.344, 0.46);
  box(board, 0, -0.09, 0, 12.4, 0.235, 23.5, gold, 0.088, 0.72);
  box(board, 0, 0.012, 0, 11.89, 0.178, 23.2, 0x241938, 0.071, 0.32);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 3; j++)
      box(
        board,
        s * (5.68 - j * 0.141),
        0.117,
        0,
        j ? 0.022 : 0.092,
        0.037,
        21.6,
        j ? copper : gold,
        0,
        0.81,
        0.21,
      );
    for (let i = 0; i <= 28; i++) {
      const z = -10.64 + i * 0.76;
      cyl(board, 5.984 * s, 0.071, z, 0.087, 0.116, i % 2 ? honey : 0xff9a41, 0.351, 1.3, 0.089, 8);
      if (i % 4 === 0) glow(board, s * 5.984, 0.168, z, 0.793, 0xff7c1d, 0.691);
      if (i % 3 === 0) star(board, 4.846 * s, 0.116, z, 0.232).rotation.x = -PI / 2;
      if (i % 3 !== 0) box(board, 4.846 * s, 0.113, z, 0.109, 0.024, 0.109, copper).rotation.y = PI / 4;
    }
    for (let j = 0; j < 10; j++) {
      const x = -4.5 + j;
      box(board, x, 0.119, s * 9.786, 0.131, 0.03, 0.131, gold).rotation.y = PI / 4;
    }
    for (const z of [-8.98, 9.055]) {
      const x = s * 5.05;
      cyl(board, x, 0.347, z, 0.446, 0.483, copper, 0.68);
      cyl(board, x, 0.558, z, 0.519, 0.161, trim, 0.84);
      ball(board, x, 0.677, z, 0.343, 0.383, 0.343, ruby, 0.77);
    }
  }
  bake(board);
  // Wood panelling, mullioned windows and rows of light on the far walls.
  const carpet = group(shop);
  box(carpet, 0, -0.967, 0, 50, 0.26, 50, 0x621332);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 32; i++) {
      const z = i * 0.851 - 12.88;
      box(carpet, 7.182 * s, -0.819, z, 0.196, 0.035, 0.196, i % 3 === 0 ? 0xc2523b : 0x992746).rotation.y =
        PI / 4;
    }
    for (const z of [-13.212, -6.417, -2.14, 4.647, 11.91, 14.988]) {
      const x = s * (7.842 + sin(z) * 0.546);
      ornament(carpet, x, -0.211, z, 0.728, z > 0 ? mint : gold);
      const points = [
        [x - 1.602 * s, -0.42, z - 0.531],
        [x + 0.124 * s, -0.365, z + 0.768],
        [x + 1.33 * s, -0.577, z - 0.531],
      ];
      line(carpet, points, 0.057, 0xe85241);
      for (let j = 0; j < 20; j++) {
        const w = 0.384 + 1.274 * sin(j * 9.144);
        const dir = cos(j * 3.338);
        rod(
          carpet,
          V(x, -0.61, z),
          V(x + w, -0.699, z + dir * 1.527),
          0.021,
          j % 2 ? 0x0b6252 : 0x0da46b,
          0.321,
          0.071,
          0.142,
          7,
        );
      }
    }
  }
  bake(carpet);
  const room = group(scene);
  for (let i = 0; i < 4; i++) {
    if (i === 2) continue;
    const wall = group(room);
    wall.rotation.y = (i * PI) / 2;
    box(wall, 0, -1.944, 0, 36, 0.334, 36, 0x501e30);
    box(wall, 0, 8.106, -16, 34, 25, 1, plum);
    for (let k = -2; k <= 2; k++) {
      const x = 6.3 * k;
      box(wall, x, 4.428, -15.31, 5.28, 7, 0.46, 0x131833, 0.416, 0.47);
      box(wall, x, 4.354, -15.07, 4.888, 6.593, 0.409, 0x246ca5, 0.173, 0.46, 0.32);
      for (const q of [-1, 0, 1]) {
        box(wall, x + 2.42 * q, 4.354, -14.722, 0.17, 6.898, 0.237, copper, 0.064, 0.56);
        box(wall, x, 4.354 + 3.33 * q, -14.764, 5.082, 0.141, 0.237, gold, 0.036, 0.56);
      }
      box(wall, x, 0.937, -14.744, 5.688, 0.285, 0.868, cream, 0.122);
      for (let j = 0; j < 17; j++) {
        const a = x - 2.27 + j * 0.284;
        const b = 7.445 - 1.159 * cos(0.184 * (j - 8));
        ball(wall, a, b, -14.517, 0.078, 0.099, 0.081, j % 2 ? honey : 0xff8945, 0.48, 1.32, 7);
      }
      for (let j = 0; j < 18; j++)
        ball(
          wall,
          x - 2.31 + rand() * 4.6,
          1.238 + rand() * 6.147,
          -14.795,
          0.046,
          0.046,
          0.046,
          white,
          0.01,
          1,
          6,
        );
      if (k !== 0) star(wall, x, 5.497, -14.45, 0.64);
      if (k !== 0) box(wall, x, 7.355, -14.45, 0.027, 2.7, 0.027, trim);
    }
    for (const y of [0.189, 8.651]) box(wall, 0, y, -15.249, 33, 0.337, 1.02, gold, 0.087, 0.78);
    bake(wall);
  }
  // One continuous strip for each road surface, edge, pinstripe and guard rail.
  // Use the change of heading to keep the width constant through bends.
  const lanes = [0, 1, 2],
    deck = group(shop),
    litRoad = group(shop);
  function strip(
    parent,
    id,
    a,
    b,
    ha,
    hb,
    c,
    m = 0.28,
    l = 0.15,
    z0 = -end - 0.84,
    z1 = end + 0.57,
    N = 210,
  ) {
    const verts = [];
    function edge(w, h, z) {
      const p = sample(id, z);
      return [p.x + w * cos(p.yaw), p.y + h, p.z - w * sin(p.yaw)];
    }
    let prevA = edge(a, ha, z0),
      prevB = edge(b, hb, z0);
    for (let j = 1; j <= N; j++) {
      const z = mix(z0, z1, j / N),
        nextA = edge(a, ha, z),
        nextB = edge(b, hb, z);
      verts.push(...prevA, ...nextA, ...prevB, ...nextA, ...nextB, ...prevB);
      prevA = nextA;
      prevB = nextB;
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
    geometry.computeVertexNormals();
    return mesh(parent, geometry, 0, 0, 0, c, m, l);
  }
  for (const lane of lanes) {
    strip(deck, lane, -0.801, 0.801, 0, 0, 0x136e88, 0.36, 0.33);
    strip(deck, lane, 0.8, -0.8, -0.185, -0.185, 0x05132f);
    for (const s of [-1, 1]) {
      const rail = (a, b, h, c, m, l) => strip(deck, lane, s < 0 ? -b : a, s < 0 ? -a : b, h, h, c, m, l);
      rail(0.523, 0.662, 0.013, 0x08324b, 0.48, 0.21);
      rail(0.566, 0.607, 0.018, 0xecfff5, 0.2, 0.827);
      rail(0.672, 0.801, 0.112, 0xff9c28, 0.72, 0.54);
      rail(0.703, 0.765, 0.116, 0xffda73, 0.61, 0.812);
      strip(deck, lane, 0.799 * s, 0.799 * s, s > 0 ? 0.114 : -0.184, s > 0 ? -0.184 : 0.114, 0xb83c35, 0.42);
      strip(deck, lane, 0.673 * s, 0.673 * s, s > 0 ? 0 : 0.114, s > 0 ? 0.114 : 0, brass, 0.4);
    }
    for (let j = 0; j < 25; j++)
      strip(
        deck,
        lane,
        -0.031,
        0.031,
        0.009,
        0.009,
        0x7be6ed,
        0.28,
        0.521,
        -7.2 + j * 0.601,
        -6.91 + j * 0.601,
        5,
      );
    for (let j = 0; j < 24; j++) {
      const z = -8.43 + j * 0.725,
        p = sample(lane, z);
      shadow(deck, p.x, 0.127, z, 2.72, 2.1, 0.64);
      if (j % 5 === 1 && p.y > 0.96) {
        cyl(deck, p.x, p.y * 0.46, z, 0.161, p.y - 0.26, copper, 0.45, 0, 0.258, 10);
        cyl(deck, p.x, 0.168, z, 0.346, 0.131, gold, 0.651, 0, 0.378, 10);
      }
    }
  }
  bake(deck);
  // The illuminated lane grows with actual distance travelled, including underpasses.
  strip(litRoad, winner, -0.516, 0.516, 0.024, 0.024, 0xffd534, 0.47, 0.924, -end, end, 450);
  bake(litRoad);
  const ribbon = litRoad.children[0].geometry;
  const labels = lanes.map((i) => {
    const plaque = group(shop, (i - 1) * plan.spacing, 1.164, -end - 0.122);
    box(plaque, 0, 0, 0, 2.084, 0.212, 1.798, 0x621528, 0.118, 0.63);
    box(plaque, 0, 0.121, 0, 1.968, 0.13, 1.715, gold, 0.054, 0.78);
    box(plaque, 0, 0.205, 0, 1.839, 0.116, 1.578, 0xd0183e, 0.056, 0.373, 0.338);
    words(plaque, 'ABC'[i], 0, 0.277, 0.012, 1.63, 1.608, '#fffbd9').rotation.x = -PI / 2;
    bake(plaque);
    return plaque;
  });
  const sign = group(shop, 0, 5.1, -11.721);
  box(sign, 0, 0, 0, 5.538, 1.066, 0.173, gold, 0.087, 0.729);
  box(sign, 0, 0, 0.1, 5.36, 0.901, 0.142, 0x361937, 0.045, 0.36);
  for (const s of [-1, 1]) {
    star(sign, 2.23 * s, 0, 0.192, 0.308);
    box(sign, s * 2.174, 2.097, 0, 0.036, 3.319, 0.043, trim);
  }
  words(sign, 'FLOOR 05', 0, 0.011, 0.182, 3.548, 0.912);
  bake(sign);
  // Wind-up chattering teeth. The jaw pivots at the rear molars.
  function teeth(s) {
    const base = group(shop, plan.spacing * s, 1.31, end + 0.108);
    const pivot = group(base, 0, 0, -0.58);
    for (const dir of [-1, 1]) {
      const root = dir === 1 ? pivot : base,
        dz = dir === 1 ? 0.58 : 0;
      box(root, 0, 0.532 * dir, dz, 2.053, 0.485, 1.519, ruby, 0.213, 0.648, 0.132);
      box(root, 0, 0.318 * dir, dz + 0.012, 1.963, 0.148, 1.434, 0xff5564, 0.069, 0.616);
      box(root, 0, 0.275 * dir, dz + 0.021, 1.602, 0.246, 1.172, 0x54103a, 0.104, 0.23);
      for (let j = 0; j < 6; j++) {
        const theta = (j - 2.5) * 0.371;
        const x = sin(theta) * 0.932,
          z = 0.82 * cos(theta);
        box(root, x, dir * 0.149, z + dz - 0.055, 0.335, 0.411, 0.293, cream, 0.081, 0.59, 0.22).rotation.y =
          theta;
      }
      for (const q of [-1, 1])
        for (let j = 0; j < 3; j++)
          box(
            root,
            (0.884 - j * j * 0.012) * q,
            0.15 * dir,
            dz + 0.271 - j * 0.346,
            0.254,
            0.352,
            0.327,
            cream,
            0.059,
            0.514,
          );
    }
    ball(base, 0, -0.137, 0.202, 0.569, 0.086, 0.416, 0xf3215b, 0.342);
    for (const q of [-1, 1]) {
      ball(pivot, q * 0.38, 0.942, 0.863, 0.405, 0.424, 0.397, cream, 0.529, 0.162);
      ball(pivot, q * 0.313, 0.945, 1.214, 0.196, 0.222, 0.098, 0x1b1534, 0.569);
      ball(pivot, q * 0.271, 1.026, 1.303, 0.059, 0.068, 0.018, white, 0.234, 0.979);
      box(pivot, q * 0.407, 1.286, 1.078, 0.721, 0.139, 0.174, navy, 0.062, 0.28).rotation.z = q * 0.312;
      cyl(base, q * 0.968, 0, -0.521, 0.204, 0.18, brass, 0.784).rotation.z = PI / 2;
    }
    const key = group(base, s * 1.065, -0.411, -0.282);
    cyl(key, s * 0.148, 0, 0, 0.049, 0.424, trim, 0.83).rotation.z = PI / 2;
    for (const q of [-1, 1]) ring(key, s * 0.395, q * 0.206, 0, 0.207, 0.064, trim, 0.716);
    bake(key);
    bake(base);
    bake(pivot);
    return { base, pivot, key, s };
  }
  const jaws = [teeth(-1), teeth(1)];
  const prize = group(shop, 0, 1.978, end);
  star(prize, 0, 0, 0, 1.115);
  ring(prize, 0, 0, -0.055, 1.163, 0.031, honey, 0.874, 0.877);
  for (let i = 0; i < 10; i++) {
    const a = (tau * i) / 10;
    box(prize, 1.326 * sin(a), 1.326 * cos(a), 0, 0.068, 0.211, 0.075, honey, 0.025, 0.66, 0.733).rotation.z =
      -a;
  }
  bake(prize);
  const gleam = glow(prize, 0, 0.041, 0.403, 3.98, 0xffac20, 0.56);
  const coinHalo = glow(prize, 0, 0, -0.14, 5.63, 0xff9519, 0.895);
  const stand = group(shop, 0, 0, -10.771);
  const driver = wheelDriver(o, stand);
  const aerial = group(driver.wheel);
  rod(aerial, V(0.495, 0.413, 0.023), V(1.007, 1.218, 0.041), 0.029, steel, 0.829, 0.214);
  ball(aerial, 1.007, 1.218, 0.041, 0.107, 0.107, 0.107, red, 0.567, 1.114);
  const led = glow(aerial, 1.007, 1.218, 0.145, 1.196, red, 0.813);
  bake(aerial);
  const waves = [0.216, 0.369, 0.538].map((r) => {
    const g = group(aerial, 1.007, 1.218, 0.041);
    const pts = Array.from({ length: 11 }, (_, i) => [
      r * sin(i * 0.158 - 0.255),
      r * cos(i * 0.158 - 0.255),
      0,
    ]);
    line(g, pts, 0.025, honey, 0.381, 1.167);
    return bake(g);
  });
  const lamp = [-1, 1].map((s) => glow(hero.g, 0.86 * s, 1.06, 2.418, 2.435, 0xffbd55, 0.75));
  // Final room. A miniature pine forest made of tiers of swept, scalloped boughs.
  const finale = group(scene),
    tree = group(finale, 0, -4.544, -4.551);
  function bough(g, y, r, level) {
    const vs = [];
    function point(a, h) {
      const scallop = 0.5 + 0.5 * cos(a * 14 + level * 3.41);
      const w = r * (1 - 0.729 * h) * (0.942 + 0.092 * scallop);
      return [w * sin(a), y + 2.146 * h - 0.396 * scallop * (1 - h), w * cos(a)];
    }
    for (let i = 0; i < 140; i++) {
      const a = (i * tau) / 140,
        b = ((i + 1) * tau) / 140;
      const p = point(a, 0),
        q = point(b, 0),
        u = point(a, 1),
        v = point(b, 1);
      vs.push(...p, ...q, ...u, ...q, ...v, ...u, ...q, ...p, 0, y + 0.397, 0);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(vs, 3));
    geo.computeVertexNormals();
    mesh(g, geo, 0, 0, 0, level % 2 ? 0x087752 : 0x05473e, 0.13, 0.174);
  }
  cyl(tree, 0, 0.592, 0, 0.627, 3, copper, 0.56);
  for (let i = 0; i < 7; i++) {
    const r = 5.164 - i * 0.689,
      y = 1.114 + i * 1.454;
    bough(tree, y, r, i);
    const bulbs = [];
    for (let j = 0; j <= 54; j++) {
      const a = (j / 54 - 0.5) * 3.76;
      const h = y + 0.122 + 0.409 * (0.5 + 0.5 * sin(a * 7 + i));
      const d = r * (1 - 0.27 * (h - y)) + 0.273;
      const x = d * sin(a),
        z = d * cos(a);
      bulbs.push([x, h, z]);
      const color = [0xffffac, 0xffc635, 0xff6859, 0xffdc84][j % 4];
      ball(tree, x, h, z, 0.089, 0.093, 0.091, color, 0.65, 1.374, 9);
      if (j % 2 === 0) glow(tree, x, h, z + 0.095, 0.739, color, 0.536);
    }
    line(tree, bulbs, 0.022, gold, 0.792);
    for (let j = -5; j <= 5; j++) {
      const a = j * 0.336 + sin(i * 3.74) * 0.13;
      if (abs(a) < 0.29 && i < 4) continue;
      const x = (r + 0.042) * sin(a),
        z = (r + 0.042) * cos(a);
      const h = y - 0.31 - 0.24 * rand();
      if ((j + 7 * i) % 4 === 0) star(tree, x, h, z, 0.353);
      else ornament(tree, x, h, z, 0.211 + rand() * 0.134, [ruby, gold, ice, 0xec3379][(j + 7 * i + 8) % 4]);
      box(tree, x, h + 0.19, z, 0.015, 0.633, 0.015, gold);
    }
  }
  star(tree, 0, 11.918, 0, 1.067);
  glow(tree, 0, 11.984, 0.155, 4.889, 0xff9337, 0.962);
  bake(tree);
  // A real pivot at the branch makes the whole car swing like a pendulum.
  const hanger = group(finale, 0, 2.553, 0.464);
  const tip = group(finale);
  line(
    tip,
    [
      [-0.18, 2.561, -2.16],
      [-0.19, 2.542, -0.878],
      [0.009, 2.553, 0.53],
      [0.331, 2.668, 0.9],
    ],
    0.062,
    copper,
  );
  for (let j = 0; j < 21; j++)
    for (const s of [-1, 1]) {
      const a = j / 20;
      rod(
        tip,
        V(-0.174 + 0.218 * a, 2.555, -1.815 + 2.315 * a),
        V(-0.05 + 0.233 * a + s * (0.234 + rand() * 0.292), 2.611 + rand() * 0.262, -1.789 + 2.55 * a),
        0.019,
        j % 2 ? 0x12a974 : 0x076253,
        0.287,
        0.184,
        0.078,
        6,
      );
    }
  bake(tip);
  line(
    hanger,
    [
      [0, -0.718, 0],
      [0, -0.194, 0],
      [-0.164, 0.012, 0],
      [-0.032, 0.176, 0],
      [0.169, 0.101, 0],
      [0.191, -0.029, 0],
    ],
    0.035,
    trim,
    0.93,
    0.12,
  );
  box(hanger, 0, -1.246, 0, 0.031, 1.092, 0.031, trim, 0, 0.919, 0.392);
  const cap = group(hanger, 0, -1.858, 0);
  cyl(cap, 0, 0, 0, 0.242, 0.178, gold, 0.884, 0.133, 0.295);
  for (let j = 0; j < 14; j++)
    cyl(
      cap,
      0.254 * sin((j * tau) / 14),
      -0.011,
      0.254 * cos((j * tau) / 14),
      0.027,
      0.158,
      trim,
      0.737,
      0,
      0.027,
      6,
    );
  ring(cap, 0, 0.155, 0, 0.128, 0.028, gold, 0.882);
  bake(cap);
  bake(hanger);
  const shine = group(scene);
  const sparks = Array.from({ length: 68 }, (_, i) => {
    const g = group(shine);
    const r = rand() * 0.087 + 0.041;
    if (i % 3 === 0) star(g, 0, 0, 0, 1.67 * r);
    else
      box(
        g,
        0,
        0,
        0,
        r * 0.699,
        r * 2,
        r * 0.533,
        [honey, mint, 0xff576e, 0xffb827][i % 4],
        0.019,
        0.544,
        0.944,
      );
    bake(g);
    const phi = rand() * tau,
      v = 1.118 + rand() * 3.829;
    return { g, dx: v * cos(phi), dy: 2.453 + v * sin(phi), dz: rand() * 4 - 2, delay: rand() * 0.264 };
  });
  const flash = glow(scene, 0, 2, end + 0.31, 9.556, 0xffdc8c, 0.001);
  const spots = group(scene);
  for (let i = 0; i < 58; i++) {
    const x = rand() * 25 - 12.5,
      y = rand() * 11 - 0.8,
      z = -13.121 + rand() * 1.513;
    glow(spots, x, y, z, 1.433 + rand() * 0.835, i % 2 ? 0xff6515 : 0xffbd34, 0.446);
  }
  const launch = group(shop, 0, 1, -9.596);
  box(launch, 0, -0.106, 0, 2.369, 0.201, 1.917, ruby, 0.089, 0.51);
  box(launch, 0, -0.043, 0, 2.268, 0.091, 1.826, trim, 0.038, 0.72);
  for (const s of [-1, 1]) box(launch, 0, 0.003, s * 0.781, 1.893, 0.028, 0.052, navy);
  bake(launch);
  const carriage = group(shop);
  for (const z of [-9.181, -10.07])
    rod(carriage, V(-4.537, 0.786, z), V(4.537, 0.786, z), 0.083, steel, 0.918);
  bake(carriage);
  function frame(t, output = true) {
    const hung = t >= 20.873;
    const race = run(t),
      select = step(t, 13.114, 13.764);
    const map = t >= 5.383 && t < 18.985;
    shop.visible = !hung;
    hero.g.traverse((q) => {
      if (
        q.material?.transparent &&
        q.geometry?.type === 'PlaneGeometry' &&
        q.material?.color?.getHex() === 0x050516
      )
        q.visible = !hung;
    });
    finale.visible = hung;
    const tunnel = t >= 15.8 && t < 17.344;
    room.visible = !map || tunnel;
    spots.visible = !map && !hung;
    light.clock.value = t;
    light.mist.value = map ? 0.003 : 0.014;
    light.warmth.value = 0.245;
    light.key.value.set(-0.431, 0.8, 0.409).normalize();
    const rear = -9.596 + step(t, 13.763, 14.15) * 1.656;
    const x = t < plan.launch ? mix(0, -plan.spacing, select) : race.x;
    const z = t < plan.launch ? rear : race.z;
    launch.position.x = -plan.spacing * select;
    launch.position.z = rear;
    launch.visible = t < 14.336;
    for (let i = 0; i < 3; i++) {
      const label = labels[i];
      label.visible = map;
      const focus =
        step(t, 7.273 + 0.44 * i, 7.416 + 0.44 * i) * (1 - step(t, 7.579 + 0.44 * i, 7.874 + 0.44 * i));
      label.position.y = 1.164 + focus * 0.135;
      label.scale.setScalar(1 + focus * 0.17);
      if (i === winner) {
        label.scale.multiplyScalar(1 - step(t, 13.496, 13.841));
        label.visible = map && t < 13.84;
      }
    }
    const moving = t >= 13.113 && t < 19.227;
    car(t, x, z, race.yaw, moving ? 0.931 : 0.108, 1, 0, 0.447 * cos(race.z * 1.12) * Number(moving));
    hero.g.rotation.set(race.pitch, race.yaw, 0, 'YXZ');
    hero.g.scale.setScalar(t < 5.383 ? 0.418 : 0.231);
    hero.g.position.y = race.y + 0.028 + 0.012 * sin(24 * t) * Number(t < 5.383);
    hero.body.rotation.x = 0.021 * sin(14 * t);
    for (const { tire } of hero.tires) tire.rotation.x = race.distance / (0.231 * 0.554) + t * 0.127;
    const flare = step(t, 19.109, 19.45) * (1 - step(t, 19.394, 19.942));
    const blink = t >= 25.598 && (t < 25.769 || (t >= 25.889 && t < 26.264));
    for (const l of lamp) l.material.opacity = blink ? 1 : 0.247 + 0.149 * sin(11 * t);
    driver.pose(t, 0.741, 0, 0.133 * sin(t * 4.43) + 0.283 * sin(t * 6.49) * Number(moving));
    driver.tail.visible = true;
    const actor = driver.g;
    actor.scale.setScalar(1.133 + 0.027 * sin(t * 3.48));
    actor.position.set(0.03 + 0.25 * sin(2.341 * t), 3.327 + 0.076 * sin(t * 4.6), -0.079);
    actor.rotation.set(0.111 + 0.058 * cos(t * 4.476), 0.149 * sin(2.416 * t), 0.091 * sin(4.041 * t));
    driver.head.rotation.x = 0.13 + 0.067 * sin(2.636 * t);
    driver.head.rotation.y = -0.194 + 0.116 * sin(3.12 * t);
    aerial.rotation.z = -0.797 * driver.wheel.rotation.z;
    led.material.opacity = 0.61 + 0.339 * sin(19 * t);
    waves.forEach((g, i) => (g.visible = (t * 2.013) % 1 > i * 0.251));
    stand.visible = !map;
    sign.visible = t > 3.529 && t < 5.383;
    const angle = map ? -1.226 : -0.035;
    for (const { base, pivot, s, key } of jaws) {
      const chomp = 0.5 - 0.5 * cos((t - 0.302) * tau * 1.86 + (s > 0 ? 1.614 : 0));
      pivot.rotation.x = -0.613 * chomp - 0.063;
      key.rotation.x = t * 5.472 * s;
      base.position.y = map ? 1.822 : 1.689 + 0.074 * chomp;
      base.rotation.set(angle + 0.098 * chomp, 0.092 * s * sin(t * 4), s * 0.089 * cos(t * 4.68));
    }
    const target = step(t, 18.947, 19.254);
    prize.visible = t < 19.398;
    prize.position.set(0, 1.882 + 0.109 * sin(4.833 * t), end);
    prize.rotation.set(
      map ? -1.457 : -0.133,
      0.475 * sin(t * 3.572) * (map ? 0.19 : 1),
      0.101 * sin(5.408 * t),
    );
    prize.scale.setScalar((1 + 0.058 * sin(t * 6)) * (1 - step(t, 19.17, 19.382)));
    gleam.material.opacity = 0.235 + 0.147 * cos(t * 4);
    coinHalo.material.opacity = 0.617 + 0.18 * sin(4.31 * t);
    ribbon.setDrawRange(0, 6 * Math.floor(sat((race.z + end) / (2 * end)) * 450));
    litRoad.visible = t >= plan.launch;
    flash.material.opacity = 1.449 * flare;
    flash.visible = flare > 0;
    shine.visible = t >= 19.161 && t < 20.873;
    if (shine.visible)
      for (const { g, dx, dy, dz, delay } of sparks) {
        const dt = t - delay - 19.166;
        g.visible = dt > 0;
        g.position.set(dx * dt, 1.889 + dy * dt - 4.697 * dt * dt, end + dz * dt);
        g.rotation.set(dt * 4, dt * 7, dt * 4.97);
        g.scale.setScalar(1 - step(dt, 0.679, 1.47));
      }
    if (t >= 18.985 && !hung) {
      const lift = step(t, 19.19, 19.873);
      hero.g.position.y += lift * (1.106 + 0.058 * sin(t * 8.078));
      hero.g.rotation.y += lift * 6.006;
      hero.g.rotation.x += 0.198 * sin(lift * PI);
      hero.g.scale.setScalar(0.231 + 0.103 * lift);
    }
    if (hung) {
      const elapsed = t - 20.873;
      const k = step(elapsed, 0.047, 0.729);
      const swing = 0.28 * cos(3.166 * elapsed + 0.971) * exp(-0.124 * elapsed);
      hanger.rotation.z = swing;
      hanger.rotation.y = -0.486 + 0.294 * sin(elapsed * 1.519);
      hanger.position.y = 2.553 + 0.702 * (1 - k);
      tip.visible = elapsed > 0.66;
      const pos = V(0, -2.613, 0).applyQuaternion(hanger.quaternion).add(hanger.position);
      hero.g.position.copy(pos);
      hero.g.quaternion.copy(hanger.quaternion);
      hero.g.scale.setScalar(0.334);
      hero.body.rotation.x = (blink ? -0.074 : 0) + 0.013 * sin(t * 4);
      hero.tires.forEach(({ tire }) => (tire.rotation.x = t * 6.74));
    }
    // Cut from the two hazards to the prize, then to the driver on the start gantry.
    if (t < 1.646) {
      const slide = step(t, 0, 0.641),
        wide = step(t, 0.683, 1.614);
      const snap = jolt(t - 0.34, 7) + jolt(t - 0.847, 8);
      aim(
        V(
          -2.688 + 2.768 * wide,
          2.73 + slide * 0.437 + wide * 2.886,
          end + 3.454 + slide * 0.803 + wide * 7.644,
        ),
        V(-3.023 + 3.038 * wide, 2.157 + 0.161 * wide, 7.97),
        67 + 0.991 * snap,
        0.073 - 0.114 * slide + 0.024 * snap,
        1,
      );
    } else if (t < 3.115) {
      const d = step(t, 1.646, 3.126);
      aim(
        V(1.235 - 1.778 * d, 2.797 - 0.869 * d, end + 4.949 - 0.751 * d),
        V(0, 1.838, end),
        64,
        -0.069 + 0.107 * d,
        1,
      );
    } else if (t < 5.383) {
      const d = step(t, 3.113, 4.533);
      aim(
        V(0.48 - 0.821 * d, 3.37 - 1.174 * d, -7.879 + 2.371 * d),
        V(0, 3.131 - 1.082 * d, -10.475 + 0.91 * d),
        69.431 + 0.501 * cos(t * 4.103),
        0.054 - 0.087 * d,
        1,
      );
    } else if (tunnel) {
      const k = step(t, 15.911, 17.264);
      const lift = step(t, 16.42, 17.304);
      aim(
        V(
          2.77 + k * 0.853,
          1.128 + lift * 1.069 + 0.284 * step(t, 16.14, 16.44) * (1 - step(t, 16.68, 16.97)),
          -0.547 + k * 3.842,
        ),
        V(race.x, 0.291 + race.y, race.z),
        56.61 + 5.88 * k,
        0.087 - 0.166 * lift,
        1,
      );
    } else if (t < 18.985) {
      const d = step(t, 5.374, 6.664);
      const chase = step(t, 14.331, 15.355) * (1 - step(t, 17.056, 17.914));
      const finish = step(t, 18.375, 18.995);
      const cx = race.x * chase * 0.79;
      const targetZ = mix(-5.112, 1.813, d) + 0.98 * chase * (race.z - 1.584) + 4.891 * finish;
      const height = mix(18.289, 28.762, d) - 16.23 * chase - 16.61 * finish;
      aim(
        V(
          cx + chase * 1.871 + 0.369,
          height,
          targetZ + 0.01 + (1 - d) * 2.276 + chase * 3.226 + finish * 3.777,
        ),
        V(cx + 0.369, 0.771, targetZ),
        49.673 + 0.322 * cos(t * 1.722),
        -0.058 * (1 - d) + chase * 0.077 - 0.055 * finish,
        1,
      );
    } else if (!hung) {
      const d = step(t, 19.083, 20.795);
      aim(
        V(-1.655 + 2.911 * d, 2.614 + 0.11 * cos(t * 3), end + 5.661 - 2.311 * d),
        V(0, 1.689 + 0.805 * target, end),
        64.217 - 1.407 * flare,
        0.078 - 0.102 * d,
        1,
      );
    } else {
      const k = step(t, 20.883, 21.861),
        wide = step(t, 22.228, 24.844);
      const target = hero.g.position;
      if (t >= 25.387) {
        const zoom = step(t, 25.389, 26.399);
        aim(
          V(target.x - 0.88 + 0.934 * zoom, target.y + 0.933, 3.911 - 0.547 * zoom),
          V(target.x, target.y + 0.396, target.z),
          60.23,
          0.077 - 0.108 * zoom,
          1,
        );
      } else
        aim(
          V(
            -0.57 + 1.393 * k + 0.723 * wide,
            1.08 + 1.079 * k + 0.698 * wide,
            3.664 + 0.865 * k + 5.494 * wide,
          ),
          V(
            target.x * (1 - wide),
            target.y + 0.421 + 0.633 * k + 0.281 * wide,
            target.z * (1 - wide) - 1.616 * wide,
          ),
          61.912 + 0.632 * sin(3.13 * t),
          -0.055 + 0.094 * k - 0.073 * wide,
          1,
        );
    }
    motes(t, t > 19.11 && t < 20.86);
    R.render(scene, cam);
    if (output) return R.domElement.toDataURL('image/jpeg', 0.965);
  }
  return frame;
}
