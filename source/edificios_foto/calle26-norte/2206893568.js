export const medidas = { ancho: 55.1, fondo: 98.1, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694a, BR2 = 0x8f573d, GR = 0xa3a8a6, GR2 = 0x868c8b, LV = 0xc9cfd2;
  const JU = 0x7d8382, DK = 0x24272a, VI = 0x3b474f, MA = 0xc4c8c8, RO = 0x77797a, ST = 0x70777a;
  const X0 = 4, X1 = 54.5, Z0 = 5, Z1 = 78;
  const yB = 11.3, yW = 13.2, yL = 14.9, yR = 17.2, yT = 18;

  // ---------- Main massing ----------
  caja(X0, X1, 0, yB, 6.6, Z1, 'ladrillo', BR);
  // front brick skin, built around the deep window recess
  const r0 = 11, r1 = 28.5, ry0 = 0.9, ry1 = 4.4;
  caja(X0, r0, 0, yB, Z0, 6.6, 'ladrillo', BR);
  caja(r1, X1, 0, yB, Z0, 6.6, 'ladrillo', BR);
  caja(r0, r1, 0, ry0, Z0, 6.6, 'ladrillo', BR);
  caja(r0, r1, ry1, yB, Z0, 6.6, 'ladrillo', BR);
  rejilla(r0, r1, ry0, ry1, 5, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, 6.6, {vidrio: 0x263038, marco: 0x3a3e40, nx: 2, ny: 2});
  }, {margenX: 0.08, margenY: 0.05});

  // upper metal-clad storey and parapets
  caja(X0, X1, yB, yR, Z0, Z1, 'liso', GR);
  caja(X0, X1, yR, yT, Z0, Z0 + 0.35, 'liso', GR);
  caja(X0, X1, yR, yT, Z1 - 0.35, Z1, 'liso', GR);
  caja(X0, X0 + 0.35, yR, yT, Z0 + 0.35, Z1 - 0.35, 'liso', GR);
  caja(X1 - 0.35, X1, yR, yT, Z0 + 0.35, Z1 - 0.35, 'liso', GR);
  techo(X0 + 0.35, X1 - 0.35, Z0 + 0.35, Z1 - 0.35, yR + 0.02, 'concreto', RO);

  // ---------- Grey corner tower, full height ----------
  caja(3.3, 8.6, 0, 18.4, 3.4, 10, 'liso', GR);
  caja(8.6, 9.6, yB, 18.2, 4.2, 6, 'liso', GR2);
  for (let k = 1; k < 13; k++) {
    const y = k * 1.4;
    pano('frente', 3.3, 8.6, y, y + 0.05, 3.38, 'liso', JU);
    pano('izq', 3.4, 10, y, y + 0.05, 3.28, 'liso', JU);
  }
  pano('frente', 5.92, 5.97, 0, 18.4, 3.375, 'liso', JU);
  pano('izq', 6.67, 6.72, 0, 18.4, 3.275, 'liso', JU);

  // ---------- Front: ribbon glazing, louvres, panelled crown ----------
  const F0 = 9.6, F1 = X1;
  caja(F0, F1, yB - 0.18, yB, Z0 - 0.12, Z0, 'concreto', 0xb5b1a8);
  rejilla(F0, F1, yB, yW, 8, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, Z0, {vidrio: VI, marco: MA, nx: 4, ny: 2});
  }, {margenX: 0.14, margenY: 0.05});
  caja(F0, F1, yW, yL, Z0 - 0.18, Z0, 'metal', LV);
  for (let k = 0; k < 8; k++) {
    const y = yW + 0.08 + k * 0.21;
    caja(F0, F1, y, y + 0.07, Z0 - 0.25, Z0 - 0.18, 'metal', 0xdde1e3);
  }
  for (const y of [15.9, 16.9]) pano('frente', F0, F1, y, y + 0.05, Z0 - 0.02, 'liso', JU);
  for (let i = 1; i < 16; i++) {
    const x = F0 + i * (F1 - F0) / 16;
    pano('frente', x - 0.02, x + 0.02, yL, yT, Z0 - 0.025, 'liso', JU);
  }
  caja(F0, F1, yT, yT + 0.1, Z0 - 0.06, Z0 + 0.4, 'metal', 0xb7bcbb);

  // discreet brick courses
  for (const y of [4.75, 8.3]) pano('frente', 8.6, X1, y, y + 0.09, Z0 - 0.02, 'ladrillo', BR2);
  caja(8.6, 30.5, 0, 0.4, Z0 - 0.06, Z0, 'concreto', 0x8c8983);
  caja(43.5, X1, 0, 0.4, Z0 - 0.06, Z0, 'concreto', 0x8c8983);

  // ---------- Low brick entrance pavilion ----------
  const P0 = 30.5, P1 = 43.5;
  caja(P0, P1, 0, 3.7, 2.6, Z0, 'ladrillo', BR);
  caja(P0, P0 + 3.4, 0, 3.7, 1.4, 2.6, 'ladrillo', BR);
  caja(P1 - 0.7, P1, 0, 3.7, 1.4, 2.6, 'ladrillo', BR);
  caja(37.6, 38.2, 0, 3.1, 1.5, 2.1, 'ladrillo', BR);
  caja(P0 + 3.4, P1 - 0.7, 3.1, 3.7, 1.4, 2.6, 'liso', DK);
  caja(P0 + 3.2, P1, 3.05, 3.2, 0.5, 1.4, 'metal', DK);
  caja(P0 - 0.1, P1 + 0.1, 3.7, 3.88, 1.3, Z0, 'concreto', 0x9d8a7c);
  ventana('frente', P0 + 0.8, P0 + 2.6, 1.1, 2.6, 1.4, {vidrio: VI, marco: DK, nx: 2});
  ventana('frente', 34.1, 37.5, 0.05, 3, 2.6, {vidrio: VI, marco: DK, nx: 4});
  ventana('frente', 38.3, 42.6, 0.05, 3, 2.6, {vidrio: VI, marco: DK, nx: 4});
  ventana('izq', 2.9, 4.5, 1.1, 2.6, P0, {vidrio: VI, marco: DK, nx: 2});

  // ---------- Left side ----------
  const rows = [[1.1, 2.9], [4.7, 6.5], [8.3, 10.1]];
  const small = {vidrio: VI, marco: 0x4a4644, grosor: 0.06};
  for (let i = 0; i < 12; i++) {
    const z = 11.6 + i * 5.55;
    if (z > 27.5 && z < 38) continue;
    for (const r of rows) {
      ventana('izq', z, z + 1.05, r[0], r[1], X0, small);
      ventana('izq', z + 1.75, z + 2.8, r[0], r[1], X0, small);
    }
  }
  // grey vertical piers dividing the long side
  caja(3.5, X0, 0, 18.3, 40, 42.5, 'liso', GR);
  caja(3.5, X0, 0, 18.3, 74.8, Z1, 'liso', GR);
  const sideRibbon = (cara, p, s, za, zb, n) => {
    rejilla(za, zb, yB, yW, n, 1, (a0, a1, b0, b1) => {
      ventana(cara, a0, a1, b0, b1, p, {vidrio: VI, marco: MA, nx: 3});
    }, {margenX: 0.2, margenY: 0.08});
    for (const y of [yL, 15.9, 16.9]) pano(cara, za, zb, y, y + 0.05, p + s * 0.02, 'liso', JU);
  };
  sideRibbon('izq', X0, -1, 10, 29.8, 4);
  sideRibbon('izq', X0, -1, 42.5, 74.8, 6);

  // ---------- Exterior metal stair on the left ----------
  const sx0 = 1.1, sx1 = X0, sz0 = 30, sz1 = 37.6, H = 3.7;
  for (const z of [sz0, sz1 - 0.2]) {
    caja(sx0, sx0 + 0.2, 0, 14.8, z, z + 0.2, 'metal', ST);
    caja(sx1 - 0.2, sx1, 0, 14.8, z, z + 0.2, 'metal', ST);
  }
  caja(0.9, sx1, 14.8, 15.1, sz0 - 0.4, sz1 + 0.4, 'metal', 0x50575a);
  for (let k = 0; k < 4; k++) {
    const y = k * H;
    if (k > 0) {
      caja(sx0, sx1, y - 0.18, y, sz0, 31.6, 'metal', GR2);
      caja(sx0, sx0 + 0.14, y - 0.25, y, 31.6, sz1, 'metal', GR2);
      baranda('izq', sz0, sz1, y, sx0 + 0.07, {alto: 1.05, color: 0xaeb4b5, cada: 0.95});
      baranda('frente', sx0, sx1, y, sz0 + 0.07, {alto: 1.05, color: 0xaeb4b5, cada: 0.95});
    }
    if (k < 3) {
      const m = y + H / 2;
      caja(sx0, sx1, m - 0.18, m, 36, sz1, 'metal', GR2);
      cuad([1.3, y, 31.6], [2.45, y, 31.6], [2.45, m, 36], [1.3, m, 36], 'metal', ST);
      cuad([2.6, m, 36], [3.8, m, 36], [3.8, y + H, 31.6], [2.6, y + H, 31.6], 'metal', ST);
    }
  }
  for (let k = 1; k < 4; k++) pano('izq', 32.6, 33.7, k * H, k * H + 2.2, X0 - 0.02, 'metal', 0x4b5052);

  // ---------- Right side ----------
  for (let i = 0; i < 11; i++) {
    const z = 10 + i * 6.2;
    for (const r of rows) {
      ventana('der', z, z + 1.05, r[0], r[1], X1, small);
      ventana('der', z + 1.75, z + 2.8, r[0], r[1], X1, small);
    }
  }
  sideRibbon('der', X1, 1, 8, 76, 11);

  // ---------- Back ----------
  for (let i = 0; i < 9; i++) {
    const x = 14 + i * 4.4;
    for (const r of rows) ventana('fondo', x, x + 1.8, r[0], r[1], Z1, {vidrio: VI, marco: 0x4a4644, nx: 2});
  }
  rejilla(X0, X1, yB, yW, 8, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, Z1, {vidrio: VI, marco: MA, nx: 3});
  }, {margenX: 0.2, margenY: 0.08});
  for (const y of [yL, 15.9, 16.9]) pano('fondo', X0, X1, y, y + 0.05, Z1 + 0.02, 'liso', JU);

  // low rear annex and its connecting link
  caja(4.5, 9, 0, 3.4, Z1, 85.3, 'ladrillo', BR);
  caja(0.6, 11.8, 0, 4.2, 85.3, 97.4, 'ladrillo', BR);
  caja(0.5, 11.9, 4.2, 4.5, 85.2, 97.5, 'concreto', 0x9a9c99);
  for (let i = 0; i < 3; i++) {
    ventana('izq', 86.8 + i * 3.5, 88.8 + i * 3.5, 1.2, 3, 0.6, {vidrio: VI, marco: MA, nx: 2});
    ventana('der', 86.8 + i * 3.5, 88.8 + i * 3.5, 1.2, 3, 11.8, {vidrio: VI, marco: MA, nx: 2});
  }
  ventana('izq', 80, 83.5, 0.9, 2.8, 4.5, {vidrio: VI, marco: MA, nx: 3});
  pano('fondo', 4.5, 7.5, 0, 3, 97.42, 'metal', 0x6c7274);

  // ---------- Roof equipment and skylights ----------
  caja(16, 25, yR, 19.4, 28, 36, 'liso', GR2);
  caja(15.9, 25.1, 19.4, 19.55, 27.9, 36.1, 'metal', 0x9da3a3);
  for (let k = 0; k < 6; k++) pano('frente', 16.5, 24.5, 17.6 + k * 0.28, 17.7 + k * 0.28, 27.98, 'metal', 0x5d6466);
  for (let i = 0; i < 5; i++) {
    const z = 42 + i * 6;
    caja(20, 40, yR, 17.6, z, z + 3, 'metal', GR2);
    cuad([20, 17.6, z], [40, 17.6, z], [40, 18.3, z + 1.5], [20, 18.3, z + 1.5], 'vidrio', 0x71848e);
    cuad([20, 17.6, z + 3], [40, 17.6, z + 3], [40, 18.3, z + 1.5], [20, 18.3, z + 1.5], 'vidrio', 0x71848e);
  }
  for (let i = 0; i < 4; i++) caja(34 + i * 4, 36.2 + i * 4, yR, 18.7, 29, 31.4, 'metal', 0xb0b5b4);
}
