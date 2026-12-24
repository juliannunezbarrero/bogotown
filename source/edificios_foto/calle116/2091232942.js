export const medidas = { ancho: 9.7, fondo: 25.3, alto: 8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.7, D = 25.3;
  const FASCIA = 0x55575d, BORDE = 0x6b6e75, ACERO = 0x25272b, NEGRO = 0x1f2125;
  const MURO = 0x2b2d32, LAMA = 0x383b41, VID = 0x35444f, CUB = 0x8b8f94, SUELO = 0x8d8a84;

  // Floor slab
  caja(0, W, 0, 0.15, 0, D, 'concreto', SUELO);

  // ---------- Large steel canopy ----------
  const R = W - 0.05;
  caja(0, R, 6.8, 7.95, 0, 0.25, 'liso', FASCIA);
  caja(0, R, 6.8, 7.95, D - 0.25, D, 'liso', FASCIA);
  caja(0, 0.25, 6.8, 7.95, 0.25, D - 0.25, 'liso', FASCIA);
  caja(R - 0.25, R, 6.8, 7.95, 0.25, D - 0.25, 'liso', FASCIA);
  // Coping
  caja(0, W, 7.9, 8, -0.04, 0.3, 'metal', BORDE);
  caja(0, W, 7.9, 8, D - 0.3, D, 'metal', BORDE);
  caja(0, 0.3, 7.9, 8, 0.3, D - 0.3, 'metal', BORDE);
  caja(W - 0.3, W, 7.9, 8, 0.3, D - 0.3, 'metal', BORDE);
  // Lower lip
  caja(0, W, 6.74, 6.82, -0.04, 0.3, 'metal', ACERO);
  caja(W - 0.3, W, 6.74, 6.82, 0.3, D - 0.3, 'metal', ACERO);
  caja(0, 0.3, 6.74, 6.82, 0.3, D - 0.3, 'metal', ACERO);
  // Roof deck and ribs
  caja(0.2, R - 0.2, 6.95, 7.3, 0.2, D - 0.2, 'metal', 0x4a4d52);
  techo(0.25, R - 0.25, 0.25, D - 0.25, 7.32, 'metal', 0x777b80);
  for (let i = 1; i < 25; i++) {
    caja(0.25, R - 0.25, 7.3, 7.37, i - 0.03, i + 0.03, 'metal', 0x686c71);
  }
  // Fascia panel joints
  for (let i = 1; i < 4; i++) {
    const x = i * R / 4;
    pano('frente', x - 0.012, x + 0.012, 6.84, 7.88, -0.008, 'liso', 0x3f4146);
    pano('fondo', x - 0.012, x + 0.012, 6.84, 7.88, D - 0.001, 'liso', 0x3f4146);
  }
  for (let i = 1; i < 10; i++) {
    const z = i * D / 10;
    pano('der', z - 0.012, z + 0.012, 6.84, 7.88, R + 0.008, 'liso', 0x3f4146);
  }

  // Signs
  aviso('frente', 4.3, 7.5, 6.93, 7.83, -0.03, 'Jeep', {fondo: FASCIA, tinta: 0xe9ebee});
  aviso('der', 0.8, 6.0, 7.05, 7.72, R + 0.03, 'DEMCAUTOS', {fondo: FASCIA, tinta: 0xd5d8dc});

  // Columns, girders and joists
  const zc = [1.1, 6.9, 12.7, 18.5, 24.3];
  const xc = [0.55, 8.95];
  for (const z of zc) {
    for (const x of xc) {
      caja(x - 0.16, x + 0.16, 0.15, 6.5, z - 0.03, z + 0.03, 'metal', ACERO);
      caja(x - 0.18, x - 0.12, 0.15, 6.5, z - 0.16, z + 0.16, 'metal', ACERO);
      caja(x + 0.12, x + 0.18, 0.15, 6.5, z - 0.16, z + 0.16, 'metal', ACERO);
      caja(x - 0.28, x + 0.28, 0.15, 0.4, z - 0.28, z + 0.28, 'concreto', 0x77756f);
    }
    caja(0.2, R - 0.2, 6.4, 6.96, z - 0.1, z + 0.1, 'metal', ACERO);
  }
  for (const x of [0.55, 3.35, 6.15, 8.95]) {
    caja(x - 0.08, x + 0.08, 6.5, 6.96, 0.2, D - 0.2, 'metal', ACERO);
  }
  for (let i = 0; i < 16; i++) {
    const z = 1.9 + i * 1.45;
    caja(0.2, R - 0.2, 6.75, 6.96, z - 0.04, z + 0.04, 'metal', 0x34373c);
  }
  // Diagonal bracing on the sides
  for (let i = 0; i < 4; i++) {
    for (const x of xc) {
      const a = zc[i], b = zc[i + 1];
      cuad([x, 5.2, a], [x, 5.35, a], [x, 6.6, a + 1.4], [x, 6.45, a + 1.4], 'metal', ACERO);
      cuad([x, 5.2, b], [x, 5.35, b], [x, 6.6, b - 1.4], [x, 6.45, b - 1.4], 'metal', ACERO);
    }
  }

  // ---------- Dark showroom under the canopy ----------
  const X0 = 0.15, X1 = 6.9, Z0 = 5, Z1 = 25.1;
  caja(X0, X1, 0.15, 4.3, Z0, Z1, 'liso', MURO);
  caja(X0, X1 + 0.08, 4.2, 4.42, Z0 - 0.08, Z1, 'metal', ACERO);
  techo(X0 + 0.1, X1 - 0.05, Z0 + 0.05, Z1 - 0.1, 4.43, 'metal', 0x6b6e72);

  // Front: glazing around the FIAT panel
  ventana('frente', 0.4, 2.0, 0.3, 3.3, Z0, {vidrio: VID, marco: NEGRO, nx: 2, ny: 2});
  caja(2.15, 4.85, 0.3, 3.4, Z0 - 0.07, Z0 + 0.02, 'liso', 0x303238);
  aviso('frente', 2.25, 4.75, 1.5, 3.2, Z0 - 0.09, 'FIAT //', {fondo: 0x303238, tinta: 0x9da0a5});
  ventana('frente', 5.0, 6.7, 0.2, 3.3, Z0, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 0.4, 6.7, 3.45, 4.1, Z0, {vidrio: VID, marco: NEGRO, nx: 6, ny: 1});

  // Side facing the open yard
  rejilla(5.3, 17.3, 0.3, 3.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, X1, {vidrio: VID, marco: NEGRO, nx: 2, ny: 2});
  }, {margenX: 0.15, margenY: 0});
  for (let i = 0; i < 25; i++) {
    const z = 17.6 + i * 0.3;
    caja(X1 - 0.02, X1 + 0.05, 0.15, 4.2, z, z + 0.12, 'metal', LAMA);
  }

  // Recessed upper level
  caja(X0, 5.9, 4.3, 6.55, 11, Z1, 'liso', NEGRO);
  rejilla(0.8, 5.8, 4.6, 6.25, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 11, {vidrio: VID, marco: ACERO});
  }, {margenX: 0.06, margenY: 0});
  rejilla(11.2, 24.8, 4.7, 6.2, 7, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 5.9, {vidrio: VID, marco: ACERO, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  baranda('frente', X0, X1, 4.42, Z0 + 0.1, {alto: 1.0, color: ACERO, cada: 0.3});
  baranda('der', Z0 + 0.1, 24.9, 4.42, X1 - 0.08, {alto: 1.0, color: ACERO, cada: 0.4});

  // Sloping light metal awning over the entrance
  inclinado(0.15, 7.5, 3.55, 2.1, 4.3, 5.02, 'metal', CUB);
  inclinado(0.15, 7.5, 3.47, 2.1, 4.22, 5.02, 'metal', 0x4b4e53);
  caja(0.15, 7.5, 3.4, 3.58, 2.04, 2.14, 'metal', 0x5d6066);
  caja(6.8, 7.5, 4.1, 4.3, 4.92, 5.08, 'metal', ACERO);
  for (let i = 0; i <= 14; i++) {
    const x = 0.17 + i * 0.52;
    cuad([x, 3.57, 2.1], [x + 0.04, 3.57, 2.1], [x + 0.04, 4.32, 5.02], [x, 4.32, 5.02], 'metal', 0x6f7378);
  }
  for (const x of [0.3, 3.8, 7.35]) {
    caja(x - 0.05, x + 0.05, 0.15, 3.45, 2.04, 2.14, 'metal', ACERO);
  }

  // ---------- Perimeter ----------
  // Left party wall and rear wall
  caja(0, 0.16, 0.15, 4.3, Z0, D, 'concreto', 0x3a3c40);
  caja(0, W, 0.15, 3.4, D - 0.2, D, 'concreto', 0x34363a);
  for (let i = 0; i < 16; i++) {
    const x = 0.3 + i * 0.6;
    pano('fondo', x, x + 0.04, 0.2, 3.3, D - 0.001, 'liso', 0x202226);
  }
  rejilla(0.7, 5.7, 4.8, 6.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, {vidrio: VID, marco: ACERO});
  }, {margenX: 0.25, margenY: 0});
  // Dark screen closing the back of the yard
  caja(X1, W - 0.1, 0.15, 3.0, 21.6, 21.75, 'metal', NEGRO);
  for (let i = 0; i < 9; i++) {
    const x = 7.0 + i * 0.29;
    caja(x, x + 0.09, 0.15, 3.0, 21.55, 21.62, 'metal', LAMA);
  }
  // Low plinths and railings, with the vehicle entrance on the right side
  caja(0.05, W - 0.05, 0.15, 0.4, 0.05, 0.25, 'concreto', 0x7b7974);
  baranda('frente', 0.05, W - 0.05, 0.4, 0.15, {alto: 1.15, color: 0x5a5e64, cada: 0.16});
  caja(W - 0.25, W - 0.05, 0.15, 0.4, 0.25, 13, 'concreto', 0x7b7974);
  baranda('der', 0.25, 13, 0.4, W - 0.15, {alto: 1.15, color: 0x5a5e64, cada: 0.2});
  caja(W - 0.25, W - 0.05, 0.15, 0.4, 18, D - 0.2, 'concreto', 0x7b7974);
  baranda('der', 18, D - 0.2, 0.4, W - 0.15, {alto: 1.15, color: 0x5a5e64, cada: 0.2});
  caja(0.02, 0.2, 0.15, 0.4, 0.25, Z0, 'concreto', 0x7b7974);
  baranda('izq', 0.25, Z0, 0.4, 0.11, {alto: 1.15, color: 0x5a5e64, cada: 0.2});
}
