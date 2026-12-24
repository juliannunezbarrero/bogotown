// The photos show almost only vegetation: apart from a hint of a low tiled roof, the house is hidden.
// Massing follows the cadastre outline; openings, colours and heights are plausible inferences.
export const medidas = { ancho: 14.1, fondo: 10.6, alto: 4.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd9d2c0, ZOCALO = 0x75695a, TEJA = 0x8f5a42, TEJA2 = 0x774836;
  const MADERA = 0x57402d, VIDRIO = 0x405058;
  const EAVE = 2.6, S = 1.7 / 3.8, RIDGE = 4.3, WR = EAVE + S * 3.2;

  // L-shaped single-storey massing
  caja(0.3, 13.8, 0, 2.75, 3.4, 10.2, 'liso', MURO);
  caja(8.0, 13.8, 0, 2.75, 0.4, 3.4, 'liso', MURO);

  // Plinth
  caja(0.25, 8.0, 0, 0.4, 3.34, 3.44, 'concreto', ZOCALO);
  caja(7.95, 13.85, 0, 0.4, 0.34, 0.44, 'concreto', ZOCALO);
  caja(7.94, 8.02, 0, 0.4, 0.4, 3.4, 'concreto', ZOCALO);
  caja(0.24, 0.32, 0, 0.4, 3.4, 10.2, 'concreto', ZOCALO);
  caja(13.78, 13.86, 0, 0.4, 0.4, 10.2, 'concreto', ZOCALO);
  caja(0.25, 13.85, 0, 0.4, 10.16, 10.26, 'concreto', ZOCALO);

  // Gable walls
  for (const x of [0.3, 13.8]) {
    cuad([x, 2.75, 3.4], [x, 2.75, 10.2], [x, 4.27, 6.8], [x, 3.51, 5.1], 'liso', MURO);
  }
  cuad([8.0, 2.72, 0.4], [13.8, 2.72, 0.4], [10.9, 4.0, 0.4], [9.45, 3.36, 0.4], 'liso', MURO);

  // Main pitched roof
  cuad([0, EAVE, 3.0], [14.1, EAVE, 3.0], [14.1, RIDGE, 6.8], [0, RIDGE, 6.8], 'ladrillo', TEJA);
  cuad([0, EAVE, 10.6], [14.1, EAVE, 10.6], [14.1, RIDGE, 6.8], [0, RIDGE, 6.8], 'ladrillo', TEJA);
  // Front wing roof, meeting the main slope in two valleys
  cuad([7.7, EAVE, 0], [7.7, EAVE, 3.0], [10.9, WR, 6.2], [10.9, WR, 0], 'ladrillo', TEJA);
  cuad([14.1, EAVE, 0], [14.1, EAVE, 3.0], [10.9, WR, 6.2], [10.9, WR, 0], 'ladrillo', TEJA);

  // Tile courses
  const up = 0.025;
  for (let i = 0; i < 35; i++) {
    const x = 0.1 + i * 0.405;
    const xb = x + 0.13;
    const zs = x > 7.6 ? 3 + Math.max(0, 3.2 - Math.abs(x + 0.065 - 10.9)) : 3;
    const ys = EAVE + S * (zs - 3) + up;
    cuad([x, ys, zs], [xb, ys, zs], [xb, RIDGE + up, 6.8], [x, RIDGE + up, 6.8], 'liso', TEJA2);
    cuad([x, EAVE + up, 10.6], [xb, EAVE + up, 10.6], [xb, RIDGE + up, 6.8], [x, RIDGE + up, 6.8], 'liso', TEJA2);
  }
  for (let i = 0; i < 15; i++) {
    const z = 0.08 + i * 0.405, zb = z + 0.13;
    const d = Math.max(0, zb - 3);
    const y0 = EAVE + S * d + up;
    cuad([7.7 + d, y0, z], [7.7 + d, y0, zb], [10.9, WR + up, zb], [10.9, WR + up, z], 'liso', TEJA2);
    cuad([14.1 - d, y0, z], [14.1 - d, y0, zb], [10.9, WR + up, zb], [10.9, WR + up, z], 'liso', TEJA2);
  }
  caja(0, 14.1, RIDGE - 0.06, RIDGE + 0.08, 6.7, 6.9, 'liso', TEJA2);
  caja(10.8, 11.0, WR - 0.06, WR + 0.08, 0, 6.2, 'liso', TEJA2);

  // Timber eaves
  caja(0, 7.75, 2.48, 2.62, 3.0, 3.07, 'liso', MADERA);
  caja(0, 14.1, 2.48, 2.62, 10.53, 10.6, 'liso', MADERA);
  caja(7.7, 7.77, 2.48, 2.62, 0, 3.07, 'liso', MADERA);
  caja(14.03, 14.1, 2.48, 2.62, 0, 3.07, 'liso', MADERA);
  for (const s of [[7.7, 10.9], [14.1, 10.9]]) {
    cuad([s[0], EAVE - 0.13, 0.01], [s[1], WR - 0.13, 0.01], [s[1], WR, 0.01], [s[0], EAVE, 0.01], 'liso', MADERA);
  }
  for (const x of [0.01, 14.09]) {
    cuad([x, EAVE - 0.13, 3], [x, RIDGE - 0.13, 6.8], [x, RIDGE, 6.8], [x, EAVE, 3], 'liso', MADERA);
    cuad([x, EAVE - 0.13, 10.6], [x, RIDGE - 0.13, 6.8], [x, RIDGE, 6.8], [x, EAVE, 10.6], 'liso', MADERA);
  }

  // Windows with sills
  const op = { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2 };
  const op3 = { vidrio: VIDRIO, marco: MADERA, nx: 4, ny: 2 };
  ventana('frente', 0.9, 2.7, 0.95, 2.2, 3.4, op);
  ventana('frente', 5.7, 7.5, 0.95, 2.2, 3.4, op);
  ventana('frente', 9.2, 12.6, 0.8, 2.2, 0.4, op3);
  caja(0.8, 2.8, 0.85, 0.93, 3.28, 3.42, 'concreto', ZOCALO);
  caja(5.6, 7.6, 0.85, 0.93, 3.28, 3.42, 'concreto', ZOCALO);
  caja(9.1, 12.7, 0.7, 0.78, 0.28, 0.42, 'concreto', ZOCALO);
  ventana('izq', 1.2, 2.6, 0.95, 2.2, 8.0, op);
  ventana('izq', 4.6, 6.0, 0.95, 2.2, 0.3, op);
  ventana('izq', 7.6, 9.0, 0.95, 2.2, 0.3, op);
  ventana('der', 1.4, 2.8, 0.95, 2.2, 13.8, op);
  ventana('der', 5.0, 6.4, 0.95, 2.2, 13.8, op);
  ventana('der', 7.9, 9.1, 0.95, 2.2, 13.8, op);
  ventana('fondo', 1.2, 2.8, 0.95, 2.2, 10.2, op);
  ventana('fondo', 4.4, 6.0, 0.95, 2.2, 10.2, op);
  ventana('fondo', 10.6, 12.4, 0.95, 2.2, 10.2, op);

  // Front door, frame and step
  caja(3.6, 4.8, 0, 2.25, 3.3, 3.42, 'liso', 0x443021);
  caja(3.7, 4.7, 0.1, 2.15, 3.26, 3.32, 'liso', 0x725034);
  for (let i = 1; i < 5; i++) {
    pano('frente', 3.7 + i * 0.2 - 0.01, 3.7 + i * 0.2 + 0.01, 0.12, 2.13, 3.25, 'liso', 0x443021);
  }
  caja(4.55, 4.6, 1.0, 1.15, 3.21, 3.27, 'metal', 0xa39a80);
  caja(3.4, 5.0, 0, 0.1, 3.02, 3.42, 'concreto', 0x8c857a);
  // Back door
  caja(7.8, 8.8, 0, 2.15, 10.18, 10.28, 'liso', MADERA);

  // Chimney
  caja(3.0, 3.65, 2.7, 4.78, 7.4, 8.05, 'ladrillo', 0x855442);
  caja(2.92, 3.73, 4.78, 4.9, 7.32, 8.13, 'concreto', 0x807a70);
}
