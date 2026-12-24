export const medidas = { ancho: 20.3, fondo: 13.5, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xc9bdb0, crema2 = 0xb9aea3, zocalo = 0x85807a, madera = 0x9a6a45, maderaO = 0x74492f;
  const teja = 0x77736f, alero = 0x4b4846, blanco = 0xdedbd5, vid = 0x3a444b, lad = 0xb4714f;
  const lamina = 0xb9bfc2, negro = 0x1c1d1f, gris = 0x9a9894;
  const L = 0.12, M = 8.2, R = 20.18, B = 13.45, ZI = 3.5, H = 5.6;

  // Main volumes: recessed left wing and forward right wing
  caja(L, M, 0, H, ZI, B, 'liso', crema);
  caja(M, R, 0, H, 0, B, 'liso', crema);

  // Plinths and floor bands
  caja(L, M, 0, 0.45, ZI - 0.05, ZI + 0.05, 'concreto', zocalo);
  caja(M, R, 0, 0.35, -0.05, 0.05, 'concreto', zocalo);
  caja(L, M, 2.8, 2.98, ZI - 0.1, ZI + 0.05, 'liso', crema2);

  // Left wing roof: low pitch rising towards the centre
  const yA = 5.75, yB = 6.35, zl = ZI - 0.4;
  cuad([L, yA, zl], [M, yB, zl], [M, yB, B], [L, yA, B], 'metal', teja);
  cuad([L, H - 0.02, zl], [M, yB - 0.2, zl], [M, yB, zl], [L, yA, zl], 'liso', alero);
  cuad([L, H - 0.02, zl], [M, yB - 0.2, zl], [M, yB - 0.2, ZI], [L, H - 0.02, ZI], 'liso', alero);
  cuad([L, H - 0.03, ZI], [M, H - 0.03, ZI], [M, yB, ZI], [L, yA, ZI], 'liso', crema);
  cuad([L, H - 0.03, B], [M, H - 0.03, B], [M, yB, B], [L, yA, B], 'liso', crema);
  cuad([L, H - 0.03, ZI], [L, H - 0.03, B], [L, yA, B], [L, yA, ZI], 'liso', alero);

  // Right wing roof: low gable parallel to the street
  const zr = -0.5, zc = 6.6, yE = 5.8, yR = 6.5;
  cuad([M, yE, zr], [R, yE, zr], [R, yR, zc], [M, yR, zc], 'metal', teja);
  cuad([M, yR, zc], [R, yR, zc], [R, yE, B], [M, yE, B], 'metal', teja);
  caja(M, R, 5.52, yE, zr, 0.05, 'liso', alero);
  caja(M, R, H - 0.05, yE, B - 0.1, B, 'liso', alero);
  for (const x of [M, R]) {
    cuad([x, H - 0.03, 0], [x, H - 0.03, B], [x, yE, B], [x, yE, 0], 'liso', crema2);
    cuad([x, yE, 0], [x, yE, B], [x, yR, zc], [x, yR, zc], 'liso', crema2);
  }
  // Roof sheet joints
  for (let i = 1; i < 12; i++) {
    const x = M + (R - M) * i / 12;
    cuad([x - 0.03, yE + 0.02, zr], [x + 0.03, yE + 0.02, zr], [x + 0.03, yR + 0.02, zc], [x - 0.03, yR + 0.02, zc], 'metal', 0x65625f);
  }

  // Set-back brick rooftop addition
  caja(8.4, 15.7, 5.5, 7.65, 4.6, 11.2, 'ladrillo', lad);
  caja(8.3, 15.8, 7.65, 7.78, 4.5, 11.3, 'concreto', 0x8c7466);
  caja(11.0, 11.2, 5.7, 7.65, 4.55, 4.65, 'concreto', 0xa39083);
  ventana('fondo', 9.6, 11.0, 6.5, 7.3, 11.2, { vidrio: vid, marco: blanco, nx: 2 });
  ventana('fondo', 12.8, 14.2, 6.5, 7.3, 11.2, { vidrio: vid, marco: blanco, nx: 2 });

  // Low grey rooftop wall on the left wing
  caja(2.3, 6.3, 5.5, 6.75, 7.5, 12, 'concreto', gris);
  caja(2.2, 6.4, 6.75, 6.85, 7.4, 12.1, 'metal', lamina);

  // Black water tanks on their bases
  const tanque = (x0, x1, z0, z1, y1) => {
    caja(x0 - 0.1, x1 + 0.1, 5.5, 6.65, z0 - 0.1, z1 + 0.1, 'concreto', gris);
    caja(x0, x1, 6.65, y1 - 0.15, z0, z1, 'liso', negro);
    caja(x0 + 0.15, x1 - 0.15, y1 - 0.15, y1, z0 + 0.15, z1 - 0.15, 'liso', 0x2a2b2d);
  };
  tanque(6.75, 7.75, 6.2, 7.2, 7.8);
  tanque(16.1, 17.2, 5.2, 6.3, 8.2);

  // Left wing, upper floor
  ventana('frente', 1.6, 2.85, 3.75, 4.95, ZI, { vidrio: vid, marco: blanco, nx: 2 });
  caja(1.5, 2.95, 3.65, 3.75, ZI - 0.12, ZI + 0.02, 'liso', blanco);
  // Projecting timber bay
  const zb = ZI - 0.3;
  caja(4.2, 7.3, 2.75, 5.5, zb, ZI + 0.05, 'liso', madera);
  for (let i = 0; i <= 12; i++) {
    const x = 4.2 + i * 3.04 / 12;
    caja(x, x + 0.06, 2.78, 3.7, zb - 0.03, zb + 0.02, 'liso', maderaO);
  }
  rejilla(4.25, 7.25, 3.8, 5.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, zb, { vidrio: vid, marco: maderaO });
    // Light curtains gathered at the top of each pane
    const m = (a0 + a1) / 2;
    cuad([a0 + 0.1, y1 - 0.1, zb - 0.075], [m, y1 - 0.1, zb - 0.075], [a0 + 0.1, y0 + 0.4, zb - 0.075], [a0 + 0.1, y0 + 0.4, zb - 0.075], 'liso', 0xc8c1b8);
    cuad([a1 - 0.1, y1 - 0.1, zb - 0.075], [m, y1 - 0.1, zb - 0.075], [a1 - 0.1, y0 + 0.4, zb - 0.075], [a1 - 0.1, y0 + 0.4, zb - 0.075], 'liso', 0xc8c1b8);
  }, { margenX: 0.04, margenY: 0 });

  // Left wing, ground floor: window, door, garage
  ventana('frente', 1.3, 3.0, 1.0, 2.3, ZI, { vidrio: vid, marco: blanco, nx: 3 });
  caja(3.35, 4.3, 0, 2.3, ZI - 0.06, ZI + 0.02, 'liso', maderaO);
  caja(4.7, 7.6, 0, 2.45, ZI - 0.06, ZI + 0.02, 'metal', 0xaaa59f);
  for (let i = 1; i < 8; i++) {
    const x = 4.7 + i * 2.9 / 8;
    caja(x - 0.02, x + 0.02, 0.05, 2.4, ZI - 0.09, ZI - 0.05, 'metal', 0x827e79);
  }

  // Right wing, upper floor
  for (const [a, b, n] of [[8.45, 9.5, 2], [12.9, 14.9, 3], [17.6, 19.3, 3]]) {
    ventana('frente', a, b, 3.8, 4.98, 0, { vidrio: vid, marco: blanco, nx: n });
    caja(a - 0.08, b + 0.08, 3.7, 3.8, -0.12, 0.02, 'liso', blanco);
  }
  caja(11.1, 11.2, 3.4, 5.55, -0.1, 0.02, 'metal', 0x8d8a86);

  // Sloped metal canopy above the shops
  const zt = -1.35, y0 = 2.65, y1 = 3.4;
  cuad([M, y0, zt], [R, y0, zt], [R, y1, 0], [M, y1, 0], 'metal', lamina);
  caja(M, R, y0 - 0.1, y0 + 0.02, zt, zt + 0.08, 'metal', 0x8b9194);
  for (let i = 0; i <= 16; i++) {
    const x = M + 0.05 + (R - M - 0.1) * i / 16;
    cuad([x - 0.03, y0 + 0.03, zt], [x + 0.03, y0 + 0.03, zt], [x + 0.03, y1 + 0.03, 0], [x - 0.03, y1 + 0.03, 0], 'metal', 0x92989b);
  }
  for (const x of [8.3, 12.2, 16.1, 20.02]) caja(x - 0.05, x + 0.05, 0, y0, zt, zt + 0.1, 'metal', 0x5b5e60);

  // Shopfronts
  caja(8.6, 9.6, 0, 2.3, -0.06, 0.02, 'metal', 0x6b5a4c);
  ventana('frente', 10.0, 12.0, 0.5, 2.35, 0, { vidrio: vid, marco: 0x4a4c4d, nx: 3 });
  ventana('frente', 12.4, 14.5, 0.05, 2.35, 0, { vidrio: 0x252c30, marco: 0x3b3d3e, nx: 2 });
  ventana('frente', 14.9, 17.0, 0.5, 1.8, 0, { vidrio: vid, marco: blanco, nx: 3 });
  ventana('frente', 17.2, 18.2, 0.05, 1.8, 0, { vidrio: 0x252c30, marco: 0x3b3d3e });
  caja(18.6, 19.9, 0, 2.3, -0.06, 0.02, 'metal', 0xa7a9a8);
  for (let i = 1; i < 10; i++) caja(18.6, 19.9, i * 0.23, i * 0.23 + 0.03, -0.09, -0.05, 'metal', 0x7f8282);
  caja(14.8, 18.3, 1.9, 2.55, -0.12, 0.02, 'liso', 0xe4e6dc);
  aviso('frente', 14.85, 18.25, 1.95, 2.5, -0.14, 'TIENDA', { fondo: 0xb9cf4a, tinta: 0x24502f });

  // Left side: mostly blank, with two small windows
  ventana('izq', 6.0, 7.2, 3.8, 4.9, L, { vidrio: vid, marco: blanco, nx: 2 });
  ventana('izq', 9.8, 11.0, 3.8, 4.9, L, { vidrio: vid, marco: blanco, nx: 2 });
  // Right side
  ventana('der', 2.4, 3.8, 3.8, 4.9, R, { vidrio: vid, marco: blanco, nx: 2 });
  ventana('der', 8.6, 10.0, 3.8, 4.9, R, { vidrio: vid, marco: blanco, nx: 2 });

  // Back
  for (const x of [1.4, 5.0, 9.4, 13.0, 16.8]) {
    ventana('fondo', x, x + 1.5, 3.8, 4.95, B - 0.02, { vidrio: vid, marco: blanco, nx: 2, saliente: 0.04 });
    if (x !== 9.4) ventana('fondo', x, x + 1.5, 1.0, 2.2, B - 0.02, { vidrio: vid, marco: blanco, nx: 2, saliente: 0.04 });
  }
  pano('fondo', 9.6, 10.6, 0, 2.2, B + 0.02, 'metal', 0x6b5a4c);
}
