export const medidas = { ancho: 44.6, fondo: 22.1, alto: 28.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb4775b, LAD2 = 0xa66b51, PIEDRA = 0xbdb6ab, GRIS = 0x989a90, BLANCO = 0xd9dcda;
  const VID = 0x7fa6ae, OSC = 0x34474a, MARCO = 0xc3c8c6, AMAR = 0xd09a3a, AZUL = 0x2b45b0, LOSA = 0x85837d;
  const F = 3.3, Y3 = 7.6, YB = 20.8, YT = 24.4, ZR = 1.2;
  // underside of overhangs
  const sofito = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- MAIN MASSING ----------
  caja(0.6, 31, 0, 24.1, ZR, 22.0, 'ladrillo', LAD);
  caja(31, 44.6, 0, 24.1, ZR, 14, 'ladrillo', LAD);
  techo(0.6, 31, ZR, 22.0, 24.13, 'concreto', LOSA);
  techo(31, 44.6, ZR, 14, 24.13, 'concreto', LOSA);

  // projecting upper brick on the front
  caja(3.2, 8.4, Y3, YB, 0, ZR, 'ladrillo', LAD);
  caja(3.2, 42.2, YB, YT, 0, ZR + 0.2, 'ladrillo', LAD);
  sofito(2.2, 17, 0, ZR, Y3, 0xa9a69e);
  sofito(17, 31, 0, ZR, YB, 0xa9a69e);
  // right-hand block
  caja(31, 42.2, 4, YB, 0, ZR, 'ladrillo', LAD);
  caja(31, 42.2, 0, 4, 0.4, ZR, 'concreto', GRIS);
  sofito(31, 42.2, 0, 0.4, 4, 0xa9a69e);
  caja(42.2, 43.9, 0, YT, 0, ZR + 0.2, 'concreto', GRIS);
  for (let y = 1.6; y < 24; y += 1.65) pano('frente', 42.2, 43.9, y, y + 0.04, -0.01, 'liso', 0x74766e);
  caja(43.9, 44.6, 0, YT, 0.6, ZR + 0.2, 'ladrillo', LAD2);

  // ---------- LEFT CORNER PIER WITH POINTED TOP ----------
  caja(0, 2.2, 0, YT, 0, 2.2, 'concreto', GRIS);
  cuad([0, YT, 0], [2.2, YT, 0], [2.2, 25.8, 0], [0, 28.2, 0], 'concreto', GRIS);
  cuad([0, YT, 2.2], [2.2, YT, 2.2], [2.2, 25.8, 2.2], [0, 28.2, 2.2], 'concreto', GRIS);
  cuad([0, YT, 0], [0, YT, 2.2], [0, 28.2, 2.2], [0, 28.2, 0], 'concreto', GRIS);
  cuad([2.2, YT, 0], [2.2, YT, 2.2], [2.2, 25.8, 2.2], [2.2, 25.8, 0], 'concreto', GRIS);
  cuad([0, 28.2, 0], [2.2, 25.8, 0], [2.2, 25.8, 2.2], [0, 28.2, 2.2], 'concreto', GRIS);
  for (let y = 1.65; y < 24; y += 1.65) {
    pano('frente', 0, 2.2, y, y + 0.04, -0.01, 'liso', 0x74766e);
    pano('izq', 0, 2.2, y, y + 0.04, -0.01, 'liso', 0x74766e);
  }
  pano('frente', 1.08, 1.12, 0, YT, -0.01, 'liso', 0x74766e);

  // ---------- LOUVRE STRIP ----------
  caja(2.2, 3.2, Y3, YT, 0.2, ZR + 0.2, 'metal', 0x6d737a);
  for (let y = Y3 + 0.05; y < YT - 0.2; y += 0.36) caja(2.2, 3.2, y, y + 0.16, 0.03, 0.2, 'metal', 0xa3a9b0);

  // ---------- TOP FLOOR WINDOW ROW ----------
  for (let i = 0; i < 10; i++) {
    const c = 5.6 + i * 3.86;
    ventana('frente', c - 1.15, c + 1.15, 21.75, 23.3, 0, {vidrio: VID, marco: MARCO, nx: 2});
  }
  caja(3.2, 42.2, YT, YT + 0.1, 0, 0.3, 'concreto', 0xa8a59d);

  // ---------- PER FLOOR: WINDOW COLUMNS, CURTAIN WALLS, STONE STRIP ----------
  caja(8.4, 17, Y3, YB, 0.25, ZR, 'liso', 0x7f8b8c);
  // stone wall right of the entrance
  caja(23.5, 26, 0, YB, 0.95, ZR, 'concreto', PIEDRA);
  caja(28.4, 31, 0, YB, 0.95, ZR, 'concreto', PIEDRA);
  for (let j = 0; j < 4; j++) {
    const y = Y3 + j * F;
    ventana('frente', 4.45, 6.75, y + 0.95, y + 2.55, 0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 39.1, 41.5, y + 0.95, y + 2.55, 0, {vidrio: VID, marco: MARCO, nx: 2});
    // large left curtain wall
    ventana('frente', 8.4, 17, y + 0.3, y + 2.45, 0.25, {vidrio: VID, marco: MARCO, nx: 6});
    ventana('frente', 8.4, 17, y + 2.45, y + F, 0.25, {vidrio: 0x5f7f86, marco: MARCO, nx: 6});
    caja(8.4, 17, y, y + 0.3, 0.05, 0.25, 'metal', BLANCO);
    // glazing of the right-hand block
    ventana('frente', 32, 37.1, y + 0.3, y + 2.5, 0, {vidrio: VID, marco: MARCO, nx: 4});
    ventana('frente', 32, 37.1, y + 2.5, y + F - 0.05, 0, {vidrio: 0x5f7f86, marco: MARCO, nx: 4});
    caja(32, 37.1, y + 0.05, y + 0.3, -0.12, 0, 'metal', BLANCO);
  }
  // vertical glass strip inside the stone wall
  const niv = [0.7, 4.1, 7.6, 10.9, 14.2, 17.5, 20.8];
  for (let j = 0; j < 6; j++) {
    const a = niv[j], b = niv[j + 1];
    ventana('frente', 26, 28.4, a + 0.12, b - 0.75, ZR, {vidrio: j < 2 ? OSC : VID, marco: MARCO});
    ventana('frente', 26, 28.4, b - 0.75, b - 0.1, ZR, {vidrio: j < 2 ? OSC : 0x6d929b, marco: MARCO});
    if (j > 0) caja(23.5, 31, a - 0.1, a + 0.1, 0.88, ZR, 'metal', BLANCO);
    for (let k = 1; k < 4; k++) {
      const y = a + (b - a) * k / 4;
      pano('frente', 23.5, 26, y, y + 0.03, 0.94, 'liso', 0x9c958a);
      pano('frente', 28.4, 31, y, y + 0.03, 0.94, 'liso', 0x9c958a);
    }
  }

  // ---------- PIER + CURVED GLASS BAY OVER THE ENTRANCE ----------
  caja(17, 17.9, 0, YB, 0, ZR, 'concreto', PIEDRA);
  const N = 10;
  const arco = (t, e) => [20.7 - (2.75 + e) * Math.cos(Math.PI * t), ZR - (1.0 + e) * Math.sin(Math.PI * t)];
  const curva = (y0, y1, e, mat, col, tapas) => {
    for (let i = 0; i < N; i++) {
      const p = arco(i / N, e), q = arco((i + 1) / N, e);
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
      if (tapas) for (const y of [y0, y1])
        cuad([p[0], y, p[1]], [q[0], y, q[1]], [q[0], y, ZR], [p[0], y, ZR], mat, col);
    }
  };
  for (let j = 0; j < 4; j++) {
    const y = Y3 + j * F;
    curva(y, y + 0.35, 0.05, 'metal', BLANCO, true);
    curva(y + 0.35, y + F, 0, 'vidrio', VID, false);
    curva(y + 1.15, y + 1.2, 0.02, 'metal', MARCO, false);
    curva(y + 2.5, y + 2.55, 0.02, 'metal', MARCO, false);
  }

  // ---------- ENTRANCE ----------
  caja(17.9, 23.5, 0, 0.2, 0, ZR, 'concreto', 0x9b958b);
  caja(17.9, 23.5, 0.2, 0.4, 0.35, ZR, 'concreto', 0x9b958b);
  caja(17.9, 23.5, 0.4, 0.6, 0.7, ZR, 'concreto', 0x9b958b);
  ventana('frente', 18.3, 23.1, 0.6, 3.7, ZR, {vidrio: OSC, marco: 0x9aa09e, nx: 4});
  ventana('frente', 18.3, 23.1, 4.2, 7.3, ZR, {vidrio: 0x4f6b70, marco: MARCO, nx: 4, ny: 2});
  caja(17.9, 18.3, 0.6, 4.2, 0.75, ZR, 'liso', AMAR);
  caja(23.1, 23.5, 0.6, 4.2, 0.75, ZR, 'liso', AMAR);
  caja(17.9, 23.5, 3.75, 4.2, 0.6, ZR, 'liso', AMAR);
  sofito(17.9, 23.5, 0.6, ZR, 3.75, AMAR);

  // ---------- RECESSED BRICK BASE, LEFT ----------
  for (let i = 0; i < 4; i++) {
    const x = 2.8 + i * 3.55;
    ventana('frente', x, x + 3.0, 2.65, 3.35, ZR, {vidrio: OSC, marco: 0x8b8f8d, nx: 3});
    ventana('frente', x + 0.3, x + 2.6, 4.95, 6.75, ZR, {vidrio: 0x55757c, marco: MARCO, nx: 2});
  }
  caja(2.2, 17, 4.05, 4.2, 1.1, ZR, 'ladrillo', LAD2);
  caja(2.2, 17, 0, 0.4, 1.08, ZR, 'concreto', GRIS);

  // ---------- RIGHT BLOCK: SHOPFRONT, SIGN, SECOND FLOOR ----------
  caja(31, 42.2, 0, 0.8, 0.25, 0.4, 'concreto', 0x8f8b83);
  ventana('frente', 31.1, 35.7, 0.85, 1.75, 0.4, {vidrio: OSC, marco: 0xa9b5b2, nx: 3});
  ventana('frente', 31.1, 35.7, 1.75, 3.95, 0.4, {vidrio: OSC, marco: 0xa9b5b2, nx: 3});
  caja(35.7, 36.5, 0, 4, 0.05, 0.4, 'concreto', GRIS);
  ventana('frente', 36.5, 42.15, 0.85, 1.75, 0.4, {vidrio: OSC, marco: 0xa9b5b2, nx: 3});
  ventana('frente', 36.5, 42.15, 1.75, 3.95, 0.4, {vidrio: OSC, marco: 0xa9b5b2, nx: 3});
  pano('frente', 35.95, 36.25, 2.3, 2.9, 0.03, 'liso', 0x65675f);
  aviso('frente', 31.6, 41.8, 4.2, 5.25, -0.03, 'MARIANO MORENO', {fondo: LAD, tinta: AZUL});
  // blue emblem above the sign
  for (let i = 0; i < 4; i++) caja(36.62 + i * 0.22, 36.76 + i * 0.22, 5.6, 6.5, -0.08, 0, 'liso', AZUL);
  caja(36.62, 37.42, 5.42, 5.55, -0.08, 0, 'liso', AZUL);
  ventana('frente', 32.6, 35.3, 5.5, 7.05, 0, {vidrio: OSC, marco: BLANCO, nx: 2, grosor: 0.1});
  ventana('frente', 38.8, 41.5, 5.5, 7.05, 0, {vidrio: OSC, marco: BLANCO, nx: 2, grosor: 0.1});

  // rounded ledge below the glazing
  const L0 = 7.2, L1 = 7.75, LC = 0xc9cac7;
  caja(31.3, 37.4, L0, L1, -0.7, 0.2, 'liso', LC);
  sofito(31.3, 37.4, -0.7, 0, L0, LC);
  caja(30.4, 31.3, L0, L1, 0.2, 1.0, 'liso', LC);
  sofito(30.4, 31.3, 0.2, 1.0, L0, LC);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 12, b = (i + 1) * Math.PI / 12;
    const xa = 31.3 - 0.9 * Math.sin(a), za = 0.2 - 0.9 * Math.cos(a);
    const xb = 31.3 - 0.9 * Math.sin(b), zb = 0.2 - 0.9 * Math.cos(b);
    cuad([xa, L0, za], [xb, L0, zb], [xb, L1, zb], [xa, L1, za], 'liso', LC);
    for (const y of [L0, L1]) cuad([xa, y, za], [xb, y, zb], [31.3, y, 0.2], [31.3, y, 0.2], 'liso', LC);
  }
  caja(37.4, 42.2, 7.4, 7.6, -0.06, 0, 'liso', LC);

  // ---------- LEFT SIDE FACADE ----------
  caja(0.2, 0.6, 4.2, YT, 2.2, 22.0, 'ladrillo', LAD);
  sofito(0.2, 0.6, 2.2, 22.0, 4.2, 0xa9a69e);
  const nivL = [4.2, 7.6, 10.9, 14.2, 17.5];
  for (let j = 0; j < 5; j++) {
    const y = nivL[j];
    ventana('izq', 4.2, 9.4, y + 0.65, y + 2.3, 0.2, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('izq', 4.2, 9.4, y + 2.3, y + 3.2, 0.2, {vidrio: 0x5f7f86, marco: MARCO, nx: 3});
    if (j > 0) caja(0.1, 0.2, y + 0.4, y + 0.65, 4.2, 9.4, 'metal', BLANCO);
    for (let i = 0; i < 3; i++) {
      const z = 11.2 + i * 3.6;
      ventana('izq', z, z + 2.2, y + 0.95, y + 2.55, 0.2, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }
  ventana('izq', 5.4, 8.2, 21.75, 23.3, 0.2, {vidrio: VID, marco: MARCO, nx: 2});
  for (let i = 0; i < 3; i++)
    ventana('izq', 11.2 + i * 3.6, 13.4 + i * 3.6, 21.75, 23.3, 0.2, {vidrio: VID, marco: MARCO, nx: 2});
  // garage shutter and slit windows
  pano('izq', 7.2, 10.4, 0, 3.0, 0.57, 'metal', 0x8b8d8e);
  for (let y = 0.25; y < 3; y += 0.25) pano('izq', 7.2, 10.4, y, y + 0.04, 0.55, 'liso', 0x64676a);
  ventana('izq', 2.8, 6.2, 2.75, 3.45, 0.6, {vidrio: OSC, marco: 0x8b8f8d, nx: 3});
  ventana('izq', 11.4, 14.6, 2.75, 3.45, 0.6, {vidrio: OSC, marco: 0x8b8f8d, nx: 3});
  ventana('izq', 16, 19.2, 2.75, 3.45, 0.6, {vidrio: OSC, marco: 0x8b8f8d, nx: 3});

  // ---------- RIGHT SIDE AND BACK (inferred) ----------
  const nivT = [4.2, 7.6, 10.9, 14.2, 17.5, 20.8];
  for (let j = 0; j < 6; j++) {
    const y = nivT[j];
    for (let i = 0; i < 2; i++)
      ventana('der', 4 + i * 4.8, 6.2 + i * 4.8, y + 0.95, y + 2.5, 44.6, {vidrio: VID, marco: MARCO, nx: 2});
    for (let i = 0; i < 7; i++)
      ventana('fondo', 2.4 + i * 4.05, 4.7 + i * 4.05, y + 0.95, y + 2.5, 22.0, {vidrio: VID, marco: MARCO, nx: 2});
    for (let i = 0; i < 3; i++)
      ventana('fondo', 32.4 + i * 4.05, 34.7 + i * 4.05, y + 0.95, y + 2.5, 14, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 17, 19.2, y + 0.95, y + 2.5, 31, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (let i = 0; i < 7; i++)
    ventana('fondo', 2.4 + i * 4.05, 4.7 + i * 4.05, 2.5, 3.3, 22.0, {vidrio: OSC, marco: 0x8b8f8d, nx: 2});
  pano('fondo', 38.5, 39.7, 0, 2.3, 14.02, 'metal', 0x6e7274);

  // ---------- PARAPETS ----------
  caja(0.2, 0.5, YT, YT + 0.1, 2.2, 22.0, 'concreto', 0xa8a59d);
  caja(0.6, 31, 24.1, 24.5, 21.75, 22.0, 'ladrillo', LAD);
  caja(30.75, 31, 24.1, 24.5, 14, 21.75, 'ladrillo', LAD);
  caja(31, 44.6, 24.1, 24.5, 13.75, 14, 'ladrillo', LAD);
  caja(44.35, 44.6, 24.1, 24.5, 1.4, 13.75, 'ladrillo', LAD);

  // ---------- SET-BACK PENTHOUSE ----------
  caja(2.2, 25, 24.1, 27.0, 2.4, 13, 'concreto', 0xb3b0a8);
  caja(25, 36, 24.1, 26.8, 1.9, 13, 'concreto', 0xb3b0a8);
  techo(2.2, 25, 2.4, 13, 27.02, 'concreto', LOSA);
  techo(25, 36, 1.9, 13, 26.82, 'concreto', LOSA);
  // slanted glazing along the front
  for (let i = 0; i < 9; i++) {
    const a = 2.2 + i * 22.8 / 9, b = a + 22.8 / 9;
    inclinado(a + 0.05, b - 0.05, 24.4, 1.4, 26.9, 2.38, 'vidrio', VID);
    inclinado(b - 0.06, b + 0.06, 24.42, 1.36, 26.95, 2.36, 'metal', BLANCO);
  }
  caja(2.2, 25, 26.85, 27.1, 2.1, 2.6, 'metal', BLANCO);
  caja(2.2, 25, 24.1, 24.5, 1.35, 1.6, 'metal', BLANCO);
  ventana('frente', 26, 28.6, 25.0, 26.4, 1.9, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 31.4, 33.8, 25.0, 26.4, 1.9, {vidrio: VID, marco: MARCO, nx: 2});
  for (let i = 0; i < 6; i++)
    ventana('fondo', 4 + i * 5.2, 7 + i * 5.2, 25.0, 26.4, 13, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 4, 11.5, 25.0, 26.5, 2.2, {vidrio: VID, marco: MARCO, nx: 4});
  // stair core and rooftop equipment
  caja(18, 23, 27.0, 28.1, 6.5, 11, 'concreto', 0xa3a098);
  caja(6, 8.2, 24.1, 25.4, 16, 18, 'metal', 0x9da1a2);
  caja(10, 12.2, 24.1, 25.4, 16, 18, 'metal', 0x9da1a2);
  caja(38.5, 40.5, 24.1, 25.1, 8, 10, 'metal', 0x9da1a2);
}
