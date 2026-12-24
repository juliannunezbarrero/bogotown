export const medidas = { ancho: 12.9, fondo: 9.8, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedbd3, CREMA = 0xd3c8b6, LATERAL = 0xb9a189, LOSA = 0xc4bcae;
  const LADR = 0x9c5f49, TEJA = 0x8a5040, OSC = 0x2f3234, VID = 0x46525a, VOSC = 0x2b343a;
  const X1 = 12.8, ZB = 9.7, XM = 6.7;
  const pisos = [3.3, 6.1, 8.9];
  const H = 2.8, TI = 11.7, TD = 12.0;

  // ---- main volumes ----
  caja(0, X1, 0, 3.3, 0.7, ZB, 'liso', 0xcbc4b8);
  caja(0, XM, 3.0, TI, 0.2, ZB, 'liso', BLANCO);
  caja(XM, X1, 3.0, TD, 0, ZB, 'liso', CREMA);
  // exposed side wall, slightly browner
  pano('der', 0.02, ZB, 0, TD, X1 + 0.01, 'concreto', LATERAL);
  caja(X1 - 0.3, X1, 0, 3.05, 0, 0.75, 'liso', CREMA);
  caja(0, X1, 0, 0.12, 0.15, 0.75, 'concreto', 0x8f8b84);

  // ---- parapets ----
  caja(0, XM, TI, TI + 0.5, 0.2, 0.38, 'liso', BLANCO);
  caja(0, 0.18, TI, TI + 0.5, 0.38, ZB, 'liso', BLANCO);
  caja(0, XM, TI, TI + 0.5, ZB - 0.18, ZB, 'liso', BLANCO);
  caja(0, XM, TI + 0.5, TI + 0.58, 0.12, 0.42, 'concreto', LOSA);
  caja(XM, X1, TD, TD + 0.5, 0, 0.18, 'liso', CREMA);
  caja(X1 - 0.18, X1, TD, TD + 0.5, 0.18, ZB, 'liso', LATERAL);
  caja(XM, X1, TD, TD + 0.5, ZB - 0.18, ZB, 'liso', CREMA);
  caja(XM, XM + 0.18, TD, TD + 0.5, 0.18, 3.6, 'liso', CREMA);
  caja(XM - 0.05, X1 + 0.05, TD + 0.5, TD + 0.6, -0.08, 0.24, 'concreto', LOSA);
  techo(0.18, XM, 0.38, ZB - 0.18, TI + 0.02, 'concreto', 0x8c8780);
  techo(XM + 0.18, X1 - 0.18, 0.18, ZB - 0.18, TD + 0.02, 'concreto', 0x8c8780);

  // ---- brick attic set back on the roof ----
  const ax0 = 1.0, ax1 = 9.6, az0 = 3.6, az1 = 9.4, yA = 13.4, yR = 14.5;
  caja(ax0, ax1, TI, yA, az0, az1, 'ladrillo', LADR);
  inclinado(ax0, ax1, yA, az0, yR, 6.2, 'liso', TEJA);
  techo(ax0, ax1, 6.2, 6.8, yR, 'liso', TEJA);
  inclinado(ax0, ax1, yR, 6.8, yA, az1, 'liso', TEJA);
  for (const x of [ax0, ax1]) {
    cuad([x, yA, az0], [x, yR, 6.2], [x, yR, 6.8], [x, yA, az1], 'ladrillo', LADR);
  }
  caja(ax0, ax1, yA - 0.1, yA + 0.03, az0 - 0.12, az0, 'concreto', LOSA);
  ventana('frente', 2.0, 3.8, 12.35, 13.2, az0, {vidrio: VID, marco: 0xd8d4cb, nx: 3});
  ventana('frente', 5.0, 6.6, 12.35, 13.2, az0, {vidrio: VID, marco: 0xd8d4cb, nx: 3});
  caja(10.5, 11.7, TD, TD + 1.3, 6.8, 8.2, 'liso', 0xb7b2a8);

  // ---- left bay: wide flush windows ----
  pisos.forEach((y, i) => {
    for (const a of [0.55, 3.75]) {
      const b = a + 2.5;
      ventana('frente', a, b, y + 0.95, y + 2.35, 0.2, {vidrio: VID, marco: 0xa9a8a3, grosor: 0.06, nx: 4});
      caja(a - 0.1, b + 0.1, y + 0.83, y + 0.93, 0.08, 0.22, 'concreto', LOSA);
      caja(a - 0.1, b + 0.1, y + 2.38, y + 2.46, 0.1, 0.22, 'concreto', LOSA);
    }
    if (i > 0) caja(0, XM, y - 0.06, y + 0.02, 0.16, 0.22, 'liso', 0xc9c5bc);
  });
  // coloured display strip in the first-floor window
  pano('frente', 3.9, 6.1, 4.33, 4.68, 0.12, 'liso', 0xb8678c);
  caja(3.9, 6.1, 4.33, 4.68, 0.125, 0.22, 'liso', 0xb8678c);

  // ---- right bay: large dark windows with balconies ----
  const b0 = 7.6, b1 = 11.9;
  pisos.forEach((y) => {
    ventana('frente', b0 + 0.15, b1 - 0.15, y + 0.12, y + 1.95, 0, {vidrio: VOSC, marco: OSC, grosor: 0.08, nx: 4});
    ventana('frente', b0 + 0.15, b1 - 0.15, y + 1.95, y + 2.42, 0, {vidrio: VID, marco: OSC, grosor: 0.07, nx: 4});
    // slab and low solid upstand
    caja(b0, b1, y - 0.12, y + 0.06, -0.9, 0.02, 'concreto', LOSA);
    caja(b0, b1, y + 0.06, y + 0.5, -0.9, -0.78, 'liso', CREMA);
    caja(b0, b0 + 0.12, y + 0.06, y + 0.5, -0.78, 0.02, 'liso', CREMA);
    caja(b1 - 0.12, b1, y + 0.06, y + 0.5, -0.78, 0.02, 'liso', CREMA);
    // thin dark railing
    baranda('frente', b0, b1, y + 0.5, -0.84, {alto: 0.5, color: OSC, cada: 0.36});
    baranda('izq', -0.84, 0, y + 0.5, b0 + 0.06, {alto: 0.5, color: OSC, cada: 0.36});
    baranda('der', -0.84, 0, y + 0.5, b1 - 0.06, {alto: 0.5, color: OSC, cada: 0.36});
    // window hood
    caja(b0, b1, y + 2.46, y + 2.56, -0.2, 0.02, 'concreto', LOSA);
  });
  // vertical joint between the two bays
  caja(XM - 0.08, XM + 0.08, 3.0, TI + 0.5, -0.04, 0.24, 'liso', 0xbdb4a5);

  // ---- ground floor: recessed shops between piers ----
  for (const x of [0, 3.15, 6.5, 9.6]) {
    caja(x, x + 0.35, 0, 3.05, 0.2, 0.75, 'liso', 0xd9d4ca);
  }
  // left shops
  ventana('frente', 0.45, 2.1, 0.45, 2.45, 0.7, {vidrio: VID, marco: 0xc9c9c5, nx: 2});
  ventana('frente', 2.15, 3.1, 0.12, 2.45, 0.7, {vidrio: VOSC, marco: 0xc9c9c5});
  ventana('frente', 3.6, 4.6, 0.12, 2.45, 0.7, {vidrio: VOSC, marco: 0xc9c9c5});
  ventana('frente', 4.65, 6.4, 0.45, 2.45, 0.7, {vidrio: VID, marco: 0xc9c9c5, nx: 2});
  // right shops
  ventana('frente', 6.95, 8.1, 0.12, 2.45, 0.7, {vidrio: VOSC, marco: OSC, nx: 2});
  ventana('frente', 8.15, 9.5, 0.45, 2.45, 0.7, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 10.05, 11.3, 0.45, 2.45, 0.7, {vidrio: VID, marco: OSC, nx: 2});
  // residential entrance
  caja(11.4, 12.4, 0.12, 2.45, 0.6, 0.72, 'metal', 0x4b3d34);
  ventana('frente', 11.55, 12.25, 1.2, 2.3, 0.6, {vidrio: VOSC, marco: 0x3a302a, nx: 2, saliente: 0.03});

  // sign bands (lettering is not legible in the photos)
  caja(0.35, 6.4, 2.5, 3.0, 0.12, 0.72, 'liso', 0xe6e3dc);
  caja(0.45, 3.05, 2.58, 2.92, 0.06, 0.14, 'liso', 0xc9ccd0);
  caja(3.6, 6.3, 2.58, 2.92, 0.06, 0.14, 'liso', 0xb9566f);
  caja(6.85, 12.5, 2.5, 3.0, -0.05, 0.72, 'liso', 0xdcd8c9);
  caja(6.95, 9.5, 2.58, 2.92, -0.11, -0.03, 'liso', 0x8c3f68);
  caja(9.75, 12.35, 2.58, 2.92, -0.11, -0.03, 'liso', 0x7f9474);
  // thin canopy above the shops
  caja(XM, X1, 3.0, 3.1, -0.35, 0.02, 'concreto', LOSA);
  caja(0, XM, 3.0, 3.1, -0.1, 0.22, 'concreto', LOSA);

  // ---- right side: mostly blank, few small windows ----
  for (const y of pisos) {
    ventana('der', 6.2, 7.3, y + 1.1, y + 2.2, X1 + 0.01, {vidrio: VID, marco: 0x8d8981, nx: 2, saliente: 0.05});
  }

  // ---- back facade ----
  for (const y of pisos) {
    rejilla(0.5, X1 - 0.5, y + 0.95, y + 2.25, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0xa9a8a3, nx: 2});
    }, {margenX: 0.5, margenY: 0});
  }
  ventana('fondo', 1.2, 3.2, 1.1, 2.3, ZB, {vidrio: VID, marco: 0xa9a8a3, nx: 2});
  caja(5.6, 6.6, 0, 2.2, ZB - 0.05, ZB + 0.05, 'metal', 0x5a5650);
  ventana('fondo', 9.2, 11.2, 1.1, 2.3, ZB, {vidrio: VID, marco: 0xa9a8a3, nx: 2});
}
