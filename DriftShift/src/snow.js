// Floor 06. A line-up in a snowy Alpine village.
import { wheelDriver } from './wheel_driver.js';
const { PI, sin, cos, abs, exp, max, min, sqrt } = Math;
const tau = 2 * PI;
export function createSnow(o) {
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
    white,
    red,
    navy,
    black,
  } = o;
  roadLight();
  for (const g of [lobby, garage, forest, bolt, impact, bubbles, ...crew.map((b) => b.g)]) g.visible = false;
  scene.background = new T.Color(0x151947);
  light.haze.value.set(0.123, 0.172, 0.388);
  light.mist.value = 0.018;
  light.key.value.set(-0.56, 0.69, 0.51).normalize();
  light.sun.value.set(1, 0.954, 0.91);
  const snow = 0xecfaff,
    cream = 0xffefad,
    honey = 0xffc332,
    berry = 0xdd083b,
    fir = 0x00725f,
    dark = 0x11102a,
    blue = 0x065bee;
  const signs = [0x01926f, blue, berry];
  let seed = 60892;
  function rand() {
    return (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  }
  function belt(g, y, r, t, c, m = 0.3, l = 0) {
    ring(g, 0, y, 0, r, t, c, m, l).rotation.x = PI / 2;
  }
  const world = group(scene);
  // The ground has a broken, sparkling crust and cool shadows near the edges.
  const ground = new T.Mesh(
    new T.PlaneGeometry(130, 130),
    new T.ShaderMaterial({
      uniforms: light,
      vertexShader: `varying vec3 wp;
   void main(){vec4 v=modelMatrix*vec4(position,1.);wp=v.xyz;gl_Position=projectionMatrix*viewMatrix*v;}`,
      fragmentShader: `varying vec3 wp; uniform vec3 haze; uniform float mist;
   float random(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   void main(){
    vec2 p=wp.xz;
    float dist=length(wp-cameraPosition);
    float v=smoothstep(3.,11.,abs(p.x+.4*sin(p.y)));
    vec3 c=mix(vec3(.84,.923,1.),vec3(.39,.55,.81),.14+v*.78+.10*cos(.92*p.y+.4*p.x));
    c+=.026*(random(floor(p*49.))-.5);
    c+=.26*smoothstep(.971,1.,random(floor(p*11.)))*max(0.,1.-length(fract(p*11.)-.5)*2.);
    gl_FragColor=vec4(mix(c,haze,1.-exp(-dist*dist*mist*mist*1.6)),1.);
   }`,
    }),
  );
  ground.rotation.x = -PI / 2;
  world.add(ground);
  const bulb = (g, x, y, z, c, r = 0.074) => ball(g, x, y, z, r, 1.23 * r, r, c, 0.1, 1.23, 7);
  function pine(x, z, h) {
    const g = group(world, x, 0, z);
    g.scale.setScalar(h / 6);
    g.rotation.y = rand() * tau;
    shadow(g, 0, 0.014, 0, 6, 6, 0.83);
    cyl(g, 0, 0.62, 0, 0.26, 1.45, 0x52253a);
    for (let i = 0; i < 4; i++) {
      const r = 1.77 - i * 0.279,
        y = 1.93 + i * 1.13;
      cyl(g, 0, y, 0, 0.05, 2.38, i % 2 ? 0x075462 : 0x07766f, 0.12, 0, r, 12);
      cyl(g, 0, y + 0.34, 0, 0.024, 2.04, snow, 0.08, 0.04, r * 0.932, 12);
      for (let j = 0; j < 12; j++) {
        const a = (tau * (j + 0.5)) / 12;
        const c = [honey, berry, 0x26ffd5, cream][(j + i) % 4];
        bulb(g, sin(a) * r * 0.9, y - 0.81, cos(a) * r * 0.9, c, 0.101);
      }
    }
    bulb(g, 0, 6.82, 0, honey, 0.212);
    glow(g, 0, 6.84, 0, 2.45, gold, 0.67);
    bake(g);
  }
  function chalet(x, z, h, yaw, paint) {
    const g = group(world, x, 0, z);
    g.rotation.y = yaw;
    g.scale.setScalar(h / 6);
    box(g, 0, 2, 0, 5.25, 4, 4.7, paint, 0.1);
    box(g, 0, 4.04, 0, 3.664, 3.664, 4.68, paint).rotation.z = PI / 4;
    for (let i = 0; i < 8; i++) box(g, 0, 0.33 + 0.476 * i, 2.35, 5.22, 0.047, 0.065, 0x40213a);
    for (const s of [-1, 1]) {
      for (const [dy, c] of [
        [0, 0x421933],
        [0.21, snow],
      ]) {
        box(g, s * 1.596, 5.164 + dy, 0, 4.67, 0.33, 5.78, c, 0.117).rotation.z = (-s * PI) / 4;
      }
      for (let j = 0; j < 8; j++) {
        const x = 0.22 + 0.393 * j;
        bulb(g, x * s, 6.42 - x, 2.901, j % 2 ? honey : cream, 0.102);
      }
      box(g, 2.45 * s, 1.92, 2.44, 0.2, 3.84, 0.22, 0x321732, 0.04);
    }
    for (const [x, y] of [
      [-1.54, 2.15],
      [1.54, 2.15],
      [0, 4.63],
      [0, 1.12],
    ]) {
      box(g, x, y, 2.39, 1.25, 1.69, 0.2, 0x401c2c, 0.049);
      box(g, x, y, 2.51, 0.984, 1.455, 0.08, honey, 0.17, 1.04);
      box(g, x, y, 2.586, 0.097, 1.47, 0.085, 0x883321);
      box(g, x, y, 2.59, 1.067, 0.096, 0.09, 0x723237);
      box(g, x, y - 0.82, 2.624, 1.364, 0.16, 0.399, snow, 0.076);
      glow(g, x, y, 2.89, 3.777, 0xff8423, 0.582);
    }
    box(g, -1.59, 5.885, -0.64, 0.72, 1.695, 0.72, 0x883344, 0.065);
    box(g, -1.59, 6.737, -0.64, 0.944, 0.36, 0.91, snow, 0.114);
    bake(g);
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const z = -19 + i * 6.6;
      chalet(
        (13 + rand() * 2) * s,
        z,
        5.5 + 2.4 * rand(),
        -s * (1.07 + rand() * 0.45),
        [0xa93240, 0x225779, 0xae5444, 0x8e3545][i % 4],
      );
      pine((9.6 + rand() * 1.35) * s, z - 3.57, 3 + rand() * 4);
    }
    for (let i = 0; i < 23; i++) {
      const z = i * 2.15 - 22;
      ball(
        world,
        (9 + rand() * 1.9) * s,
        0.08,
        z,
        1.8 + rand(),
        0.51 + rand() * 0.66,
        1.86,
        snow,
        0.07,
        0,
        10,
      );
    }
    for (let i = 0; i < 11; i++) pine(s * (i + rand()) * 2, -24 - rand() * 12, 7 + rand() * 11);
    for (let i = 0; i < 6; i++) pine(s * (6.8 + rand() * 5.17), -9 - i * 2.77, 3.3 + rand() * 5.83);
  }
  chalet(0, -20, 8.17, 0.08, 0xb03d36);
  for (const s of [-1, 1]) chalet(7.21 * s, -17, 5.7, -s * 0.44, 0x285989);
  for (let i = 0; i < 20; i++) {
    const h = 12 + rand() * 16;
    cyl(world, (i - 10) * 5.3, h * 0.5, -45 - rand() * 9, 0.111, h, 0x23356b, 0.02, 0, 10, 7);
  }
  for (let i = 0; i < 360; i++)
    bulb(world, (rand() - 0.5) * 111, 4 + rand() * 40, -39 - rand() * 5, cream, 0.02 + rand() * 0.049);
  function cable(z, y) {
    const g = group(world, 0, y, z);
    for (const s of [-1, 1]) {
      line(
        g,
        [
          [0, 1, 0],
          [4 * s, -0.13, 0],
          [9 * s, 1.12, 0],
        ],
        0.045,
        dark,
      );
      for (let i = 1; i <= 16; i++) {
        const x = i * 0.559,
          Y = -0.13 + ((x - 4) / 4.24) ** 2;
        const c = [0xff3769, honey, 0x2dfffe, cream][i % 4];
        bulb(g, x * s, Y - 0.17, 0, c, 0.104);
        glow(g, x * s, Y - 0.18, 0.08, 1.17, c, 0.43);
      }
    }
    bake(g);
  }
  cable(-13, 8.1);
  cable(-18, 10.03);
  const gate = group(world, 0, 0, -12);
  box(gate, 0, 6.32, 0, 5.42, 1.55, 0.46, honey, 0.211, 0.711);
  box(gate, 0, 6.32, 0.19, 5.2, 1.367, 0.21, 0x19112e, 0.088);
  words(gate, 'FLOOR 06', 0, 6.32, 0.32, 4.356, 1.001, '#ffec72');
  for (const s of [-1, 1]) {
    cyl(gate, s * 2.22, 2.8, 0, 0.138, 5.6, berry);
    for (let j = 0; j < 11; j++) cyl(gate, s * 2.22, 0.265 + j * 0.505, 0, 0.143, 0.216, snow);
    glow(gate, s * 2.33, 6.36, 0.41, 1.54, gold, 0.49);
  }
  box(gate, 0, 7.035, 0, 5.41, 0.335, 0.65, snow, 0.15);
  bake(gate);
  bake(world);
  function carrot(g, x, y, z, k) {
    const n = group(g, x, y, z);
    n.scale.setScalar(k);
    cyl(n, 0, 0, 0.371, 0.038, 0.86, 0xff6812, 0.241, 0.15, 0.198, 24).rotation.x = PI / 2;
    for (let i = 0; i < 3; i++) ring(n, 0, 0, 0.089 + i * 0.193, 0.166 - i * 0.036, 0.013, 0xd54c15);
    ball(n, 0, 0, 0.795, 0.041, 0.046, 0.048, 0xff9233);
    return bake(n);
  }
  function scarf(g, c) {
    const neck = group(g);
    belt(neck, 0, 0.84, 0.21, c);
    belt(neck, -0.17, 0.862, 0.175, c);
    belt(neck, -0.092, 0.99, 0.049, cream);
    belt(neck, 0.082, 1.005, 0.027, cream);
    const end = group(neck, 0.53, -0.006, 0.831);
    end.rotation.set(-0.219, -0.03, 0.208);
    box(end, 0, -0.682, 0, 0.466, 1.45, 0.196, c, 0.094);
    for (const y of [-1.06, -1.233]) box(end, 0, y, 0.001, 0.477, 0.086, 0.2, cream, 0.041);
    for (let i = 0; i < 5; i++) cyl(end, i * 0.086 - 0.172, -1.441, 0, 0.036, 0.16, c);
    ball(neck, 0.517, -0.14, 0.86, 0.302, 0.277, 0.236, c, 0.24);
    bake(end);
    bake(neck);
    return { neck, end };
  }
  function suspect(i) {
    const g = group(scene),
      body = group(g),
      head = group(body, 0, 2.77, 0.018),
      hat = group(head, 0, 0.65, 0),
      c = signs[i];
    shadow(g, 0, 0.021, 0, 5.63, 4.81, 0.785);
    shadow(g, 0, 0.023, 0, 4.38, 4.03, 0.857);
    ball(body, 0, 1.025, 0, 1.334, 1.308, 1.334, snow, 0.13, 0, 36);
    for (let j = 0; j < 3; j++) {
      const y = 0.564 + 0.452 * j;
      ball(body, -0.066, y, 1.31 - 0.4 * (y - 1) ** 2, 0.134, 0.134, 0.084, 0x21172c, 0.59);
    }
    const arms = [];
    for (const s of [-1, 1]) {
      const arm = group(body, 1.02 * s, 1.534, 0);
      arms.push(arm);
      rod(arm, V(), V(0.432 * s, 0.218, 0.14), 0.089, 0x763232);
      rod(arm, V(0.407 * s, 0.198, 0.136), V(0.63 * s, 0.762, 0.36), 0.083, 0x723237);
      ball(arm, 0.427 * s, 0.208, 0.14, 0.093, 0.094, 0.093, 0x713439);
      const mitten = group(arm, 0.63 * s, 0.754, 0.352);
      mitten.rotation.z = -s * 0.351;
      cyl(mitten, 0, -0.162, 0, 0.178, 0.174, cream, 0.15);
      ball(mitten, 0, 0.094, 0, 0.214, 0.298, 0.191, c, 0.27);
      ball(mitten, -0.166 * s, 0.016, 0.076, 0.121, 0.155, 0.118, c, 0.22);
      bake(arm);
      bake(mitten);
    }
    const wrap = scarf(body, c);
    wrap.neck.position.y = 2.042;
    ball(head, 0, 0, 0, 1.035, 0.946, 1.022, snow, 0.115, 0, 40);
    const eyes = [],
      brows = [];
    for (const s of [-1, 1]) {
      const eye = group(head, s * 0.354, 0.112, 0.946);
      ball(eye, 0, 0, 0, 0.151, 0.208, 0.106, dark, 0.24, 0, 20);
      ball(eye, -0.036, 0.068, 0.092, 0.044, 0.058, 0.021, 0xffffff, 0.1, 1);
      ball(eye, 0.044, -0.061, 0.097, 0.022, 0.021, 0.015, 0x83aaff, 0.13, 1);
      ball(head, 0.59 * s, -0.141, 0.804, 0.167, 0.101, 0.046, 0xff8590, 0.184, 0.284).rotation.y = s * 0.69;
      const brow = group(head, 0.362 * s, 0.417, 0.837);
      box(brow, 0, 0, 0, 0.375, 0.084, 0.085, dark, 0.036).rotation.y = s * 0.359;
      eyes.push(bake(eye));
      brows.push(bake(brow));
    }
    for (let k = -3; k <= 3; k++) {
      const x = k * 0.147,
        y = -0.434 + k * k * 0.022;
      ball(head, x, y, sqrt(1 - x * x - y * y) + 0.005, 0.051, 0.056, 0.059, dark, 0.12);
    }
    const nose = carrot(head, 0.006, -0.078, 0.994, 1);
    nose.rotation.x = 0.066;
    cyl(hat, 0, 0, 0, 1.126, 0.133, dark, 0.48, 0, 1.117, 40);
    belt(hat, 0.041, 1.097, 0.047, 0x423359);
    cyl(hat, 0, 0.515, 0, 0.782, 1.019, navy, 0.452, 0, 0.674, 36);
    cyl(hat, 0, 0.322, 0, 0.745, 0.422, c, 0.24, 0, 0.71, 36);
    belt(hat, 0.163, 0.729, 0.028, honey);
    belt(hat, 1.01, 0.767, 0.048, dark);
    ball(hat, -0.065, 1.035, -0.028, 0.77, 0.124, 0.771, snow, 0.136);
    for (const [z, r, color] of [
      [0.745, 0.603, dark],
      [0.799, 0.562, honey],
      [0.849, 0.503, c],
    ])
      cyl(hat, 0, 0.553, z, r, 0.092, color, 0.25, 0.27, r, 44).rotation.x = PI / 2;
    words(hat, 'ABC'[i], 0, 0.56, 0.905, 0.826, 0.971, '#ffffff');
    for (const q of [hat, head, body]) bake(q);
    return { g, body, head, eyes, brows, hat, arms, ...wrap };
  }
  const gap = 4.23,
    men = [0, 1, 2].map(suspect);
  // A and B compress one broad path. C stamps the tread of the two wheels.
  const start = -5.8,
    finish = 4.25,
    distance = finish - start;
  function trail(i) {
    const g = group(scene, gap * (i - 1), 0.01, start);
    if (i < 2) {
      box(g, 0, 0, distance / 2, 1.43, 0.009, distance, 0x94afd8, 0, 1);
      for (const s of [-1, 1]) {
        box(g, 0.679 * s, 0.006, distance / 2, 0.095, 0.013, distance, 0x758fb8, 0, 1);
        box(g, 0.538 * s, 0.009, distance / 2, 0.057, 0.01, distance, 0xaecceb, 0, 1);
        box(g, 0.798 * s, 0.014, distance / 2, 0.16, 0.034, distance, 0xe8faff, 0.036, 0.21);
      }
    } else {
      for (const s of [-1, 1]) {
        const x = s * 0.651;
        box(g, x, 0, distance / 2, 0.471, 0.009, distance, 0x6a8ac5, 0, 0.92);
        for (let j = 0; j < 25; j++)
          for (const d of [-1, 1]) {
            box(
              g,
              x + 0.098 * d,
              0.016,
              j * 0.401 + 0.153,
              0.283,
              0.021,
              0.204,
              0x182b57,
              0.004,
              0.17,
              0.91,
            ).rotation.y = d * 0.529;
          }
      }
    }
    for (let j = 0; j < 89; j++) {
      const f = j / 89,
        r = 0.035 + rand() * 0.106;
      ball(
        g,
        (j % 2 ? 1 : -1) * (0.849 + rand() * 0.223),
        0,
        f * distance,
        r,
        r * 0.733,
        r * 1.35,
        snow,
        0,
        0,
        7,
      );
    }
    return bake(g);
  }
  const trails = men.map((_, i) => trail(i));
  const driver = wheelDriver(o, scene),
    beak = carrot(driver.head, 0, -0.079, 0.626, 0.915);
  const limbs = driver.g.children.filter(
    (c) => c.isGroup && ![driver.head, driver.tail, driver.wheel].includes(c),
  );
  const snowbank = group(driver.g, 0, -1.026, 0);
  ball(snowbank, 0, 0, 0, 0.907, 0.766, 0.794, snow, 0.13, 0.09, 32);
  for (let i = 0; i < 2; i++) ball(snowbank, 0, -0.28 + i * 0.322, 0.774, 0.091, 0.092, 0.079, black);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * tau;
    ball(snowbank, sin(a) * 0.59, 0.589, 0.543 * cos(a), 0.175, 0.124, 0.162, snow, 0.12);
  }
  for (const s of [-1, 1]) {
    rod(snowbank, V(s * 0.667, 0.239, 0.01), V(s * 1.058, 0.602, 0.234), 0.071, 0x732f26);
    ball(snowbank, s * 1.133, 0.704, 0.281, 0.189, 0.223, 0.181, red).rotation.z = -0.42 * s;
    ball(snowbank, s * 0.961, 0.692, 0.378, 0.087, 0.108, 0.086, berry);
    ball(snowbank, s * 1.018, 0.549, 0.209, 0.183, 0.092, 0.183, gold).rotation.z = -0.698 * s;
  }
  bake(snowbank);
  const wrap = scarf(hero.body, berry);
  wrap.neck.position.set(0, 2.011, 0.168);
  wrap.neck.scale.set(0.93, 0.88, 0.976);
  const incoming = group(scene);
  ball(incoming, 0, 0, 0, 2.482, 2.49, 2.478, snow, 0.045, 0.02, 36);
  for (let j = 0; j < 173; j++) {
    const r = 0.068 + rand() * 0.251,
      a = rand() * tau,
      d = rand() * 2 - 1;
    const h = sqrt(1 - d * d);
    ball(incoming, 2.32 * h * sin(a), d * 2.32, 2.32 * h * cos(a), r, r, r, snow, 0.114, 0.08, 9);
  }
  bake(incoming);
  const under = shadow(scene, 0, 0.033, 0, 3.85, 4.173, 0.71);
  const shade = shadow(scene, 0, 0.017, 0, 8, 7, 0.909);
  const arrows = [-1, 1].map((s) => {
    const g = group(scene, gap + s * 1.632, 0.18, -0.477);
    for (const [r, c, h] of [
      [0.189, navy, 0],
      [0.117, honey, 0.179],
    ]) {
      for (const d of [-1, 1]) rod(g, V(0, h, 0), V(s * 0.533, h, d * 0.58), r, c, 0.1, 0.76);
    }
    return bake(g);
  });
  // Reuse a single draw geometry for the larger flakes and snowball fragments.
  const pool = group(scene),
    chunk = group(scene);
  ball(chunk, 0, 0, 0, 1, 1, 1, snow, 0.112, 0.083, 10);
  bake(chunk);
  chunk.visible = false;
  const flakes = Array.from({ length: 530 }, () => {
    const g = chunk.clone();
    pool.add(g);
    g.visible = true;
    const r = rand() ** 3 * 0.042 + 0.013;
    g.scale.setScalar(r);
    return { g, x: rand() * 31 - 15.5, y: rand() * 15, z: rand() * 42 - 20, w: rand(), r };
  });
  const blast = Array.from({ length: 148 }, (_, i) => {
    const g = chunk.clone();
    pool.add(g);
    const a = tau * rand(),
      vel = rand() * 6.41 + 1.79;
    return {
      g,
      dx: sin(a) * vel,
      dy: rand() * 7.09 + 1,
      dz: cos(a) * vel,
      r: 0.047 + rand() ** 2 * 0.422,
      delay: 0.1 * rand(),
    };
  });
  function particles(t) {
    motes(t, false);
    for (const { g, x, y, z, w, r } of flakes) {
      g.position.set(x + sin(w * 7 + t), 15 - ((y + t * (1.42 + 1.4 * w)) % 15), z + 0.515 * sin(t + w * 35));
      g.visible = g.position.distanceTo(cam.position) > 2.41;
    }
    const early = t < 5,
      dt = t - (early ? 1.158 : 20.63);
    for (const { g, dx, dy, dz, r, delay } of blast) {
      const u = dt - delay;
      const y = 1.148 + dy * u - 6.73 * u * u;
      g.visible = u >= 0 && u < 1.712 && y > -0.1;
      if (!g.visible) continue;
      g.position.set((early ? 0 : gap) + dx * u, y, (early ? 0 : finish) + dz * u);
      g.scale.setScalar(r * (1 - step(u, 0.419, 1.704)) * (early ? 1.84 : 1.04));
    }
  }
  function frame(t, output = true) {
    light.clock.value = t;
    const intro = t < 1.416,
      explode = t - 20.63,
      ride = step(t, 10.99, 14.89),
      z = mix(start, finish, ride),
      clue = step(t, 18.05, 18.778);
    const close = t >= 4.091 && t < 10.896;
    for (let i = 0; i < 3; i++) {
      const { g, body, eyes, brows, hat, arms, head, end } = men[i];
      const s = i - 1,
        when = [4.12, 5.91, 8.008][i],
        d = t - when,
        beat = bounce(d, 4),
        spin = sin(4.228 * t + i * 1.72);
      const popping = step(t, 1.421 + i * 0.086, 1.875 + i * 0.105);
      const shake = i === 2 ? step(t, 19.71, 20.631) : 0;
      g.visible = !intro;
      g.position.set(s * gap, 0, z);
      g.scale.setScalar(0.001 + popping + 0.151 * bounce(t - 1.771 - i * 0.116, 4.92));
      body.visible = explode < 0 || i !== 2;
      body.rotation.z = 0.036 * spin + 0.095 * beat + 0.074 * shake * sin(57 * t);
      body.rotation.x = 0.021 * cos(3.76 * t + i) + 0.091 * sin(ride * PI);
      body.scale.y = 1 + 0.016 * spin + 0.087 * beat - 0.177 * shake + 0.082 * shake * cos(t * 41);
      const blink = 1 - 0.974 * max(0, cos(2.87 * t + i * 1.786)) ** 78;
      const look = i === 1 ? step(t, 6.42, 6.97) * (1 - step(t, 7.77, 8.73)) : 0;
      const guilty = i === 0 ? step(t, 4.132, 4.531) * (1 - step(t, 5.57, 6.22)) : 0;
      head.rotation.set(
        0.041 * cos(t * 4.48 + i) + 0.131 * guilty - 0.61 * step(t, 11, 13) * (1 - step(t, 19.36, 20.5)),
        0.125 * sin(3.26 * t + i) - s * 0.19 + 1.644 * look + 0.299 * guilty * sin(t * 12),
        spin * 0.041 + 0.134 * beat - 0.19 * look,
      );
      hat.rotation.set(0.031, 0, -s * 0.098 + 0.042 * cos(t * 2.166) + 0.106 * beat);
      hat.position.y = 0.638 + 0.108 * abs(beat);
      for (const j of [0, 1]) {
        const side = 2 * j - 1;
        arms[j].rotation.z =
          side *
          (spin * 0.307 - 0.206 + 0.503 * beat - 0.84 * look + 0.566 * shake + 0.29 * cos(t * 7.9 + j));
        arms[j].rotation.x = 0.438 + 0.294 * sin(t * 5 + j);
        eyes[j].scale.y = blink;
        brows[j].position.y = 0.445 + 0.049 * sin(t * 5.45 + i + j) + 0.109 * guilty;
        brows[j].rotation.z = side * (0.205 * sin(3 * t + i) - 0.59 * guilty);
      }
      end.rotation.z =
        0.282 + 0.101 * cos(t * 4.387 + i) + 0.242 * step(t, 9, 9.43) * (1 - step(t, 10.31, 10.87));
      trails[i].visible = ride > 0.01;
      trails[i].scale.z = max(0.001, ride);
    }
    for (const [i, g] of arrows.entries()) {
      g.visible = t >= 18.35 && t < 19.99;
      g.position.x = gap + (i * 2 - 1) * (1.26 + 0.324 * abs(cos(5 * t)));
      g.position.z = -1.52 + 1.01 * step(t, 18.456, 20.331);
      g.scale.setScalar(0.99 + 0.151 * bounce(t - 18.42, 2));
    }
    const hide = step(t, 0.836, 1.284);
    incoming.visible = shade.visible = t < 1.416;
    incoming.position.set(-0.14, 2.4, -7.95 + 11.267 * hide);
    incoming.rotation.x = t * 3.1 + hide * 3.6;
    shade.position.z = incoming.position.z;
    hero.g.visible = intro || explode >= 0;
    let jump = 0;
    under.visible = false;
    if (hero.g.visible) {
      const enter = 1 - step(t, -0.38, 0.838),
        drive = sat(explode / 1.981),
        landing = step(t, 21.326, 22.588);
      jump = max(0, 1 - (explode / 0.45 - 1) ** 2);
      const run = intro ? enter : 1 - landing;
      car(
        t,
        intro ? -1.529 * enter : gap - 1.347 * landing,
        intro ? -4.409 * enter : finish + 8.012 * drive * (2 - drive),
        intro ? -0.489 + 0.971 * enter : -0.2 + 0.812 * landing,
        run,
        1,
        0,
        run * 0.95,
        hero,
      );
      hero.g.scale.setScalar(intro ? 0.684 : 0.622);
      hero.g.position.y = 0.025 + jump * 1.411 + 0.21 * abs(bounce(t - 21.531, 7));
      under.visible = jump >= 0.002;
      under.position.set(hero.g.position.x, 0.034, hero.g.position.z);
      under.material.opacity = 0.779 - 0.447 * jump;
      hero.g.rotation.x = -0.188 * jump + 0.077 * bounce(t - 0.792, 6);
      hero.g.rotation.z = 0.133 * jump;
      for (const q of hero.g.children) if (q.isMesh) q.visible = jump < 0.002;
      hero.body.rotation.x = 0.02 * sin(t * 8);
      wrap.end.rotation.z = -0.12 + 0.11 * cos(t * 6.8);
    }
    const ending = t >= 23.293;
    driver.g.visible = (t >= 1.68 && t < 4.091) || ending;
    if (driver.g.visible) {
      const b = step(t, 1.65, 2.285);
      driver.pose(t, 0.42, 0.821, 0.356 * cos(t * 5.5));
      driver.g.scale.setScalar(ending ? 1.116 : 1.528);
      driver.g.position.set(
        ending ? 2.382 : -2 + 2 * b,
        ending ? 2.656 + 0.085 * cos(t * 4.772) : 6.992 + 1.021 * b + 0.11 * sin(t * 6),
        ending ? 11.8 : -4.713,
      );
      driver.g.rotation.set(
        0,
        ending ? 0.641 - 0.883 * step(t, 23.618, 24.313) : 0.13 * sin(t * 4),
        0.072 * sin(t * 6),
      );
      snowbank.visible = beak.visible = ending;
      driver.wheel.visible = driver.tail.visible = !ending;
      for (const limb of limbs) limb.visible = !ending;
      beak.rotation.set(0.075 + 0.486 * step(t, 25.79, 26.2) + 0.32 * bounce(t - 25.151, 3), 0, 0);
      driver.head.rotation.z += ending ? 0.215 * step(t, 24.741, 25.15) : 0;
    }
    // Shoot close enough to read faces. Pull overhead only once the clue is in play.
    if (intro) {
      const d = step(t, 0, 0.934);
      aim(
        V(-2.187 + 1.493 * d, 2.646 - 0.761 * d, 5.66 + 0.917 * d),
        V(-0.867 + 0.859 * d, 1.218 - 0.074 * d, -1.47 + 1.656 * d),
        57.32,
        0.081 - 0.124 * d,
        1,
      );
    } else if (t < 4.091) {
      const d = step(t, 1.38, 2.418),
        pan = step(t, 2.402, 4.121);
      aim(
        V(-0.962 + 1.569 * pan, 4.74 - 0.654 * d, 9.629 + 4.519 * d - 0.765 * pan),
        V(0.299, 3.126 + 0.766 * d, z),
        65.22,
        0.056 - 0.079 * d + 0.025 * pan,
        1,
      );
    } else if (close) {
      const i = t < 5.912 ? 0 : t < 8.012 ? 1 : 2,
        local = t - [4.091, 5.912, 8.012][i],
        x = gap * (i - 1),
        k = step(local, 0, 1.773),
        sc = step(t, 9.182, 9.832);
      aim(
        V(
          x + (i === 0 ? 1 : -1) * (0.822 - 1.21 * k),
          3.161 + 0.61 * k - 1.46 * sc,
          z + 6.46 - 1.409 * k - 0.389 * sc,
        ),
        V(x, 2.574 + 0.344 * k - 0.497 * sc, z + 0.24),
        65.48,
        -0.062 + 0.084 * k + 0.023 * bounce(local, 5),
        1,
      );
    } else if (explode < 0) {
      const rise = step(t, 10.86, 12.631),
        snap = clue,
        low = step(t, 19.316, 20.59);
      const targetZ = mix(z, z - 4.412, rise) + snap * (0.912 + 2.807 * low);
      const radius = 20.932 + 0.421 * cos(t * 1.97) - 10.955 * snap;
      const tilt = 0.172 + 0.926 * rise - 0.323 * low;
      aim(
        V(0.59 + gap * snap, radius * sin(tilt) + 1.146, targetZ + radius * cos(tilt)),
        V(0.53 - 0.22 * snap + gap * snap, 1.146, targetZ),
        65.57,
        0.026 * (1 - rise) - 0.04 * snap,
        1,
      );
    } else if (!ending) {
      const p = hero.g.position;
      const land = step(t, 21.447, 22.696),
        b = jolt(t - 21.534, 7);
      aim(
        V(p.x - 1.721 + 2.022 * land, p.y * 0.3 + 2.323 - 0.827 * land, p.z + 7.396 - 1.419 * land),
        V(p.x, p.y * 0.874 + 0.955, p.z),
        63.964 + 3 * b,
        -0.108 + 0.183 * land - 0.034 * b,
        1,
      );
    } else {
      const k = step(t, 23.336, 24.851);
      aim(
        V(2.137 + 1.09 * k, 2.166 + 0.641 * k, 18.856 - 2.833 * k),
        V(2.661 - 0.254 * k, 1.917 + 0.735 * k, 12.077),
        62.629 - 7.831 * k,
        0.082 - 0.143 * k,
        1,
      );
    }
    particles(t);
    R.render(scene, cam);
    if (output) return R.domElement.toDataURL('image/jpeg', 0.965);
  }
  return frame;
}
