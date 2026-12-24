export const medidas = { ancho: 12.0, fondo: 83.2, alto: 6.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a5f48, BRICK2 = 0x87503c, CONC = 0x9d978b, WHITE = 0xdcdad2;
  const DARK = 0x211c19, WOOD = 0x33261f, GLASS = 0x39444a, GREY = 0x8b887f, GREY2 = 0x77746c;
  const TILE = 0xa9654c, TILE2 = 0x8f523e, SLATE = 0x4b525a;

  // ---------- oblique street front: s along the wall, o = inset from lot line ----------
  const dx = 0.673, dz = 0.740;
  const P = (s, o, y) => [dx * s - dz * o, y, dz * s + dx * o];
  const roofY = (x) => 3.9 - 0.1 * x;
  const obq = (s0, s1, y0, y1, o, m, c) =>
    cuad(P(s0, o, y0), P(s1, o, y0), P(s1, o, y1), P(s0, o, y1), m, c);
  const ob = (s0, s1, y0, y1, o0, o1, m, c) => {
    obq(s0, s1, y0, y1, o0, m, c);
    cuad(P(s0, o0, y1), P(s1, o0, y1), P(s1, o1, y1), P(s0, o1, y1), m, c);
    cuad(P(s0, o0, y0), P(s1, o0, y0), P(s1, o1, y0), P(s0, o1, y0), m, c);
    cuad(P(s0, o0, y0), P(s0, o1, y0), P(s0, o1, y1), P(s0, o0, y1), m, c);
    cuad(P(s1, o0, y0), P(s1, o1, y0), P(s1, o1, y1), P(s1, o0, y1), m, c);
  };
  const obWin = (s0, s1, y0, y1, n) => {
    obq(s0, s1, y0, y1, 0.42, 'vidrio', GLASS);
    ob(s0, s1, y0 - 0.07, y0, 0.36, 0.45, 'concreto', CONC);
    ob(s0, s1, y1 - 0.05, y1, 0.38, 0.45, 'metal', 0x4a3c34);
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0 - 0.05) * i / n;
      ob(s, s + 0.05, y0, y1, 0.38, 0.45, 'metal', 0x4a3c34);
    }
  };

  // main brick wall, top following the slope of the roof
  const W = 0.45, sA = 0.5, sB = 11.94;
  const xA = P(sA, W, 0)[0], xB = P(sB, W, 0)[0];
  cuad(P(sA, W, 0), P(sB, W, 0), P(sB, W, roofY(xB)), P(sA, W, roofY(xA)), 'ladrillo', BRICK);

  // left bays: windows under a concrete beam
  ob(0.55, 5.8, 1.98, 2.18, 0.38, W, 'concreto', CONC);
  obWin(0.75, 1.65, 0.72, 1.98, 2);
  obWin(1.9, 3.05, 0.72, 1.98, 3);
  ob(1.68, 1.87, 0, 1.98, 0.37, W, 'ladrillo', BRICK2);
  // gated bay with dry creepers
  obq(3.35, 4.7, 0.05, 2.75, 0.43, 'liso', DARK);
  ob(3.25, 4.8, 2.75, 2.97, 0.36, W, 'concreto', CONC);
  for (let i = 0; i < 9; i++) {
    const s = 3.38 + i * 0.155;
    ob(s, s + 0.05, 0, 2.75, 0.38, W, 'liso', i % 2 ? 0x55443a : 0x3e322b);
  }
  ob(3.15, 3.35, 0, 2.97, 0.35, W, 'ladrillo', BRICK2);
  ob(4.7, 4.9, 0, 2.97, 0.35, W, 'ladrillo', BRICK2);
  obWin(4.95, 5.75, 0.8, 1.98, 2);

  // ivy covering the centre
  ob(5.85, 9.7, 0, 3.0, 0.3, W, 'liso', 0x2f4526);
  const greens = [0x3b5a2d, 0x2c4423, 0x486a35, 0x34502a, 0x54743d];
  for (let i = 0; i < 17; i++) {
    for (let j = 0; j < 12; j++) {
      const k = (i * 7 + j * 11 + i * j * 3) % 5;
      const s = 5.65 + i * 0.245 + (j % 2) * 0.08;
      const y = 0.02 + j * 0.265;
      const a = 0.14 + ((i * 5 + j * 3) % 4) * 0.03;
      cuad(P(s, 0.31, y), P(s + 0.29, a + 0.05, y + 0.03),
        P(s + 0.25, 0.31, y + 0.32), P(s - 0.03, a, y + 0.27), 'liso', greens[k]);
    }
  }

  // right end: dark open bay behind a low brick / white pebbled wall
  obq(9.7, 11.85, 1.6, 2.6, 0.43, 'liso', DARK);
  ob(9.7, 11.92, 2.6, 2.85, 0.34, W, 'concreto', 0xb3ada0);
  ob(9.7, 11.15, 0, 1.75, 0.22, W, 'ladrillo', BRICK2);
  ob(11.15, 11.92, 0, 1.85, 0.18, W, 'concreto', WHITE);
  ob(10.75, 11.15, 0, 0.85, 0.18, 0.3, 'concreto', WHITE);
  ob(10.2, 10.75, 0, 0.45, 0.18, 0.3, 'concreto', WHITE);
  for (let i = 0; i < 9; i++) {
    const s = 9.65 + i * 0.24, h = 0.16 + ((i * 3) % 4) * 0.07;
    ob(s, s + 0.25, 1.75 - h, 1.95 + (i % 3) * 0.04, 0.15, 0.4, 'liso', greens[i % 5]);
  }

  // ---------- front volume ----------
  caja(0.05, 7.7, 0, 3.08, 9.14, 19.9, 'ladrillo', BRICK);
  pano('izq', 0.69, 19.9, 0, 3.88, 0.03, 'ladrillo', BRICK2);
  cuad([0.03, 3, 19.42], [7.95, 3, 19.42], [7.95, 3.1, 19.42], [0.03, 3.9, 19.42], 'ladrillo', BRICK2);

  // undulating fibre-cement roof, cut along the oblique front
  const zi = 0.15, zf = 19.4, N = 60;
  const xf = (z) => Math.min(7.95, 0.91 * (z - zi));
  for (let i = 0; i < N; i++) {
    const za = zi + (zf - zi) * i / N, zb = zi + (zf - zi) * (i + 1) / N;
    const wa = i % 2 ? 0.07 : -0.05, wb = i % 2 ? -0.05 : 0.07;
    const a = xf(za), b = xf(zb);
    cuad([0, roofY(0) + wa, za], [a, roofY(a) + wa, za],
      [b, roofY(b) + wb, zb], [0, roofY(0) + wb, zb], 'concreto', i % 2 ? GREY : GREY2);
  }

  // long right side: dark porch bay, window, big white door, window
  pano('der', 9.4, 12.1, 0.9, 2.55, 7.72, 'liso', DARK);
  caja(7.68, 7.82, 2.6, 2.85, 9.2, 19.4, 'concreto', 0xb3ada0);
  caja(7.68, 7.86, 0, 2.6, 12.1, 12.4, 'ladrillo', BRICK2);
  ventana('der', 12.6, 14.1, 0.95, 2.4, 7.7, {vidrio: GLASS, marco: 0x6a5a4e, nx: 3});
  caja(7.68, 7.86, 0, 2.6, 14.25, 14.5, 'ladrillo', BRICK2);
  caja(7.68, 7.78, 0, 2.5, 14.55, 16.3, 'liso', 0xe2e0da);
  caja(7.77, 7.8, 0.05, 2.45, 15.41, 15.44, 'liso', 0x9b9992);
  caja(7.68, 7.86, 0, 2.6, 16.35, 16.6, 'ladrillo', BRICK2);
  ventana('der', 17.0, 18.8, 0.95, 2.4, 7.7, {vidrio: GLASS, marco: 0x6a5a4e, nx: 3});

  // ---------- gabled roof helper (ridge along x) ----------
  const gable = (x0, x1, z0, z1, ye, yr, n, amp, mat, c1, c2) => {
    const zm = (z0 + z1) / 2;
    for (let i = 0; i < n; i++) {
      const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n;
      const wa = i % 2 ? amp : 0, wb = i % 2 ? 0 : amp;
      const c = i % 2 ? c1 : c2;
      cuad([a, ye + wa, z0], [b, ye + wb, z0], [b, yr + wb, zm], [a, yr + wa, zm], mat, c);
      cuad([a, ye + wa, z1], [b, ye + wb, z1], [b, yr + wb, zm], [a, yr + wa, zm], mat, c);
    }
    caja(x0, x1, yr - 0.08, yr + amp + 0.05, zm - 0.12, zm + 0.12, mat, c1);
  };
  const gableWall = (x, z0, z1, yb, ye, yr, mat, c) => {
    const zm = (z0 + z1) / 2;
    cuad([x, yb, zm], [x, yr, zm], [x, ye, z0], [x, yb, z0], mat, c);
    cuad([x, yb, zm], [x, yr, zm], [x, ye, z1], [x, yb, z1], mat, c);
  };
  const barge = (x, z0, z1, ye, yr, h, c) => {
    const zm = (z0 + z1) / 2;
    cuad([x, ye - h, z0], [x, ye, z0], [x, yr, zm], [x, yr - h, zm], 'liso', c);
    cuad([x, ye - h, z1], [x, ye, z1], [x, yr, zm], [x, yr - h, zm], 'liso', c);
  };

  // ---------- Brangus gabled volume, clay tiles ----------
  caja(0.05, 10.7, 0, 3.1, 19.88, 29.3, 'ladrillo', BRICK);
  gable(0.03, 11.6, 19.52, 29.62, 3.15, 5.2, 54, 0.07, 'liso', TILE, TILE2);
  gableWall(10.72, 19.88, 29.3, 2.7, 3.25, 5.12, 'liso', WOOD);
  gableWall(0.05, 19.88, 29.3, 3.0, 3.25, 5.12, 'ladrillo', BRICK2);
  barge(11.58, 19.52, 29.62, 3.15, 5.2, 0.24, WOOD);
  caja(10.68, 11.5, 2.72, 2.92, 19.95, 29.2, 'liso', WOOD);
  for (let i = 0; i < 5; i++) {
    const z = 19.95 + i * 2.27;
    caja(11.3, 11.48, 0, 2.75, z, z + 0.18, 'liso', WOOD);
  }
  for (let i = 1; i < 6; i++) {
    const z = 19.88 + i * 1.57, h = 5.1 - Math.abs(z - 24.59) * 0.4;
    caja(10.7, 10.78, 2.9, h, z - 0.05, z + 0.05, 'liso', 0x46352b);
  }
  caja(10.7, 10.9, 3.0, 4.45, 23.75, 25.45, 'liso', 0x1c1a1a);
  aviso('der', 23.95, 25.25, 4.05, 4.38, 10.92, 'TIERRA', {fondo: 0x1c1a1a, tinta: 0xe8e2d6});
  aviso('der', 23.8, 25.4, 3.15, 3.98, 10.92, 'BRANGUS', {fondo: 0x2a1a16, tinta: 0xe9b08c});
  ventana('der', 20.4, 22.9, 0.9, 2.5, 10.7, {vidrio: GLASS, marco: WOOD, nx: 3});
  caja(10.68, 10.77, 0, 2.5, 23.6, 25.5, 'liso', 0x4a3225);
  ventana('der', 26.1, 28.8, 0.9, 2.5, 10.7, {vidrio: GLASS, marco: WOOD, nx: 3});
  ventana('frente', 8.4, 10.3, 0.95, 2.4, 19.88, {vidrio: GLASS, marco: WOOD, nx: 3});

  // ---------- low flat-roofed gallery with slate fascia ----------
  const ex = (z) => 8.42 + 0.0915 * (z - 29.7);
  const g0 = 29.75, g1 = 48.45;
  caja(0.05, 7.0, 0, 3.2, 29.25, 48.45, 'ladrillo', BRICK);
  cuad([0.05, 3.32, g0], [ex(g0), 3.32, g0], [ex(g1), 3.32, g1], [0.05, 3.32, g1], 'metal', 0x6c7276);
  cuad([6.9, 2.7, g0], [ex(g0), 2.7, g0], [ex(g1), 2.7, g1], [6.9, 2.7, g1], 'liso', 0x3b3632);
  cuad([ex(g0), 2.7, g0], [ex(g1), 2.7, g1], [ex(g1), 3.32, g1], [ex(g0), 3.32, g0], 'metal', SLATE);
  pano('frente', 0.05, ex(g0), 2.7, 3.32, g0, 'metal', SLATE);
  pano('izq', g0, g1, 3.1, 3.32, 0.05, 'metal', SLATE);
  for (let i = 0; i < 7; i++) {
    const z = 30.1 + i * 2.95, x = ex(z) - 0.32;
    caja(x, x + 0.14, 0, 2.72, z, z + 0.14, 'liso', WOOD);
  }
  for (let i = 0; i < 6; i++) {
    const z = 30.3 + i * 3.0;
    if (i === 3) {
      ventana('der', z, z + 2.5, 0.05, 2.45, 7.0, {vidrio: 0x2b3338, marco: WOOD, nx: 2});
    } else {
      ventana('der', z, z + 2.5, 0.75, 2.45, 7.0, {vidrio: 0x2b3338, marco: WOOD, nx: 3});
    }
  }

  // ---------- two-level brick house with low gable ----------
  caja(0.05, 9.4, 0, 4.45, 48.4, 57.9, 'ladrillo', BRICK);
  gable(0.03, 10.05, 47.95, 58.2, 4.4, 5.95, 44, 0.06, 'concreto', 0xa39e92, 0x8d897f);
  gableWall(9.4, 48.4, 57.9, 4.3, 4.5, 5.88, 'ladrillo', BRICK);
  gableWall(0.05, 48.4, 57.9, 4.3, 4.5, 5.88, 'ladrillo', BRICK2);
  barge(10.04, 47.95, 58.2, 4.4, 5.95, 0.2, 0x4a3529);
  for (let i = 0; i < 4; i++) {
    const z = 49.25 + i * 2.2;
    ventana('der', z, z + 1.2, 3.35, 4.2, 9.4, {vidrio: GLASS, marco: 0x4a3529, nx: 2});
  }
  caja(9.38, 9.48, 2.75, 2.93, 48.4, 57.9, 'liso', 0x5a4032);
  ventana('der', 49.1, 50.9, 0.9, 2.3, 9.4, {vidrio: GLASS, marco: 0xe5e2da, nx: 2, grosor: 0.1});
  caja(9.38, 9.47, 0, 2.3, 52.0, 53.1, 'liso', 0x4a3225);
  ventana('der', 54.0, 57.0, 0.9, 2.4, 9.4, {vidrio: GLASS, marco: 0x4a3529, nx: 4, ny: 2});
  ventana('fondo', 5.0, 6.6, 1.0, 2.3, 57.9, {vidrio: GLASS, marco: 0x4a3529, nx: 2});

  // ---------- narrow rear outbuildings ----------
  const rear = (x1, z0, z1, h) => {
    caja(0.05, x1 - 0.15, 0, h, z0, z1, 'ladrillo', BRICK2);
    const yl = h + 0.08 * x1 + 0.03, yr = h + 0.03;
    const n = Math.round((z1 - z0) / 0.4);
    for (let i = 0; i < n; i++) {
      const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n;
      const wa = i % 2 ? 0.06 : 0, wb = i % 2 ? 0 : 0.06;
      cuad([0.03, yl + wa, a], [x1, yr + wa, a], [x1, yr + wb, b], [0.03, yl + wb, b],
        'concreto', i % 2 ? GREY : GREY2);
    }
    pano('izq', z0, z1, h - 0.1, yl, 0.05, 'ladrillo', BRICK2);
    for (const z of [z0, z1]) {
      cuad([0.05, h - 0.1, z], [x1 - 0.15, h - 0.1, z], [x1 - 0.15, yr, z], [0.05, yl, z], 'ladrillo', BRICK2);
    }
  };
  rear(3.1, 57.9, 68.6, 2.9);
  rear(4.5, 68.6, 78.65, 2.9);
  rear(7.05, 78.65, 83.05, 3.0);
  for (let i = 0; i < 3; i++) {
    ventana('der', 60.2 + i * 2.8, 61.6 + i * 2.8, 1.1, 2.2, 2.95, {vidrio: GLASS, marco: 0x5a4a40, nx: 2});
    ventana('der', 69.6 + i * 3.0, 71.1 + i * 3.0, 1.1, 2.2, 4.35, {vidrio: GLASS, marco: 0x5a4a40, nx: 2});
  }
  caja(6.88, 6.96, 0, 2.2, 80.2, 81.3, 'liso', 0x4a3225);
  ventana('fondo', 1.2, 2.6, 1.1, 2.2, 83.05, {vidrio: GLASS, marco: 0x5a4a40, nx: 2});
  ventana('fondo', 4.2, 5.6, 1.1, 2.2, 83.05, {vidrio: GLASS, marco: 0x5a4a40, nx: 2});
}
