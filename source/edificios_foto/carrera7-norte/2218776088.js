export const medidas = { ancho: 61.9, fondo: 42.9, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb5694a, LAD2 = 0x9c5a42, CREMA = 0xcfcabb, CREMA2 = 0xbdb8a9, TEJA = 0x7d4a38,
        GRIS = 0x8f8d86, VID = 0x4d5a60, MARCO = 0x4b4f50, METAL = 0xb4b8ba, LETRA = 0xf2f0e8;

  // Wall frame: t runs along the wall, o points outward
  const mk = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L;
    return { L, P: (t, y, o) => [ax + dx * t + dz * o, y, az + dz * t - dx * o] };
  };
  const obx = (W, t0, t1, y0, y1, o0, o1, m, c) => {
    const P = W.P;
    cuad(P(t0, y0, o1), P(t1, y0, o1), P(t1, y1, o1), P(t0, y1, o1), m, c);
    cuad(P(t1, y0, o0), P(t0, y0, o0), P(t0, y1, o0), P(t1, y1, o0), m, c);
    cuad(P(t0, y0, o0), P(t0, y0, o1), P(t0, y1, o1), P(t0, y1, o0), m, c);
    cuad(P(t1, y0, o1), P(t1, y0, o0), P(t1, y1, o0), P(t1, y1, o1), m, c);
    cuad(P(t0, y1, o1), P(t1, y1, o1), P(t1, y1, o0), P(t0, y1, o0), m, c);
    cuad(P(t0, y0, o0), P(t1, y0, o0), P(t1, y0, o1), P(t0, y0, o1), m, c);
  };
  const plano = (W, t0, t1, y0, y1, o, m, c) =>
    cuad(W.P(t0, y0, o), W.P(t1, y0, o), W.P(t1, y1, o), W.P(t0, y1, o), m, c);
  const win = (W, t0, t1, y0, y1, o, nx, ny) => {
    const P = W.P, f = o + 0.06, g = 0.06;
    plano(W, t0, t1, y0, y1, f, 'metal', MARCO);
    cuad(P(t0, y0, o), P(t0, y0, f), P(t0, y1, f), P(t0, y1, o), 'metal', MARCO);
    cuad(P(t1, y0, f), P(t1, y0, o), P(t1, y1, o), P(t1, y1, f), 'metal', MARCO);
    cuad(P(t0, y1, f), P(t1, y1, f), P(t1, y1, o), P(t0, y1, o), 'metal', MARCO);
    cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y0, f), P(t0, y0, f), 'metal', MARCO);
    plano(W, t0 + g, t1 - g, y0 + g, y1 - g, o + 0.085, 'vidrio', VID);
    for (let i = 1; i < nx; i++) {
      const t = t0 + (t1 - t0) * i / nx;
      plano(W, t - 0.025, t + 0.025, y0 + g, y1 - g, o + 0.11, 'metal', MARCO);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      plano(W, t0 + g, t1 - g, y - 0.02, y + 0.02, o + 0.11, 'metal', MARCO);
    }
  };
  const fila = (W, t0, t1, n, w, y0, y1, o, nx, ny) => {
    const s = (t1 - t0) / n;
    for (let i = 0; i < n; i++) {
      const c = t0 + s * (i + 0.5);
      win(W, c - w / 2, c + w / 2, y0, y1, o, nx, ny);
    }
  };
  const prisma = (q, y0, y1, m, c, ct) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    cuad(...q.map(p => [p[0], y1, p[1]]), 'concreto', ct);
  };
  const dosAguas = (q, y, h) => {
    const mid = (a, b, yy) => [(a[0] + b[0]) / 2, yy, (a[1] + b[1]) / 2];
    const v = p => [p[0], y, p[1]];
    const [a, b, c, d] = q, r1 = mid(a, d, y + h), r2 = mid(b, c, y + h);
    cuad(v(a), v(b), r2, r1, 'liso', TEJA);
    cuad(v(c), v(d), r1, r2, 'liso', TEJA);
    cuad(v(a), r1, v(d), mid(a, d, y), 'liso', CREMA2);
    cuad(v(b), r2, v(c), mid(b, c, y), 'liso', CREMA2);
  };

  // ---------- FRONT WING (oblique, follows the lot line) ----------
  const F = mk(1.3, 0, 44.0, 4.7);
  const T1 = 14, T2 = 25.5, T3 = 42.8, DB = -10.8;

  // Left cream section
  obx(F, 0.1, T1, 0, 10.2, DB, -0.7, 'liso', CREMA);
  obx(F, 0.1, T1, 0, 3.4, -0.75, -0.6, 'ladrillo', LAD);
  obx(F, 0.1, T1, 10.2, 10.4, -1.0, -0.55, 'concreto', CREMA2);
  obx(F, 0.1, T1, 10.2, 10.4, DB, DB + 0.3, 'concreto', CREMA2);
  obx(F, 0.1, 0.4, 10.2, 10.4, DB, -0.7, 'concreto', CREMA2);
  obx(F, 0.1, T1, 5.9, 6.1, -0.75, -0.6, 'concreto', CREMA2);
  plano(F, 0.4, T1, 10.2, 10.21, -1.01, 'concreto', GRIS);
  fila(F, 0.4, 13.8, 4, 2.9, 3.5, 5.3, -0.7, 5, 4);
  fila(F, 0.4, 13.8, 4, 2.9, 7.4, 9.0, -0.7, 5, 3);
  for (let i = 1; i < 4; i++) {
    const c = 0.4 + 3.35 * i;
    obx(F, c - 0.18, c + 0.18, 3.4, 5.9, -0.75, -0.62, 'ladrillo', LAD);
  }

  // Central brick block, taller and projecting
  obx(F, T1, T2, 0, 11.4, DB, -0.2, 'ladrillo', LAD);
  obx(F, T1, T2, 11.4, 11.55, -0.5, -0.16, 'ladrillo', LAD2);
  obx(F, T1, T2, 11.4, 11.55, DB, DB + 0.3, 'ladrillo', LAD2);
  obx(F, T1, T1 + 0.3, 11.4, 11.55, DB + 0.3, -0.5, 'ladrillo', LAD2);
  obx(F, T2 - 0.3, T2, 11.4, 11.55, DB + 0.3, -0.5, 'ladrillo', LAD2);
  obx(F, T1, T2, 2.15, 2.35, -0.25, -0.12, 'concreto', CREMA2);
  fila(F, 14.3, 25.2, 6, 0.8, 4.4, 5.25, -0.2, 2, 1);
  fila(F, 14.3, 25.2, 6, 0.8, 8.4, 9.3, -0.2, 2, 1);

  // Right cream section with the school name and tiled roof
  obx(F, T2, T3, 0, 9.2, DB, -1.0, 'liso', CREMA);
  obx(F, T2, T3, 0, 3.3, -1.05, -0.9, 'ladrillo', LAD);
  obx(F, T2, T3, 5.75, 5.95, -1.05, -0.88, 'concreto', CREMA2);
  fila(F, 25.8, 42.5, 5, 2.8, 3.4, 5.4, -1.0, 5, 4);
  fila(F, 25.8, 42.5, 5, 2.8, 6.5, 7.8, -1.0, 5, 2);
  {
    const P = F.P, e = -0.55, r = -5.9, yr = 10.7;
    cuad(P(T2, 9.25, e), P(T3, 9.25, e), P(T3, yr, r), P(T2, yr, r), 'liso', TEJA);
    cuad(P(T3, 9.2, DB), P(T2, 9.2, DB), P(T2, yr, r), P(T3, yr, r), 'liso', TEJA);
    cuad(P(T3, 9.2, -1), P(T3, yr, r), P(T3, 9.2, DB), P(T3, 9.2, r), 'liso', CREMA);
    obx(F, T2, T3, 9.1, 9.2, -1.05, e, 'concreto', CREMA2);
    for (let i = 0; i < 28; i++) {
      const t = T2 + 0.15 + i * 0.61;
      obx(F, t, t + 0.34, 9.2, 9.34, -0.9, -0.5, 'liso', 0x5e382c);
    }
    obx(F, T2, T3, yr - 0.08, yr + 0.08, r - 0.15, r + 0.15, 'liso', 0x5e382c);
  }

  // Raised lettering on the oblique wall
  const FONT = {
    A: [[0,0,.5,1],[.5,1,1,0],[.2,.4,.8,.4]],
    G: [[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.5],[1,.5,.5,.5]],
    U: [[0,1,0,0],[0,0,1,0],[1,0,1,1]],
    S: [[1,1,0,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]],
    T: [[0,1,1,1],[.5,1,.5,0]],
    I: [[.5,1,.5,0]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    F: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5]],
    E: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],
    R: [[0,0,0,1],[0,1,1,1],[1,1,1,.5],[1,.5,0,.5],[.4,.5,1,0]],
    D: [[0,0,0,1],[0,1,.7,1],[.7,1,1,.7],[1,.7,1,.3],[1,.3,.7,0],[.7,0,0,0]],
    Z: [[0,1,1,1],[1,1,0,0],[0,0,1,0]]
  };
  obx(F, 28.6, 40.0, 8.0, 8.95, -1.03, -0.96, 'liso', 0xa9a598);
  const texto = 'AGUSTIN FERNANDEZ';
  for (let k = 0; k < texto.length; k++) {
    const g = FONT[texto[k]];
    if (!g) continue;
    const t0 = 29.0 + k * 0.63, w = 0.4, h = 0.6, yb = 8.17, s = 0.05;
    for (const [a, b, c, d] of g) {
      const x0 = t0 + a * w, y0 = yb + b * h, x1 = t0 + c * w, y1 = yb + d * h;
      const l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l * s, ny = (x1 - x0) / l * s;
      cuad(F.P(x0 - nx, y0 - ny, -0.93), F.P(x1 - nx, y1 - ny, -0.93),
           F.P(x1 + nx, y1 + ny, -0.93), F.P(x0 + nx, y0 + ny, -0.93), 'liso', LETRA);
    }
  }

  // Remaining sides of the front wing
  const p = (t, o) => { const q = F.P(t, 0, o); return [q[0], q[2]]; };
  const FB = mk(...p(T3, DB), ...p(0.1, DB));
  fila(FB, 7.6, 17.0, 3, 2.4, 3.5, 5.3, 0, 4, 2);
  fila(FB, 7.6, 17.0, 3, 2.4, 6.6, 8.0, 0, 4, 1);
  fila(FB, 17.6, 28.5, 4, 1.6, 3.5, 5.3, 0, 3, 2);
  fila(FB, 17.6, 28.5, 4, 1.6, 7.4, 9.0, 0, 3, 1);
  fila(FB, 29.0, 42.4, 4, 2.4, 3.5, 5.3, 0, 4, 2);
  fila(FB, 29.0, 42.4, 4, 2.4, 7.4, 9.0, 0, 4, 1);
  const FL = mk(...p(0.1, DB), ...p(0.1, -0.7));
  fila(FL, 1, 9.1, 2, 1.4, 7.4, 9.0, 0, 3, 1);
  const FR = mk(...p(T3, -1.0), ...p(T3, DB));
  win(FR, 1.2, 4.2, 6.5, 7.8, 0, 4, 1);

  // ---------- RIGHT ARM (brick tower beside the entrance) ----------
  prisma([[50.9, 1.4], [56.7, 0.9], [57.97, 11.5], [51.9, 11.5]], 0, 10.5, 'ladrillo', 0xa87358, GRIS);
  const A = mk(50.9, 1.4, 56.7, 0.9);
  obx(A, 0, A.L, 10.4, 10.65, -0.3, 0.06, 'concreto', CREMA2);
  obx(A, 0, A.L, 5.8, 6.0, -0.1, 0.06, 'concreto', CREMA2);
  win(A, 1.2, 4.6, 7.2, 8.6, 0, 5, 2);
  win(A, 1.2, 4.6, 3.4, 5.2, 0, 5, 3);
  // Floodlight on the roof
  caja(51.45, 51.52, 10.5, 11.4, 2.0, 2.07, 'metal', 0x3a3d40);
  caja(51.85, 51.92, 10.5, 11.4, 2.0, 2.07, 'metal', 0x3a3d40);
  caja(51.4, 51.97, 11.3, 11.9, 1.95, 2.15, 'metal', 0x3a3d40);

  // ---------- CONNECTING BLOCK AND REAR WING ----------
  prisma([[43.3, 11.5], [57.97, 11.5], [59.03, 20.4], [40.3, 20.4]], 0, 8.8, 'liso', CREMA, GRIS);
  prisma([[40.3, 20.4], [59.03, 20.4], [60.23, 30.4], [39.2, 30.4]], 0, 8.8, 'liso', CREMA, GRIS);
  const q1 = [[7.0, 29.0], [39.2, 30.4], [41, 40.44], [5.9, 36.6]];
  const q2 = [[39.2, 30.4], [60.23, 30.4], [61.7, 42.7], [41, 40.44]];
  prisma(q1, 0, 9.2, 'liso', CREMA, GRIS);
  prisma(q2, 0, 9.2, 'liso', CREMA, GRIS);
  dosAguas(q1, 9.2, 1.7);
  dosAguas(q2, 9.2, 1.7);

  const R = mk(56.7, 0.9, 61.7, 42.7);
  obx(R, 10.8, R.L - 0.1, 0, 3.0, -0.1, 0.05, 'ladrillo', LAD);
  fila(R, 1.0, 10.4, 2, 2.4, 7.2, 8.6, 0, 4, 1);
  fila(R, 11.2, 41.6, 8, 2.6, 3.4, 5.2, 0, 4, 2);
  fila(R, 11.2, 41.6, 8, 2.6, 6.5, 7.9, 0, 4, 1);
  const B = mk(61.7, 42.7, 5.9, 36.6);
  obx(B, 0.1, B.L - 0.1, 0, 3.0, -0.1, 0.05, 'ladrillo', LAD);
  fila(B, 0.6, B.L - 0.6, 12, 3.0, 3.4, 5.2, 0, 4, 2);
  fila(B, 0.6, B.L - 0.6, 12, 3.0, 6.5, 7.9, 0, 4, 1);
  const BL = mk(5.9, 36.6, 7.0, 29.0);
  win(BL, 2.4, 5.2, 6.5, 7.9, 0, 4, 1);
  const PN = mk(7.0, 29.0, 39.2, 30.4);
  fila(PN, 0.6, PN.L - 0.6, 8, 2.6, 3.4, 5.2, 0, 4, 2);
  fila(PN, 0.6, PN.L - 0.6, 8, 2.6, 6.5, 7.9, 0, 4, 1);
  const PO = mk(39.2, 30.4, 40.3, 20.4);
  fila(PO, 0.4, 9.6, 3, 2.2, 3.4, 5.2, 0, 3, 2);
  fila(PO, 0.4, 9.6, 3, 2.2, 6.5, 7.9, 0, 3, 1);

  // ---------- ENTRANCE: gate, stairs, booth, canopy ----------
  const ESC = 0x8a4a3c, N = 12, HP = 2.2;
  caja(44.1, 50.9, 0, 0.12, 1.3, 2.5, 'ladrillo', ESC);
  for (let i = 0; i < N; i++) {
    const z = 2.4 + i * 0.342;
    caja(44.1, 50.95, 0, HP * (i + 1) / N, z, i === N - 1 ? 6.6 : z + 0.36, 'ladrillo', i % 2 ? ESC : 0x7c4236);
  }
  caja(43.6, 51.5, 0, HP, 6.5, 11.5, 'concreto', 0x9a6a58);

  caja(44.1, 44.5, 0, 2.7, 1.3, 1.7, 'concreto', 0xa09d94);
  caja(50.4, 50.8, 0, 2.7, 1.3, 1.7, 'concreto', 0xa09d94);
  for (let i = 1; i < 40; i++) {
    const x = 44.5 + i * 0.1475, gr = i % 10 === 0 ? 0.045 : 0.018;
    caja(x - gr, x + gr, 0.1, 2.6, 1.5 - gr, 1.5 + gr, 'metal', METAL);
  }
  for (const y of [0.22, 1.3, 2.4]) caja(44.45, 50.45, y, y + 0.06, 1.47, 1.53, 'metal', METAL);
  pano('frente', 45.0, 46.1, 1.6, 2.3, 1.44, 'liso', 0xe6e8ea);

  // Rear wall of the entrance
  ventana('frente', 47.4, 50.4, HP, 4.2, 11.5, {vidrio: VID, marco: METAL, nx: 4, ny: 2});
  pano('frente', 46.8, 51.2, 4.3, 4.65, 11.46, 'liso', 0x2a7fc4);
  ventana('frente', 47.6, 50.2, 4.8, 5.35, 11.5, {vidrio: 0x5b6366, marco: 0x8a8d8c, nx: 2, ny: 4});
  rejilla(44.0, 51.4, 6.5, 7.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 11.5, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  }, {margenX: 0.2, margenY: 0});

  // Guard booth
  caja(44.0, 46.4, HP, 4.9, 7.0, 9.6, 'ladrillo', 0x8f5540);
  caja(43.85, 46.65, 4.9, 5.1, 6.8, 9.8, 'concreto', 0x8b8375);
  pano('frente', 44.15, 45.95, 2.4, 3.95, 6.97, 'liso', 0x25282a);
  aviso('frente', 44.3, 46.0, 4.05, 4.75, 6.95, 'C.E.D. AGUSTIN FERNANDEZ', {fondo: 0xc9c0a4, tinta: 0x2b2b28});
  ventana('der', 7.2, 9.4, 2.7, 4.7, 46.4, {vidrio: VID, marco: 0x33383a, nx: 3, ny: 2});

  // Canopy with translucent sheets
  caja(44.05, 44.25, 0, 5.5, 5.2, 5.4, 'metal', 0x9da19f);
  caja(50.95, 51.15, 0, 5.5, 5.2, 5.4, 'metal', 0x9da19f);
  caja(43.95, 51.25, 5.5, 5.75, 5.0, 5.2, 'metal', 0x8f9391);
  caja(43.95, 51.25, 5.45, 5.6, 8.2, 8.35, 'metal', 0x9da19f);
  for (let i = 0; i <= 7; i++) {
    const x = 44.0 + i * 1.02;
    caja(x, x + 0.08, 5.5, 5.64, 5.15, 11.5, 'metal', 0x9da19f);
  }
  caja(43.95, 51.25, 5.64, 5.7, 5.15, 11.5, 'liso', 0xc3ccd0);
}
