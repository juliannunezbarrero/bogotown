// The photos show almost only vegetation: glimpses of exposed brick walls and a sloping roof line.
// The massing follows the cadastral outline; heights, openings and hidden sides are inferred.
export const medidas = { ancho: 22.9, fondo: 29.0, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8674a, BRICK2 = 0x91573f, ROOF = 0x8c4f3a, EDGE = 0x5b4034;
  const CONC = 0xaaa294, GLASS = 0x39464c, FRAME = 0x3f342d, WOOD = 0x5a3b28;

  // Roof slab with thickness, sloping along z
  const cubierta = (x0, x1, y0, z0, y1, z1) => {
    const t = 0.14;
    inclinado(x0, x1, y0 + t, z0, y1 + t, z1, 'ladrillo', ROOF);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', EDGE);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0 + t, z0], [x0, y0 + t, z0], 'liso', EDGE);
    cuad([x0, y1, z1], [x1, y1, z1], [x1, y1 + t, z1], [x0, y1 + t, z1], 'liso', EDGE);
    for (const x of [x0, x1]) {
      cuad([x, y0, z0], [x, y1, z1], [x, y1 + t, z1], [x, y0 + t, z0], 'liso', EDGE);
    }
  };
  const vent = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: GLASS, marco: FRAME, nx: nx, ny: ny });

  // Main volumes
  caja(1.7, 16.3, 0, 5.2, 0, 9.0, 'ladrillo', BRICK);
  caja(0.3, 21.1, 0, 5.2, 9.0, 22.8, 'ladrillo', BRICK);
  caja(0.3, 22.6, 0, 3.0, 22.8, 28.7, 'ladrillo', BRICK);

  // Brick infill below the sloping roofs
  for (const x of [1.7, 16.3]) {
    cuad([x, 5.2, 0], [x, 5.2, 9.0], [x, 6.79, 9.0], [x, 5.21, 0], 'ladrillo', BRICK);
  }
  for (const x of [0.3, 21.1]) {
    cuad([x, 5.2, 9.0], [x, 5.2, 22.8], [x, 5.21, 22.8], [x, 6.78, 9.0], 'ladrillo', BRICK);
  }
  pano('frente', 0.3, 21.1, 5.2, 6.78, 9.0, 'ladrillo', BRICK);
  for (const x of [0.3, 22.6]) {
    cuad([x, 3.0, 22.8], [x, 3.0, 28.7], [x, 3.05, 28.7], [x, 4.0, 22.8], 'ladrillo', BRICK);
  }
  pano('frente', 21.1, 22.6, 3.0, 4.0, 22.8, 'ladrillo', BRICK);
  pano('fondo', 0.3, 22.6, 3.0, 3.05, 28.7, 'ladrillo', BRICK);

  // Roofs
  cubierta(1.5, 16.5, 5.127, -0.4, 6.8, 8.8);
  cubierta(0.02, 21.38, 6.8, 8.8, 5.2, 22.8);
  cubierta(0.02, 22.88, 4.0, 22.8, 3.0, 29.0);

  // Chimney
  caja(12.5, 13.5, 5.1, 7.7, 10.2, 11.0, 'ladrillo', BRICK2);
  caja(12.38, 13.62, 7.7, 7.9, 10.08, 11.12, 'concreto', CONC);

  // Plinth and floor band on the front volume
  caja(1.65, 16.35, 0, 0.3, -0.05, 9.0, 'concreto', CONC);
  caja(1.66, 16.34, 2.6, 2.8, -0.04, 9.0, 'concreto', CONC);

  // Main facade: ground floor, with entrance
  vent('frente', 2.5, 5.0, 0.9, 2.3, 0, 3, 1);
  vent('frente', 5.8, 7.6, 0.9, 2.3, 0, 2, 1);
  caja(8.3, 9.4, 0, 2.3, -0.1, 0.1, 'liso', WOOD);
  vent('frente', 9.5, 10.0, 0.3, 2.3, 0, 1, 2);
  vent('frente', 11.0, 15.4, 0.35, 2.3, 0, 4, 1);
  caja(7.9, 10.4, 2.45, 2.62, -1.1, 0.1, 'concreto', CONC);
  caja(7.9, 10.4, 0, 0.12, -1.1, 0.1, 'concreto', CONC);
  for (const x of [8.0, 10.18]) {
    caja(x, x + 0.12, 0.1, 2.47, -1.05, -0.93, 'liso', WOOD);
  }

  // Main facade: upper floor
  rejilla(2.2, 15.8, 3.4, 4.8, 5, 1, (a0, a1, y0, y1) => {
    vent('frente', a0, a1, y0, y1, 0, 2, 1);
    const s0 = a0 - 0.08, s1 = a1 + 0.08;
    caja(s0, s1, y0 - 0.12, y0, -0.1, 0.05, 'concreto', CONC);
  }, { margenX: 0.45, margenY: 0 });

  // Front volume sides
  for (const y of [0.95, 3.45]) {
    for (const z of [1.5, 5.3]) {
      vent('izq', z, z + 1.8, y, y + 1.3, 1.65, 2, 1);
      vent('der', z, z + 1.8, y, y + 1.3, 16.35, 2, 1);
    }
  }

  // Set-back wing facing the street
  vent('frente', 17.2, 20.2, 0.4, 2.3, 9.0, 3, 1);
  vent('frente', 17.2, 20.2, 3.4, 4.8, 9.0, 3, 1);

  // Middle volume sides
  for (const y of [0.95, 3.45]) {
    for (let i = 0; i < 4; i++) {
      const z = 10.2 + i * 3.2;
      vent('izq', z, z + 1.6, y, y + 1.3, 0.3, 2, 1);
      vent('der', z, z + 1.6, y, y + 1.3, 21.1, 2, 1);
    }
  }

  // Back wing
  vent('izq', 24.6, 26.6, 0.95, 2.25, 0.3, 2, 1);
  vent('der', 24.6, 26.6, 0.95, 2.25, 22.6, 2, 1);
  for (const x of [1.6, 5.4, 13.8, 17.8]) {
    vent('fondo', x, x + 2.4, 0.95, 2.3, 28.7, 2, 1);
  }
  caja(10.2, 11.3, 0, 2.2, 28.6, 28.78, 'liso', WOOD);
  for (const x of [2.5, 7.3, 12.1, 16.9]) {
    vent('fondo', x, x + 1.8, 4.3, 5.0, 22.8, 2, 1);
  }
}
