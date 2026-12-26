import { createLift } from './lift.js';
import { createBrakes } from './brakes.js';
import { createBank } from './bank.js';
import { createCoin } from './coin.js';
import { createTunnel } from './tunnel.js';
import { createSnow } from './snow.js';
import { createTracks } from './tracks.js';
import * as T from 'three';
import { createGifts } from './gifts.js';
import { createRace } from './cars.js';
import { createBellGame } from './bells.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const params = new URLSearchParams(location.search),
  mode = params.get('mode'),
  portrait = [
    'short',
    'bells',
    'cars',
    'gifts',
    'tracks',
    'snow',
    'tunnel',
    'coin',
    'bank',
    'brakes',
    'lift',
  ].includes(mode),
  size = Number(params.get('size') || 1280);
const w = portrait ? Math.round((size * 9) / 16) : size,
  h = portrait ? size : Math.round((size * 9) / 16);
const R = new T.WebGLRenderer({
  antialias: true,
  preserveDrawingBuffer: true,
  powerPreference: 'high-performance',
});
R.setSize(w, h);
document.body.appendChild(R.domElement);
const cam = new T.PerspectiveCamera(42, w / h, 0.08, 135),
  scene = new T.Scene();
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  { PI: p, sin, cos, min, max, abs, pow } = Math,
  tau = p * 2;
const sat = (x) => min(1, max(0, x)),
  mix = (a, b, t) => a + (b - a) * t,
  smooth = (x) => ((x = sat(x)), x * x * (3 - 2 * x)),
  step = (t, a, b) => smooth((t - a) / (b - a));
let seed = 424;
const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
function group(parent, x = 0, y = 0, z = 0) {
  let a = new T.Group();
  a.position.set(x, y, z);
  parent.add(a);
  return a;
}
const col = (c) => new T.Color(c).convertLinearToSRGB(),
  uniform = (value) => ({ value });
let light = {
  key: uniform(V(-0.47, 0.84, 0.35).normalize()),
  haze: uniform(V(0.055, 0.105, 0.17)),
  mist: uniform(0.017),
  warmth: uniform(0.1),
  sun: uniform(V(1, 0.93, 0.8)),
  clock: uniform(0),
};
const paint = new T.ShaderMaterial({
  uniforms: light,
  vertexShader: `
attribute vec3 ink;
attribute vec2 finish;
varying vec3 rgb,world,n;
varying vec2 fx;
void main(){
 vec4 pos=modelMatrix*vec4(position,1.);
 n=mat3(modelMatrix)*normal;
 world=pos.xyz;rgb=ink;fx=finish;
 gl_Position=projectionMatrix*viewMatrix*pos;
}`,
  fragmentShader: `
uniform vec3 key,haze,sun;
uniform float mist,warmth;
varying vec3 rgb,world,n;
varying vec2 fx;
void main(){
 vec3 N=normalize(n),v=cameraPosition-world;
 float dist=length(v); v=normalize(v);
 float lam=dot(N,key),up=N.y*.5+.5;
 float rim=1.-abs(dot(N,v)),m=fx.x;
 vec3 sky=vec3(.39,.46,.59)+up*vec3(.18,.21,.23);
 vec3 light=sky+sun*(max(0.,lam)*.59+.08)-vec3(.13,.135,.13);
 vec3 env=reflect(-v,N);
 float s=max(0.,dot(env,key));
 vec3 base=rgb*light;
 base+=sun*(pow(s,34.)*.7+pow(s,5.)*.17)*m;
 base+=vec3(.62,.86,1.)*pow(max(dot(env,normalize(vec3(.58,.4,-.78))),0.),14.)*m*.6;
 base+=vec3(.38,.72,.92)*rim*rim*(.08+.39*m)*up;
 base+=vec3(1.,.51,.22)*max(-lam,0.)*pow(rim,2.)*.43;
 base+=vec3(.13,.045,.02)*warmth*(1.-up);
 base+=m*vec3(.19,.21,.25)*smoothstep(.41,.44,env.y)*(1.-smoothstep(.48,.66,env.y));
 base=mix(base,rgb,fx.y)+max(0.,fx.y-1.)*.22;
 float fog=min(.95,1.-exp(-dist*dist*mist*mist));
 gl_FragColor=vec4(mix(base,haze,fog),1.);
}`,
});
const gold = 0xffac37,
  brass = 0xb66023,
  navy = 0x192442,
  steel = 0x426081,
  black = 0x101324,
  white = 0xfff5dc,
  red = 0xf02c23,
  deep = 0x921031,
  ice = 0x42ddfc,
  aqua = 0x16a8c8;
let geometries = new Map();
function geo(id, make) {
  if (!geometries.has(id)) geometries.set(id, make());
  return geometries.get(id);
}
function mesh(g, geometry, x, y, z, c, m = 0.28, l = 0) {
  let o = new T.Mesh(geometry, paint);
  o.position.set(x, y, z);
  g.add(o);
  o.userData = { c, m, l };
  return o;
}
function box(g, x, y, z, a, b, d, c, r = 0, m = 0.28, l = 0) {
  const k = [a, b, d, r].join('/');
  return mesh(
    g,
    geo(k, () => (r ? new RoundedBoxGeometry(a, b, d, 1, r) : new T.BoxGeometry(a, b, d))),
    x,
    y,
    z,
    c,
    m,
    l,
  );
}
function ball(g, x, y, z, a, b, d, c, m = 0.25, l = 0, seg = 16) {
  return mesh(
    g,
    geo('s' + [a, b, d, seg].join('/'), () =>
      new T.SphereGeometry(1, seg, Math.ceil(seg * 0.66)).scale(a, b, d),
    ),
    x,
    y,
    z,
    c,
    m,
    l,
  );
}
function cyl(g, x, y, z, a, h, c, m = 0.32, l = 0, b = a, seg = 20) {
  return mesh(
    g,
    geo('c' + [a, b, h, seg].join('/'), () => new T.CylinderGeometry(a, b, h, seg)),
    x,
    y,
    z,
    c,
    m,
    l,
  );
}
function ring(g, x, y, z, r, d, c, m = 0.5, l = 0, seg = 32) {
  return mesh(
    g,
    geo('r' + [r, d, seg].join('/'), () => new T.TorusGeometry(r, d, 7, seg)),
    x,
    y,
    z,
    c,
    m,
    l,
  );
}
function rod(g, a, b, r, c, m = 0.35, l = 0, r2 = r, s = 10) {
  let v = b.clone().sub(a),
    o = cyl(g, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, r, v.length(), c, m, l, r2, s);
  o.quaternion.setFromUnitVectors(V(0, 1, 0), v.normalize());
  return o;
}
function line(g, points, r, c, m = 0.4, l = 0) {
  let path = new T.CatmullRomCurve3(points.map((q) => V(...q)));
  return mesh(g, new T.TubeGeometry(path, points.length * 4, r, 7, false), 0, 0, 0, c, m, l);
}
// Bake static parts together. Joints and decals stay separate.
function bake(g) {
  let parts = [];
  for (const o of [...g.children]) {
    if (!o.isMesh || o.material !== paint) continue;
    o.updateMatrix();
    let b = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    b.applyMatrix4(o.matrix);
    b.deleteAttribute('uv');
    const n = b.attributes.position.count,
      C = col(o.userData.c),
      rgb = new Float32Array(n * 3),
      fx = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      rgb[3 * i] = C.r;
      rgb[3 * i + 1] = C.g;
      rgb[3 * i + 2] = C.b;
      fx[2 * i] = o.userData.m;
      fx[2 * i + 1] = o.userData.l;
    }
    b.setAttribute('ink', new T.BufferAttribute(rgb, 3));
    b.setAttribute('finish', new T.BufferAttribute(fx, 2));
    parts.push(b);
    g.remove(o);
  }
  if (parts.length) g.add(new T.Mesh(mergeGeometries(parts), paint));
  return g;
}
function texture(draw, W = 256, H = 256) {
  let canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  draw(canvas.getContext('2d'), W, H);
  let t = new T.CanvasTexture(canvas);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}
