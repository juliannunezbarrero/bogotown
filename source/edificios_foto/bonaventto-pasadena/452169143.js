export const medidas = { ancho: 12.4, fondo: 24.3, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e2d8, TEJA = 0xb5583f, TEJA2 = 0x94432f, CAFE = 0x5e3024, CAFE2 = 0x45221a;
  const VID = 0x34424c, MARCO = 0x4a2c20, ZOC = 0x8d857a;
  const X0 = 0.05, X1 = 12.25, ZF = 0.8, ZB = 16.05;

  // Main two-storey volume
  caja(X0, X1, 0, 5.2, ZF, ZB, 'liso', BLANCO);

  // Main gabled tile roof, ridge parallel to the street
  const ZE = 0.35, YE = 5.05, ZR = 8.4, YR = 8.8, ZK = 16.1, YK = 5.2;
  inclinado(X0, X1, YE, ZE, YR, ZR, 'liso', TEJA);
  inclinado(X0, X1, YR, ZR, YK, ZK, 'liso', TEJA);
  for (let i = 0; i < 31; i++) {
    const x = X0 + 0.1 + i * 0.395;
    inclinado(x, x + 0.13, YE + 0.03, ZE, YR + 0.03, ZR, 'liso', TEJA2);
    inclinado(x, x + 0.13, YR + 0.03, ZR, YK + 0.03, ZK, 'liso', TEJA2);
  }
  caja(X0, X1, YR - 0.12, YR + 0.1, ZR - 0.14, ZR + 0.14, 'liso', TEJA2);
  // Front eave: fascia and soffit
  caja(X0, X1, 4.93, 5.07, ZE, ZF + 0.02, 'liso', CAFE);
  // Gable walls
  for (const x of [X0, X1]) {
    cuad([x, 5.2, ZF], [x, YR - 0.03, ZR], [x, 5.2, ZB], [x, 5.2, ZR], 'liso', BLANCO);
  }

  // Dormers
  for (const c of [3.4, 8.9]) {
    caja(c - 0.9, c + 0.9, 5.9, 7.4, 2.6, 5.4, 'liso', BLANCO);
    cuad([c - 0.9, 7.4, 2.6], [c, 8.05, 2.6], [c + 0.9, 7.4, 2.6], [c, 7.4, 2.6], 'liso', BLANCO);
    cuad([c - 1.1, 7.3, 2.35], [c, 8.1, 2.35], [c, 8.1, 6.9], [c - 1.1, 7.3, 5.2], 'liso', TEJA);
    cuad([c + 1.1, 7.3, 2.35], [c, 8.1, 2.35], [c, 8.1, 6.9], [c + 1.1, 7.3, 5.2], 'liso', TEJA);
    caja(c - 0.08, c + 0.08, 8.0, 8.16, 2.35, 6.8, 'liso', TEJA2);
    ventana('frente', c - 0.68, c + 0.68, 6.3, 7.3, 2.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }

  // Chimney
  caja(10.6, 11.4, 7.2, 9.3, 9.2, 10.0, 'ladrillo', 0x9c5a44);
  caja(10.5, 11.5, 9.3, 9.45, 9.1, 10.1, 'concreto', 0xb5aea2);

  // Oblique ground-floor front, following the lot line
  const XP = 8.08;
  const zf = x => 0.72 - 0.0854 * x;
  const ob = (a, b, y0, y1, d, mat, col) =>
    cuad([a, y0, zf(a) - d], [b, y0, zf(b) - d], [b, y1, zf(b) - d], [a, y1, zf(a) - d], mat, col);
  ob(X0, XP, 0, 2.95, 0, 'liso', BLANCO);
  cuad([XP, 0, zf(XP)], [XP, 0, ZF], [XP, 2.95, ZF], [XP, 2.95, zf(XP)], 'liso', BLANCO);
  cuad([X0, 0, zf(X0)], [X0, 0, ZF], [X0, 2.95, ZF], [X0, 2.95, zf(X0)], 'liso', BLANCO);
  cuad([X0, 2.95, zf(X0)], [XP, 2.95, zf(XP)], [XP, 2.95, ZF], [X0, 2.95, ZF], 'liso', BLANCO);
  ob(X0, XP, 0, 0.3, 0.015, 'concreto', ZOC);

  // Wide brown garage door
  ob(0.65, 5.75, 0, 2.55, 0.03, 'liso', CAFE2);
  for (let i = 0; i < 20; i++) {
    const a = 0.75 + i * 0.246;
    ob(a, a + 0.2, 0.08, 2.45, 0.05, 'liso', CAFE);
  }
  ob(3.17, 3.23, 0.02, 2.5, 0.065, 'liso', CAFE2);
  ob(0.7, 5.7, 1.85, 1.95, 0.065, 'liso', CAFE2);

  // Entrance door with glazed side strip
  ob(6.2, 7.75, 0, 2.5, 0.03, 'liso', CAFE2);
  ob(6.28, 7.25, 0.05, 2.42, 0.05, 'liso', CAFE);
  ob(7.33, 7.67, 0.15, 2.42, 0.05, 'vidrio', VID);
  ob(6.45, 7.08, 1.35, 2.2, 0.065, 'liso', CAFE2);
  ob(6.45, 7.08, 0.3, 1.15, 0.065, 'liso', CAFE2);

  // Tile skirt above garage and entrance
  const skirt = (a, b, up, col) =>
    cuad([a, 2.85 + up, zf(a) - 0.3], [b, 2.85 + up, zf(b) - 0.3], [b, 3.3 + up, ZF], [a, 3.3 + up, ZF], 'liso', col);
  skirt(X0, XP + 0.1, 0, TEJA);
  for (let i = 0; i < 20; i++) {
    const a = 0.12 + i * 0.405;
    skirt(a, a + 0.13, 0.025, TEJA2);
  }
  ob(X0, XP + 0.1, 2.73, 2.87, 0.3, 'liso', CAFE);
  cuad([X0, 2.75, zf(X0) - 0.3], [XP + 0.1, 2.75, zf(XP + 0.1) - 0.3], [XP + 0.1, 2.75, ZF], [X0, 2.75, ZF], 'liso', CAFE);

  // Right ground-floor bay with barred window
  caja(XP, X1, 0, 0.3, ZF - 0.04, ZF, 'concreto', ZOC);
  ventana('frente', 9.0, 11.5, 0.95, 2.4, ZF, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  caja(8.85, 11.65, 0.82, 0.94, ZF - 0.15, ZF, 'concreto', 0xc9c2b5);
  for (let i = 1; i < 12; i++) {
    const x = 9.0 + i * 2.5 / 12;
    caja(x - 0.012, x + 0.012, 0.93, 2.42, ZF - 0.12, ZF - 0.09, 'metal', 0x2b2725);
  }
  caja(8.95, 11.55, 2.4, 2.45, ZF - 0.13, ZF, 'metal', 0x2b2725);

  // Upper-floor windows
  for (const [a, b, n] of [[0.9, 3.1, 3], [4.5, 6.7, 3], [9.0, 11.4, 3]]) {
    ventana('frente', a, b, 3.55, 4.75, ZF, {vidrio: VID, marco: MARCO, nx: n, ny: 1});
    caja(a - 0.12, b + 0.12, 3.42, 3.54, ZF - 0.12, ZF, 'concreto', 0xc9c2b5);
  }

  // Rear one-storey wing with lean-to tile roof
  const WX = 5.15, WZ = 24.2;
  caja(X0, WX, 0, 2.7, ZB, WZ, 'liso', BLANCO);
  inclinado(X0, WX, 3.7, ZB, 2.72, WZ, 'liso', TEJA);
  for (let i = 0; i < 13; i++) {
    const x = X0 + 0.08 + i * 0.4;
    inclinado(x, x + 0.13, 3.73, ZB, 2.75, WZ, 'liso', TEJA2);
  }
  for (const x of [X0, WX]) {
    cuad([x, 2.7, ZB], [x, 3.7, ZB], [x, 2.72, WZ], [x, 2.7, WZ], 'liso', BLANCO);
  }
  ventana('der', 17.2, 19.2, 0.9, 2.2, WX, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 20.6, 22.6, 0.9, 2.2, WX, {vidrio: VID, marco: MARCO, nx: 2});
  pano('fondo', 2.0, 2.95, 0, 2.1, WZ + 0.02, 'liso', CAFE);

  // Rear facade of the main volume
  ventana('fondo', 6.3, 9.3, 0.1, 2.35, ZB, {vidrio: VID, marco: MARCO, nx: 4, saliente: 0.04});
  ventana('fondo', 10.1, 11.5, 1.0, 2.3, ZB, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  for (const a of [1.4, 6.3, 9.7]) {
    ventana('fondo', a, a + 1.8, 3.8, 4.85, ZB, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  }

  // Small attic windows in the gables
  ventana('der', 7.8, 9.0, 6.2, 7.2, X1, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  ventana('izq', 7.8, 9.0, 6.2, 7.2, X0, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
}
