// Drift Shift • Midnight toll plaza
import { wheelDriver } from './wheel_driver.js';
const { sin, cos, PI } = Math;
export function plaza(o) {
  const {
    scene,
    T,
    V,
    group,
    box,
    ball,
    rod,
    ring,
    cyl,
    mesh,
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
    steel,
  } = o;
  roadLight();
  for (const g of [o.lobby, o.garage, o.forest, o.bolt, o.impact, o.bubbles, ...o.crew.map((b) => b.g)])
    g.visible = false;
  scene.background = new T.Color(0x160f3d);
  light.haze.value.set(0.216, 0.11, 0.44);
  light.mist.value = 0.013;
  light.key.value.set(-0.45, 0.83, 0.53).normalize();
  light.sun.value.set(1, 0.944, 0.89);
  const stage = group(scene),
    night = 0x100c27,
    aqua = 0x21f7fa,
    pink = 0xff2869,
    lemon = 0xffdc27,
    sky = 0x1b2b58;
  let seed = 8730;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  // A skyline of individual towers, lit windows, radio masts and warning lights.
  for (let i = -16; i <= 16; i++) {
    let x = i * 2.7,
      z = -18 - rand() * 12,
      h = 8 + rand() * 19;
    box(stage, x, h / 2, z, 2.4, h, 4, rand() > 0.5 ? sky : night);
    box(stage, x, h + 0.13, z, 2.2, 0.22, 3.8, steel);
    if (i % 2) {
      rod(stage, V(x, h, z), V(x, h + 2, z), 0.05, steel);
      ball(stage, x, h + 2, z, 0.085, 0.085, 0.085, pink, 0.1, 1.3, 6);
      glow(stage, x, h + 2, z, 0.9, pink);
    }
    for (let j = 1; j < h - 1; j += 0.91)
      for (let k = -1; k <= 1; k++)
        if (rand() > 0.54)
          box(
            stage,
            x + k * 0.64,
            j,
            z + 2,
            0.45,
            0.32,
            0.05,
            rand() > 0.45 ? 0x4ea2eb : 0xffac79,
            0,
            0.1,
            0.76,
          );
  }
  ball(stage, -6.8, 15.9, -16, 3, 3, 3, 0xffd69a, 0, 1.2, 32);
  glow(stage, -6.8, 15.9, -14, 14, 0xff778d, 0.29);
  // Road and reflected strips of light
  const floor = new T.Mesh(
    new T.PlaneGeometry(65, 67),
    new T.ShaderMaterial({
      vertexShader:
        'varying vec3 wp;void main(){vec4 v=modelMatrix*vec4(position,1.);wp=v.xyz;gl_Position=projectionMatrix*viewMatrix*v;}',
      fragmentShader: `
 varying vec3 wp;
 void main(){
 vec2 p=wp.xz;
 float fleck=fract(sin(dot(floor(p*vec2(16.,75.)),vec2(12.99,76.4)))*18302.);
 float x=p.x+.09*(fleck-.5);
 float tile=step(.987,fract(p.x*.5))*0.6+step(.986,fract(p.y*.5))*.6;
 vec3 c=vec3(.078,.098,.218)+.024*fleck;
 float glow=.34*exp(-abs(p.y)*.19)+.13;
 c+=glow*(vec3(.97,.03,.35)*exp(-abs(x+4.)*.83)+vec3(.16,.41,.99)*exp(-abs(x)*.79)+vec3(.01,.89,.76)*exp(-abs(x-4.)*.83));
 c+=.16*vec3(.33,.56,.91)*exp(-abs(abs(x)-6.6));
 gl_FragColor=vec4(c*(1.-tile*.47),1.);
 }`,
    }),
  );
  floor.rotation.x = -PI / 2;
  stage.add(floor);
  for (let s of [-1, 1]) {
    const x = s * 7;
    box(stage, x, 0.34, 4, 0.65, 0.68, 39, sky, 0.1);
    box(stage, x, 0.71, 4, 0.51, 0.075, 39, aqua, 0, 0.1, 1);
    box(stage, s * 6.2, 0.016, 4, 0.08, 0.019, 39, lemon);
    for (let i = -4; i < 8; i++) {
      let z = i * 3.5;
      box(stage, x, 1.28, z, 0.34, 1.72, 0.38, navy);
      box(stage, x, 2.18, z, 0.39, 0.18, 0.44, pink, 0.04, 0.2, 1.1);
      glow(stage, x, 2.28, z, 1.38, pink);
      box(stage, x, 1.46, z, 0.13, 0.092, 3.5, steel);
      if (i % 2 === 0) {
        rod(stage, V(x, 1.7, z), V(x, 8.5, z), 0.11, navy);
        rod(stage, V(x, 8.5, z), V(x - s * 1.35, 8.5, z), 0.085, navy);
        box(stage, x - s * 1.38, 8.46, z, 1.29, 0.21, 0.6, navy, 0.08);
        box(stage, x - s * 1.38, 8.33, z, 1.12, 0.1, 0.51, white, 0.04, 0.1, 1.3);
        glow(stage, x - s * 1.38, 8.22, z, 2.46, 0xffe6bb, 0.53);
      }
    }
  }
  bake(stage);
  function symbol(g, k, x, y, z, r, c, lit = 0.7) {
    const sh = new T.Shape(),
      count = [10, 4, 3][k];
    for (let i = 0; i < count; i++) {
      let a = (-2 * PI * i) / count,
        R = k === 0 && i % 2 ? 0.485 * r : r;
      sh[i ? 'lineTo' : 'moveTo'](R * sin(a) * (k === 1 ? 0.83 : 1), R * cos(a) - (k === 2 ? 0.18 * r : 0));
    }
    sh.closePath();
    return mesh(
      g,
      new T.ExtrudeGeometry(sh, { depth: 0.07, bevelThickness: 0.026, bevelSize: 0.026, bevelSegments: 2 }),
      x,
      y,
      z,
      c,
      0.5,
      lit,
    );
  }
  function coin() {
    const g = group(scene);
    cyl(g, 0, 0, 0, 0.82, 0.22, 0xe87b14, 0.81, 0.05, 0.82, 48).rotation.x = PI / 2;
    for (let s of [-1, 1]) {
      ring(g, 0, 0, s * 0.118, 0.737, 0.081, lemon, 0.79, 0.24, 48);
      ring(g, 0, 0, s * 0.126, 0.592, 0.023, gold, 0.75);
      for (let i = 0; i < 24; i++)
        ball(
          g,
          0.65 * sin((i * PI) / 12),
          0.65 * cos((i * PI) / 12),
          s * 0.13,
          0.026,
          0.026,
          0.026,
          white,
          0.63,
          0.36,
          5,
        );
      const star = symbol(g, 0, 0, 0, s * 0.11, 0.473, lemon, 0.43);
      if (s < 0) star.rotation.y = PI;
    }
    glow(g, 0, 0, -0.25, 4.56, 0xffac16, 0.61);
    return bake(g);
  }
  const ghost = wheelDriver(o, scene);
  function float(t, x, y, z, scale = 1) {
    ghost.pose(t, 0, 0.83, 0.39 * sin(4 * t));
    ghost.g.position.set(x + 0.093 * sin(3 * t), y + 0.096 * cos(5 * t), z);
    ghost.g.scale.setScalar(scale);
    ghost.g.rotation.set(0.015, 0.144 * sin(3.2 * t), 0.09 * cos(4.5 * t));
  }
  const toll = group(scene),
    arm = group(toll, -2.62, 1.27, 0);
  box(toll, -2.62, 1.01, 0, 0.83, 2.02, 0.93, gold, 0.13);
  box(toll, -2.62, 1.48, 0, 0.86, 0.61, 0.96, black, 0.1);
  box(toll, -2.62, 1.48, 0.5, 0.5, 0.099, 0.065, lemon, 0.025, 0.5, 1.1);
  box(arm, 2.51, 0, 0, 5.6, 0.39, 0.28, white, 0.068);
  for (let i = 0; i < 8; i++)
    box(arm, 0.29 + i * 0.66, 0, 0.004, 0.32, 0.384, 0.296, red, 0.02).rotation.z = -0.33;
  cyl(arm, 0, 0, 0, 0.34, 0.54, navy, 0.6).rotation.x = PI / 2;
  cyl(arm, 0, 0, 0.28, 0.215, 0.1, gold, 0.78).rotation.x = PI / 2;
  bake(arm);
  bake(toll);
  function price(n) {
    let g = group(toll, 0, 3.5, 0);
    box(g, 0, 0, 0, 4.25, 1.63, 0.32, n === 1 ? lemon : pink, 0.24, 0.63, 0.45);
    box(g, 0, 0, 0.14, 4.02, 1.4, 0.22, night, 0.18);
    words(g, n === 1 ? '1 COIN' : '2 COINS', 0, -0.04, 0.264, 3.56, 1.32, n === 1 ? '#ffde28' : '#ff5166');
    return bake(g);
  }
  const one = price(1),
    two = price(2);
  two.visible = false;
  const token = coin();
  function drive(t, x, z, angle, v, scale, steer = 0) {
    car(t, x, z, angle, v, 1, 0, steer, hero);
    hero.g.scale.setScalar(scale);
  }
  return {
    night,
    aqua,
    pink,
    lemon,
    sky,
    stage,
    rand,
    symbol,
    token,
    ghost,
    float,
    toll,
    arm,
    one,
    two,
    drive,
  };
}
