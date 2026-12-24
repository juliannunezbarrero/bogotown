export const medidas = { ancho: 27.6, fondo: 9.2, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e8, W2 = 0xf1f1f0, G = 0x4b4c54, K = 0x1f1d1e, K2 = 0x2d2928, V = 0x6d7d86;
  const XR = 24.2;   // side-street wall; the fenced carport lies to its right

  // ---------- TALL LEFT BLOCK (garage) ----------
  caja(0.1, 5, 0, 2.5, 0.4, 5.55, 'concreto', W);
  caja(0.1, 0.45, 0, 2.5, 0, 0.4, 'liso', W2);
  caja(0.1, 5, 2.5, 8.5, 0, 5.55, 'concreto', W);
  caja(0.1, 3.95, 0, 8.5, 5.55, 8.95, 'concreto', W);
  caja(0.1, 5, 2.5, 3.05, -0.03, 0, 'liso', W2);
  caja(0.1, 5, 5.36, 5.85, -0.07, 0, 'liso', W2);
  techo(0.15, 4.95, 0.05, 5.5, 8.52, 'concreto', 0x9a9894);
  techo(0.15, 3.9, 5.5, 8.9, 8.52, 'concreto', 0x9a9894);
  pano('frente', 1.6, 2.05, 3.75, 4.02, -0.015, 'liso', 0xf7f7f5);

  // Garage door with pyramid-shaped panels
  caja(0.45, 5, 0, 2.5, 0.3, 0.4, 'metal', K);
  caja(0.45, 5, 2.27, 2.5, 0.2, 0.3, 'metal', K2);
  caja(0.45, 0.58, 0, 2.27, 0.2, 0.3, 'metal', K);
  caja(4.88, 5, 0, 2.27, 0.2, 0.3, 'metal', K);
  rejilla(0.6, 4.86, 0.08, 2.25, 5, 4, (a0, a1, y0, y1) => {
    const a = a0 + 0.05, b = a1 - 0.05, c = y0 + 0.05, d = y1 - 0.05, z = 0.29;
    const m = [(a + b) / 2, (c + d) / 2, 0.2];
    cuad([a, c, z], [b, c, z], m, m, 'metal', 0x39302e);
    cuad([b, c, z], [b, d, z], m, m, 'metal', 0x2a2423);
    cuad([b, d, z], [a, d, z], m, m, 'metal', 0x211c1c);
    cuad([a, d, z], [a, c, z], m, m, 'metal', 0x302827);
  }, {margenX: 0, margenY: 0});

  // ---------- MAIN TWO-STOREY VOLUME ----------
  caja(5, 15.5, 0, 2.85, 0, 5.55, 'concreto', W);
  caja(15.5, 19.4, 0, 2.85, 0.6, 5.55, 'concreto', W);
  caja(19.4, XR, 0, 2.85, 0, 5.55, 'concreto', W);
  caja(7.05, XR, 0, 2.85, 5.55, 9.05, 'concreto', W);
  caja(5, XR + 0.1, 2.85, 5.9, -0.1, 5.55, 'concreto', W);
  caja(7.05, XR + 0.1, 2.85, 5.9, 5.55, 9.05, 'concreto', W);

  // Dark projecting fascia / parapet
  caja(5, 24.7, 5.4, 6.6, -0.5, -0.1, 'liso', G);
  caja(5, 24.3, 5.9, 6.6, -0.1, 0.05, 'liso', G);
  caja(24.3, 24.7, 5.4, 6.6, -0.1, 9.05, 'liso', G);
  caja(7.05, 24.3, 5.9, 6.6, 8.9, 9.05, 'liso', G);
  caja(7.05, 7.2, 5.9, 6.6, 5.55, 8.9, 'liso', G);
  caja(5, 7.2, 5.9, 6.6, 5.4, 5.55, 'liso', G);
  for (let x = 7.4; x < 24.5; x += 2.45) pano('frente', x, x + 0.02, 5.42, 6.58, -0.508, 'liso', 0x35363d);
  for (let z = 1.9; z < 9; z += 2.4) pano('der', z, z + 0.02, 5.42, 6.58, 24.708, 'liso', 0x35363d);
  techo(5, 24.3, 0.05, 5.4, 5.93, 'concreto', 0x8f7a70);
  techo(7.2, 24.3, 5.4, 8.9, 5.93, 'concreto', 0x8f7a70);

  // Terrace railing: posts and three horizontal rails
  const R = 0x2f3136;
  for (const y of [6.82, 7.08, 7.36]) {
    const t = y > 7.3 ? 0.07 : 0.04;
    caja(5, 24.62, y, y + t, -0.44, -0.38, 'metal', R);
    caja(24.56, 24.62, y, y + t, -0.38, 9, 'metal', R);
    caja(7.1, 24.56, y, y + t, 8.94, 9, 'metal', R);
    caja(7.1, 7.16, y, y + t, 5.5, 8.94, 'metal', R);
    caja(5, 7.1, y, y + t, 5.45, 5.51, 'metal', R);
  }
  for (let i = 0; i <= 12; i++) {
    const x = 5.05 + i * 1.622;
    caja(x, x + 0.06, 6.6, 7.38, -0.47, -0.35, 'metal', R);
  }
  for (let i = 1; i <= 6; i++) {
    const z = -0.42 + i * 1.55;
    caja(24.53, 24.65, 6.6, 7.38, z, z + 0.06, 'metal', R);
  }
  for (let i = 0; i <= 10; i++) {
    const x = 7.1 + i * 1.7;
    caja(x, x + 0.06, 6.6, 7.38, 8.92, 9.02, 'metal', R);
  }
  // Mast at the corner
  caja(24.42, 24.48, 6.6, 9.9, -0.35, -0.29, 'metal', 0x3b3b3e);
  caja(24.37, 24.53, 9.35, 9.55, -0.4, -0.24, 'metal', 0x3b3b3e);

  // ---------- MAIN FACADE DETAILS ----------
  // Planter box with dark cladding
  function jardineraFrente(a0, a1, y0, y1, z) {
    caja(a0, a1, y0, y1, z, -0.1, 'liso', K);
    caja(a0 - 0.04, a1 + 0.04, y1, y1 + 0.06, z - 0.04, -0.1, 'liso', W2);
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.06, y0, z - 0.04, -0.1, 'liso', W2);
    for (let y = y0 + 0.13; y < y1 - 0.04; y += 0.13)
      pano('frente', a0 + 0.03, a1 - 0.03, y, y + 0.02, z - 0.008, 'liso', 0x45413f);
  }
  // Large window above the entrance
  ventana('frente', 15.4, 19.5, 3.62, 5.38, -0.1, {vidrio: 0x55636b, marco: K, grosor: 0.09, saliente: 0.1, nx: 5, ny: 1});
  jardineraFrente(15.1, 19.7, 2.95, 3.5, -0.55);
  // Narrow window
  ventana('frente', 20.4, 21.2, 3.95, 5.1, -0.1, {vidrio: V, marco: W2, grosor: 0.09, saliente: 0.08, nx: 1, ny: 1});
  caja(20.3, 21.3, 3.85, 3.95, -0.22, -0.1, 'liso', W2);
  // Window behind the tree
  ventana('frente', 11.7, 13.5, 3.6, 5.05, -0.1, {vidrio: V, marco: K, saliente: 0.08, nx: 2, ny: 1});
  caja(11.55, 11.7, 3.45, 5.2, -0.2, -0.1, 'liso', W2);
  caja(13.5, 13.65, 3.45, 5.2, -0.2, -0.1, 'liso', W2);
  caja(11.7, 13.5, 5.05, 5.2, -0.2, -0.1, 'liso', W2);
  caja(11.7, 13.5, 3.45, 3.6, -0.2, -0.1, 'liso', W2);

  // Recessed entrance
  caja(15.5, 19.4, 0, 0.15, 0.05, 0.6, 'concreto', 0xb9b5ae);
  ventana('frente', 15.6, 19.3, 2.35, 2.82, 0.6, {vidrio: 0x4b565c, marco: K, nx: 4, ny: 1});
  caja(17.1, 19.35, 0.15, 2.32, 0.5, 0.6, 'metal', K);
  for (let y = 0.28; y < 2.25; y += 0.14) caja(17.16, 19.29, y, y + 0.06, 0.46, 0.5, 'metal', 0x37322f);
  caja(15.95, 16.95, 0.15, 2.32, 0.52, 0.6, 'metal', K2);
  ventana('frente', 16.1, 16.8, 0.5, 2.15, 0.52, {vidrio: 0x4b565c, marco: K, saliente: 0.04, nx: 1, ny: 3});
  caja(15.58, 15.8, 1.35, 1.65, 0.54, 0.6, 'metal', 0x8d8f90);

  // Low ventilation grille
  caja(9.1, 9.8, 0.12, 0.75, -0.1, 0, 'metal', K);
  for (let i = 0; i < 5; i++) pano('frente', 9.16, 9.74, 0.2 + i * 0.1, 0.23 + i * 0.1, -0.108, 'metal', 0x77736e);

  // ---------- CORNER WINDOW ----------
  const xs = 24.3;
  ventana('frente', 23.5, 24.28, 3.6, 5.05, -0.1, {vidrio: V, marco: K, saliente: 0.08, nx: 1, ny: 1});
  ventana('der', -0.08, 3.25, 3.6, 5.05, xs, {vidrio: V, marco: K, grosor: 0.08, saliente: 0.08, nx: 1, ny: 1});
  caja(xs, xs + 0.07, 3.62, 5.03, 0.42, 0.49, 'metal', K);
  caja(xs, xs + 0.07, 3.62, 5.03, 2.75, 2.82, 'metal', K);
  // White surround
  caja(23.35, 24.46, 5.05, 5.2, -0.26, -0.1, 'liso', W2);
  caja(xs, 24.46, 5.05, 5.2, -0.1, 3.4, 'liso', W2);
  caja(23.35, 23.5, 3.6, 5.05, -0.26, -0.1, 'liso', W2);
  caja(xs, 24.46, 3.6, 5.05, 3.25, 3.4, 'liso', W2);
  caja(23.35, 24.46, 3.5, 3.6, -0.26, -0.1, 'liso', W2);
  caja(xs, 24.46, 3.5, 3.6, -0.1, 3.4, 'liso', W2);
  // Black planter wrapping the corner
  caja(23.2, 24.75, 3.05, 3.5, -0.5, -0.1, 'liso', K);
  caja(xs, 24.75, 3.05, 3.5, -0.1, 3.75, 'liso', K);
  caja(23.2, 24.7, 2.96, 3.05, -0.45, -0.1, 'liso', W2);
  caja(xs, 24.7, 2.96, 3.05, -0.1, 3.7, 'liso', W2);
  for (let i = 1; i < 4; i++) {
    const y = 3.05 + i * 0.11;
    pano('der', -0.47, 3.72, y, y + 0.02, 24.758, 'liso', 0x45413f);
    pano('frente', 23.23, 24.72, y, y + 0.02, -0.508, 'liso', 0x45413f);
  }
  for (let i = 1; i < 12; i++) {
    const z = -0.5 + i * 0.354;
    pano('der', z, z + 0.02, 3.07, 3.48, 24.76, 'liso', 0x45413f);
  }

  // Second side-street window
  ventana('der', 4.95, 7.15, 3.6, 5.05, xs, {vidrio: V, marco: K, grosor: 0.08, saliente: 0.08, nx: 1, ny: 1});
  caja(xs, xs + 0.07, 3.62, 5.03, 5.28, 5.34, 'metal', K);
  caja(xs, xs + 0.07, 3.62, 5.03, 6.62, 6.69, 'metal', K);
  caja(xs, 24.44, 5.05, 5.18, 4.8, 7.3, 'liso', W2);
  caja(xs, 24.44, 3.46, 3.6, 4.8, 7.3, 'liso', W2);
  caja(xs, 24.44, 3.6, 5.05, 4.8, 4.95, 'liso', W2);
  caja(xs, 24.44, 3.6, 5.05, 7.15, 7.3, 'liso', W2);

  // ---------- FENCED CARPORT ----------
  const F = 27.4, L = 0xaaa8a3, zf = 9.05;
  caja(XR, 27.5, 0, 0.1, 0.02, zf, 'concreto', 0x9c9890);
  // Light backing seen between the dark bars
  caja(F - 0.1, F - 0.06, 0.1, 2.45, 0.12, zf, 'liso', L);
  caja(XR, F - 0.1, 0.1, 2.45, 0.12, 0.16, 'liso', L);
  // Posts
  for (const z of [0.02, 5.1, 8.91]) caja(F - 0.06, F + 0.1, 0, 2.5, z, z + 0.14, 'metal', K);
  caja(XR, XR + 0.12, 0, 2.5, 0.02, 0.12, 'metal', K);
  caja(25.75, 25.85, 0.1, 2.5, 0.02, 0.12, 'metal', K);
  // Horizontal rails
  for (const r of [[0.14, 0.28], [1.4, 1.54], [2.36, 2.52]]) {
    caja(F - 0.06, F + 0.07, r[0], r[1], 0.05, zf, 'metal', K);
    caja(XR, F, r[0], r[1], 0.03, 0.12, 'metal', K);
  }
  // Vertical bars
  for (let i = 0; i < 46; i++) {
    const z = 0.25 + i * 0.19;
    caja(F - 0.06, F + 0.03, 0.2, 2.42, z, z + 0.09, 'metal', K2);
  }
  for (let i = 0; i < 16; i++) {
    const x = XR + 0.2 + i * 0.19;
    caja(x, x + 0.09, 0.2, 2.42, 0.06, 0.12, 'metal', K2);
  }
  // Slightly sloping canopy, fascia and closed ends
  cuad([XR, 2.84, 0], [27.55, 2.58, 0], [27.55, 2.58, 9.1], [XR, 2.84, 9.1], 'metal', 0xb9b6ae);
  cuad([XR, 2.5, 0.03], [27.52, 2.5, 0.03], [27.52, 2.58, 0.03], [XR, 2.84, 0.03], 'metal', K2);
  cuad([XR, 2.5, 9.05], [27.52, 2.5, 9.05], [27.52, 2.58, 9.05], [XR, 2.84, 9.05], 'metal', K2);
  caja(27.32, 27.54, 2.5, 2.58, 0.03, 9.08, 'metal', 0x8d8a84);
  caja(24.3, 24.38, 2.85, 2.95, 0, 9.05, 'metal', K);
  // Side wall closing the rear of the carport
  caja(XR, 27.3, 0.1, 2.5, 8.95, 9.05, 'concreto', 0xd2cfc8);

  // ---------- INFERRED REAR ----------
  for (const x of [8.6, 12.4, 16.2, 20.2]) {
    ventana('fondo', x, x + 1.8, 3.7, 5, 9.05, {vidrio: V, marco: K, nx: 2, ny: 1});
    ventana('fondo', x, x + 1.8, 1, 2.2, 9.05, {vidrio: V, marco: K, nx: 2, ny: 1});
  }
  ventana('fondo', 5.3, 6.7, 3.7, 5, 5.55, {vidrio: V, marco: K, nx: 2, ny: 1});
  caja(5.5, 6.5, 0, 2.15, 5.55, 5.6, 'metal', K2);
  ventana('fondo', 1.2, 2.8, 6.4, 7.6, 8.95, {vidrio: V, marco: K, nx: 2, ny: 1});
  // Door from the tall block to the terrace
  caja(5, 5.06, 5.9, 8, 2.2, 3.1, 'metal', K2);
  ventana('der', 3.5, 4.8, 6.9, 8, 5, {vidrio: V, marco: K, nx: 2, ny: 1});
}
