// NOTE: in the photos the building is almost entirely hidden by trees, the grassy bank and the graffiti
// retaining wall. Only fragments of a low white house with a pitched roof are visible, so its
// openings, heights and roof layout are inferred; the footprint follows the cadastre outline.
export const medidas = { ancho: 16.8, fondo: 8.5, alto: 4.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4de, ZOCALO = 0x8b8a82, TEJA = 0x87695a, CUMBRE = 0x725649;
  const MADERA = 0x594638, VIDRIO = 0x4c5a60, MARCO = 0x6a5a4c;
  const H = 2.7, ALERO = 2.6;

  // Volumes: long rear bar and front wing
  caja(0.5, 16.2, 0, H, 3.3, 8.2, 'liso', BLANCO);
  caja(10.3, 15.2, 0, H, 0.4, 3.35, 'liso', BLANCO);

  // Plinths
  caja(0.45, 10.3, 0, 0.35, 3.25, 3.35, 'concreto', ZOCALO);
  caja(15.2, 16.25, 0, 0.35, 3.25, 3.35, 'concreto', ZOCALO);
  caja(0.45, 16.25, 0, 0.35, 8.15, 8.25, 'concreto', ZOCALO);
  caja(0.45, 0.55, 0, 0.35, 3.25, 8.25, 'concreto', ZOCALO);
  caja(16.15, 16.25, 0, 0.35, 3.25, 8.25, 'concreto', ZOCALO);
  caja(10.25, 15.25, 0, 0.35, 0.35, 0.45, 'concreto', ZOCALO);
  caja(10.25, 10.35, 0, 0.35, 0.35, 3.3, 'concreto', ZOCALO);
  caja(15.15, 15.25, 0, 0.35, 0.35, 3.3, 'concreto', ZOCALO);

  // Main gabled roof, ridge parallel to the street
  const zc = 5.75, yc = 3.9;
  cuad([0.2, ALERO, 3.02], [16.5, ALERO, 3.02], [16.5, yc, zc], [0.2, yc, zc], 'liso', TEJA);
  cuad([0.2, ALERO, 8.48], [16.5, ALERO, 8.48], [16.5, yc, zc], [0.2, yc, zc], 'liso', TEJA);
  caja(0.2, 16.5, yc - 0.08, yc + 0.07, zc - 0.1, zc + 0.1, 'liso', CUMBRE);

  // Side gables
  for (const x of [0.5, 16.2]) {
    cuad([x, H, 3.3], [x, H, zc], [x, H, 8.2], [x, yc - 0.03, zc], 'liso', BLANCO);
  }

  // Front wing roof, ridge perpendicular to the street and meeting the main slope
  const xc = 12.75, yw = 3.84;
  const zv = 3.02 + (yw - ALERO) / (yc - ALERO) * (zc - 3.02);
  cuad([10.02, ALERO, 0.12], [xc, yw, 0.12], [xc, yw, zv], [10.02, ALERO, 3.02], 'liso', TEJA);
  cuad([15.48, ALERO, 0.12], [xc, yw, 0.12], [xc, yw, zv], [15.48, ALERO, 3.02], 'liso', TEJA);
  caja(xc - 0.1, xc + 0.1, yw - 0.08, yw + 0.07, 0.12, zv, 'liso', CUMBRE);
  cuad([10.3, H, 0.4], [xc, H, 0.4], [15.2, H, 0.4], [xc, yw - 0.03, 0.4], 'liso', BLANCO);

  // Eave boards
  caja(0.2, 10.02, ALERO - 0.1, ALERO + 0.02, 3.02, 3.09, 'liso', MADERA);
  caja(15.48, 16.5, ALERO - 0.1, ALERO + 0.02, 3.02, 3.09, 'liso', MADERA);
  caja(0.2, 16.5, ALERO - 0.1, ALERO + 0.02, 8.41, 8.48, 'liso', MADERA);
  caja(10.02, 10.09, ALERO - 0.1, ALERO + 0.02, 0.12, 3.09, 'liso', MADERA);
  caja(15.41, 15.48, ALERO - 0.1, ALERO + 0.02, 0.12, 3.09, 'liso', MADERA);

  // Rafter tails tying the eave boards to the walls
  for (let i = 0; i < 10; i++) {
    const x = 0.6 + i * 1.0;
    caja(x, x + 0.08, 2.5, 2.6, 3.05, 3.32, 'liso', MADERA);
  }
  for (let i = 0; i < 16; i++) {
    const x = 0.6 + i * 1.02;
    caja(x, x + 0.08, 2.5, 2.6, 8.18, 8.45, 'liso', MADERA);
  }

  const vent = (cara, a0, a1, y0, y1, p, nx) =>
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VIDRIO, marco: MARCO, nx, ny: 1});

  // Street facade
  vent('frente', 1.3, 2.9, 0.95, 2.15, 3.3, 2);
  vent('frente', 4.0, 5.6, 0.95, 2.15, 3.3, 2);
  vent('frente', 8.0, 9.5, 0.95, 2.15, 3.3, 2);
  vent('frente', 11.0, 12.4, 0.95, 2.15, 0.4, 2);
  vent('frente', 13.1, 14.5, 0.95, 2.15, 0.4, 2);
  const alfeizar = [[1.3, 2.9, 3.3], [4.0, 5.6, 3.3], [8.0, 9.5, 3.3], [11.0, 12.4, 0.4], [13.1, 14.5, 0.4]];
  for (const [a, b, z] of alfeizar) {
    caja(a - 0.08, b + 0.08, 0.86, 0.94, z - 0.12, z + 0.02, 'concreto', ZOCALO);
  }

  // Entrance door, frame and step
  caja(6.2, 7.3, 0, 2.2, 3.23, 3.32, 'liso', MARCO);
  caja(6.28, 7.22, 0.12, 2.12, 3.2, 3.26, 'liso', MADERA);
  caja(7.06, 7.12, 1.05, 1.15, 3.16, 3.22, 'metal', 0xb0aca0);
  caja(6.05, 7.45, 0, 0.12, 3.03, 3.32, 'concreto', ZOCALO);

  // Inferred side and rear openings
  vent('izq', 5.1, 6.4, 0.95, 2.1, 0.5, 2);
  vent('der', 5.1, 6.4, 0.95, 2.1, 16.2, 2);
  vent('izq', 1.3, 2.4, 0.95, 2.1, 10.3, 2);
  for (const x of [1.5, 4.7, 10.7, 13.7]) vent('fondo', x, x + 1.3, 1.0, 2.1, 8.2, 2);
  caja(7.8, 8.75, 0, 2.1, 8.18, 8.26, 'liso', MADERA);
}
