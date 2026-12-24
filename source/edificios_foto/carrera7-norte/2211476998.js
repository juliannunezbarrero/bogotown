// NOTE: no building is visible between the red marks in any of the four photos: only a tall
// hedge, trees, power lines and sky. Nothing rises above the hedge, so this is an INFERRED
// low single-storey house that would stay hidden behind it. Only the lot size comes from the
// supplied data; height, openings, roof, materials and colours are assumptions.
export const medidas = { ancho: 17.9, fondo: 13.5, alto: 3.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const muro = 0xd9d3c4, zocalo = 0x8a8378, teja = 0x8a5a44;
  const madera = 0x5a4030, marco = 0x4a3a2e, vidrio = 0x5f7078;
  const X0 = 0.4, X1 = 17.5, Z0 = 0, Z1 = 13.1;
  const ZC = 6.55, ALERO = 2.5, CUMBRE = 3.7;

  // Main volume and plinth
  caja(X0, X1, 0, 2.45, Z0, Z1, 'liso', muro);
  caja(X0 - 0.05, X1 + 0.05, 0, 0.3, Z0 - 0.05, Z1 + 0.05, 'concreto', zocalo);

  // Eaves slab and low gabled roof
  caja(0, 17.9, 2.42, ALERO, -0.4, 13.5, 'liso', madera);
  inclinado(0, 17.9, ALERO, -0.4, CUMBRE, ZC, 'ladrillo', teja);
  inclinado(0, 17.9, CUMBRE, ZC, ALERO, 13.5, 'ladrillo', teja);

  // Gable ends
  for (const x of [X0, X1]) {
    cuad([x, ALERO, ZC], [x, ALERO, -0.4], [x, CUMBRE, ZC], [x, ALERO, 13.5], 'liso', muro);
  }

  // Main facade: two windows each side of a central entrance
  for (const a of [1.5, 4.9, 10.8, 14.2]) {
    ventana('frente', a, a + 2.2, 0.85, 2.1, Z0, { vidrio, marco, nx: 3, ny: 1 });
    caja(a - 0.1, a + 2.3, 0.75, 0.85, -0.1, 0.02, 'concreto', zocalo);
  }
  caja(8.35, 9.55, 0, 2.15, -0.07, 0.02, 'liso', marco);
  caja(8.45, 9.45, 0.05, 2.07, -0.1, 0.02, 'liso', madera);
  caja(8.1, 9.8, 0, 0.12, -0.4, 0.02, 'concreto', zocalo);

  // Back facade
  for (const a of [1.5, 4.9, 14.2]) {
    ventana('fondo', a, a + 2.2, 0.85, 2.1, Z1, { vidrio, marco, nx: 3, ny: 1 });
  }
  ventana('fondo', 9.2, 12.4, 0.3, 2.15, Z1, { vidrio, marco, nx: 4, ny: 1 });

  // Side facades
  for (const z of [2.2, 5.8, 9.4]) {
    ventana('izq', z, z + 1.6, 0.95, 2.1, X0, { vidrio, marco, nx: 2, ny: 1 });
    ventana('der', z, z + 1.6, 0.95, 2.1, X1, { vidrio, marco, nx: 2, ny: 1 });
  }
}
