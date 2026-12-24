export const medidas = { ancho: 20.1, fondo: 25.8, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Low house concealed by the hedge: white render, clay roofs, no part visible above the planting
  const MURO = 0xddd8cb, ZOC = 0x8b8478, TEJA = 0x98593f, LOSA = 0xa39d92;
  const MARCO = 0xf0eee8, VID = 0x4a5a62, MAD = 0x5f4330;
  const H = 3.0;

  // --- Volumes ---
  caja(0, 6.8, 0, H, 0, 22.1, 'liso', MURO);
  caja(6.8, 9.3, 0, H, 2.9, 22.1, 'liso', MURO);
  caja(4.1, 9.4, 0, H, 22.1, 25.7, 'liso', MURO);
  caja(9.3, 20, 0, H, 8.9, 19, 'liso', MURO);
  caja(11.9, 20, 0, H, 6.7, 8.9, 'liso', MURO);

  // --- Oblique walls following the lot outline ---
  const h1 = H + (8.9 - 6.7) * 1.9 / 6.15;
  cuad([9.3, 0, 8.9], [11.9, 0, 6.7], [11.9, H, 6.7], [9.3, h1, 8.9], 'liso', MURO);
  cuad([16.3, 0, 6.7], [20, 0, 5.1], [20, H, 5.1], [16.3, H, 6.7], 'liso', MURO);
  cuad([20, 0, 5.1], [20, 0, 6.7], [20, H, 6.7], [20, H, 5.1], 'liso', MURO);
  cuad([16.3, H, 6.7], [20, H, 5.1], [20, H, 6.7], [18.15, H, 6.7], 'concreto', LOSA);

  // --- Left wing: gable roof, ridge running back ---
  const R1 = 4.6;
  cuad([0, H, 0], [3.4, R1, 0], [3.4, R1, 22.1], [0, H, 22.1], 'ladrillo', TEJA);
  cuad([6.8, H, 0], [3.4, R1, 0], [3.4, R1, 22.1], [6.8, H, 22.1], 'ladrillo', TEJA);
  for (const z of [0, 22.1]) {
    cuad([0, H, z], [3.4, H, z], [6.8, H, z], [3.4, R1, z], 'liso', MURO);
  }
  caja(3.28, 3.52, R1 - 0.1, R1 + 0.08, 0, 22.1, 'ladrillo', 0x824a35);

  // --- Right wing: gable roof, ridge parallel to the street ---
  const R2 = 4.9, zr = 12.85;
  inclinado(11.9, 20, H, 6.7, R2, zr, 'ladrillo', TEJA);
  cuad([9.3, h1, 8.9], [11.9, H, 6.7], [11.9, R2, zr], [9.3, R2, zr], 'ladrillo', TEJA);
  cuad([9.3, H, 19], [20, H, 19], [20, R2, zr], [9.3, R2, zr], 'ladrillo', TEJA);
  cuad([9.3, H, 8.9], [9.3, h1, 8.9], [9.3, R2, zr], [9.3, H, 19], 'liso', MURO);
  cuad([20, H, 6.7], [20, R2, zr], [20, H, 19], [20, H, zr], 'liso', MURO);
  caja(9.3, 20, R2 - 0.1, R2 + 0.08, zr - 0.12, zr + 0.12, 'ladrillo', 0x824a35);

  // Chimney
  caja(14.0, 14.8, 4.3, 5.2, 12.9, 13.7, 'ladrillo', 0x8a5541);
  caja(13.92, 14.88, 5.2, 5.3, 12.82, 13.78, 'concreto', LOSA);

  // --- Flat slabs over the entrance link and rear annex ---
  caja(6.8, 9.3, H, H + 0.14, 2.9, 22.1, 'concreto', LOSA);
  caja(4.1, 9.4, H, H + 0.14, 22.1, 25.7, 'concreto', LOSA);

  // --- Plinths and front eaves ---
  caja(0, 6.8, 0, 0.35, -0.05, 0, 'concreto', ZOC);
  caja(11.9, 16.3, 0, 0.35, 6.65, 6.7, 'concreto', ZOC);
  caja(0, 6.8, H - 0.12, H + 0.02, -0.2, 0, 'liso', MAD);

  // --- Street facade ---
  rejilla(0.5, 6.3, 0.9, 2.4, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, -0.12, 0, 'concreto', LOSA);
  }, {margenX: 0.35, margenY: 0});

  // Recessed entrance
  caja(7.1, 8.15, 0, 2.3, 2.84, 2.9, 'liso', MAD);
  caja(7.98, 8.04, 1.0, 1.25, 2.79, 2.84, 'metal', 0xb8b8b4);
  ventana('frente', 8.3, 9.1, 0.9, 2.3, 2.9, {vidrio: VID, marco: MARCO});
  caja(6.8, 9.3, 2.5, 2.64, 2.92 - 0.02, 3.0, 'concreto', LOSA);

  // Right wing, set back
  ventana('frente', 12.3, 15.9, 0.5, 2.4, 6.7, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});

  // Glazing on the right oblique wall
  const zo = x => 6.7 - (x - 16.3) * 1.6 / 3.7;
  const paneles = [[16.9, 18.0], [18.3, 19.4]];
  for (const [a, b] of paneles) {
    cuad([a - 0.07, 0.83, zo(a - 0.07) - 0.02], [b + 0.07, 0.83, zo(b + 0.07) - 0.02],
         [b + 0.07, 2.47, zo(b + 0.07) - 0.02], [a - 0.07, 2.47, zo(a - 0.07) - 0.02], 'liso', MARCO);
    cuad([a, 0.9, zo(a) - 0.04], [b, 0.9, zo(b) - 0.04],
         [b, 2.4, zo(b) - 0.04], [a, 2.4, zo(a) - 0.04], 'vidrio', VID);
  }

  // --- Left side: mostly blank wall with small high windows ---
  for (const z of [4, 9, 14, 19]) {
    ventana('izq', z - 0.6, z + 0.6, 1.5, 2.4, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.03});
  }

  // --- Right side ---
  for (const z of [9, 12.8, 16.6]) {
    ventana('der', z - 0.8, z + 0.8, 1.0, 2.4, 20, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.03});
  }
  ventana('der', 4.2, 7.2, 0.9, 2.4, 9.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // --- Back ---
  ventana('fondo', 1.0, 3.2, 1.0, 2.4, 22.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 5.2, 8.2, 1.0, 2.4, 25.7, {vidrio: VID, marco: MARCO, nx: 3, ny: 1, saliente: 0.03});
  rejilla(10, 19.6, 0.4, 2.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.03});
  }, {margenX: 0.45, margenY: 0});
}
