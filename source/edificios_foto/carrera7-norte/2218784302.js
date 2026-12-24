export const medidas = { ancho: 72, fondo: 40.9, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf1f0ec, CORN = 0xe6e5e1, MADERA = 0x5a3426, PUERTA = 0x6e3a2c, OSC = 0x3f3029;
  const PIEDRA = 0xcdb78e, ZOCALO = 0xa8977c, VID = 0x3d4650, HUECO = 0x565b63;
  const TEJA = [0xb06a4c, 0xa35f45, 0xbb7858, 0x98583f, 0xb27052];

  const up = (q, d) => [q[0], q[1] + d, q[2]];
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const pt = (c, a, y, p) => (c === 'frente' || c === 'fondo') ? [a, y, p] : [p, y, a];
  const fuera = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;

  // Tiled slope: A-B is the eave, C-D the top edge (C above A)
  function faldon(A, B, C, D) {
    const h = 0.1;
    cuad(A, B, D, C, 'liso', MADERA);
    cuad(A, B, up(B, h), up(A, h), 'liso', 0x8d523c);
    cuad(A, C, up(C, h), up(A, h), 'liso', 0x8d523c);
    cuad(B, D, up(D, h), up(B, h), 'liso', 0x8d523c);
    const L = Math.hypot(B[0] - A[0], B[2] - A[2]);
    const n = Math.max(3, Math.round(L / 0.46));
    for (let i = 0; i < n; i++) {
      const col = TEJA[(i * 7 + (i % 3)) % 5];
      const t0 = i / n, tm = (i + 0.5) / n, t1 = (i + 1) / n;
      const m = up(mix(A, B, tm), h + 0.1), M = up(mix(C, D, tm), h + 0.1);
      cuad(up(mix(A, B, t0), h), m, M, up(mix(C, D, t0), h), 'liso', col);
      cuad(m, up(mix(A, B, t1), h), up(mix(C, D, t1), h), M, 'liso', col);
    }
  }
  // Gable roof, ridge along z
  function dosAguasZ(x0, x1, z0, z1, ye, yr, o) {
    const c = (x0 + x1) / 2, s = (yr - ye) / (c - x0), y = ye - s * o;
    faldon([x0 - o, y, z0], [x0 - o, y, z1], [c, yr, z0], [c, yr, z1]);
    faldon([x1 + o, y, z0], [x1 + o, y, z1], [c, yr, z0], [c, yr, z1]);
    caja(c - 0.14, c + 0.14, yr, yr + 0.24, z0, z1, 'liso', 0x9c5b42);
  }
  // Gable roof, ridge along x
  function dosAguasX(x0, x1, z0, z1, ye, yr, o) {
    const c = (z0 + z1) / 2, s = (yr - ye) / (c - z0), y = ye - s * o;
    const ob = Math.min(o, 0.25), yb = ye - s * ob;
    faldon([x0, y, z0 - o], [x1, y, z0 - o], [x0, yr, c], [x1, yr, c]);
    faldon([x0, yb, z1 + ob], [x1, yb, z1 + ob], [x0, yr, c], [x1, yr, c]);
    caja(x0, x1, yr, yr + 0.24, c - 0.14, c + 0.14, 'liso', 0x9c5b42);
  }
  function hastial(c, a0, a1, ye, yr, p, col) {
    const m = (a0 + a1) / 2;
    cuad(pt(c, m, ye, p), pt(c, a1, ye, p), pt(c, m, yr, p), pt(c, a0, ye, p), 'liso', col);
  }
  function medioPunto(c, a, r, y, p, mat, col) {
    const n = 6;
    for (let i = 0; i < n; i++) {
      const u0 = -r + 2 * r * i / n, u1 = -r + 2 * r * (i + 1) / n;
      const h0 = Math.sqrt(Math.max(0, r * r - u0 * u0)), h1 = Math.sqrt(Math.max(0, r * r - u1 * u1));
      cuad(pt(c, a + u0, y - 0.03, p), pt(c, a + u1, y - 0.03, p), pt(c, a + u1, y + h1, p), pt(c, a + u0, y + h0, p), mat, col);
    }
  }
  function ventArco(c, a, w, y0, y1, p) {
    const r = w / 2;
    ventana(c, a - r, a + r, y0, y1 - r, p, { vidrio: VID, marco: MADERA, grosor: 0.06, nx: 2 });
    medioPunto(c, a, r, y1 - r, fuera(c, p, 0.04), 'vidrio', VID);
  }
  function hueco(c, a, w, y0, y1, p) {
    const r = w / 2, q = fuera(c, p, 0.03);
    pano(c, a - r, a + r, y0, y1 - r, q, 'liso', HUECO);
    medioPunto(c, a, r, y1 - r, q, 'liso', HUECO);
  }
  const vMad = (nx, ny) => ({ vidrio: VID, marco: MADERA, grosor: 0.09, nx: nx, ny: ny });

  // ================= CHAPEL =================
  const X0 = 3.6, X1 = 11.8, XC = 7.7, YE = 5.9, YR = 8.7, W = 1.7, R = 2.3, S = (YR - YE) / (XC - X0);
  const yTe = x => YR - Math.abs(x - XC) * S;
  caja(X0, X1, 0, YE, R, 23.2, 'liso', BLANCO);
  hastial('frente', X0, X1, YE, YR, R, BLANCO);
  hastial('fondo', X0, X1, YE, YR, 23.2, BLANCO);
  // Front layer containing the great arched recess
  const ra = 2.4, a0 = XC - ra, a1 = XC + ra, ys = 4.7;
  cuad([X0, 0, W], [a0, 0, W], [a0, yTe(a0), W], [X0, YE, W], 'liso', BLANCO);
  cuad([a1, 0, W], [X1, 0, W], [X1, YE, W], [a1, yTe(a1), W], 'liso', BLANCO);
  pano('izq', W, R, 0, YE, X0, 'liso', BLANCO);
  pano('der', W, R, 0, YE, X1, 'liso', BLANCO);
  pano('der', W, R, 0, ys, a0, 'liso', CORN);
  pano('izq', W, R, 0, ys, a1, 'liso', CORN);
  const N = 18;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const x0 = XC + ra * Math.cos(t0), x1 = XC + ra * Math.cos(t1);
    const y0 = ys + ra * Math.sin(t0), y1 = ys + ra * Math.sin(t1);
    cuad([x0, y0, W], [x1, y1, W], [x1, yTe(x1), W], [x0, yTe(x0), W], 'liso', BLANCO);
    cuad([x0, y0, W], [x1, y1, W], [x1, y1, R], [x0, y0, R], 'liso', CORN);
  }
  dosAguasZ(X0, X1, 1.2, 23.3, YE, YR, 0.5);
  // Rafter ends under the raking eaves
  for (let i = 0; i < 9; i++) {
    const d = 0.35 + i * 0.47;
    for (const s of [-1, 1]) {
      const x = XC + s * d, y = yTe(x);
      caja(x - 0.09, x + 0.09, y - 0.24, y + 0.03, 1.25, W + 0.05, 'liso', OSC);
    }
  }
  // Stone plinth
  caja(X0 - 0.04, a0, 0, 0.45, W - 0.06, W + 0.1, 'concreto', ZOCALO);
  caja(a1, X1, 0, 0.6, W - 0.06, W + 0.1, 'concreto', ZOCALO);
  // Stone portal
  caja(6.8, 8.6, 0, 2.7, R - 0.06, R + 0.02, 'liso', PUERTA);
  caja(7.68, 7.72, 0, 2.7, R - 0.09, R, 'liso', OSC);
  for (let j = 1; j < 5; j++) caja(6.85, 8.55, j * 0.54, j * 0.54 + 0.035, R - 0.085, R, 'liso', 0x56291f);
  for (const x of [6.42, 8.98]) {
    caja(x - 0.36, x + 0.36, 0, 0.5, R - 0.65, R, 'concreto', PIEDRA);
    caja(x - 0.18, x + 0.18, 0.5, 2.7, R - 0.45, R, 'concreto', PIEDRA);
    caja(x - 0.24, x + 0.24, 0.5, 0.65, R - 0.51, R, 'concreto', PIEDRA);
    caja(x - 0.27, x + 0.27, 2.55, 2.8, R - 0.54, R, 'concreto', PIEDRA);
    caja(x - 0.17, x + 0.17, 3.2, 3.5, R - 0.45, R, 'concreto', PIEDRA);
    caja(x - 0.1, x + 0.1, 3.5, 3.85, R - 0.38, R, 'concreto', PIEDRA);
    caja(x - 0.05, x + 0.05, 3.85, 4.1, R - 0.3, R, 'concreto', PIEDRA);
  }
  caja(6.05, 9.35, 2.8, 3.05, R - 0.5, R, 'concreto', PIEDRA);
  caja(5.95, 9.45, 3.05, 3.2, R - 0.6, R, 'concreto', 0xd8c49d);
  caja(6.75, 8.65, 3.2, 3.5, R - 0.25, R, 'concreto', PIEDRA);
  caja(6.95, 8.45, 3.5, 3.8, R - 0.25, R, 'concreto', PIEDRA);
  medioPunto('frente', XC, 0.6, 3.8, R - 0.2, 'concreto', PIEDRA);
  caja(7.35, 8.05, 3.8, 4.3, R - 0.2, R, 'concreto', PIEDRA);
  caja(7.45, 7.95, 3.3, 3.95, R - 0.32, R, 'concreto', 0xb9a276);
  caja(7.6, 7.8, 4.3, 4.55, R - 0.2, R, 'concreto', PIEDRA);
  // Saint on its bracket and shallow niche
  pano('frente', 7.4, 8.0, 5.1, 5.9, R - 0.02, 'liso', 0xd5d2ca);
  medioPunto('frente', XC, 0.3, 5.9, R - 0.02, 'liso', 0xd5d2ca);
  caja(7.45, 7.95, 4.98, 5.1, R - 0.35, R, 'concreto', PIEDRA);
  caja(7.56, 7.84, 4.82, 4.98, R - 0.22, R, 'concreto', PIEDRA);
  caja(7.56, 7.84, 5.1, 5.72, R - 0.26, R, 'concreto', 0xb8a482);
  caja(7.62, 7.78, 5.72, 5.94, R - 0.22, R, 'concreto', 0xb8a482);
  // Plaques
  caja(10.45, 10.75, 2.05, 2.35, W - 0.04, W + 0.02, 'liso', 0x8c7a55);
  caja(11.15, 11.45, 2.05, 2.35, W - 0.04, W + 0.02, 'liso', 0x8c7a55);
  caja(4.3, 4.75, 2.0, 2.35, W - 0.03, W + 0.02, 'liso', 0xdcd3bd);
  // Clerestory of arched windows on the garden side
  for (let i = 0; i < 6; i++) ventArco('der', 8.6 + i * 2.45, 0.85, 4.2, 5.4, X1);

  // ================= BELL TOWER =================
  const T0 = 0.5, T1 = 3.6, F = 3.6, B = 6.2, TC = 2.05;
  caja(T0, T1, 0, 10.15, F, B, 'liso', BLANCO);
  const cornisa = (y, h, d) => {
    caja(T0 - d, T1 + d, y + h * 0.5, y + h, F - d, B + d, 'liso', CORN);
    caja(T0 - d * 0.5, T1 + d * 0.5, y, y + h * 0.5, F - d * 0.5, B + d * 0.5, 'liso', BLANCO);
  };
  cornisa(6.85, 0.3, 0.16);
  cornisa(7.8, 0.3, 0.18);
  cornisa(9.15, 0.3, 0.2);
  cornisa(9.95, 0.22, 0.14);
  for (const x of [1.3, 2.8]) {
    hueco('frente', x, 0.58, 8.1, 8.95, F);
    hueco('fondo', x, 0.58, 8.1, 8.95, B);
  }
  hueco('izq', 4.9, 0.58, 8.1, 8.95, T0);
  hueco('der', 4.9, 0.58, 8.1, 8.95, T1);
  // Curved belfry gable
  const perf = [[-1.55, 0.35], [-1.25, 0.6], [-1.0, 0.72], [-0.78, 1.2], [-0.55, 1.68], [-0.28, 1.88], [0, 1.95],
    [0.28, 1.88], [0.55, 1.68], [0.78, 1.2], [1.0, 0.72], [1.25, 0.6], [1.55, 0.35]];
  for (let i = 0; i < perf.length - 1; i++) {
    const p = perf[i], q = perf[i + 1], b = 10.1;
    const xa = TC + p[0], xb = TC + q[0], ya = b + p[1], yb = b + q[1];
    cuad([xa, b, F], [xb, b, F], [xb, yb, F], [xa, ya, F], 'liso', BLANCO);
    cuad([xa, b, F + 0.35], [xb, b, F + 0.35], [xb, yb, F + 0.35], [xa, ya, F + 0.35], 'liso', BLANCO);
    cuad([xa, ya, F - 0.06], [xb, yb, F - 0.06], [xb, yb, F + 0.35], [xa, ya, F + 0.35], 'liso', CORN);
    cuad([xa, ya, F - 0.06], [xb, yb, F - 0.06], [xb, yb - 0.1, F - 0.06], [xa, ya - 0.1, F - 0.06], 'liso', CORN);
  }
  hueco('frente', TC, 0.7, 10.25, 11.25, F);
  dosAguasZ(T0, T1, F + 0.3, B + 0.1, 10.15, 11.7, 0.08);
  hastial('fondo', T0, T1, 10.15, 11.7, B, BLANCO);
  caja(TC - 0.03, TC + 0.03, 12.0, 12.9, F + 0.1, F + 0.16, 'metal', 0x2c2c2c);
  caja(TC - 0.22, TC + 0.22, 12.55, 12.61, F + 0.1, F + 0.16, 'metal', 0x2c2c2c);

  // ================= LEFT LEAN-TO =================
  caja(1.55, X0, 0, 4.6, B, 23.0, 'liso', BLANCO);
  faldon([1.38, 4.6, B], [1.38, 4.6, 23.0], [X0, 5.5, B], [X0, 5.5, 23.0]);
  cuad([1.55, 4.6, 23], [X0, 4.6, 23], [X0, 5.5, 23], [1.55, 4.65, 23], 'liso', BLANCO);
  for (let i = 0; i < 4; i++) ventana('izq', 8.2 + i * 3.8, 9.1 + i * 3.8, 2.3, 3.5, 1.55, vMad(2, 2));

  // ================= RIGHT ANNEX =================
  const AX = 15.0, AF = 1.95, AB = 6.4;
  caja(X1, AX, 0, 5.3, AF, AB, 'liso', BLANCO);
  hastial('der', AF, AB, 5.3, 6.6, AX, BLANCO);
  const am = (AF + AB) / 2;
  faldon([X1, 5.05, 1.5], [15.25, 5.05, 1.5], [11.1, 6.6, am], [15.25, 6.6, am]);
  faldon([X1, 5.05, 6.85], [15.2, 5.05, 6.85], [11.1, 6.6, am], [15.2, 6.6, am]);
  caja(11.1, 15.2, 6.6, 6.84, am - 0.14, am + 0.14, 'liso', 0x9c5b42);
  for (let i = 0; i < 7; i++) caja(11.95 + i * 0.48, 12.09 + i * 0.48, 4.98, 5.16, 1.55, AF + 0.05, 'liso', OSC);
  caja(12.25, 13.95, 0, 2.95, AF - 0.06, AF + 0.02, 'liso', PUERTA);
  caja(13.08, 13.12, 0, 2.95, AF - 0.09, AF, 'liso', OSC);
  for (let j = 1; j < 5; j++) caja(12.3, 13.9, j * 0.59, j * 0.59 + 0.035, AF - 0.085, AF, 'liso', 0x56291f);
  ventana('frente', 12.45, 13.75, 3.45, 4.95, AF, { vidrio: VID, marco: MADERA, grosor: 0.12, saliente: 0.12, nx: 4, ny: 2 });
  caja(12.35, 13.85, 3.33, 3.45, AF - 0.16, AF, 'liso', MADERA);
  caja(X1, 12.25, 0, 0.65, AF - 0.05, AF + 0.05, 'concreto', ZOCALO);
  caja(13.95, AX + 0.04, 0, 0.65, AF - 0.05, AF + 0.05, 'concreto', ZOCALO);
  caja(AX - 0.05, AX + 0.05, 0, 0.65, AF, AB, 'concreto', ZOCALO);
  ventana('der', 3.5, 4.7, 3.5, 4.8, AX, vMad(3, 2));

  // ================= GARDEN GALLERIES =================
  const yg = x => 3.9 - (x - X1) * 0.17;
  caja(X1, 15.05, 0, 0.15, AB, 13.4, 'concreto', 0x9a7a66);
  caja(X1, 20.4, 0, 0.15, 13.4, 22.3, 'concreto', 0x9a7a66);
  faldon([15.18, yg(15.18), AB], [15.18, yg(15.18), 13.4], [X1, 3.9, AB], [X1, 3.9, 13.4]);
  faldon([20.6, yg(20.6), 13.4], [20.6, yg(20.6), 22.4], [X1, 3.9, 13.4], [X1, 3.9, 22.4]);
  for (let i = 0; i < 4; i++) {
    const z = 6.7 + i * 2.1;
    caja(14.8, 14.98, 0.15, yg(14.9), z, z + 0.18, 'liso', MADERA);
  }
  caja(14.8, 14.98, yg(15) - 0.22, yg(15) + 0.01, AB, 13.4, 'liso', MADERA);
  for (let i = 0; i < 5; i++) {
    const z = 13.55 + i * 2.1;
    caja(20.1, 20.3, 0.15, yg(20.2), z, z + 0.2, 'liso', MADERA);
    caja(20.02, 20.38, 0.15, 0.55, z - 0.08, z + 0.28, 'concreto', ZOCALO);
  }
  caja(20.1, 20.3, yg(20.3) - 0.22, yg(20.3), 13.5, 22.3, 'liso', MADERA);
  for (const x of [15.0, 17.6]) caja(x, x + 0.18, 0.15, yg(x + 0.18), 13.55, 13.73, 'liso', MADERA);
  // Glazed timber screen closing the street end of the wide gallery
  caja(15.18, 17.6, 0.15, 2.75, 13.64, 13.7, 'vidrio', VID);
  caja(17.78, 20.1, 0.15, 2.35, 13.64, 13.7, 'vidrio', VID);
  ventana('frente', 15.18, 17.6, 0.15, 2.75, 13.64, vMad(4, 3));
  ventana('frente', 17.78, 20.1, 0.15, 2.35, 13.64, vMad(4, 3));
  cuad([X1, 0, 22.3], [20.3, 0, 22.3], [20.3, yg(20.3), 22.3], [X1, 3.9, 22.3], 'liso', BLANCO);
  for (const z of [8.2, 11.2, 15.2, 18.2, 21]) {
    caja(X1, X1 + 0.06, 0.15, 2.5, z - 0.55, z + 0.55, 'liso', PUERTA);
  }
  for (const z of [9.7, 16.7, 19.6]) ventana('der', z - 0.45, z + 0.45, 1.1, 2.4, X1, vMad(2, 2));

  // ================= TALL HOUSE BEHIND THE CHAPEL =================
  const H0 = 2.7, H1 = 10.85, HF = 23.2, HB = 40.6;
  caja(H0, H1, 0, 8.6, HF, HB, 'liso', BLANCO);
  hastial('frente', H0, H1, 8.6, 10.9, HF, BLANCO);
  hastial('fondo', H0, H1, 8.6, 10.9, HB, BLANCO);
  dosAguasZ(H0, H1, 22.8, 40.85, 8.6, 10.9, 0.25);
  ventana('frente', 5.8, 7.8, 9.2, 10.0, HF, { vidrio: VID, marco: MADERA, grosor: 0.1, nx: 3 });
  for (let i = 0; i < 5; i++) {
    const z = 24.4 + i * 3.2;
    ventana('der', z, z + 1.0, 6.6, 7.8, H1, vMad(2, 2));
    ventana('izq', z, z + 1.0, 6.2, 7.5, H0, vMad(2, 2));
    ventana('izq', z, z + 1.0, 1.5, 2.8, H0, vMad(2, 2));
  }
  ventana('der', 24.4, 25.5, 3.6, 4.8, H1, vMad(2, 2));
  caja(H1, H1 + 0.06, 0, 2.4, 26.8, 27.9, 'liso', PUERTA);
  for (let i = 0; i < 3; i++) {
    ventana('fondo', 3.7 + i * 2.5, 4.8 + i * 2.5, 6.2, 7.5, HB, vMad(2, 2));
    ventana('fondo', 3.7 + i * 2.5, 4.8 + i * 2.5, 1.5, 2.8, HB, vMad(2, 2));
  }

  // ================= LINKING PAVILION =================
  caja(H1, 22.3, 0, 3.5, 30.4, HB, 'liso', BLANCO);
  hastial('der', 30.4, HB, 3.5, 6.1, 22.3, BLANCO);
  dosAguasX(H1, 22.55, 30.4, HB, 3.5, 6.1, 0.5);
  caja(H1, 22.3, 0, 0.5, 30.34, 30.5, 'concreto', ZOCALO);
  for (let i = 0; i < 4; i++) {
    const x = 12.6 + i * 2.6;
    if (i === 1) caja(x - 0.6, x + 0.6, 0, 2.5, 30.33, 30.42, 'liso', PUERTA);
    else ventana('frente', x - 1.0, x + 1.0, 0.6, 2.9, 30.4, vMad(4, 3));
    ventana('fondo', x - 0.5, x + 0.5, 1.2, 2.5, HB, vMad(2, 2));
  }

  // ================= LONG REAR GALLERY =================
  const G0 = 22.3, G1 = 40;
  caja(G0, G1, 0, 2.95, 35.9, HB, 'liso', BLANCO);
  caja(G0, G1, 0, 0.15, 34.1, 35.9, 'concreto', 0x9a7a66);
  dosAguasX(G0, G1, 34.15, HB, 2.95, 5.0, 0.4);
  cuad([G0 + 0.02, 2.9, 34.15], [G0 + 0.02, 2.9, 35.9], [G0 + 0.02, 4.05, 35.9], [G0 + 0.02, 2.97, 34.15], 'liso', BLANCO);
  caja(G0, G1, 2.72, 2.95, 34.15, 34.35, 'liso', MADERA);
  for (let i = 0; i < 8; i++) {
    const x = 22.75 + i * 2.38;
    caja(x, x + 0.18, 0.15, 2.75, 34.16, 34.34, 'liso', MADERA);
    caja(x - 0.08, x + 0.26, 0.15, 0.45, 34.11, 34.42, 'concreto', ZOCALO);
  }
  // Glazed timber doors, one set per bay of the gallery
  for (let i = 0; i < 7; i++) {
    const x = 24.1 + i * 2.38;
    ventana('frente', x - 1.05, x + 1.05, 0.25, 2.5, 35.9, vMad(4, 3));
    ventana('fondo', x - 0.5, x + 0.5, 1.2, 2.4, HB, vMad(2, 2));
  }

  // ================= TWO-STOREY HOUSE WITH WOODEN BALCONY =================
  const C0 = 40, C1 = 49.3, CF = 34.85, CR = 36.0;
  caja(C0, C1, 0, 5.7, CR, HB, 'liso', BLANCO);
  caja(C0, 42.3, 0, 5.7, CF, CR, 'liso', BLANCO);
  caja(47.0, C1, 0, 5.7, CF, CR, 'liso', BLANCO);
  // slightly battered pier feet
  caja(C0, 42.4, 0, 0.6, CF - 0.1, CF + 0.1, 'concreto', ZOCALO);
  caja(46.9, C1, 0, 0.6, CF - 0.1, CF + 0.1, 'concreto', ZOCALO);
  caja(42.3, 47.0, 2.65, 2.9, CF, CR, 'liso', MADERA);
  caja(42.3, 47.0, 5.35, 5.7, CF, CF + 0.25, 'liso', MADERA);
  baranda('frente', 42.3, 47.0, 2.9, CF + 0.08, { alto: 0.95, color: MADERA, cada: 0.2 });
  for (const x of [43.85, 45.35]) caja(x - 0.08, x + 0.08, 2.9, 5.4, CF + 0.04, CF + 0.2, 'liso', MADERA);
  for (let i = 0; i < 3; i++) {
    const x = 42.5 + i * 1.52;
    ventana('frente', x, x + 1.3, 3.0, 5.2, CR, vMad(2, 3));
    ventana('frente', x, x + 1.3, i === 1 ? 0.05 : 0.3, 2.5, CR, vMad(2, 3));
  }
  hastial('izq', CF, HB, 5.7, 7.8, C0, BLANCO);
  hastial('der', CF, HB, 5.7, 7.8, C1, BLANCO);
  dosAguasX(C0 - 0.35, C1 + 0.35, CF, HB, 5.7, 7.8, 0.5);
  for (let i = 0; i < 16; i++) caja(C0 + 0.1 + i * 0.6, C0 + 0.24 + i * 0.6, 5.42, 5.6, CF - 0.4, CF + 0.02, 'liso', OSC);
  ventana('der', 37.2, 38.4, 4.95, 5.6, C1, vMad(2, 1));
  ventana('izq', 37.2, 38.4, 5.05, 5.65, C0, vMad(2, 1));
  for (let i = 0; i < 3; i++) {
    ventana('fondo', 41.2 + i * 2.9, 42.4 + i * 2.9, 3.8, 5.0, HB, vMad(2, 2));
    ventana('fondo', 41.2 + i * 2.9, 42.4 + i * 2.9, 1.1, 2.3, HB, vMad(2, 2));
  }

  // ================= RIGHT REAR WING =================
  const D0 = C1, D1 = 71.6, DF = 36.9;
  caja(D0, D1, 0, 3.1, DF, HB, 'liso', BLANCO);
  hastial('der', DF, HB, 3.1, 4.6, D1, BLANCO);
  dosAguasX(D0, 71.9, DF, HB, 3.1, 4.6, 0.45);
  caja(D0, D1 + 0.04, 0, 0.5, DF - 0.05, DF + 0.1, 'concreto', ZOCALO);
  for (let i = 0; i < 8; i++) {
    const x = 50.9 + i * 2.72;
    if (i === 2 || i === 5) {
      // glazed double doors in a timber surround
      caja(x - 0.8, x + 0.8, 0, 2.6, DF - 0.09, DF + 0.02, 'liso', PUERTA);
      ventana('frente', x - 0.7, x + 0.7, 0.15, 2.5, DF - 0.09, vMad(2, 3));
    } else ventArco('frente', x, 1.9, 0.5, 2.65, DF);
    ventana('fondo', x - 0.5, x + 0.5, 1.2, 2.4, HB, vMad(2, 2));
  }
  for (let i = 0; i < 36; i++) caja(D0 + 0.3 + i * 0.61, D0 + 0.42 + i * 0.61, 2.72, 2.9, DF - 0.38, DF + 0.02, 'liso', OSC);
  ventana('der', 38.2, 39.3, 1.1, 2.4, D1, vMad(2, 2));
}
