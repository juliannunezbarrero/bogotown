export const medidas = { ancho: 47.4, fondo: 25, alto: 36.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xb5714f, B2 = 0xa86546, C = 0x9d9b93, C2 = 0x85857f, D = 0x25221f, G = 0x5f7078, G2 = 0x3c474c;
  const XL = 0.1, XR = 47.3, ZB = 24.9, H = 2.85, N = 10;
  const F = k => 3.9 + H * k;
  const br = (a, b, c, d, e, f) => caja(a, b, c, d, e, f, 'ladrillo', B);
  const co = (a, b, c, d, e, f, col = C) => caja(a, b, c, d, e, f, 'concreto', col);
  // underside of slabs
  const sof = (x0, x1, z0, z1, y, col = C2) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', col);
  const op = { vidrio: G, marco: D };

  // ---------- LEFT WING ----------
  br(XL, 6.8, 3.6, 33.2, 2, ZB);
  br(6.8, 19, 3.6, 35.2, 2, ZB);
  br(XL, 19, 0, 3.6, 4, ZB);
  br(XL, 3.3, 3.6, 33.6, 0, 2);
  co(3.3, 6.8, 3.6, 32.9, 0.2, 2);
  br(6.8, 8.5, 3.6, 35.7, 0, 2);
  br(10.1, 14.1, 3.6, 32.8, 0.3, 2);
  br(14.1, 16.6, 3.6, 33.0, 0.2, 2);
  br(16.6, 19, 3.6, 36.2, 0, 4);
  // ground floor piers and porch
  br(XL, 4.2, 0, 3.6, 0, 4);
  br(6.8, 8.4, 0, 3.6, 0, 4);
  br(9.7, 10.5, 0, 3.6, 0.3, 4);
  br(16.6, 19, 0, 3.6, 0, 4);
  sof(4.2, 16.6, 0, 4, 3.3);
  co(XL, 19, 3.3, 3.65, -0.05, 0.4);
  ventana('frente', 11, 16.3, 0.7, 3.0, 4, { vidrio: G2, marco: D, nx: 4, ny: 3 });
  ventana('frente', 4.5, 6.6, 0.2, 2.8, 4, { vidrio: G2, marco: D, nx: 2 });
  pano('frente', 8.5, 9.6, 0, 2.6, 3.97, 'metal', 0x3b2d25);

  for (let k = 0; k < N; k++) {
    const f = F(k);
    ventana('frente', 3.4, 6.7, f + 0.25, f + 2.25, 0.2, { vidrio: G, marco: D, nx: 3 });
    // small recessed balcony
    br(8.5, 10.1, k ? f - 0.6 : 3.6, f + 0.1, 0.3, 2);
    sof(8.5, 10.1, 0.3, 2, k ? f - 0.6 : 3.6);
    pano('frente', 8.6, 10, f + 0.1, f + 2.2, 1.97, 'vidrio', G2);
    baranda('frente', 8.55, 10.05, f + 0.1, 0.4, { alto: 0.85, color: D, cada: 0.35 });
    // louvre panel and window
    caja(10.1, 11.2, f + 0.4, f + 2.2, 0.24, 0.32, 'metal', 0xa7a69c);
    for (let j = 1; j < 5; j++)
      pano('frente', 10.12, 11.18, f + 0.4 + j * 0.36, f + 0.44 + j * 0.36, 0.225, 'liso', 0x77766f);
    ventana('frente', 11.2, 13, f + 0.4, f + 2.2, 0.3, { vidrio: G, marco: D, nx: 2 });
    pano('frente', 11.6, 12.1, f - 0.12, f, 0.28, 'liso', 0x3a2a22);
    // right window column
    pano('frente', 14.12, 16.58, f - 0.05, f + 0.35, 0.18, 'concreto', C);
    ventana('frente', 14.2, 16.5, f + 0.35, f + 2.25, 0.2, { vidrio: G, marco: D, nx: 2 });
    // horizontal slits on the flank facing the entrance court
    const s = k % 2;
    pano('der', s ? 1 : 2.4, s ? 3.1 : 4.5, f + 1.25, f + 1.75, 19.02, 'concreto', C);
    pano('der', s ? 3.1 : 1, s ? 4.5 : 2.4, f + 1.25, f + 1.75, 19.02, 'vidrio', G2);
    // left flank
    ventana('izq', 5, 7.4, f + 0.4, f + 2.2, XL, op);
    ventana('izq', 11, 12.4, f + 0.6, f + 2.2, XL, op);
    ventana('izq', 17, 19.4, f + 0.4, f + 2.2, XL, op);
  }
  // left wing top floor
  br(8.5, 10.1, 32.0, 32.8, 0.3, 2);
  sof(8.5, 10.1, 0.3, 2, 32.0);
  ventana('frente', 8.7, 16.4, 33.05, 34.7, 2, { vidrio: G, marco: D, nx: 6 });
  co(8.5, 16.6, 34.85, 35.25, 0.9, 2.2);
  sof(8.5, 16.6, 0.9, 2, 34.85);
  baranda('frente', 8.5, 16.6, 32.8, 0.45, { alto: 0.8, color: D, cada: 0.5 });
  ventana('der', 1, 3.2, 33.2, 34.9, 19, op);

  // ---------- RECESSED LINK ----------
  co(19, 23.2, 3.6, 33.4, 6, 23.5);
  for (let k = 0; k < N; k++) {
    const f = F(k);
    ventana('frente', 19.2, 20.4, f + 0.5, f + 1.9, 6, { vidrio: G2, marco: D });
    ventana('frente', 20.9, 23.0, f + 0.5, f + 1.9, 6, { vidrio: G2, marco: D, nx: 2 });
    pano('fondo', 19.8, 22.4, f + 0.6, f + 2.1, 23.52, 'vidrio', G2);
  }

  // ---------- RIGHT TOWER ----------
  br(23.6, 45.6, 3.6, 35.2, 2.8, ZB);
  br(33.6, 45.6, 0, 3.6, 2.8, ZB);
  br(19, 33.6, 0, 3.6, 6, ZB);
  // concrete side fin
  co(23.2, 23.6, 3.6, 34.2, 0, ZB - 0.4, C2);
  // narrow window strip next to the fin
  co(23.6, 24.4, 3.6, 33.4, 0.7, 2.8);
  // piers
  br(24.4, 27, 0, 36.2, 0, 2.8);
  co(33.6, 34.8, 0, 35.6, -0.1, 2.8, C2);
  br(34.8, 36.6, 0, 36.3, 0, 2.8);
  br(36.6, 41, 0, 3.6, 0, 2.8);
  co(36.6, 41, 3.6, 35.2, 0.2, 2.8);
  br(41, 45.6, 0, 35.5, 0, 2.8);
  // joints of the concrete pier
  for (let y = 1; y < 35; y += 1)
    pano('frente', 33.6, 34.8, y, y + 0.04, -0.115, 'liso', 0xb4b3ac);
  // splayed concrete wall inside the balconies
  cuad([32.4, 3.9, 2.8], [33.6, 3.9, 0.1], [33.6, 35.2, 0.1], [32.4, 35.2, 2.8], 'concreto', C);

  for (let k = 0; k <= N; k++) {
    const f = F(k);
    // main four-pane window column
    ventana('frente', 36.7, 40.9, f + 0.25, f + 2.25, 0.2, { vidrio: G, marco: D, nx: 4 });
    // big balconies: alternating brick band / stepped concrete tray
    let top;
    if (k % 2 === 0) {
      top = f + 0.15;
      const y0 = k ? f - 0.55 : 3.85;
      br(27, 33.6, y0, top, 0, 2.8);
      sof(27, 33.6, 0, 2.8, y0);
      baranda('frente', 27.1, 33.5, top, 0.12, { alto: 0.85, color: D, cada: 0.35 });
    } else {
      top = f + 0.2;
      co(28.5, 33.6, f - 0.4, top, 0, 2.8);
      sof(28.5, 33.6, 0, 2.8, f - 0.4);
      co(27, 28.5, f - 0.4, f + 0.05, 0.9, 2.8);
      sof(27, 28.5, 0.9, 2.8, f - 0.4);
      baranda('frente', 28.6, 33.4, top, 0.12, { alto: 0.85, color: D, cada: 0.35 });
      baranda('frente', 27.05, 28.5, f + 0.05, 1.0, { alto: 0.85, color: D, cada: 0.35 });
    }
    ventana('frente', 27.15, 32.3, top, f + 2.2, 2.8, { vidrio: G2, marco: D, nx: 4 });
    // window in the splayed wall
    const q = (t, y) => [32.4 + 1.2 * t - 0.045, y, 2.8 - 2.7 * t - 0.02];
    cuad(q(0.25, f + 0.45), q(0.75, f + 0.45), q(0.75, f + 2.1), q(0.25, f + 2.1), 'vidrio', G2);
  }
  // crown over the terrace
  co(27, 33.6, 34.85, 35.3, 0.2, 2.9);
  sof(27, 33.6, 0.2, 2.8, 34.85);

  for (let k = 0; k < N; k++) {
    const f = F(k);
    pano('frente', 23.68, 24.32, f + 0.3, f + 2.2, 0.68, 'vidrio', 0x4b3c35);
    // slits on the concrete flank facing the court
    pano('izq', k % 2 ? 1.2 : 2.6, k % 2 ? 2.8 : 4.2, f + 1.1, f + 1.6, 23.18, 'vidrio', G2);
  }

  // stepped-back right corner and right flank
  br(45.6, XR, 0, 33.3, 1.8, 10);
  co(45.6, 46.5, 0, 33.3, 10, 12);
  br(45.6, XR, 0, 34.6, 12, ZB);
  pano('der', 0.35, 1.6, 3.65, 32.6, 45.62, 'concreto', C);
  pano('der', 2.3, 8.9, 2.75, 4.2, XR + 0.02, 'concreto', C);
  pano('der', 14.4, 21.4, 2.75, 4.2, XR + 0.02, 'concreto', C);
  for (let k = 0; k < N; k++) {
    const f = F(k);
    ventana('der', 0.45, 1.5, f + 0.35, f + 2.2, 45.62, { vidrio: G2, marco: D });
    for (const z of [2.4, 14.5]) {
      ventana('der', z, z + 2.7, f + 0.35, f + 2.05, XR, op);
      pano('der', z + 2.7, z + 3.7, f + 0.35, f + 2.05, XR + 0.02, 'concreto', C);
      ventana('der', z + 3.7, z + 6.4, f + 0.35, f + 2.05, XR, op);
    }
    ventana('der', 10.2, 11.8, f + 0.4, f + 2.2, 46.5, { vidrio: G2, marco: D });
  }
  ventana('der', 2.6, 8.6, 1.5, 2.65, XR, { vidrio: G2, marco: D, nx: 4 });
  // small balcony at the flank recess
  co(46.5, XR, 3.4, 4.0, 10, 12);
  baranda('der', 10.05, 11.95, 4.0, XR - 0.08, { alto: 0.9, color: D, cada: 0.35 });

  // concrete belt course on the right part
  co(34.8, 45.6, 3.2, 3.5, -0.05, 0.1);
  co(45.6, XR, 3.2, 3.5, 1.75, 1.9);

  // ---------- ENTRANCE ----------
  co(19, 33.6, 3.25, 3.88, -0.8, 6);
  sof(19, 33.6, -0.8, 6, 3.25);
  br(20.0, 21.3, 0, 3.25, 1.5, 3);
  br(24.4, 27, 0, 3.25, 2.8, 3.6);
  co(33.35, 33.62, 0, 3.25, 0, 6);
  for (let y = 0.6; y < 3.2; y += 0.6)
    pano('izq', 0.05, 5.95, y, y + 0.04, 33.33, 'liso', 0x77766f);
  pano('izq', 2.2, 4.8, 1.9, 2.5, 33.32, 'vidrio', G2);
  ventana('frente', 19.3, 24.2, 0.1, 2.9, 6, { vidrio: G2, marco: D, nx: 4, ny: 3 });
  ventana('frente', 27.2, 30.2, 0.05, 2.8, 6, { vidrio: G, marco: D, nx: 3 });
  pano('frente', 30.6, 33.2, 0, 2.7, 5.97, 'metal', 0x4a3a31);
  aviso('frente', 24.85, 26.55, 2.72, 3.02, -0.03, 'CALLE 86', { fondo: B2, tinta: 0x1d1a18 });
  aviso('frente', 24.85, 26.55, 2.2, 2.68, -0.03, '10-46', { fondo: B2, tinta: 0x1d1a18 });

  // ---------- BACK ----------
  for (let k = 0; k < N; k++) {
    const f = F(k);
    for (const x of [2.5, 8, 13.5, 26, 32, 38, 43])
      ventana('fondo', x, x + 2.8, f + 0.4, f + 2.15, ZB, op);
  }
  for (const x of [2.5, 8, 13.5, 26, 32, 38])
    pano('fondo', x, x + 2.8, 1, 2.6, ZB + 0.02, 'vidrio', G2);

  // ---------- ROOF ----------
  techo(XL + 0.2, 6.6, 2.2, ZB - 0.2, 33.23, 'concreto', C2);
  techo(7, 18.8, 4.2, ZB - 0.2, 35.23, 'concreto', C2);
  techo(23.8, 45.4, 3, ZB - 0.2, 35.23, 'concreto', C2);
  // rear and side parapets
  br(6.8, 19, 35.2, 35.7, ZB - 0.25, ZB);
  br(23.6, 45.6, 35.2, 35.7, ZB - 0.25, ZB);
  br(6.8, 7.05, 35.2, 35.7, 2, ZB - 0.25);
  br(18.75, 19, 35.2, 35.7, 4, ZB - 0.25);
  br(23.6, 23.85, 35.2, 35.7, 2.8, ZB - 0.25);
  br(45.35, 45.6, 35.2, 35.7, 2.8, ZB - 0.25);
  // lift and machinery rooms
  br(28, 34, 35.2, 36.7, 11, 17);
  br(11, 15, 35.2, 36.7, 11, 16);
  co(19.6, 22.8, 33.4, 35.4, 11, 17);
}
