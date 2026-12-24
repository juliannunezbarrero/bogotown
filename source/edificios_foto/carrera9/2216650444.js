// NOTE: in all five photos parked trucks hide almost all of this building.
// Only the lot outline is reference data. The two-storey height, brick and blue trim
// follow the little visible beside the truck in photo 2 (possibly the neighbour);
// openings, shopfronts, back and roof are plausible inference.
export const medidas = { ancho: 14.9, fondo: 18.3, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LADRILLO = 0xa9825c, AZUL = 0x3f5f9e, CREMA = 0xd3cec2, GRIS = 0x8d8b86;
  const VIDRIO = 0x27313a, MARCO = 0x25282c, GRANATE = 0x7d3035, METAL = 0x9a9d9f;
  const W = 11.8, F = 0.1, B = 18.0, R = 5.9, P = 6.4;
  const xd = z => 11.8 + 3.1 * z / 18.3; // oblique right boundary

  // Main volume
  caja(0, W, 0, R, F, B, 'ladrillo', LADRILLO);

  // Oblique wedge on the right: side wall, back and roof
  cuad([xd(F), 0, F], [xd(B), 0, B], [xd(B), P, B], [xd(F), P, F], 'liso', CREMA);
  cuad([W, 0, B], [xd(B), 0, B], [xd(B), P, B], [W, P, B], 'ladrillo', LADRILLO);
  cuad([W, R, F], [xd(F), R, F], [xd(B), R, B], [W, R, B], 'concreto', GRIS);

  // Roof surface and parapets
  techo(0.15, W, F + 0.15, B - 0.15, R + 0.02, 'concreto', GRIS);
  caja(0, W, R, P, F, F + 0.18, 'liso', AZUL);
  caja(0, 0.15, R, P, F + 0.18, B, 'liso', CREMA);
  caja(0.15, W, R, P, B - 0.15, B, 'ladrillo', LADRILLO);

  // Party wall render on the left
  pano('izq', F, B, 0, R, 0.0, 'liso', CREMA);

  // Blue trim: base, floor band, cornice, pilasters
  caja(0, W, 0, 0.25, 0.03, F, 'concreto', 0x6f6d69);
  caja(0, W, 2.95, 3.3, -0.06, F, 'liso', AZUL);
  caja(0, W, 5.75, 6.0, -0.12, F, 'liso', AZUL);
  const bay = (W - 0.24) / 4;
  for (let i = 0; i <= 4; i++) {
    const x = i * bay;
    caja(x, x + 0.24, 0, 5.75, -0.02, F, 'liso', AZUL);
  }

  // Upper floor: one wide dark window per bay
  for (let i = 0; i < 4; i++) {
    const c = i * bay + 0.12 + bay / 2;
    ventana('frente', c - 0.95, c + 0.95, 3.95, 5.3, F, { vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1 });
    caja(c - 1.05, c + 1.05, 3.83, 3.95, -0.02, F, 'concreto', 0xb9b2a5);
  }

  // Ground floor
  for (let i = 0; i < 4; i++) {
    const a = i * bay + 0.34, b = (i + 1) * bay - 0.1;
    if (i === 0 || i === 3) {
      // glazed shopfront
      ventana('frente', a, b, 0.3, 2.45, F, { vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1 });
      caja(a, b, 2.5, 2.92, 0.0, F, 'liso', 0x5a3a35);
    } else if (i === 1) {
      // roller shutter
      caja(a, b, 0.05, 2.6, 0.04, F, 'metal', METAL);
      for (let k = 0; k < 14; k++) {
        const y = 0.2 + k * 0.17;
        caja(a, b, y, y + 0.05, 0.015, 0.04, 'metal', 0x83878a);
      }
      caja(a, b, 2.6, 2.9, -0.04, F, 'metal', 0x6d7174);
    } else {
      // street door to the upper floor plus a small window
      caja(a, a + 1.0, 0.05, 2.35, 0.02, F, 'metal', 0x2f4778);
      caja(a + 0.82, a + 0.88, 1.0, 1.25, -0.02, 0.02, 'metal', 0xc0c0c0);
      ventana('frente', a, a + 1.0, 2.42, 2.85, F, { vidrio: VIDRIO, marco: MARCO });
      ventana('frente', a + 1.2, b, 1.0, 2.45, F, { vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1 });
    }
  }

  // Maroon awnings over the shopfronts
  for (const i of [0, 3]) {
    const a = i * bay + 0.24, b = (i + 1) * bay;
    inclinado(a, b, 2.5, -0.9, 2.95, F, 'liso', GRANATE);
    pano('frente', a, b, 2.28, 2.5, -0.9, 'liso', 0x6a272c);
    for (const x of [a, b]) {
      cuad([x, 2.5, -0.9], [x, 2.5, F], [x, 2.95, F], [x, 2.52, -0.9], 'liso', GRANATE);
    }
  }

  // Back facade
  for (let i = 0; i < 4; i++) {
    const c = 1.9 + i * 3.5;
    ventana('fondo', c - 0.7, c + 0.7, 4.0, 5.2, B, { vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1 });
    if (i !== 1) {
      ventana('fondo', c - 0.7, c + 0.7, 1.1, 2.3, B, { vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1 });
    }
  }
  caja(4.9, 5.9, 0, 2.2, B, B + 0.05, 'metal', 0x4b5560);
  caja(0, xd(B) - 0.05, 2.95, 3.2, B, B + 0.05, 'concreto', 0xa7a196);

  // Rooftop: stair head, water tank, corrugated sheet cover
  caja(1.0, 3.8, R, 7.6, 11.5, 15.0, 'ladrillo', LADRILLO);
  caja(0.9, 3.9, 7.6, 7.7, 11.4, 15.1, 'concreto', GRIS);
  pano('frente', 1.6, 2.5, R + 0.05, 7.4, 11.48, 'metal', 0x4b5560);
  caja(5.0, 6.4, R, 6.15, 12.4, 13.8, 'concreto', GRIS);
  caja(5.15, 6.25, 6.15, 7.25, 12.55, 13.65, 'liso', 0x35557f);
  caja(5.35, 6.05, 7.25, 7.35, 12.75, 13.45, 'liso', 0x2a4568);
  caja(7.5, 11.0, R, 6.4, 7.0, 7.12, 'ladrillo', LADRILLO);
  caja(7.5, 11.0, R, 6.9, 11.0, 11.12, 'ladrillo', LADRILLO);
  inclinado(7.4, 11.1, 6.4, 6.95, 6.9, 11.15, 'metal', 0x8f9496);
}
