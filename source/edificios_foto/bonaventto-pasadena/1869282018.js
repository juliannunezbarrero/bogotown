export const medidas = { ancho: 9.9, fondo: 24.1, alto: 6.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e3da, SOFITO = 0xcfcac0, FASCIA = 0x5d352e, FASCIA2 = 0x40231f;
  const MADERA = 0x55291f, MADERA2 = 0x2c1512, LADRILLO = 0x8f4c38, GRIS = 0x827c76;
  const TEJA = 0x9c968c, TEJA2 = 0x77726a, MARCO = 0x4a2a22, VIDRIO = 0x8b979b;
  const X0 = 0.05, X1 = 9.88, XB = 3.0;
  const Y1 = 2.45, YS = 3.7, YF = 4.95, YT = 5.5, YC = 5.3;
  const ZB = 0.25, ZM = 1.15, ZR = 1.65, ZF = 7.68;
  const wo = { vidrio: VIDRIO, marco: MARCO };

  // horizontal soffit (undersides)
  const sofito = (a, b, z0, z1, y, color) =>
    cuad([a, y, z0], [b, y, z0], [b, y, z1], [a, y, z1], 'liso', color);
  // vertical boards on a front-facing plane
  const tablas = (a, b, y0, y1, z, n, hueco, color) => {
    const w = (b - a) / n;
    for (let i = 0; i < n; i++)
      pano('frente', a + i * w + hueco / 2, a + (i + 1) * w - hueco / 2, y0, y1, z, 'liso', color);
  };

  // ---------- GROUND FLOOR ----------
  caja(X0, X1, 0, Y1, 2.4, ZF, 'concreto', BLANCO);
  // garage under the projecting bay
  caja(X0, 2.8, 0, Y1, 0.9, 2.4, 'liso', MADERA2);
  caja(X0, 0.28, 0, Y1, 0.8, 0.9, 'ladrillo', LADRILLO);
  tablas(0.3, 2.78, 0.06, 2.36, 0.875, 18, 0.035, MADERA);
  pano('frente', 0.3, 2.78, 0.35, 0.45, 0.86, 'liso', MADERA);
  pano('frente', 0.3, 2.78, 1.95, 2.05, 0.86, 'liso', MADERA);
  // brick pier between garage and entrance
  caja(2.8, 3.28, 0, Y1, 0.8, 2.4, 'ladrillo', LADRILLO);
  // recessed entrance with timber gate
  pano('frente', 3.28, 4.55, 0, Y1, 2.38, 'liso', MADERA2);
  tablas(3.32, 4.51, 0.05, 2.38, 2.35, 9, 0.03, MADERA);
  // brick front with narrow window, then living-room window
  caja(4.55, 6.1, 0, Y1, 1.5, 2.4, 'ladrillo', LADRILLO);
  caja(6.1, X1, 0, Y1, 1.5, 2.4, 'concreto', BLANCO);
  ventana('frente', 4.72, 5.25, 0.9, 2.35, 1.5, wo);
  ventana('frente', 6.15, 9.6, 0.65, 2.35, 1.5, { vidrio: VIDRIO, marco: MARCO, nx: 4 });
  caja(6.1, 9.65, 0.55, 0.65, 1.4, 1.5, 'concreto', GRIS);

  // ---------- UPPER FLOOR ----------
  caja(X0, X1, Y1, YC, ZR, ZF, 'concreto', BLANCO);
  caja(X0, XB, Y1, YF, ZB, ZR, 'concreto', BLANCO);          // projecting bay
  caja(XB, X1, Y1, YS, ZM, ZR, 'concreto', BLANCO);          // parapet band
  caja(5.8, X1, YS, YF, ZM, ZR, 'concreto', BLANCO);         // right wall
  sofito(X0, XB, ZB, 2.4, Y1, SOFITO);
  sofito(XB, X1, ZM, 2.4, Y1, SOFITO);

  // recessed timber panel between the windows
  pano('frente', XB, 5.8, YS, YF, ZR - 0.01, 'liso', MADERA2);
  tablas(XB, 5.8, YS, YF, ZR - 0.03, 22, 0.02, MADERA);

  // left corner window
  ventana('frente', 1.65, 1.88, YS + 0.05, YF - 0.05, ZB, wo);
  ventana('frente', 1.88, 2.99, YS + 0.05, YF - 0.05, ZB, wo);
  ventana('der', ZB + 0.02, ZR - 0.06, YS + 0.05, YF - 0.05, XB, wo);
  // right corner window
  ventana('frente', 5.81, 7.8, YS + 0.05, YF - 0.05, ZM, wo);
  ventana('frente', 7.8, 8.23, YS + 0.05, YF - 0.05, ZM, wo);
  ventana('izq', ZM + 0.02, ZR - 0.06, YS + 0.05, YF - 0.05, 5.8, wo);

  // continuous grey sill
  caja(1.48, XB + 0.1, YS - 0.11, YS + 0.02, ZB - 0.12, ZB, 'concreto', GRIS);
  caja(XB, XB + 0.1, YS - 0.11, YS + 0.02, ZB, ZM, 'concreto', GRIS);
  caja(XB, 8.36, YS - 0.11, YS + 0.02, ZM - 0.12, ZM, 'concreto', GRIS);
  sofito(1.48, XB + 0.1, ZB - 0.12, ZB, YS - 0.11, GRIS);
  sofito(XB, 8.36, ZM - 0.12, ZM, YS - 0.11, GRIS);

  // number plate, vent, floodlights
  aviso('frente', 3.5, 3.78, 3.3, 3.42, ZM - 0.02, '104A-14', { fondo: 0x26332f, tinta: 0xf0f0e8 });
  caja(4.75, 4.85, 3.32, 3.4, ZM - 0.05, ZM, 'metal', 0x333333);
  caja(0.2, 0.42, 4.62, 4.76, ZB - 0.14, ZB, 'metal', 0x55575a);
  caja(9.35, 9.57, 4.68, 4.82, ZM - 0.14, ZM, 'metal', 0x55575a);
  // downpipes
  caja(0.07, 0.15, 0, YF, ZB - 0.08, ZB, 'liso', 0xdedbd2);
  caja(9.74, 9.82, Y1, YF, ZM - 0.08, ZM, 'liso', 0xdedbd2);
  caja(9.74, 9.82, 0, Y1, 1.42, 1.5, 'liso', 0xdedbd2);

  // ---------- BROWN FASCIA ----------
  const zfb = 0.03, zfm = 0.93, xfb = 3.1;
  caja(X0, xfb, YF, YT, zfb, zfb + 0.15, 'liso', FASCIA);
  caja(xfb - 0.15, xfb, YF, YT, zfb + 0.15, zfm + 0.15, 'liso', FASCIA);
  caja(xfb - 0.15, X1, YF, YT, zfm, zfm + 0.15, 'liso', FASCIA);
  caja(X0, xfb - 0.15, YF, YC, zfb + 0.15, ZR, 'concreto', SOFITO);
  caja(xfb - 0.15, X1, YF, YC, zfm + 0.15, ZR, 'concreto', SOFITO);
  sofito(X0, xfb, zfb, ZR, YF - 0.002, SOFITO);
  sofito(xfb, X1, zfm, ZR, YF - 0.002, SOFITO);
  for (let x = X0 + 0.14; x < xfb - 0.04; x += 0.14)
    pano('frente', x, x + 0.018, YF, YT - 0.05, zfb - 0.008, 'liso', FASCIA2);
  for (let x = xfb + 0.12; x < X1 - 0.04; x += 0.14)
    pano('frente', x, x + 0.018, YF, YT - 0.05, zfm - 0.008, 'liso', FASCIA2);
  for (let z = zfb + 0.13; z < zfm - 0.03; z += 0.14)
    pano('der', z, z + 0.018, YF, YT - 0.05, xfb + 0.008, 'liso', FASCIA2);
  // metal flashing along the top edge
  caja(X0, xfb, YT, YT + 0.03, zfb, zfb + 0.15, 'metal', 0x6d4a42);
  caja(xfb - 0.15, X1, YT, YT + 0.03, zfm, zfm + 0.15, 'metal', 0x6d4a42);

  // ---------- FRONT GABLED ROOF, corrugated sheets ----------
  const zc = 4.3, yc = 6.12, zi = 1.0, yi = 5.53;
  const ys = z => yi + (z - zi) * (yc - yi) / (zc - zi);
  inclinado(X0, X1, yi, zi, yc, zc, 'concreto', TEJA);
  inclinado(X0, xfb - 0.1, ys(0.15), 0.15, yi, zi, 'concreto', TEJA);
  inclinado(X0, X1, yc, zc, 5.5, ZF, 'concreto', TEJA);
  for (let x = X0 + 0.12; x < X1 - 0.12; x += 0.3) {
    inclinado(x, x + 0.08, yi + 0.018, zi, yc + 0.018, zc, 'concreto', TEJA2);
    inclinado(x, x + 0.08, yc + 0.018, zc, 5.518, ZF, 'concreto', TEJA2);
    // rounded tile ends peeping over the fascia
    caja(x - 0.07, x + 0.1, YT, 5.6, zi, zi + 0.2, 'concreto', TEJA);
  }
  caja(X0, X1, yc - 0.06, yc + 0.05, zc - 0.12, zc + 0.12, 'concreto', TEJA2);
  // gable ends and rear upstand
  for (const x of [X0, X1]) {
    cuad([x, YC, zi], [x, YC, zc], [x, yc, zc], [x, yi, zi], 'concreto', BLANCO);
    cuad([x, YC, zc], [x, YC, ZF], [x, 5.5, ZF], [x, yc, zc], 'concreto', BLANCO);
  }
  cuad([X0, YC, 0.15], [X0, YC, zi], [X0, yi, zi], [X0, ys(0.15), 0.15], 'concreto', BLANCO);
  pano('fondo', X0, X1, YC, 5.5, ZF, 'concreto', BLANCO);

  // chimney
  caja(7.5, 7.95, 5.6, 6.65, 3.2, 3.65, 'concreto', 0xd9d5cb);
  caja(7.43, 8.02, 6.65, 6.72, 3.13, 3.72, 'concreto', GRIS);
  caja(7.56, 7.89, 6.72, 6.85, 3.26, 3.59, 'metal', 0x6a6764);
  // satellite dish
  caja(7.1, 7.14, 5.7, 6.45, 3.0, 3.04, 'metal', 0x8a8a88);
  cuad([6.88, 6.4, 2.98], [7.12, 6.2, 2.94], [7.36, 6.46, 3.0], [7.12, 6.68, 3.08], 'metal', 0xc9c9c4);

  // ---------- MIDDLE WING ----------
  const zm1 = 15.75, xm = 4.12;
  caja(xm, X1, 0, 5.1, ZF, zm1, 'concreto', BLANCO);
  caja(3.12, xm, 0, 5.1, 9.42, zm1, 'concreto', BLANCO);
  inclinado(xm, X1, 5.45, ZF, 5.14, zm1, 'concreto', TEJA);
  const ym = 5.45 - 0.31 * (9.42 - ZF) / (zm1 - ZF);
  inclinado(3.12, xm, ym, 9.42, 5.14, zm1, 'concreto', TEJA);
  cuad([X1, 5.1, ZF], [X1, 5.1, zm1], [X1, 5.14, zm1], [X1, 5.45, ZF], 'concreto', BLANCO);
  cuad([xm, 5.1, ZF], [xm, 5.1, 9.42], [xm, ym, 9.42], [xm, 5.45, ZF], 'concreto', BLANCO);
  cuad([3.12, 5.1, 9.42], [3.12, 5.1, zm1], [3.12, 5.14, zm1], [3.12, ym, 9.42], 'concreto', BLANCO);
  pano('frente', 3.12, xm, 5.1, ym, 9.42, 'concreto', BLANCO);
  pano('fondo', 3.12, X1, 5.1, 5.14, zm1, 'concreto', BLANCO);
  for (let x = xm + 0.15; x < X1 - 0.12; x += 0.4)
    inclinado(x, x + 0.08, 5.468, ZF, 5.158, zm1, 'concreto', TEJA2);

  // ---------- REAR SERVICE WING, one storey ----------
  caja(6.65, X1, 0, 2.8, zm1, 24.05, 'concreto', BLANCO);
  caja(6.65, X1, 2.8, 2.95, zm1, 24.05, 'concreto', GRIS);
  techo(6.75, X1 - 0.1, zm1, 23.95, 2.96, 'concreto', TEJA);

  // ---------- PATIO AND REAR OPENINGS ----------
  ventana('fondo', 0.6, 2.0, 3.5, 4.7, ZF, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  ventana('fondo', 0.6, 2.6, 0.1, 2.2, ZF, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  for (const z of [10.2, 13.0]) {
    ventana('izq', z, z + 1.6, 3.5, 4.7, 3.12, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
    ventana('izq', z, z + 1.6, 0.9, 2.2, 3.12, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }
  ventana('fondo', 3.8, 5.6, 0.1, 2.2, zm1, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  ventana('fondo', 3.8, 5.6, 3.5, 4.7, zm1, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  ventana('fondo', 7.3, 8.9, 3.5, 4.7, zm1, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  ventana('izq', 17.0, 18.4, 1.0, 2.2, 6.65, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  ventana('izq', 21.2, 22.6, 1.0, 2.2, 6.65, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  pano('izq', 19.4, 20.3, 0.02, 2.1, 6.63, 'liso', MADERA);
  ventana('fondo', 7.6, 9.0, 1.0, 2.2, 24.03, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
}
