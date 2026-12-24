export const medidas = { ancho: 14.3, fondo: 16.0, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2c30, GRIS = 0x3b3c42, BLANCO = 0xd9d8d2, TEJA = 0x8b857d, TEJA2 = 0x6d6862;
  const VID = 0x2c3438, MURO = 0xc4c1b8;
  const R = z => 11.4 + z * 2.9 / 16;          // right boundary
  const B = x => 13.8 + (x - 0.3) / 7;         // back wall
  const ZR = 7, YR = 8.4, YA = 7.0;            // ridge and eaves

  // flat ellipse facing the street
  function disco(cx, cy, rx, ry, z, col){
    const n = 16, p = k => {
      const a = k * Math.PI * 2 / n;
      return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z];
    };
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), 'liso', col);
  }

  // ---------- main volume ----------
  caja(0.95, 11.3, 0, 6.6, 0.7, 13.7, 'concreto', MURO);
  caja(0.06, 11.4, 0, 4.0, 0.5, 0.72, 'liso', 0x26272a);

  // left side, following the lot
  cuad([0, 0, 0], [0.9, 0, 11], [0.9, 7, 11], [0, 7, 0], 'concreto', 0x55565a);
  cuad([0.9, 0, 11], [0.35, 0, 13.8], [0.35, 7, 13.8], [0.9, 7, 11], 'concreto', 0x55565a);
  // right side with gable
  const zb = 15.77, xb = R(zb);
  cuad([11.4, 0, 0], [R(ZR), 0, ZR], [R(ZR), YR, ZR], [11.4, YA, 0], 'concreto', BLANCO);
  cuad([R(ZR), 0, ZR], [xb, 0, zb], [xb, YA, zb], [R(ZR), YR, ZR], 'concreto', BLANCO);
  // back
  cuad([0.35, 0, 13.8], [3.8, 0, B(3.8)], [3.8, 7, B(3.8)], [0.35, 7, 13.8], 'concreto', 0x77777a);
  cuad([3.8, 0, B(3.8)], [xb, 0, zb], [xb, YA, zb], [3.8, YA, B(3.8)], 'concreto', MURO);
  function atras(x0, x1, y0, y1, mat, col, d){
    cuad([x0, y0, B(x0) + d], [x1, y0, B(x1) + d], [x1, y1, B(x1) + d], [x0, y1, B(x0) + d], mat, col);
  }
  for (const x of [1.2, 4.7, 7.9, 11.1]) {
    atras(x - 0.1, x + 1.9, 4.2, 5.8, 'metal', 0x55585a, 0.03);
    atras(x, x + 0.86, 4.3, 5.7, 'vidrio', VID, 0.06);
    atras(x + 0.94, x + 1.8, 4.3, 5.7, 'vidrio', VID, 0.06);
  }
  atras(5, 6.1, 0, 2.2, 'metal', 0x4a4c4e, 0.04);
  atras(8, 9.8, 1, 2.3, 'vidrio', VID, 0.04);

  // ---------- roofs ----------
  // flat roof on the dark shop
  cuad([0, 6.7, 0], [3.8, 6.7, 0], [3.8, 6.7, 11], [0.9, 6.7, 11], 'concreto', 0x7b7a76);
  cuad([0.9, 6.7, 11], [3.8, 6.7, 11], [3.8, 6.7, B(3.8)], [0.35, 6.7, 13.8], 'concreto', 0x7b7a76);
  caja(1.8, 2.8, 6.68, 7.4, 8, 9, 'metal', 0xa9abaa);
  // left gable of the tiled roof
  cuad([3.8, 6.5, 0], [3.8, 6.5, ZR], [3.8, YR, ZR], [3.8, YA, 0], 'concreto', BLANCO);
  cuad([3.8, 6.5, ZR], [3.8, 6.5, B(3.8)], [3.8, YA, B(3.8)], [3.8, YR, ZR], 'concreto', BLANCO);
  // tiled slopes
  inclinado(3.8, 11.4, 6.93, -0.35, YA, 0, 'concreto', TEJA);
  cuad([3.8, YA, 0], [11.4, YA, 0], [R(ZR), YR, ZR], [3.8, YR, ZR], 'concreto', TEJA);
  cuad([3.8, YR, ZR], [R(ZR), YR, ZR], [xb, YA, zb], [3.8, YA, B(3.8)], 'concreto', TEJA);
  for (let i = 0; i < 30; i++) {
    const x = 3.86 + i * 0.25;
    inclinado(x, x + 0.1, 6.96, -0.35, YR + 0.03, ZR, 'concreto', TEJA2);
    caja(x, x + 0.13, 6.86, 6.97, -0.38, -0.3, 'concreto', 0x9c958b);
  }
  caja(3.8, 12.6, YR - 0.08, YR + 0.1, ZR - 0.12, ZR + 0.12, 'concreto', TEJA2);
  caja(3.8, 11.4, 6.78, 6.92, -0.33, 0.1, 'liso', 0xb9b6ae);

  // ---------- 1. NERO, dark shop ----------
  caja(0.05, 3.8, 2.3, 7.0, 0, 0.5, 'liso', GRIS);
  caja(0.05, 0.62, 0, 2.3, 0, 0.5, 'liso', GRIS);
  caja(3.3, 3.8, 0, 2.3, 0, 0.5, 'liso', GRIS);
  caja(0.05, 3.8, 6.92, 7.04, -0.05, 0.2, 'liso', NEGRO);
  ventana('frente', 0.95, 3.6, 4.1, 5.35, 0, {vidrio: 0x353a3d, marco: 0x1d1e20, nx: 2});
  aviso('frente', 1.05, 3.35, 4.58, 5.22, -0.05, 'Supreme', {fondo: 0x3a3e41, tinta: 0xf2f2f2});
  // rough textured band
  caja(0.05, 3.8, 2.3, 3.95, -0.08, 0.05, 'concreto', 0x36373b);
  rejilla(0.08, 3.77, 2.33, 3.92, 18, 8, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 5) % 4 < 2 && !(i > 4 && i < 13 && j > 0 && j < 5))
      caja(a0, a1, y0, y1, -0.11, -0.07, 'concreto', (i + j) % 3 ? 0x3e3f44 : 0x303136);
  }, {margenX: 0.02, margenY: 0.02});
  aviso('frente', 1.0, 2.75, 2.58, 3.2, -0.12, 'NERO', {fondo: 0x36373b, tinta: 0xffffff});
  // shopfront
  ventana('frente', 0.64, 1.3, 0.1, 2.25, 0.5, {vidrio: VID, marco: 0x17181a});
  ventana('frente', 1.3, 2.3, 0.05, 2.25, 0.5, {vidrio: 0x222629, marco: 0x17181a, nx: 2});
  ventana('frente', 2.3, 3.28, 0.1, 2.25, 0.5, {vidrio: VID, marco: 0x17181a});
  caja(0.62, 3.3, 0, 0.08, 0, 0.5, 'concreto', 0x77736d);

  // ---------- 2. Middle white shop ----------
  caja(3.8, 6.9, 3.6, 6.95, 0, 0.5, 'liso', BLANCO);
  caja(3.8, 3.93, 0, 3.6, 0, 0.5, 'liso', BLANCO);
  caja(6.62, 6.9, 0, 3.6, 0, 0.5, 'liso', BLANCO);
  ventana('frente', 3.95, 6.65, 4.4, 6.65, 0, {vidrio: 0x397fae, marco: 0xe6e6e2, grosor: 0.08});
  for (const c of [[4.35, 6.25, 0.28, 0.14], [4.6, 6.18, 0.22, 0.12], [6.15, 6.3, 0.3, 0.13],
                   [4.3, 4.8, 0.24, 0.14], [6.25, 4.75, 0.28, 0.16], [4.4, 5.5, 0.22, 0.1]])
    disco(c[0], c[1], c[2], c[3], -0.03, 0xc3dbe8);
  disco(5.35, 5.45, 0.88, 0.8, -0.04, 0x9fd0ea);
  aviso('frente', 4.75, 5.95, 5.48, 5.85, -0.055, 'ONE STEP', {fondo: 0x9fd0ea, tinta: 0x1f5f93});
  aviso('frente', 4.72, 5.98, 5.05, 5.46, -0.055, 'HIGHER', {fondo: 0x9fd0ea, tinta: 0x1f5f93});
  caja(3.8, 6.9, 3.6, 4.28, -0.1, 0.05, 'liso', 0xe2e1dc);
  aviso('frente', 4.75, 6.0, 3.68, 4.2, -0.12, 'Malaunja', {fondo: 0xe2e1dc, tinta: 0x222222});
  ventana('frente', 3.95, 4.95, 0.35, 3.55, 0.3, {vidrio: 0x4b8583, marco: 0xd5d5d0});
  caja(3.93, 4.97, 0, 3.6, 0.31, 0.5, 'liso', 0xcfcfc9);
  for (let i = 0; i < 6; i++) {
    const x = 4.08 + (i % 3) * 0.28, y = 2.3 + (i % 2) * 0.55;
    cuad([x, y, 0.27], [x + 0.07, y, 0.27], [x + 0.2, y + 0.42, 0.27], [x + 0.13, y + 0.42, 0.27], 'liso', 0xa9ded5);
  }
  aviso('frente', 4.05, 4.85, 0.42, 0.8, 0.26, 'BSF', {fondo: 0x2f4c4c, tinta: 0xf0f0f0});
  ventana('frente', 4.98, 5.85, 0.1, 3.55, 0.5, {vidrio: 0x34494b, marco: 0xc9cac6, ny: 2});
  ventana('frente', 5.85, 6.62, 0.1, 3.55, 0.5, {vidrio: 0x3b5254, marco: 0xc9cac6});
  caja(3.8, 6.9, 0, 0.1, -0.05, 0.5, 'concreto', 0x9a958c);

  // ---------- 3. SNEAKERHEADZ ----------
  caja(6.9, 11.4, 3.6, 6.95, 0, 0.5, 'liso', BLANCO);
  caja(6.86, 6.94, 3.6, 6.8, -0.04, 0.1, 'liso', 0xb5b3ac);
  ventana('frente', 7.2, 10.25, 5.15, 6.6, 0, {vidrio: 0x59645f, marco: 0xe8e7e2, grosor: 0.08});
  aviso('frente', 7.4, 10.05, 6.02, 6.5, -0.04, 'NO COMPRES', {fondo: 0x59645f, tinta: 0xf4f4ee});
  aviso('frente', 7.75, 9.7, 5.22, 5.6, -0.04, 'CULTIVA', {fondo: 0x59645f, tinta: 0xf4f4ee});
  disco(8.58, 5.8, 0.2, 0.12, -0.05, 0x9fc79a);
  disco(8.9, 5.8, 0.2, 0.12, -0.05, 0x8dbb88);
  disco(8.74, 5.93, 0.16, 0.12, -0.055, 0xb0d3a8);
  // sign fascia
  caja(6.9, 11.4, 3.6, 5.05, -0.15, 0.05, 'liso', 0x222326);
  caja(6.9, 11.4, 4.98, 5.08, -0.2, 0, 'metal', 0x18191b);
  caja(7.5, 8.2, 4.0, 4.7, -0.2, -0.1, 'metal', 0x2a2a2a);
  disco(7.85, 4.35, 0.62, 0.62, -0.21, 0xe39a2d);
  disco(7.85, 4.35, 0.47, 0.47, -0.22, 0x4a2a1c);
  disco(7.85, 4.35, 0.43, 0.43, -0.23, 0xe8a640);
  // sneaker emblem
  cuad([7.5, 4.2, -0.24], [8.2, 4.12, -0.24], [8.18, 4.28, -0.24], [7.52, 4.36, -0.24], 'liso', 0xf0ede4);
  cuad([7.54, 4.33, -0.245], [8.14, 4.26, -0.245], [7.88, 4.5, -0.245], [7.62, 4.62, -0.245], 'liso', 0xa93624);
  aviso('frente', 8.65, 10.85, 4.17, 4.58, -0.17, 'SNEAKERHEADZ', {fondo: 0x222326, tinta: 0xe9a53a});
  // ground floor
  caja(6.9, 7.1, 0, 3.6, 0, 0.5, 'liso', 0x222326);
  caja(10.95, 11.4, 0, 3.6, 0, 0.5, 'liso', 0x222326);
  caja(7.1, 10.95, 3.3, 3.6, 0, 0.5, 'liso', 0x1d1e20);
  ventana('frente', 7.12, 8.0, 0.25, 3.28, 0.5, {vidrio: 0x3a2523, marco: 0x141516});
  cuad([7.22, 0.4, 0.46], [7.85, 0.4, 0.46], [7.65, 1.7, 0.46], [7.22, 2.5, 0.46], 'liso', 0xa8402c);
  cuad([7.28, 0.6, 0.45], [7.5, 0.6, 0.45], [7.45, 1.5, 0.45], [7.28, 2.0, 0.45], 'liso', 0xd2683f);
  ventana('frente', 8.0, 9.0, 0.22, 3.28, 0.5, {vidrio: 0x1f2426, marco: 0x4a4c4e, nx: 2});
  ventana('frente', 9.0, 9.9, 0.25, 3.28, 0.5, {vidrio: VID, marco: 0x141516});
  ventana('frente', 9.9, 10.93, 0.25, 3.28, 0.5, {vidrio: VID, marco: 0x141516, ny: 2});
  disco(9.25, 0.7, 0.2, 0.2, 0.45, 0xd8d8d2);
  pano('frente', 9.55, 9.8, 0.5, 1.0, 0.45, 'liso', 0x6fa64a);
  pano('frente', 9.55, 9.8, 1.05, 1.4, 0.45, 'liso', 0xc8452f);
  pano('frente', 10.05, 10.75, 0.42, 0.95, 0.45, 'liso', 0xd9c23a);
  // entrance step
  caja(6.9, 11.4, 0, 0.2, -0.1, 0.5, 'concreto', 0x8d8880);
  caja(7.9, 10.9, 0, 0.1, -0.45, -0.05, 'concreto', 0xa06a50);
}
