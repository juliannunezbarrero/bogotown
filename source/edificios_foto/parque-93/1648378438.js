export const medidas = { ancho: 36.8, fondo: 34.2, alto: 25.4 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb87a50, BR2 = 0xc48c66, BRD = 0xa0633f, SOF = 0x8f4d32;
  const GL = 0x6f7f88, GLD = 0x2c3236, GLC = 0xa9b8bf, MR = 0x3b332c, BRZ = 0x7a6248;
  const RAIL = 0x39434a, RG = 0x9fb4bb, CON = 0x9a968c, ROOF = 0x8b8780;
  const B0 = 3.7, H = 3.2, W = 33.6, F = 0.15, ZB = 33.9, TOP = B0 + 6 * H;
  const b = k => B0 + H * k;

  // ---------- MASSING ----------
  caja(19.8, W, 0, b(5), F, ZB, 'ladrillo', BR);
  caja(9, 19.8, 0, b(5), 2.6, ZB, 'ladrillo', BR);
  // top storey, set back from the balcony side
  caja(19.8, 32.2, b(5), TOP, F, ZB, 'ladrillo', BR);
  caja(9, 19.8, b(5), TOP, 2.6, ZB, 'ladrillo', BR);
  techo(32.2, W, F, ZB, b(5) + 0.02, 'concreto', ROOF);
  // low wing on the left
  caja(0.1, 9, 0, 5.4, 2.35, ZB, 'ladrillo', BR);
  caja(5, 9, 3.3, 5.4, 0.95, 2.35, 'ladrillo', BR);
  caja(5.1, 5.6, 0, 3.3, 1.1, 2.35, 'concreto', CON);
  caja(8.5, 9, 0, 3.3, 1.1, 2.35, 'concreto', CON);

  // ---------- ROOFS ----------
  techo(9, 32.2, 2.6, ZB, TOP + 0.02, 'concreto', ROOF);
  techo(19.8, 32.2, F, 2.6, TOP + 0.02, 'concreto', ROOF);
  const P = TOP + 0.8;
  caja(19.8, 32.2, TOP, P, F, F + 0.25, 'ladrillo', BR);
  caja(19.8, 20.05, TOP, P, F + 0.25, 2.6, 'ladrillo', BR);
  caja(9, 20.05, TOP, P, 2.6, 2.85, 'ladrillo', BR);
  caja(9, 32.2, TOP, P, ZB - 0.25, ZB, 'ladrillo', BR);
  caja(9, 9.25, TOP, P, 2.85, ZB - 0.25, 'ladrillo', BR);
  caja(31.95, 32.2, TOP, P, F + 0.25, ZB - 0.25, 'ladrillo', BR);
  caja(19, 27, TOP, 25.2, 14, 20.5, 'ladrillo', BRD);
  techo(19, 27, 14, 20.5, 25.22, 'concreto', ROOF);
  caja(29, 30, TOP, 24.8, 16, 17, 'ladrillo', BRD);
  caja(13, 14, TOP, 24.7, 24, 25.2, 'ladrillo', BRD);
  techo(0.1, 9, 2.35, ZB, 5.42, 'concreto', ROOF);
  techo(5, 9, 0.95, 2.35, 5.42, 'concreto', ROOF);
  caja(0.1, 5, 5.4, 6, 2.35, 2.6, 'ladrillo', BR);
  caja(5, 9, 5.4, 6, 0.95, 1.2, 'ladrillo', BR);
  caja(0.1, 0.35, 5.4, 6, 2.6, ZB, 'ladrillo', BR);
  caja(0.35, 9, 5.4, 6, ZB - 0.25, ZB, 'ladrillo', BR);
  // sloped skylight on the low wing
  inclinado(5.4, 8.6, 5.4, 3.2, 7.4, 5.4, 'vidrio', GL);
  caja(5.4, 8.6, 5.4, 7.4, 5.4, 5.65, 'ladrillo', BR);
  cuad([5.4, 5.4, 3.2], [5.4, 7.4, 5.4], [5.4, 5.4, 5.4], [5.4, 5.4, 5.4], 'ladrillo', BR);
  cuad([8.6, 5.4, 3.2], [8.6, 7.4, 5.4], [8.6, 5.4, 5.4], [8.6, 5.4, 5.4], 'ladrillo', BR);

  // ---------- FRONT FACADE (window wall) ----------
  for (let k = 0; k < 6; k++) {
    const y = b(k), s = y + 1.2, h = y + 3.05, last = k === 5;
    ventana('frente', 20.4, 23.4, s, h, F, {vidrio: GL, marco: MR, nx: k % 2 ? 2 : 1});
    ventana('frente', 24.5, 25.7, s + 0.2, h, F, {vidrio: GL, marco: MR, nx: k ? 1 : 2, ny: k ? 1 : 2});
    ventana('frente', 26.7, 28.9, y + 0.8, h, F, {vidrio: GL, marco: MR, nx: 2, ny: 2});
    baranda('frente', 26.6, 29, y + 0.8, F - 0.08, {alto: 0.9, color: RAIL, cada: 0.2});
    caja(26.5, 29.1, y + 0.7, y + 0.8, F - 0.14, F, 'ladrillo', BRD);
    ventana('frente', 30.3, last ? 31.8 : 33, s, h, F, {vidrio: GL, marco: MR, nx: 2});
    caja(20.3, 23.5, s - 0.12, s, F - 0.1, F, 'ladrillo', BRD);
    caja(30.2, last ? 31.9 : 33.1, s - 0.12, s, F - 0.1, F, 'ladrillo', BRD);

    // left part: brick bay between two balconies
    caja(11.6, 14.8, y, y + H, 0.95, 2.6, 'ladrillo', BR);
    ventana('frente', 12, 14.4, s, h, 0.95, {vidrio: GL, marco: MR, nx: 2});
    caja(14.8, 19.8, y, y + 1.0, 0.95, 2.6, 'ladrillo', BR2);
    caja(14.8, 19.8, y - 0.04, y, 0.95, 2.6, 'liso', SOF);
    baranda('frente', 14.85, 19.75, y + 1.0, 1.05, {alto: 0.55, color: RAIL, vidrio: RG});
    ventana('frente', 15.2, 19.3, y + 1.0, h, 2.6, {vidrio: GLD, marco: MR, nx: 4});
    caja(9, 11.6, y, y + 1.0, 0.95, 2.6, 'ladrillo', BR2);
    caja(9, 11.6, y - 0.04, y, 0.95, 2.6, 'liso', SOF);
    baranda('frente', 9.05, 11.55, y + 1.0, 1.05, {alto: 0.55, color: RAIL, vidrio: RG});
    ventana('frente', 9.3, 11.3, y + 1.0, h, 2.6, {vidrio: GLD, marco: MR, nx: 2});
  }
  caja(11.6, 14.8, TOP, P, 0.95, 2.6, 'ladrillo', BR);
  techo(11.6, 14.8, 0.95, 2.6, P + 0.02, 'concreto', ROOF);
  // roof slab over the two top balconies
  caja(14.8, 19.8, TOP, TOP + 0.5, 0.95, 2.6, 'ladrillo', BR);
  caja(9, 11.6, TOP, TOP + 0.5, 0.95, 2.6, 'ladrillo', BR);

  // front ground floor
  ventana('frente', 20.2, 23.6, 0.35, 3.5, F, {vidrio: GLD, marco: MR, nx: 3});
  ventana('frente', 24.7, 28.3, 0.35, 3.5, F, {vidrio: GLD, marco: MR, nx: 3, ny: 2});
  ventana('frente', 30, 32.9, 0.8, 3.5, F, {vidrio: GLD, marco: BRZ, nx: 1, ny: 5});
  caja(19.8, W, 3.62, 3.72, F - 0.05, F, 'ladrillo', BRD);
  ventana('frente', 15.2, 19.3, 0.2, 3.3, 2.6, {vidrio: GLD, marco: MR, nx: 4, ny: 2});
  ventana('frente', 9.3, 14.4, 0.4, 3.3, 2.6, {vidrio: GLD, marco: MR, nx: 5, ny: 2});
  caja(14.5, 15, 0, B0, 1, 2.6, 'ladrillo', BR);
  caja(11.6, 12, 0, B0, 1, 1.4, 'concreto', CON);
  ventana('frente', 5.7, 8.4, 0.6, 3.2, 2.35, {vidrio: GLD, marco: MR, nx: 3, ny: 2});
  ventana('frente', 0.8, 4.7, 0.9, 3.2, 2.35, {vidrio: GLD, marco: MR, nx: 4, ny: 3});

  // ---------- RIGHT FACADE (balconies, central pier, entrance) ----------
  const X = 35.85;
  // central pier
  caja(W, 35.6, B0, b(5) + 1.5, 17.5, 18.6, 'ladrillo', BR2);
  caja(32.2, 35.6, b(5) + 1.5, P - 0.2, 17.5, 18.6, 'ladrillo', BR2);
  caja(32.2, W, b(5), b(5) + 1.5, 17.5, 18.6, 'ladrillo', BR2);

  for (let k = 0; k < 6; k++) {
    const y = b(k), t = y + 1.1, n = y + H, alt = k % 2 === 1;
    const top = k === 5;
    // balcony extents alternate floor by floor
    const l1 = k === 0 ? 17.5 : (alt && k > 1 || k === 2 || k === 4 ? (k === 2 || k === 4 ? 16.9 : 17.5) : 17.5);
    const r0 = k === 0 ? 18.6 : (alt ? 19.3 : 18.6);
    const r1 = alt || k === 0 ? 27.4 : 26.6;
    const l0 = alt || k === 0 ? 7.9 : 8.6;
    const col = k < 3 ? BR2 : BR;
    caja(W, X, y, t, l0, l1, 'ladrillo', col);
    caja(W, X, y - 0.05, y, l0, l1, 'liso', SOF);
    caja(W, X, y, t, r0, r1, 'ladrillo', col);
    caja(W, X, y - 0.05, y, r0, r1, 'liso', SOF);
    baranda('der', l0 + 0.1, l1 - 0.05, t, X - 0.12, {alto: 0.6, color: RAIL, vidrio: RG});
    baranda('der', r0 + 0.05, r1 - 0.1, t, X - 0.12, {alto: 0.6, color: RAIL, vidrio: RG});
    // recessed connector next to the pier where the balcony stops short
    if (l1 < 17.5) caja(W, 34.8, y, t, l1, 17.5, 'ladrillo', BRD);
    if (r0 > 18.6) caja(W, 34.8, y, t, 18.6, r0, 'ladrillo', BRD);

    // end bays: brick band
    caja(W, 35.7, y, t, 0.95, l0, 'ladrillo', BR);
    caja(W, 35.7, y, t, r1, ZB, 'ladrillo', BR);
    caja(W, 35.7, y - 0.05, y, 0.95, l0, 'liso', SOF);
    caja(W, 35.7, y - 0.05, y, r1, ZB, 'liso', SOF);

    if (!top) {
      ventana('der', 9.2, 12.5, t, n - 0.1, W, {vidrio: GLD, marco: MR, nx: 2});
      ventana('der', 13.7, 17.2, t, n - 0.1, W, {vidrio: GLD, marco: MR, nx: 3});
      ventana('der', 18.9, 22.2, t, n - 0.1, W, {vidrio: GLD, marco: MR, nx: 3});
      ventana('der', 23.2, 26.1, t, n - 0.1, W, {vidrio: GLD, marco: MR, nx: 2});
      // glazed end bays with oblique inner side
      const g = 35.45;
      caja(W, g, t, n, 1.2, 6.5, 'vidrio', GL);
      cuad([g, t, 6.5], [W, t, 7.7], [W, n, 7.7], [g, n, 6.5], 'vidrio', GLD);
      caja(W, g, t, n, 27.8, 33.6, 'vidrio', GL);
      cuad([g, t, 27.8], [W, t, 26.5], [W, n, 26.5], [g, n, 27.8], 'vidrio', GLD);
      const posts = [1.2, 2.5, 5.2, 6.42, 27.8, 29, 32.3, 33.52];
      for (let i = 0; i < posts.length; i++)
        caja(g - 0.02, g + 0.05, t, n, posts[i], posts[i] + 0.08, 'metal', MR);
      caja(W, g + 0.05, n - 0.14, n - 0.05, 1.15, 6.5, 'metal', MR);
      caja(W, g + 0.05, n - 0.14, n - 0.05, 27.8, 33.65, 'metal', MR);
      if (k === 0) {
        pano('der', 27.95, 28.95, t + 0.05, n - 0.15, g + 0.02, 'liso', 0xb7a78a);
        pano('der', 32.4, 33.45, t + 0.05, n - 0.15, g + 0.02, 'liso', 0xb7a78a);
      }
    } else {
      baranda('der', 1, l0 - 0.1, t, 35.6, {alto: 0.6, color: RAIL, vidrio: RG});
      baranda('der', r1 + 0.1, ZB - 0.1, t, 35.6, {alto: 0.6, color: RAIL, vidrio: RG});
      baranda('frente', W + 0.05, 35.6, t, 1.05, {alto: 0.6, color: RAIL, vidrio: RG});
    }
  }

  // penthouse: two projecting glazed boxes with brick crowns
  const pent = [[8.8, 14.8], [20.6, 25.8]];
  for (let i = 0; i < 2; i++) {
    const a = pent[i][0], c = pent[i][1];
    caja(32.2, 33.9, b(5), TOP - 0.1, a + 0.15, c - 0.15, 'ladrillo', BR);
    ventana('der', a + 0.25, c - 0.25, b(5) + 1.1, TOP - 0.15, 33.9, {vidrio: GLC, marco: 0x8c8f8e, nx: i ? 3 : 5});
    caja(32.2, 34.2, TOP - 0.1, P + 0.25, a, c, 'ladrillo', BR);
    techo(32.2, 34.2, a, c, P + 0.27, 'concreto', ROOF);
  }
  ventana('der', 1.5, 4.4, b(5) + 0.3, TOP - 0.2, 32.2, {vidrio: GL, marco: MR, nx: 2});
  ventana('der', 5.2, 8.2, b(5) + 0.3, TOP - 0.2, 32.2, {vidrio: GL, marco: MR, nx: 2});
  ventana('der', 15.2, 17.2, b(5) + 0.3, TOP - 0.2, 32.2, {vidrio: GLD, marco: MR, nx: 2});
  ventana('der', 18.8, 20.4, b(5) + 0.3, TOP - 0.2, 32.2, {vidrio: GLD, marco: MR, nx: 2});
  ventana('der', 26.6, 29.4, b(5) + 0.3, TOP - 0.2, 32.2, {vidrio: GL, marco: MR, nx: 2});
  ventana('der', 30.2, 33, b(5) + 0.3, TOP - 0.2, 32.2, {vidrio: GL, marco: MR, nx: 2});

  // ground floor of the entrance side
  caja(W, 35.4, 0, B0, 1.1, 2.4, 'ladrillo', BR);          // corner pier
  pano('der', 2.4, 5.6, 0, 3.6, W + 0.02, 'liso', 0x3a2a22); // dark recess
  ventana('der', 5.7, 12.1, 0.5, 3.5, W, {vidrio: GLD, marco: MR, nx: 5, ny: 2});
  caja(W, 35.4, 0, B0, 12.2, 14, 'ladrillo', BR);
  caja(W, 35.4, 0, B0, 22.7, 24.5, 'ladrillo', BR);
  // steps and porch
  caja(W, 35.4, 0, 0.45, 14, 22.7, 'concreto', 0xb09a84);
  caja(35.4, 35.65, 0, 0.3, 13.4, 23.2, 'concreto', 0xb09a84);
  caja(35.65, 35.9, 0, 0.15, 13.4, 23.2, 'concreto', 0xa8927c);
  // entrance glazing with bronze horizontals and the wooden door
  ventana('der', 14.1, 18.2, 0.45, 3.6, W, {vidrio: GLD, marco: BRZ, nx: 2, ny: 5});
  ventana('der', 20.4, 22.6, 0.45, 3.6, W, {vidrio: GLD, marco: BRZ, nx: 1, ny: 5});
  caja(W, W + 0.12, 0.45, 3.65, 18.25, 20.35, 'liso', 0x563b2d);
  for (let i = 1; i < 10; i++)
    pano('der', 18.3, 20.3, 0.45 + i * 0.32, 0.47 + i * 0.32, W + 0.13, 'liso', 0x3d291f);
  caja(W + 0.12, W + 0.2, 1.2, 2.1, 18.42, 18.48, 'metal', 0xb09a70);
  // number plate
  caja(35.4, 35.47, 1.5, 2.9, 23.05, 24.2, 'metal', 0x33383b);
  aviso('der', 23.1, 24.15, 1.55, 2.85, 35.49, '93 05', {fondo: 0x33383b, tinta: 0xb87a3c});
  // window, brick wall, garage
  ventana('der', 24.6, 26.6, 0.8, 3.5, W, {vidrio: GLD, marco: BRZ, nx: 1, ny: 5});
  caja(W, 34.8, 0, B0, 26.7, 27.9, 'ladrillo', BR);
  pano('der', 27.9, 32.1, 0, 3.4, W + 0.02, 'liso', 0x3b2419);
  for (let i = 0; i < 15; i++)
    caja(W, W + 0.09, 0.08 + i * 0.22, 0.24 + i * 0.22, 27.95, 32.05, 'liso', 0x8a5638);
  caja(W, 35.4, 0, B0, 32.1, ZB, 'ladrillo', BR);
  // brick planter beside the entrance
  caja(34.8, 35.85, 0, 0.7, 24.5, 27.6, 'ladrillo', BRD);
  techo(34.9, 35.75, 24.6, 27.5, 0.72, 'liso', 0x5f7a35);
  // wall lamps
  caja(35.4, 35.52, 2.4, 2.6, 12.8, 12.92, 'metal', 0x222222);
  caja(35.6, 35.72, 4.0, 4.25, 17.9, 18.0, 'metal', 0x222222);

  // ---------- LEFT SIDE ----------
  for (let k = 0; k < 6; k++) {
    const y = b(k);
    if (k === 0) continue; // hidden behind the low wing
    rejilla(4, 32.5, y + 1.1, y + 3.0, 6, 1, (a0, a1, y0, y1, i) => {
      ventana('izq', a0, i % 2 ? a0 + 1.4 : a1, y0, y1, 9, {vidrio: GL, marco: MR, nx: i % 2 ? 1 : 2});
    }, {margenX: 0.8, margenY: 0});
  }
  rejilla(4, 32, 1.2, 3.1, 5, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.1, {vidrio: GLD, marco: MR, nx: 2});
  }, {margenX: 1.2, margenY: 0});

  // ---------- BACK ----------
  for (let k = 0; k < 6; k++) {
    const y = b(k);
    rejilla(10, 32, y + 1.1, y + 3.0, 6, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, i % 3 === 1 ? a0 + 1.3 : a1, y0, y1, ZB, {vidrio: GL, marco: MR, nx: i % 3 === 1 ? 1 : 2});
    }, {margenX: 0.7, margenY: 0});
    caja(9, 32.2, y, y + 0.12, ZB, ZB + 0.05, 'ladrillo', BRD);
  }
  rejilla(10, 32, 0.9, 3.1, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GLD, marco: MR, nx: 3});
  }, {margenX: 0.8, margenY: 0});
}
