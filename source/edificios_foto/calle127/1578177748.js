export const medidas = { ancho: 6.6, fondo: 18.1, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262a, NEGRO2 = 0x17181b, LONA = 0xd3d4d8, LONA2 = 0xb9bbc1;
  const TEAL = 0x2f94a0, BLANCO = 0xe4e4e0, MURO = 0xbdbab2, TEJA = 0x95644c, TEJA2 = 0x6f4836;
  const W = 6.5, XM = 5.1;

  // ---------- Main volumes ----------
  caja(0, XM, 0, 7.1, 4.5, 14.3, 'concreto', MURO);
  caja(0, 2.5, 0, 4.2, 14.3, 17.95, 'concreto', 0xaaa69d);
  caja(XM, W, 0, 5.6, 5.2, 14.3, 'liso', TEAL);
  // forecourt slab and side walls
  caja(0, W, 0, 0.05, 0, 5.2, 'concreto', 0x8f8c86);
  caja(0, 0.15, 0, 2.6, 0.12, 4.5, 'concreto', MURO);
  caja(W - 0.15, W, 0, 2.6, 0.12, 5.2, 'concreto', BLANCO);

  // ---------- Street gate ----------
  caja(0, W, 0.12, 2.2, 0.07, 0.11, 'liso', NEGRO2);
  caja(0, W, 2.46, 2.56, 0.05, 0.13, 'metal', NEGRO);
  caja(0, W, 2.58, 2.74, 0, 0.2, 'metal', NEGRO);
  caja(0, W, 2.54, 2.6, 0.04, 0.16, 'metal', NEGRO2);
  caja(0, W, 0.05, 0.17, 0.01, 0.13, 'metal', NEGRO);
  caja(0, W, 2.14, 2.21, 0.01, 0.12, 'metal', NEGRO);
  pano('frente', 0.05, W - 0.05, 2.2, 2.48, 0.09, 'vidrio', 0x59626a);
  for (const x of [0, 3.55, W - 0.14]) caja(x, x + 0.14, 0, 2.7, 0, 0.16, 'metal', NEGRO);
  const n = 46;
  for (let i = 1; i < n; i++) {
    const x = 0.07 + (W - 0.14) * i / n;
    caja(x - 0.034, x + 0.034, 0.1, 2.52, 0.02, 0.08, 'metal', NEGRO);
  }
  // lock box
  caja(3.36, 3.53, 1.0, 1.25, 0, 0.09, 'metal', 0x34363a);

  // electric fence post on the gate
  caja(4.35, 4.41, 2.7, 3.85, 0.07, 0.13, 'metal', NEGRO2);
  for (let i = 0; i < 5; i++) {
    const y = 2.95 + i * 0.2;
    caja(4.31, 4.45, y, y + 0.035, 0.05, 0.15, 'liso', 0x3a3a3a);
  }

  // ---------- Ground floor behind the gate ----------
  ventana('frente', 0.5, 2.1, 0.9, 2.3, 4.5, {vidrio: 0x46545c, marco: 0xd8d8d4, nx: 3, ny: 1});
  ventana('frente', 3.4, 4.7, 0.9, 2.3, 4.5, {vidrio: 0x46545c, marco: 0xd8d8d4, nx: 2, ny: 1});
  caja(2.35, 3.2, 0.05, 2.2, 4.44, 4.5, 'metal', 0x3b3d40);
  // edge of the floor slab, seen just below the tarpaulin
  caja(0, XM, 2.75, 3.02, 3.6, 4.5, 'concreto', 0x9c978d);
  for (const x of [0.15, 2.5, 4.9]) caja(x, x + 0.14, 0, 2.8, 3.64, 3.78, 'metal', 0x77797c);

  // ---------- White tarpaulin, leaning out at the bottom ----------
  const yb = 2.95, yt = 7.42, zb = 3.5, zt = 4.3;
  const zl = y => zb + (zt - zb) * (y - yb) / (yt - yb);
  const filas = 6;
  for (let j = 0; j < filas; j++) {
    const y0 = yb + (yt - yb) * j / filas, y1 = yb + (yt - yb) * (j + 1) / filas;
    cuad([0, y0, zl(y0)], [XM, y0, zl(y0)], [XM, y1, zl(y1)], [0, y1, zl(y1)],
      'liso', j % 2 ? LONA : 0xcdced3);
  }
  // returns closing both ends
  for (const x of [0, XM])
    cuad([x, yb, zb], [x, yb, 4.5], [x, yt, 4.5], [x, yt, zt], 'liso', LONA2);
  cuad([0, yb, zb], [XM, yb, zb], [XM, yb, 4.5], [0, yb, 4.5], 'liso', LONA2);
  // vertical seams
  for (const x of [0.03, 1.95, 3.9, XM - 0.08])
    cuad([x, yb, zb - 0.015], [x + 0.05, yb, zb - 0.015], [x + 0.05, yt, zt - 0.015], [x, yt, zt - 0.015], 'liso', 0xa3a6ac);
  // horizontal folds and ropes
  for (const y of [3.05, 4.62, 4.8, 6.35])
    cuad([0, y, zl(y) - 0.012], [XM, y + 0.04, zl(y) - 0.012], [XM, y + 0.065, zl(y) - 0.008], [0, y + 0.025, zl(y) - 0.008], 'liso', 0xaeb0b6);

  // ---------- Corrugated metal roof ----------
  const rz0 = 4.12, rz1 = 14.3, ry0 = 7.5, ry1 = 7.15;
  cuad([0, ry0, rz0], [XM + 0.12, ry0, rz0], [XM + 0.12, ry1, rz1], [0, ry1, rz1], 'metal', 0xa9adac);
  caja(0, XM + 0.12, 7.4, 7.5, rz0, rz0 + 0.2, 'metal', 0x8d9290);
  for (let i = 0; i < 26; i++) {
    const x = 0.03 + i * 0.198;
    cuad([x, ry0 + 0.035, rz0], [x + 0.09, ry0 + 0.035, rz0], [x + 0.09, ry1 + 0.035, rz1], [x, ry1 + 0.035, rz1], 'metal', 0xc0c4c2);
    caja(x, x + 0.09, 7.46, 7.535, rz0 - 0.01, rz0 + 0.03, 'metal', 0xb4b8b6);
  }
  for (const x of [0, XM])
    cuad([x, 7.05, 4.3], [x, 7.05, rz1], [x, ry1, rz1], [x, ry0, 4.3], 'metal', 0x9a9e9d);
  cuad([0, 7.05, rz1], [XM, 7.05, rz1], [XM, ry1, rz1], [0, ry1, rz1], 'metal', 0x9a9e9d);

  // ---------- Teal set-back bay ----------
  // exposed, worn masonry edge next to the tarpaulin
  caja(XM, XM + 0.2, 0, 5.55, 4.95, 5.2, 'ladrillo', 0x9a7460);
  caja(XM, XM + 0.12, 3.0, 5.0, 4.9, 4.95, 'concreto', 0xc9c3b8);
  caja(XM + 0.2, W, 2.6, 2.85, 5.08, 5.2, 'liso', BLANCO);
  // upper window with white diamond grille
  const a0 = 5.42, a1 = 6.4, b0 = 3.5, b1 = 4.85;
  ventana('frente', a0, a1, b0, b1, 5.2, {vidrio: 0x4f5e68, marco: BLANCO, nx: 2, ny: 1});
  const g = 5.12, s = 0.196, h = 0.27, t = 0.018;
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    const x0 = a0 + i * s, x1 = x0 + s, y0 = b0 + j * h, y1 = y0 + h;
    if ((i + j) % 2) cuad([x0, y0, g], [x0, y0 + t, g], [x1, y1, g], [x1, y1 - t, g], 'liso', BLANCO);
    else cuad([x0, y1, g], [x0, y1 - t, g], [x1, y0, g], [x1, y0 + t, g], 'liso', BLANCO);
  }
  caja(a0 - 0.05, a1 + 0.05, b0 - 0.08, b0, 5.08, 5.2, 'liso', BLANCO);
  // ground floor opening of the bay
  ventana('frente', 5.45, 6.25, 0.9, 2.2, 5.2, {vidrio: 0x46545c, marco: BLANCO, nx: 2, ny: 1});

  // tiled gable roof
  const ez = 4.75, ey = 5.55, cz = 8.8, cy = 6.85, fz = 14.3;
  cuad([XM, ey, ez], [W, ey, ez], [W, cy, cz], [XM, cy, cz], 'ladrillo', TEJA);
  cuad([XM, cy, cz], [W, cy, cz], [W, ey, fz], [XM, ey, fz], 'ladrillo', TEJA);
  caja(XM, W, 5.43, 5.55, ez, 5.2, 'liso', BLANCO);
  cuad([W, ey, ez], [W, ey, cz], [W, ey, fz], [W, cy, cz], 'liso', TEAL);
  for (let i = 0; i < 7; i++) {
    const x = XM + 0.03 + i * 0.2, c = i % 2 ? 0xa8745a : 0x8a5a45;
    cuad([x, ey + 0.05, ez], [x + 0.11, ey + 0.05, ez], [x + 0.11, cy + 0.05, cz], [x, cy + 0.05, cz], 'liso', c);
    cuad([x, cy + 0.05, cz], [x + 0.11, cy + 0.05, cz], [x + 0.11, ey + 0.05, fz], [x, ey + 0.05, fz], 'liso', c);
    caja(x, x + 0.11, 5.52, 5.62, ez - 0.05, ez + 0.08, 'liso', TEJA2);
  }
  caja(XM, W, cy - 0.05, cy + 0.09, cz - 0.1, cz + 0.1, 'liso', TEJA2);

  // TV aerial on the ridge
  caja(5.7, 5.73, cy, 7.5, cz - 0.015, cz + 0.015, 'metal', 0x6b6d70);
  caja(5.35, 6.1, 7.42, 7.445, cz - 0.012, cz + 0.012, 'metal', 0x6b6d70);
  for (let i = 0; i < 5; i++) {
    const x = 5.38 + i * 0.17;
    caja(x, x + 0.015, 7.425, 7.44, cz - 0.2, cz + 0.2, 'metal', 0x6b6d70);
  }

  // ---------- Back ----------
  ventana('fondo', 3.0, 4.5, 4.4, 5.6, 14.3, {vidrio: 0x4f5e68, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 3.0, 4.5, 1.0, 2.2, 14.3, {vidrio: 0x4f5e68, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 5.4, 6.2, 3.5, 4.7, 14.3, {vidrio: 0x4f5e68, marco: BLANCO});
  ventana('fondo', 0.6, 1.9, 1.0, 2.2, 17.95, {vidrio: 0x4f5e68, marco: BLANCO, nx: 2, ny: 1});
  caja(0, 2.5, 4.2, 4.32, 14.3, 17.95, 'metal', 0x9a9e9d);
}
