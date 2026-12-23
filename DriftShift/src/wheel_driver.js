// Articulated bellhop shared by the getaway and the Christmas stage.
const { sin, cos, PI } = Math,
  tau = 2 * PI,
  trim = 0xffce73;
export function wheelDriver(o, parent) {
  const { group, ghost, cyl, ball, gold, ring, rod, V, steel, red, words, box, bake, glow, step } = o;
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
  function pose(t, i, flight, steering) {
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
    wheel.rotation.z = steering ?? 0.208 * sin(swing) + k * 0.544 * sin(flight * 9);
    wheel.position.y = -0.936 + 0.049 * cos(swing) + 0.05 * k;
    for (const { upper, lower, s } of arms) {
      const wrist = V(s * 0.588, 0.156, 0)
        .applyQuaternion(wheel.quaternion)
        .add(wheel.position);
      const elbow = V(s * 0.776, -0.996 + 0.38 * (wrist.y + 0.914), 0.252);
      bone(upper, V(s * 0.464, -0.55, 0.026), elbow);
      bone(lower, elbow, wrist);
    }
  }
  return { pose, g, wheel, head, tail };
}
