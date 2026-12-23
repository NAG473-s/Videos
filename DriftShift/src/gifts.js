// Floor 04. Every light, bounce and horn is driven by the same five phrases.
import horns from './horns.json' with { type: 'json' };
import { wheelDriver } from './wheel_driver.js';
const { PI, cos, sin, abs, max, exp } = Math,
  tau = 2 * PI;
const xs = [-2.86, 0, 2.86];
export function createGifts(o) {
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
    words,
    glow,
    shadow,
    mesh,
    bake,
    aim,
    view,
    at,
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
    bounce,
    gold,
    steel,
    white,
    ice,
    red,
    navy,
    brass,
  } = o;
  roadLight();
  for (const g of [lobby, garage, forest, bolt, impact, bubbles, ...crew.map((b) => b.g)]) g.visible = false;
  scene.background = o.col(0x14204b);
  light.haze.value.set(0.081, 0.162, 0.291);
  light.sun.value.set(1, 0.927, 0.825);
  light.mist.value = 0.018;
  let seed = 1204;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const ruby = 0xd90d3d,
    jade = 0x079657,
    azure = 0x0e65d8,
    trim = 0xffce65,
    mint = 0x4afbea,
    colors = [ruby, jade, azure],
    lights = [0xff4764, 0x45ff8c, 0x55bfff];
  const set = group(scene);
  // A full moon, drifting snow and a small alpine town beyond the hotel terrace.
  const sky = new T.Mesh(
    new T.SphereGeometry(86, 36, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 sky;void main(){sky=position;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 sky;void main(){vec3 v=normalize(sky);vec3 c=mix(vec3(.073,.094,.237),vec3(.113,.574,.684),exp(-3.9*abs(v.y-.03)));c+=vec3(.005,.102,.164)*pow(max(0.,sin(7.*v.y+3.*v.x)),3.);gl_FragColor=vec4(c,1.);}`,
    }),
  );
  scene.add(sky);
  ball(set, -10, 19, -48, 4.3, 4.3, 4.3, 0xfffae6, 0, 1.6, 32);
  glow(set, -10, 19, -43, 26, 0xffdcaf, 0.71);
  for (let i = 0; i < 165; i++) {
    const r = 0.021 + rand() ** 3 * 0.073;
    ball(set, (rand() - 0.5) * 69, rand() * 34, -38 - rand() * 12, r, r, r, white, 0.05, 1.59, 5);
  }
  for (let i = -9; i <= 9; i++) {
    const s = 6 + rand() * 9;
    cyl(set, i * 5.9, -1, -30, 0, s * 1.76, 0x1e4362, 0, 0.03, s * 0.933, 6);
    cyl(set, i * 5.9, -1 + s * 0.672, -30, 0, s * 0.439, 0xc3eeff, 0, 0.68, s * 0.266, 6);
  }
  for (let i = -9; i <= 9; i++) {
    const x = i * 3.25,
      y = 1.4 + rand() * 4.6,
      z = -19 - rand() * 6;
    box(set, x, y - 4, z, 3.04, 8, 2.3, i % 2 ? 0x29315b : 0x274771);
    cyl(set, x, y + 0.589, z, 0, 1.38, 0xe5faff, 0.09, 0.38, 2.327, 4).rotation.y = PI / 4;
    for (let row = 0; row < 4; row++)
      for (let col = -1; col <= 1; col++) {
        box(
          set,
          x + col * 0.815,
          y - 0.769 - row * 1.227,
          z + 1.166,
          0.379,
          0.624,
          0.08,
          rand() > 0.42 ? trim : navy,
          0,
          0.962,
        );
      }
  }
  box(set, 0, -1.376, -2, 49, 0.264, 41, 0xcbe3ff, 0.121, 0.11);
  const deck = group(scene);
  cyl(deck, 0, -0.766, 0, 8.43, 1.476, 0x102343, 0.42, 0, 8.133, 96);
  for (const y of [-0.126, -0.342, -0.929]) cyl(deck, 0, y, 0, 8.474, 0.102, trim, 0.78, 0.235, 8.474, 96);
  cyl(deck, 0, -0.02, 0, 8.413, 0.054, 0x882442, 0.22, 0.11, 8.401, 96);
  for (const r of [2.91, 3.014, 5.576, 5.822, 7.77, 8.14])
    ring(deck, 0, 0.014, 0, r, 0.028, trim, 0.61, 0.233, 100).rotation.x = PI / 2;
  for (let i = 0; i < 68; i++) {
    const a = (tau * i) / 68;
    box(
      deck,
      5.712 * sin(a),
      0.017,
      5.712 * cos(a),
      0.097,
      0.008,
      0.097,
      trim,
      0.001,
      0.34,
      0.61,
    ).rotation.y = a + 0.7854;
  }
  // Faceted gold stars with a raised centre.
  function star(g, x, y, z, r) {
    const vs = [];
    const point = (i) => [
      r * (i % 2 ? 0.449 : 1) * sin((i * PI) / 5),
      r * (i % 2 ? 0.449 : 1) * cos((i * PI) / 5),
      0,
    ];
    for (let i = 0; i < 10; i++) vs.push(0, 0, r * 0.334, ...point(i + 1), ...point(i));
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(vs, 3));
    geo.computeVertexNormals();
    return mesh(g, geo, x, y, z, trim, 0.607, 0.382);
  }
  function pine(x, z, s, pop) {
    const g = group(scene, x, -1.23, z);
    g.scale.setScalar(s);
    cyl(g, 0, 1, 0, 0.332, 2, brass);
    for (let i = 0; i < 5; i++) {
      const r = 2.285 - i * 0.369,
        y = 2.35 + i * 1.203;
      cyl(g, 0, y, 0, 0.073, 2.876, i % 2 ? 0x076253 : 0x09464a, 0.22, 0.042, r, 13);
      cyl(g, 0, y + 0.444, 0, 0.011, 2.247, 0xb6e5f7, 0.13, 0.31, r * 0.822, 13);
      for (let j = 0; j < 13; j++) {
        const a = (tau * (j + 0.37 * i)) / 13;
        const rad = 0.89 * r;
        ball(
          g,
          rad * sin(a),
          y - 1.11,
          rad * cos(a),
          0.127,
          0.152,
          0.127,
          [gold, ruby, ice][j % 3],
          0.72,
          0.224,
          8,
        );
      }
    }
    const spirals = [];
    for (let j = 0; j < 104; j++) {
      const a = j * 0.329;
      const r = 2.401 - 0.0196 * j;
      const x = r * sin(a),
        y = 1.019 + j * 0.0613,
        z = r * cos(a);
      spirals.push([x, y, z]);
      ball(g, x, y, z, 0.056, 0.076, 0.056, j % 4 ? 0xffdb79 : 0xfffce3, 0.123, 1.45, 7);
      if (pop && cos(a) > 0 && j % 2 === 0) glow(g, x, y, z, 0.912, 0xff9f28, 0.538);
    }
    line(g, spirals, 0.021, brass, 0.473, 0.187);
    star(g, 0, 8.056, 0, 0.766);
    glow(g, 0, 8.19, 0.162, 3.09, 0xffb837, 0.573);
    bake(g);
  }
  for (const s of [-1, 1]) {
    pine(5.23 * s, -5.58, 1.249, true);
    pine(8.7 * s, -0.644, 1.451, false);
    pine(2.17 * s, -13.7, 1.327, false);
    pine(11.296 * s, -10, 1.79, false);
    for (let i = 0; i < 10; i++) {
      const x = s * (4.8 + rand() * 4.22),
        z = -4.713 + rand() * 3.086,
        w = 0.74 + rand() * 0.791;
      box(set, x, -1.189 + w / 2, z, w, w, w, colors[i % 3], 0.052, 0.487);
      box(set, x, -1.189 + w / 2, z, 0.177, w + 0.036, w + 0.034, gold, 0.024, 0.585);
    }
  }
  for (let k = 0; k < 2; k++) {
    const garland = [];
    for (let i = 0; i <= 36; i++) {
      const x = (i - 18) * 0.571,
        y = 9.248 + k * 1.711 - 1.09 * cos(x * 0.304),
        z = -7.739 - 1.45 * k;
      garland.push([x, y, z]);
      ball(set, x, y - 0.133, z, 0.076, 0.147, 0.076, i % 3 ? trim : 0xfffdeb, 0.11, 1.4, 8);
      glow(set, x, y - 0.152, z, 1.083, 0xffb748, 0.516);
    }
    line(set, garland, 0.023, brass, 0.251, 0.378);
  }
  const sign = group(scene, 0, 6.918, -6.843);
  box(sign, 0, 0, 0, 5.15, 1.247, 0.228, trim, 0.16, 0.717);
  box(sign, 0, 0, 0.126, 4.974, 1.088, 0.139, 0x101d41, 0.113);
  words(sign, 'FLOOR  04', 0, 0.007, 0.211, 3.141, 0.963, '#fff2c9');
  for (const s of [-1, 1]) {
    star(sign, 2.066 * s, 0, 0.233, 0.267);
    cyl(sign, 1.84 * s, 1.016, 0, 0.033, 1.028, brass);
  }
  bake(set);
  bake(deck);
  bake(sign);
  const snow = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshBasicMaterial({ color: 0xe9f9ff }),
    435,
  );
  snow.frustumCulled = false;
  scene.add(snow);
  const flakes = Array.from({ length: 435 }, () => [
    rand() * 27 - 13.5,
    rand() * 16,
    rand() * 18 - 14.4,
    rand(),
  ]);
  const dummy = new T.Object3D();
  function snowfall(t) {
    flakes.forEach(([x, y, z, r], i) => {
      const h = 14 - ((y + t * (0.662 + 1.079 * r)) % 16);
      dummy.position.set(
        x + 0.556 * sin(t * 0.834 + i * 4.728) + 0.12 * cos(h * 1.5),
        h,
        z + 0.433 * sin(i + 1.08 * t),
      );
      dummy.scale.setScalar((0.014 + 0.043 * r * r) * (z > 1 ? 0.548 : 1));
      dummy.updateMatrix();
      snow.setMatrixAt(i, dummy.matrix);
    });
    snow.instanceMatrix.needsUpdate = true;
  }
  const stand = group(scene, 0, 0, -2.433);
  const driver = wheelDriver(o, stand);
  const transmitter = group(driver.wheel);
  rod(transmitter, V(0.456, 0.408, 0.003), V(0.838, 1.179, 0.033), 0.029, steel, 0.774, 0.194);
  ball(transmitter, 0.838, 1.179, 0.033, 0.098, 0.098, 0.098, ruby, 0.55, 0.923);
  const signalGlow = glow(transmitter, 0.838, 1.179, 0.128, 1.058, red, 0.826);
  bake(transmitter);
  const waves = [0.216, 0.364, 0.552].map((r) => {
    const g = group(transmitter, 0.838, 1.179, 0.033),
      points = [];
    for (let i = 0; i <= 9; i++) {
      const a = -0.226 + i * 0.151;
      points.push([r * sin(a), r * cos(a), 0.044]);
    }
    line(g, points, 0.025, 0xffee63, 0.115, 1.263);
    bake(g);
    return g;
  });
  // Fabric loops follow a closed cubic spline, with a bright edge on the fold.
  function bow(lid, s) {
    const points = [
      [0.066, 0, 0],
      [0.22, 0.263, -0.08],
      [0.691, 0.394, -0.126],
      [0.821, 0.227, -0.098],
      [0.586, 0.076, -0.023],
      [0.103, 0.054, 0.03],
    ].map((p) => V(p[0] * s, p[1], p[2]));
    const curve = new T.CatmullRomCurve3(points);
    const coord = [];
    for (let i = 0; i < 32; i++) {
      const corners = [];
      for (let j = 0; j < 2; j++) {
        const point = curve.getPoint((i + j) / 32);
        for (const z of [-1, 1]) corners.push([point.x, point.y + z * 0.028, point.z + z * 0.136]);
      }
      for (const q of [0, 1, 3, 3, 2, 0, 0, 2, 3, 3, 1, 0]) coord.push(...corners[q]);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(coord, 3));
    geo.computeVertexNormals();
    mesh(lid, geo, 0, 0.231, 0, trim, 0.828, 0.152);
    line(
      lid,
      points.map((p) => [p.x, p.y + 0.266, p.z + 0.135]),
      0.021,
      0xffe6a1,
      0.637,
      0.542,
    );
    box(lid, s * 0.301, 0.208, 0.511, 0.24, 0.048, 0.985, gold, 0.021, 0.733).rotation.y = s * 0.49;
  }
  function parcel(i) {
    const x = xs[i],
      base = group(scene, x, 0.012, 0.09),
      g = group(base),
      lid = group(g, 0, 1.791, 0);
    const dark = [0x780e2a, 0x06603d, 0x103886][i];
    const pad = shadow(base, 0, 0.013, 0, 4.089, 3.407, 0.91);
    const panels = [];
    box(g, 0, 0.053, 0, 2.184, 0.102, 2.184, dark, 0.048, 0.357);
    for (let j = 0; j < 4; j++) {
      const azimuth = group(g);
      azimuth.rotation.y = (j * PI) / 2;
      const panel = group(azimuth, 0, 0.11, 1.039);
      box(panel, 0, 0.8, 0, 2.119, 1.616, 0.091, colors[i], 0.043, 0.39, 0.166);
      box(panel, 0, 0.832, 0.052, 0.344, 1.666, 0.036, trim, 0.016, 0.733, 0.213);
      for (const s of [-1, 1]) {
        box(panel, 0.143 * s, 0.83, 0.078, 0.018, 1.661, 0.017, 0xffeaaa, 0, 0.551, 0.507);
        for (let k = 0; k < 3; k++) {
          star(panel, s * (k === 1 ? 0.782 : 0.464), 0.257 + 0.471 * k, 0.05, 0.106);
          box(
            panel,
            s * (k === 1 ? 0.478 : 0.806),
            0.316 + 0.468 * k,
            0.055,
            0.065,
            0.065,
            0.014,
            0xffc46a,
            0,
            0.35,
            0.375,
          ).rotation.z = PI / 4;
        }
      }
      bake(panel);
      panels.push(panel);
    }
    box(lid, 0, 0, 0, 2.289, 0.373, 2.289, colors[i], 0.082, 0.554, 0.14);
    box(lid, 0, -0.168, 0, 2.294, 0.047, 2.294, dark, 0.02, 0.491);
    for (let j = 0; j < 2; j++) {
      box(lid, 0, 0, 0, 0.366, 0.408, 2.314, trim, 0.026, 0.625, 0.234).rotation.y = (j * PI) / 2;
      bow(lid, j ? 1 : -1);
    }
    box(lid, 0, 0.371, 0, 0.323, 0.289, 0.394, gold, 0.082, 0.863, 0.128);
    bake(lid);
    bake(g);
    const aura = glow(base, 0, 1.156, -0.831, 6.11, lights[i], 0);
    const spark = glow(lid, 0, 0.377, 0.176, 1.963, 0xffd277, 0.287);
    return { base, g, pad, panels, lid, aura, spark };
  }
  const presents = [0, 1, 2].map(parcel);
  const confetti = Array.from({ length: 97 }, (_, i) => {
    const g = group(scene),
      a = tau * rand(),
      s = 0.98 + rand() * 2.9;
    if (i % 5) box(g, 0, 0, 0, 0.068, 0.184, 0.023, [trim, red, ice, white, mint][i % 5], 0.006, 0.39, 0.73);
    else star(g, 0, 0, 0, 0.155);
    bake(g);
    return { g, x: s * cos(a), z: s * sin(a), speed: 4.726 + rand() * 3.561, start: 16.033 + 0.241 * rand() };
  });
  const lamp = [-1, 1].map((s) => glow(hero.g, s * 0.88, 1.06, 2.511, 2.68, 0xffc343, 0.8));
  const beam = glow(scene, 0, 1.77, 0.044, 7, 0xffd262, 0.61);
  const puffs = Array.from({ length: 24 }, (_, i) => {
    const g = group(scene);
    ball(g, 0, 0, 0, 0.127, 0.144, 0.126, i % 2 ? white : ice, 0.141, 0.35, 7);
    bake(g);
    return g;
  });
  function pulse(t, index) {
    const [at, , phrase] = horns[index];
    let start = at,
      out = 0;
    for (const duration of phrase) {
      out = max(
        out,
        step(t, start - 0.024, start + 0.032) *
          (1 - step(t, start + duration - 0.03, start + duration + 0.079)),
      );
      start += duration + 0.149;
    }
    return out;
  }
  function frame(t, output = true) {
    const start = t < 2.635,
      zoom = step(t, 2.876, 4.746),
      open = step(t, 15.972, 16.688);
    const ride = max(0, t - 21.027),
      launch = step(ride, 0.004, 0.649),
      play = step(t, 21.291, 22.823);
    const actor = driver.g;
    const turn = sin(ride * 3.015);
    light.clock.value = t;
    light.mist.value = 0.016 + 0.007 * (1 - step(t, 2.718, 4.08));
    snowfall(t);
    stand.visible = !start;
    driver.pose(t, 0.42, 0, 0.183 * sin(4 * t) + 0.867 * play * turn);
    driver.tail.visible = true;
    const scale = 1.64 + 0.086 * sin(t * 3.167);
    actor.scale.setScalar(scale);
    actor.position.set(
      0.131 * sin(t * 2.844),
      4.153 + 0.137 * sin(3.783 * t) - 0.209 * step(t, 6.38, 7.236) + 0.27 * play,
      0.021 + 0.137 * cos(t * 2.67),
    );
    actor.rotation.set(0.147 + 0.049 * cos(t * 3), 0.113 * sin(t * 2.91), 0.091 * sin(t * 4.178));
    const selected = t >= 6.522 && t < 12.842 ? (t < 8.61 ? 0 : t < 10.777 ? 1 : 2) : -1;
    driver.head.rotation.y = selected < 0 ? 0.138 * sin(t * 2.547) : (selected - 1) * 0.517;
    driver.head.rotation.x = selected < 0 ? 0.096 * sin(t * 2.146) : 0.393;
    transmitter.visible = ride > 0.243;
    transmitter.rotation.z = -0.814 * driver.wheel.rotation.z;
    transmitter.scale.setScalar(max(0.001, step(ride, 0.247, 0.611)));
    signalGlow.material.opacity = 0.571 + 0.363 * sin(t * 21);
    waves.forEach((g, i) => (g.visible = (t * 1.954) % 1 > i * 0.272));
    sign.visible = t >= 3.641 && t < 15.953 && selected < 0;
    for (let i = 0; i < 3; i++) {
      const { base, g, pad, panels, lid, aura, spark } = presents[i];
      const time = t - (3.26 + i * 0.193),
        b = step(time, 0.024, 0.898),
        j = pulse(t, i + 1);
      const show = i === 1 ? open : 0;
      base.visible = !start && time > 0;
      const clearance = i === 1 ? step(t, 18.232, 18.966) : step(t, 16.019, 16.69);
      base.scale.setScalar(max(0.001, 1 - clearance * 0.999));
      base.position.x = xs[i] * (1 + 0.332 * clearance);
      pad.material.opacity = b * 0.767;
      g.position.y = (1 - b) * 4.816 + 0.317 * abs(bounce(time - 0.893, 5.77)) + 0.23 * j;
      g.rotation.y = (i - 1) * -0.14 + 0.374 * (1 - b) + 0.057 * sin(t * 22) * j;
      g.rotation.z = 0.122 * (i - 1) * (1 - b) + 0.057 * sin(t * 29) * j;
      g.scale.set(1 + 0.024 * j, 1 + 0.054 * j, 1 + 0.024 * j);
      panels.forEach((p, k) => (p.rotation.x = (k === 0 ? 1.531 : 1.324) * show));
      lid.position.set(show * 2.46, 1.791 + 5.25 * show + 2.55 * sin(PI * show) + 0.173 * j, -0.211 * show);
      lid.rotation.set(-1.647 * show, -0.4 * show, -2.16 * show + 0.051 * j * cos(t * 27));
      lid.visible = show < 1;
      aura.material.opacity = 0.077 + 0.612 * j + 0.371 * show;
      spark.material.opacity = 0.183 + 0.462 * j;
    }
    const fly = step(t, 16.011, 16.866),
      fall = step(t, 17.886, 18.937);
    beam.material.opacity = 0.994 * sin(PI * step(t, 15.929, 16.744)) + 0.265 * (1 - fall);
    beam.visible = t > 15.961 && t < 18.95;
    for (const { g, x, z, speed, start } of confetti) {
      const dt = t - start;
      g.visible = dt > 0 && dt < 1.993;
      if (g.visible) {
        const y = 1.8 + speed * dt - 4.9 * dt * dt;
        g.position.set(x * dt, y, z * dt + 0.04);
        g.visible = y > 0.081;
        g.rotation.set(dt * 4 + x, dt * 8 + z, dt * 4.649 * x);
        g.scale.setScalar(0.869 * (1 - step(dt, 1.197, 1.985)));
      }
    }
    // Drop the prize onto the carpet, then travel a small figure eight on the stage.
    const intro = step(t, 0, 1.313),
      beep = pulse(t, start ? 0 : 4);
    const r = ride,
      phase = 2.1 * r;
    const cx = 1.195 * sin(phase) * launch,
      cz = 2.93 * (1 - exp(-1.61 * r)) + 0.695 * sin(2 * phase) * launch;
    const yaw = Math.atan2(
      2.5095 * cos(phase) * launch,
      4.72 * exp(-1.61 * r) + 2.919 * cos(2 * phase) * launch,
    );
    const tiny = 0.326 + 0.028 * sin(PI * fly);
    const arc = start
      ? -0.352 + 0.288 * intro
      : mix(1.47, -0.147, fly) + 0.24 * sin((t - 16.855) * 2.617) * (1 - fall) + yaw * launch;
    car(
      t,
      start ? 0 : cx,
      start ? 0 : cz,
      arc,
      start ? 0.477 : launch * 1.462,
      1,
      0,
      start ? 0.33 : turn * launch * 0.901,
      hero,
    );
    hero.g.visible = start || t > 16.108;
    hero.g.scale.setScalar(start ? 1 : tiny);
    const elevation =
      (1 - fall) * (1.156 + 1.553 * fly + 0.031 * cos(t * 6)) + 0.154 * abs(bounce(t - 18.937, 6));
    hero.g.position.y = start ? 0.016 : 0.021 + elevation;
    hero.body.rotation.x = (start ? 0 : 0.187 * sin(PI * fly) + 0.113 * bounce(t - 18.934, 4)) - 0.046 * beep;
    lamp.forEach((g) => (g.material.opacity = 0.077 + 0.923 * beep));
    puffs.forEach((g, i) => {
      const dt = (i * 0.618 + t * 1.704) % 1;
      const a = max(0, r - dt * 0.513),
        p = a * 2.1;
      g.visible = r > 0.493;
      g.position.set(
        1.195 * sin(p) * step(a, 0.004, 0.649) + 0.331 * (i % 2 ? 1 : -1),
        0.101 + 0.36 * dt,
        2.93 * (1 - exp(-1.61 * a)) + 0.695 * sin(2 * p) * step(a, 0.004, 0.649) - 0.17,
      );
      g.scale.setScalar(0.749 * sin(PI * dt));
    });
    if (start) {
      view(
        hero.g,
        [1.769 - 1.583 * intro, 1.481 + 0.89 * intro, 6.397 + 1.837 * intro],
        [0, 0.984, 0.47],
        65 - 0.802 * beep,
        -0.073 + 0.121 * intro,
        1,
      );
    } else if (t < 6.522) {
      aim(
        V(0.423 - 0.684 * zoom, 4.446 + 0.446 * zoom, 1.292 + 9.921 * zoom),
        V(0, 4.053 - 1.366 * zoom, -2.216 + 2.099 * zoom),
        58 + 12 * zoom,
        -0.063 + 0.081 * zoom,
        1,
      );
    } else if (t < 12.842) {
      const i = selected;
      const k = step(t, 6.531 + 2.112 * i, 8.633 + 2.112 * i);
      const x = xs[i],
        j = pulse(t, i + 1);
      aim(
        V(x + (1 - i) * 0.862 + 0.602 - k * 1.212, 2.064 + k * 0.922, 5.673 - 0.403 * k),
        V(x, 1.51 + j * 0.128, 0),
        58.664 - j * 1.266,
        0.084 * (i - 1) * cos(k * 3.142) + 0.017 * j,
        1,
      );
    } else if (t < 15.978) {
      const k = step(t, 12.842, 15.932);
      aim(
        V(0.276 - 0.33 * k, 5.097 - 0.983 * k, 11.44 - 0.187 * k),
        V(0, 2.489, 0.083),
        69.41 - 0.676 * k,
        0.012 * cos(2.31 * t),
        1,
      );
    } else if (t < 18.895) {
      const k = step(t, 15.983, 16.95);
      aim(
        V(0.187 + 1.227 * k + 0.203 * cos(t * 3), 3.029 + 0.133 * k + 1.103 * fall, 8.051 - 2.484 * k),
        V(0, 1.723 + 1.049 * k - 2.406 * fall, 0.149),
        60.872 - 3 * k - 0.836 * beep,
        -0.043 + 0.101 * k,
        1,
      );
    } else if (t < 21.081) {
      const k = step(t, 19.151, 21.064);
      aim(
        V(-1.502 + 1.784 * k, 1.009 + 2.41 * k, 3.124 + 5.875 * k),
        V(0, 0.307 + 1.633 * k, 0.181),
        55 + 9 * k,
        -0.045 + 0.065 * k,
        1,
      );
    } else if (t < 23.047) {
      const k = step(t, 21.068, 23.058);
      aim(
        V(0.486 - 1.245 * k, 1.425 + 3.983 * k, 6.064 + k * 2.453),
        V(cx * 0.927, 0.494, cz),
        61,
        0.053 * cos(r * 4),
        1,
      );
    } else if (t < 24.845) {
      const k = step(t, 23.047, 24.845);
      aim(
        V(-0.313 + 1.137 * k, 3.51 + 0.645 * k, 3.121 + 0.51 * k),
        V(0.19, 3.587, -1.709),
        63,
        -0.044 + 0.087 * k,
        1,
      );
    } else {
      const k = step(t, 24.845, 26.498);
      aim(
        V(-1.943 + 3.42 * k, 3.394 + 0.663 * k, 9.424 - 0.349 * k),
        V(0.568 * cx, 2.298, 0.335),
        63 - 0.437 * k,
        -0.041 + 0.081 * k,
        1,
      );
    }
    motes(t, false);
    R.render(scene, cam);
    if (output) return R.domElement.toDataURL('image/jpeg', 0.965);
  }
  return frame;
}
