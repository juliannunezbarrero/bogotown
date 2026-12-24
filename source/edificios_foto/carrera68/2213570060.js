export const medidas = { ancho: 4.1, fondo: 7.1, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8b8475, BRICK_D = 0x777165, CONC = 0xa19b8e, RED = 0xb5342c, DARK = 0x24262a;
  const NAVY = 0x2f3950, GOLD = 0xe2ad35, WHITE = 0xe4e2dc, STEEL = 0x8d9092;
  const X0 = 0.06, X1 = 4.04, ZB = 7.04, R = 0.9; // R: depth of the workshop recess

  // ---- Massing ----
  caja(X0, X1, 0, 2.5, R, ZB, 'ladrillo', BRICK);
  caja(X0, X1, 2.5, 5.9, 0, ZB, 'ladrillo', BRICK);

  // Parapet and roof
  caja(X0, X1, 5.9, 6.2, 0, 0.16, 'ladrillo', BRICK);
  caja(X0, X1, 5.9, 6.2, ZB - 0.16, ZB, 'ladrillo', BRICK);
  caja(X0, X0 + 0.16, 5.9, 6.2, 0.16, ZB - 0.16, 'ladrillo', BRICK);
  caja(X1 - 0.16, X1, 5.9, 6.2, 0.16, ZB - 0.16, 'ladrillo', BRICK);
  techo(X0 + 0.16, X1 - 0.16, 0.16, ZB - 0.16, 5.91, 'concreto', 0x77756f);
  // Coping
  caja(0.02, 4.08, 6.2, 6.26, -0.04, 0.2, 'concreto', CONC);
  caja(0.02, 4.08, 6.2, 6.26, ZB - 0.2, 7.08, 'concreto', CONC);
  caja(0.02, 0.26, 6.2, 6.26, 0.2, ZB - 0.2, 'concreto', CONC);
  caja(3.84, 4.08, 6.2, 6.26, 0.2, ZB - 0.2, 'concreto', CONC);

  // Roof antenna
  caja(1.84, 1.96, 5.9, 6.0, 1.44, 1.56, 'metal', STEEL);
  caja(1.88, 1.92, 6.0, 7.3, 1.48, 1.52, 'metal', STEEL);
  caja(1.76, 2.04, 7.12, 7.15, 1.485, 1.515, 'metal', STEEL);

  // ---- Ground floor: piers and open workshop bay ----
  caja(X0, 0.42, 0, 2.5, 0, R, 'concreto', 0xb9b4a8);
  caja(3.1, 3.3, 0, 2.5, 0, R, 'liso', RED);
  caja(3.86, X1, 0, 2.5, 0, R, 'ladrillo', BRICK);
  techo(0.42, 3.86, 0, R, 0.02, 'concreto', 0x6f6c66);

  // Back of the main bay
  pano('frente', 0.42, 3.1, 0, 2.5, R - 0.01, 'liso', DARK);
  ventana('frente', 0.5, 3.02, 0.12, 2.2, R - 0.02,
    {vidrio: 0x2b3238, marco: 0x4a4c4e, grosor: 0.06, saliente: 0.05, nx: 4, ny: 2});
  // Rolled-up shutters
  caja(0.42, 3.1, 2.22, 2.5, 0.08, 0.36, 'metal', STEEL);
  caja(3.3, 3.86, 2.22, 2.5, 0.08, 0.36, 'metal', STEEL);
  caja(0.42, 0.48, 0, 2.22, 0.12, 0.2, 'metal', STEEL);
  caja(3.04, 3.1, 0, 2.22, 0.12, 0.2, 'metal', STEEL);

  // Narrow right bay
  pano('frente', 3.3, 3.86, 0, 2.5, R - 0.01, 'liso', DARK);
  ventana('frente', 3.34, 3.82, 0.05, 2.18, R - 0.02,
    {vidrio: 0x2f373d, marco: 0x5a5c5e, grosor: 0.05, saliente: 0.05, nx: 1, ny: 2});

  // Tyre stacks, rack and red tool cabinets standing in the bay
  for (let i = 0; i < 5; i++) {
    const o = i % 2 ? 0.02 : 0;
    caja(0.52 + o, 0.98 - o, 0.02 + i * 0.2, 0.2 + i * 0.2 + 0.02, 0.4 + o, 0.86 - o, 'liso', 0x1b1b1c);
  }
  caja(1.95, 2.45, 0.02, 0.85, 0.5, 0.88, 'metal', RED);
  for (let i = 1; i < 4; i++) {
    pano('frente', 1.99, 2.41, 0.02 + i * 0.2, 0.05 + i * 0.2, 0.49, 'liso', 0x3a1614);
  }
  caja(2.55, 2.95, 0.02, 1.15, 0.55, 0.88, 'metal', 0x9b2c27);

  // ---- Red fascia, turning onto the right side ----
  caja(0.02, 4.08, 2.45, 2.7, -0.14, 0, 'liso', RED);
  caja(X1, 4.08, 2.45, 2.7, 0, ZB, 'liso', RED);
  caja(0.02, 4.08, 2.7, 2.74, -0.16, 0, 'metal', 0xc9c5bd);

  // Montallantas sign
  caja(0.72, 3.38, 2.74, 3.2, -0.16, 0, 'liso', RED);
  aviso('frente', 0.76, 3.34, 2.78, 3.16, -0.17, 'MONTALLANTAS', {fondo: 0xb5342c, tinta: 0xf3efe8});

  // Vanti billboard
  caja(0.22, 3.94, 3.52, 5.36, -0.12, 0, 'metal', NAVY);
  pano('frente', 0.25, 3.91, 3.55, 5.33, -0.125, 'liso', NAVY);
  aviso('frente', 1.0, 2.88, 4.3, 5.08, -0.13, 'vanti', {fondo: 0x2f3950, tinta: 0xf4f3ef});
  aviso('frente', 1.95, 3.6, 3.74, 4.14, -0.13, 'Gas Natural', {fondo: 0x2f3950, tinta: 0xe2ad35});
  // Golden tick of the logo
  cuad([2.92, 4.74, -0.135], [3.08, 4.8, -0.135], [3.2, 4.58, -0.135], [3.14, 4.36, -0.135], 'liso', GOLD);
  cuad([3.14, 4.36, -0.135], [3.24, 4.36, -0.135], [3.66, 5.08, -0.135], [3.44, 5.08, -0.135], 'liso', GOLD);

  // Concrete tie beam above the billboard
  pano('frente', X0, X1, 5.52, 5.66, -0.01, 'concreto', 0x918b7e);

  // ---- Right side: blank block wall with subtle structure ----
  for (const z of [0, 3.4, 6.79]) {
    pano('der', z, z + 0.25, 2.74, 6.18, X1 + 0.01, 'concreto', 0x89837a);
  }
  pano('der', 0, ZB, 5.52, 5.66, X1 + 0.012, 'concreto', 0x918b7e);
  pano('der', R, ZB, 0, 0.45, X1 + 0.01, 'concreto', 0x85817a);
  pano('der', 0, 0.3, 0, 2.45, X1 + 0.012, 'liso', RED);
  // Side door
  pano('der', 4.4, 5.4, 0, 2.15, X1 + 0.015, 'metal', 0x73777a);
  pano('der', 4.88, 4.92, 0.05, 2.1, X1 + 0.02, 'liso', 0x4b4e50);

  // ---- Left side: blank party wall ----
  pano('izq', 0, ZB, 2.5, 2.68, X0 - 0.01, 'concreto', 0x918b7e);
  pano('izq', 0, ZB, 5.52, 5.66, X0 - 0.01, 'concreto', 0x918b7e);
  pano('izq', 3.4, 3.65, 0, 6.18, X0 - 0.012, 'concreto', 0x89837a);

  // ---- Back: plain masonry with small service openings ----
  pano('fondo', X0, X1, 2.5, 2.68, ZB + 0.01, 'concreto', 0x918b7e);
  pano('fondo', X0, X1, 5.52, 5.66, ZB + 0.01, 'concreto', 0x918b7e);
  pano('fondo', 0.6, 1.5, 0, 2.1, ZB + 0.015, 'metal', 0x6c7072);
  ventana('fondo', 2.4, 3.4, 3.9, 4.7, ZB,
    {vidrio: 0x3a454c, marco: WHITE, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
  pano('fondo', 2.35, 3.45, 3.78, 3.86, ZB + 0.02, 'concreto', BRICK_D);
}
