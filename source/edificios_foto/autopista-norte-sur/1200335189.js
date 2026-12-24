export const medidas = { ancho: 12, fondo: 18, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12;
  const BLANCO = 0xe4e3de, BLANCO2 = 0xd3d2cc, NEGRO = 0x1d1b1a, MADERA = 0x2a211d;
  const TEJA = 0xa65f4e, VID = 0x46535c, REJA = 0x17171a;

  // ---------- Ground slab (front yard / garage) ----------
  caja(0, W, 0, 0.06, -1.48, 3, 'ladrillo', 0x8a5a49);

  // ---------- Main volumes ----------
  caja(0, W, 0, 2.85, 3, 9, 'liso', BLANCO2);              // recessed ground floor
  caja(0, 0.25, 0, 2.85, 0, 3, 'liso', BLANCO);            // party walls
  caja(11.75, W, 0, 2.85, 0, 3, 'liso', BLANCO);
  caja(3.45, W, 2.85, 5.55, 0, 9, 'liso', BLANCO);         // upper floor
  caja(0, 3.45, 2.85, 5.55, 1.2, 9, 'liso', BLANCO);       // upper floor behind balcony
  caja(0, 0.25, 2.85, 5.55, 0, 1.2, 'liso', BLANCO);
  caja(0.25, 3.45, 2.85, 3.1, 0, 1.2, 'liso', BLANCO2);    // balcony slab
  caja(0.25, 3.45, 5.0, 5.55, 0, 1.2, 'liso', BLANCO);     // balcony lintel
  caja(0, W, 0, 5.4, 9, 17.9, 'liso', BLANCO);             // rear volume
  caja(0, W, 5.4, 5.86, 8.7, 9, 'liso', BLANCO);

  // White ground floor columns
  caja(2.85, 3.1, 0.06, 2.85, 0.05, 0.35, 'liso', BLANCO);
  caja(4.1, 4.38, 0.06, 2.85, 0.05, 0.35, 'liso', BLANCO);
  caja(6.1, 6.5, 0.06, 2.85, 0.05, 0.5, 'liso', BLANCO);
  // Dark beam under the upper floor
  caja(3.45, 11.75, 2.62, 2.85, 0.05, 0.25, 'liso', NEGRO);

  // ---------- Recessed ground floor front ----------
  ventana('frente', 0.45, 2.75, 0.5, 2.5, 3, {vidrio: VID, marco: NEGRO, nx: 4, ny: 2});
  ventana('frente', 3.2, 4.0, 0.08, 2.45, 3, {vidrio: VID, marco: MADERA, nx: 1, ny: 3});
  ventana('frente', 4.5, 6.0, 0.08, 2.5, 3, {vidrio: VID, marco: NEGRO, nx: 2, ny: 3});
  pano('frente', 6.7, 11.6, 0.08, 2.6, 2.97, 'liso', 0x35312f);
  ventana('frente', 6.9, 9.0, 0.9, 2.45, 2.96, {vidrio: VID, marco: NEGRO, nx: 4, ny: 2});
  ventana('frente', 9.3, 11.4, 0.1, 2.45, 2.96, {vidrio: VID, marco: NEGRO, nx: 4, ny: 3});

  // ---------- Balcony ----------
  pano('frente', 0.25, 3.45, 3.1, 5.0, 1.18, 'liso', MADERA);
  ventana('frente', 0.35, 1.25, 3.15, 4.9, 1.17, {vidrio: VID, marco: NEGRO, nx: 2, ny: 3});
  ventana('frente', 1.3, 2.35, 3.15, 4.9, 1.17, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 2.4, 3.35, 3.15, 4.9, 1.17, {vidrio: VID, marco: NEGRO, nx: 3, ny: 4});
  baranda('frente', 0.25, 3.45, 3.1, 0.06, {alto: 0.82, color: NEGRO, cada: 0.12});
  caja(0.25, 3.45, 3.1, 3.2, 0.02, 0.12, 'liso', MADERA);
  caja(0.25, 3.45, 3.46, 3.54, 0.02, 0.12, 'liso', MADERA);
  caja(0.25, 3.45, 3.86, 3.95, 0, 0.14, 'liso', MADERA);
  caja(0.25, 0.35, 3.1, 5.0, 0.02, 0.14, 'liso', MADERA);
  caja(3.35, 3.45, 3.1, 5.0, 0.02, 0.14, 'liso', MADERA);
  caja(0.25, 3.45, 4.9, 5.0, 0.02, 0.14, 'liso', MADERA);

  // Dark fabric awning below the balcony
  cuad([0.25, 3.02, -0.01], [3.4, 3.02, -0.01], [3.4, 2.6, -1.1], [0.25, 2.6, -1.1], 'liso', 0x4a474a);
  cuad([0.25, 2.6, -1.1], [3.4, 2.6, -1.1], [3.4, 2.44, -1.1], [0.25, 2.44, -1.1], 'liso', 0x3d3a3d);

  // ---------- Upper windows: lattice / glass / lattice ----------
  const celosia = (a0, a1) => {
    pano('frente', a0, a1, 3.85, 4.98, -0.01, 'liso', MADERA);
    ventana('frente', a0, a1, 3.85, 4.98, -0.02, {vidrio: 0x39434a, marco: MADERA, grosor: 0.08, nx: 2, ny: 4});
  };
  celosia(4.38, 4.92);
  ventana('frente', 4.92, 7.24, 3.85, 4.98, -0.02, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  celosia(7.24, 7.8);
  celosia(8.0, 8.52);
  ventana('frente', 8.52, 10.85, 3.85, 4.98, -0.02, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  celosia(10.85, 11.4);

  // Panel joints on the white pier
  for (let i = 0; i < 4; i++) {
    const y = 4.05 + i * 0.27;
    pano('frente', 3.47, 4.36, y, y + 0.015, -0.01, 'liso', 0xb9b8b2);
  }

  // ---------- Signs ----------
  caja(3.5, 11.9, 2.86, 3.82, -0.12, 0, 'liso', 0xf3f3f5);
  aviso('frente', 4.35, 7.0, 3.36, 3.76, -0.13, 'EVOLUCIONE', {fondo: 0xf3f3f5, tinta: 0x3b3548});
  aviso('frente', 5.3, 7.0, 3.2, 3.35, -0.13, 'lectura evolucionada', {fondo: 0xf3f3f5, tinta: 0x5a5470});
  pano('frente', 4.4, 5.25, 3.26, 3.29, -0.13, 'liso', 0x4b57b0);
  aviso('frente', 4.6, 7.0, 2.89, 3.18, -0.13, '316 480 8852', {fondo: 0xf3f3f5, tinta: 0x4a2a80});
  // Coloured blobs of the Evolucione sign
  cuad([3.52, 3.72, -0.13], [3.8, 3.66, -0.13], [3.95, 3.3, -0.13], [3.52, 3.2, -0.13], 'liso', 0xd63a78);
  cuad([3.52, 3.25, -0.135], [3.92, 3.35, -0.135], [4.12, 3.0, -0.135], [3.52, 2.9, -0.135], 'liso', 0x7a2f86);
  cuad([7.15, 3.62, -0.13], [7.45, 3.72, -0.13], [7.78, 3.68, -0.13], [7.6, 3.2, -0.13], 'liso', 0x3f6fd0);
  cuad([7.45, 3.45, -0.135], [7.78, 3.68, -0.135], [7.78, 3.0, -0.135], [7.62, 3.12, -0.135], 'liso', 0x5b3fa6);
  pano('frente', 7.83, 7.86, 2.86, 3.82, -0.13, 'liso', 0xb8bcc8);
  // Glish sign
  cuad([8.95, 3.82, -0.13], [11.9, 3.82, -0.13], [11.9, 2.86, -0.13], [9.15, 2.86, -0.13], 'liso', 0x1f63b8);
  aviso('frente', 7.95, 8.88, 2.98, 3.36, -0.13, 'glish', {fondo: 0xf3f3f5, tinta: 0x1b4f9c});
  cuad([8.42, 3.74, -0.13], [8.6, 3.57, -0.13], [8.42, 3.4, -0.13], [8.24, 3.57, -0.13], 'liso', 0x2a86d8);
  pano('frente', 8.4, 8.44, 3.56, 3.68, -0.14, 'liso', 0xffffff);
  aviso('frente', 9.5, 11.8, 3.4, 3.75, -0.14, '¡Aprende Inglés!', {fondo: 0x1f63b8, tinta: 0xffffff});
  aviso('frente', 9.3, 11.8, 2.93, 3.36, -0.14, '315 401 4942', {fondo: 0x1f63b8, tinta: 0xffffff});

  // ---------- Eave: soffit, rafters, white gutter ----------
  caja(0, W, 5.2, 5.32, -0.86, 0, 'liso', BLANCO2);
  caja(0, W, 5.2, 5.38, -0.98, -0.86, 'liso', 0xeeeeea);
  for (let i = 0; i < 20; i++) {
    const x = 0.2 + i * 0.6;
    caja(x, x + 0.12, 5.04, 5.2, -0.78, 0, 'liso', MADERA);
  }

  // ---------- Front tiled roof (higher on the left, hip down to the right) ----------
  const Z0 = -0.95, Y0 = 5.36, ZR = 5.5, YR = 7.2, ZB = 9, YB = 5.9;
  const m = (YR - Y0) / (ZR - Z0);
  const ZR2 = 4.1, YR2 = Y0 + m * (ZR2 - Z0), XA = 7, XB = 8.4;
  cuad([0, Y0, Z0], [XA, Y0, Z0], [XA, YR, ZR], [0, YR, ZR], 'liso', TEJA);
  cuad([XA, Y0, Z0], [XB, Y0, Z0], [XB, YR2, ZR2], [XA, YR, ZR], 'liso', TEJA);
  cuad([XB, Y0, Z0], [W, Y0, Z0], [W, YR2, ZR2], [XB, YR2, ZR2], 'liso', TEJA);
  cuad([0, YR, ZR], [XA, YR, ZR], [XA, YB, ZB], [0, YB, ZB], 'liso', TEJA);
  cuad([XB, YR2, ZR2], [W, YR2, ZR2], [W, YB, ZB], [XB, YB, ZB], 'liso', TEJA);
  cuad([XA, YR, ZR], [XB, YR2, ZR2], [XB, (YR2 + YB) / 2, (ZR2 + ZB) / 2], [XB, YB, ZB], 'liso', 0x9c5747);
  cuad([XA, YR, ZR], [XB, YB, ZB], [(XA + XB) / 2, YB, ZB], [XA, YB, ZB], 'liso', 0x9c5747);

  // Barrel tile ribs
  const tonos = [0xb06a57, 0xa35a49, 0xb87663, 0x9a5545, 0xad6452, 0xbd8574, 0xa65f4e];
  const n = 48, dx = W / n;
  for (let i = 0; i < n; i++) {
    const a = i * dx, b = a + dx, c = (a + b) / 2;
    const zr = b <= XA ? ZR : (b >= XB ? ZR2 : ZR + (ZR2 - ZR) * (b - XA) / (XB - XA));
    const T = 4;
    for (let k = 0; k < T; k++) {
      const z0 = Z0 + (zr - Z0) * k / T, z1 = Z0 + (zr - Z0) * (k + 1) / T;
      const y0 = Y0 + m * (z0 - Z0), y1 = Y0 + m * (z1 - Z0);
      const claro = (i * 7 + k * 11) % 23 === 0;
      const col = claro ? 0xd2b8ab : tonos[(i * 3 + k * 5) % 7];
      cuad([a, y0 + 0.01, z0], [c, y0 + 0.09, z0], [c, y1 + 0.07, z1], [a, y1 + 0.01, z1], 'liso', col);
      cuad([c, y0 + 0.09, z0], [b, y0 + 0.01, z0], [b, y1 + 0.01, z1], [c, y1 + 0.07, z1], 'liso', col);
    }
  }
  // Ridge caps
  caja(0, XA, YR - 0.06, YR + 0.1, ZR - 0.12, ZR + 0.12, 'liso', 0xb57462);
  caja(XB, W, YR2 - 0.06, YR2 + 0.1, ZR2 - 0.12, ZR2 + 0.12, 'liso', 0xb57462);
  cuad([XA, YR + 0.09, ZR - 0.12], [XB, YR2 + 0.09, ZR2 - 0.12], [XB, YR2 + 0.09, ZR2 + 0.14], [XA, YR + 0.09, ZR + 0.14], 'liso', 0xb57462);

  // ---------- Gable walls of the front volume ----------
  const hastial = (x, zr, yr) => {
    cuad([x, 5.45, 0], [x, 5.45, zr], [x, yr, zr], [x, Y0 + m * (0 - Z0), 0], 'liso', BLANCO);
    cuad([x, 5.45, zr], [x, 5.45, ZB], [x, YB, ZB], [x, yr, zr], 'liso', BLANCO);
    cuad([x, 5.2, Z0], [x, 5.2, 0], [x, Y0 + m * (0 - Z0), 0], [x, Y0, Z0], 'liso', BLANCO);
  };
  hastial(0, ZR, YR);
  hastial(W, ZR2, YR2);
  // Raised white coping on the exposed right gable
  const yf = Y0 + m * (0 - Z0), h = 0.16, xi = 11.82;
  const tramos = [[0, yf, ZR2, YR2], [ZR2, YR2, ZB, YB]];
  for (const [za, ya, zb, yb] of tramos) {
    cuad([W, ya, za], [W, yb, zb], [W, yb + h, zb], [W, ya + h, za], 'liso', BLANCO);
    cuad([xi, ya, za], [xi, yb, zb], [xi, yb + h, zb], [xi, ya + h, za], 'liso', BLANCO);
    cuad([xi, ya + h, za], [W, ya + h, za], [W, yb + h, zb], [xi, yb + h, zb], 'liso', 0xc9c7c0);
  }
  cuad([xi, yf, 0], [W, yf, 0], [W, yf + h, 0], [xi, yf + h, 0], 'liso', BLANCO);

  // ---------- Rear volume roof ----------
  const ZC = 13.2, YC = 6.6, ZF = 17.96, YF = 5.4;
  cuad([0, 5.5, 9], [W, 5.5, 9], [W, YC, ZC], [0, YC, ZC], 'liso', TEJA);
  cuad([0, YC, ZC], [W, YC, ZC], [W, YF, ZF], [0, YF, ZF], 'liso', TEJA);
  for (let i = 0; i < 30; i++) {
    const a = i * 0.4, c = a + 0.2, b = a + 0.4, col = tonos[(i * 4) % 7];
    cuad([a, 5.51, 9], [c, 5.58, 9], [c, YC + 0.07, ZC], [a, YC + 0.01, ZC], 'liso', col);
    cuad([c, 5.58, 9], [b, 5.51, 9], [b, YC + 0.01, ZC], [c, YC + 0.07, ZC], 'liso', col);
    cuad([a, YC + 0.01, ZC], [c, YC + 0.07, ZC], [c, YF + 0.07, ZF], [a, YF + 0.01, ZF], 'liso', col);
    cuad([c, YC + 0.07, ZC], [b, YC + 0.01, ZC], [b, YF + 0.01, ZF], [c, YF + 0.07, ZF], 'liso', col);
  }
  caja(0, W, YC - 0.05, YC + 0.1, ZC - 0.12, ZC + 0.12, 'liso', 0xb57462);
  for (const x of [0, W]) {
    cuad([x, 5.35, 9], [x, 5.35, ZC], [x, YC, ZC], [x, 5.5, 9], 'liso', BLANCO);
    cuad([x, 5.35, ZC], [x, 5.35, 17.9], [x, YF + 0.015, 17.9], [x, YC, ZC], 'liso', BLANCO);
  }

  // ---------- Roof elements ----------
  caja(0, 0.35, 5.6, 7.15, 2.5, 2.95, 'liso', BLANCO);          // white chimney
  caja(2.9, 3.7, 6.6, 7.5, 5.7, 6.5, 'liso', 0x2f2d2c);         // dark tank
  caja(2.8, 3.8, 7.5, 7.58, 5.6, 6.6, 'liso', 0x3b3836);

  // ---------- Rear facade (inferred) ----------
  rejilla(0.8, 11.2, 3.3, 4.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17.9, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0.05});
  ventana('fondo', 1.2, 4.6, 0.9, 2.4, 17.9, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  ventana('fondo', 5.5, 6.5, 0.05, 2.3, 17.9, {vidrio: VID, marco: NEGRO, nx: 1, ny: 2});
  ventana('fondo', 7.4, 10.8, 0.9, 2.4, 17.9, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});

  // ---------- Black street fence ----------
  const zr = -1.4;
  baranda('frente', 0.04, 11.96, 0.06, zr, {alto: 2.55, color: REJA, cada: 0.14});
  for (const x of [0, 2.55, 4.85, 5.75, 7.7, 9.8, 11.9]) {
    caja(x, x + 0.1, 0.05, 2.68, zr - 0.05, zr + 0.05, 'metal', REJA);
  }
  caja(0, W, 2.52, 2.66, zr - 0.04, zr + 0.04, 'metal', REJA);
  caja(0, W, 2.18, 2.24, zr - 0.03, zr + 0.03, 'metal', REJA);
  caja(0, W, 0.06, 0.2, zr - 0.04, zr + 0.04, 'metal', REJA);
  baranda('izq', zr, 0, 0.06, 0.06, {alto: 2.55, color: REJA, cada: 0.14});
  baranda('der', zr, 0, 0.06, 11.94, {alto: 2.55, color: REJA, cada: 0.14});
}
