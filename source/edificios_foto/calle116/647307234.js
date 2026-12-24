export const medidas = { ancho: 20.1, fondo: 30.1, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20.1, BLANCO = 0xe6e7e8, GRIS = 0x67686d, GRISOSC = 0x55565b;
  const MARCO = 0x24272a, NEGRO = 0x17191c, TEJA = 0x8b837b, REMATE = 0x3c3e42;
  const H = 14.2, RID = 16, Z1 = 13.5, Z2 = 15, ZF = 28.5, PASO = 2.7;

  // ---------- main volumes ----------
  caja(0, W, 0, H, 0, Z1, 'liso', BLANCO);
  caja(0.5, W - 0.5, 0, RID, Z1, Z2, 'liso', GRIS);
  caja(0, W, 0, H, Z2, ZF, 'liso', BLANCO);

  // ---------- gabled roof ----------
  inclinado(0, W, H + 0.05, 0.25, RID, Z1, 'concreto', TEJA);
  inclinado(0, W, RID, Z2, H + 0.05, ZF, 'concreto', TEJA);
  techo(0.5, W - 0.5, Z1, Z2, RID + 0.02, 'concreto', TEJA);
  for (const x of [0, W]) {
    cuad([x, H, 0], [x, H, Z1], [x, RID, Z1], [x, H + 0.05, 0], 'liso', BLANCO);
    cuad([x, H, Z2], [x, H, ZF], [x, H + 0.05, ZF], [x, RID, Z2], 'liso', BLANCO);
  }
  for (const [a, b] of [[0, 0.5], [W - 0.5, W]]) {
    pano('fondo', a, b, H, RID, Z1, 'liso', BLANCO);
    pano('frente', a, b, H, RID, Z2, 'liso', BLANCO);
  }

  // ---------- white parapets, stepped ----------
  caja(0, 2.95, 13.35, 14.35, -0.12, 0.25, 'liso', BLANCO);
  caja(0, 2.95, 14.35, 14.41, -0.15, 0.28, 'metal', REMATE);
  caja(2.95, 4.75, H, 14.26, -0.04, 0.28, 'metal', REMATE);
  caja(16.5, W, 13.35, 14.45, -0.12, 0.25, 'liso', BLANCO);
  caja(16.5, W, 14.45, 14.51, -0.15, 0.28, 'metal', REMATE);
  caja(14.5, 16.5, H, 14.26, -0.04, 0.28, 'metal', REMATE);

  // ---------- vertical fins beside the grey bay ----------
  caja(4.95, 5.85, 0, 15.2, -0.3, 1.3, 'liso', BLANCO);
  caja(4.9, 5.9, 15.2, 15.27, -0.35, 1.35, 'metal', REMATE);
  caja(4.7, 4.95, 0, 14.6, -0.15, 0.8, 'liso', BLANCO);
  caja(13.2, 14.15, 0, 15.2, -0.3, 1.3, 'liso', BLANCO);
  caja(13.15, 14.2, 15.2, 15.27, -0.35, 1.35, 'metal', REMATE);
  caja(14.15, 14.5, 0, 14.6, -0.15, 0.8, 'liso', BLANCO);

  // ---------- projecting grey central bay ----------
  const C0 = 5.35, C1 = 13.75, CM = 9.62;
  caja(C0 + 0.1, C1 - 0.1, 2.45, 14.35, -0.85, 0, 'liso', GRISOSC);
  for (let k = 0; k <= 4; k++) {
    const y0 = k === 0 ? 2.4 : 5.1 + (k - 1) * PASO;
    const y1 = k === 4 ? 14.4 : 3.6 + k * PASO;
    caja(C0, C1, y0, y1, -1.05, 0.1, 'liso', GRIS);
    caja(C0 - 0.04, C1 + 0.04, y1, y1 + 0.05, -1.1, 0.1, 'metal', REMATE);
  }

  // Glass tints suggest the different blinds and curtains, top floor last
  const vC = [
    [0xb4bdbf, 0xb9bfbe], [0x9ca99b, 0xaab2b4],
    [0x8f9da3, 0xa3aaa9], [0xbcc4c6, 0x8797a4]
  ];
  const vL = [[0xa9bbb8, 0x8b9b9d], [0x87978a, 0x7f8f90], [0x8fa09a, 0x8b9d9e], [0x9cabac, 0x93a4a8]];
  const vR = [[0x8f9f9f, 0x8a9b9a], [0xb3bcba, 0xb9bfba], [0x93a2a6, 0xb5b5a6], [0x94a8ab, 0xa3b2b2]];

  for (let k = 0; k < 4; k++) {
    const y0 = 3.65 + k * PASO, y1 = 5.1 + k * PASO;
    // central windows: large pane plus narrow sliding sash
    ventana('frente', C0 + 0.15, 8.75, y0, y1, -0.85, {vidrio: vC[k][0], marco: MARCO, grosor: 0.05, nx: k === 1 ? 2 : 1});
    ventana('frente', 8.75, CM - 0.12, y0, y1, -0.85, {vidrio: 0x7e8b90, marco: MARCO, grosor: 0.07, nx: 2});
    caja(CM - 0.12, CM + 0.12, y0, y1, -0.98, -0.8, 'liso', GRISOSC);
    ventana('frente', CM + 0.12, CM + 0.5, y0, y1, -0.85, {vidrio: 0x7e8b90, marco: MARCO, grosor: 0.06});
    ventana('frente', CM + 0.5, C1 - 0.15, y0, y1, -0.85, {vidrio: vC[k][1], marco: MARCO, grosor: 0.05});
    // glazed returns of the bay
    ventana('izq', -0.82, -0.32, y0, y1, C0 + 0.1, {vidrio: 0x9caaad, marco: MARCO, grosor: 0.05});
    ventana('der', -0.82, -0.32, y0, y1, C1 - 0.1, {vidrio: 0x9caaad, marco: MARCO, grosor: 0.05});

    // left white section
    ventana('frente', 0.5, 2.85, y0, y1, 0, {vidrio: vL[k][0], marco: MARCO, nx: 2, grosor: 0.06});
    ventana('frente', 3.05, 4.6, y0, y1, 0, {vidrio: vL[k][1], marco: MARCO, nx: 2, grosor: 0.06});
    // right white section
    ventana('frente', 14.65, 16.4, y0, y1, 0, {vidrio: vR[k][0], marco: MARCO, nx: 2, grosor: 0.06});
    ventana('frente', 16.65, 16.98, y0, y1, 0, {vidrio: 0x82908f, marco: MARCO, grosor: 0.05});
    ventana('frente', 16.98, 19.2, y0, y1, 0, {vidrio: vR[k][1], marco: MARCO, grosor: 0.06});

    // projecting white spandrels with sloped underside and dark sill
    const s0 = y0 - 1.0, s1 = y0 - 0.05;
    for (const [a, b] of [[0.3, 4.7], [14.5, 19.45]]) {
      caja(a, b, s0, s1, -0.32, 0, 'liso', BLANCO);
      caja(a, b, s1, s1 + 0.045, -0.35, 0, 'metal', REMATE);
      cuad([a, s0, -0.32], [b, s0, -0.32], [b, s0 - 0.16, 0], [a, s0 - 0.16, 0], 'liso', 0xcfd1d3);
    }
  }

  // ---------- ground floor ----------
  pano('frente', 5.85, 13.2, 0, 2.4, -0.02, 'liso', GRIS);
  ventana('frente', 0.5, 2.6, 0.9, 2.3, 0, {vidrio: 0x59666a, marco: MARCO, nx: 3});
  ventana('frente', 2.85, 4.6, 0.9, 2.3, 0, {vidrio: 0x59666a, marco: MARCO, nx: 2});
  ventana('frente', 6.0, 8.0, 0.5, 2.25, -0.02, {vidrio: 0x505c61, marco: 0xd5d7d8, nx: 8, ny: 2, grosor: 0.05});
  ventana('frente', 8.5, 9.8, 0.1, 2.25, -0.02, {vidrio: 0x505c61, marco: 0xd5d7d8, nx: 5, ny: 2, grosor: 0.05});
  for (const x of [8.1, 9.95, 11.35]) caja(x, x + 0.28, 0, 2.42, -0.4, 0, 'liso', BLANCO);
  // timber entrance door
  caja(10.32, 11.28, 0, 2.2, -0.1, 0, 'liso', 0x8c5c35);
  caja(10.42, 10.76, 0.2, 2.0, -0.13, -0.1, 'liso', 0x744826);
  caja(10.84, 11.18, 0.2, 2.0, -0.13, -0.1, 'liso', 0x744826);
  ventana('frente', 11.75, 13.1, 0.5, 2.25, -0.02, {vidrio: 0x505c61, marco: MARCO, nx: 5});
  ventana('frente', 14.65, 16.4, 0.9, 2.3, 0, {vidrio: 0x59666a, marco: MARCO, nx: 2});
  ventana('frente', 16.65, 19.2, 0.9, 2.3, 0, {vidrio: 0x59666a, marco: MARCO, nx: 3});

  // ---------- street wall and black railing ----------
  caja(0, W, 0, 2.2, -1.45, -1.27, 'liso', GRIS);
  caja(0, 0.18, 0, 2.2, -1.27, 0, 'liso', GRIS);
  caja(W - 0.18, W, 0, 2.2, -1.27, 0, 'liso', GRIS);
  cuad([W - 0.09, 2.2, -1.3], [W - 0.09, 2.2, 0], [W - 0.09, 3.3, 0], [W - 0.09, 2.25, -1.3], 'liso', GRIS);
  baranda('frente', 0.05, W - 0.05, 2.2, -1.36, {alto: 1.35, color: NEGRO, cada: 0.17});
  caja(0.05, W - 0.05, 3.32, 3.38, -1.39, -1.33, 'metal', NEGRO);
  caja(0.05, W - 0.05, 2.42, 2.47, -1.39, -1.33, 'metal', NEGRO);
  for (let i = 0; i <= 6; i++) {
    const x = 0.05 + i * (W - 0.18) / 6;
    caja(x, x + 0.08, 2.2, 3.6, -1.4, -1.32, 'metal', NEGRO);
  }
  for (let i = 0; i < 118; i++) {
    const x = 0.1 + i * 0.17;
    if (x > W - 0.1) break;
    cuad([x, 3.5, -1.36], [x + 0.025, 3.5, -1.36], [x + 0.025, 3.76, -1.47], [x, 3.76, -1.47], 'metal', NEGRO);
  }

  // ---------- right side: blank gable walls, grey window strip ----------
  pano('der', 0, Z1, 0, 0.7, W - 0.001 + 0.001, 'liso', GRIS);
  pano('der', Z2, ZF, 0, 0.7, W, 'liso', GRIS);
  for (let k = 0; k < 5; k++) {
    const y = 1.0 + k * PASO;
    ventana('der', Z1 + 0.25, Z2 - 0.25, y, y + 1.35, W - 0.5, {vidrio: 0x77868c, marco: MARCO, ny: 2});
    ventana('izq', Z1 + 0.25, Z2 - 0.25, y, y + 1.35, 0.5, {vidrio: 0x77868c, marco: MARCO, ny: 2});
    caja(W - 0.5, W - 0.35, y - 0.15, y, Z1, Z2, 'liso', GRISOSC);
  }

  // ---------- rear facade (inferred) ----------
  pano('fondo', 0, W, 0, 0.7, ZF, 'liso', GRIS);
  rejilla(0.5, W - 0.5, 0.35, 0.35 + 5 * PASO, 6, 5, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.65, y1 - 0.6, ZF,
      {vidrio: (i + j) % 3 === 0 ? 0xa4b0b1 : 0x83949a, marco: MARCO, nx: 2});
  });
  for (let k = 1; k < 5; k++) {
    caja(0.5, W - 0.5, k * PASO + 0.1, k * PASO + 0.3, ZF, ZF + 0.08, 'liso', GRIS);
  }
  caja(0, W, H, H + 0.12, ZF - 0.2, ZF + 0.08, 'metal', REMATE);
}
