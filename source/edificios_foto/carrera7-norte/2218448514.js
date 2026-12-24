export const medidas = { ancho: 39.4, fondo: 27.3, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa06f5b, BR2 = 0x87594a, CAP = 0x7a5145, OX = 0x7c4334, DK = 0x2b2a2b;
  const OR = 0xd9592b, WH = 0xe4e2dc, CON = 0xa09b92, GL = 0x2c3338, RF = 0x8b8780;

  // ---------- Main brick volume (oblique blank left wall) ----------
  const H = 7.0;
  const P = [[1.5, 10.4], [13.2, 10.4], [17.3, 19.0], [17.2, 27.0], [13.3, 27.0]];
  const C = [11.5, 18.0];
  const off = (p, k) => [p[0] + (C[0] - p[0]) * k, p[1] + (C[1] - p[1]) * k];
  caja(5, 13, 0, 6.75, 10.5, 15, 'ladrillo', BR);
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], 'ladrillo', BR);
    // coping and inner parapet face
    const ai = off(a, 0.03), bi = off(b, 0.03);
    cuad([a[0], H, a[1]], [b[0], H, b[1]], [bi[0], H, bi[1]], [ai[0], H, ai[1]], 'ladrillo', CAP);
    cuad([ai[0], 6.75, ai[1]], [bi[0], 6.75, bi[1]], [bi[0], H, bi[1]], [ai[0], H, ai[1]], 'ladrillo', BR2);
    // top brick course and concrete plinth
    const ao = off(a, -0.004), bo = off(b, -0.004);
    cuad([ao[0], 6.78, ao[1]], [bo[0], 6.78, bo[1]], [bo[0], H, bo[1]], [ao[0], H, ao[1]], 'ladrillo', CAP);
    cuad([ao[0], 0, ao[1]], [bo[0], 0, bo[1]], [bo[0], 0.25, bo[1]], [ao[0], 0.25, ao[1]], 'concreto', 0x81786f);
  }
  const rp = (p) => [p[0], 6.75, p[1]];
  cuad(rp(P[0]), rp(P[1]), rp(P[2]), rp(P[4]), 'concreto', RF);
  cuad(rp(P[2]), rp(P[3]), rp(P[4]), [15.3, 6.75, 23.0], 'concreto', RF);
  // roof vent box near the street corner
  caja(3.3, 4.1, 6.75, 7.5, 11.5, 12.3, 'metal', 0xb9bbb9);
  caja(3.2, 4.2, 7.5, 7.6, 11.4, 12.4, 'metal', 0x9b9d9b);
  // floodlight on the blank wall
  caja(7.1, 7.5, 5.6, 5.85, 18.45, 18.85, 'metal', 0xd0cec8);

  // upper window and entrance
  ventana('frente', 5.7, 9.6, 3.5, 5.5, 10.4, {vidrio: GL, marco: DK, nx: 3, ny: 2});
  caja(5.6, 9.7, 5.5, 5.65, 10.3, 10.4, 'ladrillo', BR2);
  ventana('frente', 5.9, 9.6, 0.08, 2.75, 10.4, {vidrio: 0x25292c, marco: 0x4a2f28, nx: 4, ny: 1, grosor: 0.09});
  caja(7.7, 7.76, 0.9, 1.4, 10.28, 10.4, 'metal', 0xc0c0bc);
  caja(2.3, 5.6, 2.15, 2.75, 10.28, 10.4, 'liso', OR);
  aviso('frente', 2.3, 5.6, 2.15, 2.75, 10.27, 'EDS Calle 153', {fondo: OR, tinta: 0xffffff});
  caja(5.7, 9.8, 0, 0.08, 10.0, 10.4, 'concreto', CON);

  // ---------- Reddish lattice canopy ----------
  const cx0 = 2.6, cx1 = 23.6;
  caja(cx0, cx1, 3.38, 3.5, 9.5, 11.2, 'metal', OX);
  caja(cx0, cx1, 2.85, 2.95, 9.5, 9.62, 'metal', OX);
  pano('frente', cx0, cx1, 2.95, 3.38, 9.6, 'liso', 0x4a2a23);
  const n = 35, w = (cx1 - cx0) / n;
  for (let i = 0; i < n; i++) {
    const a = cx0 + i * w, b = a + w;
    cuad([a, 2.95, 9.54], [a + 0.08, 2.95, 9.54], [b, 3.38, 9.54], [b - 0.08, 3.38, 9.54], 'metal', 0x9a5744);
    cuad([b - 0.08, 2.95, 9.53], [b, 2.95, 9.53], [a + 0.08, 3.38, 9.53], [a, 3.38, 9.53], 'metal', 0x9a5744);
  }
  caja(cx0, cx0 + 0.1, 2.85, 3.38, 9.5, 10.4, 'metal', OX);
  for (const x of [13.3, 18.0, 23.3]) caja(x, x + 0.2, 0, 2.9, 9.55, 9.75, 'metal', OX);

  // ---------- Middle wing with steep dark roof ----------
  caja(13.2, 23.6, 0, 3.4, 11.2, 15, 'ladrillo', BR);
  caja(13.4, 23.6, 0, 5.8, 15, 18.8, 'ladrillo', BR);
  inclinado(13.2, 23.6, 3.5, 10.3, 5.9, 15, 'metal', 0x4b4a4c);
  techo(13.4, 23.6, 15, 18.8, 5.82, 'concreto', RF);
  caja(13.4, 23.6, 5.8, 5.95, 14.95, 15.15, 'metal', 0x3a393b);
  cuad([23.58, 3.4, 10.4], [23.58, 3.4, 15], [23.58, 5.85, 15], [23.58, 3.52, 10.4], 'ladrillo', BR);
  for (let i = 0; i <= 13; i++) {
    const x = 13.2 + i * 0.795;
    inclinado(x, x + 0.06, 3.54, 10.3, 5.94, 15, 'metal', 0x757376);
  }
  for (let j = 1; j < 4; j++) {
    const y = 3.53 + j * 0.6, z = 10.3 + j * 1.175;
    inclinado(13.2, 23.6, y, z, y + 0.04, z + 0.08, 'metal', 0x333234);
  }
  // front of the wing
  ventana('frente', 13.7, 16.8, 0.9, 2.2, 11.2, {vidrio: GL, marco: WH, nx: 3});
  caja(13.7, 16.8, 2.2, 2.75, 11.08, 11.2, 'liso', OR);
  caja(13.7, 16.8, 0.15, 0.9, 11.12, 11.2, 'liso', WH);
  caja(17.1, 18.4, 0, 3.4, 10.9, 11.2, 'ladrillo', BR2);
  caja(18.7, 23.3, 0.8, 1.05, 10.95, 11.2, 'ladrillo', BR2);
  caja(18.7, 19.0, 1.05, 3.0, 10.95, 11.2, 'ladrillo', BR2);
  caja(23.0, 23.3, 1.05, 3.0, 10.95, 11.2, 'ladrillo', BR2);
  caja(18.7, 23.3, 3.0, 3.25, 10.95, 11.2, 'ladrillo', BR2);
  ventana('frente', 19.0, 23.0, 1.05, 3.0, 11.2, {vidrio: 0x1d2022, marco: DK, nx: 3});
  caja(13.3, 23.6, 0, 0.12, 9.5, 11.2, 'concreto', CON);
  rejilla(17.9, 23.2, 3.6, 5.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.8, {vidrio: GL, marco: DK, nx: 2});
  }, {margenX: 0.25, margenY: 0.1});

  // ---------- Right brick block ----------
  const X0 = 23.6, X1 = 39.2, HB = 4.7;
  caja(X0, X1, 0, HB, 6, 18.8, 'ladrillo', BR);
  caja(26.9, X1, 0, HB, 18.8, 24.0, 'ladrillo', BR);
  techo(X0, X1, 6, 18.8, HB + 0.02, 'concreto', RF);
  techo(26.9, X1, 18.8, 24.0, HB + 0.02, 'concreto', RF);
  caja(X0, X0 + 0.2, HB, 4.95, 6, 18.8, 'ladrillo', CAP);
  caja(X1 - 0.2, X1, HB, 4.95, 6, 24.0, 'ladrillo', CAP);
  caja(26.9, X1, HB, 4.95, 23.8, 24.0, 'ladrillo', CAP);
  caja(X0, 27.1, HB, 4.95, 18.6, 18.8, 'ladrillo', CAP);
  caja(26.9, 27.1, HB, 4.95, 18.8, 23.8, 'ladrillo', CAP);
  // shopfront bays
  rejilla(X0 + 0.3, X1 - 0.3, 0.1, 3.1, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 1) ventana('frente', a0, a1, y0, y1, 6, {vidrio: GL, marco: DK, nx: 4});
    else ventana('frente', a0, a1, 0.8, y1, 6, {vidrio: GL, marco: DK, nx: 3});
    caja(a0, a1, 3.1, 3.3, 5.9, 6, 'ladrillo', BR2);
  }, {margenX: 0.35, margenY: 0});
  // orange forecourt canopy
  caja(24.0, X1, 4.7, 4.95, 2.6, 8.6, 'liso', WH);
  caja(24.0, X1, 4.95, 5.75, 2.6, 8.6, 'liso', OR);
  caja(23.95, X1, 4.95, 5.05, 2.55, 8.65, 'liso', WH);
  techo(24.0, X1, 2.6, 8.6, 5.77, 'metal', 0xb5b3ae);
  for (const x of [25.2, 31.4, 37.6]) {
    caja(x, x + 0.4, 0, 4.7, 3.3, 3.7, 'metal', WH);
    caja(x - 0.1, x + 0.5, 0, 0.3, 3.2, 3.8, 'concreto', CON);
  }
  // inferred side and rear windows
  rejilla(8, 23, 1.4, 2.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, X1, {vidrio: GL, marco: DK, nx: 2});
  }, {margenX: 0.9, margenY: 0});
  rejilla(27.4, 38.8, 1.4, 2.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.0, {vidrio: GL, marco: DK, nx: 2});
  }, {margenX: 0.8, margenY: 0});
  ventana('fondo', 14.3, 16.3, 4.0, 5.2, 27.0, {vidrio: GL, marco: DK, nx: 2});
  ventana('fondo', 14.6, 15.8, 0.05, 2.3, 27.0, {vidrio: 0x3a3a3a, marco: DK});
}
