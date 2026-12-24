export const medidas = { ancho: 20.1, fondo: 39.7, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8a6a52, BRD = 0x6f5240, BE = 0xb5a289, DK = 0x4a332b, CO = 0x8d8c80;
  const NE = 0x1c1d1f, VI = 0x71808a, VO = 0x2b3336, WH = 0xd9d7d0, GR = 0x8b8a8c;
  const H = 15.6, HB = 14.8, S = 3.5, XL = 2.88, XR = 16.82, FH = 2.7, ZM = 22.5, ZB = 37;
  // The street front is oblique with respect to the lot
  const F = x => 0.393 * x + 0.15;
  const fq = (x0, x1, y0, y1, d, mat, col) =>
    cuad([x0, y0, F(x0) + d], [x1, y0, F(x1) + d], [x1, y1, F(x1) + d], [x0, y1, F(x0) + d], mat, col);
  const plano = (x0, x1, y, zb, d, mat, col) =>
    cuad([x0, y, F(x0) + d], [x1, y, F(x1) + d], [x1, y, zb], [x0, y, zb], mat, col);

  // ---------- MAIN VOLUMES ----------
  caja(2.9, 16.8, S, H - 0.5, 6.95, ZM, 'ladrillo', BE);
  caja(2.9, 16.8, S, HB - 0.4, ZM, ZB, 'ladrillo', BE);
  caja(2.9, 16.6, 0, S, 9.5, ZB, 'ladrillo', BR);
  plano(XL, XR, H - 0.5, 6.98, 0, 'concreto', 0x8f8c86);
  plano(XL, XR, S, 9.6, 0, 'liso', 0xc4c2bc);
  // parapets
  caja(2.9, 3.1, H - 0.6, H, 1.45, ZM, 'ladrillo', BR);
  caja(16.6, 16.8, H - 0.6, H, 6.95, ZM, 'ladrillo', BE);
  caja(2.9, 16.8, H - 0.9, H, ZM - 0.2, ZM, 'ladrillo', BE);
  caja(2.9, 3.1, HB - 0.5, HB, ZM, ZB, 'ladrillo', BE);
  caja(16.6, 16.8, HB - 0.5, HB, ZM, ZB, 'ladrillo', BE);
  caja(2.9, 16.8, HB - 0.5, HB, ZB - 0.2, ZB, 'ladrillo', BE);
  cuad([XL, H, F(XL)], [XR, H, F(XR)], [XR, H, F(XR) + 0.25], [XL, H, F(XL) + 0.25], 'concreto', 0xa39c90);

  // ---------- OBLIQUE FRONT, UPPER FLOORS ----------
  const L = [[4.92, 7.97], [9.15, 11.87]];
  fq(XL, L[0][0], S, H, 0, 'ladrillo', BR);
  fq(L[0][1], L[1][0], S, H, 0, 'ladrillo', BR);
  fq(L[1][1], XR, S, H, 0, 'ladrillo', BE);
  fq(XL, L[1][1], S, S + 0.24, -0.02, 'ladrillo', BRD);
  for (const [a, b] of L) {
    let prev = S;
    for (let k = 0; k < 4; k++) {
      const y0 = 4.35 + k * FH, y1 = y0 + 2.05, zp = F(b) + 0.1;
      fq(a, b, prev, y0, 0, 'ladrillo', BR);
      fq(a, b, y1, y1 + 0.2, -0.02, 'ladrillo', BRD);
      prev = y1;
      // triangular loggia
      pano('der', F(a), zp, y0, y1, a, 'liso', WH);
      pano('izq', F(b), zp, y0, y1, b, 'liso', WH);
      plano(a, b, y0, zp, 0, 'concreto', 0x9a958c);
      plano(a, b, y1, zp, 0, 'liso', WH);
      ventana('frente', a, b, y0, y1, zp, { vidrio: VI, marco: NE, nx: 2, ny: 1 });
      // glass balustrade
      fq(a, b, y0 + 0.04, y0 + 0.95, 0.04, 'vidrio', 0xa9b8bd);
      fq(a, b, y0 + 0.95, y0 + 1.0, 0.03, 'metal', 0x44474a);
    }
    fq(a, b, prev, H, 0, 'ladrillo', BR);
  }
  // small windows in the light brick
  for (let k = 0; k < 4; k++) {
    const y0 = 5.25 + k * FH;
    fq(14.55, 15.32, y0, y0 + 0.8, -0.03, 'metal', NE);
    fq(14.61, 14.91, y0 + 0.06, y0 + 0.74, -0.05, 'vidrio', 0x4c565c);
    fq(14.96, 15.26, y0 + 0.06, y0 + 0.74, -0.05, 'vidrio', 0x4c565c);
  }

  // ---------- GROUND FLOOR FRONT ----------
  const g = 1.0;
  pano('izq', F(2.9) + g, 9.5, 0, S, 2.9, 'ladrillo', BR);
  fq(2.9, 3.9, 0, S, g, 'ladrillo', BR);
  fq(3.9, 9.3, 0, 1.0, g, 'ladrillo', 0x9a7c60);
  fq(3.9, 9.3, 1.0, 1.08, g - 0.03, 'ladrillo', BRD);
  fq(3.9, 9.3, 1.08, S, g + 0.05, 'vidrio', VO);
  fq(3.9, 9.3, 1.08, 1.15, g, 'metal', NE);
  fq(3.9, 9.3, S - 0.1, S, g, 'metal', NE);
  for (let i = 0; i <= 3; i++) {
    const x = 3.9 + i * (5.33 / 3);
    fq(x, x + 0.07, 1.08, S, g, 'metal', NE);
  }
  fq(9.3, 10.4, 0, S, g - 0.05, 'ladrillo', BR);
  // recessed entrance
  pano('der', F(10.4) + g - 0.05, 7.6, 0, S, 10.4, 'ladrillo', BR);
  pano('izq', 6.6, 7.6, 0, 1.2, 13.6, 'ladrillo', 0x9a7c60);
  ventana('izq', 6.6, 7.6, 1.2, S, 13.6, { vidrio: VO, marco: NE });
  pano('frente', 10.4, 13.6, 0, S, 7.62, 'liso', 0x2a2b2c);
  ventana('frente', 10.4, 13.6, 0.05, 3.4, 7.6, { vidrio: VO, marco: NE, nx: 3 });
  caja(11.95, 12.0, 0.9, 1.5, 7.48, 7.6, 'metal', 0xb5b5b5);
  // sign wall and corner pillar
  caja(13.6, 15.8, 0, 1.2, 6.6, 6.9, 'ladrillo', 0x9a7c60);
  ventana('frente', 13.6, 15.8, 1.2, S, 6.75, { vidrio: VO, marco: NE, nx: 2 });
  aviso('frente', 13.8, 15.0, 0.55, 0.95, 6.57, 'studio', { fondo: 0x9a7c60, tinta: 0x24211e });
  aviso('frente', 15.05, 15.45, 0.55, 1.12, 6.57, '9', { fondo: 0xa9bf4a, tinta: 0x24211e });
  caja(15.8, 16.6, 0, S, 6.8, 7.6, 'ladrillo', BR);
  // right side of the ground floor
  pano('der', 7.6, 9.5, 0, 1.2, 16.6, 'ladrillo', 0x9a7c60);
  ventana('der', 7.6, 12.0, 1.2, 3.45, 16.62, { vidrio: VO, marco: NE, nx: 3 });

  // ---------- SIDE WALL FINISHES ----------
  pano('der', F(XR), 12.2, S, H, XR, 'ladrillo', BE);
  pano('der', 12.2, 17.6, S, H, XR, 'ladrillo', 0x92745c);
  pano('izq', F(XL), 9, S, H, XL, 'ladrillo', BR);
  pano('izq', 9, 14, S, H, XL, 'ladrillo', BE);
  // projecting dark bodies
  caja(16.6, 17.3, S, H + 0.2, 19, ZM, 'ladrillo', DK);
  caja(16.6, 17.05, S, HB + 0.05, 27.5, 31, 'ladrillo', DK);
  caja(2.65, 3.1, 0, H + 0.05, 14, 19, 'ladrillo', DK);
  caja(2.65, 3.1, 0, HB + 0.05, 26, 30, 'ladrillo', DK);
  pano('der', 31, ZB, S, HB, XR, 'ladrillo', 0x92745c);

  // large window: transom below, narrow casement and fixed pane above
  const grande = (c, a, b, y0, y1, p) => {
    const o = { vidrio: VI, marco: NE, grosor: 0.05 };
    const m = a + (b - a) * 0.27, t = y0 + (y1 - y0) * 0.3;
    ventana(c, a, b, y0, t, p, o);
    ventana(c, a, m, t, y1, p, o);
    ventana(c, m, b, t, y1, p, o);
  };
  const chica = (c, a, b, y0, y1, p) =>
    ventana(c, a, b, y0, y1, p, { vidrio: 0x56636b, marco: NE, grosor: 0.05, nx: 2 });

  for (let k = 0; k < 4; k++) {
    const y = 4.5 + k * FH, t = y + 1.85;
    // right side
    grande('der', 9.5, 11.45, y, t, XR);
    grande('der', 12.55, 14.85, y - 0.05, t, XR);
    chica('der', 16.0, 16.95, y + 0.45, t, XR);
    if (k > 0) caja(16.8, 16.86, y - 0.3, y - 0.08, 16.1, 16.6, 'metal', NE);
    chica('der', 20.0, 21.6, y + 0.55, t - 0.1, 17.3);
    chica('der', 23.1, 23.9, y + 0.4, t, 16.8);
    grande('der', 25.3, 26.9, y, t, 16.8);
    grande('der', 28.3, 30.1, y, t, 17.05);
    chica('der', 31.7, 32.5, y + 0.4, t, XR);
    chica('der', 33.3, 34.1, y + 0.4, t, XR);
    grande('der', 34.8, 36.4, y, t, XR);
    // left side
    chica('izq', 8.0, 8.65, y + 0.75, y + 1.5, XL);
    chica('izq', 9.6, 10.6, y + 0.45, t, XL);
    grande('izq', 11.0, 12.9, y, t, XL);
    grande('izq', 14.6, 16.0, y, t, 2.65);
    grande('izq', 17.0, 18.4, y, t, 2.65);
    chica('izq', 19.8, 20.8, y + 0.3, t, 2.9);
    grande('izq', 21.6, 23.2, y, t, 2.9);
    chica('izq', 24.2, 25.2, y + 0.3, t, 2.9);
    grande('izq', 27.2, 28.8, y, t, 2.65);
    chica('izq', 31.0, 32.0, y + 0.3, t, 2.9);
    grande('izq', 33.4, 35.2, y, t, 2.9);
    // back
    for (const x of [4.0, 7.4, 10.8, 14.0]) grande('fondo', x, x + 1.9, y, t, ZB);
  }

  // ---------- STAIR TOWER ----------
  caja(12.5, 16.8, H - 0.5, H + 1.9, 17.6, 21.2, 'ladrillo', DK);
  caja(12.3, 17.1, H + 1.9, H + 2.1, 17.4, 21.4, 'metal', 0x3b2b26);
  caja(14.3, 16.6, H - 0.5, H + 0.9, 15.7, 17.6, 'ladrillo', DK);
  ventana('der', 17.62, 18.98, 4.2, H + 1.6, XR, { vidrio: 0x7d8c93, marco: NE, nx: 1, ny: 10 });
  caja(5, 7.5, H - 0.5, H + 0.4, 14, 17, 'concreto', 0x99958c);

  // ---------- RIGHT PODIUM, TERRACE, GARAGE ----------
  caja(16.6, 19.65, 0, 3.4, 13.4, 39.5, 'concreto', 0x34332f);
  caja(16.6, 19.65, 3.4, 4.2, 12.2, 39.5, 'concreto', 0xa09a8e);
  pano('frente', 16.6, 19.65, 3.4, 5.2, 12.18, 'ladrillo', BE);
  caja(16.82, 19.65, 4.2, 5.2, 12.2, 12.4, 'ladrillo', BE);
  caja(19.6, 19.86, 0, 5.2, 12.2, 16, 'ladrillo', BE);
  caja(19.6, 19.86, 0, 6.3, 16, 39.5, 'ladrillo', BE);
  caja(19.66, 19.89, 0, 4.4, 8.0, 39.5, 'concreto', CO);
  baranda('frente', 16.85, 19.6, 5.2, 12.3, { alto: 0.8, color: 0x9a9c9c, vidrio: 0x8f9a9c });
  // vehicle gate
  caja(16.62, 16.74, 0, 3.4, 12.25, 12.35, 'metal', GR);
  caja(19.54, 19.66, 0, 3.4, 12.25, 12.35, 'metal', GR);
  for (let i = 0; i < 10; i++)
    caja(16.7, 19.6, 0.12 + i * 0.25, 0.29 + i * 0.25, 12.26, 12.33, 'metal', GR);
  // wooden pergola
  for (const z of [13.4, 15.9, 18.4]) {
    caja(19.42, 19.56, 4.2, 6.8, z, z + 0.14, 'liso', 0x7a4d2b);
    caja(16.8, 19.8, 6.8, 6.95, z, z + 0.14, 'liso', 0x8a5a33);
  }
  caja(16.8, 19.85, 6.95, 7.03, 13.1, 18.8, 'metal', 0x6b5343);
  for (let i = 0; i < 8; i++)
    caja(16.95 + i * 0.38, 17.03 + i * 0.38, 6.86, 6.95, 13.1, 18.8, 'liso', 0x8a5a33);

  // ---------- LEFT PASSAGE ----------
  caja(0.22, 0.44, 0, 3.9, 1.0, 39.5, 'concreto', CO);
  caja(0.42, 2.9, 0, 3.2, 13, 39.5, 'concreto', 0x6d675f);
  pano('frente', 0.44, 2.65, 0, 2.7, 12.98, 'liso', 0x34302d);
  caja(0.42, 0.54, 0, 2.7, 2.4, 2.5, 'metal', GR);
  caja(2.8, 2.92, 0, 2.7, 2.4, 2.5, 'metal', GR);
  for (let i = 0; i < 10; i++)
    caja(0.5, 2.86, 0.12 + i * 0.25, 0.29 + i * 0.25, 2.41, 2.48, 'metal', GR);

  // ---------- LOW REAR BODY ----------
  caja(2.9, 16.6, 0, 3.4, ZB, 39.5, 'ladrillo', BE);
  for (let i = 0; i < 4; i++)
    ventana('fondo', 3.8 + i * 3.2, 5.8 + i * 3.2, 0.9, 2.6, 39.5, { vidrio: VI, marco: NE, nx: 2 });
}
