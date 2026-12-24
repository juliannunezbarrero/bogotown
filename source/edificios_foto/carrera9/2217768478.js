export const medidas = { ancho: 10.8, fondo: 6.5, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf1f1ee, CREMA = 0xcdbf8c, CREMA2 = 0xb9a973, VERDE = 0x1f5a45;
  const TEJA = 0x50545a, TEJA2 = 0x34373c, VID = 0x55646c, MARCO = 0x33403a, GRIS = 0x9a9d9e;
  const XL = 3.3, XR = 9.9, XC = 6.7, YC = 5.6, ZB = 6.4;
  const XE = 10.7, YE = 4.02, XI = 3.18, YI = 3.55;
  const yDer = x => YC - (YC - YE) * (x - XC) / (XE - XC);
  const yIzq = x => YC - (YC - YI) * (XC - x) / (XC - XI);

  // ---- Main gabled volume ----
  caja(XL, XR, 0, 3.6, 0, ZB, 'liso', BLANCO);
  for (const z of [0, ZB]) {
    cuad([XL, 3.55, z], [XC, 3.55, z], [XC, YC, z], [XL, yIzq(XL), z], 'liso', BLANCO);
    cuad([XC, 3.55, z], [XR, 3.55, z], [XR, yDer(XR), z], [XC, YC, z], 'liso', BLANCO);
    // gable end closing the eave
    cuad([XR, 3.8, z], [XE, 3.92, z], [XE, YE, z], [XR, yDer(XR), z], 'liso', BLANCO);
  }
  // cream wall under the right-hand eave
  pano('der', 0, ZB, 0, yDer(XR), XR + 0.015, 'liso', CREMA);
  pano('izq', 0, ZB, 3.2, yIzq(XL), XL - 0.005, 'liso', BLANCO);
  // soffit
  cuad([XR, 3.86, 0], [XE, 3.94, 0], [XE, 3.94, ZB], [XR, 3.86, ZB], 'liso', CREMA2);
  // pier closing the porch at the back
  caja(XR - 0.05, XE - 0.02, 0, 3.95, 5.85, ZB, 'liso', CREMA);

  // ---- Tiled roof, laid in overlapping courses ----
  const Z0 = -0.1, Z1 = 6.5, N = 11;
  function faldon(xe, fy) {
    for (let i = 0; i < N; i++) {
      const xa = XC + (xe - XC) * i / N, xb = XC + (xe - XC) * (i + 1) / N;
      const ya = fy(xa) + 0.02, yb = fy(xb) + 0.06;
      cuad([xa, ya, Z0], [xb, yb, Z0], [xb, yb, Z1], [xa, ya, Z1], 'liso', i % 2 ? TEJA : 0x565a60);
      cuad([xb, yb, Z0], [xb, yb - 0.05, Z0], [xb, yb - 0.05, Z1], [xb, yb, Z1], 'liso', TEJA2);
    }
    // verges, front and back
    for (const z of [Z0, Z1]) {
      cuad([XC, YC + 0.05, z], [xe, fy(xe) + 0.06, z], [xe, fy(xe) - 0.06, z], [XC, YC - 0.07, z], 'liso', TEJA2);
    }
    cuad([XC, YC - 0.07, Z0], [xe, fy(xe) - 0.06, Z0], [xe, fy(xe) - 0.06, 0], [XC, YC - 0.07, 0], 'liso', 0x8b8a80);
  }
  faldon(XE, yDer);
  faldon(XI, yIzq);
  caja(XC - 0.11, XC + 0.11, YC - 0.03, 5.7, Z0, Z1, 'liso', TEJA2);

  // ---- Green gutter and downpipes ----
  caja(10.64, 10.8, 3.9, 4.06, Z0, Z1, 'metal', VERDE);
  caja(10.66, 10.76, 3.68, 3.92, -0.1, 0, 'metal', VERDE);
  caja(9.86, 10.76, 3.6, 3.7, -0.1, 0, 'metal', VERDE);
  caja(9.86, 9.97, 0, 3.7, -0.1, 0.02, 'metal', VERDE);
  caja(3.27, 3.36, 0, 3.55, -0.09, 0.02, 'metal', VERDE);

  // ---- Right side: long glazed strip and door under the eave ----
  ventana('der', 0.3, 4.4, 1.0, 3.45, XR + 0.015, {vidrio: VID, marco: MARCO, nx: 5, ny: 1});
  caja(XR, XR + 0.12, 0.9, 1.0, 0.22, 4.48, 'liso', CREMA2);
  caja(XR, XR + 0.07, 0, 2.3, 4.65, 5.6, 'liso', 0x5b4231);
  caja(XR, XR + 0.12, 1.0, 1.12, 5.42, 5.5, 'metal', GRIS);
  ventana('der', 4.65, 5.6, 2.35, 3.45, XR + 0.015, {vidrio: VID, marco: MARCO});

  // ---- Gable window facing the street ----
  caja(4.4, 5.75, 1.18, 1.28, -0.08, 0.02, 'liso', 0xd9d8d0);
  pano('frente', 4.42, 5.73, 1.28, 3.02, -0.01, 'liso', CREMA2);
  ventana('frente', 4.5, 5.65, 1.3, 2.95, -0.015, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---- Low flat-roofed volume on the left ----
  caja(0, XL + 0.02, 0, 3.1, 0.12, ZB, 'liso', BLANCO);
  caja(0, XL, 3.1, 3.3, 0.12, 0.3, 'liso', BLANCO);
  caja(0, XL, 3.1, 3.3, ZB - 0.18, ZB, 'liso', BLANCO);
  caja(0, 0.18, 3.1, 3.3, 0.3, ZB - 0.18, 'liso', BLANCO);
  inclinado(0.18, XL, 3.12, 0.3, 3.24, ZB - 0.18, 'metal', GRIS);
  // metal copings
  caja(0, XL - 0.02, 3.3, 3.36, 0.05, 0.34, 'metal', 0xb4b7b8);
  caja(0, 0.22, 3.3, 3.36, 0.34, ZB, 'metal', 0xb4b7b8);
  caja(0.22, XL - 0.02, 3.3, 3.36, ZB - 0.22, ZB, 'metal', 0xb4b7b8);
  ventana('frente', 0.4, 2.8, 1.3, 2.75, 0.12, {vidrio: VID, marco: 0xd5d8d6, nx: 4, ny: 1});
  caja(0.32, 2.88, 1.2, 1.3, 0.03, 0.14, 'liso', 0xd9d8d0);
  ventana('izq', 3.9, 4.9, 1.7, 2.6, 0.06, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  caja(0.03, 0.1, 1.7, 2.6, 3.9, 4.9, 'liso', BLANCO);

  // ---- Small white chimney with rounded cap ----
  caja(2.82, 3.22, 3.1, 4.05, 0.36, 0.76, 'liso', BLANCO);
  pano('frente', 2.93, 3.11, 3.72, 3.95, 0.352, 'liso', 0x2b2b2b);
  caja(2.78, 3.26, 4.05, 4.12, 0.32, 0.8, 'liso', 0xd8d6cd);
  caja(2.85, 3.19, 4.12, 4.2, 0.36, 0.76, 'liso', BLANCO);
  caja(2.93, 3.11, 4.2, 4.26, 0.36, 0.76, 'liso', BLANCO);

  // ---- Satellite dish on the left slope ----
  caja(3.78, 3.83, 3.75, 4.42, 0.68, 0.73, 'metal', 0x6d7073);
  const P = [];
  for (let k = 0; k < 8; k++) {
    const a = Math.PI * 2 * k / 8 + Math.PI / 8;
    P.push([3.805 + 0.33 * Math.cos(a), 4.42 + 0.33 * Math.sin(a), 0.67 + 0.1 * Math.sin(a)]);
  }
  cuad(P[0], P[1], P[2], P[3], 'liso', 0x85898b);
  cuad(P[0], P[3], P[4], P[7], 'liso', 0x85898b);
  cuad(P[4], P[5], P[6], P[7], 'liso', 0x85898b);

  // ---- Back facade (inferred) ----
  ventana('fondo', 0.8, 2.4, 1.3, 2.6, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 4.2, 5.8, 1.1, 2.8, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 7.2, 9.0, 0.1, 2.8, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
}
