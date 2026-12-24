export const medidas = { ancho: 9.4, fondo: 6.3, alto: 8.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.08, X1 = 9.05, Z0 = 0, Z1 = 6.2, H = 7.8;
  const GRIS = 0x99968b, MORTERO = 0x858279, CEMENTO = 0xa5a196;
  const LAD = 0x80594a, LADOSC = 0x6b3a36, CREMA = 0xb9ab8e;
  const OLIVA = 0x5e5238, TEJA = 0xa2533f, VID = 0x9aa5a6;

  // Main volume: three storeys of exposed concrete block
  caja(X0, X1, 0, H, Z0, Z1, 'concreto', GRIS);

  // ---------- FRONT: block wall with a single upper window ----------
  const wx0 = 2.15, wx1 = 4.75, wy0 = 5.6, wy1 = 6.85;
  const libre = (a0, a1, y0, y1) =>
    a1 < wx0 - 0.15 || a0 > wx1 + 0.15 || y1 < wy0 - 0.2 || y0 > wy1 + 0.2;

  // Individual blocks in varied tones, staggered courses
  const tonos = [0x8b887e, 0xa8a497, 0x918d81, 0xaea99b, 0x858378];
  for (let j = 0; j < 38; j++) {
    const y0 = 0.1 + j * 0.2;
    if (y0 > 4.85 && y0 < 5.2) continue;
    if (y0 + 0.2 > H - 0.05) continue;
    for (let i = 0; i < 22; i++) {
      const k = (i * 7 + j * 11 + ((i * j) % 5) * 3) % 13;
      if (k > 4) continue;
      const a0 = X0 + 0.1 + i * 0.4 + (j % 2) * 0.2;
      const a1 = Math.min(a0 + 0.38, X1 - 0.03);
      if (a1 - a0 < 0.1 || !libre(a0, a1, y0, y0 + 0.2)) continue;
      pano('frente', a0, a1, y0 + 0.01, y0 + 0.19, Z0 - 0.008, 'concreto', tonos[k]);
    }
  }
  // Mortar joints
  for (let j = 1; j < 39; j++) {
    const y = 0.1 + j * 0.2;
    if (y > H - 0.05) continue;
    if (y > wy0 - 0.2 && y < wy1 + 0.2) {
      pano('frente', X0, wx0 - 0.1, y - 0.009, y + 0.009, Z0 - 0.013, 'concreto', MORTERO);
      pano('frente', wx1 + 0.1, X1, y - 0.009, y + 0.009, Z0 - 0.013, 'concreto', MORTERO);
    } else {
      pano('frente', X0, X1, y - 0.009, y + 0.009, Z0 - 0.013, 'concreto', MORTERO);
    }
  }
  // Floor beams and rough cement columns
  caja(X0, X1, 4.9, 5.13, Z0 - 0.025, Z0 + 0.05, 'concreto', CEMENTO);
  caja(X0, X1, 2.42, 2.64, Z0 - 0.025, Z0 + 0.05, 'concreto', CEMENTO);
  caja(6.7, 6.95, 2.64, 4.9, Z0 - 0.022, Z0 + 0.05, 'concreto', 0xa39b85);
  caja(X1 - 0.24, X1, 0, H, Z0 - 0.022, Z0 + 0.05, 'concreto', 0x9c988c);

  // Upper window, lintel and sill
  ventana('frente', wx0, wx1, wy0, wy1, Z0 - 0.015, {vidrio: 0xaab0ae, marco: 0x77786f, grosor: 0.06, nx: 4, ny: 1});
  caja(wx0 - 0.1, wx1 + 0.1, wy1, wy1 + 0.16, Z0 - 0.04, Z0 + 0.05, 'concreto', CEMENTO);
  caja(wx0 - 0.1, wx1 + 0.1, wy0 - 0.1, wy0, Z0 - 0.09, Z0 + 0.05, 'concreto', CEMENTO);

  // Conduit on the left, white downpipe near the right corner
  caja(1.88, 1.93, 5.13, H, Z0 - 0.06, Z0 + 0.02, 'metal', 0x8d8d88);
  caja(X1 - 0.36, X1 - 0.27, 0, 5.05, Z0 - 0.11, Z0 + 0.02, 'liso', 0xd4d2c9);
  caja(X1 - 0.36, X1 - 0.02, 4.98, 5.07, Z0 - 0.11, Z0 + 0.02, 'liso', 0xd4d2c9);
  caja(X1 - 0.68, X1 - 0.4, 2.7, 3.12, Z0 - 0.12, Z0 + 0.02, 'liso', 0xc6c5bd);

  // Terracotta tile eave above the ground floor
  inclinado(X0 + 0.3, X1 - 0.75, 2.3, -0.55, 2.62, 0, 'liso', TEJA);
  caja(X0 + 0.3, X1 - 0.75, 2.2, 2.3, -0.55, 0.02, 'liso', 0x6e4b3b);
  for (let i = 0; i < 32; i++) {
    const a = X0 + 0.34 + i * 0.253;
    const col = i % 3 === 0 ? 0x8f4534 : (i % 3 === 1 ? 0xb1614b : 0xa2533f);
    inclinado(a, a + 0.14, 2.36, -0.57, 2.68, 0, 'liso', col);
    pano('frente', a, a + 0.14, 2.24, 2.36, -0.57, 'liso', col);
  }

  // Ground floor, mostly hidden by the garden
  caja(1.3, 2.25, 0, 2.08, Z0 - 0.05, Z0 + 0.05, 'metal', 0x5b4a40);
  ventana('frente', 3.4, 5.2, 0.95, 2.05, Z0 - 0.015, {vidrio: VID, marco: OLIVA, nx: 3, ny: 1});

  // ---------- RIGHT SIDE: finished brick facade ----------
  caja(X1 - 0.02, X1 + 0.06, 0, 4.9, Z0, Z1, 'ladrillo', LAD);
  caja(X1 - 0.02, X1 + 0.06, 5.12, H, Z0, Z1, 'ladrillo', LADOSC);
  const P = X1 + 0.06;
  // Projecting cream slab edge between second and third storeys
  caja(X1 - 0.02, 9.36, 4.95, 5.14, Z0, Z1, 'concreto', CREMA);
  caja(X1 - 0.02, 9.24, 4.76, 4.95, Z0, Z1, 'concreto', 0x746653);
  caja(X1 - 0.02, 9.2, 2.42, 2.6, Z0, Z1, 'concreto', 0x9b8d76);
  // Top beam
  caja(X1 - 0.02, 9.16, 7.5, H, Z0, Z1, 'concreto', 0x8a7a68);

  // Third storey windows
  ventana('der', 0.85, 2.75, 5.95, 7.35, P, {vidrio: 0x93a3a6, marco: 0x6f7674, nx: 3, ny: 1});
  ventana('der', 3.55, 5.45, 5.95, 7.35, P, {vidrio: 0x93a3a6, marco: 0x6f7674, nx: 3, ny: 1});
  caja(P - 0.02, P + 0.05, 5.14, 7.5, 3.02, 3.26, 'concreto', 0x9a8c78);
  // Second storey windows
  ventana('der', 0.75, 2.6, 3.3, 4.65, P, {vidrio: 0xb4b7b0, marco: OLIVA, grosor: 0.1, nx: 3, ny: 1});
  ventana('der', 3.75, 5.4, 3.3, 4.65, P, {vidrio: 0xb4b7b0, marco: OLIVA, grosor: 0.1, nx: 3, ny: 1});
  // Sills
  for (const [a, b, y] of [[0.75, 2.75, 5.95], [3.45, 5.55, 5.95], [0.65, 2.7, 3.3], [3.65, 5.5, 3.3]]) {
    caja(P - 0.02, P + 0.11, y - 0.09, y, a, b, 'ladrillo', 0x92634f);
  }
  // Ground floor: window, green barred entrance and small canopy
  ventana('der', 0.75, 2.6, 0.95, 2.15, P, {vidrio: VID, marco: OLIVA, grosor: 0.1, nx: 3, ny: 1});
  caja(P - 0.02, P + 0.04, 0, 2.2, 3.9, 5.2, 'metal', 0x24382c);
  for (let i = 0; i <= 8; i++) {
    const z = 3.9 + i * 0.1575;
    caja(P + 0.02, P + 0.08, 0, 2.2, z, z + 0.04, 'metal', 0x3f7a55);
  }
  for (const y of [0.05, 0.75, 1.45, 2.14]) {
    caja(P + 0.02, P + 0.085, y, y + 0.05, 3.9, 5.2, 'metal', 0x3f7a55);
  }
  caja(P - 0.02, 9.4, 2.28, 2.36, 3.6, 5.5, 'metal', 0x59483e);

  // ---------- BACK: plain block wall with modest windows ----------
  caja(X0, X1, 4.9, 5.13, Z1 - 0.05, Z1 + 0.025, 'concreto', CEMENTO);
  caja(X0, X1, 2.42, 2.64, Z1 - 0.05, Z1 + 0.025, 'concreto', CEMENTO);
  for (const y of [3.4, 5.9]) {
    ventana('fondo', 1.6, 3.2, y, y + 1.15, Z1, {vidrio: VID, marco: 0x77786f, nx: 2, ny: 1});
    ventana('fondo', 5.7, 7.3, y, y + 1.15, Z1, {vidrio: VID, marco: 0x77786f, nx: 2, ny: 1});
  }
  caja(4.1, 5.0, 0, 2.1, Z1 - 0.05, Z1 + 0.05, 'metal', 0x5b4a40);

  // ---------- LEFT: blank party wall with exposed beams ----------
  for (const y of [2.42, 4.9]) {
    caja(X0 - 0.025, X0 + 0.05, y, y + 0.22, Z0, Z1, 'concreto', CEMENTO);
  }
  for (const z of [0, 3.0, 5.96]) {
    caja(X0 - 0.02, X0 + 0.05, 0, H, z, z + 0.24, 'concreto', 0x9c988c);
  }

  // ---------- ROOF: thin sheet with a dark edge, and water tank ----------
  caja(0, 9.3, H, H + 0.09, -0.14, 6.3, 'metal', 0x5d5850);
  techo(0.05, 9.25, -0.09, 6.25, H + 0.1, 'metal', 0x85827a);
  for (let i = 0; i < 22; i++) {
    const x = 0.25 + i * 0.41;
    caja(x, x + 0.06, H + 0.08, H + 0.13, -0.12, 6.28, 'metal', 0x77736b);
  }
  // Round tank, built as a 12-sided prism
  const cx = 6.1, cz = 1.5, r = 0.66, yb = H + 0.08, yt = 8.52;
  const N = 12;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const ax = Math.cos(a), az = Math.sin(a), bx = Math.cos(b), bz = Math.sin(b);
    const col = i % 2 ? 0xb9b5a4 : 0xc1bdac;
    cuad([cx + r * ax, yb, cz + r * az], [cx + r * bx, yb, cz + r * bz],
         [cx + r * bx, yt, cz + r * bz], [cx + r * ax, yt, cz + r * az], 'concreto', col);
    const R = r + 0.05;
    cuad([cx + R * ax, yt - 0.08, cz + R * az], [cx + R * bx, yt - 0.08, cz + R * bz],
         [cx + R * bx, yt, cz + R * bz], [cx + R * ax, yt, cz + R * az], 'concreto', 0xcac6b6);
    cuad([cx + R * ax, yt, cz + R * az], [cx + R * bx, yt, cz + R * bz],
         [cx + 0.15 * bx, 8.65, cz + 0.15 * bz], [cx + 0.15 * ax, 8.65, cz + 0.15 * az], 'concreto', 0xaca898);
  }
  techo(cx - 0.13, cx + 0.13, cz - 0.13, cz + 0.13, 8.645, 'concreto', 0xaca898);
}
