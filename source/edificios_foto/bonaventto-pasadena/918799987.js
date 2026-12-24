export const medidas = { ancho: 11, fondo: 25.5, alto: 4.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa85c42, BRICK2 = 0xa98260, WHITE = 0xe6e6e2, CAP = 0x8b8983,
        BAR = 0xf0f0ee, GLASS = 0x9fb0b4, DARK = 0x2c3032, PAVE = 0x95604e, ROOF = 0x8f8f8a;
  const F = 5.3;   // front plane of the house, set back behind the front yard
  const B = 22;    // back plane of the house

  // ---------- ground slab, yards ----------
  caja(0, 11, 0, 0.08, 0, 25.5, 'concreto', 0x8d8980);
  techo(0.25, 4.4, 0.25, 10, 0.095, 'ladrillo', PAVE);
  techo(4.4, 10.8, 0.25, F, 0.095, 'liso', 0x59603f);

  // ---------- house volumes ----------
  caja(4.1, 11, 0, 2.7, F, B, 'liso', WHITE);
  caja(0, 4.1, 0, 2.7, 10, B, 'liso', WHITE);
  caja(0, 0.2, 0, 2.7, F, 10, 'liso', WHITE);
  // roof slabs and fascias: the right one projects further
  caja(0, 3.75, 2.68, 3.1, F - 0.2, B, 'liso', WHITE);
  caja(3.75, 11, 2.62, 3.1, F - 0.75, B + 0.2, 'liso', WHITE);
  caja(0, 3.75, 3.1, 3.17, F - 0.24, B, 'concreto', CAP);
  caja(3.72, 11, 3.1, 3.18, F - 0.8, B + 0.22, 'concreto', CAP);
  techo(0.1, 10.9, F, B - 0.1, 3.19, 'concreto', ROOF);
  for (let i = 1; i < 9; i++) caja(0.1, 10.9, 3.17, 3.23, F + i * 1.85, F + i * 1.85 + 0.08, 'concreto', 0x7d7c77);

  // brick chimney block rising through the roof
  caja(5.6, 7.15, 0, 2.62, F - 0.3, F + 0.05, 'ladrillo', BRICK2);
  caja(5.65, 7.1, 3.1, 3.72, F + 0.2, F + 1.3, 'ladrillo', BRICK2);
  caja(5.58, 7.17, 3.72, 3.82, F + 0.13, F + 1.37, 'ladrillo', 0x92694c);
  caja(5.75, 7.0, 3.82, 3.92, F + 0.3, F + 1.2, 'concreto', CAP);
  // skylights
  for (const z of [11, 16]) {
    caja(4.6, 6.2, 3.17, 3.4, z, z + 1.4, 'metal', 0xb5b8b8);
    techo(4.68, 6.12, z + 0.08, z + 1.32, 3.41, 'vidrio', GLASS);
  }

  // ---------- house front ----------
  // brick piers
  caja(4.1, 4.6, 0, 2.62, F - 0.15, F + 0.05, 'ladrillo', BRICK2);
  caja(10.65, 11, 0, 2.62, F - 0.15, F + 0.05, 'ladrillo', BRICK2);
  // number plaques
  pano('frente', 4.18, 4.52, 2.3, 2.46, F - 0.17, 'liso', 0x3d4238);
  pano('frente', 4.18, 4.52, 2.08, 2.24, F - 0.17, 'liso', 0xc9c4b0);
  // entrance door
  caja(4.6, 4.72, 0.08, 2.62, F - 0.08, F + 0.02, 'liso', WHITE);
  caja(5.5, 5.6, 0.08, 2.62, F - 0.08, F + 0.02, 'liso', WHITE);
  ventana('frente', 4.75, 5.48, 0.1, 2.45, F, {vidrio: 0xaeb9b8, marco: WHITE, grosor: 0.08});
  // large windows and the dark slot between them
  ventana('frente', 7.3, 8.88, 0.55, 2.45, F, {vidrio: 0xa9b7b6, marco: WHITE, grosor: 0.08});
  ventana('frente', 8.95, 9.3, 0.55, 2.45, F, {vidrio: DARK, marco: WHITE, grosor: 0.05, ny: 7});
  ventana('frente', 9.37, 10.6, 0.55, 2.45, F, {vidrio: 0xa9b7b6, marco: WHITE, grosor: 0.08, nx: 2});
  caja(7.2, 10.65, 0.43, 0.53, F - 0.14, F + 0.02, 'concreto', 0xc9c7c0);

  // ---------- carport gate ----------
  caja(0.2, 4.1, 0.09, 0.55, F + 0.02, F + 0.08, 'metal', BAR);
  for (const y of [1.2, 1.9, 2.32, 2.62]) caja(0.2, 4.1, y, y + 0.05, F + 0.02, F + 0.08, 'metal', BAR);
  for (let i = 0; i <= 26; i++) {
    const x = 0.2 + i * 0.1482;
    caja(x, x + 0.035, 0.5, 2.7, F + 0.03, F + 0.07, 'metal', BAR);
  }
  for (const x of [0.2, 2.1, 3.3, 4.02]) caja(x, x + 0.08, 0.08, 2.7, F, F + 0.1, 'metal', BAR);
  cuad([0.25, 2.55, F + 0.01], [0.25, 2.63, F + 0.01], [2.1, 1.28, F + 0.01], [2.1, 1.2, F + 0.01], 'metal', BAR);
  // back of the carport
  ventana('frente', 0.6, 1.9, 1.0, 2.2, 10, {vidrio: 0x7f8d90, marco: WHITE, nx: 2});
  pano('frente', 2.5, 3.4, 0.1, 2.2, 9.98, 'liso', 0x7a5640);
  // security camera under the eave
  caja(2.95, 3.1, 2.5, 2.7, F - 0.18, F - 0.02, 'metal', 0x303234);

  // ---------- street boundary: brick wall and pillar ----------
  caja(4.4, 11, 0, 1.1, 0, 0.25, 'ladrillo', BRICK);
  caja(4.4, 11, 1.1, 1.15, -0.02, 0.27, 'ladrillo', 0x934c37);
  caja(3.4, 4.4, 0, 2.48, 0, 0.55, 'ladrillo', BRICK);
  caja(3.4, 11, 0, 0.1, -0.03, 0.02, 'concreto', 0xa5a297);
  caja(0, 0.28, 0, 2.48, 0, 0.45, 'ladrillo', BRICK);
  // weathered concrete beam above the vehicle entrance
  caja(0, 4.48, 2.48, 2.64, -0.08, 0.6, 'concreto', 0xa3a199);
  // meter cabinet
  caja(3.85, 4.24, 1.42, 2.1, -0.05, 0.02, 'metal', 0xc4c5c0);
  pano('frente', 3.98, 4.13, 1.82, 2.0, -0.06, 'vidrio', 0x4a5250);
  pano('frente', 4.0, 4.1, 1.52, 1.57, -0.06, 'liso', 0x66705f);

  // white picket fence on the wall
  caja(4.4, 11, 1.38, 1.45, 0.1, 0.15, 'metal', BAR);
  caja(4.4, 11, 2.3, 2.37, 0.1, 0.15, 'metal', BAR);
  for (let i = 0; i < 32; i++) {
    const x = 4.5 + i * 0.207;
    const post = i % 10 === 0 || i === 31;
    caja(x, x + 0.055, post ? 1.13 : 1.2, 2.5, 0.06, 0.11, 'metal', BAR);
    cuad([x - 0.015, 2.5, 0.085], [x + 0.0275, 2.6, 0.085], [x + 0.07, 2.5, 0.085], [x + 0.0275, 2.46, 0.085], 'metal', BAR);
  }

  // entrance gate leaf, swung partly open toward the street
  const gx = t => 0.28 + 2.1 * t, gz = t => 0.05 - 1.0 * t;
  for (const y of [0.42, 1.95]) {
    cuad([gx(0), y, gz(0)], [gx(1), y, gz(1)], [gx(1), y + 0.09, gz(1)], [gx(0), y + 0.09, gz(0)], 'metal', BAR);
  }
  for (let i = 0; i <= 13; i++) {
    const t = i / 13, x = gx(t), z = gz(t);
    caja(x - 0.035, x + 0.035, 0.12, 2.36 - 0.22 * t * t, z - 0.025, z + 0.025, 'metal', BAR);
  }

  // service masts on the pillar
  caja(4.02, 4.09, 2.6, 4.9, 0.25, 0.32, 'metal', 0x92979a);
  caja(3.99, 4.12, 4.82, 4.95, 0.22, 0.35, 'metal', 0x777d80);
  caja(4.09, 4.24, 4.68, 4.73, 0.26, 0.31, 'metal', 0x555b5e);
  caja(4.14, 4.19, 2.6, 4.1, 0.3, 0.35, 'metal', 0x9ba0a2);
  caja(4.05, 4.18, 3.9, 3.95, 0.28, 0.34, 'metal', 0x777d80);

  // ---------- side walls of the front yard ----------
  caja(0, 0.2, 0, 1.7, 0.45, F, 'ladrillo', BRICK);
  caja(10.8, 11, 0, 2.0, 0.25, F, 'ladrillo', BRICK);
  caja(0, 0.22, 1.7, 1.76, 0.45, F, 'concreto', CAP);
  caja(10.78, 11, 2.0, 2.06, 0.25, F, 'concreto', CAP);

  // ---------- back facade and rear patio ----------
  ventana('fondo', 0.8, 2.8, 0.95, 2.3, B, {vidrio: GLASS, marco: WHITE, nx: 2});
  ventana('fondo', 4.4, 7.2, 0.1, 2.35, B, {vidrio: GLASS, marco: WHITE, nx: 3});
  ventana('fondo', 8.2, 10.2, 0.95, 2.3, B, {vidrio: GLASS, marco: WHITE, nx: 2});
  caja(0, 0.2, 0, 2.4, B, 25.5, 'ladrillo', BRICK);
  caja(10.8, 11, 0, 2.4, B, 25.5, 'ladrillo', BRICK);
  caja(0.2, 10.8, 0, 2.4, 25.3, 25.5, 'ladrillo', BRICK);
  caja(0, 11, 2.4, 2.47, 25.28, 25.5, 'concreto', CAP);
  techo(0.2, 10.8, B, 25.3, 0.095, 'ladrillo', PAVE);
}
