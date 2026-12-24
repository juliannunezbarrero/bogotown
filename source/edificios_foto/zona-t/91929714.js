export const medidas = { ancho: 10.0, fondo: 15.5, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x555d73, GRISOSC = 0x474c59, AZUL = 0x86add0, AZULOSC = 0x3f4c78;
  const BLANCO = 0xe4e5e2, MARCO = 0xd5d9dc, NEGRO = 0x2b2e34, MURO = 0xa9aaa6;
  const VID = 0x5d7382, F = 0.6;

  // Main volumes (L-shaped plan)
  caja(0.1, 10, 0, 6.7, F, 10.5, 'liso', AZUL);
  caja(6.7, 10, 0, 6.7, 10.5, 15.35, 'liso', MURO);

  // Party walls and rear finish
  pano('izq', F, 10.5, 0, 6.7, 0.09, 'concreto', GRIS);
  pano('fondo', 0.1, 6.7, 0, 6.7, 10.52, 'concreto', MURO);
  pano('izq', 10.52, 15.35, 0, 6.7, 6.69, 'concreto', MURO);

  // Projecting grey frame: left pier, right edge, top band, middle band
  caja(0.1, 1.2, 0, 7.0, 0, F + 0.1, 'liso', GRIS);
  pano('izq', 0, F, 0, 7.0, 0.09, 'liso', AZULOSC);
  caja(9.75, 10, 0, 7.0, 0, F + 0.1, 'liso', GRISOSC);
  caja(1.2, 9.75, 6.1, 7.0, 0, F + 0.2, 'liso', GRISOSC);
  caja(1.2, 9.75, 2.95, 3.42, 0.1, F + 0.05, 'liso', GRISOSC);
  caja(0.1, 10, 7.0, 7.06, 0, 0.3, 'metal', 0x3d424c);
  // Downpipe beside the left pier
  caja(0.14, 0.24, 0, 6.9, -0.08, 0.02, 'metal', AZULOSC);

  // Upper floor: glazed bay on the left
  ventana('frente', 1.35, 3.0, 3.5, 5.6, F, {vidrio: 0x7fa9bd, marco: GRISOSC, nx: 2, ny: 2});

  // Upper floor: large windows covered with white printed vinyl
  ventana('frente', 3.3, 6.2, 5.0, 5.35, F, {vidrio: 0x35404a, marco: NEGRO, nx: 3, ny: 1});
  caja(3.3, 6.2, 3.5, 5.0, F - 0.05, F + 0.05, 'liso', BLANCO);
  aviso('frente', 4.0, 6.0, 3.85, 4.4, F - 0.07, 'hoy años', {fondo: BLANCO, tinta: 0x4f6286});
  pano('frente', 4.0, 4.4, 4.45, 4.8, F - 0.07, 'liso', 0xe9ad5c);
  pano('frente', 4.48, 4.75, 4.45, 4.7, F - 0.07, 'liso', 0xa9cbb8);

  caja(7.0, 9.65, 3.5, 5.4, F - 0.05, F + 0.05, 'liso', BLANCO);
  aviso('frente', 7.75, 9.5, 4.65, 4.98, F - 0.07, 'soñando y', {fondo: BLANCO, tinta: 0x36466b});
  aviso('frente', 7.75, 9.5, 4.3, 4.63, F - 0.07, 'creciendo', {fondo: BLANCO, tinta: 0x36466b});
  aviso('frente', 7.55, 9.2, 3.75, 4.25, F - 0.07, 'juntos', {fondo: BLANCO, tinta: 0x36466b});
  pano('frente', 7.45, 7.8, 5.02, 5.3, F - 0.07, 'liso', 0xe8d5b0);
  pano('frente', 7.86, 8.15, 5.02, 5.25, F - 0.07, 'liso', 0xc5dacb);
  // Aluminium edges of the two panels
  for (const [a, b, t] of [[3.3, 6.2, 5.0], [7.0, 9.65, 5.4]]) {
    caja(a - 0.05, a, 3.45, t, F - 0.09, F + 0.02, 'metal', MARCO);
    caja(b, b + 0.05, 3.45, t, F - 0.09, F + 0.02, 'metal', MARCO);
    caja(a - 0.05, b + 0.05, 3.42, 3.5, F - 0.09, F + 0.02, 'metal', MARCO);
  }
  caja(6.95, 9.7, 5.4, 5.46, F - 0.09, F + 0.02, 'metal', MARCO);

  // Ground floor: large display window
  caja(1.2, 4.45, 0, 0.35, F - 0.12, F + 0.05, 'liso', AZUL);
  ventana('frente', 1.3, 4.4, 0.35, 2.85, F, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // Entrance with white security grille
  ventana('frente', 4.7, 5.85, 0.05, 2.75, F, {vidrio: 0x39444d, marco: BLANCO, nx: 2, ny: 1});
  for (let i = 0; i < 8; i++) {
    const x = 4.83 + i * 0.125;
    caja(x, x + 0.025, 0.08, 2.7, F - 0.07, F + 0.01, 'metal', BLANCO);
  }
  for (let j = 0; j < 4; j++) {
    const y = 0.5 + j * 0.6;
    caja(4.72, 5.83, y, y + 0.035, F - 0.085, F + 0.01, 'metal', BLANCO);
  }
  caja(4.6, 5.95, 0, 0.06, F - 0.3, F + 0.02, 'concreto', 0x9b9c99);

  // Blue pier with house number plaque
  caja(5.98, 6.72, 0, 2.95, F - 0.12, F + 0.05, 'liso', AZUL);
  caja(6.2, 6.5, 2.2, 2.5, F - 0.15, F - 0.1, 'liso', 0x3b302d);
  aviso('frente', 6.23, 6.47, 2.25, 2.45, F - 0.16, '93', {fondo: 0x3b302d, tinta: 0xe0b48a});

  // Right shopfront with roller shutter housing
  caja(6.85, 9.7, 2.5, 2.93, F - 0.22, F + 0.05, 'metal', 0xa7a8a7);
  for (let j = 0; j < 4; j++) {
    caja(6.85, 9.7, 2.54 + j * 0.1, 2.56 + j * 0.1, F - 0.235, F - 0.21, 'metal', 0x7f8183);
  }
  caja(6.85, 9.7, 0, 0.2, F - 0.1, F + 0.05, 'liso', AZUL);
  ventana('frente', 7.0, 9.6, 0.2, 2.5, F, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(6.87, 6.97, 0.2, 2.5, F - 0.12, F + 0.02, 'metal', 0x8b9095);
  caja(9.62, 9.72, 0.2, 2.5, F - 0.12, F + 0.02, 'metal', 0x8b9095);

  // Roof surfaces and parapets
  techo(0.2, 9.9, 0.8, 10.4, 6.72, 'concreto', 0x8a8b89);
  techo(6.8, 9.9, 10.4, 15.25, 6.72, 'concreto', 0x8a8b89);
  caja(0.1, 0.25, 6.65, 7.0, 0.7, 10.5, 'concreto', GRIS);
  caja(9.85, 10, 6.65, 7.0, 0.7, 15.35, 'concreto', GRIS);
  caja(0.25, 6.7, 6.65, 7.0, 10.35, 10.5, 'concreto', MURO);
  caja(6.7, 6.85, 6.65, 7.0, 10.35, 15.35, 'concreto', MURO);
  caja(6.85, 9.85, 6.65, 7.0, 15.2, 15.35, 'concreto', MURO);

  // Low rooftop structure, set back, with sloping sheet roof
  caja(3.6, 6.4, 6.7, 7.35, 5.5, 8.5, 'liso', 0xb5a492);
  inclinado(3.5, 6.5, 7.36, 5.35, 7.65, 8.6, 'metal', 0x92796a);
  cuad([3.6, 7.35, 5.5], [3.6, 7.35, 8.5], [3.6, 7.64, 8.5], [3.6, 7.37, 5.5], 'liso', 0xb5a492);
  cuad([6.4, 7.35, 5.5], [6.4, 7.35, 8.5], [6.4, 7.64, 8.5], [6.4, 7.37, 5.5], 'liso', 0xb5a492);
  pano('fondo', 3.6, 6.4, 7.35, 7.64, 8.5, 'liso', 0xb5a492);

  // Floodlights on the front parapet
  for (const x of [0.65, 8.2]) {
    caja(x - 0.03, x + 0.03, 7.0, 7.68, 0.1, 0.16, 'metal', 0x777b80);
    caja(x - 0.03, x + 0.03, 7.62, 7.68, -0.4, 0.16, 'metal', 0x777b80);
    caja(x - 0.17, x + 0.17, 7.6, 7.8, -0.6, -0.35, 'metal', 0xb9bcbd);
  }

  // Rear windows and service door
  for (const [a, b] of [[0.9, 2.5], [3.8, 5.6]]) {
    ventana('fondo', a, b, 4.3, 5.6, 10.52, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', a, b, 1.1, 2.4, 10.52, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  ventana('fondo', 7.4, 9.3, 4.3, 5.6, 15.35, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(7.8, 8.8, 0, 2.2, 15.3, 15.4, 'metal', 0x686e75);
  ventana('izq', 12, 13.8, 4.3, 5.6, 6.69, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
}
