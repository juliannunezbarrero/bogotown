export const medidas = { ancho: 28.1, fondo: 15.1, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xdcdee1, WH = 0xf4f4f2, GREEN = 0x5d8a43, DARK = 0x24211f;
  const GL = 0x39434b, RED = 0xb8242f, BROWN = 0x5a4d46, STEEL = 0xe4e6e8, ROOF = 0xa9a59d;
  const CREAM = 0xd9d3b4;

  // ---------- 1. HOUSE WITH GREEN FASCIA (left) ----------
  caja(2.7, 8, 0, 2.8, 3.9, 12, 'concreto', W);
  caja(2.7, 8, 2.8, 5.4, 3.4, 12, 'concreto', W);
  caja(2.62, 8.25, 5.38, 5.83, 3.12, 12.1, 'liso', GREEN);
  techo(2.7, 8.15, 3.2, 12, 5.84, 'concreto', ROOF);
  for (let i = 1; i < 19; i++) {
    const x = 2.62 + i * 0.296;
    pano('frente', x, x + 0.025, 5.4, 5.81, 3.11, 'liso', 0x456d31);
  }
  ventana('frente', 4.5, 7.6, 4.1, 5.25, 3.4, {vidrio: 0x59606a, marco: 0xd9dcdc, nx: 3});
  caja(4.4, 7.7, 4.0, 4.1, 3.3, 3.4, 'liso', GREEN);
  ventana('frente', 2.9, 3.85, 4.8, 5.22, 3.4, {vidrio: GL, marco: 0x6b665e});
  // ground floor: door, barred window, steps
  caja(2.8, 3.85, 0, 0.15, 3.5, 3.9, 'ladrillo', 0x9a4a38);
  pano('frente', 2.85, 3.8, 0.15, 2.45, 3.88, 'metal', 0x6a6038);
  for (let i = 0; i < 5; i++) pano('frente', 2.92 + i * 0.18, 2.96 + i * 0.18, 0.2, 2.4, 3.86, 'metal', 0x8d8250);
  ventana('frente', 4.7, 7.1, 0.9, 2.45, 3.9, {vidrio: 0x2f3638, marco: 0xd9dcdc, nx: 4});
  caja(4.6, 7.2, 0.8, 0.9, 3.78, 3.9, 'liso', GREEN);
  // left and rear
  ventana('izq', 5.5, 6.7, 4.2, 5.1, 2.7, {vidrio: GL, marco: WH, nx: 2});
  ventana('fondo', 3.6, 5.0, 4.1, 5.1, 12, {vidrio: GL, marco: WH, nx: 2});
  ventana('fondo', 5.8, 7.2, 4.1, 5.1, 12, {vidrio: GL, marco: WH, nx: 2});

  // ---------- 2. LOW REAR VOLUMES ----------
  caja(0.02, 2.75, 0, 3, 9.95, 14.95, 'concreto', W2);
  caja(2.7, 12.8, 0, 3, 11.9, 14.95, 'concreto', W2);
  techo(0.02, 12.8, 12.45, 14.95, 3.01, 'concreto', ROOF);
  ventana('fondo', 1.2, 2.6, 1.1, 2.3, 14.95, {vidrio: GL, marco: WH, nx: 2});
  ventana('fondo', 4.6, 6.2, 1.1, 2.3, 14.95, {vidrio: GL, marco: WH, nx: 2});
  ventana('fondo', 8.6, 10.2, 1.1, 2.3, 14.95, {vidrio: GL, marco: WH, nx: 2});
  ventana('frente', 0.7, 1.9, 1.1, 2.3, 9.95, {vidrio: GL, marco: WH, nx: 2});

  // ---------- 3. TERRACE BLOCK (behind Chef Life) ----------
  caja(8, 15, 0, 4.05, 3.5, 12.4, 'concreto', W);
  techo(8, 15, 3.6, 12.4, 4.06, 'concreto', ROOF);
  caja(8, 15, 4.05, 4.15, 3.45, 3.65, 'liso', 0xd2d3d3);
  baranda('frente', 8.05, 14.95, 4.15, 3.55, {alto: 0.8, color: STEEL, cada: 0.17});
  // vent with its small canopy
  ventana('frente', 12.05, 13.55, 3.2, 3.5, 3.5, {vidrio: DARK, marco: WH, nx: 7});
  inclinado(11.9, 13.7, 3.55, 3.15, 3.68, 3.5, 'metal', 0xdfe3da);
  // water tank on the terrace
  caja(12.2, 13.2, 4.05, 5.1, 10.2, 11.2, 'liso', 0x1d1e20);
  caja(12.4, 13.0, 5.1, 5.2, 10.4, 11.0, 'liso', 0x1d1e20);

  // ---------- 4. GABLED CORNER VOLUME ----------
  const ZF = 3.5, ZB = 14.65, XL = 15, XR = 27.5, XG = 27.05, XM = 21.25, YE = 5.6, YP = 6.85;
  caja(XL, XG, 0, 2.75, ZF, 12.4, 'concreto', W);
  caja(15.9, XG, 0, 2.75, 12.4, ZB, 'concreto', W);
  caja(XL, XR, 2.7, YE, ZF, 12.4, 'concreto', W);
  caja(15.9, XR, 2.7, YE, 12.4, ZB, 'concreto', W);
  // gable triangles
  cuad([XL, YE, ZF], [XM, YP, ZF], [XR, YE, ZF], [XM, YE, ZF], 'concreto', W);
  const yL = YE + (YP - YE) * (0.9 / (XM - XL));
  cuad([15.9, YE, ZB], [15.9, yL, ZB], [XM, YP, ZB], [XM, YE, ZB], 'concreto', W);
  cuad([XM, YE, ZB], [XM, YP, ZB], [XR, YE, ZB], [XM + 2, YE, ZB], 'concreto', W);
  cuad([XL, YE, 12.4], [15.9, YE, 12.4], [15.9, yL, 12.4], [XL, YE, 12.4], 'concreto', W);
  // roof planes
  const T = 0.2, ZO = 3.2;
  cuad([14.85, YE + T, ZO], [XM, YP + T, ZO], [XM, YP + T, 12.4], [14.85, YE + T, 12.4], 'concreto', ROOF);
  cuad([15.9, yL + T, 12.4], [XM, YP + T, 12.4], [XM, YP + T, ZB], [15.9, yL + T, ZB], 'concreto', ROOF);
  cuad([XM, YP + T, ZO], [27.65, YE + T, ZO], [27.65, YE + T, ZB], [XM, YP + T, ZB], 'concreto', ROOF);
  // white sloped fascia of the gable, with soffit
  const B = 0.17;
  cuad([14.85, YE - B, ZO], [XM, YP - B, ZO], [XM, YP + T, ZO], [14.85, YE + T, ZO], 'liso', WH);
  cuad([XM, YP - B, ZO], [27.65, YE - B, ZO], [27.65, YE + T, ZO], [XM, YP + T, ZO], 'liso', WH);
  cuad([14.85, YE - B, ZO], [XM, YP - B, ZO], [XM, YP - B, ZF], [14.85, YE - B, ZF], 'liso', W2);
  cuad([XM, YP - B, ZO], [27.65, YE - B, ZO], [27.65, YE - B, ZF], [XM, YP - B, ZF], 'liso', W2);
  cuad([15.9, yL - 0.05, ZB + 0.01], [XM, YP - 0.05, ZB + 0.01], [XM, YP + T, ZB + 0.01], [15.9, yL + T, ZB + 0.01], 'liso', WH);
  cuad([XM, YP - 0.05, ZB + 0.01], [XR, YE - 0.05, ZB + 0.01], [XR, YE + T, ZB + 0.01], [XM, YP + T, ZB + 0.01], 'liso', WH);
  // side eaves
  caja(27.4, 27.66, YE - B, YE + T, ZO, ZB, 'liso', WH);
  caja(14.85, 15.1, YE - B, YE + T, ZO, 12.4, 'liso', WH);
  for (let i = 1; i < 38; i++) pano('der', ZO + i * 0.3, ZO + i * 0.3 + 0.02, YE - B, YE + T - 0.06, 27.67, 'liso', 0xcfd1d3);
  pano('der', ZO, ZB, YE + T - 0.06, YE + T, 27.675, 'metal', 0xc3c6c9);

  // chimney
  caja(18.3, 19.05, 3.0, 7.3, 2.95, 3.55, 'concreto', W);
  caja(18.42, 18.93, 7.3, 7.42, 3.05, 3.45, 'liso', DARK);
  caja(18.2, 19.15, 7.42, 7.55, 2.88, 3.62, 'liso', 0x6c6a68);

  // upper windows, gable facade
  ventana('frente', 19.9, 23.2, 3.7, 5.2, ZF, {vidrio: 0x3a3533, marco: WH, nx: 3});
  aviso('frente', 21.03, 22.07, 4.2, 5.12, ZF - 0.09, 'Suprema', {fondo: RED, tinta: 0xffffff});
  ventana('frente', 23.9, 26.1, 4.0, 5.2, ZF, {vidrio: 0x7d868c, marco: WH, nx: 3});
  // left side, above the terrace
  ventana('izq', 4.3, 5.4, 4.45, 5.3, XL, {vidrio: 0x6b757c, marco: WH, nx: 2});
  ventana('izq', 6.0, 8.6, 4.45, 5.3, XL, {vidrio: 0x6b757c, marco: WH, nx: 3});
  // back
  ventana('fondo', 17.2, 18.8, 3.9, 5.1, ZB, {vidrio: GL, marco: WH, nx: 2});
  ventana('fondo', 20.5, 22.1, 3.9, 5.1, ZB, {vidrio: GL, marco: WH, nx: 2});
  ventana('fondo', 23.8, 25.4, 3.9, 5.1, ZB, {vidrio: GL, marco: WH, nx: 2});

  // ---------- 5. SUPREMA FACADE (right side), UPPER FLOOR ----------
  ventana('der', 4.3, 5.05, 3.95, 5.32, XR, {vidrio: 0x8d979d, marco: WH, ny: 2});
  ventana('der', 5.05, 7.4, 3.95, 5.32, XR, {vidrio: 0x3b2d28, marco: WH, nx: 3});
  aviso('der', 5.9, 6.6, 4.35, 4.82, XR + 0.08, 'LOCAL Y OFC', {fondo: 0xeeeeee, tinta: 0x222222});
  aviso('der', 6.12, 6.6, 4.02, 4.33, XR + 0.08, 'SE ARRIENDA', {fondo: 0xd98a62, tinta: 0x7a1c14});
  caja(XR, XR + 0.08, 3.52, 3.93, 4.28, 7.45, 'liso', WH);
  aviso('der', 4.33, 7.4, 3.58, 3.89, XR + 0.09, 'EL PAN MÁS RICO', {fondo: RED, tinta: 0xffffff});
  ventana('der', 9.2, 10.5, 4.6, 5.3, XR, {vidrio: 0x737b80, marco: WH, nx: 2});
  ventana('der', 11.1, 13.7, 4.05, 5.3, XR, {vidrio: 0x7d868b, marco: WH, nx: 4});
  aviso('der', 8.6, 11.2, 2.86, 3.5, XR + 0.03, 'Suprema', {fondo: W, tinta: 0xc41f2c});
  // chef mascot
  const disco = (z, y, rz, ry, x, col) => {
    const P = (k) => [x, y + ry * Math.sin(k * Math.PI / 6), z + rz * Math.cos(k * Math.PI / 6)];
    for (let k = 0; k < 12; k += 2) cuad([x, y, z], P(k), P(k + 1), P(k + 2), 'liso', col);
  };
  disco(9.62, 4.33, 0.24, 0.22, XR + 0.03, 0xd8c3a8);
  disco(9.95, 4.4, 0.25, 0.22, XR + 0.035, 0xe6d4bb);
  disco(10.2, 4.22, 0.22, 0.2, XR + 0.03, 0xd8c3a8);
  cuad([XR + 0.04, 3.95, 9.68], [XR + 0.04, 3.95, 10.18], [XR + 0.04, 4.35, 10.22], [XR + 0.04, 4.35, 9.62], 'liso', 0xe6d4bb);
  disco(9.94, 3.8, 0.4, 0.27, XR + 0.045, 0xc02530);
  disco(9.94, 3.72, 0.3, 0.23, XR + 0.055, 0xf5dcc6);
  pano('der', 9.8, 9.85, 3.72, 3.8, XR + 0.065, 'liso', DARK);
  pano('der', 10.03, 10.08, 3.72, 3.8, XR + 0.065, 'liso', DARK);
  pano('der', 9.86, 10.03, 3.58, 3.62, XR + 0.065, 'liso', RED);
  // security camera
  caja(XR, XR + 0.14, 3.3, 3.4, 3.8, 3.95, 'liso', WH);

  // ---------- 6. SUPREMA FACADE, GROUND FLOOR ----------
  caja(XG, XR, 0, 2.75, ZF, 4.0, 'concreto', W);
  const pier = (z0, z1) => {
    const xb = 27.48, xt = 27.2, y = 2.72;
    cuad([xb, 0, z0], [xb, 0, z1], [xt, y, z1], [xt, y, z0], 'concreto', W);
    cuad([XG, 0, z0], [xb, 0, z0], [xt, y, z0], [XG, y, z0], 'concreto', W2);
    cuad([XG, 0, z1], [xb, 0, z1], [xt, y, z1], [XG, y, z1], 'concreto', W2);
  };
  pier(7.95, 8.3); pier(9.65, 10.0); pier(14.3, 14.62);
  // left display window with posters
  ventana('der', 4.05, 4.95, 0.3, 2.65, XG, {vidrio: 0x59636a, marco: WH, ny: 2});
  aviso('der', 4.13, 4.87, 1.55, 2.6, XG + 0.09, 'Suprema', {fondo: 0xd9cf6a, tinta: 0xb8242f});
  aviso('der', 4.13, 4.6, 0.4, 1.42, XG + 0.09, 'PAN', {fondo: RED, tinta: 0xffffff});
  // entrance
  pano('der', 5.0, 6.5, 0.06, 2.65, XG + 0.02, 'vidrio', 0x1b1a1a);
  ventana('der', 6.5, 7.05, 0.06, 2.65, XG, {vidrio: 0x2d3336, marco: 0x3a3a3b});
  caja(XG, XG + 0.12, 0, 2.7, 4.95, 5.03, 'metal', WH);
  caja(XG, XG + 0.12, 2.62, 2.72, 4.95, 7.1, 'metal', WH);
  caja(XG, 27.48, 0, 0.08, 4.95, 7.1, 'concreto', 0x9c968d);
  // yellow poster window
  ventana('der', 7.1, 7.92, 0.3, 2.65, XG, {vidrio: 0x59636a, marco: WH, ny: 2});
  aviso('der', 7.16, 7.86, 1.5, 2.58, XG + 0.09, 'Suprema', {fondo: 0xc9c23f, tinta: 0x8a1f22});
  disco(7.51, 1.83, 0.24, 0.17, XG + 0.1, 0x4d6b2d);
  // barred door
  ventana('der', 8.4, 9.55, 0.05, 2.6, XG, {vidrio: 0x33383b, marco: WH});
  for (let i = 0; i < 6; i++) caja(XG, XG + 0.1, 0.05, 2.55, 8.52 + i * 0.17, 8.58 + i * 0.17, 'metal', WH);
  pano('der', 8.45, 9.5, 0.05, 0.6, XG + 0.08, 'metal', WH);
  aviso('der', 8.5, 9.45, 2.37, 2.55, XG + 0.12, 'Suprema', {fondo: RED, tinta: 0xffffff});
  // garage doors with transom
  ventana('der', 10.05, 14.25, 2.35, 2.68, XG, {vidrio: 0x3b4144, marco: WH, nx: 6});
  caja(XG, XG + 0.06, 0, 2.35, 10.05, 14.25, 'metal', 0xeef0f1);
  for (let i = 0; i < 4; i++) {
    const z = 10.05 + i * 1.05;
    pano('der', z + 0.43, z + 0.63, 0.45, 2.15, XG + 0.07, 'vidrio', 0x3b4144);
    pano('der', z, z + 0.025, 0.03, 2.33, XG + 0.07, 'liso', 0x9da1a4);
  }

  // ---------- 7. CHEF LIFE FRONT ----------
  // white fence and plinth by the garden
  caja(8.05, 10.5, 0, 0.7, 0.02, 0.22, 'concreto', 0xd6d6d3);
  baranda('frente', 8.1, 10.5, 0.7, 0.12, {alto: 1.75, color: STEEL, cada: 0.15});
  caja(8.05, 8.13, 0, 2.5, 0.08, 0.16, 'metal', STEEL);
  caja(8.05, 8.2, 0, 0.7, 0.2, 3.95, 'concreto', 0xd6d6d3);
  baranda('izq', 0.2, 3.5, 0.7, 8.12, {alto: 1.75, color: STEEL, cada: 0.17});
  // cream plinths
  caja(10.5, 13.0, 0, 0.7, 0.02, 0.22, 'concreto', CREAM);
  caja(15.7, 18.1, 0, 0.7, 0.02, 0.22, 'concreto', CREAM);
  // reddish canopy
  inclinado(9.7, 18.1, 2.62, 0.02, 2.95, ZF, 'metal', 0x9b5147);
  inclinado(9.7, 18.1, 2.56, 0.04, 2.89, ZF, 'metal', 0x6d5a50);
  caja(9.7, 18.1, 2.5, 2.63, 0.02, 0.12, 'metal', 0x8a453c);
  caja(9.7, 9.78, 2.5, 2.63, 0.02, ZF, 'metal', 0x8a453c);
  for (const x of [10.5, 12.95, 15.7, 18.02]) caja(x, x + 0.08, 0, 2.55, 0.06, 0.14, 'metal', DARK);
  for (const [a, b] of [[10.5, 13.0], [15.7, 18.1]]) {
    baranda('frente', a, b, 0.7, 0.1, {alto: 1.82, color: DARK, cada: 0.14});
    caja(a, b, 1.95, 2.0, 0.07, 0.13, 'metal', DARK);
  }
  baranda('izq', 0.15, 3.45, 0.02, 10.54, {alto: 2.5, color: DARK, cada: 0.2});
  // banners
  caja(10.58, 12.95, 0.72, 1.92, 0.03, 0.09, 'liso', 0x20202a);
  aviso('frente', 10.6, 12.05, 1.15, 1.88, 0.015, 'Chef Life', {fondo: 0x20202a, tinta: 0xc79a55});
  aviso('frente', 10.6, 12.05, 0.75, 1.13, 0.015, 'DOMICILIOS 312 456 92 25', {fondo: 0x20202a, tinta: 0xe4e0d8});
  aviso('frente', 12.08, 12.93, 1.6, 1.88, 0.015, 'DESAYUNO', {fondo: 0x20202a, tinta: 0xd08a3a});
  pano('frente', 12.15, 12.86, 1.15, 1.57, 0.015, 'liso', 0xa8763f);
  aviso('frente', 12.08, 12.93, 0.75, 1.1, 0.015, 'CALDOS - HUEVOS', {fondo: 0x20202a, tinta: 0xd08a3a});
  caja(15.78, 18.02, 0.72, 1.92, 0.03, 0.09, 'liso', 0x20202a);
  aviso('frente', 15.85, 16.6, 0.95, 1.88, 0.015, 'MENÚ', {fondo: 0x25332d, tinta: 0xeeeeee});
  aviso('frente', 16.65, 18.0, 0.75, 1.3, 0.015, 'Chef Life', {fondo: 0x20202a, tinta: 0xc79a55});
  pano('frente', 16.7, 17.9, 1.35, 1.85, 0.015, 'liso', 0x9b6236);
  // restaurant interior front
  ventana('frente', 11.0, 13.0, 0.5, 2.4, ZF, {vidrio: 0x2b2826, marco: 0x4b4039, nx: 3});
  ventana('frente', 13.3, 14.9, 0.05, 2.4, ZF, {vidrio: 0x1f1c1b, marco: 0x4b4039, nx: 2});
  ventana('frente', 15.5, 17.8, 0.5, 2.4, ZF, {vidrio: 0x2b2826, marco: 0x4b4039, nx: 3});
  // sign standing on the canopy
  caja(13.2, 14.95, 2.6, 3.9, 0.12, 0.24, 'metal', 0xc9cccd);
  aviso('frente', 13.25, 14.2, 2.72, 3.83, 0.11, 'Chef Life', {fondo: 0xf0f0ec, tinta: 0x222222});
  aviso('frente', 14.2, 14.9, 3.45, 3.83, 0.11, 'DOMICILIOS', {fondo: 0xf0f0ec, tinta: 0xb8242f});
  aviso('frente', 14.2, 14.9, 2.72, 3.42, 0.11, '312 456 92 25', {fondo: 0xf0f0ec, tinta: 0x2c4b86});

  // ---------- 8. SUPREMA TERRACE WITH BROWN AWNING ----------
  const xa = 18.1, xb = 27.4;
  caja(xa, xb, 0, 0.5, 0.02, 0.22, 'concreto', 0xe4e4e1);
  baranda('frente', xa, xb, 0.5, 0.12, {alto: 1.95, color: STEEL, cada: 0.15});
  baranda('der', 0.15, ZF, 0.02, 27.35, {alto: 2.43, color: STEEL, cada: 0.15});
  for (const x of [18.15, 20.45, 22.75, 25.05, 27.3]) caja(x, x + 0.08, 0, 2.6, 0.08, 0.16, 'metal', STEEL);
  // gently curved awning
  const pts = [[2.58, 0.05], [2.92, 1.1], [3.18, 2.3], [3.35, ZF]];
  for (let i = 0; i < 3; i++) {
    const [y0, z0] = pts[i], [y1, z1] = pts[i + 1];
    inclinado(xa, xb, y0, z0, y1, z1, 'liso', BROWN);
    for (const x of [xa, xb]) cuad([x, 2.52, z0], [x, 2.52, z1], [x, y1, z1], [x, y0, z0], 'liso', 0x4a3e38);
    for (let k = 1; k < 9; k++) {
      const x = xa + k * (xb - xa) / 9;
      inclinado(x, x + 0.05, y0 + 0.015, z0, y1 + 0.015, z1, 'metal', 0x857b74);
    }
  }
  caja(xa, xb, 2.46, 2.6, 0.04, 0.14, 'metal', 0x4a3e38);
  caja(27.32, 27.42, 2.44, 2.54, 0.05, ZF, 'metal', 0x4a3e38);
  // glazing under the awning
  ventana('frente', 18.7, 22.4, 0.4, 2.4, ZF, {vidrio: 0x3a3a44, marco: WH, nx: 4});
  ventana('frente', 22.8, 24.2, 0.05, 2.4, ZF, {vidrio: 0x2a2726, marco: WH, nx: 2});
  ventana('frente', 24.6, 26.7, 0.4, 2.4, ZF, {vidrio: 0x3a3a44, marco: WH, nx: 3});
}
