export const medidas = { ancho: 26.1, fondo: 12.1, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe8e8e5, W2 = 0xdadad6, SOF = 0xc9c9c5, ROOF = 0x34332f, EDGE = 0x252523;
  const BR = 0x5a4a3c, DK = 0x2b2b2b, GL = 0x3a444a, GD = 0x23292c, SILL = 0x85837d;
  const GREEN = 0x76b82a, DGREEN = 0x1f7a3c;
  const XS = 20.6;          // step between the left wing and the corner volume
  const XU = 25.5, XG = 24.9; // upper / ground wall planes on the right side
  const ZL = 0.5, ZLG = 1.0, ZR = 0, ZRG = 0.9;
  const YS = 2.8, YT = 6.9;

  // ---------- massing ----------
  caja(0, XS, 0, YS, ZLG, 12.1, 'liso', W);
  caja(XS, XG, 0, YS, ZRG, 12.1, 'liso', W);
  caja(0, XS, YS, YT, ZL, 12.1, 'liso', W);
  caja(XS, XU, YS, YT, ZR, 12.1, 'liso', W);

  // undersides of the overhanging upper floor
  cuad([0, YS, ZL], [XS, YS, ZL], [XS, YS, ZLG], [0, YS, ZLG], 'liso', SOF);
  cuad([XS, YS, ZR], [XU, YS, ZR], [XU, YS, ZLG], [XS, YS, ZLG], 'liso', SOF);
  cuad([XG, YS, ZR], [XU, YS, ZR], [XU, YS, 12.1], [XG, YS, 12.1], 'liso', SOF);

  // entrance step and plinths
  caja(0, XG, 0, 0.14, 0.15, ZLG, 'concreto', 0x8d8a83);
  caja(XG, 25.9, 0, 0.14, 0.15, 12.1, 'concreto', 0x8d8a83);

  // ---------- eaves: slanted soffit + deep white fascia ----------
  const YF = 6.25, YW = 5.95;
  caja(0, XS, YF, YT, -0.1, ZL, 'liso', W);
  caja(XS, 26.1, YF, YT, -0.7, ZR, 'liso', W);
  caja(XU, 26.1, YF, YT, ZR, 12.1, 'liso', W);
  cuad([0, YW, ZL], [XS, YW, ZL], [XS, YF, -0.1], [0, YF, -0.1], 'liso', W2);
  cuad([XS, YW, ZR], [XU, YW, ZR], [26.1, YF, -0.7], [XS, YF, -0.7], 'liso', W2);
  cuad([XU, YW, ZR], [XU, YW, 12.1], [26.1, YF, 12.1], [26.1, YF, -0.7], 'liso', W2);
  cuad([XS, YW, ZR], [XS, YF, -0.7], [XS, YF, ZR], [XS, 6.1, ZR], 'liso', W2);
  cuad([0, YW, ZL], [0, YF, -0.1], [0, YF, ZL], [0, 6.1, ZL], 'liso', W2);
  cuad([XU, YW, 12.1], [26.1, YF, 12.1], [XU, YF, 12.1], [XU, 6.1, 12.1], 'liso', W2);

  // dark roof edge
  caja(0, XS, YT, 7.02, -0.1, 12.1, 'liso', EDGE);
  caja(XS, 26.1, YT, 7.02, -0.7, 12.1, 'liso', EDGE);

  // low hipped roof
  const y0 = 7.02, y1 = 7.8, zr = 6.0;
  const a = 0.05, b = 26.05, f = -0.05, k = 12.05, ra = 5.5, rb = 20.6;
  cuad([a, y0, f], [b, y0, f], [rb, y1, zr], [ra, y1, zr], 'liso', ROOF);
  cuad([b, y0, k], [a, y0, k], [ra, y1, zr], [rb, y1, zr], 'liso', ROOF);
  cuad([b, y0, f], [b, y0, k], [rb, y1, zr + 0.02], [rb, y1, zr - 0.02], 'liso', ROOF);
  cuad([a, y0, k], [a, y0, f], [ra, y1, zr - 0.02], [ra, y1, zr + 0.02], 'liso', ROOF);

  // ---------- upper floor, main facade ----------
  const sillF = (x0, x1, y, z) => caja(x0, x1, y - 0.14, y, z - 0.16, z, 'concreto', SILL);
  ventana('frente', 3.2, 5.6, 4.1, 5.75, ZL, {vidrio: GL, marco: BR, nx: 2, ny: 1});
  sillF(3.1, 5.7, 4.1, ZL);
  ventana('frente', 9.4, 13.6, 4.0, 5.8, ZL, {vidrio: GL, marco: BR, nx: 4, ny: 1});
  sillF(9.3, 13.7, 4.0, ZL);
  // posters inside the middle window
  pano('frente', 10.6, 12.4, 4.2, 5.5, ZL - 0.045, 'liso', 0xb9b4ae);

  // tall window with brown slats on its upper half
  ventana('frente', 16.4, 20.2, 3.5, 5.88, ZL, {vidrio: GL, marco: BR, grosor: 0.1, nx: 4, ny: 2});
  sillF(16.3, 20.3, 3.5, ZL);
  for (let i = 0; i < 7; i++) {
    const y = 4.8 + i * 0.145;
    caja(16.5, 20.1, y, y + 0.06, ZL - 0.09, ZL, 'liso', 0x6d5947);
  }
  pano('frente', 17.4, 19.2, 3.65, 4.6, ZL - 0.045, 'liso', 0xc4bdb8);

  // ---------- wrap-around corner window ----------
  ventana('frente', 23.3, 25.42, 4.0, 5.72, ZR, {vidrio: 0x59636a, marco: BR, grosor: 0.09, nx: 2, ny: 1});
  ventana('der', 0.08, 3.8, 4.0, 5.72, XU, {vidrio: 0x59636a, marco: BR, grosor: 0.09, nx: 1, ny: 1});
  caja(25.4, 25.57, 4.0, 5.72, -0.07, 0.1, 'metal', BR);
  caja(23.15, 25.7, 3.84, 4.0, -0.2, 0, 'concreto', SILL);
  caja(XU, 25.7, 3.84, 4.0, 0, 3.95, 'concreto', SILL);
  // vinyl on the glass
  pano('frente', 23.5, 24.25, 4.12, 5.6, ZR - 0.045, 'liso', 0xb7b9ba);
  pano('der', 0.25, 3.3, 4.12, 5.6, XU + 0.045, 'liso', 0xb3b9bc);
  aviso('der', 0.55, 2.7, 4.2, 4.6, XU + 0.055, '321 347 2212', {fondo: 0xb3b9bc, tinta: 0x2d3338});
  cuad([XU + 0.056, 4.12, 2.75], [XU + 0.056, 4.12, 3.3], [XU + 0.056, 5.3, 3.3], [XU + 0.056, 4.5, 3.05], 'liso', 0x2f86c4);

  // ---------- upper floor, right side ----------
  ventana('der', 9.3, 11.5, 4.0, 5.55, XU, {vidrio: GL, marco: BR, nx: 2, ny: 1});
  caja(XU, 25.68, 3.86, 4.0, 9.2, 11.6, 'concreto', SILL);
  // small green plate under the blank wall
  aviso('der', 2.0, 2.75, 3.0, 3.3, XU + 0.03, 'CALLE', {fondo: 0x1d5b3a, tinta: 0xffffff});

  // ---------- ground floor, main facade ----------
  // corner shop: dark glazing with entrance
  ventana('frente', 20.8, 22.2, 0.14, 2.65, ZRG, {vidrio: GD, marco: DK, nx: 2, ny: 1});
  ventana('frente', 22.4, 24.6, 0.35, 2.65, ZRG, {vidrio: GD, marco: DK, nx: 3, ny: 1});
  pano('frente', 23.2, 23.75, 1.3, 2.1, ZRG - 0.05, 'liso', 0xcfd6d2);
  pano('frente', 20.95, 22.05, 2.25, 2.55, ZRG - 0.05, 'liso', DGREEN);

  // white grille doors
  for (let i = 0; i < 2; i++) {
    const x = 18.1 + i * 1.2;
    caja(x, x + 1.05, 0.14, 2.45, ZLG - 0.05, ZLG, 'metal', 0xd2d4d3);
    ventana('frente', x + 0.15, x + 0.9, 0.9, 2.3, ZLG - 0.05, {vidrio: 0x7d878b, marco: 0xe6e6e4, grosor: 0.05, saliente: 0.03, nx: 2, ny: 3});
  }
  // clinic front
  ventana('frente', 15.9, 17.7, 0.4, 2.45, ZLG, {vidrio: GL, marco: 0xb9bbba, nx: 2, ny: 1});
  pano('frente', 16.05, 16.7, 0.6, 2.2, ZLG - 0.05, 'liso', 0x4f9c98);
  ventana('frente', 13.9, 15.5, 0.14, 2.45, ZLG, {vidrio: GD, marco: 0xb9bbba, nx: 2, ny: 1});
  // pharmacy
  ventana('frente', 11.4, 13.4, 0.14, 2.45, ZLG, {vidrio: GD, marco: DK, nx: 2, ny: 1});
  ventana('frente', 8.4, 11.0, 0.4, 2.45, ZLG, {vidrio: GD, marco: DK, nx: 3, ny: 1});
  pano('frente', 12.0, 12.7, 1.1, 2.0, ZLG - 0.05, 'liso', DGREEN);
  // far left shops
  ventana('frente', 4.6, 7.6, 0.4, 2.45, ZLG, {vidrio: GD, marco: DK, nx: 3, ny: 1});
  ventana('frente', 0.7, 3.9, 0.14, 2.45, ZLG, {vidrio: GD, marco: DK, nx: 3, ny: 1});

  // ---------- signs ----------
  // light green band at the corner
  caja(20.75, 25.4, 2.75, 3.35, -0.14, 0, 'liso', GREEN);
  pano('frente', 24.2, 24.75, 2.9, 3.2, -0.15, 'liso', 0xd9efc0);
  caja(18.3, 20.45, 2.72, 3.3, ZL - 0.14, ZL, 'liso', GREEN);
  pano('frente', 19.8, 20.2, 2.86, 3.16, ZL - 0.15, 'liso', 0xd9efc0);
  // white clinic sign
  caja(14.3, 17.9, 2.65, 3.4, ZL - 0.14, ZL, 'liso', 0xf2f2f0);
  aviso('frente', 14.35, 17.85, 2.7, 3.35, ZL - 0.15, 'Dra. Ana Milena', {fondo: 0xf4f4f2, tinta: 0x2b2b2b});
  // pharmacy sign, green with yellow end
  caja(8.6, 13.4, 2.65, 3.3, ZL - 0.14, ZL, 'liso', DGREEN);
  aviso('frente', 9.9, 13.35, 2.7, 3.25, ZL - 0.15, 'DROGUERÍA', {fondo: DGREEN, tinta: 0xffffff});
  pano('frente', 8.65, 9.8, 2.7, 3.25, ZL - 0.15, 'liso', 0xe8c51c);
  // far left sign
  caja(4.4, 7.8, 2.65, 3.2, ZL - 0.12, ZL, 'liso', 0xe4e2dc);
  pano('frente', 4.5, 7.7, 2.72, 3.13, ZL - 0.13, 'liso', DGREEN);

  // ---------- ground floor, right side ----------
  ventana('der', 1.15, 3.7, 0.35, 2.65, XG, {vidrio: GD, marco: DK, nx: 2, ny: 1});
  ventana('der', 5.4, 8.0, 0.35, 2.65, XG, {vidrio: GD, marco: DK, nx: 2, ny: 1});
  ventana('der', 9.3, 11.5, 0.35, 2.65, XG, {vidrio: GD, marco: DK, nx: 2, ny: 1});
  // white downpipes, standing under the overhang
  caja(XG, 25.0, 0.14, YS, 0.92, 1.02, 'metal', 0xf0f0ee);
  caja(XG, 25.0, 0.14, YS, 8.6, 8.7, 'metal', 0xf0f0ee);
  caja(XG, 25.0, 0.14, YS, 11.85, 11.95, 'metal', 0xc9c9c6);

  // dark cable run down the corner volume
  caja(20.68, 20.72, 3.35, 6.25, -0.04, 0, 'metal', 0x2a2a2a);

  // ---------- back (inferred) ----------
  for (let i = 0; i < 5; i++) {
    const x = 2.2 + i * 4.8;
    ventana('fondo', x, x + 1.8, 4.1, 5.5, 12.1, {vidrio: GL, marco: BR, nx: 2, ny: 1});
  }
  caja(11.5, 12.5, 0, 2.2, 12.05, 12.1, 'metal', 0x6d6f70);
}
