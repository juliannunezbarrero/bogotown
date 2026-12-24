export const medidas = { ancho: 44.5, fondo: 27.3, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd6cba4, AMAR = 0xd9c577, BLANCO = 0xd9dcdc, GRIS = 0x969b9d;
  const OSC = 0x1d2225, LAD = 0xa8694c, PILAR = 0xcfc6a6;
  const FR = 0.6; // depth of the shopfront recess

  // ---------- main solid volumes ----------
  caja(3.75, 39.8, 0, 4.6, FR, 22.9, 'concreto', 0xa9a28f);
  caja(0.15, 44.3, 0, 4.6, FR, 0.85, 'liso', 0x35383a);

  // ---------- oblique side and back walls, following the lot ----------
  const bx = f => 3.75 + 36.1 * f;
  const bz = f => 27.15 - 4.2 * f;
  const fx = f => 0.12 + 44.26 * f;
  const mx = f => (fx(f) + bx(f)) / 2;
  const mz = f => (0.3 + bz(f)) / 2;
  const EAVE = 4.7, RIDGE = 5.55;
  for (const f of [0, 1]) {
    const c = f === 0 ? 0xc9c6b8 : 0xc7b67c;
    cuad([fx(f), 0, 0.3], [mx(f), 0, mz(f)], [mx(f), RIDGE, mz(f)], [fx(f), EAVE, 0.3], 'concreto', c);
    cuad([mx(f), 0, mz(f)], [bx(f), 0, bz(f)], [bx(f), EAVE, bz(f)], [mx(f), RIDGE, mz(f)], 'ladrillo', LAD);
  }
  cuad([bx(0), 0, bz(0)], [bx(1), 0, bz(1)], [bx(1), EAVE, bz(1)], [bx(0), EAVE, bz(0)], 'ladrillo', LAD);
  // back wall: concrete piers and small high windows
  const atras = (f0, f1, y0, y1, d, mat, col) =>
    cuad([bx(f0), y0, bz(f0) + d], [bx(f1), y0, bz(f1) + d], [bx(f1), y1, bz(f1) + d], [bx(f0), y1, bz(f0) + d], mat, col);
  for (let i = 0; i <= 6; i++) {
    const f = i / 6 * 0.99;
    atras(f, f + 0.01, 0, EAVE, 0.03, 'concreto', 0xa39d90);
    if (i < 6) {
      atras(f + 0.055, f + 0.115, 2.55, 3.75, 0.03, 'metal', 0x5a5d5e);
      atras(f + 0.059, f + 0.111, 2.65, 3.65, 0.06, 'vidrio', 0x4c5a62);
    }
  }
  atras(0, 1, 4.4, EAVE, 0.04, 'concreto', 0xa39d90);

  // ---------- low pitched sheet and tile roofs ----------
  const N = 24;
  const tonos = [0x8f8a82, 0x84807a, 0x93705c, 0x87644f, 0x9b9a96, 0x8f8e8a];
  for (let i = 0; i < N; i++) {
    const f0 = i / N, f1 = (i + 1) / N;
    const c = tonos[(Math.floor(i / 4) % 3) * 2 + i % 2];
    cuad([fx(f0), EAVE, 0.3], [fx(f1), EAVE, 0.3], [mx(f1), RIDGE, mz(f1)], [mx(f0), RIDGE, mz(f0)], 'metal', c);
    cuad([mx(f0), RIDGE, mz(f0)], [mx(f1), RIDGE, mz(f1)], [bx(f1), EAVE, bz(f1)], [bx(f0), EAVE, bz(f0)], 'metal', c);
  }

  // ---------- brick room rising above the roof at the back ----------
  caja(12, 20.5, 4.5, 7.5, 16.5, 22, 'ladrillo', LAD);
  caja(11.85, 20.65, 7.5, 7.7, 16.35, 22.15, 'concreto', 0x9d968a);
  for (const x of [12, 16.1, 20.2]) caja(x, x + 0.3, 5, 7.5, 16.44, 16.5, 'concreto', 0xa39d90);
  ventana('frente', 12.9, 15.5, 5.9, 7.1, 16.5, { vidrio: 0x3f4a50, marco: 0x6c6f70, nx: 4 });
  ventana('frente', 17, 19.6, 5.9, 7.1, 16.5, { vidrio: 0x3f4a50, marco: 0x6c6f70, nx: 4 });
  ventana('der', 18, 20.4, 5.9, 7.1, 20.5, { vidrio: 0x3f4a50, marco: 0x6c6f70, nx: 3 });
  // thin masts fixed behind the parapet
  caja(30.8, 30.87, 4.6, 9.4, 0.6, 0.67, 'metal', 0x777b7d);
  caja(40.2, 40.27, 4.6, 8.8, 0.6, 0.67, 'metal', 0x777b7d);
  caja(36.4, 36.46, 4.6, 7.9, 0.6, 0.66, 'metal', 0x777b7d);

  // ---------- street facade: six painted bays ----------
  const tramos = [
    { a: 0.12, b: 8.7, t: 5.75, c: BLANCO, d: 3.2 },
    { a: 8.7, b: 17.9, t: 5.8, c: CREMA, d: 3.2 },
    { a: 17.9, b: 24.2, t: 5.9, c: CREMA, d: 3.2 },
    { a: 24.2, b: 31.4, t: 6.0, c: 0xd3caa8, d: 3.3 },
    { a: 31.4, b: 35.8, t: 6.0, c: CREMA, d: 3.3 },
    { a: 35.8, b: 44.38, t: 6.1, c: AMAR, d: 3.35 }
  ];
  for (const s of tramos) {
    caja(s.a, s.b, s.d, s.t, 0, FR, 'liso', s.c);
    caja(s.a, s.b, s.t, s.t + 0.1, -0.07, FR + 0.05, 'concreto', 0xb5ad98);
    caja(s.a, s.b, s.d - 0.03, s.d + 0.07, -0.04, 0.1, 'liso', 0xb8b096);
  }

  // piers between the shops, with a darker base
  const pilares = [
    [0.12, 0.55, BLANCO], [4.2, 4.6, BLANCO], [8.45, 8.95, PILAR], [13.1, 13.5, PILAR],
    [17.65, 18.15, PILAR], [23.95, 24.45, PILAR], [31.1, 31.65, PILAR],
    [35.45, 36.1, PILAR], [41.2, 41.55, AMAR], [43.9, 44.38, AMAR]
  ];
  for (const [a, b, c] of pilares) {
    caja(a, b, 0, 3.4, 0, FR, 'liso', c);
    caja(a - 0.02 < 0.1 ? 0.1 : a - 0.02, b + 0.02 > 44.4 ? 44.4 : b + 0.02, 0, 0.45, -0.03, 0.1, 'concreto', 0x8b8579);
    // downpipe-like shadow line on the upper wall
    if (a > 5 && b < 43) pano('frente', b - 0.04, b, 3.45, 5.7, -0.012, 'liso', 0x9b927a);
  }

  // roller shutters: box, ribbed curtain lowered to height h, glass below
  const local = (a, b, d, h, n) => {
    caja(a, b, d - 0.32, d, 0.03, 0.45, 'metal', 0xa7acae);
    if (h < d - 0.32) {
      caja(a, b, h, d - 0.32, 0.18, 0.26, 'metal', GRIS);
      for (let y = h + 0.12; y < d - 0.34; y += 0.16)
        pano('frente', a, b, y, y + 0.035, 0.172, 'metal', 0x757b7e);
      caja(a, b, h, h + 0.07, 0.14, 0.28, 'metal', 0x6b7072);
    }
    for (const x of [a, b - 0.08]) caja(x, x + 0.08, 0, d - 0.32, 0.12, 0.3, 'metal', 0x7d8285);
    if (h > 0.3) {
      ventana('frente', a + 0.08, b - 0.08, 0.08, Math.min(h + 0.05, d - 0.32), 0.52,
        { vidrio: OSC, marco: 0x4a4e50, nx: n, ny: 1 });
      caja(a, b, 0, 0.08, 0.1, FR, 'concreto', 0x8e897f);
    }
  };
  local(0.55, 4.2, 3.2, 2.7, 3);
  local(4.6, 8.45, 3.2, 2.55, 3);
  local(8.95, 13.1, 3.2, 2.6, 3);
  local(13.5, 17.65, 3.2, 0.08, 1);
  local(18.15, 23.95, 3.2, 2.6, 4);
  local(24.45, 31.1, 3.3, 2.35, 4);
  local(31.65, 35.45, 3.3, 2.65, 2);
  local(36.1, 41.2, 3.35, 2.45, 4);
  local(41.55, 43.9, 3.35, 0.9, 1);

  // security grille and counter of the yellow shop
  caja(37.7, 41.2, 0.08, 0.85, 0.32, 0.52, 'liso', 0x7a4a35);
  for (let x = 37.8; x < 41.2; x += 0.3)
    caja(x, x + 0.03, 0.85, 2.45, 0.36, 0.39, 'metal', 0xb9bcbc);
  for (const y of [1.3, 1.85]) caja(37.7, 41.2, y, y + 0.03, 0.35, 0.4, 'metal', 0xb9bcbc);
  // white side panel in the ANDAMIOS shop
  caja(31.65, 32.3, 0.08, 2.98, 0.3, FR, 'liso', 0xd5d5cf);

  // ---------- signs ----------
  const panel = (a, b, y0, y1, c) => caja(a, b, y0, y1, -0.12, 0.02, 'liso', c);
  // white bay: green and yellow signs
  panel(3.6, 8.2, 4.3, 5.05, 0x6f8a35);
  aviso('frente', 3.65, 8.15, 4.62, 5.02, -0.135, 'FRUTAS Y VERDURAS', { fondo: 0xc9b93a, tinta: 0x2f5a2a });
  pano('frente', 3.65, 8.15, 4.34, 4.6, -0.135, 'liso', 0x4f7a35);
  panel(4.8, 7.8, 3.35, 3.95, 0xd8cf3f);
  pano('frente', 4.9, 7.7, 3.42, 3.6, -0.135, 'liso', 0x3f7d3b);

  // coffee billboard
  panel(14.2, 17.75, 3.5, 5.75, 0x1f1a19);
  aviso('frente', 14.3, 17.65, 3.58, 4.1, -0.135, 'CAFÉ', { fondo: 0x1f1a19, tinta: 0xe9e2d2 });
  pano('frente', 15.1, 16.5, 4.45, 5.15, -0.135, 'liso', 0xf0ede6);
  pano('frente', 16.5, 16.85, 4.65, 5.0, -0.135, 'liso', 0xd9d4c8);
  pano('frente', 14.8, 16.9, 4.3, 4.42, -0.135, 'liso', 0xe4dfd4);
  pano('frente', 15.2, 16.4, 5.05, 5.15, -0.14, 'liso', 0x5b3320);

  // red and blue fascia
  panel(18.1, 22.1, 3.4, 4.65, 0xc3262d);
  cuad([18.7, 3.75, -0.135], [21.2, 3.95, -0.135], [21.2, 4.3, -0.135], [18.7, 4.1, -0.135], 'liso', 0xe9c43c);
  panel(22.1, 24.1, 3.4, 4.65, 0x24478f);
  pano('frente', 22.4, 23.8, 4.0, 4.35, -0.135, 'liso', 0xdfe5ec);
  pano('frente', 22.4, 23.8, 3.65, 3.8, -0.135, 'liso', 0xc9d3e2);

  // FRUVER DE LA 121
  panel(25.1, 30.7, 3.55, 5.05, 0xcfdccb);
  aviso('frente', 25.15, 30.65, 4.3, 5.0, -0.135, 'FRUVER DE LA 121', { fondo: 0xd5e2d3, tinta: 0x3f7f5a });
  pano('frente', 25.5, 28.6, 4.08, 4.2, -0.135, 'liso', 0x6c9a79);
  pano('frente', 28.4, 30.6, 3.6, 4.0, -0.135, 'liso', 0x9fbd84);
  pano('frente', 25.2, 28.1, 3.6, 3.85, -0.135, 'liso', 0xb9d0b6);

  // ANDAMIOS billboard, slightly above the parapet
  panel(31.55, 35.65, 3.45, 6.2, 0x23262a);
  aviso('frente', 31.6, 35.6, 5.55, 6.15, -0.135, 'ANDAMIOS', { fondo: 0x1d2124, tinta: 0xf0f0ea });
  pano('frente', 31.6, 35.6, 4.95, 5.55, -0.135, 'liso', 0x3e5230);
  pano('frente', 32.4, 34.7, 5.08, 5.42, -0.14, 'liso', 0x91a83f);
  pano('frente', 31.6, 35.6, 4.15, 4.95, -0.135, 'liso', 0xcfc6cf);
  pano('frente', 31.9, 34.2, 4.4, 4.7, -0.14, 'liso', 0x75507f);
  pano('frente', 31.6, 35.6, 3.5, 4.15, -0.135, 'liso', 0xd99a3c);
  pano('frente', 32, 35.2, 3.7, 3.92, -0.14, 'liso', 0xf0dfb4);

  // weathering strips below the parapet cap
  for (const s of tramos)
    pano('frente', s.a + 0.1, s.b - 0.1, s.t - 0.09, s.t, -0.008, 'liso', 0xaba384);
}
