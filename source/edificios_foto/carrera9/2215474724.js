export const medidas = { ancho: 16.7, fondo: 8.8, alto: 12.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAN = 0xb8a88a, TANB = 0xa99b80, BEIGE = 0xaaa28d, LAD = 0xa85f45, LAD2 = 0x96503a;
  const CEM = 0x9a9a92, GRIS = 0x77766a, OSC = 0x3b3d3c, VID = 0x4a5358, HUECO = 0x3a211b;
  const XM = 8.1, XR = 16.1, XG = 15.75, ZT = 0.3, ZC = 0.45, H = 10.7;

  // ---------- LEFT VOLUME: four storeys, plastered front ----------
  caja(0.5, XM, 0, 2.85, 0.8, 8.8, 'concreto', TANB);
  caja(0.5, XM - 0.12, 2.8, H, ZT, 8.8, 'concreto', TAN);
  // exposed brick party wall on the right, with concrete frame
  caja(XM - 0.12, XM, 2.8, H, ZT + 0.12, 8.8, 'ladrillo', LAD);
  caja(XM - 0.12, XM, 2.8, H, ZT, ZT + 0.12, 'concreto', TAN);
  for (const z of [1.5, 4.9, 8.35]) pano('der', z, z + 0.28, 3.2, H, XM + 0.012, 'concreto', CEM);
  for (const y of [5.5, 8.1]) pano('der', ZT + 0.12, 8.8, y, y + 0.2, XM + 0.016, 'concreto', CEM);
  // roof, parapet and stair box
  techo(0.5, XM, ZT, 8.8, H + 0.01, 'concreto', 0x85837c);
  caja(0.5, XM, H, H + 0.3, ZT, ZT + 0.15, 'concreto', TAN);
  caja(0.5, 0.65, H, H + 0.3, ZT + 0.15, 8.8, 'ladrillo', LAD);
  caja(XM - 0.15, XM, H, H + 0.3, ZT + 0.15, 8.8, 'ladrillo', LAD);
  caja(0.65, XM - 0.15, H, H + 0.3, 8.65, 8.8, 'ladrillo', LAD);
  caja(5.3, XM, H, 11.85, 3.7, 6.7, 'ladrillo', LAD);
  caja(5.2, XM + 0.08, 11.85, 11.95, 3.55, 6.85, 'metal', 0xc9c2a8);
  inclinado(5.2, XM + 0.08, 11.96, 3.55, 12.08, 6.85, 'metal', 0xc9c2a8);
  ventana('frente', 5.9, 6.7, 10.95, 11.6, 3.7, {vidrio: VID, marco: OSC});

  // upper windows: two per floor, with low mullioned strip
  for (let f = 0; f < 3; f++) {
    const y0 = 3.85 + f * 2.6, y1 = y0 + 1.45;
    const marco = f === 0 ? 0xc4c7c6 : 0x5b5f60;
    for (const [a, b] of [[1.3, 3.0], [4.7, 6.7]]) {
      ventana('frente', a, b, y0 + 0.4, y1, ZT, {vidrio: 0x7d8a92, marco, nx: 3, ny: 1, grosor: 0.05});
      ventana('frente', a, b, y0, y0 + 0.42, ZT, {vidrio: 0x66737a, marco, nx: 5, ny: 1, grosor: 0.05});
      caja(a - 0.08, b + 0.08, y0 - 0.08, y0, ZT - 0.08, ZT, 'concreto', 0x9d9078);
    }
    ventana('fondo', 1.6, 3.2, y0, y1, 8.8, {vidrio: VID, marco: 0x5b5f60, nx: 2});
    ventana('fondo', 5.0, 6.6, y0, y1, 8.8, {vidrio: VID, marco: 0x5b5f60, nx: 2});
  }

  // vertical bars on a front or right wall
  const barrasF = (a, b, y0, y1, z, n, c) => {
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, z - 0.1, z - 0.07, 'metal', c);
    }
  };
  // ground floor of the left volume
  const ZG = 0.8;
  caja(1.1, 2.5, 0, 2.5, ZG - 0.05, ZG, 'metal', 0x7b7d80);
  ventana('frente', 1.2, 1.75, 0.95, 2.4, ZG - 0.05, {vidrio: VID, marco: 0x7b7d80, saliente: 0.03});
  ventana('frente', 1.85, 2.4, 0.95, 2.4, ZG - 0.05, {vidrio: VID, marco: 0x7b7d80, saliente: 0.03});
  barrasF(1.2, 2.4, 0.95, 2.4, ZG, 10, 0x66686a);
  caja(2.85, 3.2, 1.2, 1.65, ZG - 0.1, ZG, 'metal', 0xa3a39c);
  ventana('frente', 3.8, 6.05, 0.95, 2.55, ZG, {vidrio: 0x5f6d75, marco: 0x66686a, nx: 4});
  caja(6.1, 7.2, 0, 2.15, ZG - 0.06, ZG, 'metal', 0x74757c);
  ventana('frente', 6.1, 7.2, 2.18, 2.55, ZG, {vidrio: VID, marco: OSC, nx: 4});
  pano('frente', 6.25, 7.05, 0.2, 0.9, ZG - 0.07, 'metal', 0x67686f);
  pano('frente', 6.25, 7.05, 1.05, 2.0, ZG - 0.07, 'metal', 0x67686f);

  // ---------- RIGHT VOLUME: corner house, ground floor ----------
  caja(XM, XG, 0, 2.85, ZC, 8.8, 'concreto', BEIGE);
  // overhanging concrete slab
  caja(XM, XR, 2.8, 3.15, 0, 8.8, 'concreto', CEM);
  techo(XM, XR, 0, 8.8, 3.16, 'concreto', 0x8d8b83);
  // corner pilaster
  caja(15.1, XG + 0.03, 0, 2.8, ZC - 0.04, 1.35, 'concreto', 0xa39b86);

  // entrance door
  caja(8.35, 9.4, 0, 2.7, ZC - 0.05, ZC, 'metal', GRIS);
  ventana('frente', 8.48, 9.27, 1.15, 2.6, ZC - 0.05, {vidrio: OSC, marco: GRIS, saliente: 0.03});
  barrasF(8.52, 9.23, 1.15, 2.6, ZC, 7, 0x858373);
  rejilla(8.48, 9.27, 0.12, 1.05, 3, 4, (a, b, c, d) => {
    caja(a, b, c, d, ZC - 0.075, ZC - 0.05, 'metal', 0x858373);
  }, {margenX: 0.03, margenY: 0.03});
  pano('frente', 9.55, 9.8, 2.35, 2.62, ZC - 0.012, 'liso', 0xb39a62);

  // utility meter cabinet with grille
  pano('frente', 10.15, 11.35, 0.95, 2.05, ZC - 0.012, 'liso', 0x55534b);
  rejilla(10.2, 11.3, 1.05, 1.95, 5, 2, (a, b, c, d) => {
    caja(a, b, c, d, ZC - 0.07, ZC, 'liso', 0xaaa99f);
  }, {margenX: 0.04, margenY: 0.07});
  for (const y of [0.92, 1.46, 2.02]) caja(10.12, 11.38, y, y + 0.05, ZC - 0.14, ZC, 'metal', OSC);
  for (const x of [10.12, 11.33]) caja(x, x + 0.05, 0.92, 2.07, ZC - 0.14, ZC, 'metal', OSC);
  barrasF(10.15, 11.35, 0.95, 2.05, ZC - 0.03, 8, OSC);

  // four-leaf garage gate
  caja(11.75, 15.05, 0, 2.75, ZC - 0.04, ZC, 'metal', 0x6d6c60);
  for (let i = 0; i < 4; i++) {
    const a = 11.8 + i * 0.8, b = a + 0.78, z = ZC - 0.04;
    caja(a, b, 0.05, 2.68, z - 0.03, z, 'metal', GRIS);
    ventana('frente', a + 0.09, b - 0.09, 1.0, 2.58, z - 0.03, {vidrio: OSC, marco: GRIS, saliente: 0.03, grosor: 0.05});
    for (let k = 0; k < 5; k++) {
      const x = a + 0.15 + k * 0.12;
      caja(x - 0.012, x + 0.012, 1.0, 2.58, z - 0.09, z - 0.06, 'metal', 0x858373);
    }
    for (const y of [1.12, 1.72, 1.86, 2.44])
      caja(a + 0.09, b - 0.09, y, y + 0.03, z - 0.095, z - 0.03, 'metal', 0x858373);
    rejilla(a + 0.16, b - 0.16, 0.2, 0.85, 2, 3, (p, q, c, d) => {
      caja(p, q, c, d, z - 0.055, z - 0.03, 'metal', 0x858373);
    }, {margenX: 0.03, margenY: 0.03});
  }

  // graffiti traces
  const trazo = (x, y, w, h) => pano('frente', x, x + w, y, y + h, ZC - 0.014, 'liso', 0x6d8794);
  for (const x of [10.75, 11.05, 11.35]) {
    trazo(x, 0.35, 0.03, 0.4); trazo(x, 0.72, 0.2, 0.03); trazo(x + 0.17, 0.35, 0.03, 0.4);
  }

  // side street windows with grilles
  for (const [a, b] of [[1.6, 3.5], [4.2, 5.9], [6.6, 8.2]]) {
    ventana('der', a, b, 1.1, 2.65, XG, {vidrio: OSC, marco: 0x6d6c60, nx: 3});
    const n = 13;
    for (let i = 0; i <= n; i++) {
      const z = a + (b - a) * i / n;
      caja(XG + 0.1, XG + 0.125, 1.05, 2.68, z - 0.012, z + 0.012, 'metal', 0x66655c);
    }
    for (const y of [1.05, 1.3, 2.4, 2.65]) caja(XG, XG + 0.13, y, y + 0.03, a, b, 'metal', 0x66655c);
    caja(XG, XG + 0.08, 0.98, 1.05, a - 0.05, b + 0.05, 'concreto', 0x979080);
  }
  for (let i = 0; i < 8; i++) {
    const z = 1.9 + i * 0.6, y = 0.4 + (i % 3) * 0.1;
    cuad([XG + 0.015, y, z], [XG + 0.015, y, z + 0.04], [XG + 0.015, y + 0.4, z + 0.24], [XG + 0.015, y + 0.4, z + 0.2],
      'liso', i % 3 ? 0x62626c : 0xd5d5d0);
  }

  // ---------- RIGHT VOLUME: unfinished second floor ----------
  const Y = 3.15, YP = 4.2, T = 0.18;
  caja(XM, 13.6, Y, YP, 0.03, 0.03 + T, 'ladrillo', LAD);          // low front wall
  caja(XM, 9.25, YP, 5.4, 0.03, 0.03 + T, 'ladrillo', LAD2);       // left stub
  caja(XM, 9.1, 5.4, 5.6, 0.03, 0.03 + T, 'ladrillo', LAD2);
  caja(13.6, XR - 0.02, Y, 5.95, 0.03, 0.03 + T, 'ladrillo', LAD); // corner pier, front
  caja(14.6, XR - 0.02, 5.95, 6.15, 0.03, 0.03 + T, 'ladrillo', LAD);
  const xi = XR - 0.02 - T, xo = XR - 0.02;
  caja(xi, xo, Y, 6.15, 0.03 + T, 1.35, 'ladrillo', LAD);          // corner pier, side
  caja(xi, xo, Y, 5.6, 1.35, 1.6, 'ladrillo', LAD);
  caja(xi, xo, Y, YP, 1.6, 8.8, 'ladrillo', LAD);                  // low side wall
  caja(xi, xo, YP, 5.75, 3.5, 5.2, 'ladrillo', LAD);
  caja(xi, xo, YP, 5.45, 5.2, 5.45, 'ladrillo', LAD2);
  caja(xi, xo, YP, 5.65, 6.5, 7.6, 'ladrillo', LAD);
  caja(xi, xo, YP, 5.5, 8.4, 8.8, 'ladrillo', LAD);
  caja(XM, xi, Y, 5.6, 8.8 - T, 8.8, 'ladrillo', LAD);             // rear wall

  // exposed hollow brick ends
  const hueco = (cara, a, b, y0, y1, p) => {
    pano(cara, a, b, y0, y1, p, 'liso', LAD2);
    rejilla(a, b, y0, y1, 2, 3, (c, d, e, f) =>
      pano(cara, c, d, e, f, p - 0.006, 'liso', HUECO), {margenX: 0.015, margenY: 0.012});
  };
  for (let i = 0; i < 5; i++) hueco('frente', 15.8, 16.02, 3.5 + i * 0.54, 3.74 + i * 0.54, 0.02);
  for (let i = 0; i < 5; i++) {
    hueco('frente', xi + 0.01, xo - 0.01, 4.24 + i * 0.3, 4.47 + i * 0.3, 3.49);
    if (i < 4) hueco('frente', xi + 0.01, xo - 0.01, 4.24 + i * 0.3, 4.47 + i * 0.3, 6.49);
  }
  for (let i = 0; i < 4; i++) pano('der', 0.05, 0.19, 4.26 + i * 0.3, 4.46 + i * 0.3, 9.26, 'liso', HUECO);

  // rough mortar patch on the front wall
  const zp = 0.018, MOR = 0xb0a287;
  cuad([11.5, 3.35, zp], [12.3, 3.2, zp], [12.4, 4.1, zp], [11.7, 3.85, zp], 'concreto', MOR);
  cuad([12.3, 3.2, zp], [13.0, 3.38, zp], [13.1, 4.18, zp], [12.4, 4.1, zp], 'concreto', MOR);
  cuad([13.0, 3.38, zp], [13.58, 3.45, zp], [13.58, 4.0, zp], [13.1, 4.18, zp], 'concreto', MOR);
  // pale patch on the corner pier side
  pano('der', 0.95, 1.32, 5.0, 5.9, xo + 0.01, 'concreto', 0xc0b5a2);

  // interior walls seen above the parapet
  caja(10.3, 10.5, Y, 5.75, 1.7, 3.0, 'ladrillo', LAD);
  caja(10.5, 12.7, Y, 5.6, 2.2, 2.35, 'concreto', TANB);
  caja(12.55, 12.7, Y, 5.6, 2.35, 5.0, 'concreto', 0x8e846f);
  caja(12.7, xi, 5.2, 5.45, 4.6, 4.85, 'concreto', CEM);
  caja(14.6, xi, Y, 5.2, 4.6, 4.75, 'concreto', BEIGE);
  caja(XM, 10.3, Y, 4.7, 2.8, 2.95, 'concreto', 0x9b9789);
  caja(12.7, xi, 5.45, 5.57, 4.6, 8.8, 'concreto', CEM);           // partial rear slab
  caja(9.45, 9.65, Y, 5.0, 2.6, 2.8, 'concreto', 0x7d7c76);

  // starter bars
  const varilla = (x, z, y0, y1, c) => caja(x - 0.012, x + 0.012, y0, y1, z - 0.012, z + 0.012, 'metal', c);
  for (const [x, z] of [[15.35, 0.1], [15.5, 0.14], [15.65, 0.1], [15.75, 0.14]]) varilla(x, z, 6.1, 7.3, 0x6b4a3b);
  varilla(14.0, 0.12, 5.9, 6.3, 0x3f8062);
  varilla(8.8, 0.12, 5.55, 6.1, 0x6f9a80);
  for (const z of [3.65, 4.9]) varilla(15.99, z, 5.7, 6.1, 0x78a68e);
  for (const z of [6.7, 6.95, 7.2]) varilla(15.99, z, 5.6, 6.2, 0x6b4a3b);
  for (const x of [11.0, 11.15, 11.3]) varilla(x, 2.28, 5.55, 6.3, 0x6b4a3b);

  // rear openings on the ground floor
  ventana('fondo', 9.6, 11.2, 1.1, 2.4, 8.8, {vidrio: VID, marco: GRIS, nx: 2});
  ventana('fondo', 12.8, 14.4, 1.1, 2.4, 8.8, {vidrio: VID, marco: GRIS, nx: 2});
}
