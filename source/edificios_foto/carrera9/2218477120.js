export const medidas = { ancho: 13.3, fondo: 26.6, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9cdb6, BLANCO = 0xe6e1d6, LADR = 0x9c5a40, TEJA = 0xa9603f, TEJA2 = 0x84452e;
  const MARRON = 0x4e3325, MARRON2 = 0x3a261c, VID = 0x33414a, MARCO = 0xeae6dc, ZOC = 0x7d6f63;
  const W = 13.2, ZF = 0.5, ZB = 11, EAVE = 6.0, RID = 8.6, ZR = 5.75;
  const S = (RID - EAVE) / (ZR - ZF);

  // main volume and rear wing
  caja(0, W, 0, 3.1, ZF, ZB, 'ladrillo', LADR);
  caja(0, W, 3.1, EAVE, ZF, ZB, 'liso', CREMA);
  caja(0, 5.5, 0, EAVE, ZB, 26.6, 'liso', CREMA);

  // main gable roof
  const zE = -0.15, yE = EAVE - S * (ZF - zE);
  inclinado(0, W, yE, zE, RID, ZR, 'liso', TEJA);
  inclinado(0, W, EAVE, ZB, RID, ZR, 'liso', TEJA);
  for (const x of [0, W]) {
    cuad([x, EAVE, ZF], [x, EAVE, ZB], [x, RID, ZR + 0.03], [x, RID, ZR - 0.03], 'liso', BLANCO);
  }
  // tile courses
  for (let i = 0; i < 33; i++) {
    const x = 0.1 + i * 0.4;
    cuad([x, yE + 0.03, zE], [x + 0.14, yE + 0.03, zE], [x + 0.14, RID + 0.03, ZR], [x, RID + 0.03, ZR], 'liso', TEJA2);
    cuad([x, EAVE + 0.03, ZB], [x + 0.14, EAVE + 0.03, ZB], [x + 0.14, RID + 0.03, ZR], [x, RID + 0.03, ZR], 'liso', TEJA2);
  }
  caja(0, W, RID - 0.1, RID + 0.1, ZR - 0.14, ZR + 0.14, 'liso', TEJA2);
  // eave: soffit, fascia and rafter tails
  caja(0, W, yE - 0.12, yE - 0.02, zE, ZF, 'liso', MARRON);
  for (let i = 0; i < 17; i++) {
    const x = 0.15 + i * 0.8;
    caja(x, x + 0.1, yE - 0.24, yE - 0.12, zE + 0.08, ZF, 'liso', MARRON2);
  }

  // rear wing roof, meeting the main back slope
  const RW = 7.4, zV = ZR + (RID - RW) / S;
  cuad([0, EAVE, ZB], [0, EAVE, 26.6], [2.75, RW, 26.6], [2.75, RW, zV], 'liso', TEJA);
  cuad([5.5, EAVE, ZB], [5.5, EAVE, 26.6], [2.75, RW, 26.6], [2.75, RW, zV], 'liso', TEJA);
  cuad([0, EAVE, 26.6], [5.5, EAVE, 26.6], [2.78, RW, 26.6], [2.72, RW, 26.6], 'liso', CREMA);
  caja(2.63, 2.87, RW - 0.1, RW + 0.07, zV, 26.6, 'liso', TEJA2);

  // chimney
  caja(10.6, 11.5, 6.5, 9.15, 6.6, 7.4, 'ladrillo', LADR);
  caja(10.5, 11.6, 9.15, 9.3, 6.5, 7.5, 'concreto', 0xa59d8e);

  // plinth and pilasters on the front
  caja(0, W, 0, 0.3, ZF - 0.06, ZF, 'concreto', ZOC);
  for (const x of [0, 5.5, 8.0, W - 0.3]) {
    caja(x, x + 0.3, 0, 3.0, ZF - 0.18, ZF, 'ladrillo', LADR);
  }

  // tiled canopy over the ground floor
  inclinado(0, W, 2.95, -0.75, 3.55, ZF, 'liso', TEJA);
  caja(0, W, 2.83, 2.93, -0.75, ZF, 'liso', MARRON);
  for (let i = 0; i < 33; i++) {
    const x = 0.1 + i * 0.4;
    cuad([x, 2.98, -0.75], [x + 0.14, 2.98, -0.75], [x + 0.14, 3.58, ZF], [x, 3.58, ZF], 'liso', TEJA2);
  }
  for (const x of [0, W]) {
    cuad([x, 2.9, -0.75], [x, 2.9, ZF], [x, 3.55, ZF], [x, 2.96, -0.75], 'liso', BLANCO);
  }

  // double garage door with vertical slats
  caja(0.45, 5.35, 0, 2.55, ZF - 0.08, ZF, 'metal', MARRON);
  for (let i = 0; i < 20; i++) {
    const x = 0.52 + i * 0.245;
    caja(x, x + 0.08, 0.1, 2.45, ZF - 0.12, ZF - 0.08, 'metal', MARRON2);
  }
  caja(2.85, 2.95, 0, 2.55, ZF - 0.14, ZF - 0.08, 'metal', 0x2a1c15);

  // entrance
  caja(6.05, 7.15, 0, 2.4, ZF - 0.08, ZF, 'liso', MARRON2);
  caja(6.98, 7.04, 0.95, 1.25, ZF - 0.13, ZF - 0.08, 'metal', 0xc0b080);
  ventana('frente', 7.25, 7.8, 0.35, 2.4, ZF, {vidrio: VID, marco: MARRON, ny: 3});
  caja(5.85, 7.95, 0, 0.14, ZF - 0.7, ZF, 'concreto', ZOC);

  // barred ground-floor living room window
  ventana('frente', 8.7, 12.5, 0.75, 2.45, ZF, {vidrio: VID, marco: MARCO, nx: 4});
  for (let i = 0; i < 15; i++) {
    const x = 8.8 + i * 0.255;
    caja(x, x + 0.03, 0.7, 2.5, ZF - 0.12, ZF - 0.09, 'metal', MARRON2);
  }
  for (const y of [0.7, 1.6, 2.46]) {
    caja(8.7, 12.5, y, y + 0.04, ZF - 0.12, ZF, 'metal', MARRON2);
  }

  // upper floor windows
  rejilla(0.3, W - 0.3, 3.9, 5.35, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF, {vidrio: VID, marco: MARCO, nx: 3});
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.12, y0, ZF - 0.15, ZF, 'liso', BLANCO);
  }, {margenX: 0.5, margenY: 0});

  // back of the main volume, facing the patio
  ventana('fondo', 6.4, 9.2, 0.1, 2.4, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 10.1, 12.3, 0.9, 2.4, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6.6, 8.8, 3.9, 5.3, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 10.1, 12.3, 3.9, 5.3, ZB, {vidrio: VID, marco: MARCO, nx: 2});

  // wing: patio side and rear end; the outer sides remain blank party walls
  for (let i = 0; i < 4; i++) {
    const z = 12.2 + i * 3.6;
    ventana('der', z, z + 1.9, 0.9, 2.4, 5.5, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', z, z + 1.9, 3.9, 5.3, 5.5, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 1.6, 3.9, 0.9, 2.4, 26.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 1.6, 3.9, 3.9, 5.3, 26.6, {vidrio: VID, marco: MARCO, nx: 2});
}
