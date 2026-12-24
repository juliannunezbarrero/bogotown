// NOTE: the lot's building is almost fully hidden by hedges and trees in all five photos.
// The beige tower in photo 2 shifts outside the marks in photo 1, so it is treated as a
// separate building further back. Nothing rises above the hedge on this lot, so this is an
// INFERRED low house: two storeys, brick, tiled roof, following the cadastral outline.
export const medidas = { ancho: 11.8, fondo: 21.0, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9c6248, CREAM = 0xd8ccb4, TILE = 0x8b4c38, TRIM = 0xe6dfd0;
  const GLASS = 0x3d4c55, FRAME = 0xece8de, WOOD = 0x5b3b28, BASE = 0x77706a;
  const E = 5.2;
  const op = { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 };

  // Massing: front bar, middle wing, single-storey rear wing
  caja(0.3, 11.5, 0, E, 0.45, 7.7, 'ladrillo', BRICK);
  caja(0.3, 8.5, 0, E, 7.7, 13.6, 'ladrillo', BRICK);
  caja(2.1, 8.6, 0, 2.8, 13.6, 20.8, 'liso', CREAM);

  // Plinth and floor band on the main facade
  caja(0.25, 11.55, 0, 0.35, 0.38, 0.5, 'concreto', BASE);
  caja(0.25, 11.55, 2.6, 2.82, 0.35, 0.5, 'liso', TRIM);

  // Eaves slabs
  caja(0.1, 11.7, E - 0.15, E, 0.05, 8.0, 'liso', TRIM);
  caja(0.1, 8.8, E - 0.15, E, 8.0, 13.8, 'liso', TRIM);

  // Front gable roof, ridge parallel to the street
  const R = 6.9, zm = 4.1;
  cuad([0.1, E, 0.05], [11.7, E, 0.05], [11.7, R, zm], [0.1, R, zm], 'ladrillo', TILE);
  cuad([0.1, R, zm], [11.7, R, zm], [11.7, E, 8.0], [0.1, E, 8.0], 'ladrillo', TILE);
  for (const x of [0.3, 11.5]) {
    cuad([x, E, zm], [x, E, 8.0], [x, R, zm], [x, E, 0.05], 'ladrillo', BRICK);
  }
  caja(0.1, 11.7, R - 0.08, R + 0.07, zm - 0.12, zm + 0.12, 'liso', 0x74402f);

  // Middle wing roof, ridge running to the back and dying into the front roof
  const xm = 4.45, R2 = 6.6, zv = 4.79;
  cuad([xm, R2, zv], [xm, R2, 13.8], [0.1, E, 13.8], [0.1, E, 8.0], 'ladrillo', TILE);
  cuad([xm, R2, zv], [xm, R2, 13.8], [8.8, E, 13.8], [8.8, E, 8.0], 'ladrillo', TILE);
  cuad([xm, E, 13.6], [8.8, E, 13.6], [xm, R2, 13.6], [0.1, E, 13.6], 'ladrillo', BRICK);
  caja(xm - 0.12, xm + 0.12, R2 - 0.08, R2 + 0.06, zv, 13.8, 'liso', 0x74402f);

  // Chimney
  caja(9.3, 10.1, E, 7.35, 4.9, 5.6, 'ladrillo', BRICK);
  caja(9.2, 10.2, 7.35, 7.5, 4.8, 5.7, 'concreto', TRIM);

  // Main facade, ground floor
  ventana('frente', 0.9, 5.3, 0.65, 2.35, 0.45, { vidrio: GLASS, marco: FRAME, nx: 4, ny: 1 });
  caja(0.8, 5.4, 0.53, 0.65, 0.3, 0.47, 'concreto', TRIM);
  caja(6.15, 7.35, 0, 2.3, 0.39, 0.47, 'liso', TRIM);
  caja(6.25, 7.25, 0.05, 2.2, 0.35, 0.41, 'liso', WOOD);
  ventana('frente', 7.4, 7.75, 0.4, 2.2, 0.45, { vidrio: GLASS, marco: FRAME });
  caja(5.95, 7.9, 2.38, 2.55, 0.02, 0.47, 'concreto', TRIM);
  caja(5.95, 7.9, 0, 0.12, 0.05, 0.47, 'concreto', BASE);
  caja(8.3, 11.1, 0, 2.3, 0.37, 0.47, 'metal', 0x8a7a68);
  for (let i = 1; i < 6; i++) {
    caja(8.3, 11.1, i * 0.38, i * 0.38 + 0.04, 0.34, 0.39, 'metal', 0x665a4d);
  }

  // Main facade, upper floor
  for (const [a, b] of [[0.9, 3.0], [3.6, 5.3], [6.1, 7.7], [8.6, 10.8]]) {
    ventana('frente', a, b, 3.3, 4.7, 0.45, op);
    caja(a - 0.08, b + 0.08, 3.18, 3.3, 0.33, 0.47, 'concreto', TRIM);
  }

  // Left side
  ventana('izq', 2.6, 4.0, 3.4, 4.6, 0.3, op);
  ventana('izq', 9.0, 10.4, 3.4, 4.6, 0.3, op);
  ventana('izq', 11.4, 12.6, 3.4, 4.6, 0.3, op);
  ventana('izq', 9.0, 10.4, 1.0, 2.2, 0.3, op);

  // Right side
  ventana('der', 3.2, 4.6, 3.4, 4.6, 11.5, op);
  for (const [a, b] of [[8.6, 10.4], [11.2, 12.8]]) {
    ventana('der', a, b, 3.4, 4.6, 8.5, op);
    ventana('der', a, b, 0.7, 2.3, 8.5, op);
  }
  ventana('der', 14.6, 16.8, 0.6, 2.2, 8.6, op);
  ventana('der', 17.8, 20.0, 0.6, 2.2, 8.6, op);

  // Back faces
  ventana('fondo', 9.1, 10.9, 3.4, 4.6, 7.7, op);
  ventana('fondo', 9.1, 10.9, 0.3, 2.3, 7.7, op);
  ventana('fondo', 2.7, 4.3, 3.4, 4.6, 13.6, op);
  ventana('fondo', 5.4, 7.0, 2.9, 4.8, 13.6, op);
  ventana('fondo', 2.8, 5.0, 0.8, 2.2, 20.8, op);
  ventana('fondo', 5.8, 7.8, 0.1, 2.2, 20.8, op);

  // Rear terrace roof with low parapet
  techo(2.1, 8.6, 13.6, 20.8, 2.82, 'concreto', 0x9a8f82);
  caja(2.1, 2.25, 2.8, 3.2, 13.6, 20.8, 'liso', CREAM);
  caja(8.45, 8.6, 2.8, 3.2, 13.6, 20.8, 'liso', CREAM);
  caja(2.25, 8.45, 2.8, 3.2, 20.65, 20.8, 'liso', CREAM);
}
