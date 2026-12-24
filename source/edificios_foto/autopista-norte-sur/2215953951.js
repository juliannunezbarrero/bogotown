export const medidas = { ancho: 20.7, fondo: 14.7, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1f3a93, AZUL_OSC = 0x1a2f78, BLANCO = 0xe4e6e8, GRIS = 0xb9bcbe;
  const AMAR = 0xf0c419, VERDE = 0x1d7a45, ROJO = 0xc8352b, NEGRO = 0x22252a;
  const VID = 0x2c3a42, LADR = 0x9a5f4a, CEL = 0x8fbcd6;
  const W = 0.3;    // left wall plane (the side sign projects up to x = 0)
  const B = 11.75;  // boundary between the blue shop and the yellow shop

  // ---------- helpers ----------
  const qf = (a, b, c, d, z, col) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  const qi = (a, b, c, d, x, col) =>
    cuad([x, a[1], a[0]], [x, b[1], b[0]], [x, c[1], c[0]], [x, d[1], d[0]], 'liso', col);
  const elipse = (cx, cy, rx, ry, z, col, n) => {
    for (let i = 0; i < n; i++) {
      const u0 = -0.98 + 1.96 * i / n, u1 = -0.98 + 1.96 * (i + 1) / n;
      const h0 = ry * Math.sqrt(1 - u0 * u0), h1 = ry * Math.sqrt(1 - u1 * u1);
      qf([cx + rx * u0, cy - h0], [cx + rx * u1, cy - h1],
         [cx + rx * u1, cy + h1], [cx + rx * u0, cy + h0], z, col);
    }
  };
  const rejaF = (a0, a1, y0, y1, nx, ny, z, col) => {
    for (let i = 0; i <= nx; i++) {
      const x = a0 + (a1 - a0) * i / nx;
      caja(x - 0.012, x + 0.012, y0, y1, z, 0, 'metal', col);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      caja(a0, a1, y - 0.012, y + 0.012, z, 0, 'metal', col);
    }
  };
  const rejaI = (a0, a1, y0, y1, nx, ny, x, col) => {
    for (let i = 0; i <= nx; i++) {
      const z = a0 + (a1 - a0) * i / nx;
      caja(x, W, y0, y1, z - 0.012, z + 0.012, 'metal', col);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      caja(x, W, y - 0.012, y + 0.012, a0, a1, 'metal', col);
    }
  };

  // ================= BLUE CORNER SHOP =================
  caja(W, B, 0, 4.35, 0, 6.5, 'liso', AZUL);
  techo(W + 0.2, B, 0.25, 6.3, 4.37, 'concreto', 0x85857f);
  caja(W, B, 4.35, 5.3, 0, 0.25, 'ladrillo', AZUL);
  caja(W, W + 0.2, 4.35, 4.75, 0.25, 6.5, 'liso', AZUL);
  caja(W + 0.2, B, 4.35, 4.7, 6.3, 6.5, 'liso', AZUL);
  caja(W, B, 5.3, 5.36, 0, 0.29, 'concreto', AZUL_OSC);

  // White diagonal bands painted on the front
  qf([4.15, 4.4], [4.85, 4.4], [5.75, 5.28], [5.1, 5.28], -0.015, BLANCO);
  qf([5.75, 5.28], [6.4, 5.28], [7.35, 4.4], [6.65, 4.4], -0.015, BLANCO);
  qf([W, 0.05], [0.72, 0.05], [0.72, 1.95], [W, 1.45], -0.015, BLANCO);
  qf([2.5, 2.92], [3.2, 2.92], [3.5, 3.12], [2.8, 3.12], -0.015, BLANCO);
  qf([5.95, 3.1], [6.85, 3.1], [7.7, 1.1], [7.0, 0.95], -0.015, BLANCO);

  // Large sign, projecting
  caja(W, 10.85, 3.1, 4.42, -0.3, 0, 'metal', 0x9a9d9f);
  pano('frente', W + 0.05, 10.8, 3.15, 4.37, -0.305, 'liso', 0xc6c8ca);
  pano('frente', W + 0.05, 1.7, 3.15, 4.37, -0.31, 'liso', 0x79a9c6);
  elipse(2.0, 3.76, 1.25, 0.56, -0.315, 0xd3d6d8, 14);
  pano('frente', 1.65, 2.2, 3.98, 4.12, -0.32, 'liso', 0x4d9cc9);
  pano('frente', 1.65, 1.8, 3.45, 3.98, -0.32, 'liso', 0x4d9cc9);
  aviso('frente', 2.3, 3.5, 3.86, 4.16, -0.325, 'CASA', {fondo: 0xc6c8ca, tinta: 0x55616b});
  aviso('frente', 1.95, 4.9, 3.38, 3.84, -0.325, 'IMPORPISOS', {fondo: 0xc6c8ca, tinta: 0x55616b});
  aviso('frente', 5.3, 7.1, 3.35, 4.12, -0.325, 'PISOS', {fondo: 0xc6c8ca, tinta: 0x1f2226});
  aviso('frente', 7.2, 10.7, 3.78, 4.14, -0.325, 'laminado - vinílicos - pvc', {fondo: 0xc6c8ca, tinta: 0x1f2226});
  aviso('frente', 7.2, 10.2, 3.36, 3.72, -0.325, 'madera natural - deck', {fondo: 0xc6c8ca, tinta: 0x1f2226});

  // Shop window with white security grille
  ventana('frente', 0.8, 5.4, 0.12, 2.88, 0, {vidrio: VID, marco: 0xd8d8d4, grosor: 0.08, saliente: 0.07, nx: 3, ny: 1});
  aviso('frente', 0.95, 2.05, 1.5, 2.72, -0.05, 'PERSIANAS Y CORTINAS HASTA EL 40%', {fondo: 0x25282c, tinta: 0xf2f2f2});
  aviso('frente', 1.15, 1.75, 1.05, 1.35, -0.05, 'CS', {fondo: 0x17191c, tinta: 0xd8443a});
  aviso('frente', 2.75, 4.0, 2.15, 2.8, -0.05, 'SALE', {fondo: 0x1c1e21, tinta: 0xffffff});
  qf([2.65, 1.55], [4.05, 1.7], [4.05, 2.25], [2.65, 2.08], -0.055, 0xe6dc3c);
  aviso('frente', 2.75, 4.0, 1.32, 1.53, -0.05, 'EN PISOS TREVO', {fondo: 0x1c1e21, tinta: 0xf0e86a});
  aviso('frente', 4.2, 5.3, 1.2, 1.48, -0.05, '601-627 9133', {fondo: 0x30363b, tinta: 0xffffff});
  rejaF(0.8, 5.4, 0.12, 2.88, 18, 8, -0.085, 0xd2d2cc);

  // Character mural
  const m = -0.02;
  qf([5.5, 0.12], [7.65, 0.12], [7.4, 0.95], [5.65, 1.1], m, 0x7ba6cf);
  qf([7.4, 0.35], [8.3, 0.4], [8.2, 0.72], [7.4, 0.85], m, 0x7ba6cf);
  elipse(6.35, 1.95, 0.62, 0.78, m - 0.005, 0x86aed4, 10);
  elipse(6.55, 2.5, 0.42, 0.3, m - 0.01, 0xa9c4dc, 8);
  elipse(5.92, 1.95, 0.29, 0.42, m - 0.015, 0x20242c, 8);
  elipse(5.92, 1.95, 0.23, 0.35, m - 0.02, 0xf0f2f3, 8);
  elipse(6.6, 1.85, 0.36, 0.42, m - 0.015, 0x20242c, 8);
  elipse(6.6, 1.85, 0.3, 0.35, m - 0.02, 0xf0f2f3, 8);
  elipse(6.0, 0.68, 0.45, 0.5, m - 0.015, 0x20242c, 8);
  elipse(6.0, 0.68, 0.38, 0.43, m - 0.02, 0xf0f2f3, 8);
  elipse(6.95, 0.62, 0.48, 0.47, m - 0.015, 0x20242c, 8);
  elipse(6.95, 0.62, 0.41, 0.4, m - 0.02, 0xf0f2f3, 8);
  elipse(6.45, 1.15, 0.33, 0.17, m - 0.025, 0x2b3a5e, 8);

  // Pale window and door with grille
  ventana('frente', 7.8, 9.2, 0.75, 2.85, 0, {vidrio: 0xa9aca6, marco: 0xd6d6d0, nx: 2, ny: 1});
  pano('frente', 7.8, 9.2, 0.1, 0.75, -0.02, 'liso', 0xc3c4bf);
  ventana('frente', 9.2, 10.5, 0.08, 2.85, 0, {vidrio: 0xa0a49f, marco: 0xd6d6d0, nx: 2, ny: 2});
  rejaF(7.8, 10.5, 0.1, 2.85, 18, 6, -0.075, 0xdadad4);

  // Orange graffiti
  const ng = 0xd9822b;
  qf([10.68, 1.55], [11.0, 1.65], [11.0, 2.2], [10.72, 2.05], m, ng);
  qf([11.08, 1.5], [11.62, 1.65], [11.55, 2.25], [11.12, 2.12], m, 0xc9682a);
  qf([10.65, 0.85], [11.6, 1.0], [11.62, 1.42], [10.7, 1.35], m, ng);
  qf([10.7, 0.2], [11.05, 0.2], [11.1, 0.8], [10.68, 0.75], m, 0xb9572a);
  qf([11.15, 0.25], [11.6, 0.3], [11.55, 0.88], [11.2, 0.8], m, ng);
  qf([10.8, 1.02], [11.45, 1.12], [11.45, 1.22], [10.8, 1.14], m - 0.01, 0x2a2320);
  qf([11.22, 1.75], [11.45, 1.8], [11.42, 2.02], [11.24, 1.97], m - 0.01, 0x2a2320);

  // Roof water tanks
  const tanque = (cx, cz, r, y1) => {
    caja(cx - r, cx + r, 4.35, y1, cz - r * 0.5, cz + r * 0.5, 'liso', 0x1b1c1e);
    caja(cx - r * 0.5, cx + r * 0.5, 4.35, y1, cz - r, cz + r, 'liso', 0x1b1c1e);
    caja(cx - r * 0.8, cx + r * 0.8, 4.35, y1 + 0.04, cz - r * 0.8, cz + r * 0.8, 'liso', 0x232427);
  };
  tanque(6.5, 1.6, 0.55, 5.85);
  tanque(5.2, 1.8, 0.5, 5.6);

  // ---------- Blue shop, side street face ----------
  caja(0.05, W, 3.1, 4.35, 0.35, 6.0, 'metal', 0x9a9d9f);
  pano('izq', 0.4, 5.95, 3.15, 4.3, 0.045, 'liso', 0xc6c8ca);
  pano('izq', 0.4, 1.0, 3.15, 4.3, 0.04, 'liso', CEL);
  aviso('izq', 1.05, 3.4, 3.4, 4.05, 0.035, 'CASA IMPORPISOS', {fondo: 0xc6c8ca, tinta: 0x4f7f9f});
  aviso('izq', 3.6, 5.8, 3.68, 4.2, 0.035, 'PISOS', {fondo: 0xc6c8ca, tinta: 0x1f2226});
  aviso('izq', 3.6, 5.8, 3.24, 3.62, 0.035, 'laminado - vinílicos - pvc', {fondo: 0xc6c8ca, tinta: 0x33373b});
  qi([0, 0.05], [0.9, 0.05], [0.35, 1.3], [0, 1.45], W - 0.015, BLANCO);
  qi([2.4, 4.38], [3.0, 4.38], [3.5, 4.74], [2.9, 4.74], W - 0.015, BLANCO);
  qi([5.55, 1.9], [5.9, 0.7], [6.1, 0.1], [6.15, 0.9], W - 0.015, BLANCO);
  qi([6.15, 0.9], [6.1, 0.1], [6.48, 1.2], [6.48, 2.1], W - 0.015, BLANCO);
  ventana('izq', 0.95, 2.25, 0.95, 2.85, W, {vidrio: VID, marco: 0xd8d8d4, nx: 2, ny: 1});
  rejaI(0.95, 2.25, 0.95, 2.85, 8, 6, W - 0.08, 0xd2d2cc);
  ventana('izq', 2.9, 5.4, 0.05, 2.95, W, {vidrio: 0x1d2226, marco: 0xdcdcd6, grosor: 0.1, saliente: 0.08, nx: 3, ny: 1});
  pano('izq', 2.98, 3.7, 0.12, 2.85, W - 0.05, 'liso', 0xcfd0ca);
  pano('izq', 4.65, 5.32, 0.12, 2.85, W - 0.05, 'liso', 0xcfd0ca);

  // ================= SIDE STREET ANNEXES =================
  // Brick section with grey-blue metal gate
  caja(W, B, 0, 3.9, 6.5, 9.5, 'ladrillo', LADR);
  techo(W, B, 6.5, 9.5, 3.92, 'metal', 0x8b8c88);
  caja(W - 0.05, W + 0.2, 3.9, 4.02, 6.5, 9.5, 'concreto', 0x9b948a);
  pano('izq', 6.75, 9.25, 0.05, 2.75, W - 0.02, 'metal', 0x8398a8);
  for (let i = 0; i <= 5; i++) {
    const z = 6.75 + 2.5 * i / 5;
    caja(W - 0.06, W, 0.05, 2.75, z - 0.025, z + 0.025, 'metal', 0x6f8494);
  }
  caja(W - 0.06, W, 2.72, 2.8, 6.72, 9.28, 'metal', 0x6f8494);
  ventana('izq', 7.3, 8.6, 1.75, 2.35, W - 0.02, {vidrio: 0x3a474f, marco: 0x6f8494, nx: 3});

  // White shop at the back end
  caja(W, B, 0, 4.2, 9.5, 14.7, 'liso', 0xe2e1dc);
  techo(W, B, 9.5, 14.7, 4.22, 'metal', 0x9a9b97);
  caja(W - 0.05, W + 0.2, 4.2, 4.32, 9.5, 14.7, 'concreto', 0xc9c8c2);
  caja(W - 0.12, W, 2.95, 4.05, 10.4, 13.4, 'liso', 0xd6d3d0);
  aviso('izq', 10.45, 13.35, 3.0, 4.0, W - 0.13, 'PISOS Y DECORACIÓN', {fondo: 0xe6dfdf, tinta: 0x8c4a55});
  ventana('izq', 9.9, 11.9, 0.1, 2.7, W, {vidrio: 0x6d757a, marco: 0xe8e8e4, nx: 2});
  rejaI(9.9, 11.9, 0.1, 2.7, 12, 7, W - 0.09, 0xeeeeea);
  ventana('izq', 12.5, 14.2, 0.9, 2.6, W, {vidrio: 0x59646b, marco: 0xe8e8e4, nx: 3});

  // ================= YELLOW SHOP (ALMAPISOS) =================
  caja(B, 20.7, 0, 4.8, 0.6, 14.7, 'concreto', 0xa39c90);
  techo(B + 0.05, 20.6, 0.65, 8, 4.82, 'metal', 0x87857f);
  // Front layer, leaving the entrance recessed
  caja(B, 16.8, 0, 3.05, 0, 0.6, 'liso', AMAR);
  caja(19.6, 20.7, 0, 3.05, 0, 0.6, 'liso', AMAR);
  caja(B, 20.7, 3.05, 5.2, 0, 0.6, 'liso', AMAR);
  caja(B, 20.7, 5.2, 5.26, 0, 0.6, 'concreto', 0xc9a51e);

  // Green sign
  caja(12.15, 20.6, 3.08, 5.15, -0.28, 0, 'metal', 0x2a5b3f);
  pano('frente', 12.18, 20.57, 3.4, 5.12, -0.285, 'liso', VERDE);
  aviso('frente', 12.18, 20.57, 3.1, 3.4, -0.29, 'almapisos_ltda@yahoo.es - www.almapisos.com', {fondo: 0xd2452f, tinta: 0xffffff});
  pano('frente', 12.35, 13.5, 4.08, 5.05, -0.29, 'liso', 0xe9ebe6);
  const rombo = (cx, cy, r, col) =>
    qf([cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy], -0.295, col);
  rombo(12.92, 4.84, 0.17, ROJO);
  rombo(12.73, 4.64, 0.17, 0xe0a22c);
  rombo(13.11, 4.64, 0.17, 0x2a2a2a);
  rombo(12.92, 4.44, 0.17, 0x2f8f4e);
  aviso('frente', 12.4, 13.45, 4.1, 4.25, -0.295, 'Almapisos Ltda', {fondo: 0xe9ebe6, tinta: 0x222222});
  aviso('frente', 13.7, 20.4, 4.5, 5.08, -0.295, 'ALMAPISOS', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 13.7, 20.4, 4.26, 4.48, -0.295, 'PISOS EN MADERA MACIZA - LAMINADOS', {fondo: VERDE, tinta: 0xe8553c});
  aviso('frente', 13.7, 20.4, 4.04, 4.25, -0.295, 'CARPINTERIA EN GENERAL - CORTINAS', {fondo: VERDE, tinta: 0xe8553c});
  aviso('frente', 12.35, 18.1, 3.46, 4.0, -0.295, '626 25 21 - 315 794 39 08', {fondo: 0x1d2420, tinta: 0xffffff});
  aviso('frente', 18.25, 20.45, 3.46, 4.0, -0.295, 'TODO EN REMODELACIÓN', {fondo: VERDE, tinta: 0xf4f4f0});

  // Shop window
  ventana('frente', 12.6, 15.6, 0.75, 2.98, 0, {vidrio: 0x2a3033, marco: 0x3a2e26, grosor: 0.08, nx: 3, ny: 1});
  rejaF(12.6, 15.6, 0.75, 2.98, 12, 4, -0.075, 0x4a4540);
  qf([13.6, 0.25], [14.3, 0.32], [14.25, 0.42], [13.6, 0.35], m, 0x4b4a2a);
  qf([13.75, 0.18], [13.85, 0.18], [14.05, 0.58], [13.95, 0.58], m - 0.005, 0x4b4a2a);

  // Poster beside the entrance
  caja(15.8, 16.7, 0.75, 2.6, -0.06, 0, 'liso', 0x6b2a22);
  aviso('frente', 15.85, 16.65, 2.05, 2.55, -0.065, 'Cortinas', {fondo: 0xe9e4da, tinta: 0x8c2a22});
  aviso('frente', 15.85, 16.65, 1.45, 1.98, -0.065, 'Blackout Persianas', {fondo: 0x8c2a22, tinta: 0xf4f0e6});
  aviso('frente', 15.85, 16.65, 0.82, 1.38, -0.065, 'Panel japonés', {fondo: 0xd8d2c6, tinta: 0x8c2a22});

  // Recessed entrance
  ventana('frente', 16.85, 19.55, 0.05, 2.5, 0.6, {vidrio: 0x24292c, marco: 0x4a372a, grosor: 0.09, nx: 4, ny: 1});
  aviso('frente', 16.85, 19.55, 2.55, 3.0, 0.57, 'AUTONORTE # 137 D 21', {fondo: 0x2b2b2b, tinta: 0xe8e8e8});
  // Folded-back gate leaves
  for (let i = 0; i < 4; i++) {
    caja(16.84 + i * 0.09, 16.87 + i * 0.09, 0, 2.9, 0.05, 0.6, 'metal', 0x3b2c22);
    caja(19.5 - i * 0.09, 19.53 - i * 0.09, 0, 2.9, 0.05, 0.6, 'metal', 0x3b2c22);
  }
  caja(19.75, 20.5, 0.9, 2.55, -0.06, 0, 'liso', 0x7a2b22);
  aviso('frente', 19.8, 20.45, 0.95, 2.5, -0.065, 'A bajo precio', {fondo: 0xa8322a, tinta: 0xffffff});

  // Set-back dark red upper volume
  caja(B + 0.15, 20.6, 4.8, 7.0, 8, 14.6, 'ladrillo', 0x8a2f2a);
  caja(B + 0.1, 20.65, 7.0, 7.08, 7.95, 14.65, 'metal', 0x6d2824);
  techo(B + 0.1, 20.65, 7.95, 14.65, 7.09, 'metal', 0x8a8780);
  rejilla(12.4, 20.1, 5.4, 6.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 8, {vidrio: 0x3b474e, marco: 0x5a2a26, nx: 2});
  }, {margenX: 0.35, margenY: 0.05});

  // ================= REAR AND PARTY WALL =================
  caja(20.5, 20.7, 4.8, 5.05, 0.6, 14.7, 'concreto', 0x9a9488);
  for (let i = 1; i < 5; i++) {
    const x = B * i / 5;
    pano('fondo', x - 0.1, x + 0.1, 0, 4.2, 14.7, 'concreto', GRIS);
  }
  pano('fondo', 13.2, 14.2, 3.2, 3.8, 14.7, 'vidrio', 0x4b565c);
  pano('fondo', 17.6, 18.6, 3.2, 3.8, 14.7, 'vidrio', 0x4b565c);
  // Skylights over the blue shop and rear annex
  caja(8.4, 9.6, 4.35, 4.5, 2.6, 4.4, 'metal', 0x9aa0a2);
  techo(8.5, 9.5, 2.7, 4.3, 4.51, 'vidrio', 0x7f9299);
  caja(4, 5.2, 4.2, 4.36, 11, 13, 'metal', 0x9aa0a2);
  techo(4.1, 5.1, 11.1, 12.9, 4.37, 'vidrio', 0x7f9299);
}
