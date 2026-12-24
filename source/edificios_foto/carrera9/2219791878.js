export const medidas = { ancho: 9.7, fondo: 16.4, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e0, ZOCALO = 0x9a9b98, TEJA = 0xc3c7ca, JUNTA = 0xa9aeb2;
  const BORDE = 0xd2d4d4, VID = 0x3c464e, MARCO = 0x6d7376, PUERTA = 0x7d8588;
  const X0 = 0.05, X1 = 7.95, XM = 4, Z0 = 0.12, Z1 = 15.1;
  const ALERO = 5.7, CUM = 7.9;

  // Main two-storey volume
  caja(X0, X1, 0, ALERO, Z0, Z1, 'liso', BLANCO);

  // Gable ends, front and back
  for (const z of [Z0, Z1]) {
    cuad([XM, ALERO, z], [X0, ALERO, z], [XM, CUM, z], [X1, ALERO, z], 'liso', BLANCO);
  }

  // Pitched metal roof, ridge running front to back
  const zf = -0.2, zb = Z1 + 0.1, e = 0.06;
  cuad([X0, ALERO + e, zf], [X0, ALERO + e, zb], [XM, CUM + e, zb], [XM, CUM + e, zf], 'metal', TEJA);
  cuad([XM, CUM + e, zf], [XM, CUM + e, zb], [X1, ALERO + e, zb], [X1, ALERO + e, zf], 'metal', TEJA);

  // Bargeboards along the gable edges
  for (const z of [zf, zb]) {
    cuad([X0, ALERO - 0.12, z], [X0, ALERO + e, z], [XM, CUM + e, z], [XM, CUM - 0.12, z], 'liso', BORDE);
    cuad([XM, CUM - 0.12, z], [XM, CUM + e, z], [X1, ALERO + e, z], [X1, ALERO - 0.12, z], 'liso', BORDE);
  }
  // Front overhang soffit
  cuad([X0, ALERO - 0.1, zf], [XM, CUM - 0.1, zf], [XM, CUM - 0.1, Z0], [X0, ALERO - 0.1, Z0], 'liso', BORDE);
  cuad([XM, CUM - 0.1, zf], [X1, ALERO - 0.1, zf], [X1, ALERO - 0.1, Z0], [XM, CUM - 0.1, Z0], 'liso', BORDE);

  // Eave trims
  caja(X0 - 0.03, X0 + 0.06, ALERO - 0.12, ALERO + e, zf, zb, 'metal', JUNTA);
  caja(X1 - 0.06, X1 + 0.03, ALERO - 0.12, ALERO + e, zf, zb, 'metal', JUNTA);

  // Standing seams
  const n = 20;
  for (let i = 0; i <= n; i++) {
    const z = zf + 0.05 + (zb - zf - 0.1) * i / n;
    cuad([X0, ALERO + e, z], [X0, ALERO + e + 0.05, z], [XM, CUM + e + 0.05, z], [XM, CUM + e, z], 'metal', JUNTA);
    cuad([XM, CUM + e, z], [XM, CUM + e + 0.05, z], [X1, ALERO + e + 0.05, z], [X1, ALERO + e, z], 'metal', JUNTA);
  }
  // Ridge cap
  caja(XM - 0.13, XM + 0.13, CUM - 0.04, CUM + 0.14, zf, zb, 'metal', JUNTA);

  // Front facade: upper windows
  for (const a of [1.1, 5.3]) {
    ventana('frente', a, a + 1.6, 4.15, 5.25, Z0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    caja(a - 0.08, a + 1.68, 4.05, 4.15, Z0 - 0.1, Z0 + 0.02, 'concreto', BORDE);
  }
  // Slim string course between storeys
  caja(X0, X1, 2.95, 3.07, Z0 - 0.05, Z0 + 0.02, 'liso', BORDE);

  // Ground floor: plinth, metal gate, door and window
  caja(X0, 0.6, 0, 0.45, Z0 - 0.04, Z0 + 0.02, 'concreto', ZOCALO);
  caja(3.6, 4.25, 0, 0.45, Z0 - 0.04, Z0 + 0.02, 'concreto', ZOCALO);
  caja(5.25, X1, 0, 0.45, Z0 - 0.04, Z0 + 0.02, 'concreto', ZOCALO);

  caja(0.6, 3.6, 0, 2.6, Z0 - 0.05, Z0 + 0.02, 'metal', MARCO);
  rejilla(0.68, 3.52, 0.06, 2.52, 4, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, Z0 - 0.065, 'metal', PUERTA);
  }, {margenX: 0.03, margenY: 0.02});

  caja(4.25, 5.25, 0, 2.35, Z0 - 0.05, Z0 + 0.02, 'metal', MARCO);
  pano('frente', 4.33, 5.17, 0.05, 1.85, Z0 - 0.065, 'metal', PUERTA);
  pano('frente', 4.33, 5.17, 1.92, 2.27, Z0 - 0.065, 'vidrio', VID);

  ventana('frente', 5.7, 7.4, 1.05, 2.3, Z0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(5.62, 7.48, 0.95, 1.05, Z0 - 0.1, Z0 + 0.02, 'concreto', BORDE);

  // Low side annexes following the lot outline
  caja(X1 - 0.02, 9.55, 0, 2.8, 4.1, 6.15, 'liso', BLANCO);
  caja(X1 - 0.02, 9.57, 2.8, 2.92, 4.08, 6.17, 'metal', JUNTA);
  caja(X1 - 0.02, 8.82, 0, 3.1, 6.15, 15.4, 'liso', BLANCO);
  caja(X1 - 0.02, 8.85, 3.1, 3.22, 6.17, 15.42, 'metal', JUNTA);
  ventana('frente', 8.35, 9.2, 1.2, 2.2, 4.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // Low rear annex with lean-to roof
  caja(X0, 5.4, 0, 2.9, Z1 - 0.02, 16.2, 'liso', BLANCO);
  inclinado(X0, 5.4, 3.35, Z1, 2.92, 16.22, 'metal', TEJA);
  for (const x of [X0, 5.4]) {
    cuad([x, 2.88, Z1], [x, 3.35, Z1], [x, 2.92, 16.2], [x, 2.88, 16.2], 'liso', BLANCO);
  }

  // Right side upper windows; the left side is a blank party wall
  for (let i = 0; i < 4; i++) {
    const a = 1.6 + i * 3.5;
    ventana('der', a, a + 1.5, 4.0, 5.1, X1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // Back windows and door
  ventana('fondo', 1.2, 2.7, 4.1, 5.2, Z1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 5.3, 6.8, 4.1, 5.2, Z1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 0.8, 2.2, 1.1, 2.2, 16.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  pano('fondo', 3.6, 4.5, 0.02, 2.15, 16.22, 'metal', PUERTA);

  // Downpipe on the front right corner
  caja(7.8, 7.9, 0, ALERO - 0.1, Z0 - 0.09, Z0 + 0.01, 'metal', JUNTA);
}
