export const medidas = { ancho: 8.1, fondo: 14.3, alto: 4.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8c4638, BRICK2 = 0x743a30, WHITE = 0xd9d9d2, WHITE2 = 0xb9bbb5;
  const TILE = 0xa8674a, TILE2 = 0x844b37, DARK = 0x2b2e31, CONC = 0xa39d92;
  const GLASS = 0x46535b, PLASTER = 0xc9c3b6;
  const W = 7.9;

  // ---- Main volumes, following the notched lot ----
  caja(0, W, 0, 3.0, 0, 4.5, 'ladrillo', BRICK);
  caja(0, 6.4, 0, 3.75, 4.5, 11.2, 'liso', PLASTER);
  caja(0, W, 0, 3.2, 11.2, 14.05, 'ladrillo', BRICK);

  // ---- Front tiled roof, sloping toward the street ----
  const yE = 2.97, zE = -0.5, yR = 3.8, zR = 4.5;
  const roofY = z => yE + (yR - yE) * (z - zE) / (zR - zE);
  inclinado(0, W, yE, zE, yR, zR, 'liso', TILE);
  for (let i = 0; i < 26; i++) {
    const x = 0.08 + i * 0.3;
    inclinado(x, x + 0.11, yE + 0.025, zE, yR + 0.025, zR, 'liso', TILE2);
    caja(x, x + 0.11, 2.9, 3.0, zE - 0.03, zE + 0.05, 'liso', TILE);
  }
  // eave soffit and fascia
  caja(0, W, 2.84, 2.95, zE, 0, 'liso', WHITE2);
  // gable infill on both sides and at the back
  cuad([0, 3.0, 0], [0, 3.0, 4.5], [0, yR, 4.5], [0, roofY(0), 0], 'ladrillo', BRICK);
  cuad([W, 3.0, 0], [W, 3.0, 4.5], [W, yR, 4.5], [W, roofY(0), 0], 'ladrillo', BRICK);
  pano('fondo', 6.4, W, 3.0, yR, 4.5, 'ladrillo', BRICK);
  // ridge cap
  caja(0, W, 3.74, 3.88, 4.42, 4.6, 'liso', TILE2);

  // ---- Set-back raised brick volume and pale roof ----
  caja(4.3, 6.4, 3.7, 4.5, 4.9, 8.4, 'ladrillo', BRICK2);
  caja(4.2, 6.4, 4.5, 4.62, 4.8, 8.5, 'concreto', CONC);
  ventana('frente', 4.75, 5.95, 3.98, 4.38, 4.9, {vidrio: GLASS, marco: WHITE, nx: 3});
  inclinado(0.1, 4.3, 3.78, 4.6, 4.2, 7.9, 'metal', WHITE2);
  inclinado(0.1, 4.3, 4.2, 7.9, 3.78, 11.1, 'metal', WHITE2);
  cuad([0.1, 3.75, 4.6], [0.1, 3.75, 11.1], [0.1, 3.78, 11.1], [0.1, 4.2, 7.9], 'liso', PLASTER);
  cuad([0.1, 3.75, 4.6], [0.1, 3.78, 4.6], [0.1, 4.2, 7.9], [0.1, 3.75, 7.9], 'liso', PLASTER);
  cuad([4.3, 3.75, 7.9], [4.3, 4.2, 7.9], [4.3, 3.78, 11.1], [4.3, 3.75, 11.1], 'liso', PLASTER);
  for (let i = 0; i < 14; i++) {
    const x = 0.2 + i * 0.3;
    inclinado(x, x + 0.06, 3.795, 4.6, 4.215, 7.9, 'metal', CONC);
  }
  techo(4.3, 6.4, 8.4, 11.2, 3.77, 'concreto', CONC);

  // ---- Rear block roof and parapet ----
  techo(0, W, 11.2, 14.05, 3.215, 'concreto', CONC);
  caja(0, W, 3.2, 3.45, 13.9, 14.05, 'ladrillo', BRICK2);
  caja(0, 0.15, 3.2, 3.45, 11.2, 13.9, 'ladrillo', BRICK2);
  caja(W - 0.15, W, 3.2, 3.45, 11.2, 13.9, 'ladrillo', BRICK2);

  // ---- Main facade: plinth and brick piers ----
  caja(1.15, 1.55, 0, 2.84, -0.1, 0, 'ladrillo', BRICK2);
  caja(4.35, 4.75, 0, 2.84, -0.1, 0, 'ladrillo', BRICK2);
  caja(7.6, W, 0, 2.84, -0.1, 0, 'ladrillo', BRICK2);
  caja(4.75, 7.6, 0, 0.4, -0.06, 0, 'concreto', CONC);

  // Dark barred entrance on the left
  ventana('frente', 0.1, 1.1, 0.08, 2.45, 0, {vidrio: 0x30383d, marco: DARK, nx: 2, ny: 2});
  for (let i = 0; i < 7; i++) {
    const x = 0.2 + i * 0.13;
    caja(x, x + 0.025, 0.08, 2.45, -0.09, 0, 'metal', DARK);
  }
  caja(0, 1.15, 2.5, 2.62, -0.08, 0, 'concreto', CONC);

  // White ribbed garage door with glazed upper strip
  caja(1.55, 4.35, 0.05, 2.65, -0.04, 0, 'metal', WHITE);
  ventana('frente', 1.65, 4.25, 2.1, 2.6, -0.04, {vidrio: GLASS, marco: WHITE, nx: 8, saliente: 0.04});
  for (let i = 0; i < 17; i++) {
    const x = 1.62 + i * 0.16;
    caja(x, x + 0.07, 0.1, 2.05, -0.075, -0.04, 'metal', i % 4 === 0 ? WHITE2 : WHITE);
  }
  for (const x of [2.46, 3.4]) {
    pano('frente', x, x + 0.02, 0.1, 2.08, -0.078, 'liso', 0x6d706e);
  }
  caja(1.55, 4.35, 1.05, 1.13, -0.085, -0.04, 'metal', WHITE2);
  caja(3.27, 3.33, 0.95, 1.2, -0.11, -0.04, 'metal', DARK);

  // White-framed window with security bars on the brick right-hand bay
  ventana('frente', 5.1, 7.25, 1.0, 2.4, 0, {vidrio: GLASS, marco: WHITE, nx: 4, ny: 2, grosor: 0.09});
  for (let i = 0; i < 13; i++) {
    const x = 5.2 + i * 0.16;
    caja(x, x + 0.025, 1.0, 2.4, -0.1, 0, 'metal', WHITE);
  }
  caja(5.0, 7.35, 0.88, 1.0, -0.14, 0, 'concreto', CONC);
  caja(5.0, 7.35, 2.4, 2.52, -0.08, 0, 'concreto', CONC);

  // ---- Courtyard side, back and inferred openings ----
  rejilla(5.2, 10.8, 1.0, 2.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 6.4, {vidrio: GLASS, marco: WHITE, nx: 2});
  }, {margenX: 0.35, margenY: 0.05});
  ventana('fondo', 0.8, 2.6, 1.0, 2.3, 14.05, {vidrio: GLASS, marco: WHITE, nx: 3});
  ventana('fondo', 5.2, 7.0, 1.0, 2.3, 14.05, {vidrio: GLASS, marco: WHITE, nx: 3});
  caja(3.4, 4.3, 0, 2.15, 14.05, 14.09, 'metal', WHITE2);

  // Concrete ring beam on the blank left party wall
  pano('izq', 4.5, 11.2, 2.85, 3.0, -0.01, 'concreto', CONC);
}
