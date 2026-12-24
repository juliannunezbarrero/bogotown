export const medidas = { ancho: 10.5, fondo: 19.5, alto: 7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa5614a, LAD2 = 0x8b4e3b, CONC = 0xa79c8e, TEJA = 0xa9583c;
  const AZUL = 0x3f68b4, VID = 0x2b3336, BLANCO = 0xd9d8d0, OSC = 0x4a4540;
  const X0 = 0.15, X1 = 10.35, ZB = 19.3, H = 4.7, ZR = 8;

  // Single-storey brick volume
  caja(X0, X1, 0, H, 0, ZB, 'ladrillo', LAD);
  // Concrete plinth
  caja(0.08, 10.42, 0, 0.35, -0.07, 19.37, 'concreto', 0x8c8478);

  // Low parapet and coping around the front flat roof
  caja(X0, X1, H, 4.95, 0, 0.2, 'ladrillo', LAD);
  caja(X0, X0 + 0.2, H, 4.95, 0.2, ZR, 'ladrillo', LAD);
  caja(X1 - 0.2, X1, H, 4.95, 0.2, ZR, 'ladrillo', LAD);
  caja(0.07, 10.43, 4.95, 5.05, -0.08, 0.28, 'concreto', CONC);
  caja(0.07, 0.43, 4.95, 5.05, 0.28, ZR, 'concreto', CONC);
  caja(10.07, 10.43, 4.95, 5.05, 0.28, ZR, 'concreto', CONC);
  techo(X0 + 0.2, X1 - 0.2, 0.2, ZR, H + 0.02, 'concreto', 0x8d8a84);

  // Main facade: group of three windows with white grilles
  const V = [[4.1, 5.9], [6.45, 8.2], [8.7, 10.1]];
  const y0 = 1.95, y1 = 3.65;
  for (const [a, b] of V) {
    ventana('frente', a, b, y0, y1, 0, {vidrio: VID, marco: BLANCO, grosor: 0.07, saliente: 0.06, nx: 6, ny: 2});
    caja(a - 0.08, b + 0.08, y0 - 0.12, y0, -0.12, 0, 'concreto', CONC);
    caja(a - 0.08, b + 0.08, y1, y1 + 0.2, -0.03, 0, 'ladrillo', LAD2);
  }
  // Darker brick course below the parapet
  caja(X0, X1, 4.3, 4.42, -0.03, 0, 'ladrillo', LAD2);

  // Raised rear body with blue clerestory band
  caja(X0, X1, H, 5.8, ZR, ZB, 'ladrillo', LAD);
  pano('izq', ZR + 0.3, ZB - 0.3, 4.8, 5.65, X0 - 0.02, 'metal', AZUL);
  pano('der', ZR + 0.3, ZB - 0.3, 4.8, 5.65, X1 + 0.02, 'metal', AZUL);
  pano('frente', X0 + 0.4, X1 - 0.4, 5.08, 5.65, ZR - 0.02, 'metal', AZUL);
  for (let i = 0; i <= 6; i++) {
    const z = ZR + 0.3 + i * (ZB - ZR - 0.7) / 6;
    caja(X0 - 0.06, X0, 4.75, 5.8, z, z + 0.1, 'metal', BLANCO);
    caja(X1, X1 + 0.06, 4.75, 5.8, z, z + 0.1, 'metal', BLANCO);
  }

  // Terracotta gabled roof
  const ZM = 13.65, YE = 5.88, YC = 6.9;
  inclinado(0.02, 10.48, YE, 7.65, YC, ZM, 'liso', TEJA);
  inclinado(0.02, 10.48, YE, 19.45, YC, ZM, 'liso', TEJA);
  for (const x of [X0, X1]) {
    cuad([x, 5.8, ZR], [x, 5.8, ZM], [x, 5.8, ZB], [x, 6.87, ZM], 'ladrillo', LAD);
  }
  // Eaves and ridge
  caja(0.02, 10.48, 5.76, 5.9, 7.62, ZR, 'liso', TEJA);
  caja(0.02, 10.48, 5.76, 5.9, ZB, 19.48, 'liso', TEJA);
  caja(0.02, X0, 5.76, 5.9, ZR, ZB, 'liso', TEJA);
  caja(X1, 10.48, 5.76, 5.9, ZR, ZB, 'liso', TEJA);
  caja(0.02, 10.48, 6.82, 6.97, ZM - 0.12, ZM + 0.12, 'liso', 0x8f4a34);
  // Tile ribs
  for (let i = 0; i <= 20; i++) {
    const x = 0.05 + i * 0.515;
    inclinado(x, x + 0.08, YE + 0.025, 7.65, YC + 0.025, ZM, 'liso', 0x8f4a34);
    inclinado(x, x + 0.08, YE + 0.025, 19.45, YC + 0.025, ZM, 'liso', 0x8f4a34);
  }

  // Left side: entrance and windows
  caja(0.08, X0, 0.35, 2.75, 2.0, 3.3, 'metal', OSC);
  caja(0.03, X0, 2.75, 2.9, 1.8, 3.5, 'concreto', CONC);
  for (const z of [4.6, 7.4, 10.2, 13.0, 15.8]) {
    ventana('izq', z, z + 1.8, y0, y1, X0, {vidrio: VID, marco: BLANCO, nx: 6, ny: 2});
    caja(0.04, X0, y0 - 0.12, y0, z - 0.08, z + 1.88, 'concreto', CONC);
  }
  // Right side
  for (const z of [1.8, 4.6, 10.2, 13.0, 15.8]) {
    ventana('der', z, z + 1.8, y0, y1, X1, {vidrio: VID, marco: BLANCO, nx: 6, ny: 2});
    caja(X1, 10.46, y0 - 0.12, y0, z - 0.08, z + 1.88, 'concreto', CONC);
  }
  // Back
  for (const x of [1.0, 7.7]) {
    ventana('fondo', x, x + 1.8, y0, y1, ZB, {vidrio: VID, marco: BLANCO, nx: 6, ny: 2});
    caja(x - 0.08, x + 1.88, y0 - 0.12, y0, ZB, 19.42, 'concreto', CONC);
  }
  caja(4.6, 5.8, 0.35, 2.75, ZB, 19.38, 'metal', OSC);
}
