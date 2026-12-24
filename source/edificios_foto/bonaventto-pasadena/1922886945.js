export const medidas = { ancho: 9.1, fondo: 24.5, alto: 6.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e3, SOMBRA = 0xd6d5cf, BORDE = 0xc4c3bd, TEJA = 0xa3a5a4, TEJA2 = 0x8b8e8e;
  const VID = 0x39434a, REJA = 0xdedfdc, ZOCALO = 0xb9b7ae;
  const yT = z => 3.3 + (z + 0.3) * 0.1237; // front roof slope, rising to the back

  // ---- Front volume, flush with the street ----
  caja(0.1, 4.55, 0, 3.05, 0, 9, 'liso', BLANCO);
  // ---- Recessed right wing ----
  caja(4.5, 9.05, 0, 3.5, 2.45, 9, 'liso', BLANCO);

  // Gable walls under the sloped roof
  for (const x of [0.1, 4.55]) {
    cuad([x, 3.0, 0], [x, yT(0), 0], [x, yT(9), 9], [x, 3.0, 9], 'liso', BLANCO);
  }
  cuad([9.05, 3.45, 2.45], [9.05, yT(2.45), 2.45], [9.05, yT(9), 9], [9.05, 3.45, 9], 'liso', BLANCO);

  // Sloped corrugated roofs
  inclinado(0.05, 4.65, yT(-0.3), -0.3, yT(9), 9, 'concreto', TEJA);
  inclinado(4.6, 9.1, yT(2.2), 2.2, yT(9), 9, 'concreto', TEJA);
  for (let x = 0.12; x < 4.55; x += 0.2) {
    inclinado(x, x + 0.08, yT(-0.3) + 0.03, -0.3, yT(9) + 0.03, 9, 'concreto', TEJA2);
  }
  for (let x = 4.72; x < 9.0; x += 0.2) {
    inclinado(x, x + 0.08, yT(2.2) + 0.03, 2.2, yT(9) + 0.03, 9, 'concreto', TEJA2);
  }
  // Transverse sheet laps
  for (const z of [1.6, 3.6, 5.6, 7.6]) {
    const der = z > 2.2 ? 9.1 : 4.65;
    inclinado(0.05, der, yT(z) + 0.045, z, yT(z + 0.07) + 0.045, z + 0.07, 'concreto', 0x777a7a);
  }

  // Front fascia, gutter and eaves
  caja(0.05, 4.65, 2.98, 3.27, -0.32, 0.05, 'liso', SOMBRA);
  caja(0.05, 4.65, 3.2, 3.31, -0.38, -0.3, 'metal', BORDE);
  caja(4.55, 9.08, 3.3, 3.58, 2.2, 2.5, 'liso', SOMBRA);
  // Sloped edge trim over the exposed side wall
  cuad([4.65, yT(-0.3) - 0.2, -0.3], [4.65, yT(-0.3) + 0.03, -0.3], [4.65, yT(2.4) + 0.03, 2.4], [4.65, yT(2.4) - 0.2, 2.4], 'liso', BORDE);
  cuad([4.55, yT(-0.3) - 0.2, -0.3], [4.65, yT(-0.3) - 0.2, -0.3], [4.65, yT(2.4) - 0.2, 2.4], [4.55, yT(2.4) - 0.2, 2.4], 'liso', BORDE);

  // Weathered plinths
  pano('frente', 0.1, 4.55, 0, 0.22, -0.012, 'concreto', ZOCALO);
  pano('der', 0, 2.45, 0, 0.22, 4.562, 'concreto', ZOCALO);
  pano('frente', 4.55, 9.05, 0, 0.22, 2.438, 'concreto', ZOCALO);

  // ---- Main street window, with curtain tone, bars and sill ----
  ventana('frente', 0.4, 1.95, 0.95, 2.45, 0, {vidrio: 0x8d9896, marco: 0xd9d6cb, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
  for (let i = 1; i < 10; i++) {
    const x = 0.4 + i * 0.155;
    caja(x - 0.01, x + 0.01, 0.95, 2.45, -0.09, -0.065, 'metal', REJA);
  }
  for (const y of [0.98, 1.7, 2.4]) caja(0.4, 1.95, y, y + 0.025, -0.09, -0.03, 'metal', REJA);
  caja(0.32, 2.03, 0.83, 0.95, -0.12, 0.02, 'concreto', 0xb5a994);
  pano('frente', 1.5, 1.82, 2.17, 2.37, -0.1, 'liso', 0xd8c04a);

  // ---- Recessed wall: barred window and entrance door ----
  ventana('frente', 5.75, 6.95, 0.95, 2.35, 2.45, {vidrio: VID, marco: 0xcfcfca, nx: 2, ny: 2});
  for (let i = 1; i < 9; i++) {
    const x = 5.75 + i * 1.2 / 9;
    caja(x - 0.01, x + 0.01, 0.95, 2.35, 2.36, 2.385, 'metal', REJA);
  }
  for (const y of [0.98, 1.4, 1.85, 2.3]) caja(5.75, 6.95, y, y + 0.02, 2.36, 2.42, 'metal', REJA);
  caja(5.67, 7.03, 0.85, 0.95, 2.33, 2.47, 'concreto', BORDE);
  caja(7.65, 8.6, 0, 2.25, 2.39, 2.47, 'metal', 0xbfc1be);
  pano('frente', 7.73, 8.52, 0.08, 2.17, 2.38, 'metal', 0xe2e2de);
  pano('frente', 7.88, 8.37, 1.45, 2.0, 2.37, 'vidrio', VID);
  caja(8.4, 8.45, 1.0, 1.15, 2.33, 2.39, 'metal', 0x55585a);

  // ---- White box standing on the front roof ----
  caja(0.9, 2.35, 3.6, 5.15, 4.2, 5.7, 'liso', 0xe4e4df);
  caja(0.83, 2.42, 5.1, 5.22, 4.13, 5.77, 'concreto', 0xcfcfca);
  pano('frente', 1.08, 2.17, 4.45, 4.98, 4.19, 'liso', 0xc3c7c6);
  pano('der', 4.4, 5.5, 4.45, 4.98, 2.36, 'liso', 0xbcc0bf);

  // ---- Set-back second storey ----
  const u0 = 4.1, u1 = 9.0, z0 = 9, z1 = 17;
  caja(u0, u1, 0, 6.05, z0, z1, 'liso', BLANCO);
  caja(u0 - 0.12, 9.08, 5.88, 6.12, z0 - 0.3, z1 + 0.12, 'liso', 0xdddcd6);
  // Parapet and flat roof
  caja(u0, u1, 6.1, 6.33, z0 - 0.15, z0, 'liso', BLANCO);
  caja(u0, u1, 6.1, 6.33, z1 - 0.15, z1, 'liso', BLANCO);
  caja(u0, u0 + 0.15, 6.1, 6.33, z0, z1 - 0.15, 'liso', BLANCO);
  caja(u1 - 0.15, u1, 6.1, 6.33, z0, z1 - 0.15, 'liso', BLANCO);
  techo(u0 + 0.15, u1 - 0.15, z0, z1 - 0.15, 6.135, 'concreto', 0x969895);
  // Wide barred window seen above the roof
  ventana('frente', 5.35, 7.55, 4.9, 5.65, z0, {vidrio: VID, marco: 0xd2d2cc, nx: 6, ny: 2});
  caja(5.25, 7.65, 4.8, 4.9, z0 - 0.12, z0 + 0.02, 'concreto', BORDE);
  // Upper side and rear windows
  ventana('izq', 11.2, 12.8, 4.85, 5.6, u0, {vidrio: VID, marco: 0xd2d2cc, nx: 3, ny: 1});
  ventana('fondo', 5.4, 7.4, 4.6, 5.6, z1, {vidrio: VID, marco: 0xd2d2cc, nx: 3, ny: 1});

  // ---- Low rear-left body, roof falling to the back ----
  caja(0.1, 4.2, 0, 3.1, 9, 21.9, 'liso', BLANCO);
  const yB = z => 4.45 - (z - 9) * 0.095;
  cuad([0.1, 3.05, 9], [0.1, yB(9), 9], [0.1, yB(21.9), 21.9], [0.1, 3.05, 21.9], 'liso', BLANCO);
  cuad([4.2, 3.05, 9], [4.2, yB(9), 9], [4.2, yB(21.9), 21.9], [4.2, 3.05, 21.9], 'liso', BLANCO);
  pano('fondo', 0.1, 4.2, 3.05, yB(21.9), 21.9, 'liso', BLANCO);
  inclinado(0.05, 4.22, yB(9), 9, yB(21.95), 21.95, 'concreto', TEJA);
  for (let x = 0.15; x < 4.05; x += 0.25) {
    inclinado(x, x + 0.09, yB(9) + 0.03, 9, yB(21.95) + 0.03, 21.95, 'concreto', TEJA2);
  }
  ventana('fondo', 1.2, 2.8, 1.0, 2.2, 21.9, {vidrio: VID, marco: 0xd2d2cc, nx: 2, ny: 1});

  // ---- Low rear-right body, flat roof ----
  caja(4.2, 9.0, 0, 3.1, 17, 21.9, 'liso', BLANCO);
  caja(5.15, 9.0, 0, 3.1, 21.9, 24.25, 'liso', BLANCO);
  techo(4.2, 9.0, 17, 21.9, 3.115, 'concreto', 0x969895);
  techo(5.15, 9.0, 21.9, 24.25, 3.115, 'concreto', 0x969895);
  caja(5.15, 9.0, 3.05, 3.3, 24.1, 24.25, 'liso', SOMBRA);
  caja(8.85, 9.0, 3.05, 3.3, 17, 24.1, 'liso', SOMBRA);
  ventana('fondo', 7.0, 8.4, 1.0, 2.2, 24.25, {vidrio: VID, marco: 0xd2d2cc, nx: 2, ny: 1});
  caja(5.6, 6.45, 0, 2.1, 24.2, 24.3, 'metal', 0xc9cac6);
}
