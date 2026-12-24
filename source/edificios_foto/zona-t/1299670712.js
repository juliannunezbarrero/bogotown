export const medidas = { ancho: 19.8, fondo: 14.7, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const YEL = 0xecbb2a, ORA = 0xe2702f, RED = 0xd8402f, DARK = 0x3b3c40, GREY = 0x55565a;
  const BLACK = 0x1d1e20, WHITE = 0xf0ebe0, BLUE = 0x2f78a8, NAVY = 0x27489c, PURP = 0x6a4a9c;
  const FILM = 0x94681f, INK = 0x5c1f1b;

  // ---------- helpers for flat artwork on the front / right faces ----------
  const out = (c, p, d) => c === 'frente' ? p - d : p + d;
  const pt = (c, a, y, p) => c === 'frente' ? [a, y, p] : [p, y, a];
  function disc(c, a, y, ra, ry, p, col, n) {
    n = n || 8;
    const v = [];
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2;
      v.push(pt(c, a + Math.cos(t) * ra, y + Math.sin(t) * ry, p));
    }
    for (let i = 0; i < n; i += 2) cuad(pt(c, a, y, p), v[i], v[i + 1], v[(i + 2) % n], 'liso', col);
  }
  function flower(c, a, y, r, p, col, mid) {
    disc(c, a, y, r, r, out(c, p, 0.015), col, 8);
    disc(c, a, y, r * 0.42, r * 0.42, out(c, p, 0.03), mid, 6);
  }
  function skull(c, a, y, s, p, col) {
    const p1 = out(c, p, 0.035), p2 = out(c, p, 0.05);
    disc(c, a, y, s * 0.5, s * 0.48, p1, col, 12);
    pano(c, a - s * 0.28, a + s * 0.28, y - s * 0.72, y - s * 0.3, p1, 'liso', col);
    disc(c, a - s * 0.2, y - s * 0.02, s * 0.14, s * 0.14, p2, BLACK, 8);
    disc(c, a + s * 0.2, y - s * 0.02, s * 0.14, s * 0.14, p2, BLACK, 8);
    disc(c, a, y - s * 0.24, s * 0.06, s * 0.09, p2, BLACK, 4);
    pano(c, a - s * 0.22, a + s * 0.22, y - s * 0.55, y - s * 0.44, p2, 'liso', WHITE);
    disc(c, a, y + s * 0.28, s * 0.09, s * 0.09, p2, 0xf0b02a, 6);
  }
  function smirnoff(c, a0, a1, y0, y1, p) {
    pano(c, a0 - 0.05, a1 + 0.05, y0 - 0.05, y1 + 0.05, out(c, p, 0.04), 'liso', WHITE);
    aviso(c, a0, a1, y0, y1, out(c, p, 0.055), 'SMIRNOFF', { fondo: 0xd2342e, tinta: 0xffffff });
  }

  // =====================================================================
  // 1. RUSTICA (left, set back)
  // =====================================================================
  const RB = 0x5d4a45;
  caja(0.1, 4.95, 0, 5.2, 3.35, 14.65, 'concreto', RB);
  caja(0.1, 4.95, 5.2, 5.32, 3.28, 3.6, 'concreto', 0x4b3b37);
  techo(0.15, 4.9, 3.6, 14.6, 5.22, 'concreto', 0x77736c);
  // white tiled band and right pillar
  caja(0.1, 4.4, 3.9, 4.7, 3.25, 3.36, 'liso', 0xc9c3b9);
  for (let i = 1; i < 7; i++) pano('frente', 0.1 + i * 0.614, 0.115 + i * 0.614, 3.9, 4.7, 3.24, 'liso', 0x9d978e);
  pano('frente', 0.1, 4.4, 4.29, 4.305, 3.24, 'liso', 0x9d978e);
  caja(4.4, 4.95, 3.75, 4.9, 3.15, 3.36, 'concreto', 0xbdb7ad);
  caja(4.62, 4.72, 4.15, 4.75, 3.06, 3.16, 'metal', 0xd6d3cc);
  pano('frente', 0.1, 4.95, 3.48, 3.51, 3.34, 'liso', 0x41332f);
  aviso('frente', 1.65, 2.95, 4.08, 4.52, 3.22, 'RUSTICA', { fondo: 0xc9c3b9, tinta: 0x4a2226 });
  aviso('frente', 2.08, 2.52, 3.92, 4.08, 3.22, 'D.C', { fondo: 0xc9c3b9, tinta: 0x4a2226 });
  for (let i = -2; i <= 2; i++) {
    const a = 2.3 + i * 0.09;
    cuad([2.27, 4.52, 3.21], [2.33, 4.52, 3.21], [a + 0.03, 4.67 - Math.abs(i) * 0.03, 3.21], [a - 0.03, 4.67 - Math.abs(i) * 0.03, 3.21], 'liso', 0x4a2226);
  }
  // small tiled canopy
  inclinado(0.1, 4.95, 2.88, 3.03, 3.08, 3.36, 'ladrillo', 0x8a6250);
  caja(0.1, 4.95, 2.78, 2.88, 3.03, 3.36, 'metal', BLACK);
  // black slatted ground floor
  pano('frente', 0.1, 4.95, 0, 2.8, 3.33, 'liso', 0x141416);
  const slats = (a0, a1, y0, y1) => {
    const n = Math.round((y1 - y0) / 0.16);
    for (let i = 0; i < n; i++) caja(a0, a1, y0 + i * 0.16 + 0.02, y0 + i * 0.16 + 0.13, 3.2, 3.33, 'metal', 0x2b2c30);
  };
  slats(0.1, 0.75, 0, 2.75);
  slats(1.95, 3.15, 0, 2.75);
  slats(3.15, 4.95, 0, 1.2);
  ventana('frente', 0.8, 1.9, 0.02, 2.7, 3.31, { vidrio: 0x2a2320, marco: 0x3a2a22, nx: 2, ny: 1 });
  ventana('frente', 3.2, 4.9, 1.25, 2.65, 3.31, { vidrio: 0x2c2a2a, marco: BLACK, nx: 6, ny: 3 });
  aviso('frente', 0.12, 0.72, 1.45, 2.2, 3.18, 'ROC', { fondo: 0x2a1c18, tinta: 0xffffff });
  aviso('frente', 2.1, 2.7, 1.3, 2.25, 3.18, 'MENU', { fondo: 0xe9e6df, tinta: 0x9c2b22 });

  // =====================================================================
  // 2. LA CHINITA (middle)
  // =====================================================================
  const C0 = 4.95, C1 = 9.8;
  caja(C0, C1, 0, 3.0, 1.2, 14.65, 'concreto', 0x4a4745);
  caja(C0, C1, 3.0, 5.5, 0, 14.65, 'concreto', 0x5b5d61);
  // roof rising to the right, with a thick dark eave
  const ra = 5.72, rb = 6.05;
  cuad([C0, ra, -0.5], [C1, rb, -0.5], [C1, rb, 14.65], [C0, ra, 14.65], 'metal', 0x37393d);
  cuad([C0, ra - 0.27, -0.5], [C1, rb - 0.27, -0.5], [C1, rb, -0.5], [C0, ra, -0.5], 'metal', 0x26282b);
  cuad([C0, ra - 0.27, -0.5], [C1, rb - 0.27, -0.5], [C1, rb - 0.27, 0.02], [C0, ra - 0.27, 0.02], 'metal', 0x222326);
  cuad([C0, 5.4, -0.01], [C1, 5.4, -0.01], [C1, rb, -0.01], [C0, ra, -0.01], 'liso', 0x2b2d31);
  cuad([C0, 5.4, 14.65], [C1, 5.4, 14.65], [C1, rb, 14.65], [C0, ra, 14.65], 'liso', 0x5b5d61);
  cuad([C0, 5.4, -0.5], [C0, 5.4, 14.65], [C0, ra, 14.65], [C0, ra, -0.5], 'liso', 0x3a3c40);
  cuad([C1, 5.4, 0], [C1, 5.4, 14.65], [C1, rb, 14.65], [C1, rb, 0], 'liso', 0x3a3c40);

  // blue slatted billboard
  const S0 = 5.65, S1 = 9.1;
  pano('frente', S0, S1, 3.12, 5.45, -0.02, 'liso', 0x1c4b70);
  const ns = 30, sw = (S1 - S0) / ns;
  for (let i = 0; i < ns; i++) caja(S0 + i * sw + 0.015, S0 + (i + 1) * sw - 0.02, 3.12, 5.45, -0.09, -0.01, 'liso', BLUE);
  // patchwork tiles at both sides
  const tc = [0xb5322f, 0xe8dcc0, 0x2f4f8c, 0xe0a83a, 0xd9e0e4, 0x8c2f3c];
  const ti = [0xf0d27a, 0xb5322f, 0xf0ebe0, 0x27406f, 0x3f7fb0, 0xf0ebe0];
  const tiles = (a0, a1, k) => {
    caja(a0, a1, 3.12, 5.45, -0.08, 0, 'liso', 0xe8dcc0);
    rejilla(a0, a1, 3.12, 5.45, 2, 7, (x0, x1, y0, y1, i, j) => {
      const q = (i * 2 + j * 5 + k + (j % 3)) % 6;
      pano('frente', x0 + 0.01, x1 - 0.01, y0 + 0.01, y1 - 0.01, -0.09, 'liso', tc[q]);
      disc('frente', (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 0.42, (y1 - y0) * 0.42, -0.1, ti[q], (i + j) % 2 ? 4 : 8);
      disc('frente', (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 0.17, (y1 - y0) * 0.17, -0.11, tc[(q + 2) % 6], 4);
    }, { margenX: 0, margenY: 0 });
  };
  tiles(C0, S0, 0);
  tiles(S1, C1, 3);
  // food mural
  const food = [
    [6.45, 4.42, 0.24, 0x4f8a3a], [6.68, 4.68, 0.25, 0xc9402f], [6.98, 4.45, 0.27, 0xe58a5a], [7.12, 4.85, 0.22, 0x6fa04a],
    [7.35, 4.55, 0.27, 0xf0dfc0], [7.55, 4.88, 0.23, 0xe39a35], [7.72, 4.42, 0.25, 0xc23a32], [7.98, 4.7, 0.25, 0xf2ece0],
    [8.2, 4.42, 0.24, 0xd98a4a], [8.38, 4.7, 0.2, 0x4f8a3a], [7.08, 4.2, 0.2, 0x2f6a34], [7.5, 4.16, 0.2, 0xf4efe4], [7.95, 4.16, 0.19, 0xb5322f]
  ];
  food.forEach((f, i) => {
    disc('frente', f[0], f[1], f[2], f[2] * 0.9, -0.1 - i * 0.003, f[3], 8);
    disc('frente', f[0] - 0.04, f[1] + 0.04, f[2] * 0.45, f[2] * 0.4, -0.145, (i % 2) ? 0xf3d9a0 : 0xe9b070, 6);
  });
  // yellow ribbon, curved
  const rib = t => 3.72 + 0.5 * Math.pow(Math.abs(t), 2.2);
  for (let i = 0; i < 10; i++) {
    const t0 = -1 + i * 0.2, t1 = t0 + 0.2;
    const x0 = 7.38 + t0 * 1.55, x1 = 7.38 + t1 * 1.55;
    cuad([x0, rib(t0), -0.155], [x1, rib(t1), -0.155], [x1, rib(t1) + 0.27, -0.155], [x0, rib(t0) + 0.27, -0.155], 'liso', 0xe9b13a);
  }
  aviso('frente', 6.6, 8.16, 3.74, 3.97, -0.17, 'LA CHINITA', { fondo: 0xe9b13a, tinta: 0x2c2320 });
  // LED sign and bulbs
  caja(6.65, 7.85, 5.1, 5.42, -0.2, -0.05, 'metal', BLACK);
  aviso('frente', 6.69, 7.81, 5.13, 5.39, -0.21, 'Bienvenidos!', { fondo: 0x15171c, tinta: 0x58e07a });
  for (let i = 0; i < 14; i++) caja(5.05 + i * 0.355, 5.11 + i * 0.355, 5.42, 5.48, -0.14, 0, 'liso', 0xffe9a8);

  // projecting ground-floor front
  const F = -0.8;
  caja(C0, C1, 2.98, 3.1, F, 0.02, 'liso', NAVY);
  cuad([C0, 2.7, F], [C1, 2.7, F], [C1, 2.7, 1.2], [C0, 2.7, 1.2], 'liso', 0x2a2523);
  caja(C0, C1, 2.7, 2.98, F, F + 0.14, 'liso', NAVY);
  pano('frente', 6.0, 9.0, 2.74, 3.04, F - 0.02, 'liso', 0xdba52e);
  aviso('frente', 6.35, 8.6, 2.77, 3.01, F - 0.035, 'LA CHINITA RESTAURANTE', { fondo: 0xdba52e, tinta: 0x2a2450 });
  caja(C0, C1, 2.58, 2.7, F - 0.03, F + 0.1, 'liso', PURP);
  caja(C0, C0 + 0.1, 0, 2.98, F, 1.2, 'liso', 0x35407c);
  caja(C1 - 0.1, C1, 0, 2.98, F, 1.2, 'liso', 0x35407c);
  // posts
  const posts = [[4.95, PURP], [5.27, 0xc8452f], [6.17, PURP], [8.2, NAVY], [9.12, 0xe0a83a], [9.7, 0xc8452f]];
  posts.forEach(q => caja(q[0], q[0] + 0.1, 0, 2.6, F - 0.03, F + 0.09, 'liso', q[1]));
  for (let j = 0; j < 9; j++) {
    pano('frente', 9.71, 9.79, 0.1 + j * 0.27, 0.23 + j * 0.27, F - 0.04, 'liso', j % 2 ? 0x2f78c0 : 0xf0c03a);
    pano('frente', 4.96, 5.04, 0.1 + j * 0.27, 0.23 + j * 0.27, F - 0.04, 'liso', j % 2 ? 0xd8402f : 0x2f78c0);
  }
  // glazed bays with yellow/black grilles
  const bay = (a0, a1, n) => {
    pano('frente', a0, a1, 0, 2.6, F + 0.05, 'vidrio', 0x25282a);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, 0, 2.6, F, F + 0.05, 'metal', BLACK);
    }
    for (let j = 0; j < 5; j++) caja(a0, a1, 0.04 + j * 0.62, 0.075 + j * 0.62, F - 0.005, F + 0.05, 'metal', j % 2 ? BLACK : 0xc9a02c);
  };
  bay(5.05, 5.27, 2);
  bay(5.37, 6.17, 7);
  bay(8.3, 9.12, 7);
  bay(9.22, 9.7, 4);
  // menu boards
  const menu = (a0, a1, y0, y1, title, line) => {
    caja(a0, a1, y0, y1, F - 0.08, F + 0.02, 'liso', 0xd9cdb0);
    pano('frente', a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, F - 0.09, 'liso', 0x17171a);
    aviso('frente', a0 + 0.08, a1 - 0.08, y1 - 0.2, y1 - 0.07, F - 0.1, title, { fondo: 0x17171a, tinta: 0xffffff });
    const m = (a0 + a1) / 2, n = Math.floor((y1 - y0 - 0.4) / 0.12);
    for (let i = 0; i < n; i++) {
      const w = 0.18 + ((i * 7) % 5) * 0.025;
      pano('frente', m - w, m + w, y0 + 0.13 + i * 0.12, y0 + 0.17 + i * 0.12, F - 0.1, 'liso', line);
    }
  };
  menu(5.39, 6.15, 0.95, 2.45, 'I LOVE LA CHINITA', 0xe0a83a);
  menu(8.32, 9.1, 0.3, 2.45, 'MENU DEL DIA', 0xe8e4da);
  aviso('frente', 9.2, 9.72, 1.85, 2.25, F - 0.06, 'MENU', { fondo: 0x1f4a35, tinta: 0xe8a0c8 });
  // recessed entrance
  ventana('frente', 5.1, 6.2, 0.02, 2.6, 1.2, { vidrio: 0x1f1c1b, marco: BLACK, nx: 2 });
  ventana('frente', 6.25, 8.25, 0.02, 2.6, 1.2, { vidrio: 0x1a1716, marco: 0x3a2a22, nx: 3 });
  ventana('frente', 8.3, 9.65, 0.02, 2.6, 1.2, { vidrio: 0x1f1c1b, marco: BLACK, nx: 2 });
  // little pennants under the beam
  for (let i = 0; i < 5; i++) {
    const x = 6.45 + i * 0.4;
    pano('frente', x, x + 0.1, 2.36, 2.59, F - 0.035, 'liso', i % 2 ? 0xf0ebe0 : 0xd8402f);
  }

  // =====================================================================
  // 3. OXXO corner building
  // =====================================================================
  const X0 = 9.8, X1 = 19.1, ZT = 10.0, REC = 0.7;
  caja(X0, X1, 0, 3.0, 0, ZT, 'liso', YEL);
  caja(X0, 13.7, 3.0, 5.7, REC, ZT, 'liso', YEL);
  caja(13.7, X1, 3.0, 5.7, 0, ZT, 'liso', YEL);
  caja(X0, X1, 0, 4.5, ZT, 14.65, 'liso', YEL);
  // dark reveals of the recessed bay
  pano('izq', 0, REC, 3.0, 5.7, 13.69, 'liso', DARK);
  caja(X0, 10.25, 3.0, 5.7, 0.3, REC + 0.02, 'liso', GREY);
  // orange upper gradient
  pano('frente', 10.25, 13.69, 5.3, 5.7, REC - 0.012, 'liso', ORA);
  pano('frente', 13.7, X1, 5.3, 5.7, -0.012, 'liso', ORA);
  pano('frente', 13.7, 15.05, 4.75, 5.3, -0.012, 'liso', 0xe68a2e);
  pano('frente', 17.85, X1, 4.85, 5.3, -0.012, 'liso', 0xe68a2e);
  pano('der', 0, ZT, 5.3, 5.7, X1 + 0.012, 'liso', ORA);
  pano('der', 0, 5.6, 4.85, 5.3, X1 + 0.012, 'liso', 0xe68a2e);
  pano('frente', 15.045, 15.065, 3.15, 5.7, -0.02, 'liso', 0xb8862a);

  // red belt with texts, around the corner
  const RX = X1 + 0.25;
  caja(X0, RX, 2.78, 3.12, -0.25, 0.02, 'liso', RED);
  caja(X1 - 0.02, RX, 2.78, 3.12, -0.25, 14.65, 'liso', RED);
  cuad([X0, 2.78, -0.25], [RX, 2.78, -0.25], [RX, 2.78, 0], [X0, 2.78, 0], 'liso', 0x8f2b22);
  cuad([X1, 2.78, 0], [RX, 2.78, 0], [RX, 2.78, 14.65], [X1, 2.78, 14.65], 'liso', 0x8f2b22);
  const o1 = { fondo: RED, tinta: 0xf6d25a };
  aviso('frente', 9.95, 12.0, 2.83, 3.07, -0.265, 'MEZCLADOS SOMOS MÁS', o1);
  aviso('frente', 12.25, 13.2, 2.83, 3.07, -0.265, 'SMIRNOFF', o1);
  aviso('frente', 13.5, 15.5, 2.83, 3.07, -0.265, 'MEZCLADOS SOMOS MÁS', o1);
  aviso('frente', 15.75, 16.7, 2.83, 3.07, -0.265, 'SMIRNOFF', o1);
  aviso('frente', 17.0, 19.0, 2.83, 3.07, -0.265, 'MEZCLADOS SOMOS MÁS', o1);
  for (let i = 0; i < 4; i++) {
    aviso('der', 0.2 + i * 3.6, 2.2 + i * 3.6, 2.83, 3.07, RX + 0.015, 'MEZCLADOS SOMOS MÁS', o1);
    aviso('der', 2.45 + i * 3.6, 3.4 + i * 3.6, 2.83, 3.07, RX + 0.015, 'SMIRNOFF', o1);
  }

  // upper windows, front
  ventana('frente', 10.35, 13.6, 3.78, 5.28, REC, { vidrio: FILM, marco: 0x8d8f90, nx: 3, ny: 1 });
  pano('frente', 10.4, 13.55, 4.93, 4.97, REC - 0.05, 'metal', 0x8d8f90);
  aviso('frente', 10.8, 13.25, 4.2, 4.72, REC - 0.075, 'MEZCLADOS SOMOS MÁS', { fondo: FILM, tinta: INK });
  ventana('frente', 15.12, 17.8, 3.78, 5.28, 0, { vidrio: FILM, marco: 0x8d8f90, nx: 2, ny: 1 });
  pano('frente', 15.17, 17.75, 4.98, 5.02, -0.05, 'metal', 0x8d8f90);
  aviso('frente', 15.85, 17.15, 4.42, 4.82, -0.075, 'PRUÉBALO Y', { fondo: FILM, tinta: INK });
  aviso('frente', 15.85, 17.15, 4.0, 4.4, -0.075, 'HABLAMOS', { fondo: FILM, tinta: INK });
  // projecting panel with logo, glass and red skull
  smirnoff('frente', 13.83, 14.93, 4.75, 5.05, 0);
  pano('frente', 14.24, 14.54, 4.2, 4.58, -0.03, 'liso', 0xf6d36a);
  pano('frente', 14.21, 14.57, 4.5, 4.58, -0.034, 'liso', WHITE);
  skull('frente', 14.39, 3.92, 0.68, 0, 0xc23a30);
  // flowers near the corner
  const garden = (c, a, y, p) => {
    flower(c, a, y, 0.24, p, 0x2f49b0, 0xf0b02a);
    flower(c, a + 0.36, y + 0.12, 0.2, p, 0xd2342e, 0xf6d25a);
    flower(c, a - 0.3, y + 0.2, 0.18, p, 0xe8762c, 0xd2342e);
    flower(c, a + 0.1, y + 0.42, 0.2, p, 0xf08a2c, 0x7a1f1c);
    flower(c, a + 0.38, y - 0.24, 0.17, p, 0x2f49b0, 0xf6d25a);
  };
  garden('frente', 18.45, 3.7, 0);
  skull('frente', 18.15, 4.55, 0.42, 0, 0xc23a30);
  aviso('frente', 18.58, 19.04, 4.45, 4.75, -0.03, 'SMIRNOFF', { fondo: 0xd2342e, tinta: 0xffffff });

  // ground floor, front
  ventana('frente', 9.95, 10.95, 1.3, 2.37, 0, { vidrio: 0x6f7678, marco: 0xc4c6c4, nx: 4, ny: 4, saliente: 0.08 });
  // big skull mural
  disc('frente', 12.5, 1.5, 0.95, 0.75, -0.012, 0xf3a52c, 12);
  flower('frente', 11.75, 1.15, 0.27, 0, 0x2f49b0, 0xf0b02a);
  flower('frente', 13.25, 1.15, 0.27, 0, 0x2f49b0, 0xf0b02a);
  flower('frente', 11.7, 1.7, 0.25, 0, 0xd2342e, 0xf6d25a);
  flower('frente', 13.3, 1.7, 0.25, 0, 0xd2342e, 0xf6d25a);
  flower('frente', 11.95, 0.78, 0.2, 0, 0xe8762c, 0x7a1f1c);
  flower('frente', 13.05, 0.78, 0.2, 0, 0xe8762c, 0x7a1f1c);
  skull('frente', 12.5, 1.55, 1.05, 0, WHITE);
  smirnoff('frente', 11.8, 13.2, 2.2, 2.55, 0);
  aviso('frente', 12.1, 12.9, 0.48, 0.7, -0.05, 'TAMARIND', { fondo: 0xd2342e, tinta: 0xffffff });
  // shop windows
  ventana('frente', 14.5, 15.3, 0.1, 2.3, 0, { vidrio: 0x3b3a34, marco: 0x8d8f90, nx: 1, ny: 1 });
  ventana('frente', 15.9, 17.85, 0.25, 2.3, 0, { vidrio: 0x7d6428, marco: 0x8d8f90, nx: 2, ny: 1 });
  aviso('frente', 16.4, 17.4, 1.3, 1.6, -0.075, 'SMIRNOFF', { fondo: 0xd2342e, tinta: 0xffffff });

  // ---- right facade (side street) ----
  garden('der', 0.6, 3.75, X1);
  skull('der', 0.6, 4.7, 0.45, X1, 0xc23a30);
  smirnoff('der', 1.35, 4.1, 4.5, 5.05, X1);
  aviso('der', 1.9, 3.6, 4.05, 4.37, X1 + 0.03, 'SPICY', { fondo: YEL, tinta: 0xffffff });
  aviso('der', 1.65, 3.85, 3.68, 4.02, X1 + 0.03, 'TAMARIND', { fondo: YEL, tinta: 0xffffff });
  pano('der', 4.62, 4.95, 4.72, 5.12, X1 + 0.03, 'liso', 0xf6d36a);
  pano('der', 4.59, 4.98, 5.04, 5.12, X1 + 0.034, 'liso', WHITE);
  skull('der', 4.78, 4.4, 0.75, X1, 0xc23a30);
  ventana('der', 5.7, 9.3, 3.7, 5.28, X1, { vidrio: FILM, marco: 0x8d8f90, nx: 3, ny: 1 });
  aviso('der', 6.45, 8.55, 4.12, 4.8, X1 + 0.075, 'HOLA SPICY', { fondo: FILM, tinta: INK });
  // entrance
  caja(X1 - 0.02, X1 + 0.08, 2.5, 2.62, 6.75, 8.95, 'metal', 0xb9bbb9);
  ventana('der', 6.8, 7.6, 0.02, 2.5, X1, { vidrio: 0x9aa3a3, marco: 0xd5d6d3, nx: 1, ny: 2 });
  ventana('der', 7.6, 8.9, 0.02, 2.5, X1, { vidrio: 0x1e1f21, marco: 0x9c9e9d, nx: 2, ny: 1 });
  ventana('der', 1.2, 3.6, 0.3, 2.3, X1, { vidrio: 0x7d6428, marco: 0x8d8f90, nx: 3, ny: 1 });
  aviso('der', 4.2, 6.2, 1.2, 1.75, X1 + 0.03, 'SPICY TAMARIND', { fondo: YEL, tinta: 0xd2342e });

  // annex murals
  caja(X1 - 0.12, X1 + 0.05, 4.5, 4.58, ZT, 14.65, 'liso', 0xd9a728);
  skull('der', 12.4, 4.0, 0.62, X1, WHITE);
  pano('der', 11.9, 12.9, 4.2, 4.27, X1 + 0.06, 'liso', 0xb5322f);
  pano('der', 12.15, 12.65, 4.27, 4.45, X1 + 0.06, 'liso', 0xb5322f);
  flower('der', 11.75, 3.75, 0.24, X1, 0xe8762c, 0xf6d25a);
  flower('der', 13.05, 3.75, 0.24, X1, 0xe8762c, 0xf6d25a);
  flower('der', 11.25, 3.45, 0.2, X1, 0xd2342e, 0xffffff);
  flower('der', 13.55, 3.45, 0.2, X1, 0xd2342e, 0xffffff);
  cuad([X1 + 0.02, 3.7, 11.5], [X1 + 0.02, 3.95, 11.55], [X1 + 0.02, 4.3, 10.6], [X1 + 0.02, 3.95, 10.75], 'liso', 0x2f49b0);
  cuad([X1 + 0.02, 3.7, 13.3], [X1 + 0.02, 3.95, 13.25], [X1 + 0.02, 4.3, 14.2], [X1 + 0.02, 3.95, 14.05], 'liso', 0x2f49b0);
  // ground-floor can
  pano('der', 11.55, 13.05, 0.7, 2.35, X1 + 0.015, 'liso', 0xa82a28);
  flower('der', 11.35, 0.95, 0.32, X1, 0x2f49b0, 0xf0b02a);
  flower('der', 13.25, 0.95, 0.32, X1, 0x2f49b0, 0xf0b02a);
  flower('der', 11.2, 1.5, 0.26, X1, 0xe8762c, 0xd2342e);
  flower('der', 13.4, 1.5, 0.26, X1, 0xe8762c, 0xd2342e);
  skull('der', 12.3, 1.6, 0.95, X1, WHITE);
  smirnoff('der', 11.6, 13.0, 2.2, 2.5, X1);

  // ---- eaves, fascia and roof ----
  const EX = 19.55, EZ = -0.6;
  caja(X0, EX, 5.82, 6.02, EZ, ZT, 'liso', DARK);
  caja(X0, EX - 0.06, 5.66, 5.82, EZ + 0.06, ZT - 0.02, 'liso', 0xe9b31f);
  cuad([X0, 5.66, EZ + 0.06], [EX - 0.06, 5.66, EZ + 0.06], [EX - 0.06, 5.66, REC], [X0, 5.66, REC], 'liso', 0x6b5a34);
  cuad([X1, 5.66, REC], [EX - 0.06, 5.66, REC], [EX - 0.06, 5.66, ZT - 0.02], [X1, 5.66, ZT - 0.02], 'liso', 0x6b5a34);
  techo(X0 + 0.05, EX - 0.2, EZ + 0.2, ZT - 0.05, 6.035, 'concreto', 0x6d6e6e);
  // dark rear end wall above the annex
  pano('fondo', X0, X1, 4.5, 5.66, ZT + 0.012, 'liso', GREY);

  // roof sign boxes, front
  const SC = 0xdc4a3a;
  caja(X0, 13.95, 6.02, 6.76, EZ, EZ + 0.2, 'liso', SC);
  caja(15.75, EX, 6.02, 6.76, EZ, EZ + 0.2, 'liso', SC);
  caja(13.95, 15.75, 6.02, 6.7, EZ + 0.08, EZ + 0.25, 'liso', GREY);
  caja(14.05, 15.65, 6.04, 6.8, EZ - 0.08, EZ + 0.1, 'liso', 0xe0a02c);
  aviso('frente', 14.13, 15.57, 6.12, 6.72, EZ - 0.095, 'OXXO', { fondo: 0xd2232a, tinta: 0xffffff });
  smirnoff('frente', 11.9, 13.4, 6.22, 6.57, EZ);
  flower('frente', 10.6, 6.36, 0.24, EZ, 0x2f49b0, 0xf0b02a);
  flower('frente', 11.4, 6.36, 0.24, EZ, 0x2f49b0, 0xf0b02a);
  skull('frente', 11.0, 6.44, 0.5, EZ, WHITE);
  aviso('frente', 16.85, 18.45, 6.12, 6.68, EZ - 0.02, 'HOLA SPICY', { fondo: SC, tinta: 0xffffff });
  flower('frente', 16.2, 6.38, 0.22, EZ, 0x2f49b0, 0xf6d25a);
  flower('frente', 16.6, 6.36, 0.18, EZ, 0xb5202a, 0xffffff);
  flower('frente', 18.7, 6.36, 0.18, EZ, 0xb5202a, 0xffffff);
  flower('frente', 19.1, 6.38, 0.22, EZ, 0x2f49b0, 0xf6d25a);
  // roof sign boxes, right side
  caja(EX - 0.2, EX, 6.02, 6.76, EZ, 6.1, 'liso', SC);
  caja(EX - 0.25, EX - 0.08, 6.02, 6.7, 6.1, 7.95, 'liso', GREY);
  caja(EX - 0.12, EX + 0.05, 6.04, 6.8, 6.2, 7.85, 'liso', 0xe0a02c);
  aviso('der', 6.28, 7.77, 6.12, 6.72, EX + 0.065, 'OXXO', { fondo: 0xd2232a, tinta: 0xffffff });
  caja(EX - 0.2, EX, 6.02, 6.78, 7.95, ZT - 0.05, 'liso', SC);
  smirnoff('der', 0.0, 1.6, 6.2, 6.55, EX);
  aviso('der', 2.1, 5.4, 6.14, 6.64, EX + 0.02, 'MEZCLADOS SOMOS MÁS', { fondo: SC, tinta: 0xffffff });
  smirnoff('der', 8.35, 9.6, 6.38, 6.66, EX);
  aviso('der', 8.4, 9.55, 6.08, 6.3, EX + 0.02, 'SPICY TAMARIND', { fondo: SC, tinta: 0xffffff });

  // curved grey roof set back over the annex
  const V1 = 17.9, nv = 8;
  const vy = t => 4.55 + 0.95 * Math.sqrt(Math.max(0, 1 - Math.pow(2 * t - 1, 2) * 0.85));
  for (let i = 0; i < nv; i++) {
    const t0 = i / nv, t1 = (i + 1) / nv;
    const z0 = ZT + t0 * 4.6, z1 = ZT + t1 * 4.6;
    cuad([X0, vy(t0), z0], [V1, vy(t0), z0], [V1, vy(t1), z1], [X0, vy(t1), z1], 'metal', 0x6a6c70);
    cuad([V1, 4.5, z0], [V1, 4.5, z1], [V1, vy(t1), z1], [V1, vy(t0), z0], 'liso', GREY);
    cuad([X0, 4.5, z0], [X0, 4.5, z1], [X0, vy(t1), z1], [X0, vy(t0), z0], 'liso', GREY);
  }
  pano('fondo', X0, V1, 4.5, vy(1), 14.6, 'liso', GREY);
  techo(V1, X1 - 0.12, ZT, 14.6, 4.515, 'concreto', 0x77787a);

  // small roof equipment
  caja(12.0, 13.1, 6.02, 6.6, 5.5, 6.4, 'metal', 0xa9acac);
  caja(2.2, 3.1, 5.2, 5.75, 8.0, 8.9, 'metal', 0xa9acac);

  // ---------- back: mostly blank party wall with service openings ----------
  ventana('fondo', 1.2, 2.4, 3.6, 4.5, 14.65, { vidrio: 0x5b666b, marco: 0x8d8f90, nx: 2 });
  ventana('fondo', 6.6, 8.0, 3.7, 4.7, 14.65, { vidrio: 0x5b666b, marco: 0x8d8f90, nx: 2 });
  ventana('fondo', 11.5, 13.0, 3.2, 4.0, 14.65, { vidrio: 0x5b666b, marco: 0x8d8f90, nx: 2 });
  pano('fondo', X0, X1, 0, 4.5, 14.665, 'concreto', 0xa49b8c);
}
