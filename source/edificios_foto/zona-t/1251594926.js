export const medidas = { ancho: 13.2, fondo: 22.9, alto: 17.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const G = 0x434b57, GD = 0x2f353e, J = 0x5d6672, CON = 0xa39e92, GRIS = 0x8f959b;
  const VID = 0x75868c, VOS = 0x35404a, MAR = 0xb4b9bb, NEG = 0x17181b, BEI = 0xcfc3a6;
  const L = 0.03, R = 13.08, B = 22.8;

  // granite tile joints on a wall rectangle
  const juntas = (cara, a0, a1, y0, y1, p) => {
    const q = (cara === 'frente' || cara === 'izq') ? p - 0.012 : p + 0.012;
    for (let k = Math.ceil((a0 + 0.08) / 0.62); k * 0.62 < a1 - 0.08; k++)
      pano(cara, k * 0.62 - 0.01, k * 0.62 + 0.01, y0, y1, q, 'liso', J);
    for (let k = Math.ceil((y0 + 0.06) / 0.43); k * 0.43 < y1 - 0.06; k++)
      pano(cara, a0, a1, k * 0.43 - 0.01, k * 0.43 + 0.01, q, 'liso', J);
  };
  // front granite block with joints
  const muro = (x0, x1, y0, y1) => {
    caja(x0, x1, y0, y1, 0, 0.8, 'liso', G);
    juntas('frente', x0, x1, y0, y1, 0);
  };
  const sofito = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- MASSING ----------
  caja(L, 9.3, 0, 15.2, 0.8, B, 'liso', G);
  caja(9.3, 12.8, 0, 15.2, 9.6, B, 'liso', G);
  caja(9.3, 12.9, 0, 3.6, 2.2, 9.6, 'liso', GD);
  caja(9.3, 12.9, 3.6, 17.1, 0.9, 9.6, 'liso', G);
  sofito(9.3, 12.9, 0.35, 2.2, 3.6, 'liso', 0xc9c7c0);

  // ---------- LEFT BODY, FRONT ----------
  // ground floor and second floor
  muro(L, 0.5, 0, 3.4);
  muro(3.5, 4.3, 0, 3.4);
  muro(8.6, 9.3, 0, 7.1);
  muro(L, 4.3, 3.4, 4.8);
  muro(L, 0.8, 4.8, 7.1);
  muro(3.2, 4.3, 4.8, 7.1);
  muro(0.8, 3.2, 6.75, 7.1);
  muro(4.3, 8.6, 6.85, 7.1);
  sofito(0.5, 3.5, 0, 0.8, 3.4, 'liso', GD);
  sofito(0.8, 3.2, 0, 0.8, 6.75, 'liso', GD);
  sofito(4.3, 8.6, 0, 0.8, 6.85, 'liso', GD);

  // roller shutter
  caja(0.5, 3.5, 0, 3.4, 0.45, 0.8, 'metal', 0x4b4e52);
  for (let i = 1; i < 22; i++)
    pano('frente', 0.6, 3.4, i * 0.15, i * 0.15 + 0.03, 0.435, 'liso', 0x2f3235);
  caja(0.5, 0.6, 0, 3.4, 0.35, 0.45, 'metal', 0x777b7e);
  caja(3.4, 3.5, 0, 3.4, 0.35, 0.45, 'metal', 0x777b7e);
  aviso('frente', 0.75, 3.15, 4.0, 4.5, -0.03, 'Bernarda Sabal', {fondo: G, tinta: 0xb3a88c});

  // second floor left window
  caja(0.8, 3.2, 4.8, 6.75, 0.5, 0.8, 'liso', GD);
  ventana('frente', 0.95, 3.1, 4.88, 6.68, 0.5, {vidrio: VOS, marco: 0x4b5157, nx: 2, ny: 1});
  pano('frente', 1.2, 1.95, 5.2, 6.4, 0.43, 'liso', 0xc3b3a8);

  // Malva shopfront
  caja(4.3, 8.6, 0, 0.3, 0.1, 0.8, 'liso', GD);
  caja(4.3, 8.6, 0.3, 3.3, 0.35, 0.8, 'liso', NEG);
  ventana('frente', 4.35, 8.55, 0.3, 3.3, 0.35, {vidrio: 0x59636a, marco: 0xd5d6d3, nx: 2, ny: 1, grosor: 0.08});
  caja(4.3, 8.6, 3.3, 3.95, 0, 0.8, 'liso', NEG);
  sofito(4.3, 8.6, 0, 0.8, 3.3, 'liso', NEG);
  aviso('frente', 5.5, 7.4, 3.42, 3.86, -0.03, 'MALVA', {fondo: NEG, tinta: 0xe5cf9c});
  for (let i = 0; i < 8; i++) {
    const x = 4.65 + i * 0.5;
    caja(x, x + 0.12, 3.12, 3.32, 0.08, 0.28, 'metal', 0x202124);
  }
  aviso('frente', 7.7, 8.4, 0.42, 1.12, 0.26, 'QR', {fondo: 0xe8e8e4, tinta: 0x222222});
  pano('frente', 4.55, 5.1, 0.4, 1.9, 0.27, 'liso', 0xc9ccca);

  // Malva second floor display window
  caja(4.3, 8.6, 3.95, 6.85, 0.45, 0.8, 'liso', GD);
  ventana('frente', 4.4, 8.52, 4.05, 6.78, 0.45, {vidrio: 0x536069, marco: 0x3b4045, nx: 1, ny: 1});
  pano('frente', 6.25, 7.45, 4.4, 6.65, 0.37, 'liso', 0xb59c83);
  pano('frente', 7.6, 8.4, 5.55, 6.2, 0.37, 'liso', 0xc5c7c5);

  // continuous canopy above second floor
  caja(0.15, 9.35, 7.08, 7.38, -0.45, 0.05, 'metal', 0x555d67);
  sofito(0.15, 9.35, -0.45, 0, 7.08, 'liso', GD);
  caja(9.3, 13.12, 6.98, 7.3, -0.1, 0.95, 'metal', GRIS);
  sofito(9.3, 13.12, -0.1, 0.35, 6.98, 'liso', GRIS);
  cuad([9.3, 7.3, -0.45], [10.0, 7.3, -0.1], [9.3, 7.3, -0.1], [9.3, 7.3, -0.45], 'metal', 0x555d67);

  // upper blank granite wall with two splayed openings
  muro(L, 0.7, 7.1, 15.2);
  muro(3.9, 9.3, 7.1, 15.2);
  muro(0.7, 3.9, 7.1, 8.3);
  muro(0.7, 3.9, 10.6, 11.6);
  muro(0.7, 3.9, 13.9, 15.2);
  [8.3, 11.6].forEach((h, i) => {
    const h1 = h + 2.3, t = h + 1.8;
    caja(0.95, 3.35, h, t + 0.05, 0.7, 0.8, 'liso', GD);
    cuad([0.7, h, 0], [1.0, h, 0.7], [1.0, t, 0.7], [0.7, h1, 0], 'liso', 0x363d47);
    cuad([3.9, h, 0], [3.3, h, 0.7], [3.3, t, 0.7], [3.9, h1, 0], 'liso', 0x363d47);
    cuad([0.7, h1, 0], [3.9, h1, 0], [3.3, t, 0.7], [1.0, t, 0.7], 'liso', 0x282e36);
    techo(0.7, 3.9, 0, 0.8, h + 0.005, 'liso', G);
    ventana('frente', 1.0, 3.3, h + 0.01, t, 0.7, {vidrio: VID, marco: MAR, nx: 1, ny: 1});
    if (i === 0) pano('frente', 1.07, 3.23, h + 0.07, h + 0.55, 0.63, 'liso', 0xcfd3d3);
  });
  // missing cladding tiles
  pano('frente', 4.0, 4.8, 7.86, 8.24, -0.02, 'concreto', 0x86796a);

  // ---------- RIGHT TOWER, FRONT ----------
  // dark corner pier, full height
  caja(12.65, R, 0, 17.1, 0.5, 1.4, 'liso', G);
  juntas('frente', 12.65, R, 7.3, 17.1, 0.5);
  juntas('frente', 12.65, R, 0, 3.6, 0.5);
  juntas('der', 0.5, 1.4, 0, 17.1, R);

  // projecting second floor showcase
  caja(9.3, 12.85, 3.6, 7.0, 0.35, 0.9, 'liso', GD);
  caja(9.3, 12.8, 3.6, 4.25, 0.22, 0.9, 'concreto', CON);
  sofito(9.3, 12.8, 0.22, 0.9, 3.595, 'concreto', CON);
  ventana('frente', 9.4, 12.65, 4.28, 6.95, 0.35, {vidrio: VOS, marco: 0x51575c, nx: 2, ny: 1});
  caja(12.72, 13.12, 4.0, 7.0, -0.05, 0.95, 'metal', GRIS);
  sofito(12.72, 13.12, -0.05, 0.95, 4.0, 'metal', GRIS);

  // recessed entrance
  ventana('frente', 9.4, 10.2, 0.05, 3.5, 2.2, {vidrio: VID, marco: MAR});
  ventana('frente', 10.25, 11.95, 0.02, 2.75, 2.2, {vidrio: 0x262b30, marco: NEG, nx: 2, ny: 1, grosor: 0.1});
  aviso('frente', 10.3, 11.9, 2.85, 3.3, 2.14, 'MALVA', {fondo: NEG, tinta: 0xe5cf9c});
  ventana('frente', 12.0, 12.85, 0.05, 3.5, 2.2, {vidrio: VID, marco: MAR});
  caja(9.3, 9.36, 0, 3.6, 0.8, 2.2, 'vidrio', VID);
  caja(9.36, 10.15, 0.05, 3.6, 0.85, 0.9, 'vidrio', 0x8fa29f);
  caja(10.13, 10.19, 0, 3.6, 0.83, 0.92, 'metal', MAR);
  caja(12.82, 12.9, 0, 3.6, 1.4, 2.2, 'vidrio', VID);
  caja(9.3, 12.65, 0, 0.06, 0.6, 2.2, 'concreto', 0x8b8880);

  // upper tower storeys: glass and concrete bands
  const pisos = [[7.9, 10.6], [11.2, 13.5], [14.05, 16.5]];
  const bandas = [[7.3, 7.9], [10.6, 11.2], [13.5, 14.05]];
  bandas.forEach(b => {
    caja(9.3, 12.65, b[0], b[1], 0.68, 0.9, 'concreto', CON);
    sofito(9.3, 12.65, 0.68, 0.9, b[0], 'concreto', 0x77736a);
    caja(12.9, 13.04, b[0], b[1], 1.4, 8.0, 'concreto', CON);
    cuad([12.9, b[0], 1.4], [13.04, b[0], 1.4], [13.04, b[0], 8.0], [12.9, b[0], 8.0], 'concreto', 0x77736a);
  });
  pisos.forEach((w, i) => {
    const tr = i === 1 ? w[1] - 0.45 : w[1] - 0.5;
    ventana('frente', 9.42, 12.63, w[0], tr, 0.9, {vidrio: VID, marco: MAR, nx: i === 2 ? 2 : 1, ny: 1});
    ventana('frente', 9.42, 12.63, tr, w[1], 0.9, {vidrio: VOS, marco: MAR, nx: i === 2 ? 2 : 1, ny: 1});
    if (i > 0) caja(9.45, 12.63, w[0] + 0.6, w[0] + 0.65, 0.8, 0.86, 'metal', MAR);
  });
  // rental banner behind the third floor glass
  aviso('frente', 9.52, 12.54, 9.95, 10.52, 0.81, 'SE ARRIENDA', {fondo: 0x59646b, tinta: 0xe9ebea});
  aviso('frente', 9.52, 12.54, 9.35, 9.95, 0.81, 'PISO 3 Y 4', {fondo: 0x59646b, tinta: 0xe9ebea});
  aviso('frente', 9.52, 12.54, 8.05, 9.35, 0.81, '320 836', {fondo: 0x59646b, tinta: 0xe9ebea});

  // granite head and parapet
  caja(9.3, R, 16.5, 17.1, 0.5, 1.4, 'liso', G);
  sofito(9.3, 12.65, 0.5, 0.9, 16.5, 'liso', GD);
  juntas('frente', 9.3, 12.65, 16.5, 17.1, 0.5);
  caja(12.8, R, 16.5, 17.1, 1.4, 9.6, 'liso', G);
  juntas('der', 1.4, 8.0, 16.5, 17.1, R);
  techo(9.3, R, 0.5, 9.6, 17.11, 'concreto', 0x7d7f7e);
  caja(9.3, 13.1, 17.1, 17.3, 0.48, 0.66, 'metal', 0x69717b);
  caja(12.92, 13.1, 17.1, 17.3, 0.66, 9.6, 'metal', 0x69717b);
  caja(9.3, 9.48, 17.1, 17.3, 0.66, 9.6, 'metal', 0x69717b);
  caja(9.48, 12.92, 17.1, 17.3, 9.42, 9.6, 'metal', 0x69717b);

  // ---------- RIGHT SIDE ----------
  pisos.forEach(w => {
    ventana('der', 1.45, 7.95, w[0], w[1] - 0.5, 12.9, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('der', 1.45, 7.95, w[1] - 0.5, w[1], 12.9, {vidrio: VOS, marco: MAR, nx: 4, ny: 1});
  });
  caja(12.9, 13.04, 3.6, 4.25, 1.4, 8.0, 'concreto', CON);
  ventana('der', 1.45, 7.95, 4.25, 6.9, 12.9, {vidrio: VOS, marco: 0x51575c, nx: 3, ny: 1});
  caja(12.9, 13.04, 6.9, 7.3, 1.4, 8.0, 'metal', GRIS);
  caja(12.9, 13.04, 0, 0.45, 2.2, 8.0, 'liso', GD);
  ventana('der', 2.3, 7.95, 0.45, 3.55, 12.9, {vidrio: VOS, marco: 0x51575c, nx: 3, ny: 1});

  // granite pier with pale vertical strip
  caja(12.8, R, 0, 16.5, 8.0, 9.6, 'liso', G);
  juntas('der', 8.0, 9.6, 0, 17.1, R);
  caja(R - 0.02, 13.13, 0, 15.6, 8.95, 9.25, 'concreto', 0xb5b2a8);

  // rear granite volume
  juntas('der', 9.6, B, 7.3, 11.6, 12.8);
  juntas('der', 9.6, 11.2, 11.6, 13.9, 12.8);
  juntas('der', 15.2, 17.2, 11.6, 13.9, 12.8);
  juntas('der', 21.2, B, 11.6, 13.9, 12.8);
  juntas('der', 9.6, B, 13.9, 15.2, 12.8);
  [[11.2, 15.2], [17.2, 21.2]].forEach(s => {
    ventana('der', s[0], s[1], 11.6, 13.9, 12.8, {vidrio: VOS, marco: 0x3a4047, nx: 3, ny: 1, grosor: 0.1});
    caja(12.8, 13.05, 13.9, 14.02, s[0] - 0.1, s[1] + 0.1, 'liso', GD);
    ventana('der', s[0], s[1], 8.2, 10.3, 12.8, {vidrio: VOS, marco: 0x3a4047, nx: 3, ny: 1, grosor: 0.1});
  });
  caja(12.8, 13.04, 7.0, 7.3, 9.6, B, 'metal', 0x69717b);
  caja(12.8, 12.95, 3.6, 4.2, 9.6, B, 'concreto', CON);
  rejilla(9.9, 22.5, 0.4, 3.5, 4, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, 12.8, {vidrio: VOS, marco: 0x51575c, nx: 2, ny: 1}), {margenX: 0.15, margenY: 0});
  rejilla(9.9, 22.5, 4.3, 6.8, 4, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, 12.8, {vidrio: VOS, marco: 0x51575c, nx: 2, ny: 1}), {margenX: 0.15, margenY: 0});

  // ---------- TERRACE AND PENTHOUSE ----------
  techo(L, 9.3, 0, 3.2, 15.21, 'concreto', 0x8c8880);
  techo(9.3, 12.8, 9.6, B, 15.21, 'concreto', 0x8c8880);
  caja(L, 9.3, 15.2, 15.28, 0, 0.18, 'metal', 0x69717b);
  // enclosed part
  caja(0.4, 9.3, 15.2, 16.65, 3.2, 22.4, 'liso', 0x8d8a82);
  caja(9.3, 12.55, 15.2, 16.65, 9.6, 22.4, 'liso', 0x8d8a82);
  rejilla(0.45, 9.25, 15.28, 16.6, 4, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 3.2, {vidrio: VID, marco: MAR, nx: 2, ny: 1}));
  rejilla(9.65, 22.35, 15.25, 16.6, 6, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, 12.55, {vidrio: 0x8fa0a5, marco: MAR, nx: 1, ny: 1}));
  // glass screen on the front edge: half height left, taller right
  baranda('frente', 0.15, 4.0, 15.28, 0.12, {alto: 0.95, color: MAR, vidrio: 0xa3b3b5});
  ventana('frente', 4.0, 6.6, 15.28, 16.6, 0.12, {vidrio: 0xa3b3b5, marco: MAR});
  baranda('frente', 6.6, 9.2, 15.28, 0.12, {alto: 0.95, color: MAR, vidrio: 0xa3b3b5});
  baranda('izq', 0.15, 3.2, 15.2, 0.12, {alto: 1.0, color: MAR, vidrio: 0xa3b3b5});
  [0.12, 2.1, 4.0, 6.6, 9.16].forEach(x =>
    caja(x, x + 0.1, 15.2, 16.65, 0.12, 0.22, 'metal', 0xd4d4ce));
  // beige pergola roof with exposed slats
  caja(0.05, 9.3, 16.65, 16.85, 0.02, 0.16, 'metal', BEI);
  for (let i = 0; i < 16; i++) {
    const x = 0.12 + i * 0.6;
    caja(x, x + 0.1, 16.55, 16.75, 0.16, 3.2, 'liso', 0x8a7357);
    sofito(x, x + 0.1, 0.16, 3.2, 16.55, 'liso', 0x8a7357);
  }
  caja(0.05, 9.3, 16.75, 16.88, 0.16, 22.55, 'liso', BEI);
  sofito(0.05, 9.3, 0.16, 3.2, 16.745, 'liso', 0xb9aa8a);
  caja(9.3, 12.78, 16.65, 16.88, 9.6, 22.55, 'liso', 0xd3d2cb);
  caja(0.05, 9.3, 16.65, 16.75, 3.2, 22.55, 'liso', BEI);

  // ---------- LEFT PARTY WALL: slab lines ----------
  [3.8, 7.2, 10.9, 14.2].forEach(y =>
    pano('izq', 0.8, B, y, y + 0.12, L - 0.015, 'liso', 0x59616b));

  // ---------- BACK ----------
  [0.9, 4.5, 8.1, 11.6].forEach((y, j) => {
    rejilla(0.7, 12.3, y, y + 2.1, 4, 1, (a0, a1, y0, y1, i) => {
      if (j === 0 && i === 1)
        caja(a0 + 0.5, a1 - 0.5, 0, 2.5, B - 0.02, B + 0.05, 'metal', 0x4b4e52);
      else
        ventana('fondo', a0, a1, y0, y1, B, {vidrio: VOS, marco: 0x6a7075, nx: 2, ny: 1});
    }, {margenX: 0.3, margenY: 0});
  });
  [3.7, 7.2, 10.8, 14.3].forEach(y =>
    caja(L, 12.8, y, y + 0.3, B - 0.02, B + 0.06, 'concreto', CON));
  rejilla(0.6, 12.4, 15.3, 16.55, 5, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 22.4, {vidrio: VID, marco: MAR}), {margenX: 0.1, margenY: 0});
}