const radial = texture((c, W, H) => {
  let r = c.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (let [n, a] of [
    [0, 1],
    [0.22, 0.75],
    [0.56, 0.23],
    [1, 0],
  ])
    r.addColorStop(n, 'rgba(255,255,255,' + a + ')');
  c.fillStyle = r;
  c.fillRect(0, 0, W, H);
});
function shadow(g, x, y, z, a, b, opacity = 0.83) {
  let m = new T.MeshBasicMaterial({
    map: radial,
    color: 0x050516,
    transparent: true,
    opacity,
    depthWrite: false,
  });
  let o = new T.Mesh(new T.PlaneGeometry(a, b), m);
  o.rotation.x = -p / 2;
  o.position.set(x, y, z);
  g.add(o);
  return o;
}
function glow(g, x, y, z, s, c, opacity = 0.5) {
  let o = new T.Sprite(
    new T.SpriteMaterial({
      map: radial,
      color: c,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  o.position.set(x, y, z);
  o.scale.setScalar(s);
  g.add(o);
  return o;
}
await document.fonts.load('64px Race');
function words(g, text, x, y, z, width, height, color = '#fff5cd', rot = 0) {
  let map = texture(
    (c, W, H) => {
      c.fillStyle = color;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '122px Race';
      c.fillText(text, W / 2, H * 0.466, W * 0.96);
    },
    Math.ceil((width / height) * 140),
    140,
  );
  let o = new T.Mesh(
    new T.PlaneGeometry(width, height),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  o.position.set(x, y, z);
  o.rotation.y = rot;
  g.add(o);
  return o;
}
function aim(eye, target, fov = 42, roll = 0, zoom = 1.42) {
  cam.fov = portrait ? Math.min(96, fov * zoom) : fov;
  cam.updateProjectionMatrix();
  cam.position.copy(eye);
  cam.lookAt(target);
  cam.rotateZ(roll);
}
function at(g, x, y, z) {
  return g.localToWorld(V(x, y, z));
}
function view(g, eye, target, f = 42, roll = 0, zoom = 1.42) {
  aim(at(g, ...eye), at(g, ...target), f, roll, zoom);
}
// The car's nose points down local +Z.
function rally() {
  const g = group(scene),
    body = group(g),
    tires = [],
    brushes = [];
  shadow(g, 0, 0.026, 0, 4.7, 7, 0.96);
  shadow(g, 0, 0.03, 0, 3.8, 5.6, 0.79);
  box(body, 0, 0.52, 0, 2.14, 0.42, 4.22, black, 0.12);
  box(body, 0, 0.87, 0, 2.25, 0.78, 4.42, red, 0.19, 0.68);
  box(body, 0, 1.22, 1.37, 2.11, 0.16, 1.56, red, 0.078, 0.82).rotation.x = 0.065;
  box(body, 0, 0.57, 2.18, 2.24, 0.39, 0.24, red, 0.08);
  box(body, 0, 0.37, 2.22, 2.3, 0.102, 0.34, black, 0.039);
  box(body, 0, 0.83, 2.192, 1.47, 0.56, 0.14, navy, 0.061);
  for (let i = 0; i < 5; i++) box(body, 0, 0.64 + i * 0.089, 2.271, 1.3, 0.018, 0.02, steel);
  for (let s of [-1, 1]) {
    box(body, s * 0.72, 0.55, 2.292, 0.42, 0.19, 0.05, black, 0.02);
    box(body, s * 0.862, 1.036, 2.17, 0.486, 0.263, 0.165, black, 0.05);
    box(body, s * 0.862, 1.058, 2.256, 0.43, 0.134, 0.025, 0xfff9c4, 0.014, 0.1, 1.2);
    box(body, s * 0.998, 0.948, 2.253, 0.15, 0.046, 0.026, gold, 0, 0, 1);
    glow(body, 0.87 * s, 1.06, 2.31, 1.25, 0xffbe5b, 0.6);
    box(body, s * 0.31, 1.305, 1.33, 0.16, 0.012, 1.49, white).rotation.x = 0.065;
    box(body, s * 1.123, 0.9, 0.09, 0.026, 0.55, 1.28, white, 0.009);
    words(body, '47', s * 1.144, 0.91, 0.06, 0.65, 0.59, '#111a30', (s * p) / 2);
    for (let i = 0; i < 4; i++)
      box(body, s * 1.146, 0.91, 0.49 + i * 0.066, 0.017, 0.448, 0.038, i % 2 ? red : gold).rotation.x = -0.3;
    box(body, s * 1.074, 0.44, 0, 0.18, 0.17, 3.7, navy, 0.04);
    box(body, s * 1.095, 1.35, 0.405, 0.46, 0.082, 0.14, black, 0.031).rotation.z = s * 0.21;
    box(body, s * 1.327, 1.41, 0.4, 0.288, 0.185, 0.217, gold, 0.058, 0.74);
    box(body, s * 0.78, 1.45, -1.815, 0.088, 0.54, 0.27, black, 0.016).rotation.x = -0.25;
    box(body, s * 1.112, 1.74, -1.915, 0.067, 0.263, 0.627, red, 0.03);
    box(body, s * 0.825, 0.985, -2.208, 0.49, 0.204, 0.044, 0xff2b21, 0.014, 0, 1);
    glow(body, s * 0.83, 1, -2.26, 0.69, red, 0.7);
    for (let z of [-1.4, 1.41]) {
      let x = s * 1.05;
      box(body, x, 0.97, z, 0.415, 0.512, 1.34, red, 0.147, 0.66);
      box(body, x, 0.725, z, 0.452, 0.56, 1.27, navy, 0.15);
      shadow(g, s * 1.04, 0.033, z, 1.56, 1.83, 0.9);
      let joint = group(g, x, 0.556, z),
        tire = group(joint);
      cyl(tire, 0, 0, 0, 0.554, 0.501, black, 0.21, 0, 0.554, 28).rotation.z = p / 2;
      for (let i = 0; i < 20; i++) {
        let a = (tau * i) / 20;
        box(tire, 0, 0.547 * sin(a), 0.547 * cos(a), 0.477, 0.12, 0.038, 0x222033).rotation.x = -a;
      }
      cyl(tire, s * 0.255, 0, 0, 0.368, 0.066, navy).rotation.z = p / 2;
      ring(tire, s * 0.29, 0, 0, 0.355, 0.043, white).rotation.y = p / 2;
      ring(tire, s * 0.26, 0, 0, 0.466, 0.015, 0xffab29).rotation.y = p / 2;
      for (let i = 0; i < 5; i++) {
        let a = (tau * i) / 5;
        box(
          tire,
          s * 0.297,
          0.193 * sin(a),
          0.193 * cos(a),
          0.04,
          0.089,
          0.323,
          white,
          0.014,
          0.52,
        ).rotation.x = -a + 0.14;
      }
      cyl(tire, s * 0.335, 0, 0, 0.101, 0.073, brass, 0.7).rotation.z = p / 2;
      bake(tire);
      tires.push({ joint, tire, z });
    }
  }
  box(body, 0, 1.702, -1.91, 2.22, 0.135, 0.544, black, 0.036).rotation.x = 0.093;
  box(body, 0, 0.548, 2.311, 0.78, 0.203, 0.04, gold, 0.015);
  words(body, 'MOP  47', 0, 0.552, 2.335, 0.63, 0.184, '#130f28');
  for (let i = -1.5; i < 2; i++) {
    cyl(body, i * 0.356, 1.14, 2.239, 0.169, 0.154, navy).rotation.x = p / 2;
    cyl(body, i * 0.356, 1.14, 2.326, 0.127, 0.032, 0xffffda, 0.08, 1.12).rotation.x = p / 2;
    glow(body, i * 0.356, 1.14, 2.381, 0.66, 0xffcd6b, 0.52);
  }
  // Faceted greenhouse, racing pillars, roof and intake
  const A = [
    [-1, 1.23, 0.9],
    [1, 1.23, 0.9],
    [1, 1.23, -1.68],
    [-1, 1.23, -1.68],
  ];
  const B = [
    [-0.836, 1.972, 0.177],
    [0.836, 1.972, 0.177],
    [0.836, 1.972, -1.132],
    [-0.836, 1.972, -1.132],
  ];
  for (let i = 0; i < 4; i++) {
    let j = (i + 1) % 4,
      v = [A[i], A[j], B[j], A[i], B[j], B[i]];
    let geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(v.flat(), 3));
    geo.computeVertexNormals();
    mesh(body, geo, 0, 0, 0, 0x183a58, 0.65);
    rod(body, V(...A[i]), V(...B[i]), 0.063, red);
    rod(body, V(...A[i]), V(...A[j]), 0.05, red);
  }
  for (let s of [-1, 1]) rod(body, V(s, 1.23, -0.56), V(0.836 * s, 1.98, -0.56), 0.052, black);
  box(body, 0, 1.975, -0.47, 1.84, 0.151, 1.53, red, 0.068, 0.66);
  box(body, 0, 1.835, 0.293, 1.68, 0.176, 0.04, black, 0.013).rotation.x = -0.788;
  words(body, 'GRAVEL HEARTS', 0, 1.846, 0.328, 1.38, 0.191, '#fffae5').rotation.x = -0.777;
  box(body, 0, 1.38, 1.145, 0.796, 0.17, 0.415, black, 0.06);
  for (let j = 0; j < 3; j++) box(body, 0, 1.36 + j * 0.043, 1.354, 0.6, 0.011, 0.01, steel);
  bake(body);
  const kit = group(g);
  for (let s of [-1, 1]) {
    let arm = group(kit, s * 1.83, 0, 0.12),
      brush = group(arm);
    rod(arm, V(-s * 0.89, 0.827, -0.15), V(0, 0.633, 0), 0.161, navy);
    rod(arm, V(-s * 0.85, 0.875, 0.21), V(0, 0.731, 0), 0.086, gold);
    cyl(arm, 0, 0.63, 0, 0.26, 0.4, brass);
    cyl(arm, 0, 0.8, 0, 0.3, 0.114, gold, 0.77);
    cyl(brush, 0, 0.48, 0, 0.785, 0.23, navy);
    cyl(brush, 0, 0.58, 0, 0.77, 0.13, gold, 0.78, 0, 0.61);
    cyl(brush, 0, 0.41, 0, 0.789, 0.07, ice, 0, 0.69);
    for (let i = 0; i < 22; i++) {
      let a = (tau * i) / 22,
        x = cos(a),
        z = sin(a);
      rod(
        brush,
        V(x * 0.818, 0.039, z * 0.818),
        V(x * 0.619, 0.404, z * 0.619),
        0.11,
        [0x39c8e8, white, 0x50eafa][i % 3],
        0.24,
        0.1,
        0.152,
        8,
      );
      if (i % 2 === 0) box(brush, 0.521 * x, 0.649, 0.521 * z, 0.246, 0.017, 0.09, black).rotation.y = -a;
    }
    shadow(arm, 0, 0.024, 0, 2.52, 2.54, 0.92);
    bake(arm);
    bake(brush);
    brushes.push({ arm, brush, s });
  }
  const bow = group(g, 0, 2.05, -0.46);
  cyl(bow, 0, 0.089, 0, 0.656, 0.185, navy);
  cyl(bow, 0, 0.22, 0, 0.566, 0.106, gold, 0.81);
  cyl(bow, 0, 0.34, 0, 0.46, 0.146, steel);
  const barrel = group(bow, 0, 0.457, 0);
  box(barrel, 0, 0.046, 0, 0.31, 0.267, 2.226, brass, 0.055, 0.65);
  box(barrel, 0, 0.162, 0, 0.322, 0.063, 2.31, gold, 0.02, 0.7);
  for (let s of [-1, 1]) {
    box(barrel, s * 0.199, 0.1, 0, 0.081, 0.235, 1.74, navy, 0.023);
    line(
      barrel,
      [
        [s * 0.063, 0.132, 0.737],
        [s * 0.661, 0.158, 0.68],
        [s * 1.21, 0.171, 0.36],
        [s * 1.426, 0.182, -0.056],
      ],
      0.092,
      gold,
      0.73,
    );
    line(
      barrel,
      [
        [s * 0.136, 0.13, 0.58],
        [s * 0.661, 0.15, 0.49],
        [s * 1.14, 0.176, 0.18],
      ],
      0.079,
      brass,
      0.62,
    );
    cyl(barrel, s * 1.426, 0.175, -0.06, 0.139, 0.264, navy, 0.56);
    cyl(barrel, s * 1.426, 0.325, -0.06, 0.093, 0.063, ice, 0.24, 1);
    rod(barrel, V(s * 1.43, 0.243, -0.06), V(0, 0.247, -0.989), 0.018, 0xffe6ad);
    box(barrel, s * 0.242, 0.123, 0.144, 0.012, 0.048, 0.813, ice, 0, 0.3, 1);
  }
  for (let z of [-0.89, 0.71]) box(barrel, 0, 0.037, z, 0.46, 0.326, 0.168, gold, 0.04, 0.68);
  const payload = mop(barrel);
  payload.position.set(0, 0.305, -0.981);
  bake(barrel);
  bake(bow);
  return { g, body, tires, brushes, kit, bow, barrel, payload };
}
function mop(parent) {
  const g = group(parent);
  rod(g, V(), V(0, 0, 2.23), 0.059, 0xd18c42);
  rod(g, V(0, 0, 1.986), V(0, 0, 2.24), 0.108, ice);
  box(g, 0, 0, 2.33, 0.948, 0.276, 0.199, 0x1d94b6, 0.06);
  box(g, 0, 0.129, 2.34, 0.775, 0.046, 0.129, ice, 0.013, 0.64);
  for (let i = -5; i <= 5; i++)
    for (let j of [-1, 1]) {
      let a = i * 0.079;
      line(
        g,
        [
          [a, j * 0.055, 2.39],
          [a * 1.03, j * 0.051, 2.516],
          [a * 1.16 + 0.023 * sin(i), j * 0.11, 2.669],
          [a * 1.21, j * 0.14, 2.755 + 0.046 * cos(i * 24)],
        ],
        0.049,
        (i + j) % 3 ? white : 0xb1e5ef,
        0.09,
      );
    }
  return bake(g);
}
function bellhop(parent) {
  const g = group(parent),
    cart = group(g),
    actor = group(cart, 0, 0, -0.256);
  shadow(g, 0, 0.027, 0, 3.98, 3.7, 0.98);
  shadow(g, 0, 0.031, 0, 3.33, 2.5, 0.7);
  box(cart, 0, 0.563, 0, 2.51, 0.238, 1.691, gold, 0.109, 0.68);
  box(cart, 0, 0.702, 0, 2.383, 0.115, 1.52, deep, 0.042);
  let wheels = [];
  for (let s of [-1, 1]) {
    for (let z of [-0.555, 0.555]) {
      const wheel = group(cart, s * 1.02, 0.261, z);
      wheels.push(wheel);
      cyl(wheel, 0, 0, 0, 0.257, 0.153, black).rotation.z = p / 2;
      cyl(wheel, s * 0.094, 0, 0, 0.137, 0.072, gold).rotation.z = p / 2;
      bake(wheel);
      box(cart, s * 1.018, 0.431, z, 0.261, 0.212, 0.273, brass, 0.026);
    }
    for (let z of [-0.598, 0.56]) {
      cyl(cart, s * 1.102, 1.482, z, 0.06, 1.67, gold, 0.75);
      ball(cart, s * 1.102, 2.298, z, 0.099, 0.099, 0.099, gold, 0.76);
    }
    rod(cart, V(s * 1.103, 2.296, 0.56), V(s * 1.103, 2.296, -0.598), 0.064, gold);
    rod(cart, V(s * 1.103, 1.293, 0.56), V(s * 1.103, 1.293, -0.598), 0.052, gold);
  }
  line(
    cart,
    [
      [-1.103, 2.24, -0.598],
      [-1.082, 3.34, -0.598],
      [-0.79, 3.76, -0.598],
      [0, 3.895, -0.598],
      [0.79, 3.76, -0.598],
      [1.082, 3.34, -0.598],
      [1.103, 2.24, -0.598],
    ],
    0.065,
    gold,
    0.74,
  );
  ball(cart, 0, 4.003, -0.598, 0.128, 0.128, 0.128, gold, 0.75);
  for (let i = 0; i < 2; i++) {
    let y = 0.996 + i * 0.473,
      q = 1.94 - i * 0.403;
    box(cart, 0, y, 0.327, q, 0.46, 0.834, i ? 0xbc4328 : 0x813248, 0.08);
    for (let s of [-1, 1]) {
      box(cart, s * q * 0.333, y, 0.327, 0.089, 0.467, 0.862, 0x532239, 0.02);
      box(cart, s * q * 0.333, y, 0.77, 0.104, 0.129, 0.038, gold, 0.015);
    }
    box(cart, 0, y, 0.788, 0.41, 0.094, 0.084, gold, 0.027);
  }
  // Spectral hotel uniform, epaulettes, pillbox hat, handlebar moustache
  const blue = 0x1eaaa9,
    skin = 0x58fbdf,
    shade = 0x073a50;
  cyl(actor, 0, 1.954, 0, 0.558, 1.135, blue, 0.38, 0.38, 0.369);
  for (let s of [-1, 1]) {
    rod(actor, V(0.46 * s, 2.415, 0.025), V(0.856 * s, 1.874, 0.418), 0.171, blue, 0.32, 0.28, 0.221);
    rod(actor, V(0.855 * s, 1.874, 0.418), V(1.04 * s, 2.28, 0.738), 0.148, blue, 0.33, 0.32, 0.175);
    rod(actor, V(0.981 * s, 2.15, 0.66), V(1.022 * s, 2.223, 0.696), 0.188, gold);
    ball(actor, 1.058 * s, 2.288, 0.775, 0.194, 0.169, 0.192, skin, 0.39, 0.57);
    ball(actor, s * 0.556, 2.426, 0.006, 0.274, 0.109, 0.27, gold, 0.6);
    for (let i = 0; i < 3; i++)
      ball(actor, s * 0.13, 1.869 + i * 0.198, 0.478 + i * 0.04, 0.052, 0.052, 0.057, gold);
  }
  let head = group(actor, 0, 2.94, 0.104);
  ball(head, 0, 0, 0, 0.616, 0.602, 0.56, skin, 0.39, 0.42, 32);
  for (let s of [-1, 1]) {
    ball(head, 0.574 * s, -0.06, 0, 0.118, 0.145, 0.133, blue, 0.34, 0.44);
    ball(head, 0.22 * s, 0.039, 0.505, 0.151, 0.183, 0.081, white, 0.28, 0.8);
    ball(head, 0.197 * s, 0.04, 0.574, 0.069, 0.113, 0.031, shade, 0.12);
    ball(head, 0.179 * s, 0.083, 0.604, 0.023, 0.03, 0.015, white, 0, 1);
    box(head, 0.235 * s, 0.204, 0.553, 0.372, 0.079, 0.063, shade, 0.032).rotation.z = s * 0.313;
    line(
      head,
      [
        [0.014 * s, -0.148, 0.55],
        [0.192 * s, -0.196, 0.578],
        [0.352 * s, -0.173, 0.541],
        [0.413 * s, -0.108, 0.483],
      ],
      0.054,
      shade,
    );
  }
  ball(head, 0, -0.081, 0.608, 0.106, 0.091, 0.092, 0x16bfb0, 0.32, 0.32);
  let hat = group(head, 0, 0.517, -0.026);
  hat.rotation.z = -0.105;
  cyl(hat, 0, 0, 0, 0.466, 0.31, deep, 0.26, 0, 0.428, 28);
  for (let y of [-0.128, 0.128]) cyl(hat, 0, y, 0, 0.465 + y * 0.113, 0.058, gold, 0.7);
  ball(hat, 0, -0.137, 0.329, 0.381, 0.038, 0.232, navy, 0.25);
  box(hat, 0, 0, 0.463, 0.149, 0.154, 0.034, gold, 0.02).rotation.z = p / 4;
  glow(actor, 0, 2.886, -0.7, 5.1, 0x19ffdf, 0.48);
  for (let a of [hat, head, actor, cart]) bake(a);
  return { g, cart, actor, head, wheels };
}
const lobby = group(scene),
  garage = group(scene),
  forest = group(scene);
const track = { ...light, arc: uniform(0), mode: uniform(0), seal: uniform(0) };
let floor = new T.Mesh(
  new T.PlaneGeometry(46, 46),
  new T.ShaderMaterial({
    uniforms: track,
    vertexShader: `
varying vec3 world;
void main(){vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `
varying vec3 world;
uniform float mode,arc,seal,mist,clock;
uniform vec3 haze;
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
void main(){
 vec2 q=world.xz;float d=length(q);
 vec2 f=vec2(q.x+q.y,q.y-q.x)*1.46;
 f.x/=4.;f.x+=.5*mod(floor(f.y),2.);
 float n=hash(floor(f)),grain=hash(floor(q*66.));
 vec2 u=abs(fract(f)-.5);
 float edge=max(u.x*4.-1.5,u.y);
 vec3 wood=mix(vec3(.44,.19,.09),vec3(.94,.58,.21),.16+n*.74+grain*.08+.038*sin(f.y*77.+sin(f.x*9.)));
 wood*=1.-.33*smoothstep(.467,.5,edge);
 vec3 dust=vec3(.314,.29,.315)*(.94+.19*n+.14*grain+.044*sin(f.y*4.));
 float a=mod(atan(q.y,q.x)+6.2831853,6.2831853);
 float clean=0.;
 if(mode==1.)clean=1.-smoothstep(.72,.79,abs(q.y-2.52));
 if(mode==2.)clean=(1.-smoothstep(1.46,1.59,abs(d-7.5)+grain*.073))*step(a,arc);
 if(mode==3.)clean=(1.-smoothstep(1.46,1.59,abs(d-7.5)+grain*.073))*step(fract(a*4.456),.62)*step(a,arc);
 clean=max(clean,1.-smoothstep(seal-.12,seal+.06,length(q-vec2(7.21,-1.92))+grain*.11));
 vec3 base=mix(dust,wood,clean);
 float gap=abs(d-7.5);
 if(mode>=2.)base+=(1.-smoothstep(1.59,1.85,gap))*vec3(.17,.48,.54)*clean*smoothstep(1.25,1.46,gap);
 float wall=max(abs(q.x),abs(q.y));
 if(wall>13.3) base=vec3(.32,.041,.09)+.067*grain;
 if(abs(wall-13.53)<.055||abs(wall-13.84)<.024)base=vec3(.93,.55,.16);
 vec3 v=cameraPosition-world;
 float r=length(v);v/=r;
 float rim=pow(1.-abs(v.y),3.);
 base+=vec3(.25,.36,.52)*rim*(.45+.7*clean);
 base+=vec3(.39,.18,.035)*smoothstep(.6,1.,sin(q.x*1.21+q.y*.37))*(.33+.67*clean)*rim;
 base*=1.-smoothstep(14.,21.,wall)*.67;
 gl_FragColor=vec4(mix(base,haze,1.-exp(-r*r*mist*mist)),1.);
}`,
  }),
);
floor.rotation.x = -p / 2;
lobby.add(floor);
function hotel() {
  let section = group(lobby);
  box(section, 0, 6, -0.36, 5.02, 12, 0.47, 0x195066);
  box(section, 0, 1.108, 0, 5, 2.218, 0.29, 0x511f28);
  for (let i = -1; i <= 1; i++) {
    box(section, i * 1.42, 1.126, 0.188, 1.326, 1.732, 0.076, 0xa85426);
    box(section, i * 1.42, 1.126, 0.246, 1.235, 1.646, 0.069, 0x53203a);
  }
  for (let y of [0.188, 2.146, 8.981, 9.42]) box(section, 0, y, 0.19, 5, 0.131, 0.248, gold);
  box(section, 0, 5.59, 0.094, 3.349, 5.42, 0.214, 0x11192f);
  box(section, 0, 5.59, 0.226, 3.113, 5.202, 0.122, 0x1e455d, 0.055, 0.43, 0.45);
  for (let i = -1; i <= 1; i++) box(section, i * 1.19, 5.59, 0.319, 0.071, 5.279, 0.104, 0x9b6b34);
  for (let y of [3.36, 6.828, 7.726]) box(section, 0, y, 0.302, 3.21, 0.081, 0.095, 0xdf9443);
  for (let s of [-1, 1]) box(section, s * 1.73, 5.6, 0.295, 0.502, 6.632, 0.528, deep, 0.17);
  box(section, 2.48, 5, 0.13, 0.669, 11, 0.713, 0x382334, 0.05);
  for (let y of [0.306, 2.47, 8.394, 9.711]) box(section, 2.48, y, 0.245, 0.878, 0.185, 0.807, gold, 0.04);
  box(section, 2.48, 3.68, 0.64, 0.355, 1.53, 0.32, brass, 0.05);
  cyl(section, 2.48, 3.93, 0.917, 0.278, 0.836, 0xffd973, 0.07, 1.55, 0.366, 8);
  glow(section, 2.48, 4, 1.16, 4.85, 0xff8a26, 0.61);
  bake(section);
  lobby.remove(section);
  for (let j = 0; j < 4; j++) {
    const side = group(lobby);
    side.rotation.y = (j * p) / 2;
    for (let i = -3; i <= 3; i++) {
      if (!i && !j) continue;
      let a = section.clone();
      side.add(a);
      a.position.set(i * 5, 0, -17.5);
    }
  }
  const lift = group(lobby, 0, 0, -17.5);
  for (let s of [-1, 1]) {
    box(lift, s * 2.568, 4, 0, 0.62, 8, 0.95, brass, 0.059);
    box(lift, s * 2.388, 4, 0.469, 0.114, 8, 0.17, gold, 0.026);
    glow(lift, s * 2.6, 4, 0.966, 3.977, 0xff790e, 0.66);
  }
  box(lift, 0, 6.98, 0, 5.25, 2.61, 0.835, 0x573428);
  box(lift, 0, 6.795, 0.449, 4.33, 1.442, 0.12, gold, 0.09);
  box(lift, 0, 6.795, 0.536, 4.193, 1.277, 0.129, navy, 0.059);
  words(lift, mode === 'bells' ? 'FLOOR  02' : 'FLOOR  01', 0, 6.783, 0.61, 3.336, 1.09);
  box(lift, 0, 3, -4.432, 5.61, 8, 0.27, 0x315971);
  box(lift, 0, 3.95, -3.937, 6, 6, 0.22, 0x1ba5bf, 0, 0.1, 0.79);
  bake(lift);
  const doors = [-1, 1].map((s) => {
    let d = group(lift, 1.123 * s, 0, 0);
    box(d, 0, 2.867, 0, 2.244, 5.735, 0.254, 0x9d522a, 0.047, 0.74);
    for (let i = -2; i <= 2; i++) box(d, i * 0.461, 2.899, 0.155, 0.05, 5.453, 0.09, gold);
    box(d, 0, 2.98, 0.241, 1.02, 1.02, 0.105, gold, 0.037).rotation.z = p / 4;
    box(d, 0, 2.98, 0.33, 0.801, 0.801, 0.095, navy, 0.028).rotation.z = p / 4;
    return bake(d);
  });
  return doors;
}
if (portrait) {
  const trim = group(lobby);
  for (let i = 0; i < 4; i++) {
    const side = group(trim);
    side.rotation.y = (i * p) / 2;
    box(side, 0, 12, -18.48, 38, 10, 0.5, 0x151f39);
    for (let y of [10.47, 11.154, 13.8]) box(side, 0, y, -17.65, 38, 0.22, 0.52, 0xa55527);
    bake(side);
  }
}
const doors = hotel(),
  hero = rally(),
  ghost = bellhop(lobby);
const roadLight = () => {
  scene.background = col(0x0d1e34);
  light.haze.value.set(0.056, 0.118, 0.218);
  light.mist.value = 0.029;
};
const bubbles = new T.InstancedMesh(
  new T.IcosahedronGeometry(1, 1),
  new T.MeshBasicMaterial({ color: 0xffffff }),
  110,
);
bubbles.frustumCulled = false;
scene.add(bubbles);
let drops = Array.from({ length: 110 }, () => [rnd(), rnd(), rnd(), rnd()]),
  dummy = new T.Object3D();
function foam(t, origin = null, scale = 1) {
  bubbles.visible = true;
  drops.forEach(([a, b, c, d], i) => {
    let side = i % 2 ? 1 : -1,
      x = (t * 1.6 + a) % 1,
      spread = x * (0.6 + b);
    let loc = at(hero.g, side * (1.71 + spread), 0.14 + 3.8 * x * (1 - x) * c, -x * 4.68 + d);
    if (origin) {
      x = sat(t * 1.32 - 0.27 * b);
      let r = x * (1.1 + 3 * c);
      loc = origin.clone().add(V(r * cos(tau * d), 6 * (x - x * x) * a, r * sin(tau * d)));
    }
    dummy.position.copy(loc);
    dummy.scale.setScalar(scale * (0.04 + d * 0.094) * (1 - x) * min(1, x * 15));
    dummy.updateMatrix();
    bubbles.setMatrixAt(i, dummy.matrix);
    bubbles.setColorAt(i, col([0x61e6fc, 0xd4fcff, 0xffffff, 0x33b8ff][i % 4]));
  });
  bubbles.instanceMatrix.needsUpdate = true;
  bubbles.instanceColor.needsUpdate = true;
}
const sparks = new T.InstancedMesh(
  new T.OctahedronGeometry(1),
  new T.MeshBasicMaterial({ color: 0xffe495 }),
  220,
);
sparks.frustumCulled = false;
scene.add(sparks);
const dust = Array.from({ length: 220 }, () => [rnd(), rnd(), rnd(), rnd()]);
function motes(t, hot) {
  dust.forEach(([x, y, z, s], i) => {
    dummy.position.set(
      x * 30 - 15 + sin(t * 0.72 + s * 93),
      (y * 10 + t * (hot ? 2.2 : 0.26) * (0.52 + s)) % 10,
      z * 30 - 15 + cos(t * 0.8 + y * 2),
    );
    dummy.scale.set(0.008 + 0.016 * s, 0.008 + 0.019 * s + (hot ? 0.092 : 0), 0.017);
    dummy.updateMatrix();
    sparks.setMatrixAt(i, dummy.matrix);
  });
  sparks.instanceMatrix.needsUpdate = true;
}
function bounce(t, d) {
  return t < 0 ? 0 : Math.exp(-t * d) * sin(t * 16);
}
function jolt(t, d) {
  return t < 0 ? 0 : Math.exp(-t * d) * cos(t * 51);
}
function guy(q, time, x, z, yaw, run = 1, crash = -1) {
  q.g.visible = true;
  q.g.position.set(x, 0, z);
  q.g.rotation.y = yaw;
  q.cart.rotation.x = 0.021 * run * sin(time * 12) + 0.297 * bounce(crash, 4);
  q.cart.position.y = 0.018 * run * (1 + sin(time * 17)) + 0.23 * abs(bounce(crash, 4));
  q.actor.rotation.z = 0.029 * sin(time * 5.6);
  q.actor.position.y = 0.047 * sin(time * 6);
  q.head.rotation.z = 0.089 * sin(time * 3.1) + 0.181 * bounce(crash, 3);
  q.head.rotation.y = sin(time * 2.7) * 0.117;
  q.head.rotation.x = 0.1 * run + 0.337 * bounce(crash, 4);
  for (let o of q.wheels) o.rotation.x = time * 15 * run;
}
function car(t, x, z, yaw, v, up = 1, gun = 1, drift = 0, q = hero) {
  q.g.visible = true;
  q.g.position.set(x, 0, z);
  q.g.rotation.y = yaw;
  q.body.position.y = v * 0.017 * sin(t * 34);
  q.body.rotation.z = drift * 0.066 + 0.013 * v * sin(t * 21);
  q.tires.forEach(({ joint, tire, z }) => {
    joint.rotation.y = z > 0 ? drift * 0.47 : 0;
    tire.rotation.x = t * v * 16;
  });
  q.kit.visible = up > 0;
  q.bow.visible = gun > 0;
  q.bow.scale.setScalar(max(0.001, gun));
  q.bow.rotation.y = 0;
  q.barrel.rotation.x = 0;
  q.barrel.position.z = 0;
  q.payload.visible = true;
  q.brushes.forEach(({ arm, brush, s }) => {
    arm.scale.setScalar(max(0.001, up));
    arm.position.x = s * (1.83 + (1 - up) * 2);
    brush.rotation.y = t * 14 * s;
  });
}
function circle(t, a, v = 1, drift = 1) {
  car(t, 7.5 * cos(a), 7.5 * sin(a), -a - 0.72 * drift, v, 1, 1, drift);
  track.mode.value = 2;
  track.arc.value = a;
  foam(t);
}
const shortCut = [
  // short time, main shot time, playback rate
  [0, 0.02, 1],
  [2.5, 9.95, 1],
  [4, 13.43, 1],
  [5.25, 27.78, 1],
  [6.5, 39.58, 1],
  [8, 43.25, 1.14],
  [10.5, 47, 1],
  [12.25, 49.75, 1],
  [14, 52.65, 1],
  [16.5, 54.95, 1],
  [18, 56.5, 1],
  [21.75, 60.25, 1],
  [24, 64, 1],
  [25.75, 66.55, 1],
];
function timeFor(u) {
  if (!portrait) return u;
  const [k, start, s] = shortCut.findLast((a) => a[0] <= u);
  return start + (u - k) * s;
}
function frame(u) {
  const t = timeFor(u),
    q = hero,
    g = ghost;
  light.clock.value = t;
  light.warmth.value = 0.13;
  roadLight();
  track.mode.value = 0;
  track.arc.value = 0;
  track.seal.value = 0;
  lobby.visible = !(t >= 21 && t < 35);
  forest.visible = t >= 21 && t < 24;
  garage.visible = t >= 24 && t < 35;
  sparks.visible = !forest.visible;
  motes(t, garage.visible);
  g.g.visible = false;
  q.g.visible = false;
  bubbles.visible = false;
  if (t < 3.25) {
    const a = 1.5 + t * 1.27;
    circle(t, a, 1.27, 0.83);
    guy(g, t, 0, 0, p / 2 - a, 0.9);
    if (t < 1.375) {
      let j = step(t, 0, 1.375);
      view(
        q.g,
        [4.75 - j * 4.35, 1.56 + j * 1.473, 7.35 + j],
        [0, 1.235, 0.25],
        41 - 4 * j,
        -0.087 + 0.076 * j,
        1.82,
      );
    } else if (t < 2.125) {
      view(q.g, [4.37, 0.57, 2.38 - (t - 1.375) * 3.25], [1.65, 0.53, 0.105], 38, -0.105, 1.51);
    } else {
      view(q.g, [-3.72 - 1.05 * (t - 2.125), 3.063, 7.76], [0, 1.39, 0.24], 39, 0.088, 1.95);
    }
  } else if (t < 5.25) {
    let j = step(t, 3.25, 4.94);
    guy(g, t, 0, -6 + t * 0.67, 0.08, 0.56);
    g.head.rotation.z = 0.22 * cos(3 * j);
    view(
      g.g,
      [mix(1.37, 0.27, j), mix(1.559, 3.174, j), mix(6.43, 2.821, j)],
      [0, mix(2.07, 3, j), 0],
      42 - 10 * j,
      0.025 - j * 0.092,
      1.5,
    );
  } else if (t < 10) {
    let s = t - 5.25,
      j = step(s, 0, 4.75);
    guy(g, t, 0.6 * sin(s * 1.83), -13 + 3.44 * s, 0.097 * sin(s * 1.5), 1);
    view(
      g.g,
      [mix(3.43, -1.23, j), mix(2.203, 1.18, j), 9.2 - j * 3.58],
      [0, 2.089, 0.01],
      44,
      0.042 * sin(s * 1.93),
      1.27,
    );
  } else if (t < 12.5) {
    const s = t - 10;
    guy(g, t, 0, -8 + s * 3.08, 0, 1);
    view(
      g.g,
      [3.55 - s * 0.567, 0.41 + 0.35 * s, 1.048 + s * 0.964],
      [0.698, 0.581 + 0.173 * s, 0.184],
      44,
      0.049,
      1.38,
    );
  } else if (t < 16.5) {
    const hit = t - 14.54;
    track.mode.value = 1;
    guy(g, t, 0, 1.46 + min(0, hit * 3.656) - 0.36 * step(hit, 0.1, 0.76), 0, 1 - step(hit, 0, 0.31), hit);
    let j = step(t, 12.5, 14.4);
    if (t < 15.25)
      aim(
        V(7.21 - j * 1.8, 4.86 - j * 2.06, 5.181 - j),
        V(0, 1.14 + 0.47 * j, -2 + j * 3.15),
        45 - 0.92 * j,
        0.058 * j + 0.039 * jolt(hit, 6),
        1.52,
      );
    else view(g.g, [1.87, 1.119, 3.22], [0.43, 0.411, 0.61], 42 - 0.91 * (t - 15), 0.041, 1.45);
  } else if (t < 21) {
    let s = t - 16.5,
      j = step(s, 0, 3.116);
    guy(g, t, 0.46 * cos(s * 2.1), -0.8 + 1.348 * sin(s * 1.4), s * 1.25);
    g.head.rotation.x = -0.48 * j;
    track.mode.value = 3;
    track.arc.value = sat((s - 1.21) / 2.481) * tau;
    aim(
      V(1 + 2 * cos(s), mix(3.645, 23.12, j), mix(5.56, 2.2, j)),
      V(0, 2 * (1 - j), 0),
      46 + 4 * j,
      s * 0.131,
      1.71,
    );
  } else later(t);
}
function workshop() {
  const wheels = [];
  function gear(x, y, z, r) {
    const q = group(garage, x, y, z);
    q.scale.setScalar(r);
    ring(q, 0, 0, 0, 0.852, 0.172, brass, 0.73);
    ring(q, 0, 0, 0.097, 0.832, 0.067, gold, 0.78);
    for (let i = 0; i < 14; i++) {
      let a = (tau * i) / 14;
      box(q, 0.999 * sin(a), 0.999 * cos(a), 0, 0.227, 0.294, 0.206, brass, 0.016, 0.67).rotation.z = -a;
      if (i % 2 === 0)
        box(q, 0.435 * sin(a), 0.435 * cos(a), 0, 0.094, 0.86, 0.162, gold, 0.03, 0.69).rotation.z = -a;
    }
    cyl(q, 0, 0, 0, 0.256, 0.456, navy, 0.53).rotation.x = p / 2;
    cyl(q, 0, 0, 0.23, 0.166, 0.155, gold, 0.7, 0, 0.166, 6).rotation.x = p / 2;
    wheels.push(bake(q));
  }
  box(garage, 0, -0.31, 0, 42, 0.35, 42, navy);
  cyl(garage, 0, -0.146, 0, 4.91, 0.293, steel, 0.5, 0, 4.97, 32);
  for (let [r, c, b] of [
    [4.13, gold, 0.079],
    [4.36, ice, 0.052],
    [4.83, brass, 0.141],
    [3.75, navy, 0.06],
  ])
    ring(garage, 0, 0.02, 0, r, b, c, 0.61, c === ice ? 1 : 0, 56).rotation.x = p / 2;
  for (let i = 0; i < 32; i++) {
    const a = (i * tau) / 32;
    box(garage, 3.892 * sin(a), 0.018, 3.892 * cos(a), 0.063, 0.043, 0.31, gold).rotation.y = a;
    cyl(garage, 4.596 * sin(a), 0.076, 4.596 * cos(a), 0.097, 0.199, navy, 0.41, 0, 0.097, 6);
  }
  for (let side = 0; side < 4; side++) {
    let wall = group(garage);
    wall.rotation.y = (side * p) / 2;
    box(wall, 0, 5, -11, 23, 11, 1.18, 0x211c33);
    for (let i = -3; i <= 3; i++) {
      let x = i * 3;
      box(wall, x, 4.49, -9.285, 2.911, 10, 1.144, 0x293853, 0.166);
      if (i % 2 !== 0) {
        box(wall, x, 4, -8.6, 1.45, 9, 0.69, brass, 0.109);
        box(wall, x, 4, -8.13, 1.19, 9, 0.34, navy, 0.069);
        for (let y of [0.5, 2.296, 6.16, 7.83])
          box(wall, x, y, -8.235, 2.19, 0.314, 1.382, gold, 0.079, 0.74);
        for (let y of [3.39, 4.3, 5.21])
          box(wall, x, y, -7.907, 0.549, 0.549, 0.068, ice, 0.022, 0, 1.36).rotation.z = p / 4;
        glow(wall, x, 4.1, -7.699, 4.23, ice, 0.71);
      } else {
        box(wall, x, 2.83, -8.65, 2.59, 6.334, 0.87, 0xff6820, 0.24, 0.05, 1.21);
        box(wall, x, 1.146, -8.11, 2.468, 2.732, 0.83, 0xffd132, 0.23, 0.14, 1.6);
        for (let j = -2; j <= 2; j++) box(wall, x + j * 0.5, 2.741, -7.674, 0.106, 6.02, 0.16, black);
        box(wall, x, 0.64, -7.66, 3.833, 1.355, 1.79, navy, 0.098);
        glow(wall, x, 3.438, -7.222, 7.08, 0xff5716, 0.77);
      }
    }
    bake(wall);
  }
  for (let x of [-5, 5]) {
    gear(x, 3.6, -5.24, 2.34);
    gear(0.47 * x, 6.1, -5.354, 1.11);
    for (let i = 0; i < 6; i++) {
      let a = rnd(),
        b = rnd();
      let o = cyl(
        garage,
        x + 0.95 * cos(i),
        0.67,
        -4.212 + sin(i),
        0,
        1.46 + b * 1.45,
        0x2d99fa,
        0.9,
        0.42,
        0.367 + a * 0.19,
        5,
      );
      o.rotation.z = 0.47 * cos(i);
    }
    glow(garage, x, 1.38, -3.68, 4.578, ice, 0.548);
  }
  bake(garage);
  return wheels;
}
const cogs = workshop();
function highway() {
  box(forest, 0, -0.35, 0, 141, 0.647, 180, 0x58674c);
  box(forest, 0, -0.165, 0, 9, 0.325, 180, 0x444550);
  for (let i = -18; i < 18; i++) box(forest, 0.27, 0.005, i * 4.86, 0.091, 0.014, 2.298, 0xf6d078);
  for (let s of [-1, 1]) {
    box(forest, s * 4.02, 0.005, 0, 0.12, 0.02, 180, white);
    box(forest, s * 4.74, 0.01, 0, 0.75, 0.03, 180, 0x9a775e);
    for (let i = -14; i <= 14; i++) {
      let z = i * 4.682;
      box(forest, s * 4.82, 0.448, z, 0.148, 0.936, 0.147, white);
      box(forest, s * 4.82, 0.668, z, 0.16, 0.228, 0.159, navy);
      box(forest, s * 4.82, 0.707, z + 0.081, 0.12, 0.11, 0.016, 0xff4227);
      for (let j = 0; j < 3; j++) {
        const x = s * (6.586 + j * 5.44 + 3.47 * rnd()),
          b = z + 4 * rnd(),
          r = 3.651 + rnd() * 7;
        cyl(forest, x, r * 0.423, b, 0.164, r * 0.86, 0x442d28, 0.2, 0, 0.326, 7);
        for (let m = 0; m < 3; m++)
          cyl(
            forest,
            x,
            r * (0.43 + 0.195 * m),
            b,
            0.041,
            r * 0.52,
            [0x123541, 0x12514e, 0x24705b][m],
            0.1,
            0,
            r * (0.234 - m * 0.039),
            7,
          );
        let st = cyl(
          forest,
          s * (5.32 + rnd() * 2.57),
          0.267,
          b,
          0.548,
          1.061 * rnd(),
          0x516353,
          0.06,
          0,
          1.104,
          6,
        );
        st.rotation.z = rnd() * 0.63;
      }
    }
  }
  for (let i = 0; i < 17; i++)
    cyl(forest, (rnd() - 0.5) * 95, 7, -46 - rnd() * 14, 0, 19 + rnd() * 17, 0x364966, 0.11, 0, 18, 6);
  bake(forest);
}
highway();
function introCar(t) {
  const q = hero;
  if (t < 24) {
    scene.background = col(0xffdaae);
    light.haze.value.set(0.82, 0.75, 0.713);
    light.mist.value = 0.032;
    let s = t - 21,
      j = step(s, 0.03, 2.87);
    car(
      t,
      -1.69 + 0.38 * cos(s * 3),
      -17.76 + 12.74 * s,
      0.091 * cos(s * 2.7),
      1.44,
      0,
      0,
      0.108 * sin(t * 5),
    );
    view(
      q.g,
      [4.27 * cos(s * 1.24), 1.163 + 2.208 * j, 6.794 + 1.039 * j],
      [0, 1, 0.194],
      37,
      -0.057 * cos(t * 3),
    );
  } else {
    light.warmth.value = 0.91;
    light.haze.value.set(0.206, 0.087, 0.164);
    light.mist.value = 0.04;
    cogs.forEach((g, i) => (g.rotation.z = (t - 24) * (i % 2 ? 0.83 : -0.409)));
    const arm = step(t, 27.75, 28.864),
      gun = step(t, 30.493, 31.322);
    car(t, 0, 0, 0, 0, arm, gun);
    q.bow.position.y = 2.05 + (1 - gun) * 2.46 + 0.33 * bounce(t - 31.322, 6);
    q.bow.rotation.y = 0.28 - 0.164 * sin((t - 31.322) * 3);
    q.brushes.forEach(({ s, arm }) => {
      arm.position.y = 1.94 * (1 - step(t, 27.78, 28.864)) + 0.36 * abs(bounce(t - 28.864, 6));
    });
    if (t < 27.5) {
      let a = 1.19 - (t - 24) * 0.402,
        r = 7.28 - (t - 24) * 0.37;
      view(
        q.g,
        [sin(a) * r, 4.732 - (t - 24) * 0.869, r * cos(a)],
        [0, 1.24, 0],
        47 + sin(a) * 6,
        -0.063 * sin(a),
      );
    } else if (t < 30.5) {
      let s = t - 27.5;
      view(
        q.g,
        [6.004 - s * 0.526, 1.816 - 0.302 * s, 4.974 - s * 1.55],
        [1.6, 0.865, 0.09],
        43,
        0.087 + 0.04 * jolt(t - 28.86, 5),
      );
    } else if (t < 33) {
      let j = step(t, 30.5, 32.87);
      view(
        q.g,
        [mix(-5.257, -2.16, j), mix(3.88, 2.984, j), mix(6.76, 3.34, j)],
        [0, 2.287 + 0.29 * j, 0],
        38,
        -0.1 + 0.087 * jolt(t - 31.32, 6),
      );
    } else {
      view(q.g, [2.803 - (t - 33) * 2.641, 1.06, 6.97], [0, 1.476, 0], 41, 0.03 * cos(2 * t), 1.92);
    }
  }
}
const bolt = mop(lobby),
  impact = glow(lobby, 7.21, 0.56, -1.92, 7, 0x55ffff, 0.74);
const crew = Array.from({ length: 3 }, () => bellhop(lobby));
const gap = V(7.21, 0, -1.92);
function later(t) {
  if (t < 35) return introCar(t);
  const q = hero,
    g = ghost;
  if (t < 38) {
    let a = step(t, 35, 38);
    guy(g, t, -0.2 + sin(t * 3) * 0.52, -10.29 + 3.46 * (t - 35), 0.22, 1);
    car(t, 7.5, 0, 0, 0.033);
    if (t < 36.25) aim(V(11.31, 4.538, 7.757), V(4.535, 1.26, -1.7), 53, -0.04, 1.51);
    else view(g.g, [0.99 - 0.61 * a, 2.127, 6.27 - 2.04 * a], [0, 2.453, 0], 41, 0.06 * cos(t * 2.83));
    return;
  }
  const start = 38,
    exit = 46.02,
    angle = 5.76;
  const j = sat((t - start) / (exit - start));
  const a = angle * (1.15 * j - 0.15 * j * j);
  // A dust lane survives on the inside of the exit.
  const run = step(t, 48.93, 58.748);
  const r = 1.676 + run * 3.58 - 0.52 * step(t, 58.79, 59.43);
  const yaw = p / 2 + 0.2606;
  let spin = step(t, 46.94, 49.57);
  guy(
    g,
    t,
    mix(sin(t * 1.76) * 1.31, r * cos(0.2606), spin),
    mix(cos(t * 1.31) * 1.36, -r * sin(0.2606), spin),
    mix(p / 2 - a + tau, yaw, spin),
    t < 58.75 ? 1 : 0.03,
    t - 58.75,
  );
  g.head.rotation.y += 0.491 * step(t, 47.78, 49.437) - 0.488 * step(t, 49.8, 50.83);
  g.head.rotation.x += 0.18 * step(t, 48.07, 49.35);
  if (t < exit) circle(t, a, 1.1, 0.08 + 0.92 * step(t, 38, 39.12) - 0.92 * step(t, 44.82, 46.019));
  else {
    let u = sat((t - exit) / 1.69),
      v = u * (2 - u),
      turn = step(t, 45.965, 47.09);
    car(
      t,
      mix(7.5 * cos(angle), 11.87, v),
      mix(7.5 * sin(angle), -5.176, v),
      0.462 + 1.516 * turn,
      1 - v,
      1,
      1,
      -0.4 * sin(u * p),
    );
    track.mode.value = 2;
    track.arc.value = angle;
    if (u < 0.71) foam(t, null, 1 - u);
    q.bow.rotation.y = -2.999 * step(t, 52.91, 56.82);
    q.barrel.rotation.x = 0.175 * step(t, 54.1, 56.98) - 0.19 * bounce(t - 57.083, 7);
    q.barrel.position.z = -0.42 * bounce(t - 57.083, 8);
    q.payload.visible = t < 57.083;
  }
  if (t < 39.44) {
    view(q.g, [4.894, 0.76, 3.159 + cos(t * 3)], [0.928, 0.844, 0.5], 37, -0.122);
  } else if (t < 41.79) {
    let s = t - 39.44;
    view(q.g, [-3.97 + 3.94 * s, 1.43 + 0.867 * s, 8.07], [0, 1.32, 0], 39, 0.098 - 0.071 * s, 1.86);
  } else if (t < 43.5) {
    const pos = q.g.position;
    let j = step(t, 41.79, 43.5);
    aim(
      V(pos.x * 0.734, 5.48 + j * 7.68, pos.z * 0.724 - 4.817),
      V(pos.x * 0.82, 1, pos.z * 0.84),
      61 - j * 14,
      0.082,
      1.77,
    );
  } else if (t < 47) {
    let j = step(t, 43.5, 46.99);
    aim(V(-4 + 4 * j, 21 + j * 6, 7 - j * 6), V(1.81 * j, 0.42, 0), 53 - 7 * j, 0.204 - 0.21 * j, 1.704);
  } else if (t < 49.75) {
    let j = step(t, 47, 49.54);
    aim(
      V(1.39 + 7.328 * j, 26 - 13.616 * j, 1.03 + j * 2.89),
      V(mix(1.83, 6.855, j), 0.1, -1.92 * j),
      46 - 8 * j,
      -0.073 * j,
      1.66,
    );
  } else if (t < 51.27) {
    view(g.g, [1.212 - 0.54 * (t - 49.75), 3.448, 3.64 - 0.6 * (t - 49.75)], [0, 2.942, 0], 34, 0.1, 1.5);
  } else if (t < 52.65) {
    aim(V(10.592, 2.768, -2.57), V(4.527, 1.374, -1.38), 39, -0.06, 1.51);
  } else if (t < 54.83) {
    const j = step(t, 52.65, 54.83);
    // Pivot with the turret, keeping the loaded bolt in profile.
    view(
      q.bow,
      [5.928 - 2.275 * j, 2.81 - 0.92 * j, 3.87 - 0.2 * j],
      [0, 0.469, 0.32],
      36,
      -0.042 - j * 0.105,
      1.54,
    );
  } else if (t < 56.51) {
    view(
      q.barrel,
      [1.941 - 0.887 * step(t, 54.83, 56.51), 0.954, 3.4],
      [0, 0.288, 1.516],
      35 - 2 * (t - 54.83),
      0.105,
      1.44,
    );
  } else if (t < 58.5) {
    const f = sat((t - 57.083) / 1.417);
    let launch = at(q.barrel, 0, 0.303, 1.777);
    if (t >= 57.083) {
      bolt.visible = true;
      // Animate the tip of the mop on a ballistic trajectory.
      const from = V(10.013, 2.77, -4.194),
        tip = from.lerp(gap, f);
      tip.y += 1.222 * 4 * f * (1 - f);
      const direction = V(-2.803, -2.77 + 4.888 * (1 - 2 * f), 2.274).normalize();
      bolt.position.copy(tip).addScaledVector(direction, -2.733);
      bolt.quaternion.setFromUnitVectors(V(0, 0, 1), direction);
      bolt.rotateZ(0.179 + f * tau);
      launch = tip.clone().addScaledVector(direction, -0.55);
    }
    if (t < 57.367)
      view(q.bow, [3.641, 2.31, 4.658], [0, 0.271, 0.41], 41, 0.056 + jolt(t - 57.083, 9) * 0.053, 1.73);
    else aim(launch.clone().add(V(-2.79, 1.196, -3.3)), launch, 35 + 9 * f, -0.11 + 0.28 * f, 1.45);
  } else {
    const hit = t - 58.5;
    track.seal.value = 3.122 * step(hit, -0.032, 0.267);
    if (hit < 1.09) {
      foam(hit, gap, 2.04);
      impact.visible = true;
      impact.material.opacity = 0.85 * (1 - step(hit, 0, 0.49));
      bolt.visible = true;
      bolt.position.copy(gap).add(V(1.08, 0.184, -0.93));
      bolt.rotation.set(0, -0.872, 0);
      bolt.scale.setScalar(1 - step(hit, 0.03, 0.391));
    }
    if (t < 60.25) {
      let j = step(t, 58.5, 60.25);
      aim(
        V(8.82 + 2.124 * j, 6.684 - 3.521 * j, 3.646),
        V(5.454, 1.212, -1.331),
        47,
        0.077 * jolt(hit, 6) - 0.042,
        1.51,
      );
    } else if (t < 62.972) {
      let j = step(t, 60.25, 62.972);
      aim(
        V(6.754 - 5.43 * j, 15.368 + 10.294 * j, 5.91 - 3.977 * j),
        V(portrait ? 0.43 : 2.492, 0, -0.448),
        48,
        -0.076 + 0.229 * j,
        portrait ? 1.86 : 1.683,
      );
    } else if (t < 64) {
      g.head.rotation.z = 0.293 * sin((t - 62.972) * 4);
      g.head.rotation.x = 0.272;
      view(g.g, [0.37, 3.482, 3.644], [0, 2.855, 0], 35, 0.028);
    } else {
      // The next shift is waiting by the lift.
      const j = step(t, 64.616, 67.17),
        open = step(t, 65.644, 66.977),
        advance = step(t, 66.964, 70.448);
      doors.forEach((d, i) => (d.position.x = (i ? 1 : -1) * (1.123 + 2.248 * open)));
      crew.forEach((b, i) => {
        const s = i - 1;
        let r = abs(s);
        guy(
          b,
          t + i,
          s * (1.42 + 1.42 * advance),
          -18.67 - 1.446 * r + 8.41 * advance - 0.275 * r,
          0.128 * s,
          advance,
        );
        b.g.scale.setScalar(0.862 - 0.189 * r + (0.216 + 0.121 * r) * advance);
        b.head.rotation.z = 0.18 * cos(t * 4 + i);
      });
      aim(
        V(0, mix(6.417, 2.044, j), mix(-11.82, -6.666, j) + 0.68 * advance),
        V(0, mix(6.795, 2.542, j), -17.35 + 6.01 * advance),
        mix(portrait ? 51 : 32, 42, j) + advance * 14,
        -0.066 + 0.093 * j,
        1.63,
      );
    }
  }
}
function draw(t) {
  crew.forEach((o) => (o.g.visible = false));
  bolt.visible = false;
  bolt.scale.setScalar(1);
  impact.visible = false;
  hero.bow.position.y = 2.05;
  hero.brushes.forEach((x) => (x.arm.position.y = 0));
  doors.forEach((d, i) => (d.position.x = (i ? 1 : -1) * 1.123));
  frame(t);
  R.render(scene, cam);
}
window.take = (u) => {
  draw(u);
  return R.domElement.toDataURL('image/jpeg', 0.96);
};
function cover(which) {
  crew.forEach((b) => (b.g.visible = false));
  bolt.visible = false;
  impact.visible = false;
  roadLight();
  lobby.visible = true;
  garage.visible = forest.visible = false;
  track.mode.value = 2;
  track.arc.value = 6.01;
  const g = ghost;
  light.mist.value = 0.017;
  car(0.88, 1.44, 0.886, -0.57, 0.7, 1, 1, 0.61);
  hero.bow.rotation.y = -0.12;
  guy(g, 0.7, -3.52, which === 1 ? -0.52 : -1.38, 0.447, 1);
  g.g.scale.setScalar(which === 1 ? 1.644 : 1.79);
  g.head.rotation.z = -0.143;
  foam(0.5, null, 1.46);
  motes(9, false);
  aim(V(0.046, 2.833, 9.273), V(0, 2.499, 0), 43.12, -0.063);
  R.render(scene, cam);
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext('2d');
  ctx.scale(w / 1920, h / 1080);
  ctx.filter = 'saturate(122%) contrast(107%)';
  ctx.drawImage(R.domElement, 0, 0, 1920, 1080);
  ctx.filter = 'none';
  let vig = ctx.createRadialGradient(956, 555, 370, 956, 555, 1147);
  vig.addColorStop(0, 'rgba(8,3,33,0)');
  vig.addColorStop(1, 'rgba(8,3,33,.52)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 1920, 1080);
  ctx.save();
  ctx.translate(1393, 214);
  ctx.rotate(-0.083);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  function headline(t, x, y, size, color) {
    ctx.font = size + 'px Race';
    ctx.lineWidth = 35;
    ctx.strokeStyle = '#0a0b22';
    ctx.shadowColor = '#080a20';
    ctx.shadowBlur = 23;
    ctx.shadowOffsetY = 16;
    ctx.strokeText(t, x, y);
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.fillStyle = color;
    ctx.fillText(t, x, y);
  }
  headline('ONE', -185, -63, 220, 'white');
  headline('DRIFT?', 23, 104, 264, '#ffda26');
  ctx.restore();
  return cv.toDataURL('image/jpeg', 0.962);
}
if (mode === 'cover') window.take = cover;
const setup = {
  bells: createBellGame,
  cars: createRace,
  gifts: createGifts,
  tracks: createTracks,
  snow: createSnow,
  tunnel: createTunnel,
  coin: createCoin,
  bank: createBank,
  brakes: createBrakes,
  lift: createLift,
}[mode];
if (setup) {
  const shot = setup({
    rally,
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
    line,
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
  });
  window.take = shot;
  if (!params.has('offline')) {
    const start = performance.now();
    const play = (now) => {
      shot(
        ((now - start) / 1000) %
          (['tunnel', 'coin'].includes(mode)
            ? 21.5
            : ['bank', 'brakes', 'lift'].includes(mode)
              ? 23.5
              : 26.5),
        false,
      );
      requestAnimationFrame(play);
    };
    requestAnimationFrame(play);
  }
} else if (!params.has('offline')) {
  const start = performance.now();
  function play(now) {
    draw(((now - start) / 1000) % (portrait ? 29.25 : 70));
    requestAnimationFrame(play);
  }
  requestAnimationFrame(play);
}
