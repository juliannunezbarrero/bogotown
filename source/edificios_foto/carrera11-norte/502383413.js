export const medidas = { ancho: 33.6, fondo: 32.0, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe8e8e6, W2 = 0xd2d3d2, GL = 0x75695d, GD = 0x3f3a36, FR = 0x453c35;
  const DK = 0x22292d, SP = 0xc2cad1, GR = 0x69717a, BR = 0x9a5a48, RF = 0x9b9a96;
  const H = 2.7, ZB = 31.4;
  const bajo = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- ground floor volumes (slightly recessed) ----------
  caja(0.15, 16.2, 0, 3.7, 2.0, ZB, 'liso', W);
  caja(16.2, 20, 0, 3.7, 4.0, ZB, 'liso', 0x6b5b4d);
  caja(20, 25.5, 0, 3.7, 2.0, ZB, 'liso', W);
  caja(25.5, 33.05, 0, 3.7, 1.65, 9, 'liso', W);
  caja(25.5, 32.2, 0, 3.7, 9, 16.1, 'liso', W);
  caja(25.5, 31.8, 0, 3.7, 16.1, ZB, 'liso', W);

  // ---------- upper volumes ----------
  caja(1.6, 25.5, 3.7, 15, 1.9, ZB, 'liso', W);
  caja(25.5, 32.8, 3.7, 15, 1.35, 9, 'liso', W);
  caja(32.8, 33.3, 3.7, 15, 1.85, 9, 'liso', W);
  caja(25.5, 32.5, 3.7, 15, 9, 16.1, 'liso', W);
  caja(25.5, 32.0, 3.7, 15, 16.1, ZB, 'liso', W);
  // chamfered corner
  cuad([32.8, 3.7, 1.35], [33.3, 3.7, 1.85], [33.3, 15.9, 1.85], [32.8, 15.9, 1.35], 'liso', W);
  cuad([32.8, 15, 1.35], [33.05, 15, 1.6], [33.3, 15, 1.85], [32.8, 15, 1.85], 'liso', RF);
  // undersides of the overhangs
  cuad([25.5, 3.7, 1.35], [32.8, 3.7, 1.35], [33.3, 3.7, 1.85], [25.5, 3.7, 1.85], 'liso', W2);
  bajo(33.0, 33.3, 1.85, 9, 3.7, W2);
  bajo(32.15, 32.5, 9, 16.1, 3.7, W2);
  bajo(31.75, 32.0, 16.1, ZB, 3.7, W2);
  bajo(1.6, 25.5, 1.9, 2.05, 3.7, W2);
  bajo(16.2, 20, 1.9, 4.0, 3.69, W2);

  // ---------- roof surface and parapets ----------
  techo(1.8, 25.5, 2.1, 31.2, 15.02, 'concreto', RF);
  techo(25.5, 32.7, 1.6, 9, 15.02, 'concreto', RF);
  techo(25.5, 31.8, 9, 31.2, 15.02, 'concreto', RF);
  caja(1.6, 25.5, 15, 15.9, 1.9, 2.1, 'liso', W);
  caja(25.5, 32.8, 15, 15.9, 1.35, 1.55, 'liso', W);
  caja(25.5, 25.7, 15, 15.9, 1.55, 2.1, 'liso', W);
  caja(33.1, 33.3, 15, 15.9, 1.85, 9, 'liso', W);
  caja(32.3, 33.1, 15, 15.9, 8.8, 9, 'liso', W);
  caja(32.3, 32.5, 15, 15.9, 9, 16.1, 'liso', W);
  caja(31.8, 32.3, 15, 15.9, 15.9, 16.1, 'liso', W);
  caja(31.8, 32.0, 15, 15.9, 16.1, ZB, 'liso', W);
  caja(1.6, 1.8, 15, 15.9, 2.1, ZB, 'liso', W);
  caja(1.8, 31.8, 15, 15.9, 31.2, ZB, 'liso', W);
  // shadow groove on the corner parapet
  pano('frente', 25.5, 32.8, 15.22, 15.27, 1.34, 'liso', 0x9fa1a2);
  pano('der', 1.85, 9, 15.22, 15.27, 33.31, 'liso', 0x9fa1a2);

  // ---------- one-storey terrace at the left end ----------
  caja(0.15, 1.6, 3.7, 4.35, 2.0, 2.15, 'liso', W);
  caja(0.15, 0.3, 3.7, 4.35, 2.15, ZB, 'liso', W);
  techo(0.3, 1.6, 2.15, ZB, 3.72, 'concreto', RF);
  baranda('frente', 0.2, 1.6, 4.35, 2.08, {alto: 0.9, color: DK, cada: 0.16});
  baranda('izq', 2.1, 14, 4.35, 0.22, {alto: 0.9, color: DK, cada: 0.3});

  // ---------- brick base and basement vents ----------
  pano('frente', 0.15, 16.2, 0, 0.7, 1.985, 'ladrillo', BR);
  pano('frente', 20, 25.5, 0, 0.7, 1.985, 'ladrillo', BR);
  pano('frente', 25.5, 33.05, 0, 0.7, 1.635, 'ladrillo', BR);
  pano('der', 1.65, 9, 0, 0.7, 33.065, 'ladrillo', BR);
  pano('der', 9, 16.1, 0, 0.7, 32.215, 'ladrillo', BR);
  pano('der', 16.1, ZB, 0, 0.7, 31.815, 'ladrillo', BR);
  pano('izq', 2, ZB, 0, 0.7, 0.135, 'ladrillo', BR);
  for (let i = 0; i < 6; i++) pano('frente', 0.8 + i * 2.5, 2.7 + i * 2.5, 0.72, 0.86, 1.98, 'liso', 0x2b2725);
  for (let i = 0; i < 3; i++) {
    pano('frente', 25.9 + i * 2.4, 27.8 + i * 2.4, 0.72, 0.86, 1.63, 'liso', 0x2b2725);
    pano('der', 2 + i * 2.35, 3.9 + i * 2.35, 0.72, 0.86, 33.07, 'liso', 0x2b2725);
  }

  // ---------- ground floor ribbon windows ----------
  const g0 = 2.05, g1 = 3.62;
  ventana('frente', 0.35, 5.6, g0, g1, 2.0, {vidrio: GL, marco: FR, nx: 5});
  ventana('frente', 5.6, 10.9, g0, g1, 2.0, {vidrio: GD, marco: FR, nx: 4});
  ventana('frente', 10.9, 16.0, g0, g1, 2.0, {vidrio: GD, marco: FR, nx: 4});
  ventana('frente', 20.2, 25.5, g0, g1, 2.0, {vidrio: GL, marco: FR, nx: 5});
  ventana('frente', 25.55, 33.0, g0, g1, 1.65, {vidrio: GL, marco: FR, nx: 7});
  ventana('der', 1.7, 4.9, g0, g1, 33.05, {vidrio: GL, marco: FR, nx: 2});
  ventana('der', 4.9, 8.9, g0, g1, 33.05, {vidrio: GD, marco: FR, nx: 4});
  ventana('der', 9.1, 16.0, g0, g1, 32.2, {vidrio: GL, marco: FR, nx: 7});
  ventana('der', 16.3, 20.4, g0, g1, 31.8, {vidrio: GL, marco: FR, nx: 4});
  ventana('der', 20.4, 27.6, g0, g1, 31.8, {vidrio: GD, marco: FR, nx: 6});
  ventana('der', 27.6, 31.1, g0, g1, 31.8, {vidrio: GL, marco: FR, nx: 3});

  // ---------- entrance: recessed porch, steps, doors, canopy ----------
  for (let k = 0; k < 5; k++)
    caja(16.2, 20, 0, 0.26 * (k + 1), 1.65 + 0.26 * k, 4.0, 'concreto', 0xb39a80);
  ventana('frente', 16.4, 17.5, 1.3, 3.55, 4.0, {vidrio: GD, marco: FR});
  ventana('frente', 17.6, 19.8, 1.3, 3.55, 4.0, {vidrio: 0x4b4038, marco: 0x5a4030, nx: 2, grosor: 0.1});
  for (const x of [16.4, 18.1, 19.75]) {
    inclinado(x, x + 0.06, 1.15, 1.72, 2.2, 2.75, 'metal', 0xb9bcbd);
    caja(x, x + 0.06, 0.2, 1.17, 1.72, 1.78, 'metal', 0xb9bcbd);
    caja(x, x + 0.06, 1.2, 2.2, 2.72, 2.78, 'metal', 0xb9bcbd);
  }
  caja(11.6, 18.2, 3.45, 3.92, 0.95, 2.05, 'liso', 0xdedcd6);
  bajo(11.6, 18.2, 0.95, 2.05, 3.45, 0xb5ab98);

  // ---------- projecting glazed bays, main facade ----------
  const bahia = (x0, x1) => {
    const z = 1.08, zw = 1.9, m = (x0 + x1) / 2;
    caja(x0, x1, 3.8, 14.8, z, zw, 'liso', SP);
    bajo(x0, x1, z, zw, 3.8, 0x4a5055);
    caja(x0, x1, 14.8, 15.9, z, 2.1, 'liso', W);
    caja(x0 - 0.08, x1 + 0.08, 14.66, 14.82, z - 0.12, zw, 'metal', DK);
    caja(x0 - 0.03, x1 + 0.03, 3.78, 3.9, z - 0.05, zw, 'metal', DK);
    for (let i = 0; i < 4; i++) {
      const a = 4.85 + H * i, b = a + 1.75;
      ventana('frente', x0 + 0.05, m - 0.22, a, b, z, {vidrio: GL, marco: DK, grosor: 0.06});
      ventana('frente', m - 0.22, m + 0.22, a, b, z, {vidrio: GD, marco: DK, grosor: 0.05});
      ventana('frente', m + 0.22, x1 - 0.05, a, b, z, {vidrio: GL, marco: DK, grosor: 0.06});
      ventana('izq', z + 0.04, zw, a, b, x0, {vidrio: GL, marco: DK, grosor: 0.05, saliente: 0.03});
      ventana('der', z + 0.04, zw, a, b, x1, {vidrio: GL, marco: DK, grosor: 0.05, saliente: 0.03});
    }
    for (const x of [x0 + 0.05, m - 0.22, m + 0.22, x1 - 0.05])
      caja(x - 0.055, x + 0.055, 3.8, 14.75, z - 0.12, z, 'metal', DK);
  };
  bahia(3.8, 8.7);
  bahia(11.0, 16.1);
  bahia(20.3, 25.4);

  // ---------- projecting glazed bay, right side ----------
  {
    const a0 = 20.4, a1 = 27.8, xw = 32.0, x = 32.55, m = (a0 + a1) / 2;
    caja(xw, x, 3.8, 14.8, a0, a1, 'liso', SP);
    bajo(xw - 0.2, x, a0, a1, 3.8, 0x4a5055);
    caja(31.8, x, 14.8, 15.9, a0, a1, 'liso', W);
    caja(xw, x + 0.1, 14.66, 14.82, a0 - 0.08, a1 + 0.08, 'metal', DK);
    caja(xw, x + 0.05, 3.78, 3.9, a0 - 0.03, a1 + 0.03, 'metal', DK);
    for (let i = 0; i < 4; i++) {
      const a = 4.85 + H * i, b = a + 1.75;
      ventana('der', a0 + 0.05, m - 0.22, a, b, x, {vidrio: GL, marco: DK, grosor: 0.06});
      ventana('der', m - 0.22, m + 0.22, a, b, x, {vidrio: GD, marco: DK, grosor: 0.05});
      ventana('der', m + 0.22, a1 - 0.05, a, b, x, {vidrio: GL, marco: DK, grosor: 0.06});
      ventana('frente', xw, x - 0.03, a, b, a0, {vidrio: GL, marco: DK, grosor: 0.05, saliente: 0.03});
      ventana('fondo', xw, x - 0.03, a, b, a1, {vidrio: GL, marco: DK, grosor: 0.05, saliente: 0.03});
    }
    for (const z of [a0 + 0.05, m - 0.22, m + 0.22, a1 - 0.05])
      caja(x, x + 0.1, 3.8, 14.75, z - 0.055, z + 0.055, 'metal', DK);
  }

  // ---------- grey vertical panel on the right side ----------
  pano('der', 4.9, 7.9, 3.7, 12.95, 33.315, 'liso', GR);

  // ---------- upper floor windows ----------
  const o = (nx) => ({vidrio: GL, marco: FR, nx: nx});
  for (let i = 0; i < 4; i++) {
    const a = 4.95 + H * i, b = a + 1.52;
    // main facade, between bays
    ventana('frente', 1.85, 3.6, a, b, 1.9, o(2));
    ventana('frente', 8.95, 10.75, a, b, 1.9, o(2));
    ventana('frente', 16.4, 18.2, a, b, 1.9, o(2));
    ventana('frente', 18.5, 20.1, a, b, 1.9, o(1));
    // corner ribbon wrapping the chamfer
    ventana('frente', 25.6, 27.2, a, b, 1.35, o(1));
    ventana('frente', 27.2, 32.78, a, b, 1.35, o(4));
    cuad([32.82, a, 1.33], [33.32, a, 1.83], [33.32, b, 1.83], [32.82, b, 1.33], 'vidrio', GL);
    ventana('der', 1.87, 4.8, a, b, 33.3, o(1));
    if (i === 3) ventana('der', 5.0, 8.8, a, b, 33.3, o(3));
    else ventana('der', 6.5, 7.8, a + 0.2, b, 33.32, {vidrio: GD, marco: DK, nx: 2});
    // right side, middle and rear
    ventana('der', 9.3, 11.5, a, b, 32.5, o(2));
    ventana('der', 12.3, 15.7, a, b, 32.5, o(3));
    ventana('der', 16.5, 20.1, a, b, 32.0, o(3));
    ventana('der', 28.1, 31.1, a, b, 32.0, o(2));
    // left side
    ventana('izq', 4, 7, a, b, 1.6, o(2));
    ventana('izq', 13, 15, a, b, 1.6, o(2));
    ventana('izq', 24, 28, a, b, 1.6, o(3));
  }
  // back facade
  rejilla(1.8, 31.8, 4.2, 15, 7, 4, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.45, a1 - 0.45, 4.95 + H * j, 6.47 + H * j, ZB, o(3));
  }, {margenX: 0, margenY: 0});
  for (let i = 0; i < 6; i++)
    ventana('fondo', 1.6 + i * 5, 4.8 + i * 5, g0, g1, ZB, {vidrio: GD, marco: FR, nx: 2});

  // ---------- rooftop: set-back penthouses ----------
  caja(6, 29, 15, 17.1, 5.2, 28, 'liso', W);
  const atico = (x0, x1, z0, z1) => {
    caja(x0, x1, 15, 17.15, z0, z1, 'liso', 0x55534f);
    caja(x0 - 0.2, x1 + 0.2, 17.15, 17.32, z0 - 0.25, z1 + 0.2, 'metal', 0x3a3a3a);
    bajo(x0 - 0.2, x1 + 0.2, z0 - 0.25, z1 + 0.2, 17.15, 0x3a3a3a);
  };
  atico(3.8, 8.4, 2.8, 5.4);
  ventana('frente', 3.9, 8.3, 15.7, 17.1, 2.8, {vidrio: GL, marco: DK, nx: 4});
  ventana('der', 2.9, 5.3, 15.7, 17.1, 8.4, {vidrio: GL, marco: DK, nx: 2});
  ventana('izq', 2.9, 5.3, 15.7, 17.1, 3.8, {vidrio: GL, marco: DK, nx: 2});
  atico(11.2, 15.6, 2.8, 5.4);
  ventana('frente', 11.3, 15.5, 15.7, 17.1, 2.8, {vidrio: GL, marco: DK, nx: 4});
  ventana('der', 2.9, 5.3, 15.7, 17.1, 15.6, {vidrio: GL, marco: DK, nx: 2});
  ventana('izq', 2.9, 5.3, 15.7, 17.1, 11.2, {vidrio: GL, marco: DK, nx: 2});
  atico(28.8, 31.9, 10.8, 16);
  ventana('der', 10.9, 15.9, 15.7, 17.1, 31.9, {vidrio: GL, marco: DK, nx: 4});
  ventana('frente', 29.1, 31.8, 15.7, 17.1, 10.8, {vidrio: GL, marco: DK, nx: 2});
  ventana('fondo', 29.1, 31.8, 15.7, 17.1, 16, {vidrio: GL, marco: DK, nx: 2});
  // glazed lean-to between bays 2 and 3
  caja(16.8, 20.6, 15, 16.7, 2.7, 5.3, 'liso', 0xc9c6bd);
  ventana('frente', 16.8, 20.6, 15.7, 16.7, 2.7, {vidrio: 0xb7b6ab, marco: 0x5d5a55, nx: 4});
  ventana('der', 2.75, 5.2, 15.7, 16.7, 20.6, {vidrio: 0xb7b6ab, marco: 0x5d5a55, nx: 2});
  inclinado(16.7, 20.7, 16.72, 2.55, 17.1, 5.3, 'vidrio', 0xb9b8ae);

  // ---------- glass pergola over the corner terrace ----------
  const PM = 0x6d6f6e, PG = 0xc5c8c3, X = 33.05, Z = 1.62, XI = 30.6, ZI = 4.07, yo = 17.1, yi = 17.5;
  cuad([25.8, yo, Z], [X, yo, Z], [XI, yi, ZI], [25.8, yi, ZI], 'vidrio', PG);
  cuad([X, yo, Z], [X, yo, 8.75], [XI, yi, 8.75], [XI, yi, ZI], 'vidrio', PG);
  caja(25.8, X, yo - 0.08, yo, Z, Z + 0.08, 'metal', PM);
  caja(X - 0.08, X, yo - 0.08, yo, Z + 0.08, 8.75, 'metal', PM);
  caja(25.8, XI, yi - 0.1, yi - 0.02, ZI - 0.04, ZI + 0.04, 'metal', PM);
  caja(XI - 0.04, XI + 0.04, yi - 0.1, yi - 0.02, ZI, 8.75, 'metal', PM);
  for (let i = 0; i <= 6; i++) {
    const x = 25.8 + i * (X - 25.86) / 6;
    caja(x, x + 0.06, 15, yo, Z, Z + 0.06, 'metal', PM);
    const xb = Math.min(x, XI), t = (X - x) / (X - XI), k = Math.min(1, Math.max(0.05, t));
    inclinado(x, x + 0.06, yo + 0.02, Z, yo + 0.02 + 0.4 * k, Z + (ZI - Z) * k, 'metal', PM);
    if (i % 2 === 0 && xb === x) caja(x, x + 0.06, 15, yi - 0.05, ZI - 0.03, ZI + 0.03, 'metal', PM);
  }
  for (let i = 1; i <= 6; i++) {
    const z = Z + i * (8.69 - Z) / 6, k = Math.min(1, (z - Z) / (ZI - Z));
    caja(X - 0.06, X, 15, yo, z, z + 0.06, 'metal', PM);
    const xe = X - (X - XI) * k, ye = yo + 0.02 + 0.4 * k;
    cuad([X, yo + 0.02, z], [X, yo + 0.02, z + 0.06], [xe, ye, z + 0.06], [xe, ye, z], 'metal', PM);
    if (i % 2 === 0) caja(XI - 0.03, XI + 0.03, 15, yi - 0.05, z, z + 0.06, 'metal', PM);
  }
  // glass windbreak standing behind the parapet
  pano('frente', 25.8, X, 15.05, 16.65, Z + 0.02, 'vidrio', 0xb4bdbd);
  pano('der', Z, 8.75, 15.05, 16.65, X - 0.02, 'vidrio', 0xb4bdbd);
  caja(25.8, X, 16.63, 16.68, Z, Z + 0.05, 'metal', PM);
  caja(X - 0.05, X, 16.63, 16.68, Z, 8.75, 'metal', PM);
}
