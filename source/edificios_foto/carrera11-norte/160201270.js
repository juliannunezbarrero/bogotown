export const medidas = { ancho: 10, fondo: 14.1, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xe6e7e6, B2 = 0xd6d8d8, GRIS = 0xa5a49e, TEJA = 0x8c4a40, TEJA2 = 0x74392f;
  const OSC = 0x2f363b, MARCO = 0xc9cbca, REJA = 0xf0f0ee;
  const F = 3.5, R = 4.7; // main facade plane and back of the balcony recess

  // ---------- main volume (follows the rear notch of the lot) ----------
  caja(0, 10, 0, 5.2, R, 12.1, 'liso', B);
  caja(0, 4.2, 0, 5.2, 12.1, 14, 'liso', B);
  caja(6.8, 10, 0, 5.2, 12.1, 14, 'liso', B);

  // front layer, with the balcony carved out of the upper floor
  caja(0, 10, 0, 3.05, F, R, 'liso', B);
  caja(0, 5.7, 3.05, 5.2, F, R, 'liso', B);
  caja(9.3, 10, 3.05, 5.2, F, R, 'liso', B);
  caja(0, 10, 5.2, 6.2, F, R, 'liso', B);
  // weathered parapet and slab line
  caja(0, 10, 6.2, 6.32, F - 0.08, F + 0.25, 'concreto', GRIS);
  caja(0, 10, 5.36, 5.48, F - 0.1, F, 'liso', B2);
  caja(0, 10, 3.0, 3.16, F - 0.12, F, 'liso', B2);

  // ---------- roof falling toward the back ----------
  const yT = z => 6.15 - (z - R) * 0.0968;
  const ym = yT(12.1), yb = yT(14);
  inclinado(0, 10, yT(R), R, ym, 12.1, 'concreto', 0x9b9a94);
  inclinado(0, 4.2, ym, 12.1, yb, 14, 'concreto', 0x9b9a94);
  inclinado(6.8, 10, ym, 12.1, yb, 14, 'concreto', 0x9b9a94);
  for (const x of [0, 10]) {
    cuad([x, 5.2, R], [x, 5.2, 14], [x, yb, 14], [x, yT(R), R], 'liso', B);
  }
  for (const x of [4.2, 6.8]) {
    cuad([x, 5.2, 12.1], [x, 5.2, 14], [x, yb, 14], [x, ym, 12.1], 'liso', B);
  }
  pano('fondo', 4.2, 6.8, 5.2, ym, 12.1, 'liso', B);
  pano('fondo', 0, 4.2, 5.2, yb, 14, 'liso', B);
  pano('fondo', 6.8, 10, 5.2, yb, 14, 'liso', B);
  // stained flashing along the top of the party walls
  for (const s of [[0, 0.16], [9.84, 10]]) {
    cuad([s[0], yT(R) + 0.03, R], [s[1], yT(R) + 0.03, R], [s[1], yb + 0.03, 14], [s[0], yb + 0.03, 14], 'concreto', 0x85847e);
  }

  // water tank and masonry box on the roof
  caja(2.2, 3.5, 5.6, 6.35, 5.6, 6.9, 'concreto', GRIS);
  caja(2.3, 3.4, 6.35, 7.02, 5.7, 6.8, 'liso', 0x25282a);
  caja(2.5, 3.2, 7.02, 7.1, 5.9, 6.6, 'liso', 0x1d2022);
  caja(4.4, 5.3, 5.6, 6.5, 6.0, 7.0, 'concreto', 0x8f8e88);

  // ---------- upper floor, front ----------
  ventana('frente', 0.9, 2.3, 3.7, 5.15, F, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 3.1, 5.1, 3.7, 5.15, F, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
  caja(0.8, 2.4, 3.56, 3.65, F - 0.1, F, 'liso', B2);
  caja(3.0, 5.2, 3.56, 3.65, F - 0.1, F, 'liso', B2);

  // recessed balcony
  ventana('frente', 6.0, 7.0, 3.1, 5.1, R, {vidrio: OSC, marco: MARCO, nx: 1, ny: 2});
  ventana('frente', 7.3, 9.0, 3.7, 5.1, R, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  caja(5.7, 9.3, 3.05, 3.25, F - 0.12, F + 0.1, 'liso', B);
  baranda('frente', 5.7, 9.3, 3.25, F, {alto: 0.85, color: REJA, cada: 0.15});

  // ---------- ground floor behind the porch ----------
  ventana('frente', 0.6, 3.0, 0.8, 2.4, F, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
  caja(3.7, 4.7, 0, 2.2, F - 0.06, F, 'metal', 0x54483f);
  ventana('frente', 5.3, 7.2, 0.8, 2.4, F, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  caja(7.8, 9.5, 0, 2.3, F - 0.06, F, 'metal', 0xc4c6c5);

  // ---------- front porch / shop with corrugated red roof ----------
  const Z0 = 0.42, yF = 2.45, yA = 2.98;
  techo(0, 10, Z0, F, 0.04, 'concreto', 0x9c8a80);
  const n = 40, w = 10 / n;
  for (let i = 0; i < n; i++) {
    inclinado(i * w, (i + 1) * w, yF, 0.32, yA, F, 'metal', i % 2 ? TEJA : TEJA2);
  }
  cuad([0, yF - 0.04, 0.32], [10, yF - 0.04, 0.32], [10, yA - 0.04, F], [0, yA - 0.04, F], 'metal', 0x6b5a54);
  caja(0, 10, yF - 0.17, yF - 0.02, Z0, Z0 + 0.12, 'metal', REJA);

  // low front wall, with gate opening
  caja(0, 6.6, 0, 0.75, Z0, Z0 + 0.14, 'liso', B);
  caja(7.8, 10, 0, 0.75, Z0, Z0 + 0.14, 'liso', B);
  for (const x of [0, 2.2, 4.4, 6.5, 7.8, 9.86]) {
    caja(x, x + 0.14, 0, yF - 0.05, Z0, Z0 + 0.14, 'liso', REJA);
  }
  baranda('frente', 0.1, 6.55, 0.75, Z0 + 0.07, {alto: 1.55, color: REJA, cada: 0.16});
  baranda('frente', 7.9, 9.9, 0.75, Z0 + 0.07, {alto: 1.55, color: REJA, cada: 0.16});
  baranda('frente', 6.62, 7.82, 0.04, Z0 + 0.07, {alto: 2.25, color: REJA, cada: 0.14});

  // purple and yellow shop banners behind the bars
  caja(0.3, 1.1, 0.75, 2.3, Z0 + 0.1, Z0 + 0.14, 'liso', 0x57408a);
  caja(1.2, 2.0, 0.75, 2.3, Z0 + 0.1, Z0 + 0.14, 'liso', 0xd9b53a);
  caja(2.4, 3.1, 0.75, 2.3, Z0 + 0.1, Z0 + 0.14, 'liso', 0x4b3a78);
  pano('frente', 1.35, 1.85, 1.5, 2.0, Z0 + 0.09, 'liso', 0x57408a);
  pano('frente', 0.45, 0.95, 1.6, 2.05, Z0 + 0.09, 'liso', 0xe8e2ee);

  // left side: low wall with bars
  caja(0, 0.14, 0, 0.75, Z0, F, 'liso', B);
  baranda('izq', Z0 + 0.1, F, 0.75, 0.07, {alto: 1.55, color: REJA, cada: 0.16});

  // right side: closed with white panels
  caja(9.88, 10, 0, 2.4, Z0, F, 'liso', B);
  cuad([9.96, 2.4, Z0], [9.96, 2.4, F], [9.96, yA - 0.03, F], [9.96, yF - 0.02, Z0], 'liso', B);
  for (let i = 1; i < 5; i++) {
    const z = Z0 + i * (F - Z0) / 5;
    pano('der', z - 0.02, z + 0.02, 0.05, 2.38, 10, 'liso', 0xaeb1b1);
  }

  // ---------- back facade ----------
  for (const y of [0.95, 3.7]) {
    ventana('fondo', 1.1, 3.1, y, y + 1.3, 14, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 7.6, 9.2, y, y + 1.3, 14, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  }
  caja(5.0, 6.0, 0, 2.15, 12.1, 12.15, 'metal', 0x6a625a);
  ventana('fondo', 4.9, 6.1, 3.8, 4.9, 12.1, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});

  // damp stains at the foot of the blank party walls
  pano('izq', F, 14, 0, 0.35, 0, 'concreto', 0xb9b8b2);
  pano('der', F, 14, 0, 0.35, 10, 'concreto', 0xb9b8b2);
}
