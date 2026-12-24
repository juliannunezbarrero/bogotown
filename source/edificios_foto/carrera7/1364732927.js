export const medidas = { ancho: 15.7, fondo: 26.9, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb3a487, CON2 = 0xc4b392, TEX = 0x93866a, OSC = 0x34353b, LAD = 0xb06a48;
  const VERDE = 0x1c4a35, ROJO = 0xc4262c, VID = 0x8fa3a8, VOSC = 0x3a4548, MAR = 0xb9b6aa, BEI = 0xb8ab93;
  const X0 = 0.15, X1 = 15.58;

  // ---------- FRONT VOLUME: ground floor ----------
  caja(X0, X1, 0, 5.0, 3.0, 7.1, 'concreto', BEI);
  caja(3.25, 12.7, 0, 5.0, 0.12, 3.0, 'concreto', CON);
  caja(0.05, 1.5, 0, 5.0, 0, 3.0, 'concreto', CON2);
  caja(14.9, 15.62, 0, 5.0, 0, 3.0, 'concreto', CON);
  caja(3.25, 3.85, 0, 5.0, 0, 0.12, 'concreto', CON2);
  // left entrance, recessed dark slatted door
  caja(1.5, 3.25, 0, 5.0, 1.0, 3.0, 'concreto', CON);
  caja(1.5, 3.25, 4.3, 5.0, 0, 1.0, 'concreto', CON2);
  caja(1.5, 3.25, 0, 0.18, 0.15, 1.0, 'concreto', 0x9a9284);
  caja(1.55, 3.2, 0.18, 4.25, 0.93, 1.0, 'liso', 0x231c19);
  for (let i = 0; i <= 10; i++) {
    const x = 1.57 + i * 0.158;
    caja(x, x + 0.04, 0.18, 4.25, 0.88, 0.93, 'metal', 0x3a302a);
  }
  caja(1.55, 3.2, 2.7, 2.8, 0.87, 0.93, 'metal', 0x3a302a);

  // right entrance: stairs, glass door, shutter
  caja(12.7, 14.9, 4.1, 5.0, 0.05, 3.0, 'liso', 0x2a2c2c);
  for (let i = 0; i < 8; i++) {
    const z = 0.6 + i * 0.24, h = 0.18 * (i + 1);
    caja(12.7, 14.9, 0, h, z, 3.0, 'concreto', 0x8f8a80);
    caja(12.7, 14.9, h - 0.03, h + 0.005, z - 0.02, z + 0.03, 'liso', 0xcfcac0);
  }
  ventana('frente', 12.8, 13.8, 1.45, 3.5, 2.98, {vidrio: VOSC, marco: 0x8c8f8f});
  ventana('frente', 13.8, 14.8, 1.45, 3.5, 2.98, {vidrio: VOSC, marco: 0x8c8f8f});
  caja(12.78, 14.85, 3.5, 4.1, 0.3, 0.42, 'metal', 0x6d6f70);
  for (let i = 0; i < 5; i++) caja(12.78, 14.85, 3.52 + i * 0.12, 3.56 + i * 0.12, 0.27, 0.3, 'metal', 0x4a4c4d);
  caja(12.65, 12.78, 0, 4.1, 0.0, 0.3, 'metal', 0x25282a);
  caja(14.82, 14.92, 0, 4.1, -0.02, 0.3, 'metal', 0x25282a);
  pano('izq', 0.3, 2.98, 0, 4.1, 14.88, 'ladrillo', 0xd3cdc0);
  aviso('izq', 0.6, 2.2, 3.0, 3.5, 14.86, 'PAPA JOHNS', {fondo: 0xd3cdc0, tinta: ROJO});
  aviso('izq', 0.6, 2.4, 2.5, 2.9, 14.86, 'MEJORES INGREDIENTES.', {fondo: 0xd3cdc0, tinta: 0x33332f});
  aviso('izq', 0.6, 2.4, 2.0, 2.4, 14.86, 'MEJOR PIZZA.', {fondo: 0xd3cdc0, tinta: 0x33332f});

  // irregular stone base
  const sx0 = 3.85, sx1 = 12.65, sy1 = 1.45, nx = 24, ny = 4;
  caja(sx0, sx1, 0, sy1, 0.02, 0.12, 'concreto', 0x5f574a);
  const tonos = [0xb7a684, 0xa39778, 0xc2ae88, 0x9b917c, 0xb09a70, 0xa8752f, 0xbcae94, 0x8f8672];
  const vert = (i, j) => {
    const a = Math.sin(i * 12.99 + j * 78.23) * 43.7, b = Math.sin(i * 39.35 + j * 11.13) * 24.6;
    const ja = a - Math.floor(a) - 0.5, jb = b - Math.floor(b) - 0.5;
    const ix = i > 0 && i < nx, iy = j > 0 && j < ny;
    return [sx0 + (sx1 - sx0) * i / nx + (ix ? ja * 0.26 : 0), sy1 * j / ny + (iy ? jb * 0.24 : 0)];
  };
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const q = [vert(i, j), vert(i + 1, j), vert(i + 1, j + 1), vert(i, j + 1)];
    const cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
    const r = q.map(p => [cx + (p[0] - cx) * 0.93, cy + (p[1] - cy) * 0.93, 0.0]);
    cuad(r[0], r[1], r[2], r[3], 'concreto', tonos[(i * 5 + j * 3 + ((i * j) % 7)) % 8]);
  }
  // soldier course under the shop window
  caja(sx0, sx1, 1.45, 1.66, -0.04, 0.12, 'concreto', 0x7d705a);
  for (let i = 0; i < 58; i++) {
    const x = sx0 + 0.02 + i * (sx1 - sx0) / 58;
    caja(x, x + 0.115, 1.46, 1.65, -0.1, -0.04, 'concreto', i % 3 ? 0xb39f7c : 0xa08e6e);
  }
  // vent grate
  caja(8.8, 9.45, 0.3, 0.95, -0.05, 0.05, 'metal', 0x26282a);
  pano('frente', 8.87, 9.38, 0.37, 0.88, -0.06, 'liso', 0xd2d0c8);
  for (let i = 1; i < 6; i++) {
    caja(8.87 + i * 0.085 - 0.01, 8.87 + i * 0.085 + 0.01, 0.37, 0.88, -0.075, -0.05, 'metal', 0x3a3c3e);
    caja(8.87, 9.38, 0.37 + i * 0.085 - 0.01, 0.37 + i * 0.085 + 0.01, -0.075, -0.05, 'metal', 0x3a3c3e);
  }
  // address plaque
  caja(11.45, 12.65, 1.0, 1.5, -0.12, 0.05, 'concreto', 0xc9b78f);
  aviso('frente', 11.5, 12.6, 1.23, 1.47, -0.13, 'CRA.7 N.80A-36', {fondo: 0xc9b78f, tinta: 0x4a3f2c});
  aviso('frente', 11.75, 12.35, 1.04, 1.22, -0.13, 'Adalid', {fondo: 0xc9b78f, tinta: 0x927a4a});

  // shopfront glass
  caja(3.85, 12.65, 1.66, 1.75, -0.08, 0.12, 'metal', 0xb4b6b4);
  const vit = [3.85, 6.6, 9.3, 12.65];
  for (let i = 0; i < 3; i++)
    ventana('frente', vit[i], vit[i + 1], 1.75, 4.1, 0.11, {vidrio: VOSC, marco: 0xa9adab, grosor: 0.05});
  // logo on the left pane
  aviso('frente', 4.4, 6.3, 2.45, 3.0, 0.04, 'PAPA JOHNS', {fondo: 0xe9e4d8, tinta: ROJO});
  aviso('frente', 4.95, 5.75, 3.0, 3.22, 0.04, 'PIZZA', {fondo: VERDE, tinta: 0xffffff});

  // green sign band
  caja(3.7, 14.95, 4.1, 5.0, -0.14, 0.05, 'liso', VERDE);
  aviso('frente', 4.55, 6.9, 4.3, 4.8, -0.15, '705-0505', {fondo: VERDE, tinta: 0xf2f2ee});
  aviso('frente', 10.75, 14.05, 4.56, 4.88, -0.15, 'MEJORES INGREDIENTES.', {fondo: VERDE, tinta: 0xf2f2ee});
  aviso('frente', 10.75, 12.65, 4.22, 4.54, -0.15, 'MEJOR PIZZA.', {fondo: VERDE, tinta: 0xf2f2ee});
  // projecting logo, stepped arch
  caja(7.65, 9.85, 4.08, 4.62, -0.28, -0.1, 'liso', 0xe9e4d8);
  caja(7.85, 9.65, 4.62, 4.76, -0.28, -0.1, 'liso', 0xe9e4d8);
  caja(8.15, 9.35, 4.76, 4.86, -0.28, -0.1, 'liso', 0xe9e4d8);
  aviso('frente', 7.7, 9.8, 4.12, 4.7, -0.29, 'PAPA JOHNS', {fondo: 0xe9e4d8, tinta: ROJO});
  caja(8.3, 9.2, 4.78, 5.06, -0.33, -0.1, 'liso', 0x173c2c);
  aviso('frente', 8.34, 9.16, 4.81, 5.03, -0.34, 'PIZZA', {fondo: 0x173c2c, tinta: 0xffffff});

  // ---------- FRONT VOLUME: floors 2 and 3 ----------
  caja(X0, X1, 5.0, 11.1, 0.22, 7.1, 'concreto', BEI);
  caja(0.05, 15.66, 5.0, 5.22, -0.16, 0.3, 'concreto', CON);
  caja(0.05, 15.66, 5.22, 5.5, -0.26, 0.3, 'concreto', CON2);
  // piers
  caja(0.05, 0.35, 5.5, 11.1, -0.04, 0.3, 'concreto', CON);
  caja(7.3, 7.62, 5.5, 11.1, -0.1, 0.3, 'concreto', CON2);
  caja(15.36, 15.64, 5.5, 11.1, -0.06, 0.3, 'concreto', CON);
  for (let f = 0; f < 2; f++) {
    const b = 5.5 + f * 2.75;
    // left bay: low dark spandrel, tall windows
    caja(0.35, 7.3, b, b + 0.58, 0.1, 0.25, 'liso', OSC);
    caja(0.35, 7.3, b + 0.58, b + 0.68, 0.0, 0.25, 'concreto', CON);
    caja(3.15, 3.45, b + 0.68, b + 2.55, 0.02, 0.25, 'concreto', CON);
    const iz = [[0.35, 2.3], [2.3, 3.15], [3.45, 4.4], [4.4, 6.55], [6.55, 7.3]];
    iz.forEach((w, k) => {
      ventana('frente', w[0], w[1], b + 0.68, b + 2.55, 0.21, {vidrio: VID, marco: MAR, grosor: 0.05});
      if (k === 1 || k === 2 || k === 4)
        caja(w[0] + 0.04, w[1] - 0.04, b + 2.1, b + 2.15, 0.14, 0.22, 'metal', MAR);
    });
    // right bay: textured spandrel, shorter windows
    caja(7.62, 15.36, b, b + 1.08, 0.0, 0.25, 'concreto', TEX);
    caja(7.5, 15.5, b + 1.08, b + 1.18, -0.12, 0.25, 'concreto', 0x9c8a6a);
    caja(11.05, 11.33, b + 1.18, b + 2.55, -0.02, 0.25, 'concreto', CON);
    const de = [[7.62, 9.87], [9.87, 11.05], [11.33, 13.86], [13.86, 15.36]];
    de.forEach((w, k) => {
      ventana('frente', w[0], w[1], b + 1.18, b + 2.55, 0.21, {vidrio: VID, marco: MAR, grosor: 0.05});
      if (k % 2) caja(w[0] + 0.04, w[1] - 0.04, b + 2.2, b + 2.25, 0.13, 0.22, 'metal', MAR);
    });
    // lintel / slab band
    caja(0.05, 15.64, b + 2.55, b + 2.75, -0.07, 0.3, 'concreto', CON2);
  }

  // ---------- FLOOR 4: recessed terrace under the roof slab ----------
  caja(0.05, 15.64, 10.95, 11.12, -0.16, 0.3, 'concreto', CON);
  caja(X0, X1, 11.1, 13.7, 1.6, 7.1, 'concreto', BEI);
  caja(0.1, 0.35, 11.1, 13.7, 0, 1.6, 'concreto', CON);
  caja(15.36, 15.6, 11.1, 13.7, 0, 1.6, 'concreto', CON);
  caja(7.35, 7.6, 11.1, 13.7, 1.35, 1.6, 'concreto', CON);
  rejilla(0.45, 7.3, 11.2, 13.5, 4, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 1.59, {vidrio: VOSC, marco: MAR}), {margenX: 0.04, margenY: 0});
  rejilla(7.65, 15.3, 11.2, 13.5, 4, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 1.59, {vidrio: VOSC, marco: MAR}), {margenX: 0.04, margenY: 0});
  baranda('frente', 0.35, 15.36, 11.12, 0.0, {alto: 0.95, color: 0x4b4743, cada: 0.16});
  for (let i = 1; i < 6; i++) {
    const x = 0.35 + i * 2.5;
    caja(x - 0.03, x + 0.03, 11.1, 12.07, -0.03, 0.04, 'metal', 0xaaa79c);
  }

  // roof slab and parapets
  caja(0.1, 15.62, 13.7, 13.95, -0.2, 7.1, 'concreto', 0x9c9282);
  techo(0.3, 15.4, 0.1, 6.9, 13.97, 'concreto', 0x7d7a74);
  caja(0.1, 15.62, 13.95, 14.35, -0.1, 0.1, 'liso', 0xd2cec4);
  caja(X0, 0.35, 13.95, 14.35, 0.1, 7.1, 'concreto', BEI);
  caja(15.38, X1, 13.95, 14.4, 0.1, 7.1, 'ladrillo', LAD);
  caja(0.35, 15.38, 13.95, 14.25, 6.9, 7.1, 'concreto', BEI);

  // ---------- RIGHT PARTY WALL: brick with concrete frame ----------
  pano('der', 0.3, 7.1, 0, 5.0, 15.63, 'ladrillo', LAD);
  pano('der', 0.3, 7.1, 5.0, 14.4, 15.6, 'ladrillo', LAD);
  for (const y of [5.15, 8.0, 10.85]) caja(15.5, 15.65, y, y + 0.3, 0.3, 7.1, 'concreto', 0xaa9f8c);
  for (const z of [1.0, 5.95]) caja(15.5, 15.65, 0, 13.7, z, z + 0.32, 'concreto', 0xaa9f8c);
  caja(15.36, 15.65, 14.4, 14.47, 0.1, 7.1, 'concreto', 0x77705f);
  // small steel lattice mast
  for (const z of [4.0, 4.36]) caja(15.57, 15.68, 11.1, 14.6, z, z + 0.05, 'metal', 0x4d3a32);
  for (let i = 0; i < 9; i++) {
    const y = 11.15 + i * 0.38, s = i % 2;
    caja(15.6, 15.67, y, y + 0.03, 4.0, 4.41, 'metal', 0x4d3a32);
    if (i < 8) cuad([15.67, y, s ? 4.38 : 4.02], [15.67, y + 0.05, s ? 4.38 : 4.02],
      [15.67, y + 0.42, s ? 4.02 : 4.38], [15.67, y + 0.37, s ? 4.02 : 4.38], 'metal', 0x4d3a32);
  }
  // downpipe and meter box at the right corner
  caja(15.48, 15.6, 0, 13.7, -0.24, -0.12, 'metal', 0x34393c);
  for (const y of [0.8, 2.6, 4.4, 6.4, 8.8, 11.0, 13.4]) caja(15.46, 15.62, y, y + 0.06, -0.24, 0.02, 'metal', 0x55595a);
  caja(14.95, 15.3, 5.75, 6.15, -0.2, 0.02, 'metal', 0x2b2b2b);

  // left party wall
  for (const y of [5.15, 8.0, 10.85]) caja(0.1, 0.3, y, y + 0.28, 0.3, 7.1, 'concreto', 0xa1967f);

  // ---------- CENTRAL LINK between the two light wells ----------
  caja(6.45, 11.85, 0, 13.4, 7.1, 12.25, 'concreto', BEI);
  caja(6.45, 11.85, 13.4, 13.7, 7.1, 12.25, 'concreto', 0x9c9282);
  techo(6.6, 11.7, 7.2, 12.1, 13.72, 'concreto', 0x7d7a74);

  // ---------- BACK VOLUME ----------
  caja(1.05, 8.0, 0, 11.1, 12.25, 25.25, 'concreto', BEI);
  caja(8.0, 15.5, 0, 11.1, 12.25, 26.0, 'concreto', BEI);
  techo(1.2, 8.0, 12.4, 25.1, 11.12, 'concreto', 0x7d7a74);
  techo(8.0, 15.35, 12.4, 25.85, 11.12, 'concreto', 0x7d7a74);
  caja(1.05, 1.25, 11.1, 11.5, 12.25, 25.25, 'concreto', CON);
  caja(15.3, 15.5, 11.1, 11.5, 12.25, 26.0, 'concreto', CON);
  caja(1.25, 8.0, 11.1, 11.5, 25.05, 25.25, 'concreto', CON);
  caja(8.0, 15.3, 11.1, 11.5, 25.8, 26.0, 'concreto', CON);
  caja(1.25, 15.3, 11.1, 11.5, 12.25, 12.45, 'concreto', CON);
  pano('der', 12.3, 25.95, 0, 11.1, 15.52, 'ladrillo', LAD);
  pano('izq', 12.3, 25.2, 0, 11.1, 1.03, 'ladrillo', LAD);
  for (const y of [2.6, 5.35, 8.1, 10.8]) {
    caja(15.4, 15.56, y, y + 0.28, 12.25, 26.0, 'concreto', 0xaa9f8c);
    caja(1.02, 1.2, y, y + 0.28, 12.25, 25.25, 'concreto', 0xaa9f8c);
  }

  // rear, light-well and upper side windows
  const op = {vidrio: VID, marco: MAR};
  for (let f = 0; f < 4; f++) {
    const y = 1.0 + f * 2.75;
    rejilla(1.4, 7.8, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => ventana('fondo', a0, a1, y0, y1, 25.25, op), {margenX: 0.2, margenY: 0});
    rejilla(8.2, 15.2, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => ventana('fondo', a0, a1, y0, y1, 26.0, op), {margenX: 0.2, margenY: 0});
    ventana('frente', 12.4, 15.0, y, y + 1.4, 12.25, {vidrio: VID, marco: MAR, nx: 2});
    ventana('frente', 1.8, 5.8, y, y + 1.4, 12.25, {vidrio: VID, marco: MAR, nx: 3});
  }
  for (const z of [14.2, 18.2, 22.2])
    ventana('der', z, z + 2.0, 8.9, 10.3, 15.52, {vidrio: VID, marco: MAR, nx: 2});
  for (const y of [1.2, 6.2, 8.95, 11.8]) {
    ventana('fondo', 1.4, 5.4, y, y + 1.4, 7.1, {vidrio: VID, marco: MAR, nx: 3});
    ventana('fondo', 12.4, 15.0, y, y + 1.4, 7.1, {vidrio: VID, marco: MAR, nx: 2});
    ventana('izq', 8.6, 10.8, y, y + 1.2, 6.45, {vidrio: VID, marco: MAR, nx: 2});
    ventana('der', 8.6, 10.8, y, y + 1.2, 11.85, {vidrio: VID, marco: MAR, nx: 2});
  }
}
