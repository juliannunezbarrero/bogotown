export const medidas = { ancho: 45.4, fondo: 1.4, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x626366, RED = 0xc23a35, REDD = 0xa9302d, DARK = 0x34363b, GREY = 0xa4a6a8,
        LIGHT = 0xc9cbcc, BLUE = 0x2f4761, YEL = 0xe0a020, GLASS = 0x2b343c, STEEL = 0x8b8f93, BACK = 0x8f9092;
  const zb = x => 1.395 - 0.01595 * (x - 1.5);
  const X1 = 5.5, X2 = 38, X3 = 45.4, ZR = 0.4;

  // ---------- Grey brick volume (left), with its chamfered rear corner ----------
  const HB = 9.8;
  caja(0.3, 1.5, 0, HB, 0, 1.0, 'ladrillo', BRICK);
  caja(1.5, X1, 0, HB, 0, zb(X1), 'ladrillo', BRICK);
  cuad([0, 0, 0], [0.3, 0, 0], [0.3, HB, 0], [0, HB, 0], 'ladrillo', BRICK);
  cuad([0, 0, 0], [0.3, 0, 1.0], [0.3, HB, 1.0], [0, HB, 0], 'ladrillo', BRICK);
  cuad([0, HB, 0], [0.3, HB, 0], [0.3, HB, 1.0], [0, HB, 0.01], 'concreto', BACK);
  cuad([0.3, 0, 1.0], [1.5, 0, zb(X1)], [1.5, HB, zb(X1)], [0.3, HB, 1.0], 'ladrillo', BRICK);
  cuad([0.3, HB, 1.0], [1.5, HB, 1.0], [1.5, HB, zb(X1)], [0.31, HB, 1.0], 'concreto', BACK);
  caja(0.3, X1, HB - 0.12, HB, -0.04, 0.1, 'metal', 0x55575a);
  // upper window with pale header panel
  caja(0.5, 3.4, 7.05, 7.55, -0.06, 0.05, 'liso', LIGHT);
  ventana('frente', 0.5, 3.4, 6.2, 7.05, 0, {vidrio: GLASS, marco: LIGHT, nx: 3, ny: 1});
  caja(0.4, 3.5, 6.08, 6.2, -0.1, 0.05, 'concreto', GREY);
  // ground floor openings
  ventana('frente', 3.5, 5.3, 0.05, 3.3, 0, {vidrio: 0x1d2227, marco: 0x4a4d50, nx: 2, ny: 2});
  ventana('frente', 0.7, 2.9, 0.9, 3.3, 0, {vidrio: GLASS, marco: 0x4a4d50, nx: 3, ny: 2});

  // ---------- Main body, recessed; rear follows the oblique lot line ----------
  const N = 10;
  for (let i = 0; i < N; i++) {
    const a = X1 + (X3 - X1) * i / N, b = X1 + (X3 - X1) * (i + 1) / N;
    const z1 = zb(b);
    caja(a, b, 0, 9.4, ZR, z1, 'liso', i < 8 ? DARK : 0x505356);
    techo(a, b, ZR, z1, 9.42, 'concreto', 0x85878a);
    pano('fondo', a, b, 0, 9.4, z1 + 0.004, 'concreto', BACK);
    caja(a, b, 9.3, 9.5, z1 - 0.12, z1, 'metal', GREY);
    ventana('fondo', a + 0.7, b - 0.7, 6.6, 7.6, z1 + 0.004, {vidrio: GLASS, marco: STEEL, nx: 3, saliente: 0.001});
  }

  // ---------- Red portal: left leg and long roof beam ----------
  caja(X1, X1 + 1.6, 0, 9.5, -0.12, ZR + 0.1, 'liso', RED);
  caja(X1 + 1.6, X2, 8.7, 9.5, -0.12, ZR + 0.1, 'liso', RED);
  caja(X1, X2, 9.44, 9.53, -0.16, ZR + 0.1, 'metal', REDD);
  for (let x = X1 + 1.6; x < X2 - 0.5; x += 2.4)
    pano('frente', x, x + 0.03, 8.7, 9.44, -0.125, 'liso', REDD);
  for (let y = 1.6; y < 9; y += 1.6)
    pano('frente', X1, X1 + 1.6, y, y + 0.03, -0.125, 'liso', REDD);

  // ---------- Recessed upper storey ----------
  const U0 = X1 + 1.6, UM = 29;
  // dark upper glazing under the beam
  rejilla(U0, X2, 7.72, 8.7, 13, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZR, {vidrio: 0x25292f, marco: 0x3c3f44, grosor: 0.05, nx: 2});
  }, {margenX: 0, margenY: 0});
  // long pale sunshade with horizontal blades
  caja(U0, UM, 7.42, 7.7, 0.02, ZR, 'metal', LIGHT);
  caja(U0, UM, 7.26, 7.32, 0.1, ZR, 'metal', GREY);
  // ribbon window
  rejilla(U0, UM, 6.55, 7.26, 11, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZR, {vidrio: 0x46525c, marco: LIGHT, grosor: 0.05, nx: 3});
  }, {margenX: 0, margenY: 0});
  // blank grey panels at the right part of the recess
  caja(UM, X2, 6.5, 7.7, 0.2, ZR, 'liso', 0x85888b);
  for (let x = UM + 1.8; x < X2 - 0.5; x += 1.8)
    pano('frente', x, x + 0.03, 6.5, 7.7, 0.195, 'liso', 0x65686b);
  caja(UM - 0.12, UM + 0.12, 6.5, 8.7, 0.1, ZR, 'metal', STEEL);

  // ---------- Right volume in light grey panels ----------
  caja(X2, X3, 6.5, 9.6, -0.15, ZR + 0.1, 'liso', GREY);
  caja(X2, X3, 9.55, 9.66, -0.19, ZR + 0.1, 'metal', LIGHT);
  for (let k = 1; k < 4; k++)
    pano('frente', X2, X3, 6.5 + k * 0.77, 6.53 + k * 0.77, -0.155, 'liso', 0x7d8083);
  for (let k = 1; k < 4; k++)
    pano('frente', X2 + k * 1.85, X2 + k * 1.85 + 0.03, 6.5, 9.55, -0.155, 'liso', 0x7d8083);

  // ---------- Continuous canopy: red, then blue, then yellow ----------
  const C0 = 3.2, C1 = 24;
  // tapered left tip
  cuad([C0, 5.95, -1.45], [C0 + 0.9, 5.5, -1.45], [C0 + 0.9, 6.5, -1.45], [C0, 6.2, -1.45], 'liso', RED);
  cuad([C0, 5.95, 0], [C0 + 0.9, 5.5, 0], [C0 + 0.9, 5.5, -1.45], [C0, 5.95, -1.45], 'liso', REDD);
  cuad([C0, 6.2, 0], [C0 + 0.9, 6.5, 0], [C0 + 0.9, 6.5, -1.45], [C0, 6.2, -1.45], 'metal', LIGHT);
  cuad([C0, 5.95, 0], [C0, 6.2, 0], [C0, 6.2, -1.45], [C0, 5.95, -1.45], 'liso', RED);
  caja(C0 + 0.9, C1, 5.5, 6.05, -1.45, ZR, 'liso', RED);
  // the part in front of the brick and the recess share the same metal top band
  caja(C0 + 0.9, C1, 6.05, 6.5, -1.38, ZR, 'metal', 0xb4b7b9);
  caja(C1, X2, 5.55, 6.55, -1.45, ZR, 'liso', BLUE);
  caja(X2, X3, 5.55, 6.55, -1.45, ZR, 'liso', YEL);
  caja(C1, X3, 5.43, 5.55, -1.38, ZR, 'metal', LIGHT);
  for (let x = C1 + 2; x < X3 - 0.5; x += 2)
    pano('frente', x, x + 0.03, 5.55, 6.55, -1.455, 'liso', x < X2 ? 0x24384e : 0xb9821a);

  // ---------- Lower storey: clerestory, pale band, shopfront ----------
  rejilla(U0, X3, 4.5, 5.43, 16, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZR, {vidrio: GLASS, marco: 0x55595d, grosor: 0.05, nx: 2});
  }, {margenX: 0, margenY: 0});
  caja(U0, X3, 3.8, 4.5, 0.05, ZR, 'liso', LIGHT);
  for (let x = U0 + 2.4; x < X3 - 0.5; x += 2.4)
    pano('frente', x, x + 0.03, 3.8, 4.5, 0.045, 'liso', 0x9da0a2);
  rejilla(U0, X3, 0.25, 3.8, 14, 1, (a0, a1, y0, y1, i) => {
    const door = i === 4 || i === 5 || i === 11;
    ventana('frente', a0 + 0.08, a1 - 0.08, door ? 0.04 : y0, y1, ZR,
      {vidrio: door ? 0x3c4a54 : 0x20262c, marco: door ? LIGHT : 0x4b4f53, nx: door ? 2 : 3, ny: 2});
    if (!door) caja(a0, a1, 0, 0.25, ZR - 0.08, ZR, 'concreto', 0x77797b);
  }, {margenX: 0, margenY: 0});

  // slim wall piers
  for (let i = 1; i < 7; i++) {
    const x = U0 + (X3 - U0) * i / 7;
    caja(x - 0.15, x + 0.15, 0, 3.8, 0.12, ZR, 'concreto', GREY);
  }

  // ---------- Canopy columns ----------
  for (const x of [8.6, 15.2, 21.8, 28.4])
    caja(x - 0.28, x + 0.28, 0, 5.5, -1.1, -0.6, 'concreto', 0x9b9ea1);
  for (const x of [36.4, 38.8, 44.6])
    caja(x - 0.25, x + 0.25, 0, 5.5, -1.1, -0.6, 'liso', YEL);

  // ---------- Right end wall ----------
  pano('der', ZR, 0.69, 0, 6.5, X3 - 0.0005 + 0.0005, 'liso', GREY);
}
