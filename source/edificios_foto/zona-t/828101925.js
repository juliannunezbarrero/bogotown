export const medidas = { ancho: 9.9, fondo: 21.0, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.9, D = 21.0;
  const BR = 0xb07f62, BR2 = 0xa67358, BR3 = 0x9a6a50, MARCO = 0x46332a, NEGRO = 0x241f1d;
  const CON = 0xa39a88, ACERO = 0x6d7274, VID = 0x3c4a50;

  // ---------- Main volumes ----------
  caja(1.3, W, 0, 7.5, 0.3, D, 'ladrillo', BR);
  caja(0, 1.3, 0, 7.5, 8, D, 'ladrillo', BR);
  // glazed atrium bay on the left, set back
  caja(0, 1.3, 0, 7.0, 0.6, 8, 'liso', 0x59605f);

  // ---------- Front brick skin, with recessed openings ----------
  caja(1.3, 3.05, 0, 8.0, 0, 0.3, 'ladrillo', BR);
  caja(6.6, W, 0, 8.0, 0, 0.3, 'ladrillo', BR);
  caja(3.05, 6.6, 5.6, 8.0, 0, 0.3, 'ladrillo', BR);
  caja(3.75, 6.6, 0, 3.65, 0, 0.3, 'ladrillo', BR);
  caja(3.05, 3.75, 3.2, 3.65, 0, 0.3, 'liso', MARCO);
  // coping course
  caja(1.3, W, 7.93, 8.02, -0.03, 0.33, 'ladrillo', BR3);
  // concrete lintel over the big window
  caja(3.3, 6.6, 5.6, 5.88, -0.04, 0.02, 'concreto', CON);

  // ---------- Large window with open tilting panes ----------
  caja(3.05, 6.6, 3.65, 3.77, -0.03, 0.3, 'liso', MARCO);
  caja(3.05, 6.6, 5.5, 5.6, -0.02, 0.3, 'liso', MARCO);
  caja(3.05, 3.15, 3.77, 5.5, -0.02, 0.3, 'liso', MARCO);
  caja(6.5, 6.6, 3.77, 5.5, -0.02, 0.3, 'liso', MARCO);
  caja(5.02, 5.16, 3.77, 5.5, -0.02, 0.3, 'liso', MARCO);
  ventana('frente', 3.15, 5.02, 3.77, 5.5, 0.3, {vidrio: VID, marco: MARCO, nx: 4, ny: 4, grosor: 0.06});
  ventana('frente', 5.16, 6.5, 3.77, 5.5, 0.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 4, grosor: 0.06});
  const hoja = (a0, a1, y0, y1) => {
    const zt = 0.25, zb = -0.06, yb = y0 + 0.07, yt = y1 - 0.02;
    cuad([a0, yb, zb], [a1, yb, zb], [a1, yt, zt], [a0, yt, zt], 'vidrio', 0xcbd6dc);
    caja(a0, a1, yb - 0.02, yb + 0.02, zb - 0.015, zb + 0.015, 'metal', MARCO);
    // side stiles
    cuad([a0, yb, zb - 0.01], [a0 + 0.035, yb, zb - 0.01], [a0 + 0.035, yt, zt - 0.01], [a0, yt, zt - 0.01], 'metal', MARCO);
    cuad([a1 - 0.035, yb, zb - 0.01], [a1, yb, zb - 0.01], [a1, yt, zt - 0.01], [a1 - 0.035, yt, zt - 0.01], 'metal', MARCO);
  };
  rejilla(3.15, 5.02, 3.77, 5.5, 4, 4, (a0, a1, y0, y1, i, j) => {
    if (i > 0) hoja(a0 + 0.02, a1 - 0.02, y0, y1);
  }, {margenX: 0, margenY: 0});
  rejilla(5.16, 6.5, 3.77, 5.5, 3, 4, (a0, a1, y0, y1) => {
    hoja(a0 + 0.02, a1 - 0.02, y0, y1);
  }, {margenX: 0, margenY: 0});

  // ---------- Entrance ----------
  ventana('frente', 3.05, 3.75, 0.05, 3.2, 0.3, {vidrio: 0x20282a, marco: NEGRO, nx: 2, ny: 6, grosor: 0.07});
  caja(3.05, 3.75, 0, 0.06, 0, 0.3, 'concreto', 0x77716a);
  caja(3.62, 3.67, 1.0, 1.7, 0.16, 0.3, 'metal', 0x8a8780);

  // ---------- Projecting brick screens in front of the ground floor ----------
  caja(3.75, 6.0, 0, 3.58, -0.9, 0, 'ladrillo', BR2);
  caja(3.72, 6.03, 3.58, 3.66, -0.93, 0, 'ladrillo', BR3);
  caja(6.2, 8.0, 0, 3.58, -0.6, 0, 'ladrillo', BR2);
  caja(6.17, 8.03, 3.58, 3.66, -0.63, 0, 'ladrillo', BR3);
  caja(6.0, 6.2, 0, 3.5, -0.12, 0, 'liso', NEGRO);

  // ---------- Sign, spotlights, plaque ----------
  aviso('frente', 6.95, 9.45, 5.93, 6.45, -0.03, 'Watakushi', {fondo: BR, tinta: 0x26231f});
  caja(9.38, 9.5, 6.36, 6.48, -0.07, 0, 'liso', 0xb8402c);
  for (const x of [7.4, 8.85]) {
    caja(x - 0.02, x + 0.02, 6.6, 6.64, -0.2, 0, 'metal', NEGRO);
    caja(x - 0.05, x + 0.05, 6.56, 6.69, -0.27, -0.16, 'metal', NEGRO);
  }
  caja(9.02, 9.6, 4.95, 5.3, -0.03, 0, 'liso', 0xcdb497);
  caja(9.72, 9.8, 5.65, 5.8, -0.12, 0, 'metal', 0x4b4b4b);

  // ---------- Left glazed bay ----------
  ventana('frente', 0, 1.3, 0.1, 3.05, 0.6, {vidrio: 0x35443f, marco: ACERO, nx: 2, ny: 2});
  caja(0, 1.3, 3.05, 3.6, 0.52, 0.6, 'liso', 0xc3c5c1);
  ventana('frente', 0, 1.3, 3.6, 5.45, 0.6, {vidrio: 0x5d7072, marco: ACERO, nx: 2, ny: 1});
  baranda('frente', 0.02, 1.28, 3.6, 0.53, {alto: 0.9, color: ACERO, vidrio: 0x9fb4b2});
  ventana('frente', 0, 1.3, 5.45, 6.95, 0.6, {vidrio: 0x5a4238, marco: ACERO, nx: 2, ny: 1});
  // timber louvres of the upper level
  for (let k = 0; k < 7; k++) {
    const y = 5.62 + k * 0.17;
    caja(0.07, 1.23, y, y + 0.05, 0.55, 0.6, 'liso', 0x70462f);
  }
  caja(0, 1.3, 6.95, 7.06, 0.5, 0.66, 'metal', ACERO);
  // sloping glass roof of the bay
  inclinado(0, 1.3, 7.05, 0.6, 7.5, 8, 'vidrio', 0x92a6ab);
  cuad([0, 7.0, 0.6], [0, 7.0, 8], [0, 7.5, 8], [0, 7.05, 0.6], 'vidrio', 0x92a6ab);
  for (let k = 0; k < 6; k++) {
    const z = 1.6 + k * 1.15, y = 7.05 + (z - 0.6) * 0.45 / 7.4;
    caja(0, 1.3, y - 0.05, y + 0.05, z - 0.03, z + 0.03, 'metal', ACERO);
  }

  // ---------- Climbing ivy covering the facade ----------
  const verdes = [0x3f5a2b, 0x4c6b33, 0x35502a, 0x587a3a, 0x2f4726];
  const h = (i, j) => ((i * 73 + j * 151 + i * j * 37 + i * i * 11) % 97) / 97;
  // continuous dark backing
  caja(1.38, 3.02, 3.7, 7.95, -0.07, 0, 'liso', 0x304824);
  caja(3.02, 5.5, 6.05, 7.95, -0.07, 0, 'liso', 0x304824);
  caja(5.5, 6.5, 6.75, 7.95, -0.07, 0, 'liso', 0x304824);
  caja(6.5, 8.0, 7.65, 7.95, -0.07, 0, 'liso', 0x304824);
  caja(2.3, 2.95, 0, 3.7, -0.07, 0, 'liso', 0x304824);
  const paso = 0.27;
  for (let i = 0; i < 25; i++) {
    for (let j = 0; j < 30; j++) {
      const r = h(i, j), s = h(j + 3, i + 5);
      const x = 1.45 + i * paso + (r - 0.5) * 0.12;
      const y = 0.12 + j * paso + (s - 0.5) * 0.12;
      let base;
      if (x < 3.0) base = 3.5 + 0.3 * r;
      else if (x < 5.5) base = 6.05 + 0.15 * r;
      else if (x < 6.55) base = 6.65 + 0.3 * r;
      else base = 7.55 + 0.1 * r;
      const columna = x > 2.25 && x < 2.93;
      if (y < base && !columna) continue;
      if (x > 8.1) continue;
      const a = 0.12 + 0.07 * s, b = 0.11 + 0.07 * r;
      caja(Math.max(1.3, x - a), x + a, Math.max(0, y - b), Math.min(8.1, y + b),
        -0.1 - 0.13 * h(i + 7, j + 2), 0, 'liso', verdes[(i * 3 + j * 7 + i * j) % 5]);
    }
  }
  // uneven growth spilling over the parapet
  for (let i = 0; i < 27; i++) {
    const r = h(i + 2, 9), x = 1.45 + i * 0.25;
    caja(x - 0.15, x + 0.15, 7.8, i === 4 ? 8.3 : 8.08 + 0.2 * r, -0.16 - 0.08 * r, 0.36, 'liso', verdes[(i * 2) % 5]);
  }

  // ---------- Roof ----------
  techo(1.3, W, 0.3, D, 7.52, 'concreto', 0x85817a);
  techo(0, 1.3, 8, D, 7.52, 'concreto', 0x85817a);
  caja(W - 0.2, W, 7.5, 7.9, 0.3, D, 'ladrillo', BR3);
  caja(0, 0.2, 7.5, 7.9, 8, D, 'ladrillo', BR3);
  caja(1.3, 1.5, 7.5, 7.9, 0.3, 8, 'ladrillo', BR3);
  caja(0.2, 1.3, 7.5, 7.9, 8, 8.2, 'ladrillo', BR3);
  caja(0.2, W - 0.2, 7.5, 7.9, D - 0.2, D, 'ladrillo', BR3);
  // skylights
  for (const z of [5, 9.5]) {
    caja(3.6, 7.4, 7.5, 7.75, z, z + 2.2, 'metal', ACERO);
    inclinado(3.6, 7.4, 7.76, z, 8.1, z + 1.1, 'vidrio', 0x8fa5ad);
    inclinado(3.6, 7.4, 8.1, z + 1.1, 7.76, z + 2.2, 'vidrio', 0x8fa5ad);
    for (const x of [3.6, 7.4]) {
      cuad([x, 7.75, z], [x, 7.75, z + 2.2], [x, 8.1, z + 1.1], [x, 7.76, z], 'metal', ACERO);
    }
  }
  // kitchen equipment
  caja(2.2, 3.5, 7.5, 8.2, 15.5, 16.7, 'metal', 0xa5a8a7);
  caja(6.6, 7.6, 7.5, 8.15, 16, 17, 'metal', 0x969a9a);
  caja(8.2, 8.6, 7.5, 8.25, 14, 14.4, 'metal', 0x8b8e8e);

  // ---------- Back facade ----------
  rejilla(0.6, W - 0.6, 4.0, 6.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1 - 0.3, D - 0.08, {vidrio: VID, marco: MARCO, nx: 2, ny: 2, saliente: 0.05});
    pano('fondo', a0 + 0.3, a1 - 0.3, y0, y1 - 0.3, D, 'vidrio', VID);
  }, {margenX: 0, margenY: 0});
  pano('fondo', 1.2, 2.3, 0, 2.3, D, 'metal', 0x4d4a46);
  pano('fondo', 4.0, 5.6, 1.1, 2.4, D, 'vidrio', VID);
  pano('fondo', 6.6, 8.2, 1.1, 2.4, D, 'vidrio', VID);
}
