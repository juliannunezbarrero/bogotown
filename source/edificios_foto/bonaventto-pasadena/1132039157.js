export const medidas = { ancho: 12.4, fondo: 19.2, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa05448, ROJO2 = 0x8c463c, JUNTA = 0x6e352e, TEJA = 0xa8503c;
  const BLANCO = 0xe4e3de, NEGRO = 0x2b2b2e, MURO = 0x3d3c3e, VID = 0x39444c, MARCO = 0x4a3a34;
  const L = 0.25, R = 12.3, M = 7.2;      // left, right, break of the upper floor
  const ZA = 5.0, ZB = 7.5, ZF = 14.7;    // front of left block, recessed right block, back
  const Y1 = 3.0, YT = 6.35;

  // patio slab
  caja(L, R, 0, 0.08, 0.1, ZA, 'ladrillo', 0x9a6555);

  // ground floor
  caja(L, R, 0, Y1, ZA, ZF, 'concreto', BLANCO);
  // rear wing
  caja(L, 4.3, 0, Y1, ZF, 19.0, 'concreto', BLANCO);
  caja(L, 4.3, Y1, Y1 + 0.15, ZF, 19.05, 'concreto', 0x9c9890);

  // upper floor volumes
  caja(L, M, Y1, YT, ZA, ZF, 'liso', ROJO2);
  caja(M, R, Y1, YT, ZB, ZF, 'liso', ROJO2);

  // overlapping horizontal cladding courses
  const N = 10, h = (YT - Y1) / N, s = 0.12;
  for (let i = 0; i < N; i++) {
    const a = Y1 + i * h, b = a + h;
    const c = i % 2 ? ROJO : 0xa65a4d;
    // left block, front
    cuad([L, a, ZA - s], [M + s, a, ZA - s], [M + 0.01, b, ZA - 0.01], [L, b, ZA - 0.01], 'liso', c);
    cuad([L, a, ZA - s], [M + s, a, ZA - s], [M, a, ZA], [L, a, ZA], 'liso', JUNTA);
    pano('frente', L, M + s, a, a + 0.035, ZA - s - 0.005, 'liso', JUNTA);
    // left block, side facing the recess
    cuad([M + s, a, ZA - s], [M + s, a, ZB], [M + 0.01, b, ZB], [M + 0.01, b, ZA - 0.01], 'liso', ROJO2);
    cuad([M + s, a, ZA - s], [M + s, a, ZB], [M, a, ZB], [M, a, ZA], 'liso', JUNTA);
    pano('der', ZA - s, ZB, a, a + 0.035, M + s + 0.005, 'liso', JUNTA);
    // recessed right block, front
    cuad([M, a, ZB - s], [R, a, ZB - s], [R, b, ZB - 0.01], [M, b, ZB - 0.01], 'liso', c);
    cuad([M, a, ZB - s], [R, a, ZB - s], [R, a, ZB], [M, a, ZB], 'liso', JUNTA);
    pano('frente', M + s, R, a, a + 0.035, ZB - s - 0.005, 'liso', JUNTA);
    // right side, lines only
    pano('der', ZB, ZF, a, a + 0.035, R + 0.01, 'liso', JUNTA);
  }

  // roof edge and deck
  caja(L, M + 0.08, YT, YT + 0.12, ZA - 0.1, ZF, 'liso', ROJO2);
  caja(M + 0.08, R, YT, YT + 0.12, ZB - 0.1, ZF, 'liso', ROJO2);
  techo(L + 0.2, M - 0.1, ZA + 0.15, ZF - 0.2, YT + 0.13, 'concreto', 0x8f8a84);
  techo(M - 0.1, R - 0.2, ZB + 0.15, ZF - 0.2, YT + 0.13, 'concreto', 0x8f8a84);

  // upper windows, set in dark boxed surrounds
  const vent = (a0, a1, y0, y1, z, nx, ny) => {
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.08, y1 + 0.08, z - 0.16, z, 'liso', 0x6b3f36);
    caja(a0 - 0.18, a1 + 0.18, y1 + 0.08, y1 + 0.16, z - 0.3, z, 'liso', ROJO2);
    ventana('frente', a0, a1, y0, y1, z - 0.165, { vidrio: VID, marco: MARCO, nx: nx, ny: ny });
  };
  vent(0.75, 2.35, 3.75, 4.85, ZA, 3, 2);
  vent(3.3, 5.1, 3.75, 4.85, ZA, 3, 2);
  pano('frente', 1.85, 2.3, 3.8, 4.8, ZA - 0.18, 'liso', 0xd9d9d4);
  vent(7.75, 8.75, 3.25, 4.95, ZB, 1, 1);
  vent(10.3, 11.9, 3.75, 4.95, ZB, 3, 2);
  // small yellow sign
  pano('frente', 6.2, 6.95, 3.12, 3.5, ZA - 0.14, 'liso', 0xd8cf62);

  // projecting tiled skirt above the ground floor
  caja(L, R, Y1 - 0.14, Y1, ZA - 0.32, ZA, 'liso', 0xd8d5ce);
  inclinado(L, R, Y1, ZA - 0.32, Y1 + 0.16, ZA - 0.1, 'liso', TEJA);

  // low roof in front of the recessed block, with skylights
  caja(M + 0.1, R, Y1, Y1 + 0.1, ZA - 0.1, ZB, 'liso', 0x96503f);
  for (let k = 0; k < 2; k++) {
    const x = 7.75 + k * 2.3;
    caja(x, x + 1.95, Y1 + 0.1, Y1 + 0.2, ZA + 0.3, ZB - 0.3, 'metal', 0x55565a);
    cuad([x, Y1 + 0.21, ZA + 0.3], [x + 1.95, Y1 + 0.21, ZA + 0.3], [x + 1.95, Y1 + 0.42, ZB - 0.3], [x, Y1 + 0.42, ZB - 0.3], 'vidrio', 0x59636a);
    cuad([x, Y1 + 0.2, ZA + 0.3], [x, Y1 + 0.2, ZB - 0.3], [x, Y1 + 0.42, ZB - 0.3], [x, Y1 + 0.21, ZA + 0.3], 'metal', 0x55565a);
    cuad([x + 1.95, Y1 + 0.2, ZA + 0.3], [x + 1.95, Y1 + 0.2, ZB - 0.3], [x + 1.95, Y1 + 0.42, ZB - 0.3], [x + 1.95, Y1 + 0.21, ZA + 0.3], 'metal', 0x55565a);
  }

  // ground floor openings
  caja(0.8, 3.4, 0.08, 2.4, ZA - 0.06, ZA, 'metal', 0x4a3a34);
  for (let i = 1; i < 6; i++) pano('frente', 0.8, 3.4, 0.08 + i * 0.39, 0.11 + i * 0.39, ZA - 0.07, 'liso', 0x2e2522);
  caja(4.0, 5.0, 0.08, 2.3, ZA - 0.07, ZA, 'liso', 0x5a3a2a);
  ventana('frente', 5.05, 5.45, 0.2, 2.3, ZA, { vidrio: VID, marco: MARCO });
  ventana('frente', 6.0, 8.8, 0.9, 2.5, ZA, { vidrio: VID, marco: MARCO, nx: 4, ny: 2 });
  ventana('frente', 9.3, 11.8, 0.9, 2.5, ZA, { vidrio: VID, marco: MARCO, nx: 4, ny: 2 });

  // dark side walls of the front yard, tiled coping
  const lateral = (x0, x1) => {
    caja(x0, x1, 0, 2.15, 0.2, ZA, 'concreto', MURO);
    const c0 = Math.max(0.2, x0 - 0.14), c1 = Math.min(12.38, x1 + 0.14), m = (x0 + x1) / 2;
    caja(c0, c1, 2.15, 2.2, 0.2, ZA, 'liso', 0x7d3b2d);
    cuad([c0, 2.2, 0.2], [c0, 2.2, ZA], [m, 2.36, ZA], [m, 2.36, 0.2], 'liso', TEJA);
    cuad([c1, 2.2, 0.2], [c1, 2.2, ZA], [m, 2.36, ZA], [m, 2.36, 0.2], 'liso', TEJA);
    for (let z = 0.4; z < ZA - 0.4; z += 0.3)
      caja(c0, c1, 2.18, 2.25, z, z + 0.12, 'liso', 0xb7604a);
  };
  lateral(L, L + 0.18);
  lateral(R - 0.2, R);
  // ivy on the right wall
  for (let i = 0; i < 7; i++)
    pano('der', 1.4 + i * 0.45, 1.75 + i * 0.45, 0.5 + (i % 3) * 0.25, 1.75 + (i % 2) * 0.25, R + 0.02, 'liso', i % 2 ? 0x3f5230 : 0x4d6138);

  // street front: solid dark garage gate with tiled canopy
  caja(L, 0.55, 0, 2.45, 0.15, 0.5, 'concreto', MURO);
  caja(3.75, 4.1, 0, 2.45, 0.15, 0.5, 'concreto', 0xb98f3c);
  caja(0.55, 3.75, 0.05, 2.35, 0.25, 0.35, 'metal', NEGRO);
  for (let i = 1; i < 12; i++) caja(0.55 + i * 0.266, 0.58 + i * 0.266, 0.05, 2.35, 0.21, 0.25, 'metal', 0x3c3c40);
  caja(0.2, 4.25, 2.35, 2.47, 0.12, 1.3, 'liso', 0x6e4a3a);
  inclinado(0.2, 4.25, 2.47, 0.05, 2.85, 0.7, 'liso', TEJA);
  cuad([0.2, 2.47, 1.35], [4.25, 2.47, 1.35], [4.25, 2.85, 0.7], [0.2, 2.85, 0.7], 'liso', TEJA);
  for (const x of [0.2, 4.25])
    cuad([x, 2.47, 0.05], [x, 2.47, 1.35], [x, 2.85, 0.7], [x, 2.85, 0.7], 'liso', 0x8a4433);
  for (let i = 0; i < 14; i++) {
    const x = 0.26 + i * 0.29;
    cuad([x, 2.49, 0.04], [x + 0.13, 2.49, 0.04], [x + 0.13, 2.88, 0.7], [x, 2.88, 0.7], 'liso', 0xbd6a52);
  }

  // street front: low wall and tall barred fence
  caja(4.1, R, 0, 0.35, 0.2, 0.4, 'concreto', MURO);
  caja(4.1, R, 0.5, 0.56, 0.26, 0.34, 'metal', NEGRO);
  caja(4.1, R, 2.05, 2.11, 0.26, 0.34, 'metal', NEGRO);
  for (let i = 0; i < 50; i++) {
    const x = 4.2 + i * 0.16;
    caja(x, x + 0.035, 0.3, 2.45, 0.28, 0.32, 'metal', NEGRO);
  }
  for (const x of [6.8, 9.5, 12.1]) caja(x, x + 0.12, 0, 2.5, 0.24, 0.36, 'metal', NEGRO);

  // back windows
  ventana('fondo', 7.0, 8.8, 3.9, 5.2, ZF, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 9.9, 11.7, 3.9, 5.2, ZF, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 1.2, 3.2, 3.9, 5.2, ZF, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 7.0, 9.4, 0.2, 2.4, ZF, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 10.2, 11.7, 1.0, 2.3, ZF, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 1.2, 3.4, 0.9, 2.3, 19.0, { vidrio: VID, marco: MARCO, nx: 3 });

  // roof tank and leaning antenna
  const YR = YT + 0.12;
  caja(4.6, 5.8, YR, YR + 0.5, 7.2, 8.4, 'concreto', 0x96928a);
  caja(4.75, 5.65, YR + 0.5, YR + 0.66, 7.35, 8.25, 'liso', 0x77746e);
  cuad([5.0, YR + 0.4, 7.18], [5.06, YR + 0.4, 7.18], [5.46, 8.9, 7.18], [5.4, 8.9, 7.18], 'metal', 0x55606c);
  cuad([5.03, YR + 0.4, 7.15], [5.03, YR + 0.4, 7.21], [5.43, 8.9, 7.21], [5.43, 8.9, 7.15], 'metal', 0x55606c);
  caja(5.2, 5.66, 8.84, 8.88, 7.16, 7.2, 'metal', 0x9aa0a4);
  caja(5.38, 5.48, 8.75, 9.0, 7.12, 7.24, 'metal', 0x9aa0a4);
}
