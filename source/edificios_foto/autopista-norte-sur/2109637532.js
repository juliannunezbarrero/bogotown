export const medidas = { ancho: 10.0, fondo: 19.3, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd2d0c8, MURO = 0xb9b5aa, TEJA = 0x9a5f4e, TEJA2 = 0x7e4a3e, TEJA3 = 0xab7462;
  const LAMINA = 0xa9adab, LAMINA2 = 0x8b908f, GRIS = 0x77777a;

  // ---------- Volumes ----------
  caja(0.01, 9.98, 0, 2.9, 0, 0.2, 'liso', 0x5b5262);          // mural wall
  caja(0.1, 9.85, 0, 2.9, 0.2, 3, 'concreto', MURO);           // front strip
  caja(0.1, 9.5, 0, 3.4, 3, 17, 'concreto', MURO);             // main house
  caja(0.1, 9.5, 2.9, 3.98, 3, 3.15, 'liso', BLANCO);          // set-back clerestory wall
  caja(3.4, 7.0, 0, 2.7, 17, 18.4, 'concreto', MURO);          // rear additions
  caja(7.1, 9.45, 0, 2.9, 17, 19.15, 'concreto', 0xaaa69c);
  caja(3.35, 7.05, 2.7, 2.8, 17, 18.45, 'concreto', GRIS);
  caja(7.1, 9.47, 2.9, 3.0, 17, 19.17, 'concreto', GRIS);

  // ---------- Front lean-to metal roof ----------
  caja(0.02, 9.95, 2.72, 2.95, -0.12, 0, 'liso', BLANCO);
  inclinado(0.02, 9.9, 2.96, -0.18, 3.36, 3, 'metal', LAMINA);
  for (let i = 0; i <= 24; i++) {
    const x = 0.04 + i * 0.405;
    inclinado(x, x + 0.07, 2.98, -0.18, 3.38, 3, 'metal', LAMINA2);
  }
  for (const x of [0.1, 9.85]) {
    cuad([x, 2.88, 0], [x, 2.98, 0], [x, 3.36, 3], [x, 2.88, 3], 'liso', BLANCO);
  }

  // ---------- Clerestory glazing ----------
  rejilla(0.3, 9.3, 3.43, 3.9, 7, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3, {vidrio: 0x4b565c, marco: 0xe0ded6, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  }, {margenX: 0.08, margenY: 0});

  // ---------- Terracotta gable roof, ridge parallel to the street ----------
  const zE = 2.7, yE = 3.95, zR = 9, yR = 5.3, zB = 17, yB = 3.5;
  inclinado(0.05, 9.52, yE, zE, yR, zR, 'liso', TEJA);
  inclinado(0.1, 9.52, yR, zR, yB, zB, 'liso', TEJA);
  for (let i = 0; i < 32; i++) {
    const x = 0.1 + i * 0.294;
    const c = i % 5 === 2 ? TEJA3 : TEJA2;
    inclinado(x, x + 0.1, yE + 0.025, zE, yR + 0.025, zR, 'liso', c);
    inclinado(x, x + 0.1, yR + 0.025, zR, yB + 0.025, zB, 'liso', c);
  }
  // sheet overlaps on the front slope
  for (let k = 1; k < 4; k++) {
    const z = zE + k * 1.575, y = yE + k * 0.3375;
    inclinado(0.08, 9.5, y + 0.035, z, y + 0.05, z + 0.07, 'liso', 0x6d4238);
  }
  // weathered patches
  for (const [x, w, k] of [[1.3, 0.9, 0.1], [4.2, 1.2, 0.45], [7.1, 0.9, 0.2], [2.8, 0.6, 0.65], [8.3, 0.8, 0.6]]) {
    const z0 = zE + 6.3 * k, z1 = z0 + 1.4;
    inclinado(x, x + w, yE + 1.35 * k + 0.03, z0, yE + 1.35 * k + 0.33, z1, 'liso', 0xb18474);
  }
  caja(0.08, 9.51, yR - 0.08, yR + 0.07, zR - 0.13, zR + 0.13, 'liso', TEJA2);
  caja(0.05, 9.52, 3.85, 3.96, 2.68, 3.0, 'liso', 0xc9c5ba);   // eave
  for (const x of [0.12, 9.48]) {
    cuad([x, 3.38, 3], [x, 4.0, 3], [x, 5.28, 9], [x, 3.38, 9], 'liso', BLANCO);
    cuad([x, 3.38, 9], [x, 5.28, 9], [x, 3.5, 17], [x, 3.38, 17], 'liso', BLANCO);
  }

  // ---------- Mural on the street wall ----------
  const f = (a0, a1, y0, y1, p, c) => pano('frente', a0, a1, y0, y1, p, 'liso', c);
  const q = (pts, p, c) => cuad(
    [pts[0], pts[1], p], [pts[2], pts[3], p], [pts[4], pts[5], p], [pts[6], pts[7], p], 'liso', c);
  // backgrounds: dark teal, pink section, purple-to-orange sunset
  f(0.02, 3.0, 0.25, 2.72, -0.012, 0x3d4a5c);
  f(0.02, 3.0, 1.9, 2.72, -0.016, 0x59506b);
  f(3.0, 4.6, 0.25, 2.72, -0.012, 0x935c66);
  f(4.6, 9.97, 0.25, 0.95, -0.012, 0x6a4d63);
  f(4.6, 9.97, 0.95, 1.55, -0.012, 0xa8674f);
  f(4.6, 9.97, 1.55, 2.1, -0.012, 0x99596c);
  f(4.6, 9.97, 2.1, 2.72, -0.012, 0x665278);
  f(0.02, 9.97, 0, 0.25, -0.02, 0x35363d);
  // left teal lettering, with dark outline behind
  for (let i = 0; i < 5; i++) {
    const x = 0.12 + i * 0.57, u = (i % 2) * 0.18;
    q([x, 0.75 + u, x + 0.14, 2.2 + u, x + 0.6, 2.05 + u, x + 0.48, 0.65 + u], -0.022, 0x1d2836);
    q([x + 0.06, 0.85 + u, x + 0.19, 2.1 + u, x + 0.53, 1.95 + u, x + 0.42, 0.75 + u], -0.03, i % 2 ? 0x3f8f93 : 0x5aa9a0);
    q([x + 0.18, 1.15 + u, x + 0.23, 1.6 + u, x + 0.36, 1.55 + u, x + 0.31, 1.1 + u], -0.038, 0x27424f);
    q([x + 0.17, 1.8 + u, x + 0.2, 1.98 + u, x + 0.46, 1.88 + u, x + 0.42, 1.76 + u], -0.038, 0x9ccfc4);
  }
  q([0.1, 0.3, 0.5, 0.75, 2.4, 0.65, 2.9, 0.3], -0.026, 0x2c5f9b);
  // pale stacked blocks in the middle
  for (let i = 0; i < 8; i++) {
    const o = i % 2 ? 0.13 : 0;
    f(3.25 + o, 3.85 + o, 0.3 + i * 0.29, 0.54 + i * 0.29, -0.024, i % 3 === 1 ? 0xa18c7a : 0xb8a58f);
  }
  q([4.1, 0.4, 4.25, 1.7, 4.55, 2.3, 4.5, 0.5], -0.022, 0x5a4470);
  // sunset streaks
  for (let i = 0; i < 6; i++) {
    const x = 4.8 + i * 0.84;
    q([x, 1.6 + (i % 3) * 0.2, x + 0.2, 1.78 + (i % 3) * 0.2, x + 0.8, 1.86 + (i % 2) * 0.2, x + 0.6, 1.66 + (i % 2) * 0.2],
      -0.018, i % 2 ? 0xc48255 : 0xb06f83);
  }
  // right blue lettering
  for (let i = 0; i < 7; i++) {
    const x = 5.15 + i * 0.65, u = (i % 3) * 0.1;
    q([x, 0.42, x + 0.08, 1.45 + u, x + 0.68, 1.36 + u, x + 0.57, 0.36], -0.024, 0x1f2c50);
    q([x + 0.06, 0.5, x + 0.14, 1.36 + u, x + 0.6, 1.28 + u, x + 0.5, 0.44], -0.032, i % 2 ? 0x3c78b8 : 0x4f9fc4);
    q([x + 0.2, 0.68, x + 0.23, 0.97, x + 0.39, 0.95, x + 0.36, 0.66], -0.04, 0x27386a);
    q([x + 0.17, 1.15 + u, x + 0.18, 1.27 + u, x + 0.52, 1.21 + u, x + 0.5, 1.1 + u], -0.04, 0x9fd0d6);
  }
  // small painted figure above the lettering
  q([7.2, 1.6, 7.35, 2.35, 7.75, 2.4, 7.9, 1.6], -0.026, 0x2d2b3c);
  q([7.38, 1.95, 7.42, 2.27, 7.68, 2.29, 7.7, 1.95], -0.034, 0xc6b5ac);

  // ---------- Rear openings ----------
  ventana('fondo', 0.6, 2.0, 1.1, 2.3, 17, {vidrio: 0x4b565c, marco: 0xd8d6ce, nx: 2, ny: 1});
  ventana('fondo', 3.8, 5.0, 1.1, 2.1, 18.4, {vidrio: 0x4b565c, marco: 0xd8d6ce, nx: 2, ny: 1});
  caja(5.6, 6.5, 0, 2.1, 18.4, 18.44, 'metal', 0x6a5e55);
  ventana('fondo', 7.6, 8.9, 1.1, 2.2, 19.15, {vidrio: 0x4b565c, marco: 0xd8d6ce, saliente: 0.04, nx: 2, ny: 1});

  // ---------- TV antenna on the roof ----------
  const ax = 1.7, az = 7;
  caja(ax - 0.025, ax + 0.025, 4.7, 7.0, az - 0.025, az + 0.025, 'metal', 0x6d7072);
  caja(ax - 0.75, ax + 0.75, 6.72, 6.76, az - 0.02, az + 0.02, 'metal', 0x6d7072);
  for (let i = 0; i < 7; i++) {
    const x = ax - 0.7 + i * 0.233, h = 0.42 - i * 0.03;
    caja(x - 0.012, x + 0.012, 6.73, 6.755, az - h, az + h, 'metal', 0x6d7072);
  }
  caja(ax - 0.35, ax + 0.35, 6.4, 6.43, az - 0.02, az + 0.02, 'metal', 0x6d7072);
}
