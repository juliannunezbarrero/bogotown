// Modelled in its current state (2026 photos: green "Dollarcity" facade), not the 2021 one.
export const medidas = { ancho: 17.1, fondo: 35.9, alto: 9.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.1, F = 35.8;
  const VERDE = 0x1f4a3a, VERDE2 = 0x193d30, BEIGE = 0xb59d7c, JUNTA = 0x927c60;
  const GRIS = 0xa39c8e, MURO = 0x9c978c, OSC = 0x23262a, AMAR = 0xf0bd3c, AMAR2 = 0xc58f22;

  // ---------- massing ----------
  caja(0.02, W - 0.02, 0, 3.75, 2.5, F, 'concreto', MURO);
  caja(0.02, W - 0.02, 3.75, 8.1, 0.3, F, 'concreto', MURO);
  // green front screen
  caja(0, W, 3.75, 9, 0, 0.3, 'liso', VERDE);
  // parapets
  caja(0.02, 0.27, 8.1, 9, 0.3, F, 'concreto', MURO);
  caja(W - 0.27, W - 0.02, 8.1, 9, 0.3, F, 'concreto', MURO);
  caja(0.02, W - 0.02, 8.1, 9, F - 0.25, F, 'concreto', MURO);
  // front coping
  caja(0, W, 8.94, 9.03, -0.05, 0.36, 'metal', VERDE2);

  // ---------- roof: low gable sheet roof hidden by the parapets ----------
  const xi = 0.27, xd = W - 0.27, xm = W / 2, zr0 = 0.3, zr1 = F - 0.25;
  const ye = 8.13, yr = 8.8;
  cuad([xi, ye, zr0], [xm, yr, zr0], [xm, yr, zr1], [xi, ye, zr1], 'metal', 0x9ba1a2);
  cuad([xd, ye, zr0], [xm, yr, zr0], [xm, yr, zr1], [xd, ye, zr1], 'metal', 0x9ba1a2);
  caja(xm - 0.2, xm + 0.2, yr - 0.06, yr + 0.05, zr0, zr1, 'metal', 0x848a8c);
  const yt = (x) => ye + (yr - ye) * (1 - Math.abs(x - xm) / (xm - xi));
  for (let i = 0; i < 6; i++) {
    const z = 4 + i * 5.2;
    for (const [a, b] of [[2, 7], [W - 7, W - 2]]) {
      cuad([a, yt(a) + 0.02, z], [b, yt(b) + 0.02, z], [b, yt(b) + 0.02, z + 1], [a, yt(a) + 0.02, z + 1], 'liso', 0xd5ddd9);
    }
  }
  for (let z = 1.5; z < 35; z += 1.3) {
    cuad([xi, ye + 0.012, z], [xm, yr + 0.012, z], [xm, yr + 0.012, z + 0.06], [xi, ye + 0.012, z + 0.06], 'metal', 0x7f8688);
    cuad([xd, ye + 0.012, z], [xm, yr + 0.012, z], [xm, yr + 0.012, z + 0.06], [xd, ye + 0.012, z + 0.06], 'metal', 0x7f8688);
  }

  // ---------- green facade: panel joints and long window ----------
  for (const x of [2.44, 4.88, 12.2, 14.64]) pano('frente', x, x + 0.025, 4.1, 8.93, -0.006, 'liso', VERDE2);
  ventana('frente', 4.95, 11.9, 5.22, 7.05, 0, { vidrio: 0x39474a, marco: 0x15191a, grosor: 0.08, saliente: 0.06, nx: 6, ny: 1 });
  // floodlights on the top edge
  for (const x of [3.6, 6, 8.4, 10.8, 13.2]) {
    caja(x - 0.03, x + 0.03, 9.0, 9.17, -0.05, 0.05, 'metal', 0x2a2c2c);
    caja(x - 0.17, x + 0.17, 9.13, 9.24, -0.35, 0.05, 'metal', 0x2a2c2c);
  }

  // ---------- extruded yellow lettering "Dollarcity" ----------
  const ZL = -0.24;
  const prisma = (p) => {
    cuad([p[0][0], p[0][1], ZL], [p[1][0], p[1][1], ZL], [p[2][0], p[2][1], ZL], [p[3][0], p[3][1], ZL], 'liso', AMAR);
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], a[1], ZL], [b[0], b[1], ZL], [b[0], b[1], 0], [a[0], a[1], 0], 'liso', AMAR2);
    }
  };
  const rect = (x0, x1, y0, y1) => prisma([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
  const arco = (cx, cy, rx, ry, t, g0, g1, n) => {
    const P = (r1, r2, g) => [cx + r1 * Math.cos(g * Math.PI / 180), cy + r2 * Math.sin(g * Math.PI / 180)];
    for (let i = 0; i < n; i++) {
      const a = g0 + (g1 - g0) * i / n, b = g0 + (g1 - g0) * (i + 1) / n;
      prisma([P(rx, ry, a), P(rx, ry, b), P(rx - t, ry - t, b), P(rx - t, ry - t, a)]);
    }
  };
  const B = 7.5, G = 0.13;
  let x = 3.4;
  // D
  rect(x, x + 0.42, B, B + 1.3);
  arco(x + 0.42, B + 0.65, 0.93, 0.65, 0.37, -90, 90, 10);
  x += 1.35 + G;
  // o
  arco(x + 0.575, B + 0.475, 0.575, 0.475, 0.31, 0, 360, 16);
  x += 1.15 + G;
  // l l
  rect(x, x + 0.38, B, B + 1.3); x += 0.38 + G;
  rect(x, x + 0.38, B, B + 1.3); x += 0.38 + G;
  // a
  arco(x + 0.52, B + 0.475, 0.52, 0.475, 0.3, 0, 360, 16);
  rect(x + 0.79, x + 1.15, B, B + 0.95);
  x += 1.15 + G;
  // r
  rect(x, x + 0.37, B, B + 0.95);
  arco(x + 0.7, B + 0.45, 0.5, 0.5, 0.31, 80, 180, 5);
  x += 0.8 + G;
  // c
  arco(x + 0.525, B + 0.475, 0.525, 0.475, 0.31, 45, 315, 12);
  x += 1.05 + G;
  // i
  rect(x, x + 0.38, B, B + 0.88);
  rect(x, x + 0.38, B + 1.0, B + 1.3);
  x += 0.38 + G;
  // t
  rect(x + 0.18, x + 0.56, B, B + 1.24);
  rect(x, x + 0.8, B + 0.65, B + 0.95);
  x += 0.8 + G;
  // y
  prisma([[x, B + 0.95], [x + 0.4, B + 0.95], [x + 0.76, B + 0.1], [x + 0.4, B]]);
  prisma([[x + 0.77, B + 0.95], [x + 1.17, B + 0.95], [x + 0.6, B - 0.33], [x + 0.2, B - 0.33]]);

  // ---------- concrete ledge between floors ----------
  caja(0, W, 3.75, 4.02, -0.5, 0, 'concreto', GRIS);
  cuad([0, 3.75, -0.5], [W, 3.75, -0.5], [W, 3.75, 0.1], [0, 3.75, 0.1], 'concreto', 0x817b70);
  caja(0, W, 4.02, 4.09, -0.42, 0, 'metal', 0x77766f);

  // ---------- ground floor: tiled piers and openings ----------
  const pilares = [[0, 0.7], [3.86, 4.86], [10.0, 10.8], [12.0, W]];
  for (const [a, b] of pilares) caja(a, b, 0, 3.75, 0.1, 2.5, 'liso', BEIGE);
  const vanos = [[0.7, 3.86], [4.86, 10.0], [10.8, 12.0]];
  for (const [a, b] of vanos) {
    caja(a, b, 3.4, 3.75, 0.1, 2.5, 'liso', BEIGE);
    cuad([a, 3.4, 0.1], [b, 3.4, 0.1], [b, 3.4, 2.5], [a, 3.4, 2.5], 'liso', 0x55504a);
  }
  // tile joints
  for (const [a, b] of [[0, 0.7], [3.86, 4.86], [10.0, 10.8], [12.0, 12.85], [16.5, W]]) {
    for (let y = 0.6; y < 3.7; y += 0.6) pano('frente', a, b, y, y + 0.02, 0.094, 'liso', JUNTA);
    pano('frente', (a + b) / 2 - 0.01, (a + b) / 2 + 0.01, 0, 3.75, 0.092, 'liso', JUNTA);
  }

  // left bay: dark roller shutter
  caja(0.7, 3.86, 0, 3.4, 0.45, 0.6, 'metal', 0x282a2c);
  for (let y = 0.2; y < 3.35; y += 0.2) pano('frente', 0.7, 3.86, y, y + 0.025, 0.443, 'metal', 0x17191a);
  for (const m of [1.75, 2.8]) caja(m - 0.03, m + 0.03, 0, 3.4, 0.41, 0.45, 'metal', 0x3a3c3e);

  // wide central entrance, deeply recessed
  pano('frente', 4.86, 10.0, 0, 3.4, 2.49, 'liso', OSC);
  ventana('frente', 4.95, 6.75, 0.05, 3.3, 2.48, { vidrio: 0x2b3336, marco: 0x17191b, nx: 2, ny: 1 });
  ventana('frente', 6.75, 8.35, 0.05, 2.5, 2.48, { vidrio: 0x344044, marco: 0x17191b, nx: 2, ny: 1 });
  ventana('frente', 6.75, 8.35, 2.5, 3.3, 2.48, { vidrio: 0x2b3336, marco: 0x17191b });
  ventana('frente', 8.35, 9.9, 0.05, 3.3, 2.48, { vidrio: 0x2b3336, marco: 0x17191b, nx: 2, ny: 1 });
  caja(4.86, 10.0, 3.2, 3.4, 0.25, 0.5, 'metal', 0x2c2e30);
  // interior column with hazard stripes
  caja(5.95, 6.3, 0, 3.4, 1.7, 2.05, 'liso', 0x4b4a46);
  for (let i = 0; i < 6; i++) caja(5.92, 6.33, i * 0.2, i * 0.2 + 0.2, 1.67, 2.08, 'liso', i % 2 ? 0xe0b22c : 0x1c1c1c);

  // narrow door
  caja(10.8, 12.0, 0, 3.4, 0.7, 0.85, 'metal', 0x202224);
  ventana('frente', 10.85, 11.95, 0.05, 2.45, 0.7, { vidrio: 0x252c2f, marco: 0x141617, nx: 1, ny: 1 });
  ventana('frente', 10.85, 11.95, 2.45, 3.35, 0.7, { vidrio: 0x252c2f, marco: 0x141617 });
  caja(11.72, 11.77, 0.95, 1.4, 0.58, 0.7, 'metal', 0xb4b6b6);
  // small plates on the pier
  pano('frente', 10.25, 10.55, 1.5, 1.85, 0.088, 'liso', 0xe6e8e2);
  pano('frente', 10.29, 10.51, 1.62, 1.81, 0.082, 'liso', 0x2c7a50);

  // ---------- framed advertising poster ----------
  const px0 = 12.9, px1 = 16.45, py0 = 0.15, py1 = 3.3;
  caja(px0, px1, py0, py1, 0, 0.1, 'metal', 0x17181a);
  let capa = -0.004;
  const q = (a, b, c, d, col) => { pano('frente', px0 + a, px0 + b, py0 + c, py0 + d, capa, 'liso', col); capa -= 0.002; };
  const pol = (p, col) => {
    const v = p.map((k) => [px0 + k[0], py0 + k[1], capa]);
    cuad(v[0], v[1], v[2], v[3], 'liso', col); capa -= 0.002;
  };
  const disco = (cx, cy, rx, ry, col) => {
    const n = 12, P = (i) => [cx + rx * Math.cos(i * Math.PI / 6), cy + ry * Math.sin(i * Math.PI / 6)];
    const z = capa;
    for (let i = 0; i < n; i += 2) {
      const a = P(i), b = P(i + 1), c = P(i + 2);
      cuad([px0 + cx, py0 + cy, z], [px0 + a[0], py0 + a[1], z], [px0 + b[0], py0 + b[1], z], [px0 + c[0], py0 + c[1], z], 'liso', col);
    }
    capa -= 0.002;
  };
  q(0.1, 3.45, 0.1, 3.05, 0xd9cdbd);
  q(1.5, 3.45, 1.35, 1.9, 0xe7e0d6);
  q(0.1, 3.45, 0.1, 0.5, 0xeee9e2);
  // clock
  disco(2.2, 2.45, 0.28, 0.28, 0xb08a5c);
  disco(2.2, 2.45, 0.22, 0.22, 0xf0e8da);
  // woman: hair, face, shirt, apron, gloves and bucket
  disco(0.85, 2.3, 0.33, 0.45, 0x35231c);
  disco(0.87, 2.35, 0.2, 0.27, 0xd9a583);
  pol([[0.4, 0.5], [1.35, 0.5], [1.2, 1.9], [0.55, 1.9]], 0xd8dde2);
  pol([[0.5, 0.15], [1.25, 0.15], [1.1, 1.65], [0.65, 1.65]], 0x4a93c4);
  disco(0.5, 0.85, 0.32, 0.38, 0xc9386a);
  disco(1.1, 0.75, 0.3, 0.33, 0xd9722f);
  // girl at the table
  disco(2.65, 1.15, 0.27, 0.3, 0x3d2920);
  disco(2.65, 1.1, 0.18, 0.2, 0xdba988);
  pol([[2.3, 0.4], [3.0, 0.4], [2.85, 0.88], [2.45, 0.88]], 0xe9e2df);
  disco(2.45, 0.45, 0.42, 0.13, 0xe5c43c);
  disco(3.1, 0.6, 0.12, 0.2, 0x7da24e);

  // ---------- party walls: concrete frame, flush with the lot ----------
  for (let i = 0; i < 7; i++) {
    const z = 2.5 + i * 5.45;
    caja(0, 0.02, 0, 8.1, z, z + 0.4, 'concreto', 0x88837a);
    caja(W - 0.02, W, 0, 8.1, z, z + 0.4, 'concreto', 0x88837a);
  }
  caja(0, 0.02, 3.75, 4.05, 0.3, F, 'concreto', 0x88837a);
  caja(W - 0.02, W, 3.75, 4.05, 0.3, F, 'concreto', 0x88837a);

  // ---------- back ----------
  pano('fondo', 0.02, W - 0.02, 3.75, 4.0, F + 0.01, 'concreto', 0x88837a);
  rejilla(1, W - 1, 5.3, 6.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F, { vidrio: 0x46545a, marco: 0x2b2e30, nx: 3, ny: 1 });
  }, { margenX: 0.5, margenY: 0.05 });
  pano('fondo', 2, 5.6, 0, 3.2, F + 0.02, 'metal', 0x5c6163);
  for (let y = 0.25; y < 3.1; y += 0.25) pano('fondo', 2, 5.6, y, y + 0.03, F + 0.03, 'metal', 0x43484a);
  pano('fondo', 12.5, 13.5, 0, 2.2, F + 0.02, 'metal', 0x4a5052);
}
