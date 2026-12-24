export const medidas = { ancho: 13.1, fondo: 23.8, alto: 8.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xdcdee1, FAS = 0xf3f3f2, TEJA = 0x85817d;
  const GL = 0x4b5860, MR = 0xe4e4e2, ZOC = 0x9c9a95, OSC = 0x3b3d40;
  const XL = 0.05, XR = 12.85, XA = 8.1, XC = 10.8;
  const F = 0.3, FR = 0.9, B = 17.5;
  const yL = 6.42, yA = 8.57, yR = 7.47, e = 0.28;
  const yC = yA - (yA - yR) * (XC - XA) / (XR - XA);

  // main volumes: front body, recessed right strip, rear left wing
  caja(XL, XC, 0, yL, F, B, 'liso', W);
  caja(XC, XR, 0, yL, FR, B, 'liso', W);
  caja(XL, 3.85, 0, 6.1, B, 23.7, 'liso', W2);

  // asymmetric gable walls, front and back
  cuad([XL, yL, F], [XA, yL, F], [XA, yA, F], [XL, yL, F], 'liso', W);
  cuad([XA, yL, F], [XC, yL, F], [XC, yC, F], [XA, yA, F], 'liso', W);
  cuad([XC, yL, FR], [XR, yL, FR], [XR, yR, FR], [XC, yC, FR], 'liso', W);
  cuad([XC, yL, F], [XC, yL, FR], [XC, yC, FR], [XC, yC, F], 'liso', W2);
  cuad([XL, yL, B], [XA, yL, B], [XA, yA, B], [XL, yL, B], 'liso', W2);
  cuad([XA, yL, B], [XR, yL, B], [XR, yR, B], [XA, yA, B], 'liso', W2);
  pano('der', FR, B, yL, yR, XR, 'liso', W2);

  // roof slabs with overhang and deep white fascia
  const z0 = -0.25, z1 = 17.58, x0 = 0.01, x1 = 12.89;
  const slab = (xa, ya, xb, yb) => {
    cuad([xa, ya + e, z0], [xb, yb + e, z0], [xb, yb + e, z1], [xa, ya + e, z1], 'concreto', TEJA);
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'liso', W2);
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb + e, z0], [xa, ya + e, z0], 'liso', FAS);
    cuad([xa, ya, z1], [xb, yb, z1], [xb, yb + e, z1], [xa, ya + e, z1], 'liso', FAS);
    // thin metal flashing along the top edge
    cuad([xa, ya + e - 0.07, z0 - 0.02], [xb, yb + e - 0.07, z0 - 0.02],
         [xb, yb + e, z0 - 0.02], [xa, ya + e, z0 - 0.02], 'metal', 0xa3a5a7);
  };
  slab(x0, yL, XA, yA);
  slab(XA, yA, x1, yR);
  pano('izq', z0, z1, yL, yL + e, x0, 'liso', FAS);
  pano('der', z0, z1, yR, yR + e, x1, 'liso', FAS);

  // rear wing roof and parapet
  techo(XL, 3.85, B, 23.7, 6.11, 'concreto', 0x99958f);
  caja(XL, 0.2, 6.1, 6.4, 17.6, 23.7, 'liso', W2);
  caja(3.7, 3.85, 6.1, 6.4, 17.6, 23.7, 'liso', W2);
  caja(0.2, 3.7, 6.1, 6.4, 23.55, 23.7, 'liso', W2);

  // upper floor: horizontal band of windows
  const wy0 = 4.6, wy1 = 6.1;
  const op = (nx) => ({vidrio: GL, marco: MR, nx: nx, ny: 1});
  ventana('frente', 2.3, 4.6, wy0, wy1, F, op(2));
  ventana('frente', 4.9, 8.0, wy0, wy1, F, op(3));
  ventana('frente', 8.35, 10.5, wy0, wy1, F, op(2));
  ventana('frente', 11.2, 12.4, wy0, wy1, FR, op(1));
  caja(2.15, 10.65, wy0 - 0.12, wy0, 0.14, F, 'liso', FAS);
  caja(11.05, 12.55, wy0 - 0.12, wy0, 0.74, FR, 'liso', FAS);
  aviso('frente', 2.75, 4.15, 5.0, 5.7, 0.2, 'SE VENDE', {fondo: 0xf2ece2, tinta: 0xd8562a});

  // projecting planter below the central window
  caja(4.0, 8.1, 3.85, 4.48, -0.25, F, 'liso', FAS);
  caja(4.2, 7.9, 3.7, 3.85, -0.1, F, 'liso', W2);

  // ground floor
  caja(XL, XC, 0, 0.35, F - 0.04, F, 'concreto', ZOC);
  caja(XC, XR, 0, 0.35, FR - 0.04, FR, 'concreto', ZOC);
  ventana('frente', 0.9, 3.6, 0.95, 2.6, F, op(3));
  ventana('frente', 4.4, 7.0, 0.95, 2.6, F, op(3));
  caja(0.8, 3.7, 0.83, 0.95, 0.16, F, 'liso', FAS);
  caja(4.3, 7.1, 0.83, 0.95, 0.16, F, 'liso', FAS);
  // entrance
  caja(7.7, 10.3, 0, 0.14, -0.4, F, 'concreto', ZOC);
  caja(7.95, 9.0, 0.14, 2.5, F - 0.06, F, 'metal', OSC);
  caja(8.82, 8.88, 1.0, 1.5, F - 0.12, F - 0.06, 'metal', 0xc5c5c2);
  ventana('frente', 9.05, 10.1, 0.14, 2.5, F, op(1));
  caja(7.7, 10.35, 2.7, 2.85, -0.4, F, 'liso', FAS);
  // side service door in the recess
  caja(11.3, 12.3, 0, 2.3, FR - 0.05, FR, 'metal', 0xd0d1d0);

  // back facade of the main body
  rejilla(4.4, 12.5, 0.8, 6.2, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.1, y0 + 1.6, B, op(2));
  }, {margenX: 0.4, margenY: 0.1});

  // rear wing: back windows and patio side
  ventana('fondo', 1.0, 2.9, 1.0, 2.4, 23.7, op(2));
  ventana('fondo', 1.0, 2.9, 3.9, 5.3, 23.7, op(2));
  for (let i = 0; i < 2; i++) {
    const a = 18.5 + i * 2.6;
    ventana('der', a, a + 1.6, 1.0, 2.4, 3.85, op(2));
    ventana('der', a, a + 1.6, 3.9, 5.3, 3.85, op(2));
  }
}
