// NOTE: the red marks do not isolate one single building across the four photos.
// This models the terracotta party-wall building with the brick street side, the
// only one that appears in all four. Its rear, right side and roof are inferred.
export const medidas = { ancho: 16.7, fondo: 15, alto: 15.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TERRA = 0xb0573a, TERRA_D = 0x96472f, BRICK = 0xb98560, BRICK_D = 0x9c6a4b;
  const OLD = 0xb5694a, GREY = 0x9a9187, CONC = 0xb9b2a6, GLASS = 0x3f4d57, FRAME = 0x2f2d2b;
  const H = 12.9, TOP = 13.4;
  const floors = [3.6, 6.15, 8.7, 11.1]; // window sills of the upper storeys

  // Stepped massing following the lot
  caja(2.9, 16.6, 0, H, 0, 14.9, 'ladrillo', BRICK);
  caja(1.4, 2.9, 0, H, 3.2, 14.9, 'ladrillo', BRICK);
  caja(0.1, 1.4, 0, H, 7.2, 14.9, 'ladrillo', BRICK);

  // Roof and parapets
  techo(2.9, 16.6, 0, 14.9, H + 0.02, 'concreto', 0x8d8981);
  techo(1.4, 2.9, 3.2, 14.9, H + 0.02, 'concreto', 0x8d8981);
  techo(0.1, 1.4, 7.2, 14.9, H + 0.02, 'concreto', 0x8d8981);
  caja(2.9, 16.6, H, TOP, 0, 0.2, 'liso', TERRA);
  caja(16.4, 16.6, H, TOP - 0.1, 0.2, 14.9, 'liso', TERRA);
  caja(0.1, 16.4, H, TOP - 0.1, 14.7, 14.9, 'ladrillo', BRICK);
  caja(2.9, 3.1, H, TOP - 0.1, 0.2, 3.4, 'ladrillo', BRICK);
  caja(1.4, 2.9, H, TOP - 0.1, 3.2, 3.4, 'ladrillo', BRICK);
  caja(1.4, 1.6, H, TOP - 0.1, 3.4, 7.4, 'ladrillo', BRICK);
  caja(0.1, 1.4, H, TOP - 0.1, 7.2, 7.4, 'ladrillo', BRICK);
  caja(0.1, 0.3, H, TOP - 0.1, 7.4, 14.7, 'ladrillo', BRICK);

  // Terracotta party wall facing the empty lot
  caja(2.9, 16.6, 0, H, -0.04, 0, 'liso', TERRA);
  caja(2.9, 16.6, TOP - 0.1, TOP, -0.07, 0.2, 'liso', TERRA_D);
  for (const y of [7.75, 10.3]) {
    caja(2.9, 16.6, y, y + 0.07, -0.08, -0.04, 'liso', TERRA_D);
  }
  caja(12.3, 12.36, 3.1, 10.3, -0.06, -0.04, 'liso', TERRA_D);
  pano('der', 0, 14.9, 0, H, 16.62, 'liso', TERRA);

  // Remains of the demolished gabled house
  const zf = -0.12, zc = -0.17;
  caja(2.9, 13, 0, 5.4, zf, -0.04, 'ladrillo', OLD);
  caja(13, 16.6, 0, 3, zf, -0.04, 'ladrillo', GREY);
  cuad([2.9, 5.4, zf], [8.4, 5.4, zf], [8.4, 7.1, zf], [2.9, 5.8, zf], 'ladrillo', OLD);
  cuad([8.4, 5.4, zf], [13, 5.4, zf], [13, 5.5, zf], [8.4, 7.1, zf], 'ladrillo', OLD);
  // Sloping mortar edges
  cuad([2.9, 5.62, zc], [8.4, 6.92, zc], [8.4, 7.12, zc], [2.9, 5.82, zc], 'concreto', CONC);
  cuad([8.4, 6.92, zc], [13, 5.32, zc], [13, 5.52, zc], [8.4, 7.12, zc], 'concreto', CONC);
  cuad([2.9, 5.82, zc], [8.4, 7.12, zc], [8.4, 7.12, 0], [2.9, 5.82, 0], 'concreto', CONC);
  cuad([8.4, 7.12, zc], [13, 5.52, zc], [13, 5.52, 0], [8.4, 7.12, 0], 'concreto', CONC);
  // Exposed concrete frame
  caja(2.9, 3.25, 0, 5.7, zc, -0.04, 'concreto', CONC);
  caja(6.7, 7.05, 0, 6.6, zc, -0.04, 'concreto', CONC);
  caja(11.9, 12.25, 0, 5.65, zc, -0.04, 'concreto', CONC);
  caja(3.25, 12.9, 3, 3.3, zc + 0.01, -0.04, 'concreto', CONC);
  caja(7.05, 11.9, 5.35, 5.55, zc + 0.01, -0.04, 'concreto', CONC);
  // Grey block infill in the lower bays
  pano('frente', 7.05, 9.1, 0, 3, -0.135, 'ladrillo', GREY);
  pano('frente', 10.5, 11.9, 0, 3, -0.135, 'ladrillo', GREY);
  pano('frente', 3.25, 6.7, 1.7, 3, -0.135, 'ladrillo', GREY);
  // Blue graffiti patches
  pano('frente', 13.4, 15.8, 3.5, 4.7, -0.05, 'liso', 0x4c6684);
  pano('frente', 13.7, 15.5, 3.75, 4.45, -0.06, 'liso', 0x7f9bb5);

  // Windows on the stepped street side
  const wo = { vidrio: GLASS, marco: FRAME, saliente: 0.05, grosor: 0.06, nx: 2 };
  const wn = { vidrio: GLASS, marco: FRAME, saliente: 0.05, grosor: 0.06 };
  for (const y of floors) {
    const t = y + 1.4;
    ventana('izq', 0.8, 2.5, y, t, 2.9, wo);
    ventana('izq', 3.7, 4.7, y, t, 1.4, wn);
    ventana('izq', 5.3, 6.8, y, t, 1.4, wo);
    ventana('izq', 7.9, 9.6, y, t, 0.1, wo);
    ventana('izq', 10.4, 11.3, y, t, 0.1, wn);
    ventana('izq', 12.2, 14.1, y, t, 0.1, wo);
    // Narrow windows on the returns facing forward
    ventana('frente', 1.6, 2.7, y, t, 3.2, wn);
    ventana('frente', 0.3, 1.2, y, t, 7.2, wn);
    // Projecting sills
    caja(2.82, 2.9, y - 0.12, y, 0.7, 2.6, 'concreto', CONC);
    caja(1.32, 1.4, y - 0.12, y, 3.6, 6.9, 'concreto', CONC);
    caja(0.02, 0.1, y - 0.12, y, 7.8, 14.2, 'concreto', CONC);
  }
  // Slab line above the ground floor
  caja(2.82, 2.9, 2.65, 2.85, 0, 3.2, 'concreto', CONC);
  caja(1.32, 1.4, 2.65, 2.85, 3.2, 7.2, 'concreto', CONC);
  caja(0.02, 0.1, 2.65, 2.85, 7.2, 14.9, 'concreto', CONC);

  // Ground floor: entrance, garage doors and planter
  ventana('izq', 0.8, 2.5, 1, 2.3, 2.9, wo);
  ventana('izq', 3.8, 5.4, 0.05, 2.4, 1.4, { vidrio: 0x2c353b, marco: FRAME, saliente: 0.05, nx: 2 });
  caja(0.7, 1.4, 2.42, 2.56, 3.6, 5.6, 'concreto', CONC);
  for (const z of [7.7, 11.3]) {
    caja(0.04, 0.1, 0, 2.4, z, z + 3.1, 'metal', 0x4b3a31);
    for (let i = 1; i < 6; i++) {
      caja(0.02, 0.04, i * 0.4, i * 0.4 + 0.04, z, z + 3.1, 'metal', 0x2f2521);
    }
  }
  caja(1.5, 2.9, 0, 0.8, 3.12, 3.2, 'concreto', 0x99958c);
  caja(0.5, 1.4, 0, 0.7, 5.8, 7.2, 'concreto', 0x99958c);
  techo(0.6, 1.4, 5.9, 7.1, 0.72, 'liso', 0x56683a);

  // Rear facade
  for (const y of [1, ...floors]) {
    rejilla(0.7, 16, y, y + 1.4, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 14.9, wo);
    }, { margenX: 0.65, margenY: 0 });
  }

  // Brick stair head on the roof, with small skylight and tank
  caja(8.2, 11, H, 15.6, 2.6, 6, 'ladrillo', BRICK);
  caja(8.1, 11.1, 15.6, 15.75, 2.5, 6.1, 'concreto', CONC);
  caja(8.6, 8.9, 15.75, 15.9, 3, 3.3, 'concreto', BRICK_D);
  ventana('frente', 9.1, 10.3, 13.9, 15, 2.6, wo);
  caja(11, 12.7, H, 14.1, 2.8, 5, 'ladrillo', BRICK);
  inclinado(11, 12.7, 14.12, 2.8, 14.6, 5, 'vidrio', 0x9db4c2);
  cuad([11, 14.1, 5], [12.7, 14.1, 5], [12.7, 14.6, 5], [11, 14.6, 5], 'metal', 0xb8bcbc);
  cuad([12.7, 14.1, 2.8], [12.7, 14.1, 5], [12.7, 14.6, 5], [12.7, 14.12, 2.8], 'metal', 0xb8bcbc);
  caja(4.8, 6.4, H, 14.2, 9.5, 11.1, 'concreto', 0x8f8b84);
}
