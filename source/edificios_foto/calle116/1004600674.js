export const medidas = { ancho: 9.8, fondo: 14.8, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe2d9c6, CREMA2 = 0xd6ccb8, MARCO = 0x24282a, VID = 0x66777d;
  const TEJA = 0xb0705a, TEJA2 = 0x935644, ALERO = 0x3a2f2a, LAD = 0x9a5a42;
  const XM = 5.95, XR = 9.6, ZB = 14.6, ZR = 7.4, YE = 8.15, YR = 10.6;

  // ---- main volumes ----
  caja(0, XM, 0, 8.0, 0.9, ZB, 'liso', CREMA);
  caja(XM, XR, 0, 8.0, 2.9, ZB, 'liso', CREMA);
  // projecting upper box, left
  caja(2.1, XM, 3.5, 8.0, 0.05, 0.9, 'liso', CREMA);
  // right side: middle storey and further projecting top storey
  caja(XM, XR, 2.2, 5.0, 2.5, 2.9, 'liso', CREMA);
  caja(XM, XR, 5.0, 8.0, 2.05, 2.9, 'liso', CREMA);
  // shadow lines under the projections
  caja(2.1, XM, 3.5, 3.58, 0.02, 0.05, 'liso', CREMA2);
  caja(XM, XR, 5.0, 5.08, 2.02, 2.05, 'liso', CREMA2);

  // ---- left facade ----
  // translucent glazed garage door
  ventana('frente', 2.35, 5.25, 0.08, 3.1, 0.9, {vidrio: 0x9aa9aa, marco: MARCO, grosor: 0.08, nx: 4, ny: 5});
  // small dark entrance opening beside the garage
  ventana('frente', 5.45, 5.82, 0.95, 1.85, 0.9, {vidrio: 0x2a2c2d, marco: MARCO, grosor: 0.05});
  // stacked small windows
  ventana('frente', 0.75, 1.95, 6.35, 7.25, 0.9, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  ventana('frente', 0.75, 1.95, 4.95, 5.9, 0.9, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  // large living room window
  ventana('frente', 2.4, 5.55, 4.6, 7.45, 0.05, {vidrio: VID, marco: MARCO, grosor: 0.09, nx: 3, ny: 2});
  // plinth
  caja(0, 2.3, 0, 0.25, 0.85, 0.9, 'concreto', 0x9c968a);
  caja(5.3, XM, 0, 0.25, 0.85, 0.9, 'concreto', 0x9c968a);

  // ---- right facade ----
  ventana('frente', 6.2, 9.45, 6.0, 7.85, 2.05, {vidrio: 0x5a6468, marco: MARCO, grosor: 0.08, nx: 4, ny: 1});
  ventana('frente', 6.7, 9.05, 3.1, 4.6, 2.5, {vidrio: 0x5a6468, marco: MARCO, grosor: 0.08, nx: 3, ny: 1});
  // horizontal ventilation band
  ventana('frente', 6.6, 9.0, 1.55, 1.85, 2.9, {vidrio: 0x3a3f41, marco: MARCO, grosor: 0.04, nx: 9, ny: 1});
  caja(XM, XR, 0, 0.25, 2.85, 2.9, 'concreto', 0x9c968a);

  // ---- low brick wall at the left edge of the forecourt ----
  caja(0, 0.2, 0, 1.0, -1.4, 0.9, 'ladrillo', LAD);
  caja(0, 0.24, 1.0, 1.08, -1.4, 0.9, 'concreto', 0xb0a898);

  // ---- back facade ----
  rejilla(0.4, 9.2, 0.4, 7.8, 3, 3, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0.5});

  // ---- eaves: dark fascia and soffit ----
  caja(0, XM, 8.0, YE, -0.25, ZB, 'liso', ALERO);
  caja(XM, XR, 8.0, YE, 1.7, ZB, 'liso', ALERO);
  caja(0, XM, 8.03, 8.13, -0.33, -0.25, 'metal', 0x2e2825);
  caja(XM, XR, 8.03, 8.13, 1.62, 1.7, 'metal', 0x2e2825);

  // ---- tiled gable roof ----
  inclinado(0, XM, YE, -0.25, YR, ZR, 'liso', TEJA);
  inclinado(XM, XR, YE, 1.7, YR, ZR, 'liso', TEJA);
  inclinado(0, XR, YR, ZR, YE, ZB, 'liso', TEJA);
  // rows of tiles
  for (let i = 0; i < 24; i++) {
    const x = 0.12 + i * 0.4;
    const z0 = x + 0.12 < XM ? -0.25 : 1.7;
    if (x + 0.12 > XR) continue;
    inclinado(x, x + 0.12, YE + 0.03, z0, YR + 0.03, ZR, 'liso', TEJA2);
    inclinado(x, x + 0.12, YR + 0.03, ZR, YE + 0.03, ZB, 'liso', TEJA2);
  }
  caja(0, XR, YR - 0.08, YR + 0.1, ZR - 0.13, ZR + 0.13, 'liso', TEJA2);

  // gable ends
  cuad([0, YE, -0.25], [0, YR, ZR], [0, YE, ZR], [0, YE, 3], 'liso', CREMA2);
  cuad([0, YE, ZR], [0, YR, ZR], [0, YE, ZB], [0, YE, 11], 'liso', CREMA2);
  cuad([XR, YE, 1.7], [XR, YR, ZR], [XR, YE, ZR], [XR, YE, 4], 'liso', CREMA2);
  cuad([XR, YE, ZR], [XR, YR, ZR], [XR, YE, ZB], [XR, YE, 11], 'liso', CREMA2);
  // step between the two front roof planes
  cuad([XM, YE, -0.25], [XM, YR, ZR], [XM, YE, ZR], [XM, YE, 3], 'liso', CREMA2);

  // dark rooftop volume visible behind the ridge
  caja(1.4, 2.7, 8.1, 11.4, 8.6, 10.4, 'concreto', 0x55585a);
  caja(1.35, 2.75, 11.4, 11.5, 8.55, 10.45, 'concreto', 0x6a6d6e);
}
