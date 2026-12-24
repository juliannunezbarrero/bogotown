export const medidas = { ancho: 46.6, fondo: 84.7, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0704f, RED = 0x9c3b30, REDJ = 0x6e2a24, ST = 0xd2c3a0, GR = 0x51473e,
        CREMA = 0xd9c69a, RUST = 0x5a3a2c, SLAT = 0x3d2925, DARK = 0x17120f,
        MARCO = 0x2b2826, GL = 0x5f7787, ROOF = 0x8b8780;
  const tonos = [0xdccfae, 0xc9b78f, 0xc49a5c, 0xe0d5ba, 0xcbbd9c, 0xb98f55, 0xd8c7a0];

  // ---------- Main body behind the front block ----------
  caja(0, 43, 0, 23.5, 12, 34, 'concreto', ST);
  caja(8.5, 34.5, 0, 23.5, 6.2, 12, 'concreto', ST);
  // roof and parapets of the upper tier
  techo(0.3, 42.7, 6.6, 33.7, 23.53, 'concreto', ROOF);
  caja(0, 43, 23.4, 24, 6.2, 6.6, 'concreto', ST);
  caja(0, 43, 23.4, 24, 33.6, 34, 'concreto', ST);
  caja(0, 0.4, 23.4, 24, 6.6, 33.6, 'concreto', ST);
  caja(42.6, 43, 23.4, 24, 6.6, 33.6, 'concreto', ST);
  caja(14, 22, 23.4, 25.6, 18, 25, 'concreto', 0xbfb294);
  caja(27, 32, 23.4, 25.2, 20, 26, 'liso', 0x9a968d);
  for (let i = 0; i < 4; i++) caja(5 + i * 2, 6.4 + i * 2, 23.4, 24.6, 26, 27.6, 'metal', 0x9da1a3);

  // ---------- Row of top windows ----------
  for (let i = 0; i < 20; i++) {
    const a = 0.35 + i * 2.14;
    ventana('frente', a, a + 1.6, 20.7, 23, 6.2, {vidrio: 0x64727b, marco: 0x4b4640, nx: 2});
  }

  // ---------- Stone wings with garage portals (right one and its mirror) ----------
  for (let s = 0; s < 2; s++) {
    const X = (a, b) => s === 0 ? [a, b] : [43 - b, 43 - a];
    const C = (a, b, y0, y1, z0, z1, m, c) => { const r = X(a, b); caja(r[0], r[1], y0, y1, z0, z1, m, c); };
    const P = (a, b, y0, y1, p, m, c) => { const r = X(a, b); pano('frente', r[0], r[1], y0, y1, p, m, c); };
    const px = x => s === 0 ? x : 43 - x;

    C(34.5, 43, 4.3, 23.5, 6.7, 12, 'concreto', ST);
    // jambs of the portal
    C(34.5, 35.5, 0, 4.3, 6.2, 12, 'concreto', ST);
    C(41.6, 43, 0, 4.3, 6.2, 12, 'concreto', ST);
    // stone skin around the two horizontal slots
    C(34.5, 43, 4.3, 7.6, 6.2, 6.7, 'concreto', ST);
    C(34.5, 43, 9, 10.3, 6.2, 6.7, 'concreto', ST);
    C(34.5, 43, 11.5, 23.5, 6.2, 6.7, 'concreto', ST);
    for (const y of [[7.6, 9], [10.3, 11.5]]) {
      C(34.5, 35.9, y[0], y[1], 6.2, 6.7, 'concreto', ST);
      C(41.7, 43, y[0], y[1], 6.2, 6.7, 'concreto', ST);
      P(35.9, 41.7, y[0], y[1], 6.66, 'vidrio', 0x231f1d);
      for (let k = 1; k < 4; k++) C(35.9 + k * 1.45 - 0.03, 35.9 + k * 1.45 + 0.03, y[0], y[1], 6.58, 6.7, 'metal', MARCO);
    }
    // portal: rusty lintel, dark interior
    C(35.5, 41.6, 3, 4.3, 6.3, 6.8, 'metal', 0x6f4d3a);
    P(35.5, 41.6, 0, 4.3, 11.95, 'liso', DARK);
    cuad([px(35.5), 4.28, 6.7], [px(41.6), 4.28, 6.7], [px(41.6), 4.28, 12], [px(35.5), 4.28, 12], 'liso', 0x241d19);
    cuad([px(35.5), 3.01, 6.3], [px(41.6), 3.01, 6.3], [px(41.6), 3.01, 6.8], [px(35.5), 3.01, 6.8], 'liso', 0x2c211b);
    for (const x of [35.52, 41.58]) cuad([px(x), 0, 6.8], [px(x), 0, 12], [px(x), 4.28, 12], [px(x), 4.28, 6.8], 'liso', 0x2a231f);
    // granite plinth
    C(34.5, 35.5, 0, 1.65, 6.12, 6.3, 'concreto', GR);
    C(41.6, 43, 0, 1.65, 6.12, 6.3, 'concreto', GR);

    // irregular sandstone tiles
    for (let j = 0; j < 26; j++) for (let i = 0; i < 8; i++) {
      const h = (i * 37 + j * 61 + i * j * 17 + s * 29) % 101;
      if (h > 48) continue;
      const a = 34.65 + i * 1.02 + (j % 2) * 0.2, y = 4.4 + j * 0.61;
      const b = Math.min(a + 1, 42.95), y1 = y + 0.58;
      if (b > 35.85 && a < 41.75 && ((y1 > 7.55 && y < 9.05) || (y1 > 10.25 && y < 11.55))) continue;
      P(a, b, y, y1, 6.18, 'concreto', tonos[h % 7]);
    }

    // slatted oblique gallery between the front block and the stone wall
    const ax = 34.5, az = 1.1, bx = 42.2, bz = 5, g0 = 17, g1 = 18.9;
    const Q = (t0, t1, y0, y1, o, m, c) => {
      const f = (t, y) => [px(ax + (bx - ax) * t + 0.45 * o), y, az + (bz - az) * t - 0.89 * o];
      cuad(f(t0, y0), f(t1, y0), f(t1, y1), f(t0, y1), m, c);
    };
    Q(0, 1, g0, g1, 0, 'metal', 0x4a2a22);
    for (let k = 0; k < 40; k++) Q(k / 40 + 0.004, k / 40 + 0.013, g0 + 0.3, g1 - 0.15, 0.025, 'metal', 0x2e1b17);
    Q(0, 1, g0, g0 + 0.28, 0.05, 'metal', 0xa67a55);
    Q(0, 1, g1 - 0.12, g1, 0.05, 'metal', 0xa67a55);
    for (let k = 0; k <= 5; k++) Q(k * 0.198, k * 0.198 + 0.01, g0, g1, 0.06, 'metal', 0xb07f4c);
    cuad([px(bx), g0, bz], [px(bx), g0, 6.2], [px(bx), g1, 6.2], [px(bx), g1, bz], 'metal', 0x4a2a22);
    for (const y of [g0, g1])
      cuad([px(ax), y, az], [px(bx), y, bz], [px(bx), y, 6.2], [px(ax), y, 6.2], 'metal', y === g0 ? 0x2b2220 : 0x6a5546);
  }

  // ---------- Front block (brick with red frame) ----------
  caja(8.5, 34.5, 5, 19.4, 0.8, 6.2, 'ladrillo', BR);
  techo(8.8, 34.2, 0.4, 6.2, 19.43, 'concreto', ROOF);
  // porch ceiling
  cuad([11.4, 4.98, 0], [31.6, 4.98, 0], [31.6, 4.98, 6.2], [11.4, 4.98, 6.2], 'liso', 0x4a3024);
  for (let i = 0; i < 9; i++) caja(12.6 + i * 2.2, 12.72 + i * 2.2, 4.85, 5, 0.8, 5.9, 'liso', 0x35211a);
  // solid ground-floor ends
  caja(8.5, 12.55, 0, 5, 0.8, 6.2, 'ladrillo', BR);
  caja(30.45, 34.5, 0, 5, 0.8, 6.2, 'ladrillo', BR);

  // corner frames
  for (const c of [[8.45, 11.4], [31.6, 34.55]]) {
    caja(c[0], c[1], 1.85, 19.1, -0.1, 1, 'liso', RED);
    for (let k = 0; k < 11; k++) {
      const y = 3.3 + k * 1.45;
      pano('frente', c[0], c[1], y, y + 0.04, -0.115, 'liso', REDJ);
      if (c[0] < 20) pano('izq', -0.1, 1, y, y + 0.04, 8.435, 'liso', REDJ);
      else pano('der', -0.1, 1, y, y + 0.04, 34.565, 'liso', REDJ);
    }
  }
  // side frames: rear strip, top band, plinth, side windows
  for (const c of [[8.42, 8.7], [34.3, 34.58]]) {
    caja(c[0], c[1], 1.85, 19.1, 5.3, 6.2, 'liso', RED);
    caja(c[0], c[1], 18, 19.1, 1, 5.3, 'liso', RED);
  }
  for (const c of [[8.36, 11.4], [31.6, 34.64]]) {
    caja(c[0], c[1], 0, 1.65, -0.16, 6.2, 'concreto', GR);
    caja(c[0], c[1], 1.65, 1.85, -0.16, 6.2, 'concreto', CREMA);
  }
  for (const y of [[13.2, 14.7], [15.2, 16.7]]) {
    ventana('der', 2.1, 4.3, y[0], y[1], 34.5, {vidrio: GL, marco: MARCO, nx: 2, grosor: 0.1});
    ventana('izq', 2.1, 4.3, y[0], y[1], 8.5, {vidrio: GL, marco: MARCO, nx: 2, grosor: 0.1});
  }
  caja(34.45, 34.56, 14.7, 15.2, 2.1, 4.3, 'metal', RUST);
  caja(8.44, 8.55, 14.7, 15.2, 2.1, 4.3, 'metal', RUST);

  // brick piers between the bays
  for (const x of [11.4, 17.75, 24.1, 30.45]) {
    caja(x, x + 1.15, 0, 18.1, 0, 0.8, 'ladrillo', BR);
    if (x > 12 && x < 30) caja(x, x + 1.15, 0, 5, 0.8, 2.6, 'ladrillo', BR);
    const zf = x > 12 && x < 30 ? 2.66 : 0.8;
    caja(x - 0.05, x + 1.2, 0, 1.65, -0.06, zf, 'concreto', GR);
    caja(x - 0.05, x + 1.2, 1.65, 1.85, -0.06, zf, 'concreto', CREMA);
  }
  // top red band and brick coping
  caja(11.4, 31.6, 18.1, 19.1, -0.1, 0.8, 'liso', RED);
  for (let k = 1; k < 13; k++) pano('frente', 11.4 + k * 1.55, 11.43 + k * 1.55, 18.1, 19.1, -0.115, 'liso', REDJ);
  caja(8.45, 34.55, 19.1, 19.8, -0.1, 0.3, 'ladrillo', 0xb87d5c);
  caja(8.45, 8.85, 19.1, 19.8, 0.3, 6.2, 'ladrillo', 0xb87d5c);
  caja(34.15, 34.55, 19.1, 19.8, 0.3, 6.2, 'ladrillo', 0xb87d5c);

  // wooden/metal lattice panel, recessed
  const celosia = (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.77, 'liso', DARK);
    caja(a0, a1, y0 + (y1 - y0) * 0.6, y1, 0.42, 0.8, 'metal', SLAT);
    caja(a0, a1, y0, y0 + 0.12, 0.42, 0.8, 'metal', SLAT);
    const n = 17, w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) caja(a0 + i * w, a0 + i * w + w * 0.62, y0, y1 - 0.02, 0.36, 0.8, 'metal', i % 2 ? SLAT : 0x46302a);
  };

  for (let b = 0; b < 3; b++) {
    const a0 = 12.55 + b * 6.35, a1 = a0 + 5.2;
    caja(a0, a1, 5, 6.5, 0, 0.8, 'ladrillo', BR);
    cuad([a0, 5, 0], [a1, 5, 0], [a1, 5, 0.8], [a0, 5, 0.8], 'liso', 0x4a3024);
    celosia(a0, a1, 6.5, 8.2);
    caja(a0, a1, 8.2, 8.7, 0.15, 0.8, 'metal', RUST);
    celosia(a0, a1, 8.7, 10.3);
    caja(a0, a1, 10.3, 13.2, 0, 0.8, 'ladrillo', BR);
    ventana('frente', a0, a1, 13.2, 14.7, 0.74, {vidrio: GL, marco: MARCO, nx: 3, grosor: 0.08});
    caja(a0, a1, 14.7, 15.2, 0.15, 0.8, 'metal', RUST);
    ventana('frente', a0, a1, 15.2, 16.75, 0.74, {vidrio: GL, marco: MARCO, nx: 3, ny: 2, grosor: 0.08});
    caja(a0, a1, 16.75, 16.95, 0.2, 0.8, 'metal', RUST);
    celosia(a0, a1, 16.95, 18.1);
  }
  // dark brick string courses
  for (const y of [11.05, 11.45]) caja(11.4, 31.6, y, y + 0.12, -0.05, 0.1, 'ladrillo', 0x4f3b35);

  // ---------- Ground floor: recessed porch ----------
  // side bays
  for (const a of [12.55, 25.25]) {
    caja(a, a + 5.2, 0, 5, 3.4, 6.2, 'liso', 0x2c221d);
    ventana('frente', a + 0.3, a + 4.9, 0.5, 4.2, 3.4, {vidrio: 0x2f3638, marco: MARCO, nx: 4, ny: 2});
  }
  // main entrance
  caja(17.75, 18.9, 0, 5, 2.6, 6.2, 'ladrillo', 0x8a5540);
  caja(24.1, 25.25, 0, 5, 2.6, 6.2, 'ladrillo', 0x8a5540);
  pano('frente', 18.9, 24.1, 0, 5, 6.15, 'liso', 0x3a2a22);
  caja(19.2, 23.8, 3, 4, 5.9, 6.2, 'liso', 0x8d6b52);
  ventana('frente', 19.4, 23.6, 0.05, 2.9, 6.12, {vidrio: 0x55646a, marco: 0x1f1b19, nx: 6, grosor: 0.09});
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++)
    cuad([19.6 + i * 1.2, 4.84, 1.6 + j * 1.4], [19.75 + i * 1.2, 4.84, 1.6 + j * 1.4],
         [19.75 + i * 1.2, 4.98, 1.75 + j * 1.4], [19.6 + i * 1.2, 4.98, 1.75 + j * 1.4], 'liso', 0xfff0c8);

  // ---------- Right flank: recessed brick strip and stone volume ----------
  caja(43, 45, 0, 22.4, 7.4, 19, 'ladrillo', BR);
  techo(43, 45, 7.4, 19, 22.42, 'concreto', ROOF);
  caja(42.9, 45.12, 22.1, 22.7, 7.28, 19, 'ladrillo', 0x9a604a);
  for (const y of [17.8, 20.4]) caja(43, 45.08, y, y + 0.2, 7.32, 19, 'ladrillo', 0x7d4c3c);
  caja(43, 45.08, 0, 1.65, 7.32, 19, 'concreto', GR);
  ventana('der', 10, 13, 18.6, 20, 45, {vidrio: GL, marco: MARCO, nx: 3});
  ventana('der', 14.6, 17.6, 18.6, 20, 45, {vidrio: GL, marco: MARCO, nx: 3});
  caja(43, 46, 0, 17.4, 19, 34, 'concreto', ST);
  caja(43, 46.05, 17.2, 17.6, 18.95, 34, 'concreto', 0xc5b48f);
  rejilla(20, 33.5, 5, 17, 4, 4, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, 46, {vidrio: GL, marco: MARCO, nx: 2}), {margenX: 0.8, margenY: 0.7});
  rejilla(20, 33.5, 18.2, 23, 5, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, 43, {vidrio: GL, marco: MARCO, nx: 2}), {margenX: 0.6, margenY: 1});

  // ---------- Left flank ----------
  pano('izq', 9, 20, 1.65, 19.8, -0 + 0.0, 'ladrillo', BR);
  rejilla(21, 33.5, 4.5, 23, 4, 6, (a0, a1, y0, y1) =>
    ventana('izq', a0, a1, y0, y1, 0.06, {vidrio: GL, marco: MARCO, nx: 2, saliente: 0.05}), {margenX: 0.7, margenY: 0.7});
  rejilla(9, 20, 20.4, 23.2, 4, 1, (a0, a1, y0, y1) =>
    ventana('izq', a0, a1, y0, y1, 0.06, {vidrio: GL, marco: MARCO, saliente: 0.05}), {margenX: 0.5, margenY: 0.3});

  // ---------- Rear volumes ----------
  caja(3, 42, 0, 19.6, 34, 62, 'ladrillo', BR);
  techo(3.3, 41.7, 34, 61.7, 19.63, 'concreto', ROOF);
  caja(3, 42, 19.5, 20.2, 61.6, 62, 'concreto', ST);
  caja(3, 3.4, 19.5, 20.2, 34, 61.6, 'concreto', ST);
  caja(41.6, 42, 19.5, 20.2, 34, 61.6, 'concreto', ST);
  caja(18, 26, 19.5, 22.2, 44, 51, 'concreto', 0xbfb294);
  for (let i = 0; i < 4; i++) caja(30 + i * 2.3, 31.6 + i * 2.3, 19.5, 20.9, 50, 52, 'metal', 0x9da1a3);
  rejilla(35, 61, 1.5, 19, 6, 6, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 42, {vidrio: GL, marco: MARCO, nx: 2});
    ventana('izq', a0, a1, y0, y1, 3, {vidrio: GL, marco: MARCO, nx: 2});
  }, {margenX: 1, margenY: 0.75});
  rejilla(4, 41, 12.6, 19, 8, 2, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 62, {vidrio: GL, marco: MARCO, nx: 2}), {margenX: 1, margenY: 0.75});

  caja(8, 36, 0, 11.4, 62, 80, 'concreto', ST);
  techo(8.3, 35.7, 62, 79.7, 11.43, 'concreto', ROOF);
  caja(8, 36, 11.3, 12, 79.6, 80, 'concreto', ST);
  caja(8, 8.4, 11.3, 12, 62, 79.6, 'concreto', ST);
  caja(35.6, 36, 11.3, 12, 62, 79.6, 'concreto', ST);
  rejilla(9, 35, 1, 11, 6, 3, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 80, {vidrio: GL, marco: MARCO, nx: 2}), {margenX: 1, margenY: 0.8});
  rejilla(63, 79, 1, 11, 4, 3, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 36, {vidrio: GL, marco: MARCO, nx: 2});
    ventana('izq', a0, a1, y0, y1, 8, {vidrio: GL, marco: MARCO, nx: 2});
  }, {margenX: 0.9, margenY: 0.8});
}
