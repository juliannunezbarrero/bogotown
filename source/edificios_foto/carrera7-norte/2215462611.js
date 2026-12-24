export const medidas = { ancho: 35.1, fondo: 10.9, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CORAL = 0xe8674f, TEAL = 0x5cb5a4, GRIS = 0x4b515b, NEGRO = 0x23262a, BLANCO = 0xf1f0ea;
  const AMAR = 0xd6cf45, NARAN = 0xf26a45, PIEL = 0xc99678;

  // ---------- base slab ----------
  caja(2, 34.9, 0, 0.06, 0.12, 10.6, 'concreto', 0x8f8d86);
  caja(0.05, 2, 0, 0.06, 0.8, 10.6, 'concreto', 0x8f8d86);

  // ---------- main sales building (single storey, dark grey) ----------
  const X0 = 14.5, X1 = 34.3, Z0 = 3.4, Z1 = 10.3, H = 4.6;
  caja(X0, X1, 0, H, Z0, Z1, 'liso', GRIS);
  caja(X0 - 0.1, X1 + 0.1, H - 0.95, H, Z0 - 0.15, Z0, 'liso', 0x565d69);
  caja(X0, X1, H, H + 0.3, Z0 - 0.15, Z0 + 0.1, 'liso', 0x596170);
  caja(X0, X1, H, H + 0.3, Z1 - 0.2, Z1, 'liso', GRIS);
  caja(X0, X0 + 0.2, H, H + 0.3, Z0 + 0.1, Z1 - 0.2, 'liso', GRIS);
  caja(X1 - 0.2, X1, H, H + 0.3, Z0 + 0.1, Z1 - 0.2, 'liso', GRIS);
  techo(X0 + 0.2, X1 - 0.2, Z0 + 0.1, Z1 - 0.2, H + 0.03, 'metal', 0x9a9fa3);
  for (let x = X0 + 1.4; x < X1 - 0.5; x += 1.5)
    caja(x, x + 0.06, H, H + 0.1, Z0 + 0.1, Z1 - 0.2, 'metal', 0x858b90);
  rejilla(X0 + 0.4, X1 - 0.4, 0.15, 3.3, 8, 1, (a, b, c, d, i) => {
    ventana('frente', a, b, i === 3 ? 0.07 : c, d, Z0, {vidrio: 0x31424c, marco: NEGRO, nx: 2, ny: 1});
  }, {margenX: 0.12, margenY: 0.05});
  rejilla(X0 + 1, X1 - 1, 1.5, 2.7, 6, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, Z1, {vidrio: 0x3a4a52, marco: NEGRO, nx: 2});
  }, {margenX: 0.7, margenY: 0});
  ventana('der', 5, 7, 1.2, 2.8, X1, {vidrio: 0x3a4a52, marco: NEGRO, nx: 2});

  // ---------- link shed with blue roof ----------
  caja(8.9, X0, 0, 3.5, 3.6, 8.6, 'liso', 0xd9d8d0);
  inclinado(8.8, X0, 3.52, 3.3, 4.4, 8.7, 'metal', 0x3c6fc4);
  cuad([8.9, 3.5, 3.6], [8.9, 3.5, 8.6], [8.9, 4.38, 8.6], [8.9, 3.57, 3.6], 'liso', 0xd9d8d0);
  pano('fondo', 8.9, X0, 3.5, 4.38, 8.6, 'liso', 0xd9d8d0);
  for (let x = 9.6; x < X0; x += 0.9)
    inclinado(x, x + 0.06, 3.55, 3.3, 4.43, 8.7, 'metal', 0x2f5aa5);
  ventana('frente', 9.5, 11.5, 0.9, 2.6, 3.6, {vidrio: 0x3f545e, marco: BLANCO, nx: 2});
  ventana('frente', 12, 14, 0.1, 2.7, 3.6, {vidrio: 0x3f545e, marco: BLANCO, nx: 2});

  // ---------- "8 MTS" show-flat module ----------
  caja(4.8, 8.9, 0, 3.6, 2.2, 8.2, 'liso', 0x8b9198);
  caja(4.72, 8.98, 3.0, 3.65, 2.1, 8.25, 'liso', 0xd9b956);
  caja(4.72, 8.98, 3.65, 5.0, 2.1, 2.35, 'liso', CORAL);
  caja(4.72, 4.95, 3.65, 5.0, 2.35, 8.25, 'liso', CORAL);
  caja(8.75, 8.98, 3.65, 5.0, 2.35, 8.25, 'liso', CORAL);
  caja(4.95, 8.75, 3.65, 5.0, 8.05, 8.25, 'liso', CORAL);
  techo(4.95, 8.75, 2.35, 8.05, 3.68, 'metal', 0xa4a8aa);
  aviso('frente', 6.0, 8.6, 3.85, 4.85, 2.06, '8 MTS', {fondo: CORAL, tinta: 0xffffff});
  aviso('frente', 5.3, 8.4, 3.1, 3.55, 2.06, 'APTO MODELO', {fondo: 0xd9b956, tinta: 0x6a3a2a});
  pano('frente', 5.0, 5.85, 3.95, 4.75, 2.06, 'liso', BLANCO);
  pano('frente', 5.35, 5.5, 4.05, 4.4, 2.03, 'liso', CORAL);
  cuad([5.15, 4.35, 2.03], [5.7, 4.35, 2.03], [5.43, 4.66, 2.03], [5.42, 4.66, 2.03], 'liso', CORAL);
  aviso('izq', 3.2, 7.2, 3.85, 4.85, 4.68, '8 MTS', {fondo: CORAL, tinta: 0xffffff});
  ventana('frente', 5.2, 6.4, 0.08, 2.5, 2.2, {vidrio: 0xaebcc2, marco: BLANCO, nx: 2});
  ventana('frente', 6.9, 8.5, 0.9, 2.5, 2.2, {vidrio: 0x4a5e68, marco: BLANCO, nx: 2});
  ventana('izq', 4, 6, 0.9, 2.4, 4.8, {vidrio: 0x4a5e68, marco: BLANCO, nx: 2});

  // ---------- printed hoarding along the street ----------
  const MH = 3.35, MP = 0.14;
  caja(7.0, 34.95, 0, MH, MP, 0.3, 'liso', 0x9b9c98);
  for (let x = 8; x < 34.9; x += 2.6) caja(x, x + 0.08, 0, MH, 0.3, 0.42, 'metal', 0x55595c);
  const panel = (a, b, col) => pano('frente', a, b, 0.12, MH, MP - 0.02, 'liso', col);
  const q = MP - 0.06;
  const persona = (x, y, s, ropa, pelo, k) => {
    const z = q - k * 0.004;
    cuad([x - 0.62 * s, 0.14, z], [x + 0.62 * s, 0.14, z], [x + 0.36 * s, y, z], [x - 0.36 * s, y, z], 'liso', ropa);
    const zh = z - 0.012;
    cuad([x - 0.3 * s, y + 0.25 * s, zh], [x + 0.3 * s, y + 0.25 * s, zh], [x + 0.22 * s, y + 0.72 * s, zh], [x - 0.22 * s, y + 0.72 * s, zh], 'liso', pelo);
    cuad([x - 0.13 * s, y - 0.08 * s, zh - 0.012], [x + 0.13 * s, y - 0.08 * s, zh - 0.012], [x + 0.21 * s, y + 0.5 * s, zh - 0.012], [x - 0.21 * s, y + 0.5 * s, zh - 0.012], 'liso', PIEL);
    cuad([x - 0.5 * s, y - 0.55 * s, zh], [x - 0.36 * s, y - 0.65 * s, zh], [x + 0.4 * s, y - 0.95 * s, zh], [x + 0.32 * s, y - 1.1 * s, zh], 'liso', PIEL);
  };
  // 1: coral slogan
  panel(7.0, 12.6, CORAL);
  aviso('frente', 7.5, 10.9, 2.1, 2.6, q, 'Es el momento', {fondo: CORAL, tinta: 0xf8d8cc});
  aviso('frente', 8.4, 12.0, 1.3, 2.0, q, 'de comenzar.', {fondo: CORAL, tinta: 0xffffff});
  pano('frente', 8.2, 9.5, 0.14, 0.55, q, 'liso', TEAL);
  pano('frente', 8.6, 9.1, 0.55, 0.95, q, 'liso', TEAL);
  // 2: photo of couple
  panel(12.6, 18.0, 0xb8a99b);
  pano('frente', 12.9, 14.4, 1.5, 3.2, MP - 0.035, 'liso', 0xe2dcd3);
  pano('frente', 16.6, 17.9, 0.3, 3.2, MP - 0.035, 'liso', 0x6e5445);
  persona(14.1, 1.85, 1.35, 0xe9e4dc, 0x33231c, 0);
  persona(15.5, 1.55, 1.2, 0xd9cfc4, 0x4a3024, 1);
  persona(16.8, 1.75, 1.3, 0x4a4340, 0x2a1d18, 2);
  // 3: teal slogan
  panel(18.0, 23.9, TEAL);
  aviso('frente', 18.7, 22.6, 2.05, 2.6, q, 'Inizzia en grande', {fondo: TEAL, tinta: 0xd8f0e8});
  aviso('frente', 19.0, 22.8, 1.25, 1.95, q, 'y vive más.', {fondo: TEAL, tinta: 0xffffff});
  // 4: photo of four friends
  panel(23.9, 30.2, 0x2b2f43);
  pano('frente', 23.9, 24.5, 2.5, MH, q, 'liso', TEAL);
  pano('frente', 24.3, 29.6, 0.14, 0.75, MP - 0.035, 'liso', 0x8f8780);
  persona(25.2, 1.8, 1.15, 0xe6ddd2, 0x5a3a28, 0);
  persona(26.4, 2.1, 1.2, 0xf0ece4, 0x2d211c, 1);
  persona(27.8, 1.95, 1.2, 0xd8c0a8, 0x9a6a3e, 2);
  persona(29.1, 1.5, 1.1, 0x3b3f4a, 0x2a1d18, 3);
  // 5: coral slogan
  panel(30.2, 34.95, CORAL);
  aviso('frente', 30.6, 33.2, 2.1, 2.6, q, 'Comienza a vivir', {fondo: CORAL, tinta: 0xf8d8cc});
  aviso('frente', 31.2, 34.5, 1.3, 2.0, q, 'tus sueños.', {fondo: CORAL, tinta: 0xffffff});

  // side and rear boundary walls
  caja(34.75, 34.95, 0, 2.6, 0.3, 10.6, 'concreto', 0x9c9a93);
  caja(0.1, 34.95, 0, 2.6, 10.45, 10.6, 'concreto', 0x9c9a93);

  // ---------- dark mesh fence at the left ----------
  baranda('frente', 1.95, 7.0, 0.05, 0.3, {alto: 2.3, color: NEGRO, cada: 0.25});
  baranda('izq', 0.95, 10.5, 0.05, 0.15, {alto: 2.3, color: NEGRO, cada: 0.35});
  for (let i = 0; i <= 6; i++) {
    const t = i / 6, x = 0.13 + 1.8 * t, z = 0.92 - 0.64 * t;
    caja(x, x + 0.05, 0, 2.35, z, z + 0.05, 'metal', NEGRO);
  }
  for (const y of [0.15, 2.28])
    cuad([0.13, y, 0.94], [1.97, y, 0.3], [1.97, y + 0.07, 0.3], [0.13, y + 0.07, 0.94], 'metal', NEGRO);
  for (const x of [2.0, 4.4, 6.9]) caja(x, x + 0.08, 0, 2.5, 0.28, 0.36, 'metal', NEGRO);

  // ---------- rooftop billboard ----------
  const BX0 = 15.0, BX1 = 31.7, BY0 = 5.7, BY1 = 9.1, BZ = 2.8;
  caja(BX0, BX1, BY0, BY1, BZ, BZ + 0.22, 'liso', CORAL);
  pano('fondo', BX0 + 0.1, BX1 - 0.1, BY0 + 0.1, BY1 - 0.1, BZ + 0.24, 'metal', 0x73787c);
  for (let i = 0; i < 7; i++) {
    const x = BX0 + 0.5 + i * 2.6;
    caja(x, x + 0.14, 0, BY1 - 0.1, BZ + 0.22, BZ + 0.36, 'metal', NEGRO);
    caja(x, x + 0.1, H, BY1 - 0.8, BZ + 1.5, BZ + 1.6, 'metal', NEGRO);
    caja(x, x + 0.1, BY1 - 0.9, BY1 - 0.8, BZ + 0.3, BZ + 1.6, 'metal', NEGRO);
    caja(x, x + 0.1, BY0, BY0 + 0.1, BZ + 0.3, BZ + 1.6, 'metal', NEGRO);
    if (i < 6) {
      const a = x + 0.07, b = a + 2.6, z = BZ + 0.3;
      cuad([a, H, z], [a + 0.1, H, z], [b, BY0 + 0.1, z], [b - 0.1, BY0 + 0.1, z], 'metal', NEGRO);
      cuad([b - 0.1, H, z], [b, H, z], [a + 0.1, BY0 + 0.1, z], [a, BY0 + 0.1, z], 'metal', NEGRO);
    }
  }
  // service catwalk below the panel
  caja(21.5, 26.6, 4.85, 4.95, BZ - 0.1, Z0 + 0.1, 'metal', NEGRO);
  baranda('frente', 21.5, 26.6, 4.95, BZ - 0.05, {alto: 0.75, color: NEGRO, cada: 0.2});

  const b1 = BZ - 0.03, b2 = BZ - 0.06;
  aviso('frente', 15.7, 18.0, 8.3, 8.85, b1, 'INIZZIA', {fondo: CORAL, tinta: 0xffffff});
  pano('frente', 15.7, 18.0, 6.75, 8.1, b1, 'liso', BLANCO);
  aviso('frente', 16.0, 17.7, 7.15, 7.95, b2, 'Edge', {fondo: BLANCO, tinta: 0x35877a});
  pano('frente', 16.1, 17.6, 6.92, 7.02, b2, 'liso', TEAL);
  // teal field with chamfered lower right corner
  pano('frente', 18.4, 26.5, 6.75, BY1, b1, 'liso', TEAL);
  cuad([26.5, 7.15, b1], [26.9, 7.5, b1], [26.9, BY1, b1], [26.5, BY1, b1], 'liso', TEAL);
  cuad([18.4, 6.75, b1], [18.8, 6.45, b1], [26.1, 6.45, b1], [26.5, 6.75, b1], 'liso', TEAL);
  aviso('frente', 19.8, 25.4, 7.8, 8.95, b2, 'APTOS VIS', {fondo: TEAL, tinta: 0xffffff});
  aviso('frente', 18.8, 26.4, 6.85, 7.7, b2, 'CON SEMI-ACABADOS', {fondo: TEAL, tinta: 0xffffff});
  aviso('frente', 27.3, 28.7, 8.2, 8.9, b1, '1 y 2', {fondo: CORAL, tinta: 0xffffff});
  aviso('frente', 28.75, 31.3, 8.3, 8.75, b1, 'Habitaciones', {fondo: CORAL, tinta: 0xffffff});
  pano('frente', 27.3, 31.2, 8.1, 8.14, b1, 'liso', 0xffffff);
  aviso('frente', 27.3, 30.6, 7.72, 8.02, b1, 'PRECIO DESDE', {fondo: CORAL, tinta: 0xffffff});
  aviso('frente', 27.3, 29.4, 6.7, 7.65, b1, '$217', {fondo: CORAL, tinta: 0xffffff});
  aviso('frente', 29.5, 31.4, 6.95, 7.4, b1, 'MILLONES', {fondo: CORAL, tinta: 0xffffff});
  aviso('frente', 15.3, 22.7, 5.88, 6.3, b1, 'APLICA SUBSIDIO DE TODAS LAS CAJAS DE COMPENSACIÓN', {fondo: TEAL, tinta: 0xffffff});
  aviso('frente', 22.9, 29.7, 5.82, 6.38, b1, '316 428 4324 • 317 369 7224', {fondo: CORAL, tinta: 0xffffff});
  aviso('frente', 29.9, 31.5, 5.82, 6.4, b1, 'maz', {fondo: CORAL, tinta: 0xffffff});

  // floodlights
  for (const x of [18.3, 25.2]) {
    caja(x, x + 0.08, BY1 - 0.6, 10.6, BZ + 0.22, BZ + 0.3, 'metal', NEGRO);
    caja(x, x + 0.08, 10.52, 10.6, 1.4, BZ + 0.3, 'metal', NEGRO);
    caja(x - 0.2, x + 0.28, 10.42, 10.54, 1.1, 1.6, 'metal', 0x3a3d40);
  }

  // ---------- central mast with bunting ----------
  const MX = 20.4, MZ = 3.8, MT = 14.4;
  caja(MX - 0.05, MX + 0.05, H, MT, MZ - 0.05, MZ + 0.05, 'metal', NEGRO);
  const guirnalda = (ex, ey, ez, sag) => {
    const n = 12, P = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      P.push([MX + (ex - MX) * t, MT - 0.1 + (ey - MT + 0.1) * t - sag * 4 * t * (1 - t), MZ + (ez - MZ) * t]);
    }
    for (let i = 0; i < n; i++) {
      const a = P[i], b = P[i + 1];
      cuad(a, b, [b[0], b[1] - 0.05, b[2]], [a[0], a[1] - 0.05, a[2]], 'liso', 0xc9c6a8);
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
      cuad(a, m, [m[0], m[1] - 0.2, m[2]], [a[0], a[1] - 0.12, a[2]], 'liso', i % 2 ? 0xe4d95a : 0xf0eee0);
    }
  };
  guirnalda(15.4, BY1 - 0.05, BZ + 0.1, 0.35);
  guirnalda(30.2, BY1 - 0.05, BZ + 0.1, 0.7);
  guirnalda(24.6, BY1 - 0.05, BZ + 0.1, 0.5);
  guirnalda(20.0, BY1 - 0.05, BZ + 0.1, 0.1);

  // ---------- feather flags on poles ----------
  const bandera = (x, z, top, largo, ancho, col) => {
    caja(x - 0.05, x + 0.05, 0, top, z - 0.05, z + 0.05, 'metal', NEGRO);
    const n = 5;
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const y0 = top - 0.1 - largo * t0, y1 = top - 0.1 - largo * t1;
      const w0 = ancho * Math.pow(t0, 0.8), w1 = ancho * Math.pow(t1, 0.8);
      const d0 = 0.15 * Math.sin(t0 * 5), d1 = 0.15 * Math.sin(t1 * 5);
      cuad([x, y0, z], [x - w0 - 0.02, y0 - 0.5 * t0, z + d0], [x - w1 - 0.02, y1 - 0.5 * t1, z + d1], [x, y1, z], 'liso', col);
    }
  };
  bandera(4.3, 1.3, 18.1, 4.8, 2.2, AMAR);
  bandera(4.55, 1.8, 13.4, 5.2, 0.8, NARAN);
  bandera(13.5, 1.4, 15.6, 6.6, 0.8, AMAR);
  bandera(8.7, 9.2, 10.2, 3.9, 0.4, AMAR);
}
