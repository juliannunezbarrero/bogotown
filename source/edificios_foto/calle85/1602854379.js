export const medidas = { ancho: 16.2, fondo: 22.8, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb9b2a4, CON2 = 0xaaa396, CREMA = 0xcdbb94, JUNTA = 0xa8976f, BLANCO = 0xe9e9e6;
  const VID = 0x5d6a72, VIDC = 0x9aa6ab, OSC = 0x3a3835, CAP = 0x55504a, PIEDRA = 0x94765a, TAN = 0xc0935a;
  const H = 11.65, W = 15.8, XB = 16.0;
  const pisos = [3.0, 6.0, 8.9];

  // ---------- MASSING ----------
  caja(4.65, 14.9, 0, H, 1.1, 19.4, 'concreto', CON);        // core
  caja(0.1, 4.65, 0, H, 1.1, 7.35, 'concreto', CON);         // front left, set back
  caja(0.2, 4.65, 0, H, 11.9, 18.2, 'concreto', CON2);       // rear left, behind the patio
  caja(4.65, 14.4, 0, H, 19.4, 22.65, 'concreto', CON2);     // rear block
  caja(2.5, W, 0, 3.0, 0.6, 1.1, 'concreto', CON);           // recessed ground floor
  caja(9.3, 14.9, 3.0, H, 0, 1.1, 'concreto', CON);          // right front wall
  caja(2.3, 9.3, 3.0, 8.9, -0.15, 1.1, 'concreto', CON);     // balcony bay, floors 2 and 3

  // right side strip with real recesses
  caja(14.9, W, 0, 3.0, 1.1, 19.4, 'concreto', CON);
  caja(14.9, W, 3.0, H, 0, 3.4, 'concreto', CON);
  caja(14.9, W, 3.0, H, 5.8, 15.4, 'concreto', CON);
  caja(14.9, W, 3.0, H, 17.2, 19.4, 'concreto', CON);
  for (const [z0, z1] of [[3.4, 5.8], [15.4, 17.2]]) {
    caja(14.9, W, 3.0, 3.9, z0, z1, 'concreto', CON);
    caja(14.9, W, 5.9, 6.75, z0, z1, 'concreto', CON);
    caja(14.9, W, 8.75, 9.5, z0, z1, 'concreto', CON);
    caja(14.9, W, 11.35, H, z0, z1, 'concreto', CON);
    for (const y of [3.9, 6.75, 9.5]) {
      ventana('der', z0 + 0.15, z1 - 0.15, y + 0.05, y + 1.75, 14.9, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
      caja(W, 16.02, y - 0.5, y + 0.04, z0 - 0.08, z1 + 0.08, 'concreto', 0x9b9080);
      pano('der', z0 + 0.05, z1 - 0.05, y - 0.62, y - 0.5, W + 0.015, 'liso', OSC);
    }
  }
  // clad volume of the side facade
  caja(W, XB, 0, H, 7.7, 14.6, 'liso', CREMA);

  // ---------- FRONT: BALCONY BAY ----------
  const bandas = [[3.0, 3.85], [6.0, 6.75], [8.9, 9.55], [11.35, 11.95]];
  bandas.forEach(([y0, y1], k) => {
    caja(2.3, 9.3, y0, y1, -0.4, k < 2 ? -0.15 : -0.25, 'liso', CREMA);
    for (let i = 1; i < 24; i++) {
      const x = 2.3 + i * 7 / 24;
      pano('frente', x - 0.012, x + 0.012, y0 + 0.03, y1 - 0.05, -0.41, 'liso', JUNTA);
    }
    pano('frente', 2.3, 9.3, y1 - 0.05, y1, -0.415, 'liso', k === 3 ? CAP : 0xa39a88);
  });

  // floor 2: glazing behind a full white security grille
  ventana('frente', 2.45, 4.9, 3.9, 5.85, -0.15, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  ventana('frente', 5.6, 9.1, 3.9, 5.85, -0.15, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
  baranda('frente', 2.35, 9.25, 3.85, -0.34, {alto: 2.12, color: 0xf0f0ec, cada: 0.17});
  caja(2.35, 9.25, 4.85, 4.89, -0.36, -0.33, 'metal', 0xf0f0ec);
  caja(2.35, 2.39, 3.85, 6.0, -0.37, -0.33, 'metal', 0xf0f0ec);
  caja(9.21, 9.25, 3.85, 6.0, -0.37, -0.33, 'metal', 0xf0f0ec);

  // floor 3: almost continuous glass with curtains
  ventana('frente', 2.4, 5.0, 6.8, 8.75, -0.15, {vidrio: VIDC, marco: BLANCO, nx: 3, ny: 1});
  caja(5.0, 5.2, 6.75, 8.9, -0.3, -0.15, 'liso', BLANCO);
  ventana('frente', 5.2, 9.15, 6.8, 8.75, -0.15, {vidrio: VIDC, marco: BLANCO, nx: 4, ny: 1});
  baranda('frente', 2.35, 9.25, 6.75, -0.32, {alto: 0.38, color: BLANCO, cada: 1.4});

  // floor 4: open terrace with pergola
  caja(2.3, 9.3, 8.8, 8.95, -0.25, 1.1, 'concreto', 0x9d9688);
  caja(2.3, 2.42, 8.95, 11.95, -0.25, 1.1, 'concreto', CON);
  caja(2.42, 5.4, 11.5, 11.75, -0.25, 1.1, 'concreto', CON);
  caja(5.4, 5.55, 11.4, 11.75, -0.25, 1.1, 'liso', BLANCO);
  for (let i = 1; i <= 7; i++) {
    const x = 5.45 + i * 0.48;
    caja(x, x + 0.1, 11.45, 11.7, -0.25, 1.1, 'liso', BLANCO);
  }
  ventana('frente', 2.5, 4.5, 9.0, 11.3, 1.1, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 5.5, 8.3, 9.0, 11.3, 1.1, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  caja(8.25, 8.33, 8.95, 11.45, -0.2, -0.12, 'liso', BLANCO);
  caja(8.25, 8.33, 11.4, 11.5, -0.2, 1.1, 'liso', BLANCO);
  baranda('frente', 2.35, 9.25, 9.55, -0.32, {alto: 0.28, color: BLANCO, cada: 1.0});
  // hanging pots
  for (let i = 1; i <= 6; i++) {
    const x = 5.5 + i * 0.48, y = 10.75 + (i % 3) * 0.12;
    caja(x - 0.01, x + 0.01, y + 0.1, 11.47, 0.29, 0.31, 'metal', OSC);
    caja(x - 0.12, x + 0.12, y - 0.1, y + 0.1, 0.18, 0.42, 'liso', i % 2 ? 0x8a5238 : 0x5b6b3a);
  }
  caja(4.55, 4.85, 8.95, 9.8, 0.6, 0.9, 'liso', 0x7a4d36);
  caja(4.45, 4.95, 9.8, 10.4, 0.5, 1.0, 'liso', 0x55673a);

  // ---------- FRONT: LEFT STRIP ----------
  for (const y of pisos) {
    ventana('frente', 0.65, 1.75, y + 0.75, y + 1.9, 1.1, {vidrio: VID, marco: BLANCO, saliente: 0.1, nx: 2, ny: 1});
    caja(0.55, 1.85, y + 0.65, y + 0.74, 0.96, 1.1, 'concreto', CON2);
  }

  // ---------- FRONT: RIGHT WALL ----------
  [4.6, 7.45, 10.15].forEach((y, k) => {
    ventana('frente', 12.05, 13.15, y, y + 1.2, 0, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    caja(13.35, 15.65, y - 0.1, y + 1.3, -0.2, 0, 'liso', BLANCO);
    ventana('frente', 13.47, 15.53, y, y + 1.2, -0.2, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    if (k === 0) {
      baranda('frente', 12.1, 13.1, y, -0.09, {alto: 1.18, color: BLANCO, cada: 0.16});
      baranda('frente', 13.5, 15.5, y, -0.28, {alto: 1.18, color: BLANCO, cada: 0.16});
    }
  });
  // slab joints on the concrete cladding
  for (const y of [4.45, 6.0, 7.3, 8.9, 10.0]) pano('frente', 9.32, 12.0, y, y + 0.02, -0.012, 'liso', 0x9f988a);
  for (const x of [10.6, 11.9]) pano('frente', x, x + 0.02, 3.05, 11.6, -0.012, 'liso', 0xa8a193);

  // ---------- GROUND FLOOR, FRONT ----------
  const F = 0.6;
  const tono = [0xc0935a, 0xb98a50, 0xc99d66, 0xb58449, 0xc4975c];
  const azulejo = (a0, a1, y0, y1, p, nx, ny) => {
    pano('frente', a0, a1, y0, y1, p - 0.015, 'liso', 0x8e6a3e);
    rejilla(a0, a1, y0, y1, nx, ny, (b0, b1, c0, c1, i, j) => {
      pano('frente', b0, b1, c0, c1, p - 0.03, 'liso', tono[(i * 3 + j * 2 + i * j) % 5]);
    }, {margenX: 0.015, margenY: 0.015});
  };
  azulejo(0.25, 2.3, 0.3, 2.7, 1.1, 5, 5);
  caja(0.1, 2.5, 0, 0.25, 1.0, 1.1, 'concreto', 0x8f897d);

  // hardware shop
  azulejo(2.7, 4.95, 0.1, 0.7, F, 6, 1);
  ventana('frente', 2.7, 4.95, 0.75, 2.4, F, {vidrio: 0x4b5054, marco: 0xb9b7b0, nx: 3, ny: 1});
  rejilla(2.8, 4.85, 0.85, 1.9, 6, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, F - 0.05, 'liso', [0xa33a2c, 0xd8d3c4, 0x38628a, 0xc9a23a, 0x6d6f70][(i * 2 + j * 3) % 5]);
  }, {margenX: 0.07, margenY: 0.06});
  caja(2.6, 5.05, 2.43, 2.97, F - 0.12, F, 'liso', 0xd9b43a);
  aviso('frente', 2.62, 5.03, 2.6, 2.95, F - 0.14, 'FERRETERIA', {fondo: 0xe0b93c, tinta: 0xa31f1f});
  aviso('frente', 2.62, 5.03, 2.45, 2.59, F - 0.14, 'CERRAJERIA', {fondo: 0xa82a22, tinta: 0xf3e3a0});

  // piers
  for (const [a, b] of [[5.1, 5.75], [10.4, 10.95]]) caja(a, b, 0, 3.0, 0.35, F, 'concreto', 0xc4bcab);

  // open entrance of the shop
  pano('frente', 5.8, 7.85, 0, 2.75, F - 0.015, 'liso', 0x25262a);
  ventana('frente', 5.8, 7.3, 0.03, 2.4, F - 0.02, {vidrio: 0x3b4145, marco: 0xd8d8d4, nx: 3, ny: 1});
  rejilla(5.95, 6.7, 0.3, 2.1, 2, 5, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, F - 0.09, 'liso', (i + j) % 2 ? 0xbab7ae : 0x747a7d);
  }, {margenX: 0.04, margenY: 0.07});
  caja(5.75, 7.9, 2.45, 2.97, F - 0.08, F, 'liso', 0xd6d2c6);
  caja(7.3, 7.88, 0, 2.45, F - 0.08, F, 'liso', 0xd6d2c6);
  aviso('frente', 7.33, 7.85, 0.95, 2.1, F - 0.1, 'VENTA DE CHAPAS', {fondo: 0xd9a63a, tinta: 0x7a2418});

  // locksmith, closed with tan panels
  azulejo(7.95, 10.35, 0.1, 2.35, F, 6, 5);
  caja(7.92, 10.38, 2.38, 2.97, F - 0.12, F, 'liso', 0xd8b53c);
  aviso('frente', 8.6, 10.36, 2.55, 2.95, F - 0.14, 'CERRAJERIA', {fondo: 0xdcb93f, tinta: 0x2a2a20});
  aviso('frente', 7.94, 10.36, 2.4, 2.54, F - 0.14, 'DUPLICADO DE LLAVES', {fondo: 0xa82a22, tinta: 0xf3e3a0});
  pano('frente', 8.02, 8.2, 2.67, 2.87, F - 0.14, 'liso', 0x24241e);
  pano('frente', 8.2, 8.52, 2.74, 2.8, F - 0.14, 'liso', 0x24241e);
  pano('frente', 8.42, 8.48, 2.66, 2.74, F - 0.14, 'liso', 0x24241e);
  // yellow lamps on the piers
  caja(5.3, 5.5, 2.35, 2.75, 0.18, 0.35, 'liso', 0xe2bd35);
  caja(9.1, 9.3, 2.3, 2.6, F - 0.3, F - 0.12, 'liso', 0xe2bd35);

  // currency exchange
  azulejo(11.0, 13.5, 0.05, 0.55, F, 6, 1);
  ventana('frente', 11.0, 13.5, 0.6, 2.4, F, {vidrio: 0x23302f, marco: 0x4a4d4c, nx: 2, ny: 1});
  aviso('frente', 12.35, 13.4, 1.95, 2.3, F - 0.08, 'CURRENCY EXCHANGE', {fondo: 0x1c2a2a, tinta: 0xdfe8dc});
  cuad([11.15, 0.8, F - 0.08], [12.1, 0.75, F - 0.08], [12.15, 1.25, F - 0.08], [11.2, 1.6, F - 0.08], 'liso', 0x9db6a0);
  cuad([12.4, 0.75, F - 0.08], [13.4, 0.75, F - 0.08], [13.2, 1.35, F - 0.08], [12.5, 1.65, F - 0.08], 'liso', 0x86a596);
  ventana('frente', 13.55, 14.4, 0.03, 2.4, F, {vidrio: 0x1f2223, marco: 0x55524c, nx: 1, ny: 1});
  azulejo(14.45, 15.6, 0.05, 0.55, F, 3, 1);
  ventana('frente', 14.45, 15.6, 0.6, 2.4, F, {vidrio: 0x23292c, marco: 0x4a4d4c, nx: 1, ny: 1});
  rejilla(14.6, 15.45, 0.75, 1.45, 4, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, F - 0.08, 'liso', [0x2e4f9a, 0xb8322d, 0xe0dfd8, 0xd8b53c][(i + j * 2) % 4]);
  }, {margenX: 0.03, margenY: 0.06});
  aviso('frente', 14.6, 15.45, 1.6, 2.2, F - 0.08, 'CAMBIO', {fondo: 0x1e2b45, tinta: 0xf0eee0});
  caja(10.95, 15.65, 2.45, 2.95, F - 0.12, F, 'liso', 0x4e5a48);
  aviso('frente', 11.05, 12.5, 2.5, 2.9, F - 0.14, 'Cambio 10', {fondo: 0x2f2e24, tinta: 0xe6cf6a});
  aviso('frente', 12.7, 15.55, 2.5, 2.9, F - 0.14, 'Cambios - Exchange', {fondo: 0x59664f, tinta: 0xd9d6b8});

  // ---------- RIGHT SIDE: GROUND FLOOR ----------
  const piedra = [0x94765a, 0x866a50, 0xa38465, 0x7d6450, 0x9b7a58];
  const zocalo = (z0, z1, p, nz) => {
    pano('der', z0, z1, 0, 2.95, p + 0.015, 'liso', 0x65523f);
    rejilla(z0, z1, 0, 2.95, nz, 5, (a0, a1, y0, y1, i, j) => {
      pano('der', a0, a1, y0, y1, p + 0.03, 'concreto', piedra[(i * 2 + j * 3 + i * j) % 5]);
    }, {margenX: 0.012, margenY: 0.012});
  };
  zocalo(0.75, 7.7, W, 11);
  zocalo(7.7, 10.4, XB, 4);
  ventana('der', 10.6, 12.4, 0.35, 2.7, XB, {vidrio: 0x7a8280, marco: 0xa9aaa5, nx: 5, ny: 3});
  pano('der', 12.65, 14.4, 0, 2.75, XB + 0.015, 'liso', 0x54402f);
  ventana('der', 12.8, 13.7, 0.05, 2.5, XB + 0.02, {vidrio: 0x2f2c29, marco: 0x4a382a, nx: 1, ny: 1});
  ventana('der', 13.75, 14.3, 0.05, 2.5, XB + 0.02, {vidrio: 0x3a3c3c, marco: 0x4a382a, nx: 1, ny: 3});
  caja(XB, 16.17, 2.75, 2.92, 12.5, 14.55, 'concreto', CON2);
  ventana('der', 15.5, 17.1, 1.1, 2.4, W, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  pano('der', 14.6, 19.4, 0, 0.5, W + 0.015, 'concreto', 0x8a7762);

  // ---------- RIGHT SIDE: CLAD VOLUME WINDOWS ----------
  for (const y of [4.55, 7.4, 10.1]) {
    ventana('der', 7.95, 9.0, y, y + 1.25, XB, {vidrio: VID, marco: BLANCO, nx: 1, ny: 1});
    caja(XB, 16.12, y - 0.1, y + 1.35, 9.2, 13.6, 'liso', BLANCO);
    ventana('der', 9.35, 11.15, y, y + 1.25, 16.12, {vidrio: VID, marco: BLANCO, saliente: 0.04, nx: 2, ny: 1});
    ventana('der', 11.4, 13.45, y, y + 1.25, 16.12, {vidrio: VID, marco: BLANCO, saliente: 0.04, nx: 2, ny: 1});
  }
  for (let i = 1; i < 14; i++) {
    const y = 3.0 + i * 0.62;
    pano('der', 13.62, 14.6, y, y + 0.015, XB + 0.012, 'liso', JUNTA);
    pano('der', 7.7, 7.93, y, y + 0.015, XB + 0.012, 'liso', JUNTA);
  }
  for (const y of [3.0, 5.95, 8.85]) pano('der', 7.7, 14.6, y, y + 0.05, XB + 0.013, 'liso', JUNTA);

  // ---------- BACK AND PATIO (inferred) ----------
  for (const y of [0, 3.0, 6.0, 8.9]) {
    rejilla(4.9, 14.2, y + 0.95, y + 2.25, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 22.65, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    }, {margenX: 0.4, margenY: 0});
    ventana('fondo', 1.4, 3.4, y + 0.95, y + 2.25, 18.2, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('fondo', 1.5, 3.3, y + 0.95, y + 2.25, 7.35, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('frente', 1.5, 3.3, y + 0.95, y + 2.25, 11.9, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('izq', 8.6, 10.6, y + 0.95, y + 2.25, 4.65, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  }

  // ---------- ROOF ----------
  const GR = 0x7f7b74;
  techo(4.65, 14.9, 1.1, 19.4, H + 0.02, 'concreto', GR);
  techo(0.1, 4.65, 1.1, 7.35, H + 0.02, 'concreto', GR);
  techo(0.2, 4.65, 11.9, 18.2, H + 0.02, 'concreto', GR);
  techo(4.65, 14.4, 19.4, 22.65, H + 0.02, 'concreto', GR);
  techo(9.3, W, 0, 1.1, H + 0.02, 'concreto', GR);
  techo(14.9, W, 1.1, 19.4, H + 0.02, 'concreto', GR);
  const pretil = (x0, x1, z0, z1) => {
    caja(x0, x1, H, 11.87, z0, z1, 'concreto', CON);
    caja(x0 - 0.03, x1 + 0.03, 11.87, 11.95, z0 - 0.03, z1 + 0.03, 'liso', CAP);
  };
  pretil(9.33, W, 0, 0.18);
  pretil(0.1, 2.27, 1.1, 1.28);
  pretil(0.1, 0.28, 1.34, 7.35);
  pretil(0.34, 4.65, 7.17, 7.35);
  pretil(4.65, 4.83, 7.41, 11.84);
  pretil(0.2, 4.65, 11.9, 12.08);
  pretil(0.2, 0.38, 12.14, 18.2);
  pretil(0.44, 4.59, 18.02, 18.2);
  pretil(4.65, 4.83, 18.2, 22.65);
  pretil(4.89, 14.4, 22.47, 22.65);
  pretil(14.22, 14.4, 19.46, 22.41);
  pretil(14.46, W, 19.22, 19.4);
  pretil(W - 0.18, W, 0.24, 7.64);
  pretil(W - 0.18, XB, 7.7, 14.6);
  pretil(W - 0.18, W, 14.66, 19.16);

  // stair head and water tank
  caja(6.2, 9.0, H, 13.5, 10.0, 13.6, 'concreto', CON2);
  caja(6.1, 9.1, 13.5, 13.6, 9.9, 13.7, 'concreto', CAP);
  ventana('der', 11.0, 11.9, H + 0.05, 13.35, 9.0, {vidrio: 0x3f4649, marco: 0x77736b, nx: 1, ny: 1});
  // satellite dish by the side parapet
  caja(15.3, 15.36, H, 12.75, 5.0, 5.06, 'metal', 0x6a6a68);
  cuad([15.1, 12.45, 4.7], [15.55, 12.45, 5.3], [15.6, 13.0, 5.2], [15.15, 13.0, 4.6], 'metal', 0x8d8f8f);
}
