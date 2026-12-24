export const medidas = { ancho: 28.7, fondo: 18.4, alto: 7.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4e1, BL2 = 0xcfd0ce, NEG = 0x2f2f34, NEG2 = 0x232327, OSC = 0x29241f;
  const VID = 0x5d6b73, GRIS = 0x8b8f91, REJ = 0xf0f0ee;

  // underside of an overhang
  const sofito = (x0, x1, y, z0, z1, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // security grille with frame, front plane at z
  const reja = (x0, x1, y0, y1, z, c, paso) => {
    const n = Math.max(2, Math.round((x1 - x0) / paso));
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.03) * i / n;
      caja(x, x + 0.03, y0, y1, z, z + 0.04, 'metal', c);
    }
    const m = Math.max(2, Math.round((y1 - y0) / 0.5));
    for (let j = 0; j <= m; j++) {
      const y = y0 + (y1 - y0 - 0.04) * j / m;
      caja(x0, x1, y, y + 0.04, z - 0.01, z + 0.04, 'metal', c);
    }
  };

  // parapet around a flat roof
  const pretil = (x0, x1, z0, z1, y0, y1, c, t) => {
    caja(x0, x1, y0, y1, z0, z0 + t, 'liso', c);
    caja(x0, x1, y0, y1, z1 - t, z1, 'liso', c);
    caja(x0, x0 + t, y0, y1, z0 + t, z1 - t, 'liso', c);
    caja(x1 - t, x1, y0, y1, z0 + t, z1 - t, 'liso', c);
  };

  // ---------- 1. LEFT WHITE BLOCK (cigarreria), set back ----------
  caja(0.1, 3.8, 0, 2.95, 3.7, 17.85, 'liso', BL);
  caja(0.1, 3.8, 2.95, 6.5, 3.0, 17.85, 'liso', BL);
  pretil(0.1, 3.8, 3.0, 17.85, 6.5, 7.25, BL, 0.18);
  techo(0.28, 3.62, 3.18, 17.67, 6.52, 'concreto', 0x8d8b86);
  inclinado(0.28, 3.62, 6.55, 3.9, 7.15, 10.4, 'metal', 0x9a9c9a);
  inclinado(0.28, 3.62, 7.15, 10.4, 6.55, 17.2, 'metal', 0x9a9c9a);
  caja(0.1, 3.8, 7.25, 7.31, 2.96, 3.22, 'liso', BL2);
  sofito(0.1, 3.8, 2.95, 3.0, 3.7, BL2);
  caja(0.1, 0.25, 0, 2.95, 3.0, 3.7, 'liso', BL);
  caja(3.65, 3.8, 0, 2.95, 3.0, 3.7, 'liso', BL);
  pano('frente', 0.25, 3.65, 0, 2.95, 3.68, 'liso', OSC);
  ventana('frente', 1.15, 2.5, 0.05, 2.5, 3.67, {vidrio: 0x3a3d3d, marco: 0x55524d, nx: 2});
  caja(0.25, 1.0, 0, 0.6, 3.05, 3.68, 'liso', BL);
  reja(0.25, 1.0, 0.6, 2.95, 3.06, REJ, 0.13);
  aviso('frente', 0.32, 0.93, 1.1, 2.6, 3.03, 'TAMALES', {fondo: 0x1f5a34, tinta: 0xf2e04a});
  reja(2.6, 3.65, 0.02, 2.95, 3.06, REJ, 0.13);
  caja(0.2, 3.76, 3.02, 3.95, 2.88, 3.0, 'liso', 0xa48fa6);
  aviso('frente', 0.2, 3.76, 3.02, 3.95, 2.86, 'CIGARRERIA', {fondo: 0xa792aa, tinta: 0xe9c95a});
  caja(0.25, 3.7, 4.12, 4.2, 2.9, 3.0, 'liso', BL2);
  ventana('frente', 0.35, 3.6, 4.2, 5.7, 3.0, {vidrio: VID, marco: GRIS, nx: 5, ny: 2});
  reja(0.4, 3.55, 4.25, 5.65, 2.9, 0xa5a8a8, 0.27);
  for (let x = 0.4; x < 3.7; x += 0.4) pano('frente', x, x + 0.03, 5.95, 7.2, 2.985, 'liso', BL2);

  // ---------- 2. CENTRAL WHITE BLOCK (three shops) ----------
  const F = 1.7, B = 2.6;
  caja(3.8, 16.5, 0, 2.95, B, 17.9, 'liso', BL);
  caja(3.8, 16.5, 2.95, 6.55, F, 17.9, 'liso', BL);
  pretil(3.8, 16.5, F, 17.9, 6.55, 7.39, BL, 0.18);
  techo(3.98, 16.32, F + 0.18, 17.72, 6.57, 'concreto', 0x8d8b86);
  inclinado(3.98, 16.32, 6.6, 2.6, 7.25, 9.8, 'metal', 0xa3a5a3);
  inclinado(3.98, 16.32, 7.25, 9.8, 6.6, 17.0, 'metal', 0xa3a5a3);
  caja(3.8, 16.5, 7.39, 7.45, F - 0.05, F + 0.24, 'liso', BL2);
  sofito(3.8, 16.5, 2.95, F, B, BL2);
  // projecting ledge above the windows and ribbed parapet
  caja(3.8, 16.5, 5.72, 5.9, F - 0.2, F, 'liso', BL);
  sofito(3.8, 16.5, 5.715, F - 0.2, F, BL2);
  for (let x = 4.1; x < 16.4; x += 0.4) pano('frente', x, x + 0.03, 5.92, 7.36, F - 0.015, 'liso', BL2);
  // piers
  caja(3.8, 3.95, 0, 2.95, F, B, 'liso', BL);
  caja(8.52, 8.68, 0, 2.95, F, B, 'liso', NEG2);
  caja(12.17, 12.5, 0, 2.95, F, B, 'liso', BL);
  caja(16.3, 16.5, 0, 2.95, F, B, 'liso', BL);

  // Empanadas
  pano('frente', 3.95, 8.52, 0, 2.95, B - 0.02, 'liso', 0x4a3526);
  ventana('frente', 4.8, 7.3, 0.05, 2.75, B - 0.03, {vidrio: 0x4b4038, marco: 0x6b5038, nx: 3});
  caja(3.95, 4.75, 0, 0.75, F + 0.05, F + 0.11, 'metal', REJ);
  reja(3.95, 4.75, 0.75, 2.85, F + 0.06, REJ, 0.13);
  caja(4.72, 4.82, 0, 2.95, F + 0.02, F + 0.14, 'metal', REJ);
  caja(7.3, 8.52, 0, 0.8, F, B, 'liso', BL);
  ventana('frente', 7.35, 8.5, 0.82, 2.93, F + 0.3, {vidrio: VID, marco: REJ, nx: 2});
  reja(7.32, 8.52, 0.8, 2.95, F + 0.04, REJ, 0.14);
  caja(4.75, 7.35, 0, 0.12, F, B, 'concreto', 0x9b9791);
  caja(5.3, 8.1, 3.2, 3.98, F - 0.14, F, 'liso', 0x1c2c66);
  aviso('frente', 5.3, 8.1, 3.2, 3.98, F - 0.16, 'EMPANADAS TÍPICAS DEL VALLE', {fondo: 0x1c2c66, tinta: 0xf0c08a});
  pano('frente', 5.38, 5.88, 3.34, 3.84, F - 0.175, 'liso', 0xf0d226);
  ventana('frente', 5.6, 7.7, 4.25, 5.55, F, {vidrio: VID, marco: GRIS, nx: 4});
  reja(5.65, 7.65, 4.3, 5.5, F - 0.1, 0xa5a8a8, 0.2);

  // Apple / Bose technical service
  pano('frente', 8.68, 12.17, 0, 2.95, B - 0.02, 'liso', 0x38383a);
  caja(8.68, 9.68, 0, 2.95, F, B, 'liso', NEG2);
  caja(11.1, 12.17, 0, 2.95, F + 0.04, B, 'metal', 0x29292c);
  for (let x = 11.16; x < 12.12; x += 0.12) caja(x, x + 0.04, 0.02, 2.93, F, F + 0.04, 'metal', 0x3b3b3f);
  ventana('frente', 9.75, 11.05, 0.05, 2.45, B - 0.03, {vidrio: 0x7d8283, marco: 0x2b2b2d, nx: 2});
  aviso('frente', 9.8, 11.0, 2.55, 2.85, F + 0.18, 'SERVICIO', {fondo: 0x3a2417, tinta: 0xe08a3a});
  caja(9.68, 11.1, 2.5, 2.95, F + 0.2, B, 'liso', NEG2);
  caja(8.62, 12.23, 2.9, 4.65, F - 0.25, F, 'liso', NEG2);
  sofito(8.62, 12.23, 2.895, F - 0.25, F, NEG2);
  pano('frente', 8.65, 12.2, 3.24, 4.62, F - 0.265, 'liso', 0xd6cec0);
  aviso('frente', 8.65, 12.2, 2.92, 3.23, F - 0.27, 'AGENCIA: APPLE  BOSE', {fondo: 0x1d1d20, tinta: 0xf2f2f2});
  aviso('frente', 9.85, 12.15, 4.28, 4.56, F - 0.28, 'SERVICIO TÉCNICO', {fondo: 0xd6cec0, tinta: 0xb02a2a});
  aviso('frente', 9.85, 12.15, 4.0, 4.25, F - 0.28, 'IPHONE X A 14 - MAC BOOK', {fondo: 0xd6cec0, tinta: 0x28282a});
  aviso('frente', 9.85, 12.15, 3.75, 3.98, F - 0.28, 'CAMARAS PROFESIONALES', {fondo: 0xd6cec0, tinta: 0x28282a});
  aviso('frente', 9.85, 12.15, 3.51, 3.73, F - 0.28, 'SONIDO PROFESIONAL', {fondo: 0xd6cec0, tinta: 0x28282a});
  aviso('frente', 10.4, 11.9, 3.27, 3.49, F - 0.28, 'COMPRAMOS', {fondo: 0xd6cec0, tinta: 0xb02a2a});
  // apple silhouette, stacked strips (left limit, right limit, height)
  const man = [[-0.2, 0.2], [-0.32, 0.32], [-0.39, 0.38], [-0.43, 0.36], [-0.44, 0.31], [-0.43, 0.31], [-0.38, 0.37], [-0.27, 0.28]];
  man.forEach((m, i) => pano('frente', 9.25 + m[0], 9.25 + m[1], 3.36 + i * 0.105, 3.466 + i * 0.105, F - 0.28, 'liso', 0x2b2b2e));
  cuad([9.24, 4.23, F - 0.28], [9.32, 4.25, F - 0.28], [9.45, 4.5, F - 0.28], [9.28, 4.4, F - 0.28], 'liso', 0x2b2b2e);

  // Drogueria
  pano('frente', 12.5, 16.3, 0, 2.95, B - 0.02, 'liso', OSC);
  ventana('frente', 13.55, 15.2, 0.05, 2.75, B - 0.03, {vidrio: 0x47525a, marco: 0x7a7d7e, nx: 2});
  caja(12.5, 13.5, 0, 1.0, F + 0.05, B, 'liso', BL);
  caja(15.25, 16.3, 0, 1.45, F + 0.05, B, 'liso', BL);
  ventana('frente', 12.5, 13.5, 1.0, 2.9, F + 0.3, {vidrio: VID, marco: REJ});
  ventana('frente', 15.25, 16.3, 1.45, 2.9, F + 0.3, {vidrio: VID, marco: REJ});
  reja(12.5, 13.5, 1.0, 2.95, F + 0.05, REJ, 0.14);
  reja(15.25, 16.3, 1.45, 2.95, F + 0.05, REJ, 0.14);
  pano('frente', 12.6, 12.98, 1.6, 2.3, F + 0.03, 'liso', 0xd9dfe6);
  pano('frente', 13.05, 13.42, 1.6, 2.3, F + 0.03, 'liso', 0xc3a9c4);
  pano('frente', 15.5, 16.05, 1.7, 2.4, F + 0.03, 'liso', 0xcfdce6);
  aviso('frente', 15.32, 16.25, 0.15, 1.4, F + 0.03, 'DROGUERÍA', {fondo: 0x1d5fae, tinta: 0xffffff});
  caja(12.28, 16.46, 2.92, 3.78, F - 0.22, F, 'liso', 0x2389cf);
  sofito(12.28, 16.46, 2.915, F - 0.22, F, 0x1a6aa3);
  aviso('frente', 13.25, 16.4, 3.44, 3.75, F - 0.24, 'LUNTAN', {fondo: 0x2389cf, tinta: 0x3f9b3c});
  aviso('frente', 13.25, 16.4, 3.08, 3.45, F - 0.245, 'DROGUERÍA', {fondo: 0x2389cf, tinta: 0xe0532a});
  aviso('frente', 13.25, 16.4, 2.94, 3.08, F - 0.24, 'Su salud es nuestro interés', {fondo: 0x2389cf, tinta: 0xffffff});
  pano('frente', 12.42, 13.12, 3.05, 3.65, F - 0.235, 'liso', 0xf0f3f3);
  pano('frente', 12.52, 13.02, 3.13, 3.4, F - 0.25, 'liso', 0x39a65a);
  pano('frente', 12.68, 12.86, 3.4, 3.57, F - 0.25, 'liso', 0xe0532a);
  caja(12.45, 15.85, 4.08, 4.16, F - 0.1, F, 'liso', BL2);
  ventana('frente', 12.5, 15.8, 4.16, 5.5, F, {vidrio: VID, marco: GRIS, nx: 5});
  reja(12.55, 15.75, 4.2, 5.46, F - 0.1, 0xa5a8a8, 0.2);
  // "for rent" banner between windows
  aviso('frente', 9.2, 11.6, 4.85, 5.55, F - 0.02, 'ARRIENDO', {fondo: 0xe9e9e6, tinta: 0x333333});
  // downpipe
  caja(16.36, 16.44, 3.8, 5.72, F - 0.08, F, 'liso', BL2);

  // ---------- 3. BLACK CORNER BLOCK (KOVE) ----------
  const K0 = 16.5, K1 = 28.55, KB = 18.15, R = 0.3;
  caja(K0, K1, 0, 6.55, R, KB, 'liso', NEG);
  // facade skin with real recesses
  caja(K0, 17.0, 0, 2.7, 0, R, 'liso', NEG);
  caja(21.4, 21.75, 0, 2.7, 0, R, 'liso', NEG);
  caja(K0, 21.75, 2.7, 4.7, 0, R, 'liso', NEG);
  caja(21.75, 28.2, 0, 0.35, 0, R, 'liso', NEG2);
  caja(28.2, K1, 0, 4.7, 0, R, 'liso', NEG);
  caja(K0, K1, 4.7, 6.55, 0, R, 'liso', NEG);
  sofito(17.0, 21.4, 2.7, 0, R, NEG2);
  sofito(21.75, 28.2, 4.7, 0, R, NEG2);
  pretil(K0, K1, 0, KB, 6.55, 7.0, NEG, 0.2);
  techo(K0 + 0.2, K1 - 0.2, 0.2, KB - 0.2, 6.57, 'concreto', 0x77777a);
  caja(K0, K1, 7.0, 7.05, 0, 0.24, 'metal', 0x46464b);
  caja(K1 - 0.24, K1, 7.0, 7.05, 0.24, KB, 'metal', 0x46464b);
  // white party wall beside the shops
  pano('izq', 0, F, 0, 6.95, K0 - 0.015, 'liso', BL);
  // roller shutter
  pano('frente', 17.0, 21.4, 0, 2.7, R - 0.02, 'metal', 0x2a2a2e);
  for (let i = 0; i < 18; i++) caja(17.0, 21.4, 0.04 + i * 0.148, 0.12 + i * 0.148, R - 0.06, R, 'metal', 0x38383d);
  // showroom glazing
  ventana('frente', 21.75, 28.2, 0.35, 4.7, R - 0.05, {vidrio: 0x6f7f84, marco: 0x26262a, grosor: 0.08, nx: 3, ny: 2});
  // side showroom glazing and side facade
  ventana('der', 0.4, 5.2, 0.35, 4.7, K1, {vidrio: 0x6f7f84, marco: 0x26262a, grosor: 0.08, nx: 2, ny: 2});
  for (let z = 6.2; z < 18; z += 2.4) pano('der', z, z + 0.04, 0.1, 6.95, K1 + 0.015, 'liso', NEG2);
  ventana('der', 9.2, 10.6, 3.9, 5.0, K1, {vidrio: VID, marco: 0x26262a, nx: 2});
  ventana('der', 13.8, 15.2, 3.9, 5.0, K1, {vidrio: VID, marco: 0x26262a, nx: 2});
  pano('der', 11.4, 12.4, 0, 2.2, K1 + 0.02, 'metal', 0x3d3d42);
  // cladding joints
  pano('frente', K0, K1, 4.98, 5.0, -0.012, 'liso', NEG2);

  // Signs
  caja(17.0, 18.45, 6.3, 6.39, -0.08, 0, 'liso', 0x4fae3a);
  caja(18.45, 19.8, 6.3, 6.39, -0.08, 0, 'liso', 0xe8e8e8);
  caja(19.8, 21.2, 6.3, 6.39, -0.08, 0, 'liso', 0xc23a34);
  aviso('frente', 17.1, 20.9, 5.5, 6.24, -0.025, 'FORTEZZA', {fondo: NEG, tinta: 0xf4f4f6});
  aviso('frente', 16.95, 20.3, 3.98, 4.6, -0.025, 'Hi-PERF', {fondo: NEG, tinta: 0xf4f4f6});
  caja(17.05, 20.1, 3.55, 3.95, -0.06, 0, 'liso', 0xe9e9ee);
  aviso('frente', 17.05, 20.1, 3.55, 3.95, -0.075, 'LUBRICANTES', {fondo: 0xe9e9ee, tinta: 0x2f2f34});
  aviso('frente', 24.0, 27.0, 5.5, 6.3, -0.025, 'KOVE', {fondo: NEG, tinta: 0xe6e6f0});
  // KOVE emblem
  const E = 0xe6e6f0;
  caja(22.95, 23.9, 6.08, 6.2, -0.08, 0, 'liso', E);
  caja(22.95, 23.9, 5.6, 5.72, -0.08, 0, 'liso', E);
  caja(23.1, 23.22, 5.72, 6.08, -0.08, 0, 'liso', E);
  caja(23.66, 23.78, 5.72, 6.08, -0.08, 0, 'liso', E);
  // vertical blade sign beside the shutter
  caja(18.95, 19.0, 2.85, 2.92, -0.5, 0, 'metal', 0x55585a);
  // corner lamp
  caja(28.1, 28.3, 5.2, 5.32, -0.1, 0, 'metal', 0xc8c8c8);

  // ---------- 4. ROOF EQUIPMENT ----------
  caja(19.0, 20.2, 6.55, 6.98, 11.0, 12.0, 'metal', 0xb5b7b7);
  caja(21.0, 22.2, 6.55, 6.98, 11.0, 12.0, 'metal', 0xb5b7b7);
  caja(24.0, 26.5, 6.55, 6.75, 7.0, 9.5, 'metal', 0x9a9c9e);
  techo(24.1, 26.4, 7.1, 9.4, 6.77, 'vidrio', 0x8fa3ab);

  // ---------- 5. REAR FACADE ----------
  ventana('fondo', 1.0, 2.9, 4.1, 5.3, 17.85, {vidrio: VID, marco: GRIS, nx: 2});
  for (let i = 0; i < 3; i++) {
    const x = 5.0 + i * 4.2;
    ventana('fondo', x, x + 2.2, 4.1, 5.3, 17.9, {vidrio: VID, marco: GRIS, nx: 3});
    ventana('fondo', x + 1.3, x + 2.2, 1.2, 2.2, 17.9, {vidrio: VID, marco: GRIS});
    pano('fondo', x, x + 0.95, 0, 2.15, 17.92, 'metal', 0x6d7072);
  }
  for (let i = 0; i < 3; i++) {
    const x = 17.9 + i * 3.7;
    ventana('fondo', x, x + 2.0, 3.9, 5.0, KB, {vidrio: VID, marco: 0x26262a, nx: 2});
  }
  pano('fondo', 21.4, 22.5, 0, 2.2, KB + 0.02, 'metal', 0x3d3d42);
}
