export const medidas = { ancho: 10.7, fondo: 18.6, alto: 11.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.7, D = 18.6;
  const BEIGE = 0xb9ab8f, CONC = 0x9c9488, CONC2 = 0x857e74, LADF = 0xbd9880, LADL = 0xa5674c;
  const BLANCO = 0xdcdcd6, OSCURO = 0x2b2c2d, AMAR = 0xd9a02c, LAM = 0x8b8c88, VID = 0x2c3336;

  // ---------- GROUND FLOOR ----------
  caja(0.12, 10.6, 0, 3.1, 3.5, D, 'concreto', BEIGE);
  caja(0.12, 2.1, 0, 3.1, 0.5, 3.5, 'liso', AMAR);
  caja(2.1, 5.8, 0, 3.1, 1.5, 3.5, 'liso', 0x5a3a30);
  caja(5.8, 6.15, 0, 3.1, 0.4, 3.5, 'concreto', CONC);
  caja(6.15, 7.6, 0, 3.1, 0.75, 3.5, 'liso', 0x8f8a80);
  caja(10.2, 10.6, 0, 3.1, 0.4, 3.5, 'concreto', CONC);
  // side skins
  caja(0.05, 0.12, 0, 3.1, 0.5, D, 'concreto', BEIGE);
  caja(10.6, W, 0, 7.1, 0.4, D, 'ladrillo', 0x9a6a52);
  // yellow shop: door and poster
  caja(0.5, 1.6, 0, 2.2, 0.45, 0.5, 'metal', 0x7d5a22);
  for (let i = 0; i < 6; i++) caja(0.56 + i * 0.17, 0.62 + i * 0.17, 0.1, 2.1, 0.42, 0.45, 'metal', 0xb58228);
  aviso('frente', 0.3, 1.95, 2.45, 2.9, 0.47, 'BATERÍAS', {fondo: 0xe2a92e, tinta: 0x3a2a18});
  // battery shop, recessed
  ventana('frente', 2.3, 4.2, 0.6, 2.5, 1.5, {vidrio: VID, marco: 0x8e2f24, nx: 3});
  ventana('frente', 4.4, 5.6, 0.05, 2.5, 1.5, {vidrio: VID, marco: 0x8e2f24, nx: 2});
  caja(2.3, 4.2, 0, 0.6, 1.3, 1.5, 'liso', 0xa33a2a);
  caja(2.1, 5.8, 2.65, 3.1, 0.35, 0.5, 'liso', 0x3a3330);
  aviso('frente', 2.15, 5.0, 2.68, 3.05, 0.33, 'DOMICILIOS 310 272 7832 RECIBIMOS', {fondo: 0x3a3330, tinta: 0xe9e2d0});
  pano('frente', 5.05, 5.75, 2.68, 3.05, 0.33, 'liso', 0xb03a22);
  // right premises: folded wooden gate and open garage
  caja(6.25, 7.55, 0.05, 2.6, 0.68, 0.75, 'liso', 0xa58145);
  for (let i = 0; i < 6; i++) caja(6.3 + i * 0.21, 6.36 + i * 0.21, 0.1, 2.55, 0.64, 0.68, 'liso', 0x7d5f30);
  caja(6.15, 10.6, 2.65, 3.1, 0.3, 0.75, 'liso', 0x36473c);
  pano('frente', 7.6, 10.2, 0, 3.1, 3.48, 'liso', 0xbfc1c2);
  pano('der', 0.76, 3.48, 0, 3.1, 7.62, 'liso', 0xc9cbcb);
  pano('izq', 0.5, 3.48, 0, 3.1, 10.18, 'liso', 0xb4b7b8);
  ventana('frente', 8.2, 9.2, 0.05, 2.2, 3.47, {vidrio: VID, marco: 0x777a7c});
  techo(7.6, 10.2, 0.4, 3.48, 0.03, 'concreto', 0x77736c);

  // left side: small high vents with hoods
  for (const z of [3.2, 9.2, 12.6, 15.8]) {
    ventana('izq', z, z + 0.9, 2.3, 2.7, 0.05, {vidrio: 0x25282a, marco: 0x8c8474, grosor: 0.05, saliente: 0.03});
    caja(0, 0.1, 2.75, 2.83, z - 0.1, z + 1, 'concreto', 0xcfc7b4);
  }
  // simplified graffiti
  const G = [0xd8d8d4, 0x5d6672, 0xe4e4e0, 0x7f8790, 0xcfd3d6];
  for (let i = 0; i < 13; i++) {
    const z = 1.6 + i * 0.62, h = 0.9 + (i * 7 % 5) * 0.13;
    cuad([0.035, 0.45, z], [0.035, 0.35, z + 0.32], [0.035, 0.4 + h, z + 0.5], [0.035, 0.5 + h, z + 0.18], 'liso', G[i % 5]);
  }

  // ---------- SLAB BAND ----------
  caja(0.05, W, 3.1, 4.4, 0, D, 'concreto', 0xc2b596);
  caja(0.02, W, 4.32, 4.42, -0.05, D, 'concreto', 0xa89d88);

  // ---------- SIGN ----------
  caja(0.05, 6.15, 2.98, 4.42, -0.15, 0, 'liso', 0xe6ebdc);
  pano('frente', 0.07, 1.45, 3.0, 4.4, -0.165, 'liso', 0x3f6b46);
  caja(0.3, 1.25, 3.3, 3.95, -0.2, -0.15, 'liso', 0x1d2620);
  caja(0.42, 0.58, 3.95, 4.05, -0.2, -0.15, 'liso', 0x1d2620);
  caja(0.97, 1.13, 3.95, 4.05, -0.2, -0.15, 'liso', 0x1d2620);
  caja(0.5, 1.05, 4.13, 4.18, -0.2, -0.15, 'liso', 0x1d2620);
  pano('frente', 0.42, 1.12, 3.45, 3.8, -0.215, 'liso', 0xa9b84a);
  aviso('frente', 1.5, 4.75, 3.8, 4.38, -0.17, 'BATERÍAS CAR 1', {fondo: 0xe6ebdc, tinta: 0x24302a});
  aviso('frente', 1.5, 4.75, 3.43, 3.78, -0.17, 'ELECTRICIDAD AUTOMOTRIZ', {fondo: 0xe6ebdc, tinta: 0x2c7a80});
  aviso('frente', 1.5, 4.75, 3.03, 3.41, -0.17, 'DOMICILIOS: 310 272 7832', {fondo: 0xe6ebdc, tinta: 0x25402c});
  pano('frente', 4.8, 6.13, 3.0, 4.4, -0.165, 'liso', 0x8fb79a);
  caja(4.95, 6.0, 3.3, 4.0, -0.2, -0.15, 'liso', 0xd9dedf);
  caja(4.92, 6.03, 4.0, 4.14, -0.2, -0.15, 'liso', 0x2a6fa8);
  aviso('frente', 5.0, 5.95, 3.55, 3.88, -0.215, 'VARTA', {fondo: 0xeef1f1, tinta: 0x1d4f8c});
  pano('frente', 5.0, 5.95, 3.34, 3.46, -0.215, 'liso', 0x3a4a3a);

  // ---------- SECOND FLOOR ----------
  caja(0.4, 10.6, 4.4, 7.1, 0.7, D, 'concreto', 0x77705f);
  const colX = [0.05, 3.42, 6.93, 10.35];
  for (const x of colX) caja(x, x + 0.33, 4.4, 7.1, 0.1, 0.7, 'concreto', CONC);
  const escaleraF = (x) => {
    caja(x, x + 0.06, 4.42, 7.1, 0.0, 0.06, 'metal', BLANCO);
    caja(x + 0.38, x + 0.44, 4.42, 7.1, 0.0, 0.06, 'metal', BLANCO);
    for (let k = 0; k < 9; k++) caja(x + 0.06, x + 0.38, 4.62 + k * 0.29, 4.67 + k * 0.29, 0.01, 0.05, 'metal', BLANCO);
  };
  const escaleraL = (z) => {
    caja(0.05, 0.11, 4.42, 7.1, z, z + 0.06, 'metal', BLANCO);
    caja(0.05, 0.11, 4.42, 7.1, z + 0.34, z + 0.4, 'metal', BLANCO);
    for (let k = 0; k < 9; k++) caja(0.06, 0.1, 4.62 + k * 0.29, 4.67 + k * 0.29, z + 0.06, z + 0.34, 'metal', BLANCO);
  };
  for (let i = 0; i < 3; i++) {
    const a = colX[i] + 0.33, b = colX[i + 1];
    ventana('frente', a, b, 4.45, 7.05, 0.7, {vidrio: VID, marco: 0x6d675c, nx: 3});
    escaleraF(a + 0.03);
    escaleraF(b - 0.47);
    baranda('frente', a, b, 4.42, 0.05, {alto: 0.7, color: BLANCO, cada: 0.17});
  }
  // left side: five openings between piers
  const paso = (D - 0.1) / 5;
  for (let i = 0; i < 5; i++) {
    const z0 = 0.1 + i * paso, a = z0 + (i === 0 ? 0.33 : 0.5), b = z0 + paso;
    if (i > 0) caja(0.05, 0.4, 4.4, 7.1, z0, a, 'concreto', BEIGE);
    const c = i === 4 ? b - 0.5 : b;
    if (i === 4) caja(0.05, 0.4, 4.4, 7.1, c, D, 'concreto', BEIGE);
    ventana('izq', Math.max(a, 0.72), c, 4.45, 7.05, 0.4, {vidrio: VID, marco: 0x6d675c, nx: 2});
    escaleraL(a + 0.03);
    escaleraL(c - 0.43);
    baranda('izq', a, c, 4.42, 0.1, {alto: 0.7, color: BLANCO, cada: 0.18});
  }

  // ---------- THIRD FLOOR SLAB AND BRICK PARAPET ----------
  caja(0.03, W, 7.1, 7.32, -0.08, D, 'concreto', CONC);
  caja(0, W, 7.32, 8.7, -0.12, 0.08, 'ladrillo', LADF);
  caja(0, 0.17, 7.32, 8.7, 0.08, D, 'ladrillo', LADL);
  caja(10.53, W, 7.32, 8.7, 0.08, D, 'ladrillo', LADL);
  caja(0.17, 10.53, 7.32, 8.7, D - 0.17, D, 'ladrillo', LADL);
  // worn plaster patches on the front brick
  const parches = [[0.3, 0.5, 7.9, 8.2], [3.7, 1.5, 8.15, 8.5], [4.3, 0.9, 7.7, 8.0], [7.6, 1.1, 8.3, 8.62], [9.2, 0.8, 7.6, 7.9]];
  for (const q of parches) cuad([q[0], q[2], -0.135], [q[0] + q[1], q[2] + 0.06, -0.135], [q[0] + q[1] * 0.85, q[3], -0.135], [q[0] + 0.12, q[3] - 0.05, -0.135], 'liso', 0xb58266);

  // ---------- OPEN THIRD FLOOR ----------
  const zs = [0.08, 4, 8];
  for (const z of zs) for (let i = 0; i < 4; i++) {
    if (z < 1 && i === 1) continue;
    const x = i === 0 ? 0.03 : i === 3 ? 10.35 : colX[i];
    caja(x, x + 0.32, 7.32, 10.2, z, z + 0.32, 'concreto', CONC);
  }
  caja(0, W, 10.2, 10.5, 0.02, 0.38, 'concreto', CONC);
  caja(6.75, 7.45, 10.12, 10.52, -0.12, 0.5, 'concreto', 0xaaa296);
  caja(0.03, 10.67, 10.2, 10.5, 4, 4.3, 'concreto', CONC2);
  caja(0.03, 10.67, 10.2, 10.5, 8, 8.3, 'concreto', CONC2);
  for (let i = 0; i < 4; i++) {
    const x = i === 0 ? 0.03 : i === 3 ? 10.37 : colX[i];
    caja(x, x + 0.28, 10.2, 10.48, 0.38, 12, 'concreto', CONC2);
  }
  // reddish purlins over the uncovered left bay
  for (const z of [1.3, 2.5]) caja(0.2, 3.6, 10.3, 10.42, z, z + 0.1, 'metal', 0x9a5140);
  // light corrugated sheeting on the left side
  caja(0.1, 0.15, 8.7, 10.2, 0.4, 12, 'metal', 0xa9aca8);
  for (let k = 0; k < 9; k++) {
    caja(0.05, 0.1, 8.74 + k * 0.163, 8.82 + k * 0.163, 0.42, 4.2, 'metal', 0xc3c6c1);
    caja(0.05, 0.1, 8.74 + k * 0.163, 8.82 + k * 0.163, 5.0, 12, 'metal', 0xc3c6c1);
  }
  caja(0.05, 0.1, 8.7, 10.2, 4.3, 4.9, 'liso', 0xd6d8d4);

  // ---------- REAR ENCLOSED ROOM ----------
  caja(0.17, 10.53, 7.32, 10.5, 12, D - 0.17, 'concreto', 0xa79c8a);
  caja(0.05, 0.17, 8.7, 10.5, 12, D, 'concreto', 0xb3a893);
  for (let i = 0; i < 4; i++) {
    const z = 12.3 + i * 1.55;
    ventana('izq', z, z + 1.3, 8.8, 10.2, 0.05, {vidrio: 0x5f7f9f, marco: BLANCO, saliente: 0.04, nx: 2});
  }
  ventana('frente', 1.5, 3.5, 8.3, 9.8, 12, {vidrio: VID, marco: 0x77746c, nx: 2});
  caja(5, 6, 7.32, 9.5, 11.94, 12, 'metal', 0x5e5b55);

  // ---------- CORRUGATED ROOF ----------
  const lamina = (x0, x1, z0, z1, yA, yB, col) => {
    const n = Math.max(2, Math.round((x1 - x0) / 0.17)), s = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const u = i % 2 ? 0.04 : -0.04;
      cuad([x0 + i * s, yA + u, z0], [x0 + (i + 1) * s, yA - u, z0], [x0 + (i + 1) * s, yB - u, z1], [x0 + i * s, yB + u, z1], 'metal', col);
    }
  };
  // purlins supporting the sheets
  caja(2.4, 10.67, 10.5, 10.64, 4.05, 4.2, 'metal', 0x6e5a4c);
  caja(0.1, 10.67, 10.5, 10.76, 8.05, 8.2, 'metal', 0x6e5a4c);
  caja(0.1, 10.6, 10.5, 10.86, 12, 12.15, 'concreto', CONC2);
  // front row: staggered, broken edges
  lamina(3.5, 5.2, 0.05, 4.3, 10.54, 10.68, LAM);
  lamina(5.1, 6.9, -0.35, 4.3, 10.55, 10.7, 0x7b7c79);
  lamina(7.3, 9.0, -0.6, 4.3, 10.57, 10.7, 0x979892);
  lamina(8.9, 10.65, -0.25, 4.3, 10.58, 10.71, 0x82827e);
  // middle and rear rows
  lamina(2.4, 6.6, 4.0, 8.3, 10.68, 10.8, 0x7f807c);
  lamina(6.5, 10.65, 4.0, 8.3, 10.7, 10.82, 0x8f908b);
  lamina(0.1, 5.4, 8.0, 12.2, 10.8, 10.9, LAM);
  lamina(5.3, 10.65, 8.0, 12.2, 10.81, 10.91, 0x7b7c79);
  lamina(0.1, 10.6, 12.0, D - 0.05, 10.9, 10.54, 0x8a8a85);
  // loose sheets lifted over the front edge
  cuad([1.7, 11.0, -0.3], [3.9, 10.5, 0.1], [3.9, 10.55, 1.0], [1.8, 11.05, 0.7], 'metal', 0x74756f);
  cuad([2.1, 10.72, -0.1], [4.4, 10.5, 0.2], [4.4, 10.58, 1.4], [2.1, 10.8, 1.2], 'metal', 0x92938c);
  cuad([7.4, 10.55, -0.4], [9.1, 11.05, -0.5], [9.1, 11.1, 1.2], [7.4, 10.6, 1.2], 'metal', 0xa0a19a);
  cuad([9.0, 10.6, -0.2], [10.6, 10.9, -0.3], [10.6, 10.95, 1.5], [9.0, 10.64, 1.5], 'metal', 0x85867f);

  // exposed rebar above the columns
  for (const x of [0.06, 0.27, 6.98, 7.2]) for (const z of [0.1, 0.3])
    caja(x, x + 0.025, 10.4, z < 0.2 ? 11.7 : 11.45, z, z + 0.025, 'metal', 0x5a463c);

  // ---------- REAR FACADE (inferred) ----------
  rejilla(0.6, 10.1, 4.9, 6.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: 0x8c8474, saliente: 0, nx: 2});
  }, {margenX: 0.6, margenY: 0.1});
}
