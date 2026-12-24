export const medidas = { ancho: 40.5, fondo: 107.4, alto: 10.1 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x6f554c, JUNTA = 0x8b8175, BLANCO = 0xd6d6ce, MARCO = 0xb9bab6;
  const VID = 0x2b313a, NEGRO = 0x1c1d1f, GRIS = 0x9b9f9f, CUB = 0xa3a7a6;
  const L = 10.5, R = 40.45, F = 0.12, W = 0.6, D = 30, H = 9.7;

  // ---------- front block: core plus a front wall layer with real openings ----------
  caja(L, R, 0, 9.1, W, D, 'ladrillo', BR);
  caja(L, 15.45, 0, 2.6, F, W, 'ladrillo', BR);
  caja(18.4, 21.9, 0, 2.6, F, W, 'ladrillo', BR);
  caja(23.4, 35.1, 0, 2.6, F, W, 'ladrillo', BR);
  caja(37.8, R, 0, 2.6, F, W, 'ladrillo', BR);
  caja(L, R, 2.6, H, F, W, 'ladrillo', BR);

  // parapets and pale metal flashing
  caja(L, L + 0.3, 9.1, H, W, D, 'ladrillo', BR);
  caja(R - 0.3, R, 9.1, H, W, D, 'ladrillo', BR);
  caja(L + 0.3, R - 0.3, 9.1, H, D - 0.3, D, 'ladrillo', BR);
  caja(L, R, H, H + 0.12, F - 0.06, W, 'metal', BLANCO);
  caja(L, L + 0.34, H, H + 0.12, W, D, 'metal', BLANCO);
  caja(R - 0.34, R, H, H + 0.12, W, D, 'metal', BLANCO);
  caja(L + 0.34, R - 0.34, H, H + 0.12, D - 0.34, D, 'metal', BLANCO);

  // roof inside the parapet
  inclinado(L + 0.3, R - 0.3, 9.5, W, 9.13, D - 0.3, 'metal', CUB);
  for (let i = 0; i < 4; i++) {
    const x = 14 + i * 7;
    inclinado(x, x + 1, 9.46, 4, 9.24, 24, 'liso', 0xc9d2d2);
  }

  // ---------- upper floor windows ----------
  const op = { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.05 };
  ventana('frente', 11.3, 12.82, 6.1, 7.38, F, op);
  ventana('frente', 15.3, 18.12, 5.2, 7.36, F, { vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.05, nx: 2, ny: 1 });
  ventana('frente', 24.95, 26.42, 5.98, 7.22, F, op);
  ventana('frente', 27.95, 29.4, 5.98, 7.22, F, op);
  ventana('frente', 35.8, 37.05, 5.98, 7.2, F, op);
  ventana('frente', 38.4, 39.7, 5.98, 7.2, F, op);

  // vertical concrete joints on both sides of the large window
  caja(15.08, 15.24, 0, H, F - 0.025, F, 'concreto', JUNTA);
  caja(18.18, 18.34, 2.6, H, F - 0.025, F, 'concreto', JUNTA);
  caja(18.42, 18.56, 0, 2.6, F - 0.025, F, 'concreto', JUNTA);

  // ---------- ground floor ----------
  ventana('frente', 11.1, 12.85, 0.9, 2.12, F, { vidrio: 0x20262d, marco: 0xc4c5c0, grosor: 0.08, saliente: 0.05, nx: 2, ny: 1 });

  // recessed main entrance: grey ribbed shutter, brick pier, dark open door
  pano('frente', 15.45, 16.95, 0, 2.6, W - 0.02, 'metal', 0x858a8b);
  for (let i = 0; i < 10; i++) {
    const x = 15.5 + i * 0.145;
    caja(x, x + 0.05, 0, 2.6, W - 0.06, W - 0.02, 'metal', 0xa3a7a7);
  }
  caja(16.95, 17.2, 0, 2.6, F + 0.05, W, 'ladrillo', BR);
  pano('frente', 17.2, 18.4, 0, 2.6, W - 0.02, 'liso', NEGRO);
  caja(17.2, 17.27, 0, 2.6, W - 0.12, W - 0.02, 'metal', 0x4a4240);
  caja(18.33, 18.4, 0, 2.6, W - 0.12, W - 0.02, 'metal', 0x4a4240);
  caja(17.27, 17.85, 0.05, 2.5, W - 0.1, W - 0.03, 'metal', 0x3b302e);
  caja(15.45, 18.4, 2.52, 2.6, F - 0.03, F + 0.1, 'metal', 0x3c3a39);

  // secondary door, pale leaf and dark side
  pano('frente', 21.9, 23.4, 0, 2.6, W - 0.02, 'liso', 0x353b3b);
  caja(22.4, 23.34, 0, 2.5, W - 0.12, W - 0.02, 'metal', 0xaab0af);
  caja(21.9, 21.97, 0, 2.6, F, W, 'metal', 0xb5b8b5);
  caja(23.33, 23.4, 0, 2.6, F, W, 'metal', 0xb5b8b5);
  caja(21.97, 23.33, 2.52, 2.6, F, W, 'metal', 0xb5b8b5);
  caja(22.5, 22.55, 1.0, 1.2, W - 0.17, W - 0.12, 'metal', 0x333333);
  caja(23.75, 23.98, 1.1, 1.35, F - 0.06, F, 'metal', 0xc8c8c2);

  // louvred garage door
  pano('frente', 35.1, 37.8, 0, 2.6, W - 0.02, 'metal', 0x8f918b);
  for (let i = 0; i < 16; i++) {
    const y = 0.06 + i * 0.158;
    caja(35.15, 37.75, y, y + 0.08, W - 0.08, W - 0.02, 'metal', 0xb4b5ad);
  }
  caja(36.41, 36.49, 0, 2.6, W - 0.12, W - 0.02, 'metal', GRIS);
  caja(35.1, 35.17, 0, 2.6, F, W, 'metal', GRIS);
  caja(37.73, 37.8, 0, 2.6, F, W, 'metal', GRIS);

  // square black vents
  for (const x of [14.5, 19.1, 19.8]) {
    caja(x, x + 0.32, 3.02, 3.32, F - 0.02, F, 'metal', 0x111214);
    caja(x, x + 0.32, 3.16, 3.18, F - 0.035, F - 0.02, 'metal', 0x3a3a3a);
  }

  // orange plate
  caja(21.15, 21.72, 3.92, 4.2, F - 0.03, F, 'liso', 0xd98324);
  caja(21.25, 21.62, 4.03, 4.09, F - 0.04, F - 0.03, 'liso', 0x6b4420);

  // twin conduits climbing over the parapet
  for (const x of [23.55, 23.75]) {
    caja(x, x + 0.06, 3.4, 10.0, F - 0.13, F - 0.07, 'metal', 0xc3c5c3);
    caja(x, x + 0.06, 9.94, 10.0, F - 0.07, W + 0.1, 'metal', 0xc3c5c3);
    caja(x, x + 0.06, 9.4, 9.94, W + 0.04, W + 0.1, 'metal', 0xc3c5c3);
  }
  for (let i = 0; i < 5; i++) {
    const y = 3.6 + i * 1.4;
    caja(23.5, 23.86, y, y + 0.05, F - 0.07, F, 'metal', 0x9a9c9a);
  }

  // floodlight and security cameras
  caja(29.48, 29.54, 8.4, 8.5, F - 0.25, F, 'metal', 0x55585a);
  caja(29.32, 29.7, 8.35, 8.6, F - 0.4, F - 0.25, 'metal', 0x3b3e40);
  pano('frente', 29.36, 29.66, 8.39, 8.56, F - 0.405, 'vidrio', 0xc8ccce);
  for (const x of [24.8, 28.1]) {
    caja(x, x + 0.22, 3.45, 3.58, F - 0.12, F, 'liso', 0xdededa);
    caja(x + 0.05, x + 0.17, 3.33, 3.45, F - 0.25, F - 0.05, 'liso', 0xe8e8e4);
  }

  // ---------- left side: blank brick with pale downpipe ----------
  caja(L - 0.13, L, 0, 8.5, 1.5, 1.66, 'metal', 0xc4c6c0);
  for (let i = 0; i < 4; i++) {
    const y = 1.2 + i * 2.2;
    caja(L - 0.15, L, y, y + 0.06, 1.46, 1.7, 'metal', 0x8d8f8c);
  }
  caja(L - 0.2, L, 7.6, 7.68, 1.95, 2.03, 'metal', 0x4a4c4d);
  for (let i = 1; i < 4; i++) {
    const z = i * 7.5;
    caja(L - 0.02, L, 0, H, z, z + 0.15, 'concreto', JUNTA);
  }

  // ---------- rear industrial hall (inferred) ----------
  const NL = 10.65, NR = 40.4, B = 105.75, MX = (NL + NR) / 2;
  const EA = 7.4, CU = 8.7;
  caja(NL, NR, 0, EA, D, B, 'ladrillo', 0x765a50);
  cuad([NL, EA, D], [MX, CU, D], [MX, CU, B - 0.3], [NL, EA, B - 0.3], 'metal', CUB);
  cuad([MX, CU, D], [NR, EA, D], [NR, EA, B - 0.3], [MX, CU, B - 0.3], 'metal', CUB);
  caja(NL, NR, EA, 8.9, B - 0.3, B, 'ladrillo', 0x765a50);
  caja(NL, NR, 8.9, 9.0, B - 0.34, B, 'metal', BLANCO);
  caja(MX - 0.25, MX + 0.25, CU - 0.08, CU + 0.06, D, B - 0.3, 'metal', 0x8d9190);

  const falda = t => EA + (CU - EA) * t + 0.03;
  for (let i = 0; i < 9; i++) {
    const z = 34 + i * 7.8;
    const a = 0.25, b = 0.8, m = MX - NL;
    cuad([NL + m * a, falda(a), z], [NL + m * b, falda(b), z], [NL + m * b, falda(b), z + 1.1], [NL + m * a, falda(a), z + 1.1], 'liso', 0xcbd5d5);
    cuad([NR - m * a, falda(a), z], [NR - m * b, falda(b), z], [NR - m * b, falda(b), z + 1.1], [NR - m * a, falda(a), z + 1.1], 'liso', 0xcbd5d5);
  }

  // left flank: concrete pilasters and high windows
  for (let i = 0; i < 9; i++) {
    const z = 31 + i * 6;
    caja(NL - 0.08, NL, 0, EA, z, z + 0.3, 'concreto', JUNTA);
    if (i < 8) ventana('izq', z + 1.6, z + 4.6, 5.2, 6.4, NL, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 3, ny: 1 });
  }
  caja(NL - 0.04, NL, 0, 4, 38.2, 42, 'metal', 0x7f8586);
  for (let i = 0; i < 12; i++) {
    caja(NL - 0.07, NL - 0.04, 0.15 + i * 0.32, 0.2 + i * 0.32, 38.2, 42, 'metal', 0x9da2a2);
  }

  // low annex in the rear left arm of the lot
  caja(2.5, NL, 0, 4.2, 85.6, B, 'ladrillo', 0x765a50);
  caja(2.42, NL, 4.2, 4.35, 85.5, B, 'metal', BLANCO);
  techo(2.6, NL, 85.7, B - 0.1, 4.37, 'metal', CUB);
  ventana('frente', 4, 6, 1.4, 2.7, 85.6, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2, ny: 1 });
  caja(7.6, 8.7, 0, 2.3, 85.55, 85.6, 'metal', 0x6f7576);

  // back facade
  rejilla(12, 39.4, 4.9, 6.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2, ny: 1 });
  }, { margenX: 1.4, margenY: 0.1 });
  caja(23, 27.5, 0, 3.8, B, B + 0.05, 'metal', 0x7f8586);
}
