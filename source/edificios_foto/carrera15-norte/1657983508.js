export const medidas = { ancho: 18, fondo: 23.7, alto: 18.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9663f, BR2 = 0x8f5538, BLANCO = 0xdcdad4, SOF = 0xcbc8c1, NEGRO = 0x1f1d1e;
  const TEJ = 0x2c2b2e, MARCO = 0x191718, VID = 0x35363c, VOSC = 0x1d1e23, CORT = 0x857d70;
  const PISO = 0x8a857c, LAD2 = 0x9c6a4c;
  const Y1 = 3.5, YS = 12.45, YT = 12.9, YP = 14.2;
  // horizontal underside, visible from below
  const bajo = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- MASSING ----------
  caja(0, 8.9, 0, Y1, 0, 10.9, 'ladrillo', BR);
  caja(13.1, 18, 0, Y1, 0.35, 10.9, 'ladrillo', BR);
  caja(8.9, 13.1, 0, Y1, 6, 10.9, 'liso', 0x3a3431);
  caja(0, 18, Y1, YT, 0, 10.9, 'ladrillo', BR);
  caja(4.8, 14, 0, YT, 10.9, 13.8, 'ladrillo', LAD2);
  caja(0, 18, 0, YT, 13.8, 23.6, 'ladrillo', LAD2);
  techo(0, 18, 0, 10.9, YT + 0.01, 'concreto', PISO);
  techo(4.8, 14, 10.9, 13.8, YT + 0.01, 'concreto', PISO);
  techo(0, 18, 13.8, 23.6, YT + 0.01, 'concreto', PISO);

  // ---------- CORNICE / TERRACE PARAPET ----------
  caja(0, 18, 12.5, YT, -1.4, 0, 'ladrillo', BR);
  caja(0, 18, 12.5, YP, -1.4, -1.15, 'ladrillo', BR);
  caja(0, 0.2, YT, YP, -1.15, 2, 'ladrillo', BR);
  caja(17.8, 18, YT, YP, -1.15, 2, 'ladrillo', BR);
  bajo(0, 18, -1.4, 0, YS, 'liso', SOF);
  pano('frente', 0, 18, YS, 12.56, -1.41, 'liso', SOF);
  pano('izq', -1.4, 0, YS, 12.5, 0, 'liso', SOF);
  pano('der', -1.4, 0, YS, 12.5, 18, 'liso', SOF);
  techo(0, 18, -1.15, 0, YT + 0.01, 'concreto', PISO);

  // ---------- PROJECTING GLASS BAY ----------
  const bx0 = 4.2, bx1 = 13.1, bz = -0.9;
  caja(bx0, bx1, Y1, YS, bz, 0, 'liso', NEGRO);
  bajo(bx0, bx1, bz, 0, Y1 - 0.01, 'liso', 0x2a2726);
  const filas = [3.5, 4.7, 6.45, 7.6, 9.45, 10.5, YS];
  const cols = [4.2, 5.62, 7.04, 8.46, 8.78, 10.22, 11.66, 13.1];
  for (let j = 0; j < 6; j++) {
    const vision = j % 2 === 1;
    for (let i = 0; i < 7; i++) {
      let c = vision ? VID : VOSC;
      if (j === 1 && i !== 3) c = i > 3 ? 0x8f8674 : 0x5d5048;
      if (j === 3 && i < 3) c = CORT;
      if (i === 3) c = VOSC;
      ventana('frente', cols[i], cols[i + 1], filas[j], filas[j + 1], bz - 0.01,
        { vidrio: c, marco: MARCO, grosor: 0.04, saliente: 0.04 });
    }
    ventana('izq', bz, 0, filas[j], filas[j + 1], bx0 - 0.01,
      { vidrio: vision ? VID : VOSC, marco: MARCO, grosor: 0.04, saliente: 0.04 });
    ventana('der', bz, 0, filas[j], filas[j + 1], bx1 + 0.01,
      { vidrio: vision ? VID : VOSC, marco: MARCO, grosor: 0.04, saliente: 0.04 });
  }
  aviso('frente', 10.75, 11.55, 5.42, 5.72, bz - 0.07, 'VENDO', { fondo: 0xc9382f, tinta: 0xffffff });
  aviso('frente', 10.75, 11.55, 5.1, 5.42, bz - 0.07, 'ARRIENDO', { fondo: 0xe8e4dc, tinta: 0xb02a24 });

  // ---------- SIDE WINDOWS OF THE MAIN FACADE ----------
  for (let j = 0; j < 3; j++) {
    const y0 = 4.15 + j * 3.04, y1 = y0 + 2.14;
    for (const [a, b, izq] of [[1.3, 2.7, true], [15.0, 16.4, false]]) {
      const c = (izq && j === 0) ? 0x6b6257 : (!izq && j === 0) ? 0x77726a : 0x3f4044;
      ventana('frente', a, b, y0, y1, -0.01, { vidrio: c, marco: MARCO, grosor: 0.08, saliente: 0.05 });
      const m = izq ? a + 0.45 : b - 0.45;
      caja(m - 0.03, m + 0.03, y0 + 0.06, y1 - 0.06, -0.06, 0, 'metal', MARCO);
      caja(a + 0.06, b - 0.06, y0 + 0.55, y0 + 0.61, -0.055, 0, 'metal', MARCO);
      if (izq && j === 0) {
        for (let k = 0; k < 9; k++)
          pano('frente', a + 0.1, b - 0.1, y0 + 0.72 + k * 0.15, y0 + 0.77 + k * 0.15, -0.035, 'liso', 0xa79c8a);
      }
    }
  }

  // ---------- GROUND FLOOR: CRUZ VERDE ----------
  caja(0, 3.9, 0, Y1 - 0.05, -0.06, 0, 'liso', BLANCO);
  caja(0.05, 3.65, 2.6, 3.36, -0.2, -0.06, 'liso', 0x17613a);
  aviso('frente', 0.5, 2.6, 2.68, 3.28, -0.21, 'Cruz Verde', { fondo: 0x17613a, tinta: 0xffffff });
  cuad([2.7, 2.6, -0.215], [2.95, 2.6, -0.215], [3.4, 3.36, -0.215], [3.15, 3.36, -0.215], 'liso', 0xd9b43a);
  cuad([2.95, 2.6, -0.215], [3.3, 2.6, -0.215], [3.65, 3.36, -0.215], [3.4, 3.36, -0.215], 'liso', 0x6fae45);
  ventana('frente', 0.15, 1.4, 0.3, 2.5, -0.07, { vidrio: 0x2f4a5c, marco: 0x24483a, nx: 2, ny: 1 });
  pano('frente', 0.25, 0.75, 0.9, 2.1, -0.12, 'liso', 0x2467a8);
  aviso('frente', 0.28, 0.72, 1.4, 1.8, -0.125, '30%', { fondo: 0x2467a8, tinta: 0xffffff });
  ventana('frente', 1.6, 2.4, 0.05, 2.5, -0.07, { vidrio: 0x3a3f40, marco: 0xe6e6e2 });
  for (let k = 1; k < 6; k++)
    caja(1.6 + k * 0.133 - 0.015, 1.6 + k * 0.133 + 0.015, 0.08, 2.45, -0.13, -0.06, 'metal', 0xe6e6e2);
  caja(1.62, 2.38, 1.1, 1.16, -0.13, -0.06, 'metal', 0xe6e6e2);
  ventana('frente', 2.4, 3.2, 0.05, 2.5, -0.07, { vidrio: 0x26232b, marco: 0x3a3836 });
  caja(3.9, 4.2, 0, Y1, -0.08, 0, 'ladrillo', BR2);
  caja(3.2, 3.9, 0, 0.3, -0.25, -0.06, 'ladrillo', BR2);

  // ---------- GROUND FLOOR: MIDDLE SHOP ----------
  caja(4.2, 8.4, 2.6, Y1 - 0.02, -0.1, 0, 'liso', BLANCO);
  caja(4.2, 8.4, 0, 0.14, -0.1, 0, 'liso', 0xb9b5ad);
  ventana('frente', 4.25, 5.25, 0.14, 2.6, -0.01, { vidrio: 0x59636a, marco: 0xb8babb });
  ventana('frente', 5.25, 7.75, 0.14, 2.6, -0.01, { vidrio: 0x59636a, marco: 0xb8babb });
  aviso('frente', 4.4, 5.3, 2.3, 2.56, -0.09, '118-26', { fondo: 0x24272a, tinta: 0xffffff });
  aviso('frente', 6.2, 7.1, 1.95, 2.25, -0.08, 'VENDO', { fondo: 0xf0eee8, tinta: 0xc62f2a });
  aviso('frente', 6.2, 7.1, 1.65, 1.95, -0.08, 'ARRIENDO', { fondo: 0xf0eee8, tinta: 0xc62f2a });
  aviso('frente', 6.2, 7.1, 1.3, 1.65, -0.08, '311 214 8918', { fondo: 0xf0eee8, tinta: 0x1c1c1c });
  caja(7.75, 8.4, 0.14, 2.6, -0.06, 0, 'liso', 0xd2d0ca);
  for (let k = 0; k < 14; k++)
    caja(7.77, 8.38, 0.2 + k * 0.17, 0.32 + k * 0.17, -0.09, -0.06, 'liso', 0xe6e4de);
  caja(8.4, 8.9, 0, Y1, -0.08, 0, 'ladrillo', BR2);

  // ---------- RECESSED ENTRANCE + GARAGE RAMP ----------
  bajo(8.9, 13.1, 0, 6, Y1 - 0.01, 'liso', 0x4a4541);
  techo(8.9, 10.5, 0, 1.5, 0.03, 'ladrillo', BR2);
  techo(10.5, 13.1, 0, 6, 0.03, 'concreto', 0x292828);
  for (let k = 0; k < 7; k++)
    caja(8.9, 10.5, 0, 0.17 * (k + 1), 1.5 + k * 0.32, k === 6 ? 6 : 1.82 + k * 0.32, 'concreto', 0xb0aaa0);
  caja(10.5, 10.62, 0, 1.25, 1.5, 6, 'ladrillo', BR2);
  baranda('der', 1.6, 5.9, 1.25, 10.56, { alto: 0.85, color: 0x1c1c1c, cada: 0.4 });
  ventana('frente', 9.0, 10.45, 1.2, 3.35, 5.99, { vidrio: 0x3d4448, marco: MARCO, nx: 2 });
  pano('frente', 10.8, 13.0, 0.03, 2.7, 5.98, 'metal', 0x1b1a1b);
  for (let k = 1; k < 7; k++)
    pano('frente', 10.8, 13.0, k * 0.38, k * 0.38 + 0.03, 5.96, 'metal', 0x3a393a);
  caja(12.85, 13.1, 0, 0.6, -0.9, 0.4, 'ladrillo', BR);
  caja(12.82, 13.13, 0.6, 0.67, -0.93, 0.4, 'ladrillo', BR2);

  // ---------- GROUND FLOOR: RIGHT SHOP ----------
  bajo(13.1, 18, 0, 0.35, Y1 - 0.01, 'liso', NEGRO);
  caja(13.1, 18, 2.95, Y1, 0.02, 0.35, 'liso', 0x201e1f);
  caja(13.1, 13.35, 0, 2.95, 0.05, 0.35, 'liso', NEGRO);
  caja(17.8, 18, 0, 2.95, 0.05, 0.35, 'ladrillo', BR2);
  ventana('frente', 13.35, 17.8, 2.25, 2.95, 0.34, { vidrio: 0x4a5662, marco: MARCO, nx: 4, saliente: 0.08 });
  const puertas = [13.35, 14.5, 15.65, 16.65, 17.8];
  for (let i = 0; i < 4; i++) {
    const a = puertas[i], b = puertas[i + 1];
    ventana('frente', a, b, 0.05, 2.25, 0.34, { vidrio: 0x70757a, marco: MARCO, grosor: 0.08, saliente: 0.08 });
    pano('frente', a + 0.1, b - (i === 2 ? 0.25 : 0.1), 0.15, i === 3 ? 2.0 : 2.14, 0.29, 'liso', 0xdedfdd);
  }
  pano('frente', 14.75, 15.4, 1.45, 2.0, 0.28, 'liso', 0xb9d3d8);
  caja(16.62, 16.68, 0.05, 2.25, 0.2, 0.35, 'metal', MARCO);

  // ---------- TERRACE: GLAZED ENCLOSURE (left) ----------
  const ex0 = 0.12, ex1 = 8.8, ez = -1.3, ey = 15.4;
  pano('frente', ex0, ex1, YP, ey, ez, 'vidrio', 0x8d887c);
  const anchos = [0.35, 1.5, 0.35, 1.55, 0.4, 1.9, 0.4, 1.83, 0.4];
  let px = ex0;
  for (let i = 0; i < anchos.length; i++) {
    const nx = Math.min(px + anchos[i], ex1);
    if (anchos[i] > 1) pano('frente', px + 0.04, nx - 0.04, YP + 0.08, ey - 0.08, ez - 0.02, 'liso', 0xa8a399);
    caja(px, px + 0.07, YP, ey, ez - 0.05, ez + 0.05, 'metal', 0x4b4239);
    px = nx;
  }
  caja(ex1 - 0.07, ex1, YP, ey, ez - 0.05, ez + 0.05, 'metal', 0x4b4239);
  caja(ex0, ex1, ey - 0.06, ey + 0.05, ez - 0.06, ez + 0.06, 'metal', 0x4b4239);
  caja(ex0, ex1, YP, YP + 0.07, ez - 0.05, ez + 0.05, 'metal', 0x4b4239);
  inclinado(ex0, ex1, ey + 0.03, ez, 15.95, 2, 'vidrio', 0x9a968b);
  for (let k = 0; k <= 6; k++) {
    const x = ex0 + k * (ex1 - ex0 - 0.07) / 6;
    inclinado(x, x + 0.07, ey + 0.06, ez, 15.98, 2, 'metal', 0x4b4239);
  }
  for (const x of [ex0, ex1])
    cuad([x, YT, ez], [x, YT, 2], [x, 15.95, 2], [x, ey, ez], 'vidrio', 0x8d8c86);

  // ---------- TERRACE: GLASS BALUSTRADE (right) ----------
  baranda('frente', 8.85, 17.9, YP, -1.28, { alto: 0.75, color: 0xb9bdbf, vidrio: 0xaab6bc });
  baranda('der', -1.25, 1.9, YP, 17.9, { alto: 0.75, color: 0xb9bdbf, vidrio: 0xaab6bc });

  // ---------- PENTHOUSE + DARK SLOPED ROOF ----------
  const qx0 = 0.15, qx1 = 17.85, YR = 18.2;
  caja(qx0, qx1, YT, 16, 2, 10.9, 'liso', 0x3a3533);
  for (let i = 0; i < 4; i++) {
    const a = 9.2 + i * 2.1;
    ventana('frente', a, a + 2.0, YT + 0.1, 15.6, 1.99, { vidrio: 0x33363b, marco: MARCO, nx: 2 });
  }
  caja(qx0, qx1, 15.8, YR, 3.2, 10.9, 'liso', TEJ);
  pano('frente', qx0, qx1, 15.8, 16, 1.8, 'liso', 0x232225);
  bajo(qx0, qx1, 1.8, 2.05, 15.8, 'liso', 0x232225);
  inclinado(qx0, qx1, 16, 1.8, YR, 3.2, 'liso', TEJ);
  for (const x of [qx0, qx1])
    cuad([x, 15.8, 1.8], [x, 15.8, 3.2], [x, YR, 3.2], [x, 16, 1.8], 'liso', 0x3b3a3d);
  techo(qx0, qx1, 3.2, 10.9, YR + 0.01, 'concreto', 0x4a4949);
  for (let i = 0; i < 6; i++) {
    const a = 1.2 + i * 2.7;
    ventana('fondo', a, a + 1.9, 13.6, 15.4, 10.91, { vidrio: 0x3f4449, marco: MARCO, nx: 2 });
  }

  // ---------- CHIMNEYS ----------
  for (const x of [3.7, 13.0]) {
    caja(x, x + 1.05, YT, 18.6, 0.8, 1.8, 'ladrillo', BR);
    caja(x + 0.1, x + 0.95, 18.6, 18.72, 0.9, 1.7, 'liso', 0x2a2827);
    caja(x - 0.06, x + 1.11, 18.72, 18.87, 0.74, 1.86, 'metal', 0x4d4a47);
  }

  // ---------- REAR ROOF PARAPETS + STAIR CORE ----------
  caja(0, 18, YT, 13.6, 23.4, 23.6, 'ladrillo', LAD2);
  caja(0, 0.2, YT, 13.6, 13.8, 23.4, 'ladrillo', LAD2);
  caja(17.8, 18, YT, 13.6, 13.8, 23.4, 'ladrillo', LAD2);
  caja(0.2, 4.8, YT, 13.6, 13.8, 14, 'ladrillo', LAD2);
  caja(14, 17.8, YT, 13.6, 13.8, 14, 'ladrillo', LAD2);
  caja(7.2, 11.2, YT, 15.6, 10.9, 15, 'liso', 0xa9a49a);
  techo(7.2, 11.2, 10.9, 15, 15.61, 'concreto', PISO);

  // ---------- BACK FACADE AND LIGHT WELLS ----------
  for (let j = 0; j < 4; j++) {
    const y0 = j === 0 ? 1.0 : 4.4 + (j - 1) * 3.04, y1 = y0 + 1.7;
    for (let i = 0; i < 5; i++) {
      const a = 1.1 + i * 3.45;
      ventana('fondo', a, a + 2.0, y0, y1, 23.61, { vidrio: 0x4a5055, marco: MARCO, nx: 2 });
    }
    if (j > 0) {
      caja(0, 18, y0 - 0.95, y0 - 0.75, 23.6, 23.66, 'concreto', 0xb5afa4);
      for (const a of [1.4, 15.0]) {
        ventana('fondo', a, a + 1.6, y0, y1, 10.91, { vidrio: 0x4a5055, marco: MARCO, nx: 2 });
        ventana('frente', a, a + 1.6, y0, y1, 13.79, { vidrio: 0x4a5055, marco: MARCO, nx: 2 });
      }
      ventana('izq', 11.6, 13.1, y0, y1, 4.79, { vidrio: 0x4a5055, marco: MARCO, nx: 2 });
      ventana('der', 11.6, 13.1, y0, y1, 14.01, { vidrio: 0x4a5055, marco: MARCO, nx: 2 });
    }
  }
}
