export const medidas = { ancho: 4.2, fondo: 11.5, alto: 4.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 4.2, D = 11.5, L = 0.08, C = 0.7;
  const blanco = 0xdcdedd, blanco2 = 0xe6e8e7, sucio = 0xb9bbb8, azul = 0x23285f;
  const gris = 0x8c8e8c, puerta = 0xd3d6d6, junta = 0xaeb3b5, H = 3.8, R = 3.35;

  // Main volumes, with a chamfered street corner
  caja(L, W, 0, R, C, D, 'liso', blanco);
  caja(C, W, 0, R, 0, C, 'liso', blanco);
  cuad([L, 0, C], [C, 0, 0], [C, H, 0], [L, H, C], 'liso', blanco2);

  // Roof
  const mx = (L + C) / 2, mz = C / 2;
  cuad([L, R, C], [mx, R, mz], [C, R, 0], [C, R, C], 'concreto', gris);
  inclinado(L + 0.15, W - 0.15, R + 0.22, 0.2 + C, R + 0.03, D - 0.15, 'metal', 0x92908a);
  caja(L + 0.15, W - 0.15, R, R + 0.22, C + 0.12, C + 0.2, 'concreto', gris);
  for (let i = 1; i < 12; i++) {
    const x = L + 0.15 + i * 0.32;
    inclinado(x, x + 0.05, R + 0.24, C + 0.2, R + 0.05, D - 0.15, 'metal', 0x77756f);
  }

  // Parapets
  caja(L, L + 0.15, R, H, C, D, 'liso', blanco);
  caja(W - 0.15, W, R, H, 0.15, D, 'liso', blanco);
  caja(L + 0.15, W - 0.15, R, H, D - 0.15, D, 'liso', blanco);
  caja(C, 2.15, R, H, 0, 0.15, 'liso', blanco);
  cuad([L + 0.15, R, C], [C, R, 0.15], [C, H, 0.15], [L + 0.15, H, C], 'liso', sucio);
  cuad([L, H, C], [C, H, 0], [C, H, 0.15], [L + 0.15, H, C], 'concreto', gris);
  // Weathered copings
  caja(L - 0.03, L + 0.17, H, H + 0.04, C, D, 'concreto', gris);
  caja(C, 2.15, H, H + 0.04, -0.03, 0.17, 'concreto', gris);

  // Chamfer blue base
  const e = 0.012;
  cuad([L - e, 0, C - e], [C - e, 0, -e], [C - e, 1.1, -e], [L - e, 1.1, C - e], 'liso', azul);

  // Main facade: blue base, cornice, shuttered window
  caja(C - 0.01, 1.85, 0, 1.1, -0.025, 0, 'liso', azul);
  caja(C, 2.15, 3.12, 3.2, -0.07, 0, 'concreto', 0xb4b6b3);
  caja(0.88, 1.87, 2.27, 2.55, -0.07, 0, 'liso', blanco2);
  caja(0.88, 1.87, 1.12, 1.2, -0.08, 0, 'concreto', sucio);
  ventana('frente', 0.95, 1.8, 1.2, 2.27, 0, {
    vidrio: 0xb7bec1, marco: 0xe2e4e3, grosor: 0.06, saliente: 0.05, nx: 1, ny: 9
  });
  // Meter box and stains
  caja(1.93, 2.09, 1.35, 1.95, -0.07, 0, 'metal', 0xc3c6c4);
  pano('frente', 1.97, 2.05, 1.68, 1.86, -0.075, 'liso', 0x4b5052);
  pano('frente', 1.9, 2.12, 2.65, 3.0, -0.006, 'concreto', sucio);
  pano('frente', 1.88, 2.15, 0, 0.18, -0.006, 'concreto', 0xa4a6a3);

  // Gate portal: projecting piers and lintel
  const pz = -0.16;
  for (const a of [2.15, 3.94]) {
    caja(a, a + 0.26, 0, 4.2, pz, 0.15, 'liso', blanco2);
    caja(a, a + 0.26, 4.2, 4.25, pz - 0.02, 0.15, 'concreto', gris);
    caja(a, a + 0.26, 0, 1.12, pz - 0.02, pz, 'liso', azul);
  }
  caja(2.41, 3.94, 3.1, 4.08, pz + 0.05, 0.15, 'liso', blanco);
  caja(2.41, 3.94, 4.08, 4.12, pz + 0.03, 0.15, 'concreto', gris);
  caja(2.41, 3.94, 3.22, 3.34, pz - 0.02, pz + 0.05, 'concreto', 0xc2c4c1);
  caja(3.08, 3.28, 3.38, 3.48, pz + 0.03, pz + 0.05, 'metal', 0x50565a);

  // Recessed ribbed metal gate with wicket door
  caja(2.41, 3.94, 0.04, 3.1, -0.03, 0, 'metal', puerta);
  for (let i = 0; i < 18; i++) {
    const x = 2.44 + i * 0.083;
    caja(x, x + 0.03, 0.08, 3.06, -0.045, -0.03, 'metal', 0xe0e3e2);
  }
  caja(2.41, 3.94, 3.03, 3.1, -0.06, -0.03, 'metal', junta);
  caja(2.41, 3.94, 0.04, 0.1, -0.06, -0.03, 'metal', junta);
  caja(2.52, 2.55, 0.1, 2.15, -0.06, -0.03, 'metal', junta);
  caja(3.05, 3.08, 0.1, 2.15, -0.06, -0.03, 'metal', junta);
  caja(2.52, 3.08, 2.12, 2.15, -0.06, -0.03, 'metal', junta);
  caja(2.95, 3.01, 1.0, 1.12, -0.08, -0.03, 'metal', 0x4c4f50);

  // Left street facade: blue base stretches
  for (const [a, b] of [[C, 0.95], [4.0, 5.2], [7.2, D]]) {
    caja(L - 0.025, L, 0, 1.1, a, b, 'liso', azul);
  }
  // Raised white surround and ledge
  caja(L - 0.04, L, 2.95, 3.05, 0.9, 7.6, 'concreto', 0xc6c8c5);
  caja(L - 0.03, L, 0, 2.95, 0.95, 1.08, 'liso', blanco2);
  caja(L - 0.03, L, 0, 1.12, 1.08, 3.75, 'liso', blanco2);
  caja(L - 0.06, L, 2.32, 2.58, 1.02, 3.5, 'liso', blanco2);
  caja(L - 0.07, L, 1.12, 1.2, 1.02, 3.5, 'concreto', sucio);
  ventana('izq', 1.12, 3.4, 1.2, 2.32, L, {
    vidrio: 0xb7bec1, marco: 0xe2e4e3, grosor: 0.07, saliente: 0.05, nx: 1, ny: 10
  });

  // Panelled double door on the left facade
  caja(L - 0.03, L, 0.04, 2.2, 5.3, 7.1, 'metal', puerta);
  caja(L - 0.06, L, 0, 2.27, 5.22, 5.3, 'liso', blanco2);
  caja(L - 0.06, L, 0, 2.27, 7.1, 7.18, 'liso', blanco2);
  caja(L - 0.06, L, 2.2, 2.28, 5.3, 7.1, 'liso', blanco2);
  rejilla(5.34, 7.06, 0.1, 2.16, 4, 6, (a0, a1, y0, y1) => {
    caja(L - 0.05, L - 0.03, y0, y1, a0, a1, 'metal', 0xe3e5e4);
  }, { margenX: 0.04, margenY: 0.04 });
  caja(L - 0.055, L - 0.03, 0.06, 2.2, 6.19, 6.21, 'metal', junta);
  caja(L - 0.075, L - 0.03, 1.0, 1.12, 6.08, 6.14, 'metal', 0x4c4f50);

  // Damp stains near the parapet and ground
  pano('izq', 8.2, 9.6, 3.35, 3.78, L - 0.006, 'concreto', 0xc6c8c5);
  pano('izq', 3.75, 4.0, 0, 0.2, L - 0.006, 'concreto', 0xa4a6a3);
}
