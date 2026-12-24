export const medidas = { ancho: 43.8, fondo: 44.2, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c6e4c, SOLD = 0xa8683f, DARK = 0x3b342f, ALU = 0xb4b5b1, FRAME = 0x55524e;
  const GL = 0x59656c, GLD = 0x2f383c, FROST = 0xb4d2cf, WHITE = 0xd6d3cb, CONC = 0x9b958a;
  const BEIGE = 0xb9b09c, STONE = 0xb8ab94, ROOF = 0x6d6a66, STEEL = 0x6f7a84;
  const X0 = 0.12, X1 = 38.8, ZB = 28.9, N = 9, W = X1 / N;
  const bx = i => Math.max(X0, i * W);

  // ---------- MAIN VOLUME ----------
  caja(X0, X1, 0, 0.8, 1.2, ZB, 'concreto', CONC);
  caja(X0, X1, 0.8, 3.7, 2.0, ZB, 'ladrillo', BR);
  caja(X0, X1, 3.7, 5.0, 1.2, ZB, 'ladrillo', BR);
  caja(X0, X1, 5.0, 6.5, 1.35, ZB, 'ladrillo', BR);
  caja(X0, X1, 6.5, 7.8, 0, ZB, 'ladrillo', BR);
  caja(X0, X1, 7.8, 9.25, 0.2, ZB, 'ladrillo', BR);
  caja(X0, X1, 9.25, 9.95, 0, ZB, 'ladrillo', BR);
  // soffit under the projecting top storey
  caja(X0 + 0.02, X1 - 0.02, 6.43, 6.5, 0.04, 1.36, 'liso', 0x5b4a40);

  // roof and parapets
  techo(X0, X1, 0.2, ZB, 9.97, 'concreto', ROOF);
  caja(X0, X1, 9.95, 10.3, 0, 0.25, 'ladrillo', BR);
  caja(X0, X1, 9.95, 10.3, ZB - 0.25, ZB, 'ladrillo', BR);
  caja(X0, X0 + 0.25, 9.95, 10.3, 0.25, ZB - 0.25, 'ladrillo', BR);
  caja(X1 - 0.25, X1, 9.95, 10.3, 0.25, ZB - 0.25, 'ladrillo', BR);
  caja(X0, X1, 10.3, 10.38, -0.06, 0.3, 'liso', DARK);
  caja(X0, X1, 10.3, 10.38, ZB - 0.3, ZB, 'liso', DARK);
  caja(X0, X0 + 0.3, 10.3, 10.38, 0.3, ZB - 0.3, 'liso', DARK);
  caja(X1 - 0.3, X1, 10.3, 10.38, 0.3, ZB - 0.3, 'liso', DARK);
  // low roof elements, set well back
  caja(14, 18, 9.95, 11.4, 17, 21, 'concreto', BEIGE);
  caja(13.9, 18.1, 11.4, 11.5, 16.9, 21.1, 'concreto', ROOF);
  for (let i = 0; i < 3; i++) caja(23 + i * 3, 25 + i * 3, 9.95, 10.5, 16, 18, 'metal', 0x9a9d9e);

  // soldier courses and dark sill
  pano('frente', X0, X1, 6.5, 6.75, -0.015, 'ladrillo', SOLD);
  pano('frente', X0, X1, 9.25, 9.47, -0.015, 'ladrillo', SOLD);
  pano('frente', X0, X1 - W, 3.7, 3.95, 1.185, 'ladrillo', SOLD);
  pano('frente', X0, X1 - W, 4.78, 5.0, 1.185, 'ladrillo', SOLD);
  caja(X0, X1, 7.74, 7.83, -0.08, 0.22, 'liso', DARK);
  caja(X0, X1, 4.97, 5.04, 1.14, 1.37, 'concreto', 0x8a8074);

  // ---------- PIERS BETWEEN WINDOWS ----------
  for (let i = 0; i <= N; i++) {
    const c = i * W;
    if (i < N) {
      const a = Math.max(X0, c - 0.31), b = c + 0.31;
      caja(a, b, 7.83, 9.25, 0, 0.22, 'ladrillo', BR);
    }
    const a2 = Math.max(X0, c - 0.29), b2 = Math.min(X1, c + 0.29);
    const claro = i === 4 || i === N;
    caja(a2, b2, 5.04, 6.45, 1.2, 1.37, claro ? 'concreto' : 'ladrillo', claro ? BEIGE : BR);
    if (i < N) {
      caja(Math.max(X0, c - 0.32), c + 0.32, 0.8, 3.7, 1.2, 2.02, 'ladrillo', BR);
    }
    // black cylinder-like wall lights and rust streaks on the band
    if (i > 0 && i < N) {
      caja(c - 0.09, c + 0.09, 6.93, 7.33, -0.27, -0.09, 'metal', 0x26262a);
      caja(c - 0.04, c + 0.04, 7.08, 7.18, -0.1, 0.01, 'metal', 0x26262a);
      pano('frente', c - 0.55, c - 0.51, 6.75, 7.35, -0.012, 'liso', 0x9a5a33);
      pano('frente', c + 0.51, c + 0.55, 6.75, 7.3, -0.012, 'liso', 0x9a5a33);
    }
  }

  // ---------- UPPER WINDOWS ----------
  for (let i = 0; i < N; i++) {
    const a = i * W + 0.31, b = i === N - 1 ? X1 - 0.03 : (i + 1) * W - 0.31;
    // top storey: big pane with a narrow light at each side
    ventana('frente', a, b, 7.85, 9.23, 0.2, { vidrio: GL, marco: FRAME, grosor: 0.07 });
    caja(a + 0.36, a + 0.43, 7.9, 9.18, 0.11, 0.21, 'metal', ALU);
    caja(b - 0.43, b - 0.36, 7.9, 9.18, 0.11, 0.21, 'metal', ALU);
    if (i < 3 || i >= 6) caja((a + b) / 2 - 0.015, (a + b) / 2 + 0.015, 7.9, 9.18, 0.15, 0.21, 'metal', FRAME);

    // second storey
    const c = i * W + 0.29, d = (i + 1) * W - 0.29;
    if (i < 4) {
      ventana('frente', c, d, 5.05, 6.42, 1.35, { vidrio: GLD, marco: 0x8b8b87, grosor: 0.06, nx: 2 });
      caja(c, d, 6.08, 6.13, 1.27, 1.36, 'metal', 0x8b8b87);
    } else {
      ventana('frente', c, d, 5.05, 6.42, 1.35, { vidrio: i > 5 ? GLD : GL, marco: ALU, grosor: 0.07 });
      caja(c + 0.3, c + 0.37, 5.1, 6.38, 1.26, 1.36, 'metal', ALU);
      caja(d - 0.37, d - 0.3, 5.1, 6.38, 1.26, 1.36, 'metal', ALU);
      if (i === 5) {
        caja((c + d) / 2 - 0.02, (c + d) / 2 + 0.02, 5.1, 6.38, 1.28, 1.36, 'metal', ALU);
        caja(c + 0.42, c + 0.85, 5.98, 6.36, 1.24, 1.36, 'metal', 0x303234);
      }
      if (i === 6 || i === 7) {
        // security grille
        for (let k = 1; k < 15; k++) {
          const x = c + 0.37 + (d - c - 0.74) * k / 15;
          pano('frente', x - 0.012, x + 0.012, 5.1, 6.38, 1.265, 'metal', 0xa3a5a2);
        }
        for (let k = 1; k < 5; k++) pano('frente', c + 0.37, d - 0.37, 5.1 + k * 0.255, 5.12 + k * 0.255, 1.26, 'metal', 0xa3a5a2);
      }
    }
  }
  // for-sale posters behind the top windows
  [4, 5, 7].forEach(i => {
    const a = i * W + 0.8, b = (i + 1) * W - 0.8;
    aviso('frente', a, b, 8.42, 9.02, 0.1, 'Oficinas Disponibles', { fondo: 0x7d858c, tinta: 0xf0f0f0 });
    aviso('frente', a, b, 8.02, 8.42, 0.1, '523 m² EN VENTA  JLL', { fondo: 0x7d858c, tinta: 0xb3262e });
    caja(a, b, 8.02, 9.02, 0.105, 0.21, 'liso', 0x7d858c);
  });
  // window wrapping the right corner
  ventana('der', 0.24, 1.5, 7.85, 9.23, X1, { vidrio: GL, marco: FRAME, nx: 2, saliente: 0.04 });

  // ---------- GROUND FLOOR ----------
  const zf = [1.4, 1.4, 1.4, 1.7, 1.98, 1.98, 1.4, 1.4];
  for (let i = 0; i < 8; i++) {
    if (zf[i] < 1.9) caja(bx(i), (i + 1) * W, 0.8, 3.7, zf[i], 2.02, 'liso', i === 3 ? 0x3a2528 : 0xa9aca8);
  }
  const L = i => i * W + 0.32, R = i => (i + 1) * W - 0.32;
  // bay 0: door and frosted panels, white fascia
  ventana('frente', L(0), R(0), 0.82, 3.12, 1.4, { vidrio: FROST, marco: ALU, nx: 3 });
  ventana('frente', L(0), R(0), 3.12, 3.68, 1.4, { vidrio: 0xdadde0, marco: ALU, nx: 2 });
  pano('frente', R(0) - 1.1, R(0) - 0.15, 1.95, 2.65, 1.32, 'liso', 0x6e7880);
  // bay 1: double door between side lights
  ventana('frente', L(1), L(1) + 0.95, 0.82, 3.55, 1.4, { vidrio: FROST, marco: ALU });
  ventana('frente', R(1) - 0.95, R(1), 0.82, 3.55, 1.4, { vidrio: FROST, marco: ALU });
  ventana('frente', L(1) + 0.95, R(1) - 0.95, 3.02, 3.55, 1.4, { vidrio: FROST, marco: ALU });
  ventana('frente', L(1) + 0.95, R(1) - 0.95, 0.82, 3.02, 1.4, { vidrio: 0xa9c4c1, marco: ALU, nx: 2 });
  caja(1.5 * W - 0.2, 1.5 * W + 0.2, 1.88, 2.02, 1.28, 1.41, 'metal', 0x8d9092);
  pano('frente', R(1) - 0.75, R(1) - 0.2, 2.05, 2.4, 1.32, 'liso', 0x5b5550);
  // bay 2: two large frosted panes
  ventana('frente', L(2), R(2), 0.82, 3.6, 1.4, { vidrio: FROST, marco: ALU, nx: 2 });

  // bay 3: CHICO express
  ventana('frente', L(3), R(3), 0.82, 3.1, 1.7, { vidrio: 0x1d1a1c, marco: 0x4a4446, nx: 3 });
  pano('frente', L(3), R(3), 3.1, 3.68, 1.66, 'liso', 0x6a1f35);
  caja(L(3) + 0.05, L(3) + 1.85, 0.8, 1.65, 1.25, 1.72, 'liso', 0xe4e2e0);
  aviso('frente', L(3) + 0.1, L(3) + 1.8, 0.9, 1.45, 1.23, 'Helados', { fondo: 0xb3202c, tinta: 0xffffff });
  caja(R(3) - 0.95, R(3) - 0.05, 0.8, 2.6, 1.4, 1.72, 'liso', 0x7a3a2a);
  for (let r = 0; r < 5; r++) for (let k = 0; k < 4; k++) {
    const cs = [0xd9a520, 0xc23a2a, 0x3d8a4a, 0xe0d8b0];
    pano('frente', R(3) - 0.92 + k * 0.22, R(3) - 0.74 + k * 0.22, 0.9 + r * 0.33, 1.16 + r * 0.33, 1.385, 'liso', cs[(r * 3 + k) % 4]);
  }
  caja(3 * W + 0.05, 4 * W - 0.05, 3.65, 4.68, 1.05, 1.22, 'liso', 0x15151a);
  aviso('frente', 3 * W + 0.1, 3 * W + 2.0, 3.95, 4.62, 1.03, 'CHICO', { fondo: 0x15151a, tinta: 0xf2b71c });
  aviso('frente', 3 * W + 2.0, 3 * W + 3.0, 4.05, 4.55, 1.03, 'express', { fondo: 0x15151a, tinta: 0xd8342e });
  aviso('frente', 3 * W + 0.1, 3 * W + 3.0, 3.69, 3.93, 1.03, 'Supermercado - Cafetería - Cigarrería - Delikatessen', { fondo: 0x15151a, tinta: 0xffffff });
  aviso('frente', 3 * W + 3.05, 4 * W - 0.1, 4.12, 4.62, 1.03, '4 74 34 34', { fondo: 0x24242a, tinta: 0xf4e9c0 });
  aviso('frente', 3 * W + 3.05, 4 * W - 0.1, 3.72, 4.1, 1.03, 'LICORES', { fondo: 0x24242a, tinta: 0xe0342e });
  inclinado(3 * W - 0.1, 4 * W - 0.15, 3.3, 0.35, 3.66, 1.2, 'liso', 0x7a2440);
  cuad([3 * W - 0.1, 3.1, 0.35], [4 * W - 0.15, 3.1, 0.35], [4 * W - 0.15, 3.3, 0.35], [3 * W - 0.1, 3.3, 0.35], 'liso', 0x682038);
  // yellow-green banner by the pier
  caja(4 * W - 0.75, 4 * W + 0.1, 0.8, 2.75, 1.08, 1.21, 'liso', 0xc9cf2c);
  aviso('frente', 4 * W - 0.7, 4 * W + 0.05, 2.35, 2.68, 1.06, 'Frutas', { fondo: 0x4d9a3c, tinta: 0xffffff });
  for (let r = 0; r < 3; r++) pano('frente', 4 * W - 0.62, 4 * W - 0.05, 1.0 + r * 0.44, 1.32 + r * 0.44, 1.065, 'liso', r % 2 ? 0xe9ecd6 : 0x8fbf4a);

  // bays 4 and 5: deep recess behind the columns, frosted glass
  [4, 5].forEach(i => pano('frente', L(i), R(i), 3.3, 3.7, 1.97, 'liso', 0xd8d4c8));
  pano('frente', L(4), L(4) + 0.95, 0.8, 3.3, 1.97, 'liso', 0xcfcdc4);
  ventana('frente', L(4) + 0.3, L(4) + 0.8, 2.95, 3.28, 1.97, { vidrio: 0x555b5c, marco: ALU, ny: 3 });
  ventana('frente', L(4) + 0.95, R(4), 0.82, 3.3, 1.98, { vidrio: FROST, marco: 0xc4ccca, nx: 2, grosor: 0.05 });
  aviso('frente', L(4) + 1.7, L(4) + 2.75, 2.78, 3.08, 1.89, 'VENDO', { fondo: 0xc4303a, tinta: 0xffffff });
  aviso('frente', L(4) + 1.7, L(4) + 2.75, 2.45, 2.78, 1.89, '300 912 0475', { fondo: 0xe9e7e2, tinta: 0x222222 });
  ventana('frente', L(5), L(5) + 1.7, 0.82, 3.3, 1.98, { vidrio: FROST, marco: ALU, nx: 2, grosor: 0.05 });
  ventana('frente', L(5) + 1.7, R(5), 2.75, 3.3, 1.98, { vidrio: 0x8b8a84, marco: ALU });
  ventana('frente', L(5) + 1.7, R(5), 0.82, 2.75, 1.98, { vidrio: FROST, marco: ALU, nx: 2 });
  caja(L(5) + 0.65, L(5) + 1.05, 1.9, 2.04, 1.87, 1.99, 'metal', 0x8d9092);
  caja(L(5) + 2.45, L(5) + 2.52, 1.3, 2.2, 1.85, 1.99, 'metal', 0x8d9092);
  aviso('frente', L(5) + 1.85, L(5) + 2.85, 2.55, 2.82, 1.88, 'VENDO', { fondo: 0xc4303a, tinta: 0xffffff });
  aviso('frente', L(5) + 1.85, L(5) + 2.85, 2.22, 2.55, 1.88, '300 912 0475', { fondo: 0xe9e7e2, tinta: 0x222222 });

  // bays 6 and 7: long louvred shutter box above the shopfronts
  caja(6 * W + 0.1, 8 * W - 0.02, 3.5, 3.82, 1.08, 1.42, 'metal', 0xa7aaa8);
  for (let k = 0; k < 4; k++) pano('frente', 6 * W + 0.13, 8 * W - 0.05, 3.53 + k * 0.075, 3.56 + k * 0.075, 1.065, 'liso', 0x6a6e6e);
  ventana('frente', L(6), R(6), 0.95, 3.5, 1.4, { vidrio: 0x3f4038, marco: ALU });
  for (let k = 0; k < 4; k++) {
    const a = L(6) + 0.1 + k * (W - 0.84) / 4;
    pano('frente', a, a + (W - 0.84) / 4 - 0.03, 1.02, k === 3 ? 2.4 : 1.75, 1.32, 'liso', 0xa9834f);
  }
  pano('frente', L(6), R(6), 0.8, 0.95, 1.38, 'ladrillo', SOLD);
  ventana('frente', L(7), R(7), 0.82, 3.5, 1.4, { vidrio: 0x33383a, marco: ALU, nx: 2 });
  {
    const a = L(7) + 0.1, z = 1.31, P = 0xd2d3cc;
    cuad([a, 2.2, z], [a + 1.6, 2.35, z], [a + 1.6, 3.4, z], [a, 3.4, z], 'liso', P);
    cuad([a, 0.95, z], [a + 0.65, 0.95, z], [a + 0.45, 2.2, z], [a, 2.2, z], 'liso', 0xc4c6c0);
    cuad([a + 1.05, 0.95, z], [a + 1.6, 0.95, z], [a + 1.6, 2.0, z], [a + 1.2, 1.8, z], 'liso', P);
    cuad([a + 1.9, 1.7, z], [a + 3.4, 2.1, z], [a + 3.4, 3.4, z], [a + 1.9, 3.4, z], 'liso', P);
    cuad([a + 2.1, 0.95, z], [a + 3.4, 0.95, z], [a + 3.4, 1.75, z], [a + 2.3, 1.45, z], 'liso', 0xc4c6c0);
  }

  // bay 8: white painted brick shop with graffiti
  {
    const a = 8 * W, z = 1.1;
    caja(a, X1, 0, 4.97, z, 2.05, 'ladrillo', WHITE);
    ventana('frente', a + 0.25, a + 2.1, 1.35, 3.65, z, { vidrio: 0x33302e, marco: ALU });
    ventana('frente', a + 2.15, a + 3.95, 1.35, 3.65, z, { vidrio: 0x33302e, marco: ALU });
    caja(a + 0.25, a + 3.95, 4.6, 4.78, 0.55, z + 0.02, 'metal', 0xb7b5ae);
    aviso('frente', a + 0.4, a + 1.95, 1.5, 2.35, z - 0.08, 'LEX', { fondo: 0x33302e, tinta: 0xd0a02c });
    aviso('frente', a + 2.3, a + 3.8, 1.75, 2.55, z - 0.08, 'FIFE', { fondo: 0x33302e, tinta: 0xe6e6e6 });
    aviso('frente', a + 0.2, a + 2.6, 0.35, 1.2, z - 0.015, 'SMILE', { fondo: 0xc6c3bb, tinta: 0x222222 });
    pano('frente', a + 2.45, a + 2.75, 2.75, 3.3, z - 0.08, 'liso', 0xe8e8e4);
    pano('frente', a + 3.45, a + 3.75, 3.05, 3.5, z - 0.08, 'liso', 0xe8e8e4);
  }

  // ---------- RAISED ENTRANCE PLATFORM AND STEPS ----------
  const gradas = (a, b, mat, col) => {
    caja(a, b, 0, 0.8, -0.6, 1.22, mat, col);
    for (let k = 0; k < 3; k++) caja(a, b, 0, 0.6 - k * 0.2, -0.9 - k * 0.3, -0.58 - k * 0.3, mat, col);
  };
  const terraza = (a, b) => {
    caja(a, b, 0, 0.72, -1.35, 1.22, 'ladrillo', 0x8a5a40);
    caja(a, b, 0.72, 0.8, -1.4, 1.22, 'concreto', CONC);
    baranda('frente', a + 0.05, b - 0.05, 0.8, -1.25, { alto: 0.9, color: 0x24302f, cada: 1.6 });
  };
  gradas(X0, 1.5, 'concreto', 0x7f7d70);
  terraza(1.5, 5.3);
  gradas(5.3, 7.3, 'concreto', 0x7f7d70);
  terraza(7.3, 3 * W - 0.1);
  gradas(3 * W - 0.1, 4 * W, 'concreto', 0xc6b896);
  gradas(4 * W, 24.0, 'concreto', STONE);
  // tiled ramp
  caja(24.0, 25.9, 0, 0.8, 0, 1.22, 'concreto', STONE);
  inclinado(24.0, 25.9, 0.02, -1.45, 0.8, 0, 'concreto', 0xc3beb2);
  cuad([24.75, 0.03, -1.45], [25.1, 0.03, -1.45], [25.1, 0.815, 0], [24.75, 0.815, 0], 'concreto', 0x77736a);
  cuad([25.9, 0, -1.45], [25.9, 0.41, -0.725], [25.9, 0.8, 0], [25.9, 0, 0], 'concreto', CONC);
  // long side ramp with grey railings
  caja(25.9, 8 * W, 0, 0.8, -0.5, 1.22, 'concreto', CONC);
  caja(25.9, 27.2, 0, 0.8, -1.4, -0.48, 'concreto', CONC);
  cuad([27.2, 0.8, -1.4], [33.6, 0.02, -1.4], [33.6, 0.02, -0.5], [27.2, 0.8, -0.5], 'concreto', 0xa7a196);
  cuad([27.2, 0, -1.4], [33.6, 0, -1.4], [33.6, 0.02, -1.4], [27.2, 0.8, -1.4], 'concreto', 0x7d776c);
  baranda('frente', 27.2, 8 * W - 0.1, 0.8, -0.42, { alto: 0.9, color: STEEL, cada: 1.4 });
  baranda('frente', 25.95, 27.2, 0.8, -1.33, { alto: 0.9, color: STEEL, cada: 1.2 });
  baranda('izq', -1.33, 0.9, 0.8, 25.97, { alto: 0.9, color: STEEL, cada: 1.1 });
  // small brick steps at the right end
  for (let k = 0; k < 3; k++) caja(36.5, 39.7, 0, 0.66 - k * 0.22, -0.1 - k * 0.35, 1.12, 'ladrillo', 0x92573f);

  // ---------- LOWER RIGHT ANNEX ----------
  const A0 = X1, A1 = 43.55, ZA = 1.0;
  caja(A0, A1, 0, 7.95, ZA, ZB, 'ladrillo', BR);
  techo(A0, A1, ZA, ZB, 7.97, 'concreto', ROOF);
  caja(A0, A1, 7.95, 8.2, ZA, ZA + 0.25, 'ladrillo', BR);
  caja(A1 - 0.25, A1, 7.95, 8.2, ZA + 0.25, ZB, 'ladrillo', BR);
  caja(A0, A1, 7.95, 8.2, ZB - 0.25, ZB, 'ladrillo', BR);
  caja(A0, A1, 8.2, 8.27, ZA - 0.05, ZA + 0.3, 'liso', DARK);
  caja(A0 + 0.9, A1, 0, 0.75, 0.7, ZA + 0.02, 'concreto', 0x8f8b7c);
  // orange painted wall
  pano('frente', A0 + 0.02, A1, 0.7, 3.95, ZA - 0.015, 'liso', 0xb5603c);
  // corrugated sheet
  const C0 = A0 + 0.05, C1 = A1 - 0.25;
  caja(C0, C1, 3.85, 7.4, ZA - 0.07, ZA + 0.02, 'metal', 0x9c7560);
  for (let k = 0; k < 30; k++) {
    const x = C0 + (C1 - C0) * (k + 0.2) / 30;
    caja(x, x + 0.08, 3.83, 7.4, ZA - 0.11, ZA - 0.06, 'liso', k % 7 === 3 ? 0x98705a : 0xae8468);
  }
  pano('frente', A0 + 0.5, A0 + 0.58, 7.5, 7.85, ZA - 0.015, 'liso', 0x1f1c1a);
  // door with grille
  caja(A0 + 1.95, A0 + 3.05, 0.75, 3.55, ZA - 0.06, ZA + 0.02, 'liso', 0xa4532f);
  pano('frente', A0 + 2.05, A0 + 2.95, 0.8, 3.0, ZA - 0.075, 'metal', 0x4a332b);
  for (let k = 0; k < 4; k++) pano('frente', A0 + 2.05, A0 + 2.95, 3.08 + k * 0.1, 3.13 + k * 0.1, ZA - 0.075, 'liso', 0x6d3a25);
  pano('frente', A0 + 0.95, A0 + 1.9, 0.78, 1.4, ZA - 0.03, 'liso', 0x55706a);
  // murals
  cuad([A0 + 0.08, 1.5, ZA - 0.04], [A1 - 0.25, 1.35, ZA - 0.04], [A1 - 0.1, 3.2, ZA - 0.04], [A0 + 0.15, 3.15, ZA - 0.04], 'liso', 0xa2688f);
  aviso('frente', A0 + 0.2, A1 - 0.75, 1.55, 3.0, ZA - 0.09, 'SETKO', { fondo: 0x1e1e22, tinta: 0xc9ccd2 });
  cuad([A1 - 0.7, 1.6, ZA - 0.05], [A1 - 0.2, 1.7, ZA - 0.05], [A1 - 0.3, 2.3, ZA - 0.05], [A1 - 0.65, 2.1, ZA - 0.05], 'liso', 0x7fc08c);
  cuad([A0 + 0.95, 4.0, ZA - 0.12], [A0 + 3.6, 4.05, ZA - 0.12], [A0 + 3.5, 5.4, ZA - 0.12], [A0 + 1.1, 5.4, ZA - 0.12], 'liso', 0xd9dde2);
  aviso('frente', A0 + 1.12, A0 + 3.42, 4.12, 5.3, ZA - 0.135, 'MH', { fondo: 0x2f569c, tinta: 0xe8edf4 });
  aviso('frente', A0 + 1.9, A0 + 2.5, 5.45, 5.75, ZA - 0.125, 'LOS', { fondo: 0xae8468, tinta: 0x2a2422 });

  // ---------- RIGHT SIDE ABOVE THE ANNEX ----------
  pano('der', 1.9, ZB, 8.0, 9.95, X1 + 0.015, 'concreto', BEIGE);
  for (let k = 0; k < 6; k++) {
    const z = 2.8 + k * 4.3;
    ventana('der', z, z + 2.6, 8.3, 9.4, X1 + 0.01, { vidrio: GL, marco: ALU, nx: 2 });
  }

  // ---------- REAR LEFT WING ----------
  const WX = 20.95, WZ = 44.0;
  caja(X0, WX, 0, 6.6, ZB, WZ, 'ladrillo', BR);
  techo(X0, WX, ZB, WZ, 6.62, 'concreto', ROOF);
  caja(X0, WX, 6.6, 6.95, WZ - 0.25, WZ, 'ladrillo', BR);
  caja(X0, X0 + 0.25, 6.6, 6.95, ZB, WZ - 0.25, 'ladrillo', BR);
  caja(WX - 0.25, WX, 6.6, 6.95, ZB, WZ - 0.25, 'ladrillo', BR);
  caja(X0, WX, 6.95, 7.02, WZ - 0.3, WZ, 'liso', DARK);
  caja(X0, X0 + 0.3, 6.95, 7.02, ZB, WZ - 0.3, 'liso', DARK);
  caja(WX - 0.3, WX, 6.95, 7.02, ZB, WZ - 0.3, 'liso', DARK);

  // ---------- LEFT SIDE ----------
  pano('izq', 0, ZB, 6.5, 6.75, X0 - 0.015, 'ladrillo', SOLD);
  pano('izq', 0, ZB, 7.74, 7.83, X0 - 0.02, 'liso', DARK);
  for (let k = 0; k < 6; k++) {
    const z = 2.0 + k * 4.4;
    ventana('izq', z, z + 3.6, 7.85, 9.23, X0, { vidrio: GL, marco: FRAME, nx: 3 });
    ventana('izq', z, z + 3.6, 5.05, 6.4, X0, { vidrio: GLD, marco: ALU, nx: 2 });
    if (k < 2) ventana('izq', z + 0.3, z + 3.6, 0.85, 3.6, X0, { vidrio: FROST, marco: ALU, nx: 3 });
  }
  for (let k = 0; k < 3; k++) {
    const z = 29.9 + k * 4.5;
    ventana('izq', z, z + 3.4, 5.0, 6.2, X0, { vidrio: GLD, marco: ALU, nx: 2 });
    ventana('der', z, z + 3.4, 5.0, 6.2, WX, { vidrio: GLD, marco: ALU, nx: 2 });
    ventana('der', z, z + 3.4, 1.6, 3.2, WX, { vidrio: GLD, marco: ALU, nx: 2 });
  }

  // ---------- BACK ----------
  rejilla(0.5, 20.6, 1.3, 6.4, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, WZ, { vidrio: GLD, marco: ALU, nx: 2 });
  }, { margenX: 0.4, margenY: 0.55 });
  for (let i = 0; i < N; i++) {
    const a = i * W + 0.45, b = (i + 1) * W - 0.45;
    ventana('fondo', a, b, 7.85, 9.2, ZB, { vidrio: GL, marco: FRAME, nx: 2 });
    if (i >= 5) {
      ventana('fondo', a, b, 5.0, 6.35, ZB, { vidrio: GLD, marco: ALU, nx: 2 });
      if (i !== 6) ventana('fondo', a, b, 1.6, 3.2, ZB, { vidrio: GLD, marco: ALU, nx: 2 });
      else caja(a + 0.8, a + 2.4, 0, 2.5, ZB - 0.02, ZB + 0.05, 'metal', 0x5b6062);
    }
  }
}
