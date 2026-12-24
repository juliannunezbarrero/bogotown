export const medidas = { ancho: 38, fondo: 82.6, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5684a, BR2 = 0x8f5840, BRC = 0xb98468, AZUL = 0x27377f, CON = 0xa39c90,
        GRIS = 0x85888a, OSC = 0x24282c, VID = 0x39464f, NEG = 0x17191b, BEI = 0xb59680;
  const K = 2.4 / 38;
  const P = (x, y, d) => [x, y, x * K + d];

  // oblique street wall that follows the lot line
  function muro(xa, xb, y0, y1, d0, d1, mat, col, colTop) {
    cuad(P(xa, y0, d0), P(xb, y0, d0), P(xb, y1, d0), P(xa, y1, d0), mat, col);
    cuad(P(xa, y0, d1), P(xb, y0, d1), P(xb, y1, d1), P(xa, y1, d1), mat, col);
    cuad(P(xa, y1, d0), P(xb, y1, d0), P(xb, y1, d1), P(xa, y1, d1), mat, colTop || col);
    cuad(P(xa, y0, d0), P(xa, y0, d1), P(xa, y1, d1), P(xa, y1, d0), mat, col);
    cuad(P(xb, y0, d0), P(xb, y0, d1), P(xb, y1, d1), P(xb, y1, d0), mat, col);
  }

  // ---------- forecourt slab ----------
  caja(2, 37.6, 0, 0.06, 2.6, 14, 'concreto', 0x8f8b84);

  // ---------- street enclosure ----------
  // gate at the left
  muro(0.1, 0.5, 0, 2.5, 0.08, 0.45, 'ladrillo', BR);
  for (let x = 0.65; x < 5.9; x += 0.2) caja(x, x + 0.04, 0, 2.3, x * K + 0.2, x * K + 0.24, 'metal', 0x4a5054);
  muro(0.5, 6, 0.1, 0.18, 0.18, 0.26, 'metal', 0x4a5054);
  muro(0.5, 6, 2.1, 2.18, 0.18, 0.26, 'metal', 0x4a5054);
  muro(3.2, 5.2, 1.2, 2.1, 0.12, 0.17, 'liso', 0x9fc0cf);
  // low brick wall with spiked railing
  muro(6, 22, 0, 1.9, 0.08, 0.38, 'ladrillo', BR2);
  muro(6, 22, 1.9, 1.98, 0.05, 0.41, 'concreto', 0x8a7468);
  for (let x = 6.1; x < 21.9; x += 0.3) caja(x, x + 0.04, 1.95, 2.5, x * K + 0.2, x * K + 0.24, 'metal', 0xc3c7c8);
  muro(6, 22, 2.2, 2.25, 0.19, 0.25, 'metal', 0xc3c7c8);
  // stepped brick buttress and tall wall
  muro(21.6, 22.3, 0, 3.7, 0.06, 1.1, 'ladrillo', BR);
  muro(22.3, 22.9, 0, 4.1, 0.05, 0.8, 'ladrillo', BRC);
  muro(22.9, 37.9, 0, 4.4, 0.1, 0.45, 'ladrillo', BR);
  muro(22.9, 37.9, 4.4, 4.52, 0.06, 0.49, 'ladrillo', 0x6d4738);
  muro(22.9, 37.9, 0, 0.3, 0.07, 0.12, 'concreto', 0x77685c);
  muro(32.6, 33.5, 0, 4.4, 0.06, 0.2, 'concreto', 0x7d7469);
  // graffiti
  const g = (pts, d, col) => cuad(P(pts[0], pts[1], d), P(pts[2], pts[3], d), P(pts[4], pts[5], d), P(pts[6], pts[7], d), 'liso', col);
  g([24.0, 2.3, 27.0, 0.65, 31.6, 1.5, 28.0, 3.75], 0.06, NEG);
  g([24.6, 2.25, 27.1, 0.85, 31.0, 1.6, 28.0, 3.45], 0.045, 0x9fb5ab);
  g([24.0, 2.45, 24.2, 2.25, 31.4, 1.55, 31.4, 1.75], 0.03, NEG);
  g([27.3, 3.1, 27.7, 3.2, 27.2, 2.3, 26.8, 2.2], 0.03, NEG);
  g([27.6, 2.0, 28.4, 2.0, 28.0, 1.2, 27.3, 1.35], 0.03, NEG);
  g([34.0, 0.9, 37.4, 0.9, 37.4, 3.3, 34.6, 3.0], 0.06, NEG);
  g([34.3, 1.05, 37.2, 1.05, 37.2, 3.1, 34.8, 2.8], 0.045, 0xa9b9b2);

  // side enclosure walls
  caja(37.5, 37.9, 0, 2.6, 2.85, 78, 'ladrillo', BR2);
  caja(37.45, 37.95, 2.6, 2.7, 2.85, 78, 'concreto', CON);
  const L = (z, y, d) => [3.7 * z / 78.5 + d, y, z];
  cuad(L(0.3, 0, 0.05), L(78, 0, 0.05), L(78, 2.6, 0.05), L(0.3, 2.6, 0.05), 'ladrillo', BR2);
  cuad(L(0.3, 0, 0.3), L(78, 0, 0.3), L(78, 2.6, 0.3), L(0.3, 2.6, 0.3), 'ladrillo', BR2);
  cuad(L(0.3, 2.6, 0.05), L(78, 2.6, 0.05), L(78, 2.6, 0.3), L(0.3, 2.6, 0.3), 'concreto', CON);

  // ---------- front pavilion, two storeys with blue fascia ----------
  caja(1.6, 13, 0, 5.6, 6, 30, 'ladrillo', BR);
  caja(13, 22, 0, 5.6, 9, 30, 'ladrillo', BR);
  caja(1.5, 23, 5.6, 6.5, 4.8, 30, 'liso', AZUL);
  caja(1.5, 23, 6.5, 6.58, 4.75, 30, 'metal', 0x54607c);
  techo(1.8, 22.7, 5.1, 29.7, 6.6, 'concreto', 0x8b8c8b);
  // glazed left bay
  ventana('frente', 1.9, 9.8, 3.1, 5.5, 6, {vidrio: VID, marco: OSC, nx: 5, ny: 1});
  pano('frente', 1.9, 9.8, 2.6, 3.1, 5.96, 'liso', 0x4a3a34);
  ventana('frente', 1.9, 9.8, 0.4, 2.6, 6, {vidrio: VID, marco: OSC, nx: 5, ny: 1});
  // number sign on brick pier
  aviso('frente', 10.5, 12.4, 1.9, 3.2, 5.94, '7', {fondo: 0x2454a6, tinta: 0xffffff});
  // recessed upper wall
  pano('frente', 13, 17.5, 4.2, 5.6, 8.96, 'liso', BEI);
  pano('der', 6, 9, 3.2, 5.6, 13.03, 'liso', BEI);
  ventana('frente', 18, 21.6, 4.4, 5.4, 9, {vidrio: VID, marco: OSC, nx: 3});
  // entrance body with sloping canopy
  caja(13, 22, 0, 3.1, 6.6, 9, 'ladrillo', BR);
  inclinado(12.9, 22.2, 3.2, 6.1, 4.3, 9, 'metal', 0x9a9a96);
  caja(12.9, 22.2, 3.0, 3.2, 6.1, 6.7, 'concreto', CON);
  cuad([22, 3.1, 6.6], [22, 3.1, 9], [22, 4.3, 9], [22, 3.4, 6.6], 'ladrillo', BR);
  pano('frente', 14, 18, 0.06, 2.6, 6.56, 'metal', NEG);
  for (let i = 0; i <= 8; i++) caja(14 + i * 0.49, 14.06 + i * 0.49, 0.06, 2.6, 6.5, 6.6, 'metal', 0x34383b);
  caja(13.8, 18.2, 2.6, 2.8, 6.45, 6.6, 'concreto', CON);
  ventana('frente', 18.8, 21.4, 1.1, 2.6, 6.6, {vidrio: VID, marco: OSC, nx: 2});
  // side windows of pavilion
  rejilla(10, 29, 3.4, 5.2, 5, 1, (a, b, y0, y1) => {
    ventana('izq', a, b, y0, y1, 1.6, {vidrio: VID, marco: OSC, nx: 2});
  }, {margenX: 0.7, margenY: 0});
  // brick box over the roof, TV aerial
  caja(14, 21, 6.5, 8.1, 20, 28, 'ladrillo', BR);
  caja(13.9, 21.1, 8.1, 8.25, 19.9, 28.1, 'concreto', CON);
  ventana('frente', 15, 17.5, 6.9, 7.8, 20, {vidrio: VID, marco: OSC, nx: 2});
  caja(4, 4.06, 6.5, 9.3, 9, 9.06, 'metal', GRIS);
  caja(3.3, 4.8, 9.1, 9.14, 9, 9.04, 'metal', GRIS);
  caja(3.5, 4.6, 8.8, 8.84, 9, 9.04, 'metal', GRIS);

  // ---------- low wing behind the tall wall ----------
  caja(22, 37.5, 0, 3.8, 14, 30, 'ladrillo', BR);
  caja(22, 37.6, 3.8, 4.0, 13.8, 30, 'concreto', CON);
  rejilla(23, 37, 1.1, 2.8, 5, 1, (a, b, y0, y1) => {
    ventana('frente', a, b, y0, y1, 14, {vidrio: VID, marco: OSC, nx: 2});
  }, {margenX: 0.5, margenY: 0});

  // ---------- hall with rising shed roof ----------
  caja(23, 37.5, 0, 7, 30, 56, 'ladrillo', BRC);
  for (const x of [23, 37.5])
    cuad([x, 7, 30], [x, 7, 56], [x, 10.3, 56], [x, 7.3, 30], 'ladrillo', BRC);
  pano('frente', 23, 37.5, 7, 7.3, 30, 'ladrillo', BRC);
  pano('fondo', 23, 37.5, 7, 10.3, 56, 'ladrillo', BRC);
  inclinado(22.8, 37.7, 7.3, 29.8, 10.35, 56.1, 'metal', 0x6f7375);
  for (const x of [22.8, 37.7])
    cuad([x, 7.05, 29.8], [x, 10.1, 56.1], [x, 10.35, 56.1], [x, 7.3, 29.8], 'metal', 0x4d5052);
  pano('frente', 22.8, 37.7, 7.05, 7.3, 29.8, 'metal', 0x4d5052);
  for (let i = 1; i < 10; i++) {
    const x = 22.8 + i * 1.49;
    inclinado(x, x + 0.08, 7.34, 29.8, 10.39, 56.1, 'metal', 0x8b8f90);
  }
  // vertical window strip between brick fins
  pano('der', 49.5, 52.5, 2.7, 9.2, 37.53, 'liso', 0x7c6355);
  for (const y of [3.0, 5.2, 7.2])
    ventana('der', 49.8, 52.2, y, y + 1.6, 37.54, {vidrio: VID, marco: OSC, nx: 2});
  caja(37.5, 37.85, 2.6, 9.2, 49.1, 49.5, 'ladrillo', BRC);
  caja(37.5, 37.85, 2.6, 9.2, 52.5, 52.9, 'ladrillo', BRC);
  rejilla(24, 36.5, 7.6, 9.4, 4, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, 56, {vidrio: VID, marco: OSC, nx: 2});
  }, {margenX: 0.5, margenY: 0});

  // ---------- central wing ----------
  caja(3, 23, 0, 5.6, 30, 56, 'ladrillo', BR);
  caja(2.9, 23, 5.6, 5.85, 30, 56, 'concreto', CON);
  rejilla(31, 55, 3.2, 5, 6, 1, (a, b, y0, y1) => {
    ventana('izq', a, b, y0, y1, 3, {vidrio: VID, marco: OSC, nx: 2});
  }, {margenX: 0.7, margenY: 0});
  for (let i = 0; i < 3; i++) {
    const z = 33 + i * 7.5;
    caja(8, 18, 5.85, 6.3, z, z + 2.5, 'metal', GRIS);
    techo(8.2, 17.8, z + 0.2, z + 2.3, 6.33, 'vidrio', 0x7f929b);
  }

  // ---------- rear building with grey metal roofs ----------
  caja(4, 37.5, 0, 6.4, 56, 78, 'ladrillo', BR);
  caja(3.95, 37.7, 6.4, 6.75, 56, 78.15, 'metal', GRIS);
  for (let i = 0; i < 3; i++) {
    const z = 57 + i * 7;
    caja(5, 36.8, 6.75, 7.05, z, z + 6, 'metal', 0x6f7577);
    inclinado(5, 36.8, 7.05, z, 7.75, z + 6, 'metal', 0x969b9c);
    pano('fondo', 5, 36.8, 7.05, 7.75, z + 6, 'vidrio', 0x566672);
    for (const x of [5, 36.8])
      cuad([x, 7.0, z], [x, 7.0, z + 6], [x, 7.75, z + 6], [x, 7.05, z], 'metal', 0x6f7577);
  }
  rejilla(57, 77, 3.4, 5.6, 5, 1, (a, b, y0, y1) => {
    ventana('der', a, b, y0, y1, 37.5, {vidrio: VID, marco: OSC, nx: 3});
    ventana('izq', a, b, y0, y1, 4, {vidrio: VID, marco: OSC, nx: 3});
  }, {margenX: 0.6, margenY: 0});
  rejilla(5, 36.5, 0.6, 6, 8, 2, (a, b, y0, y1, i, j) => {
    if (i === 3 && j === 0) return;
    ventana('fondo', a, b, y0, y1, 78, {vidrio: VID, marco: OSC, nx: 2});
  }, {margenX: 0.6, margenY: 0.45});
  pano('fondo', 17.6, 19.9, 0, 2.6, 78.04, 'metal', 0x3c4245);

  // telecom mast on the rear roof
  const ax = 30, az = 63.2;
  for (const dx of [0, 0.8]) for (const dz of [0, 0.8])
    caja(ax + dx, ax + dx + 0.07, 6.7, 11.4, az + dz, az + dz + 0.07, 'metal', 0xb4b8ba);
  for (let y = 7.8; y < 11.5; y += 0.7)
    caja(ax, ax + 0.87, y, y + 0.05, az, az + 0.87, 'metal', 0xa4a8aa);
  caja(ax + 0.4, ax + 0.46, 11, 12, az + 0.4, az + 0.46, 'metal', 0xb4b8ba);
  for (const dx of [-0.25, 0.85])
    caja(ax + dx, ax + dx + 0.27, 9.4, 10.9, az + 0.25, az + 0.55, 'liso', 0xd9dbda);
}
