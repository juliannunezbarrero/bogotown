export const medidas = { ancho: 12, fondo: 23.7, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9f8464, BR2 = 0x8a7054, DK = 0x2b2623, WH = 0xd2d0ca, ROOF = 0x3b3d3e;
  const L = 0.05, R = 11.55, F = 0.5, TOP = 11.4, B = 23.4;
  const soffit = (x0, x1, y, z0, z1, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- Massing (light well on the left side) ----------
  caja(L, R, 0, TOP, F, 6.55, 'ladrillo', BR);
  caja(3.25, R, 0, TOP, 6.55, 8.95, 'ladrillo', BR);
  caja(L + 0.1, R, 0, TOP, 8.95, B, 'ladrillo', BR);

  // ---------- Front brick skin with real recesses ----------
  const SK = 2.7;
  const tops = [5.1, 7.7, 10.3];
  const cols = [
    { a: 1.0, b: 2.7, d: 0.2, o: tops.map(t => [t - 0.62, t]) },
    { a: 3.75, b: 5.35, d: 0.48, o: [[3.75, 5.15], [5.85, 7.75], [8.45, 10.35]] },
    { a: 5.9, b: 6.42, d: 0.48, o: tops.map(t => [t - 1.4, t + 0.05]) },
    { a: 7.5, b: 11.25, d: 0.25, o: tops.map(t => [t - 1.4, t]) }
  ];
  let px = L;
  for (const c of cols) {
    caja(px, c.a, SK, TOP, 0, F, 'ladrillo', BR);
    let y = SK;
    for (const [o0, o1] of c.o) {
      caja(c.a, c.b, y, o0, 0, F, 'ladrillo', BR);
      if (c.d < 0.4) caja(c.a, c.b, o0, o1, c.d, F, 'liso', DK);
      soffit(c.a, c.b, o1 - 0.005, 0, F, 'liso', BR2);
      y = o1;
    }
    caja(c.a, c.b, y, TOP, 0, F, 'ladrillo', BR);
    px = c.b;
  }
  caja(px, R, SK, TOP, 0, F, 'ladrillo', BR);
  soffit(L, R, SK, 0, F, 'concreto', 0x6b655d);

  // ---------- Front windows ----------
  for (let f = 0; f < 3; f++) {
    const t = tops[f];
    // small horizontal windows
    ventana('frente', 1.03, 2.67, t - 0.6, t - 0.02, 0.19, { vidrio: 0x4b5256, marco: DK, nx: 3, ny: 1 });
    // deep recessed column
    if (f === 0) {
      ventana('frente', 3.78, 5.32, 3.78, 5.12, 0.47, { vidrio: 0x45494a, marco: DK, nx: 2, ny: 1 });
      baranda('frente', 3.78, 5.32, 3.75, 0.3, { alto: 1.37, color: 0xa5a19a, cada: 0.17 });
    } else {
      const b = cols[1].o[f][0];
      ventana('frente', 3.78, 5.32, b + 0.8, b + 1.88, 0.47, { vidrio: f === 2 ? 0x8292a4 : 0x596467, marco: 0x4a3024, nx: 2, ny: 1 });
      caja(3.75, 5.35, b + 0.48, b + 0.8, 0.22, F, 'liso', WH);
      ventana('frente', 3.78, 5.32, b + 0.03, b + 0.47, 0.45, { vidrio: 0x687074, marco: WH, nx: 3, ny: 1 });
    }
    // narrow slot
    ventana('frente', 5.92, 6.4, t - 1.37, t + 0.02, 0.47, { vidrio: 0x3f484e, marco: DK, nx: 1, ny: 2 });
    // wide right-hand windows
    const g = f === 0 ? 0x40433f : (f === 1 ? 0xa39daa : 0xb5b3b2);
    ventana('frente', 7.53, 8.85, t - 1.37, t - 0.03, 0.24, { vidrio: g, marco: 0x40291f, nx: 2, ny: 1 });
    caja(8.85, 9.07, t - 1.4, t, 0.08, 0.25, 'liso', f === 0 ? 0x4a413a : WH);
    ventana('frente', 9.07, 11.22, t - 1.37, t - 0.03, 0.24, { vidrio: g, marco: 0x40291f, nx: 4, ny: 1 });
    if (f === 0) baranda('frente', 7.53, 11.22, t - 1.4, 0.06, { alto: 1.36, color: 0x8a8780, cada: 0.17 });
    // brick sill course
    caja(7.45, 11.3, t - 1.48, t - 1.4, -0.03, 0.05, 'ladrillo', BR2);
  }

  // satellite dish by the slot
  caja(6.44, 6.5, 6.75, 6.81, -0.3, 0, 'metal', 0x777777);
  cuad([6.1, 6.6, -0.3], [6.8, 6.6, -0.3], [6.72, 7.03, -0.2], [6.18, 7.03, -0.2], 'liso', 0x5c86ac);

  // cream drain pipe, diagonal and then vertical
  const PI = 0xb9a582;
  cuad([6.62, 3.98, -0.07], [7.5, 5.28, -0.07], [7.5, 5.42, -0.07], [6.55, 4.08, -0.07], 'liso', PI);
  cuad([6.55, 4.08, -0.07], [7.5, 5.42, -0.07], [7.5, 5.42, 0], [6.55, 4.08, 0], 'liso', PI);
  caja(6.53, 6.64, 2.2, 4.08, -0.08, 0.02, 'liso', PI);

  // ---------- Ground floor ----------
  for (const [a, b] of [[L, 0.3], [3.05, 3.25], [6.15, 6.65], [9.0, 9.2], [11.25, R]])
    caja(a, b, 0, SK, 0, F, 'ladrillo', BR2);
  caja(L, R, 0, 0.1, 0.02, F, 'concreto', 0x77736c);
  // left phone-accessory shop
  ventana('frente', 0.32, 1.9, 0.12, 2.6, 0.47, { vidrio: 0x26323d, marco: 0x1d1d1f, nx: 2, ny: 4 });
  ventana('frente', 1.95, 3.03, 0.12, 2.6, 0.47, { vidrio: 0x22262a, marco: 0x1d1d1f, nx: 2, ny: 1 });
  const goods = [0x3d6b99, 0xc9c8c2, 0x8c3a35, 0x5b8fae, 0xd6d2c4, 0x44505c];
  rejilla(0.45, 1.8, 0.35, 1.9, 5, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.4, 'liso', goods[(i * 2 + j * 3) % 6]);
  }, { margenX: 0.05, margenY: 0.08 });
  // second shop with orange poster
  ventana('frente', 3.27, 4.6, 0.12, 2.6, 0.47, { vidrio: 0x2c2723, marco: 0x4a4038, nx: 2, ny: 1 });
  caja(4.65, 6.15, 0.1, SK, 0.38, F, 'liso', 0x4b3527);
  pano('frente', 4.75, 6.02, 0.9, 2.5, 0.37, 'liso', 0xc0672a);
  pano('frente', 4.95, 5.8, 1.15, 1.85, 0.36, 'liso', 0xe0b064);
  // Multiaccesorios shop
  ventana('frente', 6.67, 7.8, 0.12, 2.6, 0.47, { vidrio: 0x343c42, marco: 0x8a8880, nx: 2, ny: 3 });
  ventana('frente', 7.85, 8.98, 0.12, 2.6, 0.47, { vidrio: 0x4b4f50, marco: 0x8a8880, nx: 2, ny: 1 });
  rejilla(6.75, 7.72, 0.3, 1.9, 4, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.4, 'liso', goods[(i + j * 2 + 1) % 6]);
  }, { margenX: 0.05, margenY: 0.08 });
  // restaurant
  ventana('frente', 9.22, 11.23, 0.12, 2.6, 0.47, { vidrio: 0x2b211e, marco: 0x4b2a22, nx: 3, ny: 1 });

  // signs
  aviso('frente', 0.9, 2.9, 2.68, 3.0, -0.03, 'ACCESORIOS', { fondo: 0x171c1b, tinta: 0xd8f0e2 });
  aviso('frente', 3.2, 6.0, 2.66, 3.08, -0.03, '2567131 - 2973', { fondo: 0x4a3929, tinta: 0xd9c79a });
  caja(6.7, 9.0, 2.72, 3.58, -0.1, 0, 'liso', 0x77769c);
  aviso('frente', 6.7, 9.0, 2.72, 3.58, -0.12, 'MULTIACCESORIOS DE LA 80', { fondo: 0x77769c, tinta: 0xf2f0f6 });
  aviso('frente', 9.2, 11.4, 2.5, 3.0, -0.04, 'RESTAURANTE', { fondo: 0xb02a22, tinta: 0xf0d9c8 });

  // awnings
  const toldo = (x0, x1, yb, yf, zf, col, val) => {
    cuad([x0, yb, 0], [x1, yb, 0], [x1, yf, zf], [x0, yf, zf], 'liso', col);
    cuad([x0, yf, zf], [x1, yf, zf], [x1, yf - 0.18, zf], [x0, yf - 0.18, zf], 'liso', val);
    for (const x of [x0 + 0.03, x1 - 0.03])
      cuad([x, yb, 0], [x, yf, zf], [x, yf - 0.06, zf], [x, yb - 0.06, 0], 'metal', 0x55524e);
  };
  toldo(0.1, 6.3, 3.68, 3.12, -1.45, 0x8b867d, 0x726d65);
  toldo(9.1, R, 3.6, 3.1, -1.4, 0x8c3a35, 0xa52a26);

  // ---------- Glazed top storey ----------
  const AT = 12.6, AF = 0.18;
  caja(L + 0.05, R - 0.1, TOP, AT, AF, 6.5, 'liso', 0x6a6f75);
  caja(3.3, R - 0.1, TOP, AT, 6.5, 9.0, 'liso', 0x8b8378);
  caja(L + 0.15, R - 0.1, TOP, AT, 9.0, B - 0.1, 'liso', 0x8b8378);
  caja(L, R, TOP, TOP + 0.08, 0, AF, 'ladrillo', BR2);
  const blues = [0xb3c0c6, 0xa9b8c0, 0xb9c0c4, 0x4a6ca6, 0x7f86ad, 0x8b91b4, 0x8790b0,
    0xb4c4cf, 0x4465a0, 0xa4b6c8, 0x5578ae, 0xb0bdc6, 0x3f5fa8, 0x3a58a0, 0x5472a8];
  rejilla(L + 0.05, R - 0.1, TOP + 0.08, AT - 0.02, 15, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, AF - 0.01, { vidrio: blues[i], marco: 0x5a5f63, grosor: 0.05, saliente: 0.04 });
  }, { margenX: 0, margenY: 0 });
  for (let i = 0; i < 4; i++)
    ventana('der', 0.2 + i * 0.77, 0.97 + i * 0.77, TOP + 0.05, AT - 0.02, R - 0.09,
      { vidrio: blues[(i * 4 + 3) % 15], marco: 0x5a5f63, grosor: 0.05, saliente: 0.04 });
  for (let i = 0; i < 7; i++)
    ventana('der', 16.3 + i, 17.3 + i - 0.02, TOP + 0.05, AT - 0.02, R - 0.09,
      { vidrio: blues[(i * 3 + 1) % 15], marco: 0x5a5f63, grosor: 0.05, saliente: 0.04 });

  // corrugated roof
  caja(L, R + 0.12, AT, AT + 0.1, -0.25, 6.55, 'metal', ROOF);
  soffit(L, R + 0.12, AT, -0.25, 0.2, 'metal', 0x2c2d2e);
  caja(3.25, R, AT, AT + 0.1, 6.55, 8.95, 'metal', ROOF);
  caja(L + 0.1, R + 0.1, AT, AT + 0.1, 8.95, B + 0.05, 'metal', ROOF);
  for (let i = 0; i < 46; i++) {
    const x = L + 0.05 + i * 0.25;
    caja(x, x + 0.11, AT + 0.09, AT + 0.15, -0.27, 6.5, 'metal', 0x4a4c4d);
  }
  for (let i = 0; i < 22; i++) {
    const x = L + 0.2 + i * 0.5;
    caja(x, x + 0.14, AT + 0.09, AT + 0.15, 9.0, B, 'metal', 0x4a4c4d);
  }

  // tall brick wall on the right side, with chimney stack
  caja(9.6, R + 0.01, TOP, 13.4, 3.3, 16.2, 'ladrillo', BR);
  caja(9.55, R + 0.03, 13.4, 13.5, 5.6, 16.25, 'concreto', 0x7a6d5e);
  caja(10.3, R + 0.02, 13.3, 14.1, 3.3, 5.6, 'ladrillo', BR2);
  caja(10.25, R + 0.05, 14.1, 14.2, 3.25, 5.65, 'concreto', 0x75695b);
  for (let i = 0; i < 3; i++)
    pano('der', 3.6 + i * 0.65, 4.0 + i * 0.65, 13.6, 13.95, R + 0.03, 'liso', 0x3a332d);

  // ---------- Right side facade ----------
  const S = R + 0.01;
  const slit = (z0, z1, y0, y1, n) =>
    ventana('der', z0, z1, y0, y1, S, { vidrio: 0x4c5458, marco: 0x4a3a30, nx: n, ny: 1 });
  slit(7.0, 8.1, 11.8, 12.5, 1);
  slit(13.0, 13.8, 11.8, 12.5, 1);
  for (let f = 0; f < 3; f++) {
    const t = tops[f];
    slit(6.9, 7.9, t - 1.35, t, 1);
    slit(11.6, 13.1, t - 1.25, t, 2);
    if (f < 2) slit(16.6, 18.4, t - 1.25, t, 2);
    slit(20.4, 22.0, t - 1.25, t, 2);
  }
  // projecting white bay window
  caja(R, 11.92, 8.2, 8.95, 16.4, 18.6, 'liso', WH);
  caja(R, 11.92, 8.95, 10.35, 16.4, 18.6, 'liso', 0x5a4a40);
  caja(R, 11.96, 10.35, 10.45, 16.35, 18.65, 'liso', 0x5a4a40);
  cuad([R, 8.2, 16.4], [11.92, 8.2, 16.4], [11.92, 8.2, 18.6], [R, 8.2, 18.6], 'liso', 0xaaa8a2);
  ventana('der', 16.45, 18.55, 8.98, 10.32, 11.92, { vidrio: 0x75838b, marco: 0x4a3024, nx: 3, ny: 1 });
  pano('frente', R + 0.04, 11.88, 9.0, 10.3, 16.39, 'vidrio', 0x75838b);

  // side ground floor: graffiti, shutters, red shops
  pano('der', 0.6, 3.0, 0.1, 2.6, S + 0.01, 'liso', 0x4c4a48);
  const graf = [0x7b4f8c, 0x4f8a57, 0xb8586f, 0x4b7ba0, 0xc0a54a];
  rejilla(3.3, 7.8, 0.3, 2.3, 9, 3, (a0, a1, y0, y1, i, j) => {
    pano('der', a0, a1, y0, y1, S + 0.01, 'liso', graf[(i * 2 + j * 3) % 5]);
  }, { margenX: 0.03, margenY: 0.03 });
  ventana('der', 8.6, 11.6, 1.9, 2.9, S, { vidrio: 0x474c4d, marco: 0x5a4a40, nx: 4, ny: 1 });
  caja(R, R + 0.06, 0, 3.3, 12.4, 23.3, 'liso', 0x96322b);
  for (let i = 0; i < 3; i++) {
    const z = 12.8 + i * 3.5;
    ventana('der', z, z + 2.9, 0.1, 2.4, R + 0.06, { vidrio: 0x2d2927, marco: 0x5a2a24, nx: 3, ny: 1 });
    cuad([R + 0.05, 3.1, z - 0.2], [R + 0.05, 3.1, z + 3.1], [11.98, 2.7, z + 3.1], [11.98, 2.7, z - 0.2], 'liso', 0xa8322b);
    cuad([11.98, 2.7, z - 0.2], [11.98, 2.7, z + 3.1], [11.98, 2.52, z + 3.1], [11.98, 2.52, z - 0.2], 'liso', 0x8e2822);
  }
  // security cameras near the corner
  for (const y of [5.35, 7.95])
    caja(R, R + 0.25, y, y + 0.12, 0.25, 0.4, 'liso', 0xdededa);

  // ---------- Light well and back ----------
  for (let f = 0; f < 3; f++) {
    const t = tops[f];
    ventana('izq', 7.0, 8.5, t - 1.2, t, 3.25, { vidrio: 0x566066, marco: DK, nx: 2, ny: 1 });
    for (const [a, b, n] of [[1.0, 3.4, 3], [4.8, 5.8, 1], [7.4, 10.6, 4]])
      ventana('fondo', a, b, t - 1.3, t, B, { vidrio: 0x66737a, marco: 0x40291f, nx: n, ny: 1 });
  }
  ventana('fondo', 0.8, 10.9, TOP + 0.1, AT - 0.05, B - 0.1, { vidrio: 0x7f93ad, marco: 0x5a5f63, nx: 11, ny: 1 });
  caja(4.7, 5.8, 0, 2.2, B - 0.02, B + 0.04, 'metal', 0x4d4a46);
  ventana('fondo', 7.4, 10.6, 1.0, 2.3, B, { vidrio: 0x50585c, marco: DK, nx: 4, ny: 1 });
}
