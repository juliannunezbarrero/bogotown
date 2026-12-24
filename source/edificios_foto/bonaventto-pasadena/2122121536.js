export const medidas = { ancho: 12.1, fondo: 28.7, alto: 17.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0x9a5f45, LO = 0x84503b, LC = 0xa66a4d, GRIS = 0x8d8f8e;
  const MARCO = 0x241d1a, NEGRO = 0x15110f, ORO = 0x6e5433, HIERRO = 0x2e211c;
  const B = 2.75, R = 13.7, P = 14.1, T = 14.7, F = 24;
  const ZN = 0.8, ZB = 0.2;

  // ---------- main volumes ----------
  caja(0, 12, B, R, ZN, F, 'ladrillo', L);
  caja(0, 12, 0, B, 1.5, F, 'ladrillo', L);
  // exposed grey party wall on the right side
  caja(12, 12.1, B, T, 0.25, F, 'concreto', GRIS);
  caja(12, 12.1, 0, B, 0.9, F, 'concreto', GRIS);
  // side piers
  caja(0, 2, B, T, 0, ZN, 'ladrillo', L);
  caja(0, 2, R, T, ZN, 3.2, 'ladrillo', L);
  caja(9.95, 12.1, B, T, 0, 0.25, 'ladrillo', L);
  caja(9.95, 12, B, T, 0.25, ZN, 'ladrillo', L);
  caja(9.95, 12, R, T, ZN, 3.2, 'ladrillo', L);
  // central pier and chimney
  caja(4.8, 6.5, B, R, 0, ZN, 'ladrillo', L);
  caja(4.8, 6.5, R, 16.95, 0, 1.1, 'ladrillo', L);
  caja(4.74, 6.56, 16.75, 17.1, -0.06, 1.16, 'ladrillo', LO);
  for (let i = 0; i < 5; i++) {
    const x = 4.95 + i * 0.31;
    pano('frente', x, x + 0.16, 16.45, 16.7, -0.015, 'liso', NEGRO);
  }
  for (let i = 0; i < 3; i++) {
    const z = 0.15 + i * 0.32;
    pano('der', z, z + 0.16, 16.45, 16.7, 6.515, 'liso', NEGRO);
    pano('izq', z, z + 0.16, 16.45, 16.7, 4.785, 'liso', NEGRO);
  }

  // ---------- bays with one chamfered side ----------
  caja(3.4, 4.8, B, P, ZB, ZN, 'ladrillo', L);
  caja(6.5, 8.35, B, P, ZB, ZN, 'ladrillo', L);
  const izqB = [2.9, ZN, 3.4, ZB];
  const derB = [8.35, ZB, 8.95, ZN];
  function oblicuo(s, t0, t1, y0, y1, off, mat, col) {
    const dx = s[2] - s[0], dz = s[3] - s[1], n = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / n * off, nz = -dx / n * off;
    const xa = s[0] + dx * t0 + nx, za = s[1] + dz * t0 + nz;
    const xb = s[0] + dx * t1 + nx, zb = s[1] + dz * t1 + nz;
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
  }
  function repisa(s, y, off, col) {
    const dx = s[2] - s[0], dz = s[3] - s[1], n = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / n * off, nz = -dx / n * off;
    cuad([s[0], y, s[1]], [s[2], y, s[3]], [s[2] + nx, y, s[3] + nz], [s[0] + nx, y, s[1] + nz], 'ladrillo', col);
  }
  oblicuo(izqB, 0, 1, B, P, 0, 'ladrillo', LO);
  oblicuo(derB, 0, 1, B, P, 0, 'ladrillo', LC);
  for (const y of [B, P]) {
    cuad([2.9, y, ZN], [3.15, y, 0.5], [3.4, y, ZB], [3.4, y, ZN], 'ladrillo', LO);
    cuad([8.35, y, ZB], [8.65, y, 0.5], [8.95, y, ZN], [8.35, y, ZN], 'ladrillo', LO);
  }
  // parapets over the recessed strips and behind the bays
  caja(2, 4.8, R, P, ZN, 1.0, 'ladrillo', L);
  caja(6.5, 9.95, R, P, ZN, 1.0, 'ladrillo', L);

  // ---------- soffit of the overhang ----------
  function sofito(x0, x1, z0, z1) {
    cuad([x0, B, z0], [x1, B, z0], [x1, B, z1], [x0, B, z1], 'liso', 0x5d4a40);
  }
  sofito(0, 12.1, ZN, 1.5);
  sofito(0, 2, 0, ZN);
  sofito(3.4, 4.8, ZB, ZN);
  sofito(4.8, 6.5, 0, ZN);
  sofito(6.5, 8.35, ZB, ZN);
  sofito(9.95, 12.1, 0, ZN);

  // ---------- soldier-course bands (bottom and crown) ----------
  function banda(y0, y1, off, col) {
    caja(3.4, 4.8, y0, y1, ZB - off, ZB, 'ladrillo', col);
    caja(6.5, 8.35, y0, y1, ZB - off, ZB, 'ladrillo', col);
    caja(2, 2.9, y0, y1, ZN - off, ZN, 'ladrillo', col);
    caja(8.95, 9.95, y0, y1, ZN - off, ZN, 'ladrillo', col);
    for (const s of [izqB, derB]) {
      oblicuo(s, 0, 1, y0, y1, off, 'ladrillo', col);
      repisa(s, y1, off, col);
      repisa(s, y0, off, col);
    }
  }
  banda(B, B + 0.22, 0.03, LO);
  banda(P - 0.2, P, 0.06, LO);
  caja(0, 2, B, B + 0.22, -0.03, 0, 'ladrillo', LO);
  caja(4.8, 6.5, B, B + 0.22, -0.03, 0, 'ladrillo', LO);
  caja(9.95, 12.1, B, B + 0.22, -0.03, 0, 'ladrillo', LO);
  caja(0, 2, T - 0.22, T, -0.05, 0, 'ladrillo', LO);
  caja(9.95, 12.1, T - 0.22, T, -0.05, 0, 'ladrillo', LO);
  // small brick dentils under the bay crowns
  for (let i = 0; i < 9; i++) {
    const x = 6.58 + i * 0.2;
    caja(x, x + 0.1, P - 0.3, P - 0.2, ZB - 0.05, ZB, 'ladrillo', LO);
  }
  for (let i = 0; i < 7; i++) {
    const x = 3.44 + i * 0.2;
    caja(x, x + 0.1, P - 0.3, P - 0.2, ZB - 0.05, ZB, 'ladrillo', LO);
  }

  // ---------- main facade windows, four floors ----------
  const sill = [3.9, 6.6, 9.3, 12.0];
  const vBayD = [0x9aa0a2, 0xb4bcc0, 0xa3abb0, 0xc3cacd];
  const vBayI = [0x2b2c2d, 0x1f2122, 0x3a4147, 0x71808a];
  const vNarI = [0x1d1a19, 0x7d858a, 0x2a2322, 0x4a5257];
  const vObl = [0x8a9092, 0x3a3f42, 0x8b9498, 0x2f3437];
  for (let f = 0; f < 4; f++) {
    const y0 = sill[f], y1 = y0 + 1.45, yb = y0 - 0.65;
    // front panes of the bays
    ventana('frente', 3.46, 4.74, y0, y1, ZB, { vidrio: vBayI[f], marco: MARCO, nx: 2, ny: 1 });
    ventana('frente', 6.58, 8.32, y0, y1, ZB, { vidrio: vBayD[f], marco: MARCO, nx: f === 0 ? 2 : 3, ny: f === 0 ? 3 : 1, grosor: 0.06 });
    // chamfered panes
    oblicuo(izqB, 0.1, 0.98, y0, y1, 0.02, 'metal', MARCO);
    oblicuo(izqB, 0.2, 0.9, y0 + 0.07, y1 - 0.07, 0.035, 'vidrio', vBayI[f]);
    oblicuo(derB, 0.02, 0.92, y0, y1, 0.02, 'metal', MARCO);
    oblicuo(derB, 0.09, 0.84, y0 + 0.07, y1 - 0.07, 0.035, 'vidrio', vObl[f]);
    // sills and lintels of the bays
    for (const h of [[y0 - 0.16, y0, 0.06], [y1, y1 + 0.18, 0.02]]) {
      caja(3.4, 4.8, h[0], h[1], ZB - h[2], ZB, 'ladrillo', LO);
      caja(6.5, 8.35, h[0], h[1], ZB - h[2], ZB, 'ladrillo', LO);
      for (const s of [izqB, derB]) {
        oblicuo(s, 0, 1, h[0], h[1], h[2], 'ladrillo', LO);
        repisa(s, h[1], h[2], LO);
      }
    }
    // tall narrow windows in the recessed strips
    ventana('frente', 2.04, 2.86, yb, y1, ZN, { vidrio: vNarI[f], marco: MARCO, nx: 2, ny: 1 });
    caja(2.04, 2.86, y0 - 0.03, y0 + 0.03, ZN - 0.06, ZN, 'metal', MARCO);
    ventana('frente', 9.02, 9.92, y0, y1, ZN, { vidrio: 0xaab3b8, marco: MARCO, nx: 2, ny: 1 });
    ventana('frente', 9.02, 9.92, yb, y0, ZN, { vidrio: f === 0 ? 0x4b5254 : 0xb9c4c6, marco: MARCO });
    caja(2, 2.9, yb - 0.15, yb, ZN - 0.06, ZN, 'ladrillo', LO);
    caja(8.95, 9.95, yb - 0.15, yb, ZN - 0.06, ZN, 'ladrillo', LO);
  }
  // zebra blinds: 4th storey right bay, 3rd storey left narrow window
  for (let i = 0; i < 6; i++) {
    const y = 9.42 + i * 0.21;
    pano('frente', 6.66, 8.24, y, y + 0.1, ZB - 0.045, 'liso', 0xd9dcdc);
  }
  for (let i = 0; i < 8; i++) {
    const y = 6.06 + i * 0.24;
    pano('frente', 2.12, 2.78, y, y + 0.11, ZN - 0.045, 'liso', 0xc3c7c8);
  }
  // security bars on the lowest residential storey
  for (let i = 0; i < 7; i++) {
    const x = 2.12 + i * 0.11;
    caja(x, x + 0.02, 3.25, 5.35, ZN - 0.09, ZN - 0.05, 'metal', HIERRO);
  }
  for (let i = 0; i < 9; i++) {
    const x = 3.55 + i * 0.135;
    caja(x, x + 0.02, 3.9, 5.35, ZB - 0.09, ZB - 0.05, 'metal', HIERRO);
  }
  for (let i = 0; i < 8; i++) {
    const x = 9.1 + i * 0.1;
    caja(x, x + 0.02, 3.25, 3.9, ZN - 0.09, ZN - 0.05, 'metal', HIERRO);
  }

  // ---------- metal emblem and lettering on the central pier ----------
  const ZL = -0.035;
  cuad([5.2, 3.58, ZL], [5.27, 3.58, ZL], [5.52, 3.86, ZL], [5.44, 3.88, ZL], 'metal', 0x2b2523);
  cuad([5.44, 3.88, ZL], [5.52, 3.86, ZL], [5.56, 3.58, ZL], [5.49, 3.58, ZL], 'metal', 0x2b2523);
  cuad([5.5, 3.6, ZL], [5.57, 3.58, ZL], [5.84, 3.9, ZL], [5.77, 3.92, ZL], 'metal', 0x2b2523);
  cuad([5.77, 3.92, ZL], [5.84, 3.9, ZL], [5.9, 3.58, ZL], [5.83, 3.58, ZL], 'metal', 0x2b2523);
  caja(5.12, 5.95, 3.54, 3.59, -0.04, 0, 'metal', 0x2b2523);
  for (let i = 0; i < 12; i++) {
    const x = 4.92 + i * 0.122, h = i % 3 === 0 ? 0.17 : 0.12;
    caja(x, x + 0.028, 3.2, 3.2 + h, -0.04, 0, 'metal', 0x2b2523);
    caja(x + 0.028, x + 0.085, i % 2 ? 3.2 : 3.28, i % 2 ? 3.23 : 3.31, -0.04, 0, 'metal', 0x2b2523);
  }
  cuad([5.52, 3.12, ZL], [5.68, 3.12, ZL], [5.62, 2.98, ZL], [5.58, 2.98, ZL], 'metal', 0x2b2523);

  // ---------- recessed ground floor ----------
  const G = 0.9;
  caja(0, 0.65, 0, B, G, 1.5, 'ladrillo', L);
  caja(3.4, 4.1, 0, B, G, 1.5, 'ladrillo', L);
  caja(4.1, 5.6, 0, 1.0, G, 1.5, 'ladrillo', L);
  caja(5.6, 6.0, 0, B, G, 1.5, 'ladrillo', L);
  caja(7.5, 8.25, 0, B, G, 1.5, 'ladrillo', L);
  caja(11.65, 12, 0, B, G, 1.5, 'ladrillo', L);
  // dark interiors behind the grilles
  pano('frente', 0.65, 3.4, 0, B, 1.48, 'liso', NEGRO);
  pano('frente', 6.0, 7.5, 0, B, 1.48, 'liso', NEGRO);
  pano('frente', 8.25, 11.65, 0, B, 1.48, 'liso', 0x1c1814);

  function reja(x0, x1, y1, n, z, col, medio) {
    caja(x0, x0 + 0.08, 0, y1, z, z + 0.08, 'metal', col);
    caja(x1 - 0.08, x1, 0, y1, z, z + 0.08, 'metal', col);
    caja(x0, x1, 0.04, 0.16, z, z + 0.08, 'metal', col);
    caja(x0, x1, y1 - 0.1, y1, z, z + 0.08, 'metal', col);
    caja(x0, x1, medio, medio + 0.09, z, z + 0.08, 'metal', col);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.016, x + 0.016, 0.1, y1 - 0.05, z + 0.02, z + 0.055, 'metal', col);
    }
  }
  // left garage
  reja(0.65, 3.4, B, 22, 1.02, HIERRO, 2.2);
  // lobby window
  ventana('frente', 4.1, 5.6, 1.0, B, 1.5, { vidrio: 0x1e2022, marco: MARCO, nx: 3, ny: 1 });
  // entrance door
  reja(6.0, 7.5, B, 12, 1.05, HIERRO, 2.15);
  caja(6.5, 6.56, 0.1, 2.2, 1.03, 1.12, 'metal', HIERRO);
  caja(6.22, 6.42, 1.1, 1.75, 1.03, 1.1, 'metal', 0x4a4441);
  pano('frente', 6.26, 6.38, 1.5, 1.68, 1.02, 'liso', 0xd8d5cc);
  pano('frente', 6.26, 6.38, 1.18, 1.36, 1.02, 'liso', 0xd8d5cc);
  pano('frente', 5.76, 5.88, 1.35, 1.55, G - 0.015, 'liso', 0xdedbd2);
  aviso('frente', 6.45, 7.05, 2.5, 2.68, 1.03, '108-08', { fondo: 0x2e211c, tinta: 0xc9b58a });
  // main garage gate, bronze coloured
  reja(8.25, 11.65, B, 26, 1.0, ORO, 1.3);
  caja(8.33, 11.57, 2.1, 2.65, 1.04, 1.07, 'metal', 0x574329);
  caja(8.25, 11.65, 2.02, 2.1, 1.0, 1.08, 'metal', ORO);
  caja(8.25, 11.65, 0.35, 0.41, 1.0, 1.08, 'metal', ORO);
  caja(9.92, 10.0, 0, B, 0.99, 1.08, 'metal', ORO);
  caja(9.72, 10.18, 0.72, 1.32, 0.96, 1.02, 'liso', 0xe2a51c);
  cuad([9.79, 0.95, 0.95], [10.11, 0.95, 0.95], [9.96, 1.27, 0.95], [9.94, 1.27, 0.95], 'liso', 0x1c1a16);
  cuad([9.86, 0.99, 0.945], [10.04, 0.99, 0.945], [9.955, 1.18, 0.945], [9.945, 1.18, 0.945], 'liso', 0xe2a51c);
  pano('frente', 9.78, 10.12, 0.8, 0.84, 0.95, 'liso', 0x1c1a16);
  pano('frente', 9.78, 10.12, 0.87, 0.91, 0.95, 'liso', 0x1c1a16);
  // camera and junction box on the right pier
  caja(11.55, 11.67, 3.62, 3.72, -0.25, 0, 'metal', 0x2a2a2a);
  caja(11.78, 11.88, 3.5, 3.6, -0.12, 0, 'liso', 0xd9d9d5);

  // ---------- entrance step and brick planters ----------
  caja(2.7, 7.9, 0, 0.1, -1.4, 1.5, 'liso', 0x8c4a35);
  function jardinera(x0, x1, z0, z1, h) {
    caja(x0, x1, 0, h - 0.12, z0, z1, 'ladrillo', L);
    caja(x0 - 0.02, x1 + 0.02, h - 0.12, h, z0 - 0.02, z1 + 0.02, 'ladrillo', LO);
    techo(x0 + 0.13, x1 - 0.13, z0 + 0.13, z1 - 0.13, h + 0.012, 'liso', 0x3b2f24);
  }
  jardinera(0.1, 2.75, -1.45, -0.2, 0.55);
  jardinera(3.9, 7.85, -1.45, -0.3, 0.75);
  jardinera(3.42, 5.6, 0.25, 0.88, 0.8);
  const verdes = [0x8d9a35, 0x748632, 0xa3a83f, 0x5f7530];
  for (let i = 0; i < 13; i++) {
    const x = 4.08 + i * 0.27, h = 0.28 + ((i * 7) % 5) * 0.05;
    caja(x, x + 0.32, 0.74, 0.75 + h, -1.28 + (i % 3) * 0.05, -0.75 + (i % 2) * 0.08, 'liso', verdes[i % 4]);
    caja(x + 0.06, x + 0.25, 0.74, 0.84 + h, -1.12, -0.85, 'liso', verdes[(i + 2) % 4]);
  }
  for (let i = 0; i < 7; i++) {
    const x = 3.56 + i * 0.26, h = 0.35 + ((i * 3) % 4) * 0.09;
    caja(x, x + 0.3, 0.79, 0.8 + h, 0.38 + (i % 2) * 0.05, 0.76, 'liso', verdes[(i + 1) % 4]);
  }
  for (let i = 0; i < 4; i++) {
    const x = 1.5 + i * 0.26;
    caja(x, x + 0.28, 0.54, 0.8 + (i % 3) * 0.12, -0.8, -0.4, 'liso', verdes[(i * 3) % 4]);
  }
  // globe lamp
  caja(0.98, 1.03, 0.54, 2.2, -0.62, -0.57, 'metal', 0x2a2a2a);
  caja(0.86, 1.15, 2.24, 2.44, -0.74, -0.45, 'liso', 0xe9e8e2);
  caja(0.91, 1.1, 2.18, 2.5, -0.69, -0.5, 'liso', 0xf0efea);

  // ---------- left side (brick, small service windows) ----------
  for (let f = 0; f < 4; f++) {
    const y = sill[f];
    for (const z of [7.5, 12.2, 17.0, 21.0]) {
      ventana('izq', z, z + 1.0, y + 0.3, y + 1.35, 0, { vidrio: 0x5c676c, marco: MARCO, nx: 2, ny: 1, saliente: 0 });
    }
  }

  // ---------- rear facade ----------
  for (let f = 0; f < 4; f++) {
    const y = sill[f];
    for (const w of [[0.9, 3.0], [3.9, 5.3], [6.8, 8.2], [9.1, 11.2]]) {
      ventana('fondo', w[0], w[1], y - 0.1, y + 1.45, F, { vidrio: 0x7d8a90, marco: MARCO, nx: 2, ny: 1 });
      caja(w[0] - 0.05, w[1] + 0.05, y - 0.24, y - 0.1, F, F + 0.06, 'ladrillo', LO);
    }
  }
  // low rear volume with terrace
  caja(0, 12.1, 0, 2.9, F, 28.7, 'ladrillo', L);
  techo(0.15, 11.95, F, 28.55, 2.92, 'concreto', 0x8f8a80);
  caja(0, 12.1, 2.9, 3.6, 28.5, 28.7, 'ladrillo', L);
  caja(0, 0.2, 2.9, 3.6, F, 28.5, 'ladrillo', L);
  caja(11.9, 12.1, 2.9, 3.6, F, 28.5, 'ladrillo', L);
  for (const x of [1.5, 5.2, 8.9]) {
    ventana('fondo', x, x + 1.7, 1.2, 2.3, 28.7, { vidrio: 0x59646a, marco: MARCO, nx: 2, ny: 1, saliente: 0 });
  }

  // ---------- roof ----------
  techo(0.2, 11.95, 1.0, F - 0.2, R + 0.02, 'concreto', 0x8c8880);
  caja(0, 0.2, R, P, 3.2, F, 'ladrillo', L);
  caja(0.2, 12, R, P, F - 0.2, F, 'ladrillo', L);
  caja(4.2, 7.8, R, 16.0, 11, 15.5, 'ladrillo', L);
  caja(4.1, 7.9, 16.0, 16.15, 10.9, 15.6, 'concreto', 0x8c8880);
  pano('frente', 5.5, 6.4, R + 0.03, 15.75, 10.98, 'metal', 0x4a4a48);
  ventana('fondo', 5.2, 6.8, 14.7, 15.6, 15.5, { vidrio: 0x6a767c, marco: MARCO, nx: 2, ny: 1 });
  caja(8.8, 10.8, R, 14.0, 6.5, 9, 'concreto', 0x9a958b);
  techo(8.9, 10.7, 6.6, 8.9, 14.02, 'vidrio', 0x8fa3ab);
  caja(2.0, 3.0, R, 14.6, 18, 19, 'ladrillo', LO);
}
