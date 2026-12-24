export const medidas = { ancho: 93.5, fondo: 60.6, alto: 9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd8, BLANCO2 = 0xc9c9c4, CREMA = 0xd3cbb0, LAD = 0xa5644a, LAD2 = 0x8d5540;
  const ZINC = 0x8b8985, ZINC2 = 0x77756f, OSC = 0x2c3338, GRIS = 0x9a9890, AZUL = 0x3f67a3;
  const vid = {vidrio: 0x39444c, marco: 0xe8e8e4};

  // gable roof with its ridge running in depth, plus both end walls
  function dosAguas(x0, x1, xc, z0, z1, yb, yi, yc, yd, mat, col, ct){
    for (const z of [z0, z1]) {
      cuad([x0, yb, z], [xc, yb, z], [xc, yc, z], [x0, yi, z], mat, col);
      cuad([xc, yb, z], [x1, yb, z], [x1, yd, z], [xc, yc, z], mat, col);
    }
    cuad([x0, yb, z0], [x0, yb, z1], [x0, yi, z1], [x0, yi, z0], mat, col);
    cuad([x1, yb, z0], [x1, yb, z1], [x1, yd, z1], [x1, yd, z0], mat, col);
    cuad([x0, yi, z0], [xc, yc, z0], [xc, yc, z1], [x0, yi, z1], 'metal', ct);
    cuad([xc, yc, z0], [x1, yd, z0], [x1, yd, z1], [xc, yc, z1], 'metal', ct);
  }

  // ---------- 1. White warehouse: asymmetric gable on the street ----------
  caja(0.6, 17.3, 0, 5.4, 1.2, 8.2, 'liso', BLANCO);
  dosAguas(0.6, 17.3, 6.2, 1.2, 8.2, 5.4, 5.6, 8.8, 6.9, 'liso', BLANCO, ZINC);
  // roof edge trim
  cuad([0.6, 5.45, 1.14], [6.2, 8.62, 1.14], [6.2, 8.82, 1.14], [0.6, 5.65, 1.14], 'metal', GRIS);
  cuad([6.2, 8.62, 1.14], [17.3, 6.72, 1.14], [17.3, 6.92, 1.14], [6.2, 8.82, 1.14], 'metal', GRIS);
  ventana('frente', 5.6, 6.9, 4.2, 5.1, 1.2, {...vid, nx: 2});
  ventana('frente', 8.7, 10.8, 4.2, 5.0, 1.2, {...vid, nx: 3});
  ventana('frente', 11.8, 14.0, 4.2, 5.0, 1.2, {...vid, nx: 3});
  for (let i = 0; i < 3; i++) ventana('der', 1.9 + i * 2.1, 3.4 + i * 2.1, 4.1, 5.4, 17.3, {...vid, nx: 2});
  for (let i = 0; i < 2; i++) ventana('izq', 2.2 + i * 3, 4.0 + i * 3, 3.7, 4.7, 0.6, {...vid, nx: 2});

  // ---------- 2. Long rear wing with continuous window rhythm ----------
  const wx0 = 17.5, wx1 = 33.5, wz0 = 8.4, wz1 = 60, wc = 25.5, wy = 6, wr = 8.2, wh = 16;
  caja(wx0, wx1, 0, wy, wz0, wz1, 'liso', BLANCO);
  cuad([wx0, wy, wz0], [wx1, wy, wz0], [wc + 0.05, wr, wh], [wc - 0.05, wr, wh], 'metal', ZINC);
  cuad([wx1, wy, wz0], [wx1, wy, wz1], [wc, wr, wz1], [wc, wr, wh], 'metal', ZINC);
  cuad([wx0, wy, wz0], [wx0, wy, wz1], [wc, wr, wz1], [wc, wr, wh], 'metal', ZINC2);
  cuad([wx0, wy, wz1], [wx1, wy, wz1], [wc + 0.05, wr, wz1], [wc - 0.05, wr, wz1], 'liso', BLANCO);
  caja(wx0, wx1, 5.78, 6.02, wz0 - 0.12, wz0, 'metal', GRIS);
  caja(wx1, wx1 + 0.12, 5.78, 6.02, wz0, wz1, 'metal', GRIS);
  caja(wc - 0.2, wc + 0.2, wr - 0.12, wr + 0.08, wh, wz1, 'metal', 0x9d9b96);
  rejilla(wx0 + 0.4, wx1 - 0.3, 4.1, 5.4, 7, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, wz0, {...vid, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  rejilla(wz0 + 0.6, wz1 - 0.6, 4.1, 5.4, 18, 1, (a, b, c, d) => {
    ventana('der', a, b, c, d, wx1, {...vid, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  rejilla(wz0 + 2, wz1 - 1, 4.1, 5.2, 12, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, wx0, {...vid, nx: 2});
  }, {margenX: 1, margenY: 0});
  rejilla(wx0 + 0.6, wx1 - 0.6, 3.6, 5, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, wz1, {...vid, nx: 2});
  }, {margenX: 0.6, margenY: 0});

  // ---------- 3. Street wall ----------
  // left: low brick wall
  caja(0.6, 15.4, 0, 2.9, 0.6, 1.2, 'ladrillo', LAD);
  caja(0.6, 15.4, 2.9, 3.02, 0.55, 1.2, 'concreto', GRIS);
  // centre: old white front with dark bays and toothed coping
  caja(15.4, 63.4, 0, 3.2, 0.7, 1.4, 'liso', BLANCO2);
  caja(15.4, 63.4, 3.0, 3.2, 0.55, 0.7, 'concreto', 0xb9b7af);
  for (let i = 0; i < 48; i++) {
    const x = 15.55 + i;
    caja(x, x + 0.6, 3.2, 3.6, 0.7, 1.2, 'liso', BLANCO);
  }
  for (let i = 0; i < 12; i++) {
    const x = 15.4 + i * 4;
    caja(x, x + 0.35, 0, 3.0, 0.55, 0.7, 'liso', BLANCO);
    if (i % 4 === 3) {
      pano('frente', x + 0.6, x + 3.75, 0.05, 2.7, 0.67, 'metal', 0xe0e2e2);
    } else {
      ventana('frente', x + 0.65, x + 3.7, 0.9, 2.7, 0.7, {vidrio: OSC, marco: 0x8c8c88, nx: 3});
      if (i % 2 === 0) pano('frente', x + 0.6, x + 3.75, 0.05, 0.85, 0.67, 'ladrillo', LAD);
    }
  }
  // right: brick wall with concrete posts
  caja(63.4, 92.9, 0, 2.8, 0.7, 1.2, 'ladrillo', LAD);
  caja(63.4, 92.9, 2.8, 2.92, 0.65, 1.2, 'concreto', GRIS);
  for (let i = 0; i < 9; i++) {
    const x = 63.5 + i * 3.6;
    caja(x, x + 0.28, 0, 2.8, 0.6, 0.7, 'concreto', GRIS);
  }

  // ---------- 4. Low sheds in the centre ----------
  caja(17.5, 33.5, 0, 3.0, 1.4, 8.4, 'liso', BLANCO2);
  inclinado(17.5, 33.5, 3.0, 1.4, 3.7, 8.4, 'metal', ZINC2);
  cuad([33.5, 3.0, 1.4], [33.5, 3.0, 8.4], [33.5, 3.7, 8.4], [33.5, 3.02, 1.4], 'liso', BLANCO2);
  const naves = [[33.7, 43.6, 0x86827b], [43.6, 53.5, 0x7a5d50], [53.5, 63.4, 0x8f8f8c]];
  for (const [a, b, c] of naves) {
    caja(a, b, 0, 3.3, 1.4, 34.8, 'ladrillo', LAD2);
    dosAguas(a, b, (a + b) / 2, 1.4, 34.8, 3.3, 3.4, 4.7, 3.4, 'ladrillo', LAD2, c);
    for (let k = 0; k < 3; k++) {
      const x = a + 1 + k * 2.9;
      ventana('fondo', x, x + 1.8, 1.4, 2.6, 34.8, {vidrio: 0x39444c, marco: 0xb0b0ac, nx: 2});
    }
  }
  // two-storey annexes rising behind the sheds
  caja(45, 51.5, 0, 6.2, 20, 28, 'ladrillo', LAD);
  caja(44.8, 51.7, 6.2, 6.4, 19.8, 28.2, 'metal', 0xb7bec4);
  caja(54.5, 62.5, 0, 6.6, 22, 34, 'liso', 0xbfbfba);
  caja(54.3, 62.7, 6.6, 6.8, 21.8, 34.2, 'concreto', GRIS);
  for (let i = 0; i < 3; i++) {
    ventana('frente', 45.5 + i * 2, 47 + i * 2, 4.75, 5.8, 20, {...vid, nx: 2});
    ventana('fondo', 45.5 + i * 2, 47 + i * 2, 4.75, 5.8, 28, {...vid, nx: 2});
    ventana('frente', 55 + i * 2.5, 56.8 + i * 2.5, 4.85, 6.1, 22, {...vid, nx: 2});
    ventana('fondo', 55 + i * 2.5, 56.8 + i * 2.5, 4.85, 6.1, 34, {...vid, nx: 2});
  }

  // ---------- 5. White two-storey block ----------
  caja(63.6, 70.2, 0, 5.7, 3, 35, 'liso', BLANCO);
  caja(70.2, 73, 0, 5.7, 3, 17.4, 'liso', CREMA);
  caja(73, 75.4, 0, 5.4, 3.4, 17.2, 'liso', CREMA);
  caja(63.5, 73.1, 5.7, 5.9, 2.8, 17.4, 'metal', 0xa9a7a0);
  caja(63.5, 70.2, 5.7, 5.9, 17.4, 35, 'metal', 0xa9a7a0);
  techo(73, 75.4, 3.4, 17.2, 5.42, 'concreto', GRIS);
  for (let i = 0; i < 4; i++) {
    const x = 64.1 + i * 2.25;
    ventana('frente', x, x + 1.5, 3.7, 4.9, 3, {...vid, nx: 2});
  }
  ventana('frente', 73.5, 74.9, 3.6, 4.7, 3.4, {...vid, nx: 2});
  for (let i = 0; i < 5; i++) {
    ventana('der', 19 + i * 3.1, 20.8 + i * 3.1, 3.6, 4.8, 70.2, {...vid, nx: 2});
    ventana('der', 19 + i * 3.1, 20.8 + i * 3.1, 1, 2.2, 70.2, {...vid, nx: 2});
    ventana('izq', 5 + i * 3.1, 6.8 + i * 3.1, 4.75, 5.4, 63.6, {...vid, nx: 2});
  }
  for (let i = 0; i < 2; i++) ventana('fondo', 64.4 + i * 2.9, 66.2 + i * 2.9, 3.6, 4.8, 35, {...vid, nx: 2});

  // ---------- 6. Cream shed with shallow curved roof ----------
  const cx0 = 75.4, cx1 = 88.4, cz0 = 2.8, cz1 = 17.2;
  caja(cx0, cx1, 0, 5.8, cz0, cz1, 'liso', CREMA);
  const n = 8, al = i => 5.95 + 1.05 * Math.sin(Math.PI * i / n);
  for (let i = 0; i < n; i++) {
    const a = cx0 + (cx1 - cx0) * i / n, b = cx0 + (cx1 - cx0) * (i + 1) / n;
    cuad([a, al(i), cz0], [b, al(i + 1), cz0], [b, al(i + 1), cz1], [a, al(i), cz1], 'metal', 0xc3c3bd);
    for (const z of [cz0, cz1]) cuad([a, 5.8, z], [b, 5.8, z], [b, al(i + 1), z], [a, al(i), z], 'liso', CREMA);
  }
  caja(cx0, cx1, 5.7, 5.95, cz0 - 0.12, cz0, 'metal', 0xa8a69d);
  caja(cx0, cx1, 5.7, 5.95, cz1, cz1 + 0.1, 'metal', 0xa8a69d);
  pano('der', cz0, cz1, 5.8, 5.95, cx1, 'liso', CREMA);
  pano('izq', cz0, cz1, 5.8, 5.95, cx0, 'liso', CREMA);
  ventana('frente', 76, 77.5, 3.6, 4.8, cz0, {...vid, nx: 2});
  for (let i = 0; i < 3; i++) {
    ventana('der', 7.5 + i * 3.1, 9.3 + i * 3.1, 3.7, 4.7, cx1, {...vid, nx: 2});
    ventana('fondo', 76.5 + i * 4, 78.7 + i * 4, 3.7, 4.7, cz1, {...vid, nx: 3});
  }

  // ---------- 7. Concrete tower with blue tarpaulin ----------
  const tx0 = 88.9, tx1 = 92.7, tz0 = 1.6, tz1 = 5.6;
  caja(tx0, tx1, 0, 7.4, tz0, tz1, 'concreto', 0x8d877c);
  pano('frente', tx0, tx0 + 1.2, 3, 7.4, tz0 - 0.03, 'liso', AZUL);
  pano('izq', tz0, tz1, 3, 7.4, tx0 - 0.03, 'liso', 0x35558a);
  pano('frente', tx0 + 1.5, tx1 - 0.4, 3.4, 6.6, tz0 - 0.03, 'concreto', 0xa39a8a);
  const e0 = tx0 - 0.35, e1 = tx1 + 0.3, f0 = tz0 - 0.4, f1 = tz1 + 0.4;
  caja(e0, e1, 7.4, 7.55, f0, f1, 'liso', AZUL);
  const mx = (e0 + e1) / 2, mz = (f0 + f1) / 2, d = 0.15, yt = 8.6;
  cuad([e0, 7.55, f0], [e1, 7.55, f0], [mx + d, yt, mz - d], [mx - d, yt, mz - d], 'liso', AZUL);
  cuad([e0, 7.55, f1], [e1, 7.55, f1], [mx + d, yt, mz + d], [mx - d, yt, mz + d], 'liso', AZUL);
  cuad([e0, 7.55, f0], [e0, 7.55, f1], [mx - d, yt, mz + d], [mx - d, yt, mz - d], 'liso', 0x4a74b0);
  cuad([e1, 7.55, f0], [e1, 7.55, f1], [mx + d, yt, mz + d], [mx + d, yt, mz - d], 'liso', 0x4a74b0);
  techo(mx - d, mx + d, mz - d, mz + d, yt, 'liso', AZUL);
}
