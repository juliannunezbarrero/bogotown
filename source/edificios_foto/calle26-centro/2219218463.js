export const medidas = { ancho: 10.3, fondo: 13.5, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a4f45, LAD2 = 0x7d483f, BLANCO = 0xdedcd5, PIEDRA = 0xb79a68;
  const TEJA = 0x75665c, VID = 0x3d474d, MARCO = 0xe9e8e2, OSC = 0x35302d;
  const X0 = 0.32, X1 = 10.28, XM = 4.1, F = 0.1, ZR = 1.7, ZB = 11.05;

  // ---- Ground floor: recessed core with stone piers in front
  caja(X0, X1, 0, 2.9, 0.5, ZB, 'ladrillo', LAD2);
  const vanos = [[0.6, 2.5], [3.6, 5.7], [6.5, 7.4]];
  let x = X0;
  for (const [a, b] of vanos) {
    caja(x, a, 0, 2.9, F, 0.5, 'concreto', PIEDRA);
    caja(a, b, 2.45, 2.9, F, 0.5, 'concreto', PIEDRA);
    x = b;
  }
  caja(x, X1, 0, 2.9, F, 0.5, 'concreto', PIEDRA);
  // dark plinth
  caja(7.4, X1, 0, 0.35, F - 0.04, F, 'concreto', 0x7f6d50);
  // stone joints on the blank right-hand stretch
  for (let i = 1; i < 5; i++)
    pano('frente', 7.45, X1, 0.35 + i * 0.48, 0.38 + i * 0.48, F - 0.01, 'concreto', 0x94794f);
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 3; i++) {
      const xx = 7.9 + i * 0.85 + (j % 2) * 0.4;
      if (xx < 10.2) pano('frente', xx, xx + 0.03, 0.38 + j * 0.48, 0.83 + j * 0.48, F - 0.01, 'concreto', 0x94794f);
    }

  // left entrance with glazed metal gate
  ventana('frente', 0.65, 1.55, 0.05, 2.4, 0.5, {vidrio: 0x2c3233, marco: 0x5a5146, nx: 3, ny: 3});
  ventana('frente', 1.55, 2.45, 0.05, 2.4, 0.5, {vidrio: 0x2c3233, marco: 0x5a5146, nx: 3, ny: 3});
  // central shopfront
  caja(3.6, 5.7, 0, 0.4, 0.38, 0.5, 'concreto', 0x8d7650);
  ventana('frente', 3.65, 4.75, 0.4, 2.4, 0.5, {vidrio: 0x30383a, marco: 0x6b6258, nx: 2, ny: 2});
  ventana('frente', 4.75, 5.65, 0.4, 2.4, 0.5, {vidrio: 0x30383a, marco: 0x6b6258, nx: 1, ny: 2});
  // brown door
  pano('frente', 6.5, 7.4, 0, 2.45, 0.49, 'metal', 0x54402c);
  ventana('frente', 6.6, 7.3, 1.75, 2.35, 0.49, {vidrio: VID, marco: 0x54402c, nx: 2});
  caja(6.92, 6.97, 0.05, 1.7, 0.45, 0.5, 'metal', 0x3a2c1f);

  // canopies over the shops
  caja(X0, 3.1, 2.62, 2.76, -0.55, F, 'liso', 0xd9d5c9);
  caja(3.5, 5.85, 2.55, 2.68, -0.4, F, 'liso', 0x8a7a62);

  // ---- Second floor
  caja(X0, X1, 2.9, 6.2, F, ZB, 'ladrillo', LAD);
  caja(X0, X1, 2.86, 2.98, F - 0.06, F, 'concreto', 0x9b8263);
  // small yellow sign
  caja(1.15, 1.95, 3.15, 3.58, F - 0.06, F, 'liso', 0xd2ab3f);

  const vent = (a, b, y0, y1, nx) => {
    ventana('frente', a, b, y0, y1, F, {vidrio: VID, marco: MARCO, nx, ny: 2, grosor: 0.09});
    caja(a - 0.08, b + 0.08, y0 - 0.1, y0, F - 0.12, F, 'concreto', 0xc9c4b8);
  };
  vent(0.5, 2.7, 4.05, 5.4, 4);
  vent(3.6, 5.75, 4.05, 5.4, 4);

  // ---- Third floor: brick volume at the left, flush with the facade
  caja(X0, XM, 6.2, 8.7, F, ZB, 'ladrillo', LAD);
  vent(0.85, 2.5, 6.85, 8.2, 3);

  // ---- Third floor: white volume set back behind the terrace
  caja(XM, X1, 6.2, 8.7, ZR, ZB, 'liso', BLANCO);
  caja(XM, X1, 8.7, 8.93, ZR, 9.5, 'liso', BLANCO);
  techo(XM, X1, F, ZR, 6.22, 'concreto', 0x99928a);
  // terrace parapet with white coping
  caja(XM, X1, 6.2, 6.55, F, F + 0.15, 'ladrillo', LAD);
  caja(XM, X1, 6.55, 6.75, F - 0.1, F + 0.2, 'liso', BLANCO);
  caja(X1 - 0.15, X1, 6.2, 6.75, F + 0.2, ZR, 'liso', BLANCO);
  baranda('frente', XM, X1 - 0.03, 6.75, F + 0.05, {alto: 0.5, color: 0x6a6a68, cada: 0.22});
  baranda('der', F + 0.05, ZR, 6.75, X1 - 0.07, {alto: 0.5, color: 0x6a6a68, cada: 0.22});
  // terrace doors and windows
  ventana('frente', 4.35, 5.25, 6.25, 8.35, ZR, {vidrio: VID, marco: 0x6a5140, nx: 2, ny: 3});
  ventana('frente', 5.6, 7.05, 7.0, 8.35, ZR, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 7.65, 9.05, 7.0, 8.35, ZR, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});

  // ---- Low-pitched roof
  const ZC = 5.6, YC = 9.6, ZE = -0.25, YE = 8.72;
  const yf = z => YE + (YC - YE) * (z - ZE) / (ZC - ZE);
  const RX0 = 0.31, RX1 = 10.29, ZE2 = 1.25;
  cuad([RX0, YE, ZE], [XM + 0.2, YE, ZE], [XM + 0.2, YC, ZC], [RX0, YC, ZC], 'concreto', TEJA);
  cuad([XM + 0.2, yf(ZE2), ZE2], [RX1, yf(ZE2), ZE2], [RX1, YC, ZC], [XM + 0.2, YC, ZC], 'concreto', TEJA);
  cuad([RX0, YC, ZC], [RX1, YC, ZC], [RX1, 8.72, 11.09], [RX0, 8.72, 11.09], 'concreto', TEJA);
  // ridge
  caja(RX0, RX1, YC - 0.08, YC + 0.06, ZC - 0.12, ZC + 0.12, 'concreto', 0x665850);
  // eaves and fascias
  caja(RX0, XM + 0.2, YE - 0.14, YE, ZE, F, 'liso', 0x5c4a40);
  caja(XM, RX1, yf(ZE2) - 0.14, yf(ZE2), ZE2, ZR, 'liso', 0x5c4a40);
  // sheet ribs
  for (let i = 0; i < 17; i++) {
    const a = 0.45 + i * 0.6, z = a < XM + 0.15 ? ZE : ZE2;
    if (a + 0.06 > RX1) break;
    inclinado(a, a + 0.06, yf(z) + 0.02, z, YC + 0.02, ZC, 'concreto', 0x64564d);
  }
  // gable walls
  const gable = (gx, z0, mat, col) => {
    cuad([gx, 8.65, z0], [gx, 8.65, ZC], [gx, YC, ZC], [gx, yf(z0), z0], mat, col);
  };
  gable(X0, F, 'ladrillo', LAD);
  gable(XM, F, 'ladrillo', LAD);
  gable(X1, ZR, 'liso', BLANCO);
  cuad([X0, 8.65, ZC], [X0, 8.65, ZB], [X0, 8.72, ZB], [X0, YC, ZC], 'ladrillo', LAD);
  cuad([X1, 8.65, ZC], [X1, 8.65, ZB], [X1, 8.72, ZB], [X1, YC, ZC], 'liso', BLANCO);

  // ---- Lower back volume following the cut corner of the lot
  caja(X0, 8.7, 0, 6.0, ZB, 12.95, 'ladrillo', LAD2);
  caja(8.7, 9.55, 0, 6.0, ZB, 12.25, 'ladrillo', LAD2);
  techo(X0, 8.7, ZB, 12.95, 6.02, 'concreto', 0x8e8983);
  techo(8.7, 9.55, ZB, 12.25, 6.02, 'concreto', 0x8e8983);
  caja(X0, 8.7, 6.0, 6.4, 12.8, 12.95, 'ladrillo', LAD2);
  caja(X0, X0 + 0.15, 6.0, 6.4, ZB, 12.8, 'ladrillo', LAD2);
  caja(8.7, 9.55, 6.0, 6.4, 12.1, 12.25, 'ladrillo', LAD2);

  // back windows
  for (const a of [1.2, 3.9, 6.5]) {
    ventana('fondo', a, a + 1.4, 3.9, 5.2, 12.95, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    ventana('fondo', a, a + 1.4, 7.0, 8.2, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }
  ventana('fondo', 1.2, 2.6, 1.1, 2.3, 12.95, {vidrio: VID, marco: MARCO, nx: 2});
  pano('fondo', 4.1, 5.0, 0, 2.1, 12.96, 'metal', OSC);
  ventana('fondo', 6.5, 7.9, 1.1, 2.3, 12.95, {vidrio: VID, marco: MARCO, nx: 2});
}
