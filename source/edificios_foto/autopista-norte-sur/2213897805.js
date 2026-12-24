export const medidas = { ancho: 15.4, fondo: 11.9, alto: 11.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dad8, GRIS = 0x6a6660, GRISOSC = 0x4c4a47, MARRON = 0x4a3a35, MARRON2 = 0x3a2d2a;
  const NEGRO = 0x1a1b1d, PUERTA = 0xa3a7a6, ACERO = 0xd4d7d8, AZUL = 0x4f8fb5, VID = 0x3a4a58;

  // point on a facade plane
  const P = (cara, a, y, p) => (cara === 'frente' || cara === 'fondo') ? [a, y, p] : [p, y, a];

  // diagonal lattice screen
  const celosia = (cara, a0, a1, y0, y1, p, paso, color, g) => {
    const nx = Math.max(1, Math.round((a1 - a0) / paso)), ny = Math.max(1, Math.round((y1 - y0) / paso));
    const w = (a1 - a0) / nx, h = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const a = a0 + i * w, y = y0 + j * h;
      cuad(P(cara, a, y, p), P(cara, a + g, y, p), P(cara, a + w, y + h, p), P(cara, a + w - g, y + h, p), 'metal', color);
      cuad(P(cara, a + w - g, y, p), P(cara, a + w, y, p), P(cara, a + g, y + h, p), P(cara, a, y + h, p), 'metal', color);
    }
  };
  // round sign
  const disco = (cx, cy, r, z, color) => {
    const n = 12, q = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], q(k), q(k + 1), q(k + 2), 'liso', color);
  };

  // ==================== 1. WHITE BUILDING (SELTA) ====================
  const wx0 = 0.2, wx1 = 5.2, wz = 11.1;
  caja(wx0, wx1, 0, 3.7, 0.2, wz, 'concreto', 0xbfc0bd);
  caja(wx0, wx1, 3.7, 6.75, 0, wz, 'concreto', BLANCO);
  caja(wx0, 0.42, 0, 3.7, 0, 0.2, 'liso', 0xc8c9c6);
  caja(4.95, wx1, 0, 3.7, 0, 0.2, 'liso', 0x77766f);
  caja(0.42, 4.95, 3.42, 3.7, 0, 0.2, 'liso', 0x8b8d8a);
  // garage door, four leaves
  rejilla(0.44, 4.93, 0.05, 3.4, 4, 1, (a0, a1, y0, y1) => {
    caja(a0 + 0.015, a1 - 0.015, y0, y1, 0.11, 0.2, 'metal', PUERTA);
    pano('frente', a0 + 0.17, a1 - 0.17, 2.5, 3.25, 0.1, 'vidrio', 0x20242a);
    celosia('frente', a0 + 0.17, a1 - 0.17, 2.5, 3.25, 0.085, 0.25, 0x111214, 0.035);
    for (let k = 0; k < 6; k++) {
      const x = a0 + 0.13 + k * (a1 - a0 - 0.32) / 5;
      pano('frente', x, x + 0.06, 0.2, 1.2, 0.1, 'metal', 0x858a89);
      pano('frente', x, x + 0.06, 1.42, 2.36, 0.1, 'metal', 0x858a89);
    }
    pano('frente', a0 + 0.04, a1 - 0.04, 1.28, 1.34, 0.1, 'metal', 0xbcc0bf);
  }, { margenX: 0, margenY: 0 });
  caja(2.82, 2.92, 1.25, 1.5, 0.06, 0.11, 'metal', 0x6c6f6f);
  aviso('frente', 1.92, 2.5, 1.95, 2.5, 0.07, 'PROHIBIDO PARQUEAR', { fondo: 0xf2f2f2, tinta: 0x1a1a1a });
  // chamfered projecting upper floor
  const pl = [[0.2, 0], [1.05, -0.9], [4.6, -0.9], [5.2, 0]];
  for (let i = 0; i < 3; i++) {
    const a = pl[i], b = pl[i + 1];
    cuad([a[0], 3.7, a[1]], [b[0], 3.7, b[1]], [b[0], 6.75, b[1]], [a[0], 6.75, a[1]], 'concreto', BLANCO);
    // cornice
    cuad([a[0], 6.65, a[1] - 0.05], [b[0], 6.65, b[1] - 0.05], [b[0], 6.95, b[1] - 0.05], [a[0], 6.95, a[1] - 0.05], 'liso', 0xe6e7e5);
  }
  cuad([0.2, 3.7, 0], [1.05, 3.7, -0.9], [4.6, 3.7, -0.9], [5.2, 3.7, 0], 'concreto', 0x6f706d);
  cuad([0.2, 6.95, -0.05], [1.05, 6.95, -0.95], [4.6, 6.95, -0.95], [5.2, 6.95, -0.05], 'metal', 0xaeb1b0);
  caja(wx0, wx1, 6.75, 6.95, -0.05, wz, 'metal', 0x9b9e9d);
  // upper window: narrow side lights, two large central panes
  ventana('frente', 1.15, 1.67, 5.35, 6.2, -0.9, { vidrio: 0x7d929c, marco: 0xe8eaea });
  ventana('frente', 1.15, 1.67, 4.45, 5.35, -0.9, { vidrio: AZUL, marco: 0xe8eaea });
  ventana('frente', 1.67, 3.98, 4.45, 6.2, -0.9, { vidrio: 0x8fb0be, marco: 0xe8eaea, nx: 2 });
  ventana('frente', 3.98, 4.5, 5.35, 6.2, -0.9, { vidrio: 0x7d929c, marco: 0xe8eaea });
  ventana('frente', 3.98, 4.5, 4.45, 5.35, -0.9, { vidrio: AZUL, marco: 0xe8eaea });
  aviso('frente', 1.95, 3.7, 5.28, 5.6, -0.98, 'SELTA', { fondo: 0x8fb0be, tinta: 0x15303a });
  aviso('frente', 1.8, 3.85, 4.58, 5.05, -0.98, 'INGENIERÍA HIDRÁULICA', { fondo: 0x4f9cc8, tinta: 0x15242e });
  disco(2.82, 5.78, 0.19, -0.98, 0x27382f);
  disco(2.82, 5.78, 0.09, -0.99, 0x8aa648);
  caja(1.05, 4.6, 4.32, 4.44, -1.03, -0.9, 'liso', 0xe9eae8);
  caja(1.08, 4.57, 3.74, 4.28, -1.0, -0.9, 'liso', 0xdcdcd4);
  aviso('frente', 1.12, 2.85, 3.78, 4.24, -1.02, 'SELTA Ingeniería Hidráulica', { fondo: 0xdedfd6, tinta: 0x1d3a35 });
  aviso('frente', 2.88, 4.53, 3.78, 4.24, -1.02, 'Mantenimiento de bombas · Limpieza de tanques', { fondo: 0xd2d0c4, tinta: 0x2a2523 });
  for (const x of [1.75, 3.75]) {
    caja(x, x + 0.28, 6.38, 6.54, -1.08, -0.9, 'metal', NEGRO);
  }

  // ==================== 2. GREY BUILDING (SPORT N' LINE) ====================
  const gx0 = 5.2, gx1 = 9.6, gz = 10.8;
  caja(gx0, gx1, 0, 3.8, 0.7, gz, 'concreto', GRISOSC);
  caja(gx0, gx1, 3.8, 8.1, 0, gz, 'concreto', GRIS);
  caja(gx0, 5.4, 0, 3.8, 0, 0.7, 'concreto', GRISOSC);
  caja(8.95, gx1, 0, 3.8, 0, 0.7, 'concreto', GRIS);
  // moto shop
  ventana('frente', 5.45, 7.75, 0.1, 2.35, 0.7, { vidrio: 0x23272b, marco: NEGRO, nx: 3 });
  ventana('frente', 5.45, 7.75, 2.85, 3.5, 0.7, { vidrio: 0x1c1f22, marco: NEGRO, nx: 4 });
  caja(5.95, 7.7, 2.36, 2.84, 0.5, 0.7, 'liso', 0xc92a25);
  aviso('frente', 5.95, 6.45, 2.38, 2.82, 0.48, 'HERO', { fondo: 0xf0f0f0, tinta: 0xc92a25 });
  aviso('frente', 6.46, 7.7, 2.38, 2.82, 0.48, 'MOTO NORTE', { fondo: 0xc92a25, tinta: 0xffffff });
  caja(5.41, 5.47, 1.9, 3.1, -0.3, 0.7, 'liso', 0x8a4a2c);
  // ribbed shutter
  caja(7.8, 8.95, 0, 3.5, 0.5, 0.7, 'metal', 0x9da0a0);
  for (let k = 0; k < 14; k++) pano('frente', 7.86, 8.89, 0.15 + k * 0.24, 0.2 + k * 0.24, 0.48, 'metal', 0x747878);
  // Moto Norte sign
  caja(6.45, 8.95, 3.0, 3.9, -0.62, 0, 'liso', 0xa51f1d);
  aviso('frente', 6.45, 8.95, 3.18, 3.9, -0.64, 'moto norte', { fondo: 0xb3201e, tinta: 0xffffff });
  aviso('frente', 6.45, 8.95, 3.0, 3.18, -0.64, 'REPUESTOS Y ACCESORIOS', { fondo: 0xe8c229, tinta: 0x9b1a18 });
  // chamfered bay on second floor
  const bp = [[5.25, 0], [5.95, -0.75], [9.05, -0.75], [9.58, 0]];
  for (let i = 0; i < 3; i++) {
    const a = bp[i], b = bp[i + 1];
    cuad([a[0], 3.9, a[1]], [b[0], 3.9, b[1]], [b[0], 7.0, b[1]], [a[0], 7.0, a[1]], 'concreto', i === 1 ? GRIS : 0x5d5a55);
  }
  cuad([5.25, 3.9, 0], [5.95, 3.9, -0.75], [9.05, 3.9, -0.75], [9.58, 3.9, 0], 'concreto', 0x45433f);
  ventana('frente', 6.05, 8.95, 4.2, 6.5, -0.75, { vidrio: 0x17191b, marco: 0x0e0f10, grosor: 0.09, saliente: 0.1 });
  ventana('frente', 6.12, 6.42, 4.3, 6.4, -0.78, { vidrio: 0x22282c, marco: 0x0e0f10, grosor: 0.04 });
  ventana('frente', 8.58, 8.88, 4.3, 6.4, -0.78, { vidrio: 0x22282c, marco: 0x0e0f10, grosor: 0.04 });
  aviso('frente', 6.5, 7.45, 5.95, 6.35, -0.87, "SPORT N' LINE", { fondo: 0x17191b, tinta: 0xc9d8a0 });
  aviso('frente', 7.6, 8.52, 5.75, 6.3, -0.87, "SPORT N' LINE", { fondo: 0x17191b, tinta: 0x9ed02c });
  aviso('frente', 6.55, 7.4, 4.28, 4.5, -0.87, 'ACCESORIOS', { fondo: 0x17191b, tinta: 0xd6e6b0 });
  for (let k = 0; k < 4; k++) {
    const y = 4.65 + k * 0.32, d = k % 2 ? 0.12 : -0.12;
    cuad([6.75, y, -0.87], [7.2, y - d * 0.4, -0.87], [7.2, y + 0.18 - d * 0.4, -0.87], [6.75, y + 0.18, -0.87], 'liso', 0xb9cf8a);
  }
  cuad([7.55, 4.4, -0.87], [8.5, 4.4, -0.87], [8.5, 5.0, -0.87], [7.55, 4.65, -0.87], 'liso', 0x6f9d25);
  cuad([7.6, 5.1, -0.87], [8.5, 5.25, -0.87], [8.5, 5.45, -0.87], [7.6, 5.2, -0.87], 'liso', 0x4d6f20);
  // overhanging parapet
  caja(gx0 + 0.02, gx1, 6.95, 8.1, -0.95, 0, 'concreto', 0x716c64);
  aviso('frente', 6.45, 8.95, 7.05, 7.42, -0.98, "SPORT N' LINE", { fondo: 0x716c64, tinta: 0xc3202a });
  // glazed terrace
  caja(5.28, 9.54, 8.1, 9.95, -0.87, 2.3, 'vidrio', VID);
  caja(5.22, 9.6, 9.95, 10.07, -0.95, 2.3, 'metal', 0x25272a);
  ventana('frente', 6.1, 8.75, 8.1, 9.95, -0.87, { vidrio: 0x8fa3b0, marco: NEGRO, nx: 4, ny: 1 });
  pano('frente', 6.1, 8.75, 9.12, 9.17, -0.94, 'metal', NEGRO);
  ventana('frente', 6.1, 8.75, 7.52, 8.1, -0.95, { vidrio: 0x36444f, marco: NEGRO, nx: 4 });
  celosia('frente', 5.3, 6.08, 8.12, 9.93, -0.9, 0.2, 0x17191c, 0.055);
  celosia('frente', 8.77, 9.52, 8.12, 9.93, -0.9, 0.2, 0x17191c, 0.055);
  celosia('izq', -0.85, 0.7, 8.12, 9.93, 5.25, 0.22, 0x17191c, 0.055);
  celosia('der', -0.85, 0.7, 8.12, 9.93, 9.57, 0.22, 0x17191c, 0.055);
  ventana('izq', 0.75, 2.2, 8.12, 9.93, 5.28, { vidrio: 0x3d4d5b, marco: NEGRO, nx: 2 });
  ventana('der', 0.75, 2.2, 8.12, 9.93, 9.54, { vidrio: 0x3d4d5b, marco: NEGRO, nx: 2 });
  for (const x of [5.22, 6.05, 8.73, 9.5]) caja(x, x + 0.08, 8.1, 9.95, -0.95, -0.87, 'metal', NEGRO);
  caja(5.2, 5.3, 9.93, 10.1, -0.95, 2.3, 'liso', 0xd5d6d3);
  caja(5.2, 5.28, 8.1, 9.95, 0.68, 0.78, 'liso', 0xd5d6d3);
  // set-back top storey with sloping roof
  const tz = 2.3, mz = 6.6, T0 = 11.7, T1 = 11.25, T2 = 10.3;
  caja(gx0, gx1, 8.1, 10.3, tz, gz, 'concreto', 0x65635f);
  pano('frente', gx0, gx1, 10.3, T0, tz, 'concreto', 0x5a5855);
  for (const x of [gx0, gx1]) {
    cuad([x, 10.3, tz], [x, 10.3, mz], [x, T1, mz], [x, T0, tz], 'concreto', 0x65635f);
    cuad([x, 10.3, mz], [x, 10.3, gz], [x, T2, gz], [x, T1, mz], 'concreto', 0x65635f);
    // dark roof fascia
    const e = x === gx0 ? x - 0.02 : x + 0.02;
    cuad([e, T0 - 0.1, tz - 0.3], [e, T1 - 0.12, mz], [e, T1 + 0.05, mz], [e, T0 + 0.08, tz - 0.3], 'metal', 0x303234);
    cuad([e, T1 - 0.12, mz], [e, T2 - 0.12, gz], [e, T2 + 0.05, gz], [e, T1 + 0.05, mz], 'metal', 0x303234);
  }
  cuad([gx0, T0 + 0.08, tz - 0.3], [gx1, T0 + 0.08, tz - 0.3], [gx1, T1 + 0.05, mz], [gx0, T1 + 0.05, mz], 'metal', 0x74777a);
  cuad([gx0, T1 + 0.05, mz], [gx1, T1 + 0.05, mz], [gx1, T2 + 0.05, gz], [gx0, T2 + 0.05, gz], 'metal', 0x74777a);
  caja(gx0, gx1, T0 - 0.1, T0 + 0.08, tz - 0.32, tz, 'metal', 0x303234);
  ventana('frente', 5.35, 7.35, 10.12, 11.5, tz, { vidrio: 0x4a78a8, marco: NEGRO, nx: 2 });
  ventana('frente', 7.45, 9.45, 10.12, 11.5, tz, { vidrio: 0x3b5570, marco: NEGRO, nx: 2 });
  // faint panels on the exposed left wall
  for (let k = 0; k < 6; k++) for (let j = 0; j < 2; j++)
    pano('izq', 2.9 + k * 1.25, 3.65 + k * 1.25, 7.5 + j * 1.35, 8.6 + j * 1.35, gx0 - 0.015, 'concreto', 0x706d68);

  // ==================== 3. BROWN BUILDING ====================
  const bx0 = 9.6, bx1 = 15.3, bz = 10.95, fz = -0.35;
  caja(bx0, bx1, 0, 3.75, 0.7, bz, 'concreto', 0x4b4643);
  caja(bx0, bx1, 3.75, 7.0, fz, bz, 'liso', MARRON);
  for (const c of [[9.6, 9.8], [11.0, 11.2], [12.75, 13.05], [14.85, 15.3]])
    caja(c[0], c[1], 0, 3.75, -0.05, 0.7, 'liso', MARRON2);
  // shop 1: light shutter
  caja(9.8, 11.0, 0, 2.7, 0.5, 0.7, 'metal', 0xb4b7b6);
  for (let k = 0; k < 11; k++) pano('frente', 9.85, 10.95, 0.12 + k * 0.23, 0.16 + k * 0.23, 0.48, 'metal', 0x858988);
  // shop 2 and 3: open dark fronts
  ventana('frente', 11.2, 12.75, 0.05, 2.7, 0.7, { vidrio: 0x24211f, marco: 0x2b2624, nx: 2 });
  ventana('frente', 13.05, 14.85, 0.05, 2.9, 0.7, { vidrio: 0x1d1c1c, marco: 0x2b2624, nx: 3 });
  caja(9.8, 12.75, 2.7, 3.6, 0.0, 0.7, 'liso', 0x3b2c27);
  aviso('frente', 10.3, 12.4, 2.78, 3.42, -0.03, 'LUJOS Y ACCESORIOS', { fondo: 0x2a2020, tinta: 0xd9cfc4 });
  aviso('frente', 11.3, 12.6, 2.4, 2.68, 0.6, 'INTERCC', { fondo: 0x151515, tinta: 0x3fdc6a });
  caja(13.05, 14.85, 2.95, 3.75, 0.1, 0.7, 'liso', 0x2c2423);
  caja(12.05, 12.65, 3.55, 3.75, -0.42, 0, 'metal', NEGRO);
  disco(12.35, 3.65, 0.42, -0.46, 0xe6e6e6);
  disco(12.35, 3.65, 0.36, -0.48, 0x241a1c);
  aviso('frente', 12.08, 12.62, 3.53, 3.75, -0.5, 'intercc', { fondo: 0x241a1c, tinta: 0xe2404a });
  // Pintutec sign
  caja(13.3, 14.9, 3.2, 4.15, -0.55, fz, 'liso', 0xcfc55a);
  caja(13.3, 14.9, 3.2, 3.75, fz, 0.1, 'liso', 0x8f8944);
  aviso('frente', 13.3, 14.9, 3.72, 4.15, -0.57, 'PINTUTEC', { fondo: 0xd8d06a, tinta: 0x23251c });
  aviso('frente', 13.3, 14.9, 3.2, 3.72, -0.57, 'PINTURAS PLÁSTICOS Y TUBOS', { fondo: 0xd8d06a, tinta: 0x3a3a26 });
  // second-floor shop window
  ventana('frente', 10.35, 14.55, 4.2, 6.4, fz, { vidrio: 0x74858a, marco: 0x2c2523, nx: 4, grosor: 0.06 });
  aviso('frente', 12.65, 13.4, 5.35, 6.05, fz - 0.09, 'SE ARRIENDA', { fondo: 0xf0eeee, tinta: 0xc22a2a });
  // horizontal cladding joints
  for (let k = 0; k < 14; k++) {
    const y = 3.95 + k * 0.23;
    pano('frente', 9.62, 10.3, y, y + 0.03, fz - 0.015, 'liso', 0x2b211f);
    pano('frente', 14.62, 15.28, y, y + 0.03, fz - 0.015, 'liso', 0x2b211f);
  }
  for (let k = 0; k < 3; k++)
    pano('frente', 10.3, 14.62, 6.5 + k * 0.17, 6.52 + k * 0.17, fz - 0.015, 'liso', 0x2b211f);
  // taller corner pilaster and terrace
  caja(14.62, bx1, 7.0, 7.65, fz, 0.35, 'liso', MARRON2);
  techo(bx0, bx1, 0, 6.2, 7.015, 'concreto', 0x77736d);
  baranda('frente', 9.7, 14.62, 7.0, fz + 0.08, { alto: 0.95, color: ACERO, vidrio: 0xa9bcc0 });
  baranda('der', 0.35, 6.2, 7.0, bx1 - 0.08, { alto: 0.95, color: ACERO, cada: 0.3 });
  // rear room on the terrace
  caja(bx0, bx1, 7.0, 9.05, 6.2, bz, 'concreto', 0x5b5957);
  techo(bx0, bx1, 6.2, bz, 9.07, 'metal', 0x85888a);
  ventana('frente', 10.1, 12.4, 7.2, 8.7, 6.2, { vidrio: 0x34536f, marco: NEGRO, nx: 3 });
  ventana('frente', 12.8, 14.8, 7.05, 8.8, 6.2, { vidrio: 0x2f3a44, marco: NEGRO, nx: 2 });
  // sloping translucent canopy on white steel frame
  const cz0 = -1.3, cz1 = 6.3, cy0 = 9.75, cy1 = 9.05;
  const cy = z => cy0 + (cy1 - cy0) * (z - cz0) / (cz1 - cz0);
  cuad([9.65, cy0, cz0], [bx1, cy0, cz0], [bx1, cy1, cz1], [9.65, cy1, cz1], 'liso', 0xb9c0c2);
  for (let i = 0; i <= 8; i++) {
    const x = 9.65 + i * (bx1 - 9.65 - 0.07) / 8;
    for (const d of [0.03, -0.1])
      cuad([x, cy0 + d, cz0], [x + 0.07, cy0 + d, cz0], [x + 0.07, cy1 + d, cz1], [x, cy1 + d, cz1], 'metal', 0xe2e4e4);
    cuad([x, cy0 - 0.1, cz0], [x, cy0 + 0.03, cz0], [x, cy1 + 0.03, cz1], [x, cy1 - 0.1, cz1], 'metal', 0xd2d5d5);
  }
  for (let k = 0; k < 6; k++) {
    const z = cz0 + k * 1.48;
    caja(9.65, bx1, cy(z) - 0.13, cy(z) + 0.02, z, z + 0.07, 'metal', 0xdfe2e2);
  }
  caja(9.65, bx1, cy0 - 0.14, cy0 + 0.05, cz0 - 0.04, cz0 + 0.04, 'metal', 0xeceeee);
  for (const x of [9.75, 12.4, 15.15]) {
    caja(x, x + 0.1, 7.0, cy(0) - 0.02, 0, 0.1, 'metal', ACERO);
    caja(x, x + 0.1, 7.0, cy(3.2) - 0.02, 3.2, 3.3, 'metal', ACERO);
  }
  caja(9.7, 15.25, 8.95, 9.05, 0, 0.1, 'metal', ACERO);

  // ==================== REAR FACADES ====================
  ventana('fondo', 1.0, 2.4, 4.6, 5.9, wz, { vidrio: 0x5b6d78, marco: 0xd8dada, nx: 2 });
  ventana('fondo', 3.1, 4.5, 4.6, 5.9, wz, { vidrio: 0x5b6d78, marco: 0xd8dada, nx: 2 });
  for (const y of [4.7, 8.5])
    ventana('fondo', 6.2, 8.6, y, y + 1.3, gz, { vidrio: 0x44525e, marco: NEGRO, nx: 3 });
  ventana('fondo', 10.4, 12.2, 4.7, 6.0, bz, { vidrio: 0x4c5a62, marco: 0x2c2523, nx: 2 });
  ventana('fondo', 12.8, 14.6, 4.7, 6.0, bz, { vidrio: 0x4c5a62, marco: 0x2c2523, nx: 2 });
  ventana('fondo', 11.5, 13.5, 7.5, 8.6, bz, { vidrio: 0x4c5a62, marco: 0x2c2523, nx: 2 });
}
