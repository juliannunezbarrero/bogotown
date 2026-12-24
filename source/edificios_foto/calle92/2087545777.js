export const medidas = { ancho: 14, fondo: 15.4, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e5e3, W2 = 0xd6d8d7, SOF = 0xc6c9c9, FR = 0xc9cccb, DK = 0x34373a;
  const XL = 3.3, XR = 13.45, ZB = 14.9;
  const SL = 2.9, SR = 13.95, ZF = -0.65;

  // ---- main massing ----
  caja(XL, XR, 0, 11.5, 0, ZB, 'liso', W);
  caja(XL - 0.03, XR + 0.03, 0, 0.3, -0.03, ZB + 0.03, 'concreto', 0xb9bab6);

  // ---- roof: deep white fascia, dark flashing, gravel deck ----
  caja(2.6, 14, 11.5, 12.05, -0.8, 15.4, 'liso', W);
  caja(2.6, 14, 12.05, 12.11, -0.8, -0.68, 'metal', DK);
  caja(2.6, 14, 12.05, 12.11, 15.28, 15.4, 'metal', DK);
  caja(2.6, 2.72, 12.05, 12.11, -0.68, 15.28, 'metal', DK);
  caja(13.88, 14, 12.05, 12.11, -0.68, 15.28, 'metal', DK);
  techo(2.72, 13.88, -0.68, 15.28, 12.07, 'concreto', 0x8d8e8a);
  // rafters under the side eaves
  for (let z = 1.9; z < 14.6; z += 0.6) {
    caja(XR, 13.92, 11.36, 11.5, z, z + 0.12, 'liso', SOF);
    caja(2.68, XL, 11.36, 11.5, z, z + 0.12, 'liso', SOF);
  }

  // water tank and vents on the roof
  const cx = 9.6, cz = 5, r = 0.55, n = 10;
  caja(cx - 0.6, cx + 0.6, 12.05, 12.25, cz - 0.6, cz + 0.6, 'concreto', 0x9a9a95);
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
    const ax = Math.cos(a), az = Math.sin(a), bx = Math.cos(b), bz = Math.sin(b);
    cuad([cx + ax * r * 0.85, 12.25, cz + az * r * 0.85], [cx + bx * r * 0.85, 12.25, cz + bz * r * 0.85],
         [cx + bx * r, 13.2, cz + bz * r], [cx + ax * r, 13.2, cz + az * r], 'liso', 0x2f4a42);
    cuad([cx + ax * r, 13.2, cz + az * r], [cx + bx * r, 13.2, cz + bz * r],
         [cx + bx * 0.15, 13.38, cz + bz * 0.15], [cx + ax * 0.15, 13.38, cz + az * 0.15], 'liso', 0x38564d);
  }
  techo(cx - 0.14, cx + 0.14, cz - 0.14, cz + 0.14, 13.37, 'liso', 0x38564d);
  caja(7.1, 7.5, 12.05, 12.6, 4, 4.4, 'metal', 0x8b8f91);

  // ---- first-floor band, continuous along the front ----
  caja(SL, SR, 3.1, 3.8, ZF, 0, 'liso', W);
  caja(XR, SR, 3.1, 3.8, 0, 1.35, 'liso', W);
  caja(SL, XL, 3.1, 3.8, 0, 1.35, 'liso', W);

  // ---- balcony slabs with oblique inner ends (floors 3 and 4) ----
  const taper = (xw, xb, y0, y1) => {
    const p = (x, y, z) => [x, y, z];
    cuad(p(xw, y0, -0.05), p(xb, y0, ZF), p(xb, y1, ZF), p(xw, y1, -0.05), 'liso', W);
    cuad(p(xw, y1, 0), p(xw, y1, -0.05), p(xb, y1, ZF), p(xb, y1, 0), 'liso', W2);
    cuad(p(xw, y0, 0), p(xw, y0, -0.05), p(xb, y0, ZF), p(xb, y0, 0), 'liso', SOF);
    cuad(p(xw, y0, 0), p(xw, y0, -0.05), p(xw, y1, -0.05), p(xw, y1, 0), 'liso', W);
  };
  const bands = [[6.1, 6.7], [8.8, 9.4]];
  for (const [y0, y1] of bands) {
    caja(SL, 5.8, y0, y1, ZF, 0, 'liso', W);
    caja(SL, XL, y0, y1, 0, 1.35, 'liso', W);
    taper(6.4, 5.8, y0, y1);
    caja(9.4, SR, y0, y1, ZF, 0, 'liso', W);
    caja(XR, SR, y0, y1, 0, 1.35, 'liso', W);
    taper(8.8, 9.4, y0, y1);
    // thin joint line across the plain wall
    caja(6.4, 8.8, y1 - 0.2, y1 - 0.14, -0.03, 0, 'liso', 0xb8bbbb);
  }

  // small spotlights on the slabs
  for (const y of [3.45, 6.4, 9.1]) {
    for (const x of [4.0, 5.3, 10.4, 12.7]) {
      caja(x - 0.08, x + 0.08, y - 0.06, y + 0.06, ZF - 0.12, ZF, 'metal', 0x77746c);
    }
  }

  // ---- front windows ----
  const glass = [0x55665f, 0x8b8769, 0x7c86a0, 0x5f6e76];
  const levels = [[0.4, 3.05], [3.85, 6.05], [6.75, 8.75], [9.45, 11.45]];
  for (let f = 0; f < 4; f++) {
    const [y0, y1] = levels[f], v = glass[f];
    ventana('frente', 3.4, 6.0, y0, y1, 0, {vidrio: v, marco: FR, nx: 3, ny: 1, grosor: 0.07});
    ventana('frente', 9.3, 13.38, y0, y1, 0, {vidrio: v, marco: FR, nx: 4, ny: 1, grosor: 0.07});
    // opening sashes in the second pane of each bay
    ventana('frente', 4.3, 5.1, y0 + 0.08, y1 - 0.4, -0.03, {vidrio: v, marco: 0xdadcda, grosor: 0.06});
    ventana('frente', 10.36, 11.3, y0 + 0.08, y1 - 0.4, -0.03, {vidrio: v, marco: 0xdadcda, grosor: 0.06});
    if (f > 0) {
      // glass returns around the corners
      ventana('der', 0.08, 1.2, y0, y1, XR, {vidrio: v, marco: FR, nx: 1});
      ventana('izq', 0.08, 1.2, y0, y1, XL, {vidrio: v, marco: FR, nx: 1});
    }
  }

  // small high windows on the central wall
  const small = [[2.3, 3.02, 3], [5.25, 5.98, 6], [7.95, 8.65, 2], [10.6, 11.28, 2]];
  for (const [y0, y1, nx] of small) {
    ventana('frente', 6.8, 8.4, y0, y1, 0, {vidrio: 0x3f484b, marco: 0xeceeec, grosor: 0.09, saliente: 0.08, nx: nx});
    caja(6.72, 8.48, y0 - 0.08, y0, -0.13, 0, 'liso', W);
  }

  // slender white posts carrying the band on the ground floor
  for (const x of [3.0, 4.95, 11.5, 13.8]) {
    caja(x, x + 0.1, 0, 3.1, -0.55, -0.45, 'metal', 0xe8eae8);
  }

  // dry reddish hedges in the first-floor planters
  const hedge = (a, b) => {
    const k = Math.round((b - a) / 0.35), s = (b - a) / k;
    for (let i = 0; i < k; i++) {
      const h = 0.3 + ((i * 7) % 5) * 0.035;
      caja(a + i * s, a + (i + 1) * s, 3.8, 3.8 + h, -0.6, -0.25, 'concreto', i % 3 === 1 ? 0x6a5140 : 0x5b4236);
    }
  };
  hedge(3.1, 6.1);
  hedge(9.3, 13.7);

  // ---- entrance wing (left, single storey, set back) ----
  caja(0, XL, 0, 3.1, 1.75, 5.2, 'liso', W);
  caja(0, XL, 3.1, 3.8, 0.95, 5.2, 'liso', W);
  techo(0.1, XL, 1.1, 5.1, 3.81, 'concreto', 0x9b9c98);
  caja(0, 0.25, 0, 3.1, 1.0, 1.75, 'liso', W);
  caja(3.0, XL, 0, 3.1, 1.0, 1.75, 'liso', W);
  caja(0.25, 3.0, 0, 0.17, 1.0, 1.75, 'concreto', 0x8f897c);
  caja(0.25, 3.0, 0.17, 0.34, 1.25, 1.75, 'concreto', 0x9a9486);
  ventana('frente', 0.25, 1.65, 0.36, 3.05, 1.75, {vidrio: 0x2a2527, marco: 0x1d1b1c, nx: 2, ny: 1, grosor: 0.06});
  ventana('frente', 1.65, 3.0, 0.36, 3.05, 1.75, {vidrio: 0x2a2527, marco: 0x1d1b1c, nx: 2, ny: 1, grosor: 0.06});
  caja(1.48, 1.53, 1.1, 2.1, 1.63, 1.75, 'metal', 0xb9bcbd);
  caja(1.77, 1.82, 1.1, 2.1, 1.63, 1.75, 'metal', 0xb9bcbd);
  caja(3.08, 3.2, 1.75, 2.0, 0.96, 1.0, 'metal', DK);
  aviso('frente', 1.3, 2.0, 3.36, 3.62, 0.93, '18 48', {fondo: W, tinta: 0x3a3a3a});

  // ---- side facades ----
  // corner pilasters and floor lines
  caja(XR, XR + 0.14, 3.8, 11.5, 1.35, 1.75, 'liso', W);
  caja(XL - 0.14, XL, 3.8, 11.5, 1.35, 1.75, 'liso', W);
  for (const y of [3.45, 6.4, 9.1]) {
    caja(XR, XR + 0.05, y, y + 0.1, 1.75, 11, 'liso', W2);
    caja(XL - 0.05, XL, y, y + 0.1, 1.75, 11, 'liso', W2);
  }
  // rear side bays with projecting planters
  for (let f = 1; f < 4; f++) {
    const [y0, y1] = levels[f], v = glass[f];
    ventana('der', 11.3, 14.2, y0 + 0.1, y1 - 0.1, XR, {vidrio: v, marco: FR, nx: 3});
    ventana('izq', 11.3, 14.2, y0 + 0.1, y1 - 0.1, XL, {vidrio: v, marco: FR, nx: 3});
    caja(XR, SR, y0 - 0.65, y0 - 0.05, 11, 14.5, 'liso', W);
    caja(SL, XL, y0 - 0.65, y0 - 0.05, 11, 14.5, 'liso', W);
    // secondary windows on the entrance side
    ventana('izq', 5.6, 6.8, y0 + 0.7, y1 - 0.1, XL, {vidrio: 0x4b5659, marco: FR, nx: 2});
    ventana('izq', 8.4, 9.6, y0 + 0.7, y1 - 0.1, XL, {vidrio: 0x4b5659, marco: FR, nx: 2});
  }
  ventana('izq', 7.2, 9.4, 1.0, 2.6, XL, {vidrio: glass[0], marco: FR, nx: 3});
  ventana('izq', 11.3, 14.2, 1.0, 2.6, XL, {vidrio: glass[0], marco: FR, nx: 3});
  ventana('der', 11.3, 14.2, 1.0, 2.6, XR, {vidrio: glass[0], marco: FR, nx: 3});

  // ---- back facade: same rhythm, simpler ----
  for (let f = 0; f < 4; f++) {
    const [y0, y1] = levels[f], v = glass[f];
    const b = f === 0 ? 0.9 : y0 + 0.1;
    ventana('fondo', 3.7, 6.2, b, y1 - 0.1, ZB, {vidrio: v, marco: FR, nx: 3});
    ventana('fondo', 9.4, 13.1, b, y1 - 0.1, ZB, {vidrio: v, marco: FR, nx: 4});
    ventana('fondo', 7.1, 8.5, small[f][0], small[f][1], ZB, {vidrio: 0x3f484b, marco: 0xeceeec, nx: 2});
    if (f > 0) {
      caja(XL, 6.4, y0 - 0.65, y0 - 0.05, ZB, 15.3, 'liso', W);
      caja(9.2, XR, y0 - 0.65, y0 - 0.05, ZB, 15.3, 'liso', W);
    }
  }
}
