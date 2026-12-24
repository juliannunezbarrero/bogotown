export const medidas = { ancho: 57.6, fondo: 9.4, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 57.6, D = 9.4;
  const BR = 0xa9623f, BR2 = 0x9a5638, BRC = 0xb98a62, CON = 0xa9a296, CLARO = 0xd2cec4;
  const ZINC = 0x8d9294, TEJA = 0x9b9a94, OSC = 0x24272a, VID = 0x3a4650, MARCO = 0xd8d8d2;

  // Single-pitch roof with closed sides, sitting on a volume of height yb
  function agua(x0, x1, z0, z1, yb, ya, yc, mat, col, colT){
    cuad([x0, yb, z0], [x0, yb, z1], [x0, yc, z1], [x0, ya, z0], mat, col);
    cuad([x1, yb, z0], [x1, yb, z1], [x1, yc, z1], [x1, ya, z0], mat, col);
    pano('frente', x0, x1, yb, ya, z0, mat, col);
    pano('fondo', x0, x1, yb, yc, z1, mat, col);
    inclinado(x0, x1, ya, z0, yc, z1, 'metal', colT);
  }
  // Corrugation ribs over a slope
  function nervios(x0, x1, z0, z1, ya, yc, paso, col){
    const n = Math.floor((x1 - x0) / paso);
    for (let i = 0; i <= n; i++){
      const x = Math.min(x0 + i * paso, x1 - 0.08);
      inclinado(x, x + 0.08, ya + 0.04, z0, yc + 0.04, z1, 'metal', col);
    }
  }
  function puertaMetal(a0, a1, h, col){
    caja(a0 - 0.12, a1 + 0.12, 0, h + 0.12, -0.05, 0.02, 'metal', 0x5b5f60);
    caja(a0, a1, 0, h, -0.09, -0.04, 'metal', col);
    const n = Math.floor(h / 0.4);
    for (let i = 1; i < n; i++) caja(a0, a1, i * 0.4, i * 0.4 + 0.04, -0.12, -0.08, 'metal', 0x4c5254);
  }

  // ---------- A: two-storey brick block with windows (left) ----------
  caja(0, 10, 0, 6.5, 0, D, 'ladrillo', BR);
  agua(0, 10, 0, D, 6.5, 6.7, 7.5, 'ladrillo', BR, TEJA);
  nervios(0, 10, 0, D, 6.7, 7.5, 0.6, 0x85847e);
  caja(0, 10, 6.45, 6.7, -0.25, 0.02, 'concreto', CLARO);
  caja(0, 10, 3.1, 3.4, -0.08, 0.02, 'concreto', CON);
  caja(0, 10, 0, 0.45, -0.05, 0.02, 'concreto', 0x8c877d);
  for (const x of [0, 3.25, 6.5, 9.7]) caja(x, x + 0.3, 0, 6.5, -0.07, 0.02, 'concreto', CON);
  for (let i = 0; i < 3; i++){
    const a = 0.55 + i * 3.25;
    ventana('frente', a, a + 2.5, 4.3, 5.8, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    caja(a - 0.1, a + 2.6, 4.12, 4.24, -0.14, 0.02, 'concreto', CLARO);
    if (i !== 1) ventana('frente', a, a + 2.5, 1.2, 2.6, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }
  puertaMetal(4.2, 5.9, 2.5, 0x6d7678);
  // Left side
  caja(0, 0.04, 3.1, 3.4, 0, D, 'concreto', CON);
  for (let i = 0; i < 3; i++){
    const z = 0.8 + i * 2.9;
    ventana('izq', z, z + 1.9, 4.3, 5.7, 0.06, {vidrio: VID, marco: MARCO, nx: 2, ny: 2, saliente: 0.05});
    ventana('izq', z, z + 1.9, 1.2, 2.6, 0.06, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
  }

  // ---------- Tall rear brick volume, three storeys ----------
  const TZ = 4.2, TH = 9.7;
  caja(10, 34, 0, TH, TZ, D, 'ladrillo', BR);
  techo(10, 34, TZ, D, TH + 0.01, 'concreto', 0x8f8c85);
  // Light coping and low corrugated roof
  caja(10, 34, TH - 0.05, TH + 0.2, TZ - 0.3, TZ + 0.1, 'concreto', CLARO);
  caja(10, 34, TH - 0.05, TH + 0.15, D - 0.2, D, 'concreto', CON);
  caja(10, 10.2, TH - 0.05, TH + 0.15, TZ, D, 'concreto', CON);
  caja(33.8, 34, TH - 0.05, TH + 0.15, TZ, D, 'concreto', CON);
  inclinado(10.1, 33.9, TH + 0.15, TZ, TH + 0.4, D - 0.1, 'metal', TEJA);
  nervios(10.1, 33.9, TZ, D - 0.1, TH + 0.15, TH + 0.4, 1.0, 0x82817b);
  // Paler block infill over the shed
  pano('frente', 10.3, 20.5, 5.8, 7.8, TZ - 0.02, 'ladrillo', BRC);
  caja(10, 34, 7.75, 7.98, TZ - 0.07, TZ + 0.02, 'concreto', CON);
  for (const x of [10, 15.2, 20.4, 25.2, 29.6, 33.7]) caja(x, x + 0.3, 5.5, TH, TZ - 0.08, TZ + 0.02, 'concreto', CON);
  ventana('frente', 10.8, 12.5, 8.25, 9.3, TZ, {vidrio: OSC, marco: 0x6e675d, nx: 2});
  ventana('frente', 13.1, 14.4, 8.25, 9.3, TZ, {vidrio: OSC, marco: 0x6e675d});
  ventana('izq', 5.6, 7.4, 8.1, 9.1, 10, {vidrio: OSC, marco: 0x6e675d, nx: 2});

  // ---------- B: white shed with open loading bay ----------
  const BZ = 2.6;
  caja(10, 20.5, 0, 5.2, BZ, TZ, 'liso', 0x3a3a39);
  caja(10, 10.7, 0, 5.2, 0, BZ, 'liso', CLARO);
  caja(16.2, 17, 0, 5.2, 0, BZ, 'liso', CLARO);
  caja(17, 20.5, 0, 5.2, 0, BZ, 'liso', 0xc4c1b8);
  caja(10.7, 16.2, 3.9, 5.2, 0, BZ, 'liso', CLARO);
  pano('frente', 10.7, 16.2, 0, 3.9, BZ - 0.02, 'liso', 0x1d1e1f);
  agua(10, 20.5, 0, TZ, 5.2, 5.3, 6.2, 'liso', CLARO, 0xa7a59e);
  nervios(10, 20.5, 0, TZ, 5.3, 6.2, 0.5, 0x8a8982);
  // Projecting eave and canopy
  caja(10, 20.5, 5.15, 5.32, -0.9, 0.05, 'metal', 0xb1afa8);
  for (const x of [10.2, 13.4, 16.6, 20.2]) caja(x, x + 0.1, 4.75, 5.18, -0.75, 0.02, 'metal', 0x6b6d6c);
  ventana('frente', 17.5, 19.9, 3.3, 4.5, 0, {vidrio: VID, marco: MARCO, nx: 3});
  puertaMetal(17.9, 19.4, 2.4, 0x7b8586);

  // ---------- C: front brick wall with pale coping ----------
  caja(20.5, 36, 0, 6.8, 0, TZ, 'ladrillo', BR2);
  caja(34, 36, 0, 6.8, TZ, D, 'ladrillo', BR2);
  techo(20.5, 36, 0, TZ, 6.81, 'concreto', 0x918d85);
  techo(34, 36, TZ, D, 6.81, 'concreto', 0x918d85);
  caja(20.5, 36, 6.75, 7.02, -0.2, 0.15, 'concreto', CLARO);
  caja(20.5, 36, 3.3, 3.52, -0.06, 0.02, 'concreto', CON);
  caja(20.5, 36, 0, 0.4, -0.05, 0.02, 'concreto', 0x8c877d);
  for (const x of [20.5, 25.5, 30.6, 35.7]) caja(x, x + 0.3, 0, 6.8, -0.07, 0.02, 'concreto', CON);
  ventana('frente', 31.4, 33, 4.5, 5.7, 0, {vidrio: VID, marco: 0x5c5f60, nx: 2});
  ventana('frente', 33.6, 35.2, 4.5, 5.7, 0, {vidrio: VID, marco: 0x5c5f60, nx: 2});
  puertaMetal(31.6, 34.8, 2.8, 0x59666b);

  // ---------- D: lower brick block with dark roof ----------
  caja(36, 46, 0, 5.8, 0, D, 'ladrillo', BR);
  agua(36, 46, 0, D, 5.8, 5.95, 7.9, 'ladrillo', BR, 0x3d4349);
  nervios(36, 46, 0, D, 5.95, 7.9, 0.7, 0x31363b);
  caja(36, 46, 5.75, 5.97, -0.35, 0.03, 'metal', 0x4a4f53);
  caja(36, 46, 3.05, 3.28, -0.06, 0.02, 'concreto', CON);
  for (const x of [40.9, 45.7]) caja(x, x + 0.3, 0, 5.8, -0.07, 0.02, 'concreto', CON);
  for (const x of [36.8, 38.9, 41.8, 43.9])
    ventana('frente', x, x + 1.4, 3.95, 5.15, 0, {vidrio: VID, marco: MARCO, nx: 2});
  puertaMetal(37, 40.3, 2.7, 0x2f3436);
  ventana('frente', 41.8, 43.4, 1.2, 2.4, 0, {vidrio: VID, marco: MARCO, nx: 2});
  puertaMetal(44.2, 45.3, 2.3, 0x5d4a3c);

  // ---------- E: brick base with grey metal-clad gabled shed ----------
  const ZM = D / 2, EV = 7, CU = 8.5;
  caja(46, W, 0, 4.4, 0, D, 'ladrillo', BR2);
  caja(46, W, 4.4, EV, 0, D, 'metal', ZINC);
  for (const x of [46, W]){
    cuad([x, EV - 0.05, 0], [x, EV - 0.05, ZM], [x, CU, ZM], [x, EV, 0], 'metal', ZINC);
    cuad([x, EV - 0.05, ZM], [x, EV - 0.05, D], [x, EV, D], [x, CU, ZM], 'metal', ZINC);
  }
  inclinado(46, W, EV + 0.02, 0, CU, ZM, 'metal', 0xa09a8e);
  // Rear slope
  cuad([46, CU, ZM], [W, CU, ZM], [W, EV + 0.02, D], [46, EV + 0.02, D], 'metal', 0xa09a8e);
  nervios(46, W, 0, ZM, EV + 0.02, CU, 0.6, 0x7d7a72);
  caja(46, W, CU - 0.08, CU + 0.08, ZM - 0.15, ZM + 0.15, 'metal', 0x8a867c);
  caja(46, W, EV - 0.1, EV + 0.06, -0.35, 0.03, 'metal', 0xb0aca2);
  caja(46, W, 4.28, 4.5, -0.08, 0.02, 'concreto', CLARO);
  for (let i = 0; i < 29; i++){
    const x = 46.05 + i * 0.4;
    caja(x, x + 0.07, 4.5, EV - 0.1, -0.05, 0.02, 'metal', 0x747a7d);
  }
  ventana('frente', 48.2, 50.6, 5.1, 6.2, -0.05, {vidrio: VID, marco: 0x5c6163, nx: 3});
  ventana('frente', 53, 55.4, 5.1, 6.2, -0.05, {vidrio: VID, marco: 0x5c6163, nx: 3});
  for (const x of [46, 51.6, 57.3]) caja(x, x + 0.3, 0, 4.3, -0.07, 0.02, 'concreto', CON);
  puertaMetal(47.1, 50.9, 3.3, 0x3c4649);
  ventana('frente', 52.7, 54.5, 1.4, 2.7, 0, {vidrio: VID, marco: MARCO, nx: 2});
  puertaMetal(55.4, 56.5, 2.3, 0x59666b);
  // Right side: blind party wall with concrete frame
  for (const z of [0, 4.55, 9.1]) caja(W - 0.02, W, 0, 4.4, z, z + 0.3, 'concreto', CON);

  // ---------- Back: sober wall with concrete frame and small windows ----------
  for (const x of [5, 15, 20, 25, 30, 41, 51.5])
    pano('fondo', x, x + 0.3, 0, x < 10 || x > 36 ? 4.4 : TH - 0.1, D - 0.001 + 0.001, 'concreto', CON);
  for (const x of [1.5, 6.5, 11.5, 16.5, 21.5, 26.5, 31.2, 37.5, 42.5])
    ventana('fondo', x, x + 1.6, 4.1, 5.1, D - 0.07, {vidrio: VID, marco: 0x77736a, nx: 2, saliente: 0.07});
}
