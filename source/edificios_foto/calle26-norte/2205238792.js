export const medidas = { ancho: 90, fondo: 28.1, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f9897, GRIS2 = 0x838c8c, JUNTA = 0x7a8483, OSC = 0x3f4649;
  const AZUL = 0x56616b, CLARO = 0xa3a9a8, MARCO = 0xaab0ae, BLANCO = 0xe2e4e0;
  const V = 0x5f5851, V2 = 0x39434a, ESM = 0x87949b;

  // ---------- WAREHOUSE ----------
  const L = 2.4, R = 68.7, F = 0.1, B = 28.0, H = 7.2;
  caja(L, 6.1, 0, 6.3, F, 17.9, 'concreto', GRIS);
  caja(6.1, R, 0, 6.3, F, B, 'concreto', GRIS);
  // parapets
  caja(L, R, 6.3, H, F, F + 0.22, 'concreto', GRIS);
  caja(6.1, R, 6.3, H, B - 0.22, B, 'concreto', GRIS);
  caja(L, L + 0.22, 6.3, H, F + 0.22, 17.9, 'concreto', GRIS);
  caja(L + 0.22, 6.32, 6.3, H, 17.68, 17.9, 'concreto', GRIS);
  caja(6.1, 6.32, 6.3, H, 17.9, B - 0.22, 'concreto', GRIS);
  caja(R - 0.22, R, 6.3, H, F + 0.22, B - 0.22, 'concreto', GRIS);
  // dark metal flashing
  caja(L - 0.04, R + 0.04, H, H + 0.07, F - 0.04, F + 0.26, 'metal', OSC);
  caja(6.06, R + 0.04, H, H + 0.07, B - 0.26, B + 0.04, 'metal', OSC);
  caja(L - 0.04, L + 0.26, H, H + 0.07, F + 0.26, 17.94, 'metal', OSC);
  caja(L + 0.26, 6.36, H, H + 0.07, 17.64, 17.94, 'metal', OSC);
  caja(6.06, 6.36, H, H + 0.07, 17.94, B - 0.26, 'metal', OSC);
  caja(R - 0.26, R + 0.04, H, H + 0.07, F + 0.26, B - 0.26, 'metal', OSC);
  // low-pitched metal roof behind the parapets
  inclinado(6.3, R - 0.2, 6.32, F + 0.2, 7.0, 14, 'metal', 0x8b9192);
  inclinado(6.3, R - 0.2, 7.0, 14, 6.32, B - 0.2, 'metal', 0x858b8c);
  inclinado(L + 0.2, 6.3, 6.32, F + 0.2, 7.0, 14, 'metal', 0x8b9192);
  inclinado(L + 0.2, 6.3, 7.0, 14, 6.82, 17.7, 'metal', 0x858b8c);

  // panel joints and base, front and back
  for (let i = 1; i < 28; i++) {
    const x = L + i * 2.368;
    caja(x - 0.025, x + 0.025, 0.25, H, F - 0.015, F, 'liso', JUNTA);
    if (x > 6.5) caja(x - 0.025, x + 0.025, 0.25, H, B, B + 0.015, 'liso', JUNTA);
  }
  caja(L, R, 0, 0.25, F - 0.03, F, 'concreto', 0x747c7b);

  // four louvred slots
  const rej = [[54.7, 56.1], [57.3, 58.7], [62.1, 63.5], [65.9, 67.3]];
  for (const [a, b] of rej) {
    ventana('frente', a, b, 3.85, 4.45, F, {vidrio: 0x2b3033, marco: 0xb4bab8, grosor: 0.08, saliente: 0.08, nx: 1, ny: 3});
    caja(a - 0.08, b + 0.08, 4.45, 4.52, F - 0.14, F, 'liso', 0xa7adab);
  }
  // white service door
  caja(56.35, 57.6, 0, 2.3, F - 0.05, F, 'liso', 0x737b7b);
  caja(56.43, 57.52, 0.05, 2.22, F - 0.08, F - 0.05, 'metal', 0xb3b7b8);
  // dark service opening
  caja(45.9, 48.3, 0, 2.35, F - 0.05, F, 'liso', 0x99a09e);
  pano('frente', 46.0, 47.3, 0.05, 2.25, F - 0.06, 'liso', 0x25292b);
  caja(47.35, 48.2, 0.05, 2.25, F - 0.08, F - 0.05, 'metal', 0x6d7575);
  // rust-coloured panel, blue door
  caja(40.6, 42.0, 1.2, 2.1, F - 0.08, F, 'metal', 0x74453a);
  caja(28.0, 29.1, 0, 2.25, F - 0.06, F, 'metal', 0x4d6273);
  ventana('frente', 28.2, 28.9, 1.4, 2.05, F - 0.06, {vidrio: V2, marco: 0x8996a0, grosor: 0.05, saliente: 0.03});
  // wall lamps
  for (const x of [20, 36, 52.2, 60.0]) {
    caja(x - 0.15, x + 0.15, 4.75, 5.08, F - 0.28, F, 'metal', 0x2c3032);
  }
  for (const x of [64.2, 65.15]) caja(x - 0.06, x + 0.06, 4.65, 4.85, F - 0.12, F, 'metal', 0x4a4f50);
  caja(58.8, 59.05, 1.95, 2.2, F - 0.06, F, 'liso', 0xd8dad6);
  // roof equipment
  for (const x of [19, 37, 55.6, 67.6]) {
    caja(x - 0.03, x + 0.03, 6.9, 7.42, F + 0.05, F + 0.11, 'metal', 0x303436);
    caja(x - 0.2, x + 0.2, 7.4, 7.62, F - 0.05, F + 0.15, 'metal', 0x24282a);
  }
  caja(57.0, 57.05, 6.3, 8.6, 1.0, 1.05, 'metal', 0x686e70);
  caja(57.4, 58.0, 6.3, 7.75, 1.0, 1.6, 'metal', 0x90958f);
  caja(57.34, 58.06, 7.75, 7.83, 0.94, 1.66, 'metal', 0x6e7472);

  // left side: loading area under a metal canopy
  for (let i = 0; i < 3; i++) {
    const a = 2.2 + i * 5.2, b = a + 3.8;
    caja(L - 0.06, L, 0, 3.9, a - 0.12, b + 0.12, 'metal', 0x626b6e);
    caja(L - 0.1, L - 0.06, 0, 3.75, a, b, 'metal', 0xa2a9aa);
    for (let k = 1; k < 9; k++) caja(L - 0.12, L - 0.1, k * 0.42, k * 0.42 + 0.03, a, b, 'metal', 0x7d8587);
  }
  cuad([L, 4.75, 1.0], [L, 4.75, 17.6], [0.1, 4.4, 17.6], [0.1, 4.4, 1.0], 'metal', 0x9aa1a2);
  caja(0.05, 0.17, 4.25, 4.45, 1.0, 17.6, 'metal', 0xb4babb);
  for (let i = 0; i < 5; i++) {
    const z = 1.0 + i * 4.13;
    caja(0.12, L, 4.27, 4.35, z, z + 0.08, 'metal', 0x737b7d);
    cuad([L, 3.2, z + 0.04], [L, 3.32, z + 0.04], [0.5, 4.35, z + 0.04], [0.5, 4.25, z + 0.04], 'metal', 0x4b6272);
  }
  for (let i = 1; i < 7; i++) {
    caja(L - 0.015, L, 4.8, H, i * 2.55 - 0.025, i * 2.55 + 0.025, 'liso', JUNTA);
  }
  caja(L - 0.25, L, 5.6, 5.85, 0.8, 1.05, 'metal', 0xc9cccb);
  // rear-left return
  ventana('izq', 20, 22, 3.8, 4.5, 6.1, {vidrio: 0x2b3033, marco: 0xb4bab8, ny: 3});
  ventana('izq', 24, 26, 3.8, 4.5, 6.1, {vidrio: 0x2b3033, marco: 0xb4bab8, ny: 3});
  // back of the warehouse
  for (let i = 0; i < 6; i++) {
    const x = 11 + i * 10;
    ventana('fondo', x, x + 1.4, 3.85, 4.45, B, {vidrio: 0x2b3033, marco: 0xb4bab8, ny: 3});
  }
  caja(33, 36.6, 0, 3.7, B, B + 0.05, 'metal', 0x9ea5a6);
  caja(58, 59.1, 0, 2.2, B, B + 0.05, 'metal', 0xb3b7b8);

  // ---------- RECESSED ENTRANCE LINK ----------
  const Z = 3.15, X0 = 75.2;
  caja(R, X0, 0, 6.3, Z, B, 'concreto', GRIS2);
  caja(R, X0, 6.3, 6.75, Z, Z + 0.2, 'concreto', GRIS2);
  caja(R, X0, 6.3, 6.75, B - 0.2, B, 'concreto', GRIS2);
  caja(R, X0, 6.75, 6.81, Z - 0.04, Z + 0.24, 'metal', OSC);
  techo(R, X0, Z + 0.2, B - 0.2, 6.33, 'concreto', 0x777b79);
  caja(R, X0, 5.68, 5.85, Z - 0.08, Z, 'liso', AZUL);
  caja(R, X0, 2.85, 3.3, Z - 0.12, Z, 'liso', AZUL);
  // upper windows
  const lk = [69.0, 69.75, 70.75, 71.8, 72.85, 73.85, 74.85];
  for (let i = 0; i < 6; i++) {
    const blanco = i === 2;
    if (i === 5) {
      caja(lk[i], lk[i + 1], 3.32, 5.66, Z - 0.1, Z, 'liso', BLANCO);
      for (let k = 0; k < 9; k++)
        pano('frente', lk[i] + 0.12, lk[i + 1] - 0.12, 3.5 + k * 0.23, 3.58 + k * 0.23, Z - 0.11, 'liso', 0x9da19c);
    } else {
      ventana('frente', lk[i], lk[i + 1], 3.32, 5.66, Z,
        {vidrio: i === 4 ? 0x22272a : V, marco: blanco ? BLANCO : MARCO, grosor: blanco ? 0.1 : 0.06, saliente: blanco ? 0.09 : 0.06});
    }
  }
  // ground floor: glazing, stone pier, glass doors
  rejilla(68.95, 71.55, 0.35, 2.8, 3, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, 2.0, Z, {vidrio: V2, marco: MARCO, grosor: 0.05});
    ventana('frente', a, b, 2.0, d, Z, {vidrio: V2, marco: MARCO, grosor: 0.05});
  });
  caja(71.6, 72.3, 0, 2.85, Z - 0.15, Z, 'concreto', 0x6d6a62);
  ventana('frente', 72.45, 74.75, 0.3, 2.3, Z, {vidrio: 0x20282c, marco: 0x4a5359, nx: 2});
  ventana('frente', 72.45, 74.75, 2.3, 2.8, Z, {vidrio: 0x2b353a, marco: 0x4a5359, nx: 2});
  // steps
  caja(72.2, 75.15, 0, 0.15, 1.3, Z, 'concreto', 0x8f8c84);
  caja(72.2, 75.15, 0.15, 0.3, 1.75, Z, 'concreto', 0x99968e);
  // entrance portico and pergola
  caja(71.9, 75.2, 2.5, 2.82, 0.9, Z, 'liso', AZUL);
  caja(71.95, 75.15, 2.82, 2.86, 0.95, Z, 'liso', 0x9aa2a6);
  caja(72.0, 72.22, 0, 2.5, 1.0, 1.22, 'liso', AZUL);
  caja(74.93, 75.15, 0, 2.5, 1.0, 1.22, 'liso', AZUL);
  caja(68.72, 71.9, 2.55, 2.75, 0.95, 1.07, 'liso', AZUL);
  for (let i = 0; i < 5; i++) caja(68.95 + i * 0.62, 69.05 + i * 0.62, 2.55, 2.75, 1.07, Z, 'liso', AZUL);

  // ---------- OFFICE BLOCK ----------
  const X1 = 89.65, FO = 0.25, FG = 1.25, HO = 6.95;
  caja(X0, X1, 0, 2.9, FG, B, 'concreto', 0x7e878b);
  caja(X0, X1, 2.9, 6.3, FO, B, 'concreto', CLARO);
  // parapets and flat roof
  caja(X0, X1, 6.3, HO, FO, FO + 0.2, 'concreto', GRIS);
  caja(X0, X1, 6.3, HO, B - 0.2, B, 'concreto', GRIS);
  caja(X0, X0 + 0.2, 6.3, HO, FO + 0.2, B - 0.2, 'concreto', GRIS);
  caja(X1 - 0.2, X1, 6.3, HO, FO + 0.2, B - 0.2, 'concreto', GRIS);
  caja(X0, X1, 5.92, 6.3, FO - 0.02, FO, 'concreto', GRIS);
  caja(X1, X1 + 0.02, 5.92, 6.3, FO, B, 'concreto', GRIS);
  techo(X0 + 0.2, X1 - 0.2, FO + 0.2, B - 0.2, 6.33, 'concreto', 0x7a7e7c);
  caja(X0 - 0.04, X1 + 0.05, HO, HO + 0.06, FO - 0.05, FO + 0.24, 'metal', OSC);
  caja(X0 - 0.04, X1 + 0.05, HO, HO + 0.06, B - 0.24, B + 0.04, 'metal', OSC);
  caja(X0 - 0.04, X0 + 0.24, HO, HO + 0.06, FO + 0.24, B - 0.24, 'metal', OSC);
  caja(X1 - 0.24, X1 + 0.05, HO, HO + 0.06, FO + 0.24, B - 0.24, 'metal', OSC);
  // blue-grey horizontal bands
  caja(X0, X1 + 0.08, 5.72, 5.92, FO - 0.1, FO, 'liso', AZUL);
  caja(X0, X1 + 0.12, 2.8, 3.12, FO - 0.15, FG, 'liso', AZUL);
  caja(X1, X1 + 0.08, 5.72, 5.92, FO, B, 'liso', AZUL);
  caja(X1, X1 + 0.12, 2.8, 3.12, FG, B, 'liso', AZUL);
  caja(X0, X1 + 0.05, 3.88, 3.95, FO - 0.08, FO, 'liso', 0xb9bebc);
  caja(X1, X1 + 0.05, 3.88, 3.95, FO, B, 'liso', 0xb9bebc);
  // vertical structure
  caja(X0, X0 + 0.3, 0, 5.92, FO - 0.08, FO + 0.25, 'liso', AZUL);
  caja(X1 - 0.22, X1 + 0.1, 0, 5.92, FO - 0.12, FO + 0.25, 'liso', AZUL);
  caja(82.22, 82.5, 0, 2.8, FO, FO + 0.28, 'liso', AZUL);
  caja(82.24, 82.48, 3.95, 5.72, FO - 0.08, FO, 'liso', AZUL);
  // upper ribbon: two groups of seven panes
  const g1 = [75.75, 76.5, 77.5, 78.5, 79.42, 80.38, 81.32, 82.22];
  const g2 = [82.5, 83.45, 84.42, 85.38, 86.35, 87.32, 88.36, 89.4];
  for (let i = 0; i < 7; i++) {
    const w1 = i === 0 || i === 4, w2 = i === 3;
    if (i === 0) {
      ventana('frente', g1[0], g1[1], 3.95, 5.2, FO, {vidrio: 0x77736b, marco: BLANCO, grosor: 0.07});
      ventana('frente', g1[0], g1[1], 5.2, 5.72, FO, {vidrio: 0x77736b, marco: BLANCO, grosor: 0.07});
    } else {
      ventana('frente', g1[i], g1[i + 1], 3.95, 5.72, FO, {vidrio: V, marco: w1 ? BLANCO : MARCO, grosor: w1 ? 0.11 : 0.06, saliente: w1 ? 0.09 : 0.06});
    }
    ventana('frente', g2[i], g2[i + 1], 3.95, 5.72, FO, {vidrio: V, marco: w2 ? BLANCO : MARCO, grosor: w2 ? 0.11 : 0.06, saliente: w2 ? 0.09 : 0.06});
  }
  // recessed ground floor: frosted panes below, clear transoms above
  const pb = [75.6, 76.7, 77.7, 78.7, 79.6, 80.5, 81.4, 82.3, 83.3, 84.3, 85.3, 86.3, 87.3, 88.3, 89.35];
  for (let i = 0; i < 14; i++) {
    const a = pb[i], b = pb[i + 1];
    if (i === 3 || i === 4) {
      ventana('frente', a, b, 0.05, 2.2, FG, {vidrio: 0x5e6b72, marco: BLANCO, grosor: 0.11, saliente: 0.08});
      ventana('frente', a, b, 2.2, 2.78, FG, {vidrio: V2, marco: BLANCO, grosor: 0.07});
    } else {
      ventana('frente', a, b, 0.4, 2.05, FG, {vidrio: ESM, marco: MARCO, grosor: 0.05});
      ventana('frente', a, b, 2.05, 2.78, FG, {vidrio: V2, marco: i % 3 === 1 ? BLANCO : MARCO, grosor: 0.06});
    }
  }
  caja(78.6, 80.6, 0, 0.05, 0.5, FG, 'concreto', 0x99968e);
  // left return beside the entrance
  rejilla(0.6, 3.0, 3.95, 5.72, 2, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, X0, {vidrio: V, marco: BLANCO, grosor: 0.06});
  });
  caja(X0 - 0.06, X0, 2.8, 3.12, FO, Z, 'liso', AZUL);
  caja(X0 - 0.06, X0, 5.72, 5.92, FO, Z, 'liso', AZUL);
  ventana('izq', 1.45, 2.95, 0.6, 2.45, X0, {vidrio: V2, marco: MARCO, nx: 2});
  // right side: the ribbon continues
  for (let g = 0; g < 4; g++) {
    const z0 = 0.65 + g * 6.8, z1 = z0 + 6.5;
    rejilla(z0, z1, 3.95, 5.72, 7, 1, (a, b, c, d, i) => {
      const w = i === 3;
      ventana('der', a, b, c, d, X1, {vidrio: 0x514b46, marco: w ? BLANCO : MARCO, grosor: w ? 0.09 : 0.05});
    });
    caja(X1, X1 + 0.09, 3.12, 5.72, z1, Math.min(z1 + 0.3, B), 'liso', AZUL);
    caja(X1, X1 + 0.09, 0, 2.8, z1, Math.min(z1 + 0.3, B), 'liso', AZUL);
    rejilla(Math.max(z0, 1.6), z1 - 0.2, 0.9, 2.7, 5, 1, (a, b, c, d) => {
      ventana('der', a, b, c, d, X1, {vidrio: V2, marco: MARCO, grosor: 0.05, ny: 2});
    });
  }
  // back of the office and link
  rejilla(69.2, 89.3, 3.95, 5.6, 18, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, B, {vidrio: V, marco: MARCO, grosor: 0.05});
  });
  rejilla(76, 89, 1.0, 2.6, 8, 1, (a, b, c, d) => {
    ventana('fondo', a + 0.15, b - 0.15, c, d, B, {vidrio: V2, marco: MARCO});
  });
  caja(71.4, 72.6, 0, 2.2, B, B + 0.05, 'metal', 0x6f7a80);
  // fascia floodlights and small roof fittings
  caja(82.2, 82.52, 6.0, 6.3, FO - 0.3, FO, 'metal', 0x25292b);
  caja(75.95, 76.15, 6.5, 6.72, FO - 0.2, FO, 'metal', 0xc5c8c6);
  caja(88.8, 89.0, 6.95, 7.2, FO, FO + 0.2, 'metal', 0x35393b);
  caja(81.6, 82.8, 6.3, 7.1, 12, 13.2, 'metal', 0x8f9593);
  caja(74.0, 74.04, 6.3, 7.7, 4.2, 4.24, 'metal', 0x686e70);
}
