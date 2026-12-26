// Daylight coast above a chain of little terraced islands.
import { piggy, marker } from './pig.js';
const { sin, cos, PI } = Math;
export function coast(o) {
  const {
    scene,
    T,
    V,
    group,
    box,
    ball,
    line,
    rod,
    ring,
    cyl,
    words,
    glow,
    bake,
    hero,
    car,
    roadLight,
    light,
    gold,
    white,
    red,
    navy,
    black,
  } = o;
  roadLight();
  for (const g of [o.lobby, o.garage, o.forest, o.bolt, o.impact, o.bubbles, ...o.crew.map((b) => b.g)])
    g.visible = false;
  const horizon = group(scene);
  scene.background = new T.Color(0x61ceff);
  light.haze.value.set(0.532, 0.827, 1);
  light.mist.value = 0.0131;
  light.key.value.set(-0.47, 0.76, 0.614).normalize();
  light.sun.value.set(1, 0.953, 0.884);
  // View-space gradient without a horizon seam.
  const dome = new T.Mesh(
    new T.SphereGeometry(106, 24, 16),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader:
        'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 dir;
 void main(){
   vec3 v=normalize(dir);float t=smoothstep(-.18,.74,v.y);
   vec3 c=mix(vec3(.9,.973,1.),vec3(.047,.45,.97),pow(t,.46));
   float sun=max(dot(v,normalize(vec3(-.4,.34,-1.))),0.);
   c+=vec3(.42,.244,.041)*pow(sun,21.)+vec3(.69,.75,.66)*smoothstep(.995,.996,sun);
   gl_FragColor=vec4(c,1.);
 }`,
    }),
  );
  dome.renderOrder = -2;
  horizon.add(dome);
  let seed = 91045;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const salt = 0xfafff7,
    sea = 0x0998c6,
    grass = 0x52c752,
    earth = 0xb44a2b,
    sand = 0xffc674;
  cyl(horizon, 0, -18.48, 0, 75, 1, sea, 0.11, 0.73, 75, 64);
  for (let i = 0; i < 470; i++) {
    const x = (rand() - 0.5) * 95,
      z = (rand() - 0.5) * 94;
    box(
      horizon,
      x,
      -17.966,
      z,
      0.36 + rand() * 1.64,
      0.032,
      0.087 + rand() * 0.16,
      i % 7 ? 0x54ddf1 : white,
      0,
      0.14,
      0.56,
    );
  }
  function pine(g, x, y, z, s) {
    cyl(g, x, y + s * 0.42, z, s * 0.12, s * 0.884, earth);
    for (let k = 0; k < 3; k++)
      cyl(
        g,
        x,
        y + s * (0.917 + k * 0.357),
        z,
        0.015,
        s * 0.916,
        [0x027457, 0x039665, 0x16b460][k],
        0.092,
        0.157,
        s * (0.63 - k * 0.125),
        8,
      );
  }
  function rock(x, z, h, r) {
    const y = h - 18;
    cyl(horizon, x, y - h / 2, z, r, h, earth, 0.23, 0.06, r * 1.29, 11);
    for (let i = 0; i < 5; i++) {
      const v = rand() * 6.28,
        rad = r * 0.899,
        ht = h * (0.59 + 0.38 * rand());
      cyl(
        horizon,
        x + rad * sin(v),
        -18 + 0.5 * ht,
        z + rad * cos(v),
        r * 0.27,
        ht,
        0xd46639,
        0.176,
        0.022,
        r * 0.41,
        6,
      );
    }
    cyl(horizon, x, y - 0.38, z, r * 1.1, 0.571, sand, 0.193, 0.165, r * 1.077, 11);
    cyl(horizon, x, y - 0.066, z, r * 1.111, 0.271, grass, 0.196, 0.165, r * 1.09, 11);
    for (let i = 0; i < 4; i++)
      pine(horizon, x + r * 0.658 * sin(1.43 * i), y, z + r * 0.658 * cos(1.43 * i), 0.76 + 1.34 * rand());
    ring(horizon, x, -17.895, z, r * 1.49, 0.209, 0x92fff3, 0.07, 0.87, 28).rotation.x = PI / 2;
  }
  for (let i = 0; i < 23; i++) {
    const r = 24 + rand() * 21;
    rock(r * cos(i * 2.39), r * sin(i * 2.39), 4.97 + 16 * rand(), 1.68 + 3.45 * rand());
  }
  rock(-10.4, -12, 16, 3.8);
  rock(11, -16, 11, 5.9);
  rock(-11.74, 9.6, 6.42, 3.107);
  const tower = group(horizon, -10.4, -2, -12);
  for (let i = 0; i < 5; i++)
    cyl(
      tower,
      0,
      0.79 + 1.54 * i,
      0,
      1.367 - 0.114 * i,
      1.54,
      i % 2 ? red : salt,
      0.441,
      0.16,
      1.481 - 0.114 * i,
      16,
    );
  cyl(tower, 0, 7.77, 0, 1.376, 0.25, navy);
  cyl(tower, 0, 8.48, 0, 0.711, 1.178, 0xffdb37, 0.442, 0.995);
  cyl(tower, 0, 9.386, 0, 0.03, 0.815, red, 0.51, 0.119, 1.167);
  for (let i = 0; i < 6; i++)
    cyl(tower, 0.704 * sin(i * 1.047), 8.48, 0.704 * cos(i * 1.047), 0.048, 1.36, navy);
  glow(tower, 0, 8.58, 0.44, 4.87, 0xffe929, 0.51);
  bake(tower);
  const clouds = Array.from({ length: 24 }, (_, i) => {
    const a = 2.39 * i,
      r = 21 + 25 * rand(),
      g = group(horizon, r * cos(a), 1.2 + rand() * 22, r * sin(a));
    const size = 0.68 + 0.78 * rand();
    for (let k = 0; k < 5; k++) {
      const s = (0.64 + rand()) * size;
      ball(
        g,
        1.48 * (k - 2) * size,
        0.14 + 0.33 * rand(),
        rand(),
        s * 1.7,
        s,
        s * 1.58,
        0xfffaff,
        0.087,
        0.586,
        10,
      );
    }
    bake(g);
    return { g, x: g.position.x };
  });
  bake(horizon);
  const pilot = piggy(o, hero.g);
  pilot.g.position.set(0, 2.447, -0.15);
  pilot.g.scale.setScalar(0.76);
  const redBall = 0xfb164b,
    sky = 0x1265ff,
    yellow = 0xffae0e;
  const orbs = [redBall, sky, yellow].map((c, i) => {
    const g = group(scene),
      shell = group(g);
    ball(shell, 0, 0, 0, 1.491, 1.724, 1.477, c, 0.841, 0.139, 36);
    ball(shell, 0, -0.669, 0, 1.177, 1.198, 1.163, c, 0.73, 0.11, 32);
    cyl(shell, 0, -1.821, 0, 0.15, 0.232, c, 0.616, 0.14, 0.218);
    ring(shell, 0, -1.786, 0, 0.161, 0.044, gold, 0.78).rotation.x = PI / 2;
    ball(shell, -0.584, 0.921, 1.022, 0.215, 0.344, 0.098, 0xfffbe4, 0.13, 0.866, 16).rotation.set(
      -0.541,
      -0.42,
      -0.392,
    );
    ball(shell, -0.312, 1.215, 0.982, 0.105, 0.094, 0.069, white, 0.245, 0.798, 12);
    const m = marker(o, shell, i, white);
    m.position.set(0, -0.048, 1.461);
    m.scale.setScalar(0.811);
    bake(shell);
    const rope = cyl(group(scene), 0, 0, 0, 0.037, 1, 0x4e2935, 0.38, 0.034, 0.037, 7);
    const string = bake(rope.parent);
    function tie(v, s, show = true) {
      g.visible = string.visible = show;
      if (!show) return;
      const end = g.position.clone().add(V(0, -1.86 * s, 0)),
        dir = end.clone().sub(v);
      string.position.copy(v).add(end).multiplyScalar(0.5);
      string.scale.y = dir.length();
      string.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
      g.scale.setScalar(s);
    }
    return { g, tie, shell, m };
  });
  function drive(t, x, y, z, angle, v, scale = 1, steer = 0) {
    car(t, x, z, angle, v, 1, 0, steer, hero);
    hero.g.scale.setScalar(scale);
    hero.g.position.y = y;
    pilot.pose(t, 0.104 * sin(t * 3.86), 0.066 * cos(t * 4.43), Math.pow(0.5 + 0.5 * cos(t * 2.76), 62));
    clouds.forEach(({ g, x }, i) => (g.position.x = x + 3.14 * sin(t * 0.285 + i)));
  }
  return { horizon, orbs, pilot, drive, pine };
}
