export const medidas = { ancho: 8.8, fondo: 25.6, alto: 3.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xa8a08d, CORNISA = 0xd2cec0, MOSTAZA = 0xb8923f, BLANCO = 0xdcdcd6;
  const CORTINA = 0xc9cac5, NEGRO = 0x1d1d22, LATERAL = 0x8f887b, TEJA = 0x8d8880;
  const W = 8.78, K = 1.6 / 8.8;
  // Oblique main facade: d = distance projected in front of the wall plane
  const P = (x, y, d) => [x, y, x * K - d];
  const cara = (x0, x1, y0, y1, d, m, c) =>
    cuad(P(x0, y0, d), P(x1, y0, d), P(x1, y1, d), P(x0, y1, d), m, c);
  const bloque = (x0, x1, y0, y1, d0, d1, m, c) => {
    cara(x0, x1, y0, y1, d0, m, c);
    cuad(P(x0, y1, d0), P(x1, y1, d0), P(x1, y1, d1), P(x0, y1, d1), m, c);
    cuad(P(x0, y0, d0), P(x1, y0, d0), P(x1, y0, d1), P(x0, y0, d1), m, c);
    cuad(P(x0, y0, d0), P(x0, y0, d1), P(x0, y1, d1), P(x0, y1, d0), m, c);
    cuad(P(x1, y0, d0), P(x1, y0, d1), P(x1, y1, d1), P(x1, y1, d0), m, c);
  };
  const trazo = (pts, g, c, d) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const l = Math.hypot(bx - ax, by - ay);
      if (l < 0.001) continue;
      const nx = -(by - ay) / l * g / 2, ny = (bx - ax) / l * g / 2;
      cuad(P(ax + nx, ay + ny, d), P(bx + nx, by + ny, d),
           P(bx - nx, by - ny, d), P(ax - nx, ay - ny, d), 'liso', c);
    }
  };
  const aro = (cx, cy, rx, ry, g, c, d) => {
    const pts = [];
    for (let i = 0; i <= 18; i++) {
      const a = i / 18 * Math.PI * 2;
      pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
    }
    trazo(pts, g, c, d);
  };

  // ---------- Main facade wall with real openings ----------
  const huecos = [
    [0.5, 1.5, 0, 2.2],
    [1.85, 3.65, 0, 2.25],
    [4.1, 5.7, 0, 2.25],
    [6.2, 8.1, 0.9, 2.3]
  ];
  let xa = 0;
  for (const [x0, x1, y0, y1] of huecos) {
    bloque(xa, x0, 0, 3.05, 0, -0.22, 'concreto', PIEDRA);
    bloque(x0, x1, y1, 3.05, 0, -0.22, 'concreto', PIEDRA);
    if (y0 > 0) bloque(x0, x1, 0, y0, 0, -0.22, 'concreto', PIEDRA);
    // mustard surrounds
    bloque(x0 - 0.1, x0, y0, y1 + 0.1, 0.04, -0.12, 'liso', MOSTAZA);
    bloque(x1, x1 + 0.1, y0, y1 + 0.1, 0.04, -0.12, 'liso', MOSTAZA);
    bloque(x0, x1, y1, y1 + 0.1, 0.04, -0.12, 'liso', MOSTAZA);
    if (y0 > 0) bloque(x0 - 0.13, x1 + 0.13, y0 - 0.1, y0, 0.09, -0.12, 'liso', MOSTAZA);
    xa = x1;
  }
  bloque(xa, W, 0, 3.05, 0, -0.22, 'concreto', PIEDRA);
  // stained base
  const base = [[0, 0.4], [1.6, 1.75], [3.75, 4.0], [5.8, W]];
  for (const [x0, x1] of base) cara(x0, x1, 0, 0.16, 0.012, 'concreto', 0x7d776b);

  // Projecting pale cornice
  bloque(0, W, 3.03, 3.12, 0.2, -0.22, 'liso', 0xb5b0a2);
  bloque(0, W, 3.12, 3.42, 0.3, -0.22, 'liso', CORNISA);
  bloque(0, W, 3.42, 3.5, 0.38, -0.25, 'concreto', 0xaaa697);
  for (let i = 0; i < 13; i++) {
    const x = 0.35 + i * 0.66;
    cara(x, x + 0.05 + (i % 3) * 0.03, 3.13 + (i % 4) * 0.04, 3.42, 0.306, 'liso', 0xb2ad9f);
  }

  // ---------- White metal door ----------
  cara(0.5, 1.5, 0, 2.2, -0.12, 'metal', BLANCO);
  cara(0.62, 1.38, 1.3, 2.05, -0.105, 'vidrio', 0x39434a);
  for (let i = 0; i <= 6; i++) {
    const x = 0.62 + i * 0.76 / 6;
    bloque(x - 0.012, x + 0.012, 1.3, 2.05, -0.075, -0.105, 'metal', BLANCO);
  }
  bloque(0.62, 1.38, 1.64, 1.68, -0.07, -0.105, 'metal', BLANCO);
  for (let i = 0; i <= 7; i++) {
    const x = 0.62 + i * 0.76 / 7;
    cara(x - 0.01, x + 0.01, 0.15, 1.2, -0.11, 'liso', 0x9c9f9e);
  }
  bloque(0.57, 0.62, 1.0, 1.18, -0.05, -0.12, 'metal', 0x55585a);

  // ---------- Roller shutters ----------
  for (const [x0, x1] of [[1.85, 3.65], [4.1, 5.7]]) {
    cara(x0, x1, 0, 2.25, -0.13, 'metal', CORTINA);
    for (let i = 1; i < 22; i++)
      cara(x0, x1, i * 0.1, i * 0.1 + 0.018, -0.12, 'liso', 0x999c9a);
    bloque(x0, x1, 0, 0.08, -0.08, -0.13, 'metal', 0x8b8e8d);
    bloque(x0, x0 + 0.05, 0, 2.25, -0.06, -0.13, 'metal', 0xa6a8a5);
    bloque(x1 - 0.05, x1, 0, 2.25, -0.06, -0.13, 'metal', 0xa6a8a5);
  }
  // Graffiti, first shutter
  const G = -0.105;
  aro(3.03, 1.0, 0.44, 0.56, 0.1, NEGRO, G);
  aro(3.03, 1.0, 0.33, 0.43, 0.04, 0x5b6072, G);
  trazo([[2.85, 1.1], [2.85, 1.28], [2.98, 1.28]], 0.04, NEGRO, G);
  trazo([[2.85, 1.1], [2.98, 1.1]], 0.04, NEGRO, G);
  trazo([[3.05, 1.1], [3.05, 1.28], [3.15, 1.19], [3.24, 1.28], [3.24, 1.1]], 0.04, NEGRO, G);
  trazo([[2.85, 0.92], [2.98, 0.92], [2.89, 0.7]], 0.04, NEGRO, G);
  trazo([[3.08, 0.92], [3.22, 0.92], [3.12, 0.7]], 0.04, NEGRO, G);
  trazo([[2.6, 1.55], [2.2, 1.62], [2.0, 1.4], [2.02, 0.95], [2.2, 0.68], [2.55, 0.62]], 0.1, NEGRO, G);
  trazo([[2.05, 1.2], [2.55, 1.25]], 0.08, NEGRO, G);
  trazo([[2.1, 0.92], [2.55, 0.98]], 0.08, NEGRO, G);
  trazo([[2.6, 1.55], [2.72, 1.95], [2.92, 1.95], [2.88, 1.55]], 0.09, NEGRO, G);
  // Graffiti, second shutter: green shape outlined in black
  for (let i = 0; i < 9; i++) {
    const t0 = -1 + i * 2 / 9, t1 = t0 + 2 / 9, m = (t0 + t1) / 2;
    const r = 0.5 * Math.sqrt(1 - m * m);
    cara(4.9 - r, 4.9 + r, 1.12 + t0 * 0.78, 1.12 + t1 * 0.78, -0.112, 'liso', 0x8fae90);
  }
  aro(4.9, 1.12, 0.53, 0.8, 0.09, NEGRO, G);
  trazo([[4.72, 1.6], [4.62, 1.2], [4.8, 0.95], [5.05, 1.05], [5.12, 1.45]], 0.06, NEGRO, G);
  trazo([[4.75, 0.7], [4.95, 0.55], [5.15, 0.72]], 0.06, NEGRO, G);
  trazo([[4.9, 1.9], [5.0, 2.1], [5.2, 2.05]], 0.06, NEGRO, G);

  // Tags on the wall
  const firma = (x, y, w, h, n) => {
    const pts = [];
    for (let i = 0; i <= n; i++)
      pts.push([x + w * i / n, y + (i % 2 ? h : 0) + (i % 3) * h * 0.15]);
    trazo(pts, 0.032, NEGRO, 0.015);
  };
  firma(2.15, 2.5, 1.35, 0.2, 11);
  firma(6.15, 2.55, 1.25, 0.22, 10);
  firma(6.35, 0.4, 1.1, 0.2, 9);
  aro(8.46, 1.6, 0.13, 0.25, 0.035, NEGRO, 0.015);
  aro(8.46, 1.12, 0.15, 0.2, 0.035, NEGRO, 0.015);
  trazo([[8.32, 0.8], [8.6, 1.35], [8.4, 1.9]], 0.03, NEGRO, 0.015);
  cara(7.6, 7.85, 0.5, 0.62, 0.015, 'liso', 0xa8483c);
  bloque(1.61, 1.73, 1.95, 2.13, 0.025, 0, 'liso', 0x6b3430);

  // ---------- Barred window ----------
  cara(6.2, 8.1, 0.9, 2.3, -0.14, 'vidrio', 0x65747a);
  bloque(6.2, 8.1, 0.9, 0.97, -0.06, -0.14, 'metal', BLANCO);
  bloque(6.2, 8.1, 2.23, 2.3, -0.06, -0.14, 'metal', BLANCO);
  for (const x of [6.2, 6.8, 7.43, 8.03])
    bloque(x, x + 0.07, 0.9, 2.3, -0.06, -0.14, 'metal', BLANCO);
  for (let i = 1; i < 15; i++) {
    const x = 6.2 + i * 1.9 / 15;
    bloque(x - 0.01, x + 0.01, 0.9, 2.3, -0.02, -0.04, 'metal', 0xd0d0c8);
  }
  for (const y of [1.3, 1.85])
    bloque(6.2, 8.1, y, y + 0.025, -0.015, -0.045, 'metal', 0xd0d0c8);

  // Utility meter and conduit
  bloque(8.31, 8.62, 2.1, 2.55, 0.13, 0, 'metal', 0xa8aaa5);
  cara(8.37, 8.56, 2.28, 2.47, 0.137, 'vidrio', 0x4b5558);
  bloque(8.45, 8.49, 2.55, 3.05, 0.04, 0, 'metal', 0x8a8c89);

  // ---------- Side party walls ----------
  const xR = z => W - (z - 1.6) * (0.5 / 20.5);
  caja(0, 0.15, 0, 3.0, 0.1, 25.5, 'concreto', LATERAL);
  cuad([W, 0, 1.6], [xR(22.05), 0, 22.05], [xR(22.05), 3.0, 22.05], [W, 3.0, 1.6], 'concreto', LATERAL);

  // ---------- Low pitched front roof, hidden behind the cornice ----------
  const ZC = 7, ZE = 13, YC = 3.9, YE = 3.2;
  const yF = z => 3.25 + (z - 0.2) * (YC - 3.25) / (ZC - 0.2);
  const yB = z => YC - (z - ZC) * (YC - YE) / (ZE - ZC);
  cuad([0, yF(0.2), 0.2], [W, yF(1.8), 1.8], [xR(ZC), YC, ZC], [0, YC, ZC], 'concreto', TEJA);
  cuad([0, YC, ZC], [xR(ZC), YC, ZC], [xR(ZE), YE, ZE], [0, YE, ZE], 'concreto', TEJA);
  for (const lado of [0, 1]) {
    const X = z => lado ? xR(z) : 0;
    const zi = lado ? 1.8 : 0.2;
    cuad([X(zi), 3.0, zi], [X(ZC), 3.0, ZC], [X(ZC), YC, ZC], [X(zi), yF(zi), zi], 'concreto', LATERAL);
    cuad([X(ZC), 3.0, ZC], [X(ZE), 3.0, ZE], [X(ZE), YE, ZE], [X(ZC), YC, ZC], 'concreto', LATERAL);
  }
  // corrugation ribs
  for (let i = 0; i < 28; i++) {
    const x = 0.1 + i * 0.3, z = x * K + 0.27;
    cuad([x, yF(z) + 0.02, z], [x + 0.12, yF(z) + 0.02, z],
         [x + 0.12, YC + 0.02, ZC], [x, YC + 0.02, ZC], 'concreto', 0xa39d92);
    cuad([x, YC + 0.02, ZC], [x + 0.12, YC + 0.02, ZC],
         [x + 0.12, YE + 0.02, ZE], [x, YE + 0.02, ZE], 'concreto', 0xa39d92);
  }
  caja(0, xR(ZC + 0.2), YC - 0.06, YC + 0.05, ZC - 0.12, ZC + 0.12, 'concreto', 0x7c776f);
  // translucent roof sheets
  for (const x of [2.2, 5.5])
    cuad([x, yB(8.5) + 0.035, 8.5], [x + 0.8, yB(8.5) + 0.035, 8.5],
         [x + 0.8, yB(10.5) + 0.035, 10.5], [x, yB(10.5) + 0.035, 10.5], 'vidrio', 0xa9b5b3);
  pano('fondo', 0, xR(ZE), 3.0, YE, ZE, 'concreto', LATERAL);

  // ---------- Flat rear roof, following the stepped lot ----------
  const xr = xR(22.05);
  cuad([0, 3, ZE], [xR(ZE), 3, ZE], [xr, 3, 22.05], [5.05, 3, 22.42], 'concreto', 0x86837b);
  cuad([0, 3, ZE], [5.05, 3, 22.42], [4.75, 3, 25.1], [0, 3, 25.5], 'concreto', 0x86837b);

  // Rear walls and low parapets
  const muro = (ax, az, bx, bz, y0, y1, nx, nz) => {
    const g = 0.14;
    const a = [ax, az], b = [bx, bz];
    const c = [bx + nx * g, bz + nz * g], d = [ax + nx * g, az + nz * g];
    const q = [a, b, c, d];
    for (let i = 0; i < 4; i++) {
      const p = q[i], r = q[(i + 1) % 4];
      cuad([p[0], y0, p[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [p[0], y1, p[1]], 'concreto', LATERAL);
    }
    cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], 'concreto', 0xa09a8d);
  };
  muro(0, 25.5, 4.75, 25.1, 0, 3.3, 0, -1);
  muro(4.75, 25.1, 5.05, 22.42, 0, 3.3, -1, 0);
  muro(5.05, 22.42, xr, 22.05, 0, 3.3, 0, -1);
  muro(xR(ZE), ZE, xr, 22.05, 2.95, 3.3, -1, 0);
  caja(0, 0.14, 2.95, 3.3, ZE, 25.5, 'concreto', LATERAL);

  // Plausible rear openings on the oblique back walls
  const atras = (x0, x1, y0, y1, z0, m, vidrio) => {
    const Q = (x, y, e) => [x, y, z0 + m * x + e];
    const f = (a0, a1, b0, b1, e, mat, c) =>
      cuad(Q(a0, b0, e), Q(a1, b0, e), Q(a1, b1, e), Q(a0, b1, e), mat, c);
    f(x0 - 0.07, x1 + 0.07, y0 - (y0 > 0 ? 0.07 : 0), y1 + 0.07, 0.015, 'metal', BLANCO);
    f(x0, x1, y0, y1, 0.028, vidrio ? 'vidrio' : 'metal', vidrio ? 0x596970 : 0x9a9d98);
    if (vidrio) {
      const c = (x0 + x1) / 2;
      f(c - 0.025, c + 0.025, y0, y1, 0.038, 'metal', BLANCO);
    }
  };
  const m1 = -0.4 / 4.75;
  atras(0.7, 2.1, 1.0, 2.2, 25.5, m1, true);
  atras(3.0, 3.9, 0, 2.15, 25.5, m1, false);
  const m2 = (22.05 - 22.42) / (xr - 5.05);
  atras(5.9, 7.3, 1.0, 2.2, 22.42 - m2 * 5.05, m2, true);
}
