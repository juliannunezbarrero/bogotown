export const medidas = { ancho: 7.8, fondo: 10.0, alto: 11.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROUGH = 0xb5734f, ROUGH2 = 0xa4623f, TALL = 0xb1826a, RED = 0x96564a, SIDE = 0xa8694c;
  const CON = 0x8f887c, CON2 = 0x77726a, YEL = 0xc8942a, DARK = 0x25231f, ZINC = 0x85827b, ZINC2 = 0x69645d;
  const GL = 0x3b4247, FR = 0x2d2622;
  const XM = 3.5, W = 7.8, D = 10;

  // ===== LEFT VOLUME: rough brick house =====
  caja(0, XM, 0, 3.0, 0.4, D, 'liso', YEL);
  caja(0, XM, 3.0, 6.0, 0.4, D, 'ladrillo', ROUGH);
  // yellow ground floor details
  caja(0, 0.15, 0, 3.0, 0.3, 0.4, 'liso', 0xb07f20);
  caja(1.55, 1.7, 0, 3.0, 0.3, 0.4, 'liso', 0xd6a336);
  caja(3.2, XM, 0, 3.0, 0.3, 0.4, 'liso', 0xd6a336);
  caja(0, XM, 2.72, 3.0, 0.3, 0.4, 'liso', 0xd6a336);
  caja(0, XM, 0, 0.25, 0.34, 0.4, 'liso', 0x5b4a2c);
  ventana('frente', 0.45, 1.35, 1.95, 2.55, 0.4, {vidrio: 0x596468, marco: 0xb9b9b2, nx: 2});
  pano('frente', 1.95, 2.85, 0, 2.3, 0.38, 'liso', DARK);
  caja(1.87, 1.95, 0, 2.38, 0.32, 0.4, 'metal', 0x4a3a22);
  caja(2.85, 2.93, 0, 2.38, 0.32, 0.4, 'metal', 0x4a3a22);
  caja(1.87, 2.93, 2.3, 2.38, 0.32, 0.4, 'metal', 0x4a3a22);
  // porch roof and charred beam
  inclinado(0, XM, 2.78, -0.9, 3.2, 0.4, 'metal', 0x77716a);
  inclinado(0, XM, 2.72, -0.9, 3.14, 0.4, 'liso', 0x4a4038);
  caja(0, XM, 2.7, 2.79, -0.92, -0.85, 'metal', 0x4b443c);
  for (let i = 0; i < 4; i++) {
    const x = 0.05 + i * 1.12;
    cuad([x, 2.62, -0.85], [x, 2.75, -0.85], [x, 3.17, 0.4], [x, 3.0, 0.4], 'liso', 0x4b3a2a);
  }
  caja(0, XM, 3.2, 3.6, 0.3, 0.4, 'concreto', 0x2e2b29);
  // main storey windows
  ventana('frente', 0.35, 2.0, 3.98, 5.6, 0.4, {vidrio: GL, marco: FR, nx: 2});
  caja(0.25, 2.1, 3.88, 3.97, 0.33, 0.4, 'concreto', CON2);
  ventana('frente', 2.65, 3.22, 5.02, 5.7, 0.4, {vidrio: 0x4a5355, marco: FR});
  // irregular mortar patches and block courses
  caja(2.2, 2.42, 3.6, 5.95, 0.37, 0.4, 'ladrillo', ROUGH2);
  caja(3.32, XM, 3.6, 6.0, 0.36, 0.4, 'ladrillo', ROUGH2);
  // projecting slab / beam
  caja(0, XM, 6.0, 6.28, 0, D, 'concreto', CON2);
  caja(0, XM, 6.2, 6.3, -0.08, 0.1, 'concreto', CON);
  // unfinished upper storey with open bay
  caja(0, 0.5, 6.28, 8.7, 0.08, 0.28, 'ladrillo', ROUGH);
  caja(0.5, 1.95, 6.28, 7.1, 0.08, 0.28, 'ladrillo', ROUGH);
  caja(0.5, 1.95, 8.35, 8.7, 0.08, 0.28, 'ladrillo', ROUGH);
  caja(1.95, XM, 6.28, 8.7, 0.08, 0.28, 'ladrillo', ROUGH);
  caja(0.42, 2.03, 8.28, 8.38, 0.05, 0.28, 'concreto', CON2);
  caja(1.93, 2.08, 7.1, 8.3, 0.05, 0.28, 'concreto', CON2);
  caja(0, 0.2, 6.28, 8.7, 0.28, 5, 'ladrillo', ROUGH2);
  caja(0, 0.2, 6.28, 7.3, 5, D, 'ladrillo', ROUGH2);
  caja(0.2, XM, 6.28, 7.3, D - 0.2, D, 'ladrillo', ROUGH2);
  caja(0.2, XM, 6.28, 8.7, 3.2, 3.4, 'ladrillo', 0x5a3a2b);
  techo(0.2, XM, 0.28, D - 0.2, 6.3, 'concreto', 0x7c776e);
  // hanging printed cloth at the left end
  caja(0, 0.42, 6.95, 8.72, 0.03, 0.08, 'liso', 0xaaa9a4);
  for (let i = 0; i < 6; i++) pano('frente', 0.05, 0.37, 7.2 + i * 0.23, 7.26 + i * 0.23, 0.02, 'liso', 0x6d6d6b);
  // loose corrugated sheets on top
  inclinado(0, 1.95, 8.62, -0.3, 9.1, 3.5, 'metal', ZINC2);
  inclinado(1.8, 2.75, 8.66, -0.45, 9.2, 3.5, 'metal', ZINC);
  inclinado(2.65, XM, 8.6, -0.35, 9.0, 3.5, 'metal', 0x7a6a5c);
  for (let i = 0; i < 9; i++) {
    const x = 1.85 + i * 0.19;
    const y0 = x < 2.7 ? 8.69 : 8.63, y1 = x < 2.7 ? 9.23 : 9.03, z0 = x < 2.7 ? -0.45 : -0.35;
    inclinado(x, x + 0.06, y0, z0, y1, 3.5, 'metal', 0xa09a90);
  }
  caja(0.05, 0.2, 8.7, 9.8, 2.0, 2.15, 'concreto', CON);
  caja(1.6, 1.75, 8.7, 9.95, 2.0, 2.15, 'concreto', CON);
  caja(0.05, 0.2, 7.3, 10.1, 4.8, 4.95, 'concreto', CON);
  caja(1.6, 1.75, 6.3, 10.2, 4.8, 4.95, 'concreto', CON);
  cuad([0, 9.55, 1.4], [2.0, 9.75, 1.4], [2.0, 10.15, 5.2], [0, 9.95, 5.2], 'metal', ZINC2);
  // left and back faces
  caja(0, 0.04, 3.0, 3.25, 0.4, D, 'concreto', CON2);
  ventana('fondo', 0.8, 2.3, 4.0, 5.3, D - 0.06, {vidrio: GL, marco: FR, nx: 2, saliente: 0.04});

  // ===== RIGHT VOLUME: tall brick building =====
  caja(XM, W, 0, 5.1, 0.4, D, 'ladrillo', RED);
  caja(XM, W, 5.1, 10.7, 0, D, 'ladrillo', TALL);
  // cantilevered slab
  caja(XM, W, 5.05, 5.4, -0.05, 0.6, 'concreto', CON);
  // subtle floor band
  caja(XM, W, 7.78, 7.98, -0.03, 0.05, 'concreto', 0x9f8a78);
  // upper windows, two per storey
  const cols = [[3.95, 5.3], [6.05, 7.4]];
  const rows = [[6.2, 7.6], [8.65, 10.05]];
  for (const r of rows) for (const c of cols) {
    ventana('frente', c[0], c[1], r[0], r[1], 0, {vidrio: 0x5b6062, marco: FR, nx: 2});
    caja(c[0] - 0.06, c[1] + 0.06, r[0] - 0.08, r[0], -0.08, 0, 'concreto', 0x9a8776);
  }
  // red storey: wide window and door with stair
  ventana('frente', 3.8, 5.75, 3.5, 4.8, 0.4, {vidrio: 0x3a3f42, marco: FR, nx: 3});
  caja(3.72, 5.83, 3.41, 3.5, 0.32, 0.4, 'concreto', CON2);
  caja(6.7, 7.5, 2.6, 4.75, 0.34, 0.4, 'metal', 0x8b8b86);
  pano('frente', 6.8, 7.4, 2.62, 4.65, 0.33, 'metal', 0xb3b3ad);
  pano('frente', 6.87, 7.33, 4.15, 4.55, 0.32, 'vidrio', 0x59625f);
  const n = 13;
  for (let i = 0; i < n; i++) {
    const x = 3.9 + i * 0.2;
    caja(x, x + 0.2, 0, (i + 1) * 0.2, -0.6, 0.4, 'concreto', i % 2 ? 0x827c72 : 0x8a847a);
  }
  caja(6.5, W, 0, 2.6, -0.6, 0.4, 'concreto', CON2);
  baranda('frente', 6.5, W, 2.6, -0.55, {alto: 0.9, color: 0x3a3632, cada: 0.16});
  // cornice and brick parapet
  caja(XM, W, 10.42, 10.72, -0.3, 0.1, 'concreto', CON2);
  caja(XM, W, 10.72, 11.65, -0.25, -0.05, 'ladrillo', SIDE);
  caja(XM, XM + 0.2, 10.7, 11.65, -0.05, D, 'ladrillo', SIDE);
  caja(W - 0.2, W, 10.7, 11.65, -0.05, D, 'ladrillo', SIDE);
  caja(XM + 0.2, W - 0.2, 10.7, 11.65, D - 0.2, D, 'ladrillo', SIDE);
  caja(XM, W, 11.65, 11.75, -0.27, -0.03, 'concreto', CON);
  caja(XM, XM + 0.22, 11.65, 11.75, -0.03, D, 'concreto', CON);
  caja(W - 0.22, W, 11.65, 11.75, -0.03, D, 'concreto', CON);
  caja(XM + 0.22, W - 0.22, 11.65, 11.75, D - 0.22, D, 'concreto', CON);
  for (const x of [XM, 5.55, W - 0.22])
    caja(x, x + 0.22, 10.72, 11.65, -0.28, -0.05, 'concreto', 0x9a8472);
  techo(XM + 0.2, W - 0.2, -0.05, D - 0.2, 10.73, 'concreto', 0x7d786f);
  // exposed left party wall: rough brick with concrete frame
  pano('izq', 0, D, 6.3, 10.7, XM - 0.015, 'ladrillo', SIDE);
  for (const z of [0, 3.25, 6.5, D - 0.25])
    caja(XM - 0.04, XM, 6.3, 11.65, z, z + 0.25, 'concreto', CON);
  caja(XM - 0.05, XM, 10.42, 10.72, 0, D, 'concreto', CON);
  caja(XM - 0.04, XM, 7.78, 8.0, 0, D, 'concreto', CON);
  // right party wall: brick panels between a flush concrete frame
  for (const z of [0.4, 3.4, 6.6, D - 0.25])
    pano('der', z, z + 0.25, 0, 10.7, W - 0.001 + 0.001, 'concreto', CON);
  for (const y of [2.5, 5.1, 7.78, 10.42])
    pano('der', 0.4, D, y, y + 0.25, W, 'concreto', CON);
  // back facade
  for (const y of [3.5, 6.2, 8.65]) for (const c of cols)
    ventana('fondo', c[0], c[1], y, y + 1.2, D - 0.06, {vidrio: GL, marco: FR, nx: 2, saliente: 0.04});
  for (const y of [3.5, 6.2, 8.65]) for (const c of cols)
    pano('fondo', c[0], c[1], y, y + 1.2, D, 'vidrio', GL);
  pano('fondo', 0.8, 2.3, 4.0, 5.3, D, 'vidrio', GL);
}
