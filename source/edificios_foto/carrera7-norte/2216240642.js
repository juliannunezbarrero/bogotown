export const medidas = { ancho: 14.9, fondo: 5.9, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9b9da0, OSC = 0x3d3f43, NEGRO = 0x202124, BLANCO = 0xe9e9e6;
  const ROJO = 0xc2392f, VERDE = 0x1f7a50, AZUL = 0x2a62b8, AMAR = 0xe8b021;
  const VID = 0x6f8088, ALU = 0xc9cccd;
  const L = 0.1, M = 8.9, R = 14.8, B = 5.8, F = 1.3;

  // ---------- Left volume: grey wall, dark band, window strip ----------
  caja(L, M, 0, 3.0, 0, B, 'concreto', GRIS);
  caja(L, M, 3.0, 6.35, 0, B, 'liso', OSC);
  caja(0.02, M + 0.35, 6.35, 6.55, -0.35, B + 0.05, 'metal', 0x4a4c50);
  caja(0.02, M + 0.35, 6.49, 6.57, -0.4, -0.33, 'metal', 0xd2d4d4);
  inclinado(0.05, M + 0.3, 6.57, -0.3, 6.72, B, 'metal', 0xa9adae);
  cuad([0.05, 6.55, B], [M + 0.3, 6.55, B], [M + 0.3, 6.72, B], [0.05, 6.72, B], 'metal', 0x8d9192);

  // Dark vertical strip and wall joints
  caja(1.3, 1.95, 0, 3.0, -0.03, 0.02, 'liso', 0x35373b);
  pano('frente', L, M, 0, 0.25, -0.012, 'concreto', 0x77797b);
  for (let i = 0; i < 3; i++) {
    pano('frente', 3.7 + i * 1.75, 3.73 + i * 1.75, 0.25, 3.0, -0.015, 'liso', 0x85878a);
  }
  pano('frente', 1.95, M, 1.5, 1.53, -0.016, 'liso', 0x85878a);

  // Upper windows: 2 panes, post, 7 panes
  rejilla(0.2, 1.65, 4.85, 6.25, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, { vidrio: VID, marco: ALU, grosor: 0.05 });
  });
  pano('frente', 0.4, 0.75, 5.2, 5.8, -0.07, 'liso', 0xe6e6e2);
  caja(1.67, 1.85, 3.0, 6.35, -0.1, 0.02, 'metal', 0x2c2e31);
  rejilla(1.9, 8.75, 4.85, 6.25, 7, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, { vidrio: VID, marco: ALU, grosor: 0.05 });
  });
  caja(L, M, 4.72, 4.83, -0.09, 0.02, 'metal', 0x9fa3a5);

  // Motorcycle spa banner
  caja(4.5, 8.8, 3.0, 4.68, -0.06, 0.02, 'liso', 0x2a2b2e);
  cuad([4.6, 3.2, -0.075], [5.9, 3.1, -0.075], [6.45, 3.9, -0.075], [4.75, 4.05, -0.075], 'liso', 0x8f9a94);
  cuad([4.75, 4.05, -0.075], [6.45, 3.9, -0.075], [6.2, 4.5, -0.075], [5.1, 4.55, -0.075], 'liso', 0xb9c2bd);
  cuad([4.95, 3.3, -0.085], [5.5, 3.25, -0.085], [5.6, 3.8, -0.085], [5.05, 3.85, -0.085], 'liso', 0x2b332f);
  cuad([5.6, 3.95, -0.085], [6.15, 3.9, -0.085], [6.0, 4.3, -0.085], [5.5, 4.3, -0.085], 'liso', 0x4b5751);
  aviso('frente', 6.6, 8.7, 3.72, 4.2, -0.075, 'SPA', { fondo: 0x2a2b2e, tinta: 0xf0f0f0 });
  aviso('frente', 6.6, 8.7, 3.24, 3.72, -0.075, 'DE MOTOS', { fondo: 0x2a2b2e, tinta: 0xf0f0f0 });
  aviso('frente', 7.95, 8.7, 4.28, 4.6, -0.075, 'HB', { fondo: 0x2a2b2e, tinta: 0xd8392f });

  // Pale poster on the lower wall
  caja(6.9, 8.7, 1.65, 2.9, -0.05, 0.02, 'liso', 0xcfcfca);
  pano('frente', 7.0, 7.7, 1.8, 2.5, -0.06, 'liso', 0xb3b6b4);
  pano('frente', 7.8, 8.55, 2.1, 2.7, -0.06, 'liso', 0xc3aaa2);

  // Black return wall with HB logo, facing right
  pano('der', 0, F, 0, 3.55, M + 0.015, 'liso', NEGRO);
  aviso('der', 0.12, 1.18, 2.35, 3.05, M + 0.03, 'HB', { fondo: NEGRO, tinta: 0xe0463b });
  pano('der', 0.2, 1.1, 2.18, 2.26, M + 0.03, 'liso', BLANCO);

  // ---------- Right volume: set back, container style ----------
  caja(M, R, 0, 2.0, F, B, 'liso', NEGRO);
  caja(M, R, 2.0, 3.65, F, B, 'metal', 0x55585c);
  caja(M, R, 3.65, 6.2, F, B, 'liso', BLANCO);
  caja(M, 14.88, 6.2, 6.42, F - 0.25, B + 0.05, 'metal', 0x393b3f);
  techo(M + 0.35, 14.85, F - 0.2, B, 6.43, 'metal', 0x93979a);

  // Coloured corrugated panels
  const franjas = [
    [8.95, 10.0, ROJO, 0x9f2c25], [10.0, 11.0, VERDE, 0x176040],
    [11.0, 12.35, 0xe4e4e0, 0xc4c5c2], [12.35, 13.6, ROJO, 0x9f2c25],
    [13.6, 14.6, AZUL, 0x1f4c94]
  ];
  for (const [a, b, c, s] of franjas) {
    caja(a, b, 2.05, 3.55, F - 0.06, F + 0.02, 'metal', c);
    const n = 5, w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      pano('frente', a + (i + 0.6) * w, a + (i + 0.9) * w, 2.05, 3.55, F - 0.07, 'metal', s);
    }
  }
  caja(M, R, 3.55, 3.68, F - 0.09, F + 0.02, 'metal', 0x2d2f32);

  // Large HB logo on the black base: slanted white H, red B
  const zl = F - 0.02;
  const barra = (x0, x1, y0, y1, c) => {
    const k = 0.22;
    cuad([x0 + y0 * k, y0, zl], [x1 + y0 * k, y0, zl], [x1 + y1 * k, y1, zl], [x0 + y1 * k, y1, zl], 'liso', c);
  };
  barra(9.4, 9.95, 0.15, 1.8, BLANCO);
  barra(10.75, 11.3, 0.15, 1.8, BLANCO);
  barra(9.95, 10.75, 0.78, 1.18, BLANCO);
  barra(11.6, 13.0, 1.45, 1.8, 0xc8403a);
  barra(11.9, 12.9, 0.82, 1.14, 0xc8403a);
  barra(11.6, 13.0, 0.15, 0.49, 0xc8403a);
  barra(13.0, 13.45, 1.05, 1.72, 0xc8403a);
  barra(13.0, 13.45, 0.23, 0.92, 0xc8403a);

  // Dark upper entrance bay and door
  pano('frente', M, 10.4, 3.68, 6.2, F - 0.012, 'liso', 0x2b2d30);
  ventana('frente', 9.1, 9.75, 3.75, 5.9, F - 0.012, { vidrio: 0x34414a, marco: 0x15171a, ny: 2 });
  ventana('frente', 9.8, 10.35, 4.4, 5.9, F - 0.012, { vidrio: 0x55656d, marco: 0x15171a });
  // Balcony linking the two volumes
  caja(M, 10.4, 3.5, 3.65, 0.1, F + 0.02, 'metal', 0x3a3c40);
  baranda('frente', M + 0.03, 10.37, 3.65, 0.14, { alto: 0.95, color: 0x55585b, cada: 0.2 });
  baranda('der', 0.14, F, 3.65, 10.36, { alto: 0.95, color: 0x55585b, cada: 0.2 });
  aviso('frente', 9.35, 10.25, 3.95, 4.45, 0.08, 'HB MOTOS', { fondo: 0xe6e4e0, tinta: 0xb8342c });
  caja(9.35, 10.25, 3.95, 4.45, 0.09, 0.15, 'liso', 0xe6e4e0);

  // White panel joint, large window with sign above
  pano('frente', 11.52, 11.55, 3.7, 6.2, F - 0.012, 'liso', 0xc9cac7);
  ventana('frente', 12.65, 14.5, 3.95, 5.5, F, { vidrio: 0x52656c, marco: 0x26282b, nx: 2, grosor: 0.09 });
  aviso('frente', 12.75, 14.4, 5.62, 6.02, F - 0.025, 'HB SERVICIO', { fondo: 0xdedfdb, tinta: 0x35373a });
  pano('frente', 12.95, 14.2, 4.08, 4.32, F - 0.08, 'liso', 0xa4483b);
  caja(14.62, R, 0, 6.2, F - 0.05, F + 0.05, 'metal', 0x34363a);

  // ---------- Right side: dark cladding, yellow sign and entrance ----------
  pano('der', F, B, 3.65, 6.2, R + 0.012, 'liso', 0x4b4e53);
  caja(R - 0.02, R + 0.07, 3.45, 3.7, F, B, 'metal', AMAR);
  aviso('der', 1.6, 3.65, 5.05, 5.95, R + 0.03, 'P&G', { fondo: 0x303236, tinta: AMAR });
  aviso('der', 1.6, 3.65, 4.5, 5.0, R + 0.03, 'MOTOS', { fondo: AMAR, tinta: 0x222326 });
  aviso('der', 1.6, 3.65, 4.05, 4.42, R + 0.03, 'SERVICIO', { fondo: 0x303236, tinta: AMAR });
  ventana('der', 3.95, 5.5, 4.1, 5.85, R + 0.012, { vidrio: 0x586b73, marco: 0x222428, nx: 2 });
  pano('der', 2.0, 4.9, 0, 2.9, R + 0.015, 'metal', 0x63666a);
  for (let i = 1; i < 10; i++) {
    pano('der', 2.0, 4.9, i * 0.29, i * 0.29 + 0.03, R + 0.025, 'metal', 0x3e4144);
  }
  caja(R - 0.02, R + 0.07, 0, 3.45, 1.6, 1.75, 'metal', AMAR);
  caja(R - 0.02, R + 0.07, 0, 3.45, 5.2, 5.35, 'metal', AMAR);

  // ---------- Inferred back and left party wall ----------
  pano('fondo', L, M, 3.0, 3.12, B + 0.012, 'concreto', 0x77797b);
  ventana('fondo', 1.2, 2.7, 4.7, 5.8, B, { vidrio: VID, marco: ALU, nx: 2 });
  ventana('fondo', 5.4, 6.9, 4.7, 5.8, B, { vidrio: VID, marco: ALU, nx: 2 });
  ventana('fondo', 11.2, 12.7, 4.5, 5.6, B, { vidrio: VID, marco: ALU, nx: 2 });
  pano('izq', 0, B, 3.0, 6.35, L - 0.012, 'concreto', 0x85878a);
}
