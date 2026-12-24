export const medidas = { ancho: 9.5, fondo: 24.7, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xf3f3f0, SH = 0xd3d4d3, ROOF = 0x85807a;
  const GL = 0x59645f, FR = 0xe2e3e0, REJ = 0xeeeeec, GR = 0xb9bcbb;
  const XL = 0.25, XR = 9.4, XM = 6.0, ZP = 7.0, ZB = 11.5, ZE = 11.8;
  const yr = z => z <= ZP ? 5.9 + (z + 0.4) * 1.2 / 7.4 : 7.1 - (z - ZP) * 0.8 / 4.8;

  // ---- main two-storey volume, right part set back ----
  caja(XL, XM, 0, 5.45, 0.1, ZB, 'liso', W);
  caja(XM, XR, 0, 5.45, 1.6, ZB, 'liso', W);

  // gable walls up to the roof line
  const gable = (x, z0) => {
    cuad([x, 5.45, z0], [x, 5.45, ZP], [x, yr(ZP), ZP], [x, yr(z0), z0], 'liso', W);
    cuad([x, 5.45, ZP], [x, 5.45, ZB], [x, yr(ZB), ZB], [x, yr(ZP), ZP], 'liso', W);
  };
  gable(XL, 0.1);
  gable(XR, 0.75);
  pano('fondo', XL, XR, 5.45, yr(ZB), ZB, 'liso', W);

  // ---- low-pitched roof ----
  inclinado(0, XM, yr(-0.4), -0.4, yr(ZP), ZP, 'concreto', ROOF);
  inclinado(XM, XR, yr(0.75), 0.75, yr(ZP), ZP, 'concreto', ROOF);
  inclinado(0, XR, yr(ZP), ZP, yr(ZE), ZE, 'concreto', ROOF);

  // thick white front fascias, stepped with the plan
  caja(0, XM, 5.45, 5.9, -0.4, 0.1, 'liso', W2);
  caja(XM, XR, 5.45, yr(0.75), 0.75, 1.6, 'liso', W2);
  cuad([XM, 5.45, -0.4], [XM, 5.45, 0.8], [XM, yr(0.8), 0.8], [XM, yr(-0.4), -0.4], 'liso', W2);
  // rear eave
  cuad([0, yr(ZE) - 0.35, ZE], [XR, yr(ZE) - 0.35, ZE], [XR, yr(ZE), ZE], [0, yr(ZE), ZE], 'liso', W2);
  cuad([0, yr(ZE) - 0.35, ZE], [XR, yr(ZE) - 0.35, ZE], [XR, yr(ZB) - 0.35, ZB], [0, yr(ZB) - 0.35, ZB], 'liso', SH);

  // sloping barge board and soffit on the side street
  const barge = (z0, z1, h) => {
    cuad([0, yr(z0) - h, z0], [0, yr(z1) - h, z1], [0, yr(z1), z1], [0, yr(z0), z0], 'liso', W2);
    cuad([0, yr(z0) - h, z0], [0, yr(z1) - h, z1], [XL, yr(z1) - h, z1], [XL, yr(z0) - h, z0], 'liso', SH);
  };
  barge(-0.4, ZP, 0.42);
  barge(ZP, ZE, 0.42);

  // ---- upper floor, left: long corner window band ----
  ventana('frente', 0.36, 1.5, 3.9, 5.32, 0.1, {vidrio: GL, marco: FR, nx: 1, ny: 1});
  ventana('frente', 1.68, 3.35, 3.9, 5.32, 0.1, {vidrio: GL, marco: FR, nx: 1, ny: 1});
  ventana('frente', 3.53, 4.7, 3.9, 5.32, 0.1, {vidrio: GL, marco: FR, nx: 1, ny: 1});
  ventana('izq', 0.2, 1.4, 3.9, 5.32, XL, {vidrio: GL, marco: FR, nx: 1, ny: 1});
  caja(0.1, 4.85, 3.74, 3.88, -0.18, 0.1, 'liso', W2);
  caja(0.1, XL, 3.74, 3.88, 0.1, 1.5, 'liso', W2);
  caja(XL, 4.85, 2.92, 3.08, -0.18, 0.1, 'liso', W2);

  // ---- upper floor, right: four narrow windows between fins ----
  rejilla(6.2, 9.2, 4.0, 5.32, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.1, a1 - 0.1, y0, y1, 1.6, {vidrio: GL, marco: FR, grosor: 0.05, nx: 1, ny: 1});
  }, {margenX: 0, margenY: 0});
  for (let i = 0; i <= 4; i++) {
    const x = 6.2 + i * 0.75;
    caja(x - 0.07, x + 0.07, 3.95, 5.45, 1.4, 1.6, 'liso', W2);
  }
  caja(6.05, 9.35, 3.83, 3.97, 1.35, 1.6, 'liso', W2);

  // ---- right part, ground floor: forward wall with sloping top ----
  caja(6.1, XR, 0, 2.9, 1.12, 1.6, 'liso', W);
  cuad([6.1, 2.9, 1.12], [XR, 2.9, 1.12], [XR, 3.0, 1.12], [6.1, 3.6, 1.12], 'liso', W);
  cuad([6.1, 3.6, 1.12], [XR, 3.0, 1.12], [XR, 3.0, 1.6], [6.1, 3.6, 1.6], 'liso', W2);
  cuad([6.1, 2.9, 1.12], [6.1, 2.9, 1.6], [6.1, 3.6, 1.6], [6.1, 3.6, 1.12], 'liso', W);
  cuad([XR, 2.9, 1.12], [XR, 2.9, 1.6], [XR, 3.0, 1.6], [XR, 3.0, 1.12], 'liso', W);

  // ---- left part, ground floor ----
  ventana('frente', 0.6, 2.3, 0.9, 2.5, 0.1, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  pano('frente', 2.65, 3.55, 0, 2.4, 0.08, 'metal', 0xc9cbca);
  caja(2.57, 2.65, 0, 2.48, 0.03, 0.1, 'liso', W2);
  caja(3.55, 3.63, 0, 2.48, 0.03, 0.1, 'liso', W2);
  caja(2.65, 3.55, 2.4, 2.48, 0.03, 0.1, 'liso', W2);
  ventana('frente', 3.9, 5.5, 0.9, 2.5, 0.1, {vidrio: GL, marco: FR, nx: 6, ny: 1});

  // white barred enclosure in front of the entrance
  const ZF = -1.3;
  for (const x of [0.3, 1.7, 3.1, 4.5, 5.86]) {
    caja(x - 0.05, x + 0.05, 0, 2.7, ZF - 0.05, ZF + 0.05, 'metal', REJ);
  }
  for (const y of [0.1, 1.3, 2.6]) {
    caja(0.25, 5.91, y, y + 0.07, ZF - 0.04, ZF + 0.04, 'metal', REJ);
    caja(0.26, 0.34, y, y + 0.07, ZF, 0.12, 'metal', REJ);
    caja(5.82, 5.9, y, y + 0.07, ZF, 0.12, 'metal', REJ);
  }
  baranda('frente', 0.3, 5.86, 0.12, ZF, {alto: 2.5, color: REJ, cada: 0.16});
  baranda('izq', ZF, 0.1, 0.12, 0.3, {alto: 2.5, color: REJ, cada: 0.16});
  baranda('der', ZF, 0.1, 0.12, 5.86, {alto: 2.5, color: REJ, cada: 0.16});

  // ---- side street wall ----
  // roller shutter near the corner
  caja(0.2, XL, 0, 2.55, 1.6, 3.2, 'metal', GR);
  for (let i = 0; i < 13; i++) {
    caja(0.17, 0.2, 0.08 + i * 0.19, 0.17 + i * 0.19, 1.66, 3.14, 'metal', 0xd2d4d3);
  }
  caja(0.14, XL, 2.55, 2.68, 1.5, 3.3, 'liso', W2);
  // small twin slot window high in the gable
  ventana('izq', 5.7, 6.02, 4.75, 5.75, XL, {vidrio: GL, marco: FR, grosor: 0.05});
  ventana('izq', 6.12, 6.44, 4.75, 5.75, XL, {vidrio: GL, marco: FR, grosor: 0.05});
  caja(0.13, XL, 4.63, 4.73, 5.6, 6.54, 'liso', W2);
  // barred lower window and reddish plaque
  ventana('izq', 5.6, 6.6, 2.0, 3.3, XL, {vidrio: GL, marco: FR});
  for (let i = 0; i < 7; i++) {
    const z = 5.66 + i * 0.147;
    caja(0.12, 0.15, 1.95, 3.35, z - 0.015, z + 0.015, 'metal', REJ);
  }
  caja(0.12, XL, 1.92, 1.97, 5.58, 6.62, 'metal', REJ);
  caja(0.12, XL, 3.33, 3.38, 5.58, 6.62, 'metal', REJ);
  caja(0.08, XL, 1.95, 2.4, 5.2, 6.75, 'liso', 0xa65340);

  // ---- rear wing along the right boundary ----
  caja(3.8, XR, 0, 5.4, ZB, 24.7, 'liso', W);
  techo(3.95, XR - 0.15, ZB + 0.3, 24.55, 5.41, 'concreto', ROOF);
  caja(3.8, 3.95, 5.4, 5.6, ZE, 24.7, 'liso', W2);
  caja(XR - 0.15, XR, 5.4, 5.6, ZE, 24.7, 'liso', W2);
  caja(3.95, XR - 0.15, 5.4, 5.6, 24.55, 24.7, 'liso', W2);

  // low patio walls on the side street and the back
  caja(XL, 0.45, 0, 3.0, ZB, 24.7, 'liso', W);
  caja(0.45, 3.8, 0, 3.0, 24.5, 24.7, 'liso', W);
  caja(0.18, 0.5, 3.0, 3.1, ZB, 24.7, 'liso', SH);
  caja(0.5, 3.8, 3.0, 3.1, 24.45, 24.7, 'liso', SH);

  // patio-facing windows
  for (let i = 0; i < 4; i++) {
    const z = 12.9 + i * 2.9;
    ventana('izq', z, z + 1.6, 3.5, 4.8, 3.8, {vidrio: GL, marco: FR, nx: 2, ny: 1});
    ventana('izq', z, z + 1.6, 0.9, 2.3, 3.8, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  }
  ventana('fondo', 1.0, 3.0, 3.7, 5.0, ZB, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  ventana('fondo', 1.0, 3.0, 0.4, 2.4, ZB, {vidrio: GL, marco: FR, nx: 2, ny: 1});
}
