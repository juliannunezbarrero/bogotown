export const medidas = { ancho: 27, fondo: 24, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e8e3, W2 = 0xdcdcd8, B = 0x8f9aac, B2 = 0x808b9d, M = 0x4b2427, M2 = 0x3c1c1f;
  const K = 0x1b1c20, G = 0x77787a, G2 = 0x68696c, V = 0x272c33, BASE = 0x26272a;

  // Shallow gabled cap with thickness, joined to the volume behind it
  function frontis(x0, x1, y0, ye, yp, z0, z1, col) {
    const xm = (x0 + x1) / 2;
    cuad([x0, y0, z0], [xm, y0, z0], [xm, yp, z0], [x0, ye, z0], 'liso', col);
    cuad([xm, y0, z0], [x1, y0, z0], [x1, ye, z0], [xm, yp, z0], 'liso', col);
    cuad([x0, y0, z1], [xm, y0, z1], [xm, yp, z1], [x0, ye, z1], 'liso', col);
    cuad([xm, y0, z1], [x1, y0, z1], [x1, ye, z1], [xm, yp, z1], 'liso', col);
    cuad([x0, ye, z0], [xm, yp, z0], [xm, yp, z1], [x0, ye, z1], 'liso', col);
    cuad([xm, yp, z0], [x1, ye, z0], [x1, ye, z1], [xm, yp, z1], 'liso', col);
    cuad([x0, y0, z0], [x0, y0, z1], [x0, ye, z1], [x0, ye, z0], 'liso', col);
    cuad([x1, y0, z0], [x1, y0, z1], [x1, ye, z1], [x1, ye, z0], 'liso', col);
  }

  // ===== 1. LEFT VOLUME: two storeys, white, maroon entrance =====
  const XR = 13.35;
  caja(0, XR, 0, 6.05, 0.5, 21.8, 'concreto', W);
  techo(0.2, XR - 0.2, 0.5, 21.6, 6.07, 'concreto', 0x8a8a88);
  caja(0, 0.2, 6.05, 6.42, 0.5, 21.8, 'concreto', W);
  caja(XR - 0.2, XR, 6.05, 6.42, 0.5, 21.8, 'concreto', W);
  caja(0.2, XR - 0.2, 6.05, 6.42, 21.6, 21.8, 'concreto', W);
  // front piers
  const piers = [[0, 1.1], [3.8, 6.2], [9.4, 10.1], [12.2, XR]];
  for (const [a, b] of piers) {
    caja(a, b, 0, 6.42, 0, 0.5, 'concreto', W);
    pano('frente', a, b, 0, 0.12, -0.012, 'liso', BASE);
  }
  // recessed window bays
  for (const [a, b] of [[1.1, 3.8], [10.1, 12.2]]) {
    caja(a, b, 5.2, 6.42, 0, 0.5, 'concreto', W);
    pano('frente', a, b, 0, 5.2, 0.485, 'liso', B);
    pano('frente', a, b, 0, 0.12, 0.475, 'liso', BASE);
    ventana('frente', a + 0.03, b - 0.03, 3.6, 5.18, 0.48, {vidrio: V, marco: K, nx: 3, ny: 1});
    ventana('frente', a + 0.03, b - 0.03, 2.1, 2.55, 0.48, {vidrio: V, marco: K, nx: 3, ny: 1});
  }
  // maroon copings
  caja(0, 6.1, 6.42, 6.52, -0.06, 0.55, 'liso', M);
  caja(9.5, 13.4, 6.42, 6.52, -0.06, 0.55, 'liso', M);
  caja(0, 0.25, 6.42, 6.52, 0.55, 21.85, 'liso', M);
  caja(XR - 0.25, 13.4, 6.42, 6.52, 0.55, 21.85, 'liso', M);
  caja(0.25, XR - 0.25, 6.42, 6.52, 21.55, 21.85, 'liso', M);
  // entrance body
  caja(6.2, 9.4, 2.6, 5.15, 0.2, 0.5, 'liso', M);
  caja(6.1, 9.5, 5.15, 6.8, -0.06, 0.95, 'liso', M);
  frontis(6.1, 9.5, 6.8, 6.86, 7.12, -0.06, 0.95, M);
  cuad([6.04, 6.86, -0.1], [7.8, 7.12, -0.1], [7.8, 7.2, -0.1], [6.04, 6.94, -0.1], 'liso', M2);
  cuad([7.8, 7.12, -0.1], [9.56, 6.86, -0.1], [9.56, 6.94, -0.1], [7.8, 7.2, -0.1], 'liso', M2);
  cuad([6.04, 6.94, -0.1], [7.8, 7.2, -0.1], [7.8, 7.2, 1], [6.04, 6.94, 1], 'liso', M2);
  cuad([7.8, 7.2, -0.1], [9.56, 6.94, -0.1], [9.56, 6.94, 1], [7.8, 7.2, 1], 'liso', M2);
  ventana('frente', 6.25, 9.35, 3.65, 5.13, 0.2, {vidrio: V, marco: K, nx: 4, ny: 1});
  // black double door with side leaves
  caja(6.2, 9.4, 0, 2.6, 0.34, 0.5, 'metal', K);
  for (const x of [6.95, 7.8, 8.65]) caja(x - 0.025, x + 0.025, 0.05, 2.55, 0.31, 0.34, 'metal', 0x34363b);
  caja(6.2, 9.4, 2.48, 2.6, 0.3, 0.34, 'metal', 0x303237);
  for (const x of [7.66, 7.92]) caja(x, x + 0.04, 0.6, 1.9, 0.26, 0.34, 'metal', 0xc4c6c8);
  // sign and logo
  aviso('frente', 7.0, 8.75, 6.2, 6.66, -0.08, 'La Biblia', {fondo: M, tinta: 0xf2f0ee});
  aviso('frente', 7.2, 9.05, 5.68, 6.2, -0.08, 'Dice...', {fondo: M, tinta: 0xf2f0ee});
  pano('frente', 6.86, 7.08, 5.72, 6.08, -0.085, 'liso', 0xf2f0ee);
  pano('frente', 6.9, 7.04, 6.12, 6.26, -0.085, 'liso', 0xf2f0ee);
  cuad([6.6, 5.62, -0.085], [7.45, 5.52, -0.085], [7.45, 5.68, -0.085], [6.6, 5.78, -0.085], 'liso', 0xf2f0ee);
  cuad([7.45, 5.52, -0.085], [8.3, 5.62, -0.085], [8.3, 5.78, -0.085], [7.45, 5.68, -0.085], 'liso', 0xf2f0ee);
  pano('frente', 7.3, 7.6, 5.32, 5.54, -0.085, 'liso', 0xf2f0ee);
  // parapet floodlights
  caja(3.9, 4.3, 6.36, 6.46, -0.3, 0, 'metal', 0x3a3b3d);
  caja(12.7, 13.0, 6.52, 6.64, -0.05, 0.2, 'metal', 0x55565a);
  // dark plinth on the side facing the courtyard
  pano('der', 0, 3.4, 0, 0.12, XR + 0.012, 'liso', BASE);

  // rear annex
  caja(3.05, 6.35, 0, 3, 21.8, 23.9, 'concreto', W2);
  techo(3.05, 6.35, 21.8, 23.9, 3.02, 'concreto', 0x8a8a88);
  ventana('fondo', 3.9, 5.5, 1.1, 2.2, 23.9, {vidrio: V, marco: K, nx: 2, ny: 1});

  // ===== 2. MIDDLE VOLUME: set back, blue-grey painted brick =====
  const Z = 3.4;
  caja(XR, 22.4, 0, 4.7, Z, 21.8, 'ladrillo', B);
  pano('frente', XR, 21.1, 0, 0.12, Z - 0.012, 'liso', BASE);
  // eave mouldings
  caja(XR, 22.4, 4.68, 4.82, Z - 0.18, Z + 0.1, 'liso', B);
  caja(XR, 22.4, 4.4, 4.5, Z - 0.07, Z, 'liso', B2);
  // sloped roof and flat rear roof
  cuad([XR, 4.82, Z - 0.18], [22.4, 4.82, Z - 0.18], [22.4, 5.45, 5.4], [XR, 5.45, 5.4], 'concreto', G);
  caja(XR, 22.4, 4.7, 5.45, 5.4, 21.8, 'concreto', G);
  // wide window dormer
  caja(14.35, 17.1, 3.5, 5.3, Z - 0.14, 5.4, 'liso', B);
  frontis(14.25, 17.2, 5.24, 5.34, 5.52, Z - 0.2, 5.4, M);
  ventana('frente', 14.45, 17.0, 3.58, 5.2, Z - 0.14, {vidrio: V, marco: K, nx: 3, ny: 1});
  caja(14.3, 17.15, 3.42, 3.52, Z - 0.2, Z, 'liso', B2);
  ventana('frente', 14.3, 16.8, 2.05, 2.5, Z, {vidrio: V, marco: K, nx: 3, ny: 1});
  // narrow white bay
  caja(18.1, 19.75, 0, 5.3, Z - 0.17, 5.4, 'ladrillo', W);
  frontis(18.0, 19.85, 5.24, 5.34, 5.5, Z - 0.2, 5.4, M);
  ventana('frente', 18.35, 19.5, 3.4, 5.18, Z - 0.17, {vidrio: V, marco: K, nx: 2, ny: 1});
  ventana('frente', 18.35, 19.5, 2.05, 2.5, Z - 0.17, {vidrio: V, marco: K, nx: 1, ny: 1});
  pano('frente', 18.1, 19.75, 0, 0.12, Z - 0.185, 'liso', BASE);
  // pilasters and downpipes
  for (const x of [13.5, 17.4, 17.8, 20.3]) {
    caja(x, x + 0.12, 0, 4.4, Z - 0.1, Z, 'liso', B2);
    caja(x - 0.07, x + 0.19, 4.05, 4.4, Z - 0.16, Z, 'liso', B);
  }
  // utility box
  caja(17.0, 17.3, 1.35, 1.95, Z - 0.1, Z, 'metal', 0x9aa3b0);
  // black door
  caja(21.1, 22.4, 0, 2.45, Z - 0.05, Z, 'metal', K);
  caja(21.73, 21.77, 0.05, 2.4, Z - 0.08, Z - 0.05, 'metal', 0x34363b);
  caja(21.1, 21.17, 0, 2.5, Z - 0.09, Z, 'metal', 0x303237);
  // roof louvre
  caja(21.0, 22.3, 5.45, 5.95, 6.2, 7.6, 'metal', G2);
  for (let i = 0; i < 4; i++) pano('frente', 21.1, 22.2, 5.52 + i * 0.1, 5.57 + i * 0.1, 6.185, 'metal', 0x2e2f32);

  // ===== 3. RIGHT VOLUME: white with mansard roof =====
  const F = 0.6, X0 = 22.45, X1 = 26.95, ZB = 8;
  caja(X0, X1, 0, 4.15, F, ZB, 'ladrillo', W);
  caja(22.4, X1, 0, 4.7, ZB, 21.8, 'concreto', W2);
  techo(22.4, X1, ZB, 21.8, 4.72, 'concreto', 0x858584);
  // cornice
  caja(22.4, 27, 4.0, 4.2, F - 0.18, ZB, 'liso', W);
  caja(22.42, 26.98, 3.72, 3.8, F - 0.08, ZB, 'liso', W2);
  // mansard
  const tx0 = 23.25, tx1 = 26.15, tz0 = 1.5, yT = 5.5;
  cuad([22.4, 4.2, F - 0.15], [27, 4.2, F - 0.15], [tx1, yT, tz0], [tx0, yT, tz0], 'concreto', G);
  cuad([22.4, 4.2, F - 0.15], [22.4, 4.2, ZB], [tx0, yT, ZB], [tx0, yT, tz0], 'concreto', G);
  cuad([27, 4.2, F - 0.15], [27, 4.2, ZB], [tx1, yT, ZB], [tx1, yT, tz0], 'concreto', G2);
  cuad([22.4, 4.15, ZB], [27, 4.15, ZB], [tx1, yT, ZB], [tx0, yT, ZB], 'concreto', G2);
  techo(tx0, tx1, tz0, ZB, yT, 'concreto', G);
  // central projecting bay
  caja(23.3, 26.1, 0, 5.25, F - 0.16, 2, 'ladrillo', W);
  frontis(23.2, 26.2, 5.2, 5.38, 5.58, F - 0.24, 2, M);
  ventana('frente', 23.5, 25.9, 3.6, 5.15, F - 0.16, {vidrio: 0x6d6a5a, marco: K, nx: 3, ny: 1});
  // diamond security grille
  const zg = F - 0.23, t = 0.022;
  rejilla(23.57, 25.83, 3.67, 5.08, 9, 5, (a0, a1, y0, y1) => {
    cuad([a0, y0, zg], [a0 + t, y0, zg], [a1, y1, zg], [a1 - t, y1, zg], 'metal', 0x2c2c2a);
    cuad([a1 - t, y0, zg], [a1, y0, zg], [a0 + t, y1, zg], [a0, y1, zg], 'metal', 0x2c2c2a);
  });
  ventana('frente', 23.45, 26.0, 2.08, 2.55, F - 0.16, {vidrio: V, marco: K, nx: 3, ny: 1});
  pano('frente', 25.4, 25.7, 2.2, 2.42, F - 0.24, 'liso', 0xe6e6d8);
  caja(24.55, 24.9, 5.36, 5.5, F - 0.36, F - 0.2, 'metal', 0x77756e);
  pano('frente', 23.3, 26.1, 0, 0.12, F - 0.175, 'liso', BASE);
  pano('frente', X0, 23.3, 0, 0.12, F - 0.012, 'liso', BASE);
  pano('frente', 26.1, X1, 0, 0.12, F - 0.012, 'liso', BASE);
  // downpipes, brackets and corner blocks
  for (const x of [22.85, 26.45]) {
    caja(x, x + 0.13, 0.12, 4.0, F - 0.1, F, 'liso', W2);
    caja(x - 0.08, x + 0.21, 3.35, 3.72, F - 0.16, F, 'liso', W);
  }
  for (let i = 0; i < 5; i++) {
    const y = 0.2 + i * 0.68;
    caja(22.4, 22.66, y, y + 0.4, F - 0.07, F + 0.3, 'liso', W);
    caja(26.76, 27, y, y + 0.4, F - 0.07, F + 0.3, 'liso', W);
  }
  pano('izq', F, Z, 0, 0.12, X0 - 0.012, 'liso', BASE);

  // black water tank
  const cx = 24.5, cz = 4.6, n = 14;
  caja(cx - 0.32, cx + 0.32, 5.45, 7.0, cz - 0.32, cz + 0.32, 'liso', K);
  for (let i = 0; i < n; i++) {
    const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
    const p = (r, y, q) => [cx + r * Math.cos(q), y, cz + r * Math.sin(q)];
    cuad(p(0.5, 5.5, a), p(0.5, 5.5, b), p(0.58, 6.9, b), p(0.58, 6.9, a), 'liso', 0x1d1e21);
    cuad(p(0.64, 6.88, a), p(0.64, 6.88, b), p(0.64, 7.05, b), p(0.64, 7.05, a), 'liso', 0x2a2b2f);
    cuad(p(0.64, 7.05, a), p(0.64, 7.05, b), p(0.1, 7.2, b), p(0.1, 7.2, a), 'liso', 0x232428);
  }
  // service rail beside the tank
  baranda('frente', 23.3, 23.95, 5.5, 4.2, {alto: 0.7, color: 0x8b8d90, cada: 0.6});

  // ===== 4. REAR FACADE (inferred) =====
  for (const a of [0.7, 7.4, 10.4]) {
    ventana('fondo', a, a + 1.9, 3.7, 5.0, 21.8, {vidrio: V, marco: K, nx: 2, ny: 1});
    ventana('fondo', a, a + 1.9, 1.1, 2.3, 21.8, {vidrio: V, marco: K, nx: 2, ny: 1});
  }
  for (const a of [14.5, 18.0, 23.6]) {
    ventana('fondo', a, a + 2, 1.2, 2.5, 21.8, {vidrio: V, marco: K, nx: 2, ny: 1});
  }
  caja(21.0, 21.95, 0, 2.2, 21.8, 21.86, 'metal', K);
}
