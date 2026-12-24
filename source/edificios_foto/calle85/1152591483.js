export const medidas = { ancho: 5.0, fondo: 6.0, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 4.9, H = 5.95, D = 5.95;
  const blanco = 0xd9d7d0, sucio = 0xb9b6ad, gris = 0x8d8b85, oscuro = 0x23262a, hierro = 0x2b2b2d;

  // ---------- main volume, with a front skin that leaves real window recesses ----------
  caja(0, W, 0, H, 0.22, D, 'ladrillo', blanco);
  const vx0 = 2.0, vx1 = 3.45;
  const bajo = [1.5, 2.95], alto = [4.4, 5.6];
  caja(0, vx0, 0, H, 0, 0.22, 'ladrillo', blanco);
  caja(vx1, W, 0, H, 0, 0.22, 'ladrillo', blanco);
  caja(vx0, vx1, 0, bajo[0], 0, 0.22, 'ladrillo', blanco);
  caja(vx0, vx1, bajo[1], alto[0], 0, 0.22, 'ladrillo', blanco);
  caja(vx0, vx1, alto[1], H, 0, 0.22, 'ladrillo', blanco);

  // weathered base and slab line between storeys
  caja(0, W, 0, 0.35, -0.03, 0.02, 'concreto', gris);
  caja(0, W, 3.86, 3.98, -0.06, 0.02, 'concreto', 0xc9c6be);
  pano('frente', 0, W, 3.8, 3.86, -0.006, 'liso', 0x96938b);

  // ---------- front windows: dark glass, sills, lintels, iron bars ----------
  for (const [y0, y1] of [bajo, alto]) {
    ventana('frente', vx0, vx1, y0, y1, 0.2, {vidrio: oscuro, marco: hierro, grosor: 0.06, saliente: 0.05, nx: 3, ny: 2});
    caja(vx0 - 0.14, vx1 + 0.14, y0 - 0.12, y0, -0.1, 0.1, 'concreto', sucio);
    caja(vx0 - 0.12, vx1 + 0.12, y1, y1 + 0.12, -0.05, 0.05, 'concreto', 0xc4c1b8);
  }
  for (let i = 0; i <= 10; i++) {
    const x = vx0 + 0.03 + i * (vx1 - vx0 - 0.085) / 10;
    caja(x, x + 0.025, bajo[0], bajo[1], 0.04, 0.065, 'metal', hierro);
  }
  for (const y of [1.75, 2.22, 2.7]) caja(vx0, vx1, y, y + 0.03, 0.035, 0.07, 'metal', hierro);
  for (let i = 1; i < 8; i++) {
    const y = alto[0] + i * (alto[1] - alto[0]) / 8;
    caja(vx0, vx1, y, y + 0.02, 0.09, 0.11, 'metal', hierro);
  }

  // damp stains under the eave and sills
  const manchas = [[0.3, 0.55, 5.35, 5.8], [1.2, 1.32, 5.5, 5.8], [3.9, 4.1, 5.3, 5.8], [2.15, 2.25, 3.99, 4.27], [3.15, 3.28, 3.99, 4.27]];
  for (const [a, b, c, d] of manchas) pano('frente', a, b, c, d, -0.006, 'liso', 0xc3c0b7);

  // ---------- graffiti on the ground floor ----------
  const trazo = (x0, y0, x1, y1, g, c) => {
    const l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l * g / 2, ny = (x1 - x0) / l * g / 2;
    cuad([x0 + nx, y0 + ny, -0.01], [x1 + nx, y1 + ny, -0.01], [x1 - nx, y1 - ny, -0.01], [x0 - nx, y0 - ny, -0.01], 'liso', c);
  };
  const rosa = 0xc9606a, negro = 0x25252a;
  const g1 = [[3.7, 2.75], [4.05, 3.1], [4.0, 2.6], [4.35, 3.05], [4.3, 2.5], [4.65, 2.95]];
  for (let i = 0; i < g1.length - 1; i++) trazo(g1[i][0], g1[i][1], g1[i + 1][0], g1[i + 1][1], 0.05, rosa);
  trazo(3.65, 2.45, 4.6, 2.35, 0.04, rosa);
  const g2 = [[3.7, 0.6], [3.8, 1.5], [4.1, 0.8], [4.2, 1.7], [4.45, 0.9], [4.7, 1.6], [4.72, 0.7]];
  for (let i = 0; i < g2.length - 1; i++) trazo(g2[i][0], g2[i][1], g2[i + 1][0], g2[i + 1][1], 0.08, negro);
  trazo(3.75, 1.05, 4.7, 1.2, 0.06, negro);
  const g3 = [[0.5, 1.0], [0.75, 1.6], [0.95, 1.05], [1.2, 1.55], [1.4, 1.0]];
  for (let i = 0; i < g3.length - 1; i++) trazo(g3[i][0], g3[i][1], g3[i + 1][0], g3[i + 1][1], 0.04, 0x6f7f96);

  // ---------- corrugated roof, gently rising to the back ----------
  const zf = -0.25, zb = 6.0, yf = 5.97, yb = 6.32;
  const yR = z => yf + (yb - yf) * (z - zf) / (zb - zf);
  cuad([0, H - 0.02, 0], [0, H - 0.02, D], [0, yR(D), D], [0, yR(0), 0], 'ladrillo', blanco);
  cuad([W, H - 0.02, 0], [W, H - 0.02, D], [W, yR(D), D], [W, yR(0), 0], 'ladrillo', blanco);
  pano('fondo', 0, W, H - 0.02, yR(D), D, 'ladrillo', blanco);
  caja(0, W, H - 0.1, yR(0), -0.04, 0.06, 'liso', 0x5a5149);
  inclinado(0, W, yf, zf, yb, zb, 'metal', 0x55565a);
  const n = 26, paso = W / n;
  for (let i = 0; i < n; i++) {
    const a = i * paso, m = a + paso / 2, b = a + paso, h = 0.06;
    cuad([a, yf, zf], [m, yf + h, zf], [m, yb + h, zb], [a, yb, zb], 'metal', 0x77767a);
    cuad([m, yf + h, zf], [b, yf, zf], [b, yb, zb], [m, yb + h, zb], 'metal', 0x65646a);
  }
  // rafter ends under the eave
  for (let i = 0; i < 7; i++) {
    const x = 0.1 + i * 0.77;
    caja(x, x + 0.07, 5.86, 5.98, -0.2, 0.02, 'liso', 0x4b4038);
  }
  // rusty flashing along the mural wall
  cuad([W + 0.01, yR(0) - 0.08, 0], [W + 0.01, yR(D) - 0.08, D], [W + 0.01, yR(D) + 0.08, D], [W + 0.01, yR(0) + 0.08, 0], 'metal', 0x7a5a4a);

  // ---------- right side: big painted mural ----------
  caja(W - 0.02, 4.925, 2.4, 5.85, 0.2, 5.75, 'liso', 0xe6e4de);
  pano('der', 0.32, 5.63, 2.52, 5.73, 4.932, 'liso', 0x272d42);
  const p1 = 4.94, p2 = 4.948, p3 = 4.956, p4 = 4.964, p5 = 4.972;
  const q = (p, a, b, c, d, col) => cuad([p, a[1], a[0]], [p, b[1], b[0]], [p, c[1], c[0]], [p, d[1], d[0]], 'liso', col);
  const elipse = (p, cz, cy, rz, ry, col, k = 10, t0 = -1, t1 = 1) => {
    const A0 = Math.asin(t0), A1 = Math.asin(t1);
    for (let i = 0; i < k; i++) {
      const s0 = A0 + (A1 - A0) * i / k, s1 = A0 + (A1 - A0) * (i + 1) / k;
      const w0 = Math.max(0.004, rz * Math.cos(s0)), w1 = Math.max(0.004, rz * Math.cos(s1));
      const ya = cy + ry * Math.sin(s0), yb2 = cy + ry * Math.sin(s1);
      q(p, [cz - w0, ya], [cz + w0, ya], [cz + w1, yb2], [cz - w1, yb2], col);
    }
  };
  // green clothes, neck, hair, face
  q(p1, [1.9, 2.54], [4.9, 2.54], [4.3, 3.2], [2.4, 3.2], 0x3f7a3c);
  q(p2, [2.75, 2.75], [3.75, 2.75], [3.65, 3.5], [2.8, 3.5], 0x7d523f);
  elipse(p1, 3.0, 4.75, 1.02, 0.88, 0x7b4a8c, 12);
  elipse(p2, 2.75, 4.95, 0.7, 0.6, 0x9a68aa, 8);
  elipse(p3, 3.2, 4.1, 0.8, 1.05, 0xa8775c, 14);
  elipse(p2, 4.02, 4.1, 0.16, 0.26, 0x8d5f48, 6);
  elipse(p4, 3.4, 4.45, 0.5, 0.45, 0xc0917a, 8);
  // eyes, brows, nose, mouth
  for (const z of [2.9, 3.55]) {
    elipse(p5, z, 4.32, 0.17, 0.1, 0xefe9dc, 6);
    elipse(4.98, z + 0.03, 4.32, 0.07, 0.08, 0x1d1a1c, 5);
    q(p5, [z - 0.22, 4.52], [z + 0.2, 4.56], [z + 0.18, 4.64], [z - 0.2, 4.6], 0x4a3140);
  }
  elipse(p5, 3.24, 3.98, 0.17, 0.15, 0x8a5745, 6);
  elipse(p5, 3.24, 3.55, 0.32, 0.14, 0x6b2f35, 6);
  elipse(4.98, 3.24, 3.59, 0.23, 0.05, 0xeee6d8, 4);
  // beer bottle and hand
  q(p2, [0.7, 2.6], [1.45, 2.65], [1.65, 3.9], [0.95, 3.85], 0xd9a531);
  q(p3, [0.82, 2.75], [1.02, 2.76], [1.2, 3.75], [1.05, 3.75], 0xf0cf6a);
  q(p2, [0.95, 3.85], [1.65, 3.9], [1.55, 4.2], [1.22, 4.18], 0xe9e3cd);
  q(p2, [1.22, 4.18], [1.55, 4.2], [1.65, 4.85], [1.38, 4.85], 0x7fa565);
  q(p3, [1.35, 4.85], [1.68, 4.85], [1.7, 4.97], [1.37, 4.97], 0xe8e2d0);
  q(p3, [0.78, 3.0], [1.52, 3.05], [1.58, 3.45], [0.86, 3.4], 0xc8574a);
  for (let i = 0; i < 4; i++) elipse(p4, 1.6 + i * 0.03, 3.05 + i * 0.2, 0.28, 0.095, 0x9a6a50, 5);
  // yellow, blue and orange squiggles around the head
  const am = 0xe6b532, az = 0x4a86b8, na = 0xd4703a;
  const garab = [
    [4.3, 5.2, am], [4.75, 5.4, am], [5.15, 5.05, az], [4.55, 4.75, na], [5.05, 4.5, am],
    [4.5, 4.15, az], [5.2, 3.95, na], [4.75, 3.6, am], [5.2, 3.25, az], [2.0, 5.35, az],
    [0.75, 5.3, am], [0.7, 4.6, az], [2.0, 3.6, na], [4.9, 2.85, na]
  ];
  garab.forEach(([z, y, c], i) => {
    const s = i % 2 ? 1 : -1;
    q(p2, [z - 0.17, y - 0.1 * s], [z - 0.12, y - 0.17 * s], [z + 0.04, y + 0.07 * s], [z - 0.02, y + 0.13 * s], c);
    q(p2, [z - 0.02, y + 0.13 * s], [z - 0.02, y + 0.03 * s], [z + 0.17, y - 0.08 * s], [z + 0.2, y + 0.01 * s], c);
  });
  // stained base of the side wall
  pano('der', 0.02, D - 0.02, 0, 0.4, W + 0.008, 'concreto', gris);

  // ---------- left side: blank party wall ----------
  pano('izq', 0.02, D - 0.02, 0, 0.35, -0 + 0, 'concreto', gris);

  // ---------- back (inferred): service door and small windows ----------
  caja(0.6, 1.5, 0, 2.1, D - 0.02, D + 0.03, 'metal', 0x4a4d50);
  ventana('fondo', 2.5, 3.8, 1.2, 2.4, D, {vidrio: oscuro, marco: hierro, saliente: 0.04, nx: 2});
  ventana('fondo', 0.7, 1.6, 4.4, 5.5, D, {vidrio: oscuro, marco: hierro, saliente: 0.04, nx: 2});
  ventana('fondo', 2.5, 3.8, 4.4, 5.5, D, {vidrio: oscuro, marco: hierro, saliente: 0.04, nx: 2});
  caja(0, W, 3.86, 3.98, D - 0.02, D + 0.04, 'concreto', 0xc9c6be);
}
