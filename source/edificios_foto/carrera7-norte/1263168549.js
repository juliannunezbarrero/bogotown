export const medidas = { ancho: 6.4, fondo: 12.6, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e3df, BLANCO2 = 0xd3d3d0, SOFITO = 0x4a4a4c, OSCURO = 0x1d1c1d;
  const ROJO = 0x7c1a20, CREMA = 0xddd5c4, MARCO = 0x2b2c2e, VID = 0x2c3835, VIDT = 0x4d625c;
  const TEJA = 0x99958c, MADERA = 0x9a6638, LADR = 0x8f4a3a;
  const XR = 6.36, ZB = 12.5;

  // ---------- Main body, ground floor ----------
  caja(2.5, XR, 0, 2.6, 0.9, ZB, 'liso', BLANCO);
  caja(2.5, 3.92, 0, 2.6, 0, 0.9, 'liso', BLANCO);
  caja(6.02, XR, 0, 2.6, 0, 0.9, 'liso', BLANCO);
  caja(3.92, 6.02, 2.48, 2.6, 0, 0.9, 'liso', BLANCO2);
  caja(3.92, 6.02, 0, 0.08, 0, 0.9, 'liso', 0x8c5548);

  // Recessed shopfront
  pano('frente', 3.92, 6.02, 0.08, 2.48, 0.88, 'liso', OSCURO);
  pano('der', 0, 0.9, 0.08, 2.48, 3.935, 'liso', 0x2a2625);
  pano('izq', 0, 0.9, 0.08, 2.48, 6.005, 'liso', 0x2a2625);
  ventana('frente', 3.95, 5.02, 0.12, 2.44, 0.86, {vidrio: 0x2a2624, marco: MARCO, grosor: 0.05});
  ventana('frente', 5.02, 5.99, 0.12, 2.44, 0.86, {vidrio: 0x332a24, marco: MARCO, grosor: 0.05});
  caja(4.4, 5.95, 2.0, 2.06, 0.74, 0.88, 'liso', 0xe0a866);
  caja(5.1, 6.02, 1.02, 1.1, 0.45, 0.88, 'liso', MADERA);
  for (let i = 0; i < 6; i++) {
    const x = 5.14 + i * 0.16;
    caja(x, x + 0.05, 0.08, 1.02, 0.5, 0.56, 'liso', MADERA);
  }
  // Dark opening frame
  caja(3.92, 3.98, 0.08, 2.48, 0.02, 0.1, 'metal', MARCO);
  caja(5.96, 6.02, 0.08, 2.48, 0.02, 0.1, 'metal', MARCO);
  caja(3.92, 6.02, 2.42, 2.48, 0.02, 0.1, 'metal', MARCO);

  // ---------- Main body, upper floor ----------
  caja(2.9, XR, 2.6, 5.3, 0, ZB, 'liso', BLANCO);
  caja(2.5, 2.9, 2.6, 5.3, 0, 7.6, 'liso', BLANCO);
  caja(2.5, 2.9, 2.6, 5.3, 9.4, ZB, 'liso', BLANCO);
  caja(2.5, 2.9, 2.6, 3.5, 7.6, 9.4, 'liso', BLANCO);
  caja(2.5, 2.9, 4.75, 5.3, 7.6, 9.4, 'liso', BLANCO);
  pano('izq', 7.6, 9.4, 3.5, 4.75, 2.885, 'liso', 0xb5aa98);

  // Ledge between floors
  caja(2.5, XR, 2.66, 2.78, -0.12, 0, 'liso', BLANCO2);

  // Large front window
  ventana('frente', 2.98, 5.68, 3.45, 5.06, 0, {vidrio: 0x2b302a, marco: 0x77787a, grosor: 0.05, saliente: 0.05});
  caja(2.93, 5.73, 3.39, 3.45, -0.08, 0, 'liso', BLANCO2);

  // Blancos y Negros sign
  caja(3.22, 6.32, 2.82, 3.35, -0.12, 0, 'metal', 0x3a3a3c);
  aviso('frente', 3.24, 4.86, 2.84, 3.22, -0.135, 'Blancos', {fondo: 0x151415, tinta: 0xf4f2ee});
  aviso('frente', 3.24, 4.86, 3.22, 3.33, -0.135, 'Parrilla - Restaurante', {fondo: 0x151415, tinta: 0xc02a2a});
  aviso('frente', 4.86, 6.3, 2.84, 3.33, -0.135, 'y Negros', {fondo: 0xc9cacb, tinta: 0x1b1a1b});
  // Mascot on the sign
  caja(5.72, 5.88, 3.2, 3.42, -0.16, -0.1, 'liso', 0x171616);
  caja(5.76, 5.84, 3.24, 3.3, -0.175, -0.15, 'liso', 0xd9773a);
  // Small green plate and lamp
  aviso('frente', 3.02, 3.19, 2.86, 3.04, -0.015, 'P', {fondo: 0x1d5a40, tinta: 0xffffff});
  caja(2.72, 2.82, 4.35, 4.55, -0.12, 0, 'metal', 0xd8d8d8);

  // Side windows, upper floor
  ventana('izq', 1.1, 3.4, 3.6, 5.0, 2.5, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('izq', 4.1, 6.5, 3.6, 5.0, 2.5, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('izq', 10.1, 11.9, 3.6, 4.9, 2.5, {vidrio: 0x89928f, marco: 0xc9c9c5, nx: 3, ny: 2});
  for (const [a, b] of [[1.1, 3.4], [4.1, 6.5], [7.6, 9.4], [10.1, 11.9]])
    caja(2.4, 2.5, 3.44, 3.52, a - 0.06, b + 0.06, 'liso', BLANCO2);

  // ---------- Projecting front parapet ----------
  caja(1.75, XR, 5.3, 7.4, -0.95, 1.2, 'liso', BLANCO);
  caja(1.78, XR - 0.03, 5.27, 5.3, -0.92, 0, 'liso', SOFITO);
  caja(1.78, 2.5, 5.27, 5.3, 0, 1.2, 'liso', 0x8b8c8d);
  for (const x of [2.75, 4.2, 5.7])
    caja(x - 0.13, x + 0.13, 5.24, 5.27, -0.6, -0.34, 'liso', 0xf6eedb);
  caja(4.65, XR, 7.38, 7.5, -1.35, -0.6, 'liso', 0xb9bcba);
  caja(1.75, 4.65, 7.4, 7.44, -0.95, -0.75, 'liso', BLANCO2);
  caja(1.75, 1.95, 7.4, 7.44, -0.75, 1.2, 'liso', BLANCO2);

  // ---------- Eave and sloping tiled roof ----------
  const E = 5.62, R = 6.8;
  caja(1.75, XR, 5.3, 5.6, 1.2, ZB, 'liso', BLANCO);
  caja(1.78, 2.5, 5.27, 5.3, 1.2, ZB, 'liso', 0x8b8c8d);
  cuad([1.75, E, 1.2], [XR, R, 1.2], [XR, R, ZB], [1.75, E, ZB], 'concreto', TEJA);
  pano('der', 1.2, ZB, 5.6, R, XR, 'liso', BLANCO2);
  cuad([1.75, 5.58, ZB], [XR, 5.58, ZB], [XR, R, ZB], [1.75, E, ZB], 'liso', BLANCO2);
  for (let i = 0; i < 28; i++) {
    const z = 1.4 + i * 0.4;
    cuad([1.75, E + 0.015, z], [XR, R + 0.015, z], [XR, R + 0.015, z + 0.1], [1.75, E + 0.015, z + 0.1], 'concreto', 0x7d7a73);
  }
  caja(6.16, XR, 6.7, 6.9, 1.2, ZB, 'liso', BLANCO2);
  caja(1.68, 1.77, 5.5, 5.64, 1.2, ZB, 'metal', 0xbfc0be);
  caja(4.0, 4.8, 6.1, 6.9, 8.0, 8.9, 'metal', 0x8d9092);

  // ---------- Glazed restaurant terrace on the left ----------
  caja(0.12, 2.5, 0, 2.4, 0.65, 12.4, 'liso', 0x2a2829);
  caja(0.12, 2.5, 0, 0.08, 0.08, 0.65, 'liso', 0x8c5548);
  // Front bays either side of the entrance
  caja(0.12, 0.95, 0.08, 2.4, 0.1, 0.65, 'liso', 0x2a2829);
  caja(1.75, 2.5, 0.08, 2.4, 0.1, 0.65, 'liso', 0x2a2829);
  ventana('frente', 0.14, 0.95, 0.1, 2.3, 0.1, {vidrio: VIDT, marco: MARCO, grosor: 0.05, nx: 2});
  ventana('frente', 1.75, 2.48, 0.1, 2.3, 0.1, {vidrio: 0x343f3c, marco: MARCO, grosor: 0.05});
  pano('frente', 0.95, 1.75, 0.08, 2.35, 0.635, 'liso', 0x151314);
  caja(1.69, 1.75, 0.08, 2.4, 0.05, 0.13, 'metal', 0xb8b4aa);

  // Fascia
  caja(0.06, 2.5, 2.34, 2.8, 0.02, 12.45, 'liso', ROJO);
  caja(2.5, 3.24, 2.3, 2.64, -0.05, 0, 'liso', ROJO);
  aviso('frente', 0.3, 2.35, 2.36, 2.78, 0.005, 'Desayunos', {fondo: ROJO, tinta: 0xf6f3ee});
  // Mascot with pan
  caja(1.8, 2.06, 2.68, 3.02, -0.06, 0.03, 'liso', 0x171616);
  caja(1.84, 1.9, 3.02, 3.1, -0.06, 0.03, 'liso', 0x171616);
  caja(1.96, 2.02, 3.02, 3.1, -0.06, 0.03, 'liso', 0x171616);
  caja(1.86, 2.0, 2.84, 2.92, -0.08, -0.05, 'liso', 0xe8e4dc);
  caja(1.84, 2.02, 2.7, 2.77, -0.08, -0.05, 'liso', 0xd9773a);

  // Awning roof
  caja(0.02, 2.5, 2.8, 2.88, -0.04, 12.5, 'liso', CREMA);
  cuad([0.02, 2.88, -0.04], [2.5, 3.2, -0.04], [2.5, 3.2, 12.5], [0.02, 2.88, 12.5], 'liso', CREMA);
  cuad([0.02, 2.87, -0.04], [2.5, 2.87, -0.04], [2.5, 3.2, -0.04], [0.02, 2.88, -0.04], 'liso', CREMA);
  cuad([0.02, 2.87, 12.5], [2.5, 2.87, 12.5], [2.5, 3.2, 12.5], [0.02, 2.88, 12.5], 'liso', CREMA);

  // Long glazed side with brick base
  caja(0.04, 0.14, 0, 0.5, 0.1, 12.4, 'ladrillo', LADR);
  const n = 8, paso = 12.2 / n;
  for (let i = 0; i < n; i++) {
    const a = 0.15 + i * paso, b = a + paso, c = (a + b) / 2;
    if (a < 0.65) caja(0.12, 0.2, 0.5, 2.34, 0.1, 0.65, 'liso', 0x2a2829);
    ventana('izq', a, b, 0.5, 2.32, 0.12, {vidrio: VIDT, marco: MARCO, grosor: 0.05});
    // Frosted bands
    pano('izq', a + 0.08, c - 0.27, 1.3, 1.36, 0.1, 'liso', 0xb9c8c3);
    pano('izq', c + 0.27, b - 0.08, 1.3, 1.36, 0.1, 'liso', 0xb9c8c3);
    pano('izq', a + 0.08, c - 0.27, 1.44, 1.56, 0.1, 'liso', 0xb9c8c3);
    pano('izq', c + 0.27, b - 0.08, 1.44, 1.56, 0.1, 'liso', 0xb9c8c3);
    // Frosted mascot silhouette
    pano('izq', c - 0.2, c + 0.2, 0.85, 1.25, 0.1, 'liso', 0xa5b5b0);
    pano('izq', c - 0.1, c + 0.1, 1.25, 1.55, 0.1, 'liso', 0xa5b5b0);
    pano('izq', c - 0.15, c + 0.15, 1.55, 1.8, 0.1, 'liso', 0xa5b5b0);
  }
  aviso('izq', 2.6, 8.0, 2.37, 2.77, 0.045, 'Parrilla - Restaurante', {fondo: ROJO, tinta: 0xf6f3ee});

  // ---------- Right side ----------
  aviso('der', 0.6, 1.9, 3.1, 5.05, 6.375, 'CHICAGO', {fondo: 0xe9cf2c, tinta: 0xb3261e});

  // ---------- Back ----------
  ventana('fondo', 3.2, 4.3, 3.7, 4.8, ZB, {vidrio: VID, marco: 0xc9c9c5, nx: 2});
  ventana('fondo', 5.0, 5.8, 3.9, 4.8, ZB, {vidrio: VID, marco: 0xc9c9c5});
  caja(4.8, 5.7, 0, 2.1, ZB, 12.55, 'metal', 0x6c6f71);
}
