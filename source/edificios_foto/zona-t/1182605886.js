export const medidas = { ancho: 8.1, fondo: 11.4, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e5e3, W2 = 0xd4d3d1, PINK = 0xe3cbd9, DARK = 0x33363b;
  const GLASS = 0x5f6c75, NAVY = 0x2c3a68, ORANGE = 0xd3953c, ROOF = 0x8f8f8c;

  // ---------- Main volumes ----------
  caja(0, 5, 0, 6.2, 0, 11.3, 'liso', W);              // left wing, on the street line
  caja(5, 5.6, 0, 6.2, 1.4, 11.3, 'liso', W);          // link behind the oblique wall
  caja(5.6, 8.1, 0, 3.05, 1.72, 11.3, 'liso', W);      // shop, ground floor
  caja(5.6, 8.1, 3.05, 6.2, 2.45, 11.3, 'liso', W);    // upper floor, behind the balcony

  // Oblique wall between the two planes: pink below, white above
  cuad([5, 0, 0], [5.6, 0, 1.4], [5.6, 3.9, 1.4], [5, 3.9, 0], 'liso', PINK);
  cuad([5, 3.9, 0], [5.6, 3.9, 1.4], [5.6, 6.2, 1.4], [5, 6.2, 0], 'liso', W);

  // ---------- Pink shop front ----------
  caja(5.6, 5.74, 0, 2.95, 1.4, 1.72, 'liso', PINK);
  caja(7.55, 8.1, 0, 2.95, 1.4, 1.72, 'liso', PINK);
  caja(5.6, 8.1, 2.95, 3.1, 1.4, 1.72, 'liso', PINK);
  caja(5.6, 8.1, 3.05, 3.9, 1.4, 1.58, 'liso', PINK);
  caja(7.96, 8.1, 3.05, 3.9, 1.58, 2.45, 'liso', PINK);
  caja(5.6, 8.1, 3.9, 3.95, 1.37, 1.61, 'liso', 0xeadbe4);
  techo(5.6, 7.96, 1.58, 2.45, 3.07, 'concreto', 0xa9a5a0);
  caja(5.74, 6.95, 0, 0.22, 1.5, 1.72, 'liso', PINK);
  ventana('frente', 5.74, 6.95, 0.22, 2.93, 1.72, {vidrio: 0x3c4146, marco: 0x4a4644, nx: 2, ny: 1});
  ventana('frente', 6.97, 7.55, 0.03, 2.93, 1.72, {vidrio: 0x3c4146, marco: 0x4a4644, nx: 1, ny: 1});
  caja(7.05, 7.08, 0.95, 1.4, 1.62, 1.72, 'metal', 0xb9bbbd);
  aviso('frente', 5.95, 7.4, 3.3, 3.76, 1.38, 'COLETTE', {fondo: PINK, tinta: 0x3a3338});
  aviso('frente', 7.68, 7.98, 0.35, 1.0, 1.38, 'OPEN', {fondo: 0x2a2a2c, tinta: 0xdddddd});

  // Striped awning
  const n = 21, ax0 = 5.5, ax1 = 7.75, s = (ax1 - ax0) / n;
  for (let i = 0; i < n; i++) {
    const a = ax0 + i * s, b = a + s, c = i % 2 ? 0xf0eeea : 0x2b2b2e;
    cuad([a, 2.6, 0.45], [b, 2.6, 0.45], [b, 3.15, 1.4], [a, 3.15, 1.4], 'liso', c);
    cuad([a, 2.42, 0.45], [b, 2.42, 0.45], [b, 2.6, 0.45], [a, 2.6, 0.45], 'liso', c);
  }
  for (const x of [ax0, ax1 - 0.03]) {
    caja(x, x + 0.03, 2.57, 2.6, 0.45, 1.42, 'metal', 0x3a3a3c);
  }

  // Black gooseneck lamps over the sign
  for (const x of [5.78, 7.6]) {
    caja(x - 0.05, x + 0.05, 3.52, 3.68, 1.36, 1.4, 'metal', 0x222224);
    caja(x - 0.015, x + 0.015, 3.6, 3.63, 0.92, 1.38, 'metal', 0x222224);
    caja(x - 0.03, x + 0.03, 3.5, 3.63, 0.88, 0.95, 'metal', 0x222224);
    caja(x - 0.12, x + 0.12, 3.44, 3.51, 0.8, 1.03, 'metal', 0x222224);
  }

  // ---------- Recessed upper balcony ----------
  caja(7.88, 8.1, 3.9, 6.2, 1.4, 1.62, 'liso', W);
  ventana('frente', 5.7, 6.22, 3.15, 5.65, 2.45, {vidrio: GLASS, marco: 0xc9c9c7, nx: 1, ny: 2});
  ventana('frente', 6.32, 7.94, 3.95, 5.65, 2.45, {vidrio: GLASS, marco: 0x65686b, grosor: 0.06, nx: 4, ny: 2});

  // ---------- Left wing: upper floor ----------
  ventana('frente', 0.4, 2.85, 3.95, 5.55, 0, {vidrio: GLASS, marco: DARK, grosor: 0.06, nx: 5, ny: 3});
  caja(0.32, 2.93, 3.86, 3.95, -0.1, 0, 'liso', W2);

  // NEW HISTORY monogram
  const lx = 3.35, ly = 4.3, h = 1.25;
  caja(lx, lx + 0.16, ly, ly + h, -0.08, 0, 'liso', NAVY);
  caja(lx + 0.16, lx + 0.27, ly, ly + h, -0.06, 0, 'liso', ORANGE);
  caja(lx + 1.03, lx + 1.14, ly, ly + h, -0.06, 0, 'liso', NAVY);
  caja(lx + 1.14, lx + 1.3, ly, ly + h, -0.08, 0, 'liso', ORANGE);
  const trazo = (xa, ya, xb, yb, t, c, z) =>
    cuad([lx + xa, ly + ya, z], [lx + xb, ly + yb, z], [lx + xb, ly + yb + t, z], [lx + xa, ly + ya + t, z], 'liso', c);
  trazo(0.2, 0.92, 0.68, 0.32, 0.32, ORANGE, -0.03);
  trazo(0.62, 0.32, 1.1, 0.92, 0.32, NAVY, -0.035);
  trazo(0.2, 0.1, 0.65, 0.55, 0.2, NAVY, -0.04);
  trazo(0.65, 0.55, 1.1, 0.1, 0.2, ORANGE, -0.04);
  aviso('frente', 3.3, 4.7, 4.02, 4.22, -0.02, 'NEW HISTORY', {fondo: W, tinta: NAVY});

  // ---------- Left wing: ground floor ----------
  ventana('frente', 0.3, 1.85, 0.35, 2.6, 0, {vidrio: 0x4d565c, marco: 0x6b5140, nx: 3, ny: 3});
  caja(0.24, 1.91, 0.26, 0.35, -0.09, 0, 'liso', W2);
  caja(2.35, 3.75, 0, 2.55, -0.05, 0, 'liso', W2);       // white double door
  caja(2.43, 3.03, 0.06, 2.47, -0.075, -0.05, 'liso', 0xeeedeb);
  caja(3.07, 3.67, 0.06, 2.47, -0.075, -0.05, 'liso', 0xeeedeb);
  caja(2.95, 2.99, 1.0, 1.2, -0.11, -0.07, 'metal', 0x77797b);
  caja(4.3, 4.55, 1.25, 1.6, -0.06, 0, 'metal', 0xb5b6b6); // meter box
  // Plinth
  caja(0, 2.35, 0, 0.22, -0.03, 0, 'concreto', 0xb3b0ab);
  caja(3.75, 5, 0, 0.22, -0.03, 0, 'concreto', 0xb3b0ab);

  // Downpipes
  caja(5.07, 5.19, 0, 5.85, 0.16, 0.28, 'liso', 0xd9d8d6);
  caja(4.95, 5.21, 5.85, 6.2, 0.1, 0.32, 'liso', 0xd9d8d6);
  caja(0.05, 0.15, 0, 6.2, -0.1, 0, 'liso', 0x77797b);

  // ---------- Eaves and low pitched roof ----------
  caja(0, 5, 6.2, 6.35, -0.3, 11.3, 'liso', W);
  caja(5, 8.1, 6.2, 6.35, 0.5, 11.3, 'liso', W);
  caja(5, 8.1, 6.35, 6.43, 0.5, 0.6, 'liso', W);
  caja(0, 5, 6.27, 6.36, -0.36, -0.3, 'metal', 0xa9aaaa); // gutters
  caja(5, 8.1, 6.33, 6.43, 0.44, 0.5, 'metal', 0xa9aaaa);
  inclinado(0, 5, 6.35, -0.3, 6.95, 5.7, 'metal', ROOF);
  inclinado(5, 8.1, 6.43, 0.5, 6.95, 5.7, 'metal', ROOF);
  cuad([0, 6.95, 5.7], [8.1, 6.95, 5.7], [8.1, 6.35, 11.3], [0, 6.35, 11.3], 'metal', ROOF);
  cuad([0, 6.35, -0.3], [0, 6.95, 5.7], [0, 6.35, 11.3], [0, 6.35, 5.7], 'liso', W2);
  cuad([8.1, 6.35, 0.5], [8.1, 6.43, 0.5], [8.1, 6.95, 5.7], [8.1, 6.35, 5.7], 'liso', W2);
  cuad([8.1, 6.35, 5.7], [8.1, 6.95, 5.7], [8.1, 6.35, 11.3], [8.1, 6.35, 11.3], 'liso', W2);
  cuad([5, 6.35, -0.3], [5, 6.43, 0.5], [5, 6.35, 0.5], [5, 6.35, -0.3], 'liso', W2);
  caja(0, 8.1, 6.9, 7.0, 5.6, 5.8, 'metal', 0x9c9c99);

  // ---------- Back facade (inferred); sides are blank party walls ----------
  for (const x of [0.8, 3.3, 5.8]) {
    ventana('fondo', x, x + 1.5, 4.0, 5.4, 11.3, {vidrio: GLASS, marco: 0x65686b, nx: 2, ny: 2});
  }
  ventana('fondo', 0.8, 2.3, 1.0, 2.4, 11.3, {vidrio: GLASS, marco: 0x65686b, nx: 2, ny: 2});
  ventana('fondo', 5.8, 7.3, 1.0, 2.4, 11.3, {vidrio: GLASS, marco: 0x65686b, nx: 2, ny: 2});
  caja(3.6, 4.5, 0, 2.2, 11.3, 11.35, 'metal', 0x6d6f72);
}
