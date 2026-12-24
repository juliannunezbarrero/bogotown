export const medidas = { ancho: 46.7, fondo: 26.1, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb8a27e, SLATE = 0x4c5258, DARK = 0x26292c, FASC = 0x43484e;
  const GLASS = 0x9fb0b6, FRAME = 0x1f2225, WHITE = 0xe4e5e3, STEP = 0x5c6064;
  const TEAL = 0x17777c, BLUE = 0x1f3f96, GRIS = 0x8a8a86;
  const Y1 = 4.4, YB = 20.6, YF = 21.2, YR = 23.2, YT = 24;
  const F = 0.3;   // upper brick facade plane
  const G = 1.9;   // recessed ground floor plane

  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // outward offset for each face
  const out = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // dark strip with irregular panes; each group is a list of pane limits
  const fila = (cara, p, y0, y1, a0, a1, grupos, claro) => {
    pano(cara, a0, a1, y0, y1, out(cara, p, 0.02), 'liso', DARK);
    for (const g of grupos) {
      for (let i = 0; i < g.length - 1; i++) {
        const ancho = g[i + 1] - g[i];
        ventana(cara, g[i], g[i + 1], y0 + 0.03, y1 - 0.03, out(cara, p, 0.03), {
          vidrio: ancho > 1.2 ? (claro || 0xb9c4c6) : GLASS, marco: FRAME,
          grosor: 0.06, saliente: ancho < 0.75 ? 0.12 : 0.06
        });
      }
    }
  };

  // ---------- GROUND FLOOR VOLUME ----------
  caja(1.6, 42.4, 0, Y1, G, 20.6, 'liso', SLATE);
  caja(1.6, 42.4, 0, 0.75, 0, G, 'liso', STEP);

  // ---------- UPPER BRICK MASSING ----------
  caja(0.6, 42.6, Y1, YB, 3.0, 21, 'ladrillo', BRICK);
  caja(0.6, 18.9, Y1, 7.6, F, 3.0, 'ladrillo', BRICK);
  caja(23.6, 42.6, Y1, 7.6, F, 3.0, 'ladrillo', BRICK);
  caja(0.6, 19.4, 7.6, YB, F, 3.0, 'ladrillo', BRICK);
  caja(24, 42.6, 7.6, YB, F, 3.0, 'ladrillo', BRICK);
  caja(19.4, 24, 7.6, 12.6, F, 3.0, 'liso', SLATE);
  caja(19.4, 24, 18.4, YB, F, 3.0, 'ladrillo', BRICK);
  // stepped right side and rear wing
  caja(42.6, 44.5, 5.2, YB, 7.6, 21, 'ladrillo', BRICK);
  caja(44.5, 46.3, 5.2, YB, 11, 21, 'ladrillo', BRICK);
  caja(43.4, 46.3, 0, YB, 21, 25.9, 'ladrillo', BRICK);
  // soffits
  soffit(0.6, 18.9, F, 3.0, Y1 - 0.01, 0xc9c8c3);
  soffit(23.6, 42.6, F, 3.0, Y1 - 0.01, 0xc9c8c3);
  soffit(0.6, 1.6, 3.0, 21, Y1 - 0.01, 0xc9c8c3);
  soffit(18.9, 23.6, F, 3.0, 7.59, 0xdcdbd6);
  soffit(19.4, 24, F, 3.0, 18.39, 0xa8967a);
  for (const x of [20, 21.3, 22.6]) soffit(x - 0.12, x + 0.12, 1.4, 1.64, 7.57, 0xffffff);

  // ---------- GARAGE ENTRANCE (right) ----------
  caja(42.4, 46.3, 0, 5.2, 12, 21, 'liso', 0xd3ab80);
  caja(42.6, 46.3, 4.0, 5.3, 7.55, 7.95, 'liso', SLATE);
  caja(45.95, 46.3, 0, 4.0, 7.6, 8.0, 'liso', SLATE);
  caja(46.0, 46.3, 0, 5.2, 8.0, 12, 'liso', 0xd3ab80);
  soffit(42.6, 46.3, 7.6, 12, 5.19, 0x8c7a62);
  pano('frente', 42.8, 45.8, 0, 2.5, 11.97, 'liso', 0x17181a);
  aviso('frente', 43.1, 45.6, 2.55, 2.95, 11.95, 'Alt. max. 2.10m', {fondo: 0x25231a, tinta: 0xf1c531});
  for (let i = 0; i < 4; i++) caja(42.6, 46.0, 3.35 + i * 0.16, 3.42 + i * 0.16, 7.6, 7.7, 'metal', 0x3c2d26);

  // ---------- SLATE BAND WITH STRIP WINDOW ----------
  const S0 = 7, S1 = 41.2, V0 = 7.7, V1 = 40.8;
  caja(S0, S1, 7.6, 10.0, 0.05, F, 'liso', SLATE);
  caja(S0, S1, 10.75, 12.6, 0.05, F, 'liso', SLATE);
  caja(S0, V0, 10.0, 10.75, 0.05, F, 'liso', SLATE);
  caja(V1, S1, 10.0, 10.75, 0.05, F, 'liso', SLATE);
  soffit(S0, S1, 0.05, F, 7.6, DARK);
  soffit(V0, V1, 0.05, F, 10.74, DARK);
  pano('frente', V0, V1, 10.0, 10.75, 0.28, 'vidrio', 0xa9b6ba);
  pano('frente', V0, V1, 10.6, 10.75, 0.26, 'liso', DARK);
  for (let x = 38.5; x > V0 + 0.3; x -= 2.2) caja(x - 0.09, x + 0.09, 10.0, 10.75, 0.07, 0.28, 'liso', DARK);
  const tonos = [0x4d5359, 0x555b61, 0x484e54, 0x51575c, 0x5c6267, 0x4a5056, 0x535a60];
  const placa = (a0, a1, y0, y1, i, j) =>
    pano('frente', a0 + 0.012, a1 - 0.012, y0 + 0.012, y1 - 0.012, 0.035, 'liso', tonos[(i * 5 + j * 3 + ((i * i + j) % 4)) % 7]);
  rejilla(S0, S1, 7.6, 10.0, 31, 4, placa, {margenX: 0, margenY: 0});
  rejilla(S0, S1, 10.75, 12.6, 31, 3, placa, {margenX: 0, margenY: 0});

  // ---------- FRONT WINDOWS ----------
  // second floor
  fila('frente', F, 6.1, 7.5, 25.6, 41.2, [
    [25.7, 26.5], [26.6, 28.6, 30.6], [30.7, 32.4, 34.0, 34.6, 35.2, 35.8], [38.1, 38.6, 39.2, 41.15]
  ], 0xd3d6d5);
  fila('frente', F, 6.1, 7.5, 5.5, 17.4, [
    [5.6, 7.6, 8.2, 8.8], [9.9, 10.5, 12.4, 14.5, 15.4, 16.0]
  ]);
  // fourth floor
  fila('frente', F, 13.5, 14.8, 25.7, 41.1, [
    [25.75, 26.2, 28.2], [29.4, 30.05, 30.6, 31.1, 34.4, 34.9, 36.3], [37.4, 38.1, 40.4, 41.05]
  ]);
  fila('frente', F, 13.5, 14.8, 7.6, 17.8, [
    [7.65, 8.2, 10.4], [11.5, 12.1, 14.4, 15.0, 17.75]
  ]);
  // fifth floor
  fila('frente', F, 16.7, 18.0, 25.7, 41.1, [
    [25.75, 26.15, 28.2], [29.35, 30.0, 30.6, 31.0, 33.8, 34.25, 34.75], [35.9, 36.4, 38.9, 40.45, 41.05]
  ]);
  fila('frente', F, 16.7, 18.0, 7.6, 17.8, [
    [7.65, 8.2, 10.4], [11.5, 12.1, 14.8, 15.4, 17.75]
  ]);

  // recessed terrace behind the steel grid
  fila('frente', 3.0, 12.7, 13.9, 20.6, 23.8, [[20.7, 21.2, 22.2], [22.4, 23.3, 23.75]]);
  for (let i = 0; i <= 3; i++) {
    const x = 19.44 + i * 1.507;
    caja(x - 0.04, x + 0.04, 12.6, 18.4, 0.27, 0.37, 'metal', 0x3a3f43);
  }
  for (let j = 1; j <= 5; j++) {
    const y = 12.6 + j * 1.15;
    caja(19.4, 24, y - 0.035, y + 0.035, 0.28, 0.36, 'metal', 0x3a3f43);
  }
  // window at the back of the entrance recess
  fila('frente', 3.0, 6.2, 7.0, 19.8, 23.2, [[19.9, 20.4, 21.2], [22.1, 22.6, 23.15]]);

  // brick soldier course at the base of the overhang
  caja(0.6, 18.9, Y1, 4.75, 0.26, F, 'ladrillo', 0xc4b08d);
  caja(23.6, 42.6, Y1, 4.75, 0.26, F, 'ladrillo', 0xc4b08d);
  // letters on the left block
  aviso('frente', 7.4, 15.6, 5.0, 5.75, F - 0.03, 'Clínica Santa Bárbara', {fondo: 0xb39d79, tinta: 0xffffff});

  // ---------- SHOPFRONTS ----------
  const B = 0.78;
  // main entrance
  pano('frente', 19.3, 23.3, 3.3, 4.2, G - 0.03, 'liso', WHITE);
  aviso('frente', 20.5, 22.5, 3.4, 3.8, G - 0.07, 'Entrada principal', {fondo: BLUE, tinta: 0xffffff});
  ventana('frente', 19.3, 20.7, B, 3.25, G, {vidrio: 0x8fa0a3, marco: FRAME});
  ventana('frente', 20.7, 22.4, B, 3.25, G, {vidrio: 0x55605f, marco: FRAME, nx: 2});
  ventana('frente', 22.4, 23.3, B, 3.25, G, {vidrio: 0x8fa0a3, marco: FRAME});
  pano('frente', 19.4, 20.6, 1.75, 1.9, G - 0.08, 'liso', BLUE);
  // pharmacy
  caja(24.85, 32.6, 3.35, 4.3, G - 0.15, G, 'liso', TEAL);
  pano('frente', 24.85, 32.6, 3.35, 3.5, G - 0.17, 'liso', 0x1d3576);
  aviso('frente', 26.6, 27.75, 3.6, 4.2, G - 0.18, 'CAFAM', {fondo: 0x18316f, tinta: 0xffffff});
  aviso('frente', 27.9, 31.0, 3.55, 4.25, G - 0.18, 'Droguería', {fondo: TEAL, tinta: 0xd9efec});
  ventana('frente', 24.85, 26.8, B, 3.3, G, {vidrio: 0x66757a, marco: FRAME, nx: 2});
  ventana('frente', 26.85, 28.4, B, 3.3, G, {vidrio: 0x54636a, marco: FRAME, nx: 2});
  ventana('frente', 28.45, 29.9, B, 3.3, G, {vidrio: 0x66757a, marco: FRAME});
  aviso('frente', 25.2, 25.65, 2.55, 3.0, G - 0.09, '10%', {fondo: 0xd9417c, tinta: 0xffffff});
  aviso('frente', 26.05, 26.5, 2.45, 2.85, G - 0.09, '10%', {fondo: 0xe8703a, tinta: 0xffffff});
  aviso('frente', 28.65, 29.05, 2.4, 2.8, G - 0.09, '20%', {fondo: 0xe8703a, tinta: 0xffffff});
  aviso('frente', 29.2, 29.75, 2.25, 2.8, G - 0.09, '20%', {fondo: 0xd9417c, tinta: 0xffffff});
  pano('frente', 30.6, 32.6, B, 3.25, G - 0.04, 'liso', 0xe9ecea);
  aviso('frente', 30.7, 32.5, 2.8, 3.2, G - 0.06, 'CAFAM Droguerías', {fondo: 0xe9ecea, tinta: TEAL});
  aviso('frente', 30.8, 31.8, 2.1, 2.4, G - 0.06, '6 505 222', {fondo: 0xe9ecea, tinta: 0x1d3576});
  // restaurant
  for (const [a, m, b] of [[33.3, 35.0, 36.2], [36.9, 37.8, 39.2]]) {
    ventana('frente', a, m, B, 3.25, G, {vidrio: 0x7d8a8b, marco: FRAME});
    ventana('frente', m, b, B, 3.25, G, {vidrio: 0x707d80, marco: FRAME});
    pano('frente', a + 0.1, m - 0.1, 0.9, 2.05, G - 0.04, 'liso', 0xa3acab);
    pano('frente', m + 0.1, b - 0.1, 0.9, 2.05, G - 0.04, 'liso', 0xa3acab);
  }
  aviso('frente', 33.8, 34.6, 2.0, 2.75, G - 0.09, 'ALCA PARRO', {fondo: 0xdfe3e1, tinta: 0x3b4145});
  aviso('frente', 38.1, 38.9, 2.0, 2.75, G - 0.09, 'ALCA PARRO', {fondo: 0xdfe3e1, tinta: 0x3b4145});
  // beauty salon
  caja(39.5, 42.2, 3.4, 4.25, G - 0.15, G, 'liso', 0xd8d6ce);
  aviso('frente', 39.6, 42.1, 3.78, 4.2, G - 0.18, 'COSMOPOLITAN', {fondo: 0xd8d6ce, tinta: 0x111111});
  aviso('frente', 39.9, 41.8, 3.45, 3.75, G - 0.18, 'SALA DE BELLEZA', {fondo: 0xd8d6ce, tinta: 0x333333});
  ventana('frente', 39.6, 40.6, B, 3.3, G, {vidrio: 0x8b999b, marco: 0xc9cccb});
  ventana('frente', 40.65, 42.2, B, 3.3, G, {vidrio: 0x3f5a58, marco: FRAME});
  aviso('frente', 41.1, 41.9, 1.3, 2.1, G - 0.09, 'KERATINA', {fondo: 0xcfdcd8, tinta: 0x222222});
  // left block ground floor
  pano('frente', 16.6, 18.0, B, 3.3, G - 0.03, 'metal', 0x1d1c1c);
  for (let i = 1; i < 6; i++) caja(16.6 + i * 0.233 - 0.02, 16.6 + i * 0.233 + 0.02, B, 3.3, G - 0.07, G, 'metal', 0x37322f);
  for (const [a, b] of [[8.6, 11.4], [11.9, 14.8]]) {
    ventana('frente', a, b, B, 3.3, G, {vidrio: 0x6d8088, marco: FRAME, nx: 2});
    pano('frente', a + 0.1, b - 0.1, 1.75, 1.95, G - 0.08, 'liso', BLUE);
  }
  aviso('frente', 12.7, 14.7, 3.4, 3.8, G - 0.04, 'Admisiones de Urgencias', {fondo: BLUE, tinta: 0xffffff});
  ventana('frente', 2.8, 7.2, 2.9, 3.5, G, {vidrio: 0x59656a, marco: FRAME, nx: 4});

  // ---------- STEPS, RAMP, PLANTER ----------
  for (const [a, b] of [[2.0, 7.8], [17.2, 22.3], [35.7, 42.4]]) {
    for (let i = 0; i < 4; i++) caja(a, b, 0, 0.15 * (4 - i), -0.3 * (i + 1), -0.3 * i, 'liso', i % 2 ? 0x62666a : STEP);
  }
  caja(7.8, 17.2, 0, 0.8, -1.2, 0, 'ladrillo', BRICK);
  baranda('frente', 7.9, 17.1, 0.8, -1.1, {alto: 0.9, color: 0xb5b9bb, cada: 1.2});
  baranda('izq', -1.1, -0.1, 0.62, 19.2, {alto: 0.9, color: 0xb5b9bb, cada: 0.5});
  caja(22.3, 35.7, 0, 1.05, -1.3, 0, 'ladrillo', 0xc0ab88);
  caja(22.5, 35.5, 1.05, 1.25, -1.1, -0.2, 'liso', 0x3f5a2b);
  for (let i = 0; i < 64; i++) {
    const x = 22.6 + i * 0.2, h = 1.65 + ((i * 7) % 5) * 0.09, z = -1.0 + ((i * 3) % 4) * 0.2;
    cuad([x, 1.2, z], [x + 0.22, 1.2, z], [x + 0.36, h, z - 0.1], [x - 0.1, h - 0.1, z - 0.1],
      'liso', [0x4f7035, 0x5f8040, 0x456530][i % 3]);
  }

  // ---------- LEFT SIDE ----------
  const L = 0.6;
  fila('izq', L, 16.7, 18.0, 2.6, 20.2, [[2.7, 4.6], [5.8, 6.4, 8.8, 9.4], [10.4, 11.0, 13.4, 14.0], [15.0, 15.6, 18.0, 18.6, 20.1]]);
  fila('izq', L, 13.5, 14.8, 2.6, 20.2, [[2.7, 4.6], [5.8, 6.4, 8.8, 9.4], [10.4, 11.0, 13.4, 14.0], [15.0, 15.6, 18.0, 18.6, 20.1]]);
  fila('izq', L, 10.0, 10.9, 4.2, 20.2, [[4.3, 6.2, 6.8], [7.6, 9.6, 10.2], [11.0, 13.0, 13.6], [14.4, 16.4, 17.0], [17.8, 20.1]]);
  fila('izq', L, 6.1, 7.7, 3.8, 20.2, [[3.9, 6.0, 8.1], [8.2, 8.8, 11.0], [11.1, 13.2, 13.8], [13.9, 16.0, 18.0, 20.1]], 0xc6cbca);
  fila('izq', 1.6, 2.7, 3.6, 5, 19.4, [[5.1, 6.8, 8.5], [8.7, 10.4, 12.1], [12.3, 14.0, 15.7], [15.9, 17.6, 19.3]], 0x68757a);
  caja(0.56, L, Y1, 4.75, F, 21, 'ladrillo', 0xc4b08d);
  pano('izq', 1.7, 2.0, 15.4, 15.65, L - 0.02, 'liso', DARK);

  // ---------- RIGHT SIDE ----------
  const R = 46.3;
  for (const y of [6.4, 10.0, 13.5, 16.7]) {
    fila('der', R, y, y + 1.3, 12.4, 24.6, [[12.5, 13.1, 15.2], [16.2, 18.4, 19.0], [20.0, 20.6, 22.8], [23.4, 24.5]]);
  }
  for (const y of [8.2, 15.6]) {
    pano('frente', 43.3, 43.6, y, y + 0.25, 7.58, 'liso', DARK);
    pano('der', 3.6, 3.9, y, y + 0.25, 42.62, 'liso', DARK);
  }

  // ---------- BACK ----------
  for (const y of [6.3, 10.0, 13.5, 16.7]) {
    pano('fondo', 2.4, 41.0, y, y + 1.3, 21.02, 'liso', DARK);
    for (let i = 0; i < 10; i++) {
      const x = 2.5 + i * 3.88;
      ventana('fondo', x, x + 3.0, y + 0.03, y + 1.27, 21.03, {vidrio: GLASS, marco: FRAME, nx: 2});
    }
    ventana('fondo', 44.0, 45.7, y, y + 1.3, 25.9, {vidrio: GLASS, marco: FRAME, nx: 2});
  }
  soffit(0.6, 42.4, 20.6, 21, Y1 - 0.01, 0xa9a8a3);
  for (let i = 0; i < 6; i++) ventana('fondo', 4 + i * 6.2, 7 + i * 6.2, 2.4, 3.4, 20.6, {vidrio: 0x68757a, marco: FRAME, nx: 2});

  // ---------- TOP: DARK RECESS + PROJECTING SLATE FASCIA ----------
  caja(1.1, 42.1, YB, YF, 0.9, 20.6, 'liso', 0x1d2023);
  caja(42.1, 44.0, YB, YF, 8.1, 20.6, 'liso', 0x1d2023);
  caja(43.9, 45.8, YB, YF, 11.5, 25.4, 'liso', 0x1d2023);
  for (let i = 0; i < 17; i++) pano('frente', 1.4 + i * 2.4, 3.5 + i * 2.4, YB + 0.08, YF - 0.05, 0.88, 'vidrio', 0x4a555b);
  const X0 = 0.2, X1 = 42.8, X2 = 44.8, X3 = 46.5, Z0 = -0.6, ZB = 21.0, ZC = 26.0;
  caja(X0, X1, YF, YR, Z0, ZB, 'liso', FASC);
  caja(X1, X2, YF, YR, 7.5, ZB, 'liso', FASC);
  caja(X2, X3, YF, YR, 10.6, ZB, 'liso', FASC);
  caja(43.35, X3, YF, YR, ZB, ZC, 'liso', FASC);
  soffit(X0, X1, Z0, ZB, YF - 0.01, 0x33373b);
  soffit(X1, X2, 7.5, ZB, YF - 0.01, 0x33373b);
  soffit(X2, X3, 10.6, ZB, YF - 0.01, 0x33373b);
  soffit(43.35, X3, ZB, ZC, YF - 0.01, 0x33373b);
  // parapets
  const T = 0.3;
  caja(X0, X1, YR, YT, Z0, Z0 + T, 'liso', FASC);
  caja(X0, X0 + T, YR, YT, Z0 + T, ZB, 'liso', FASC);
  caja(X0 + T, 43.35, YR, YT, ZB - T, ZB, 'liso', FASC);
  caja(X1 - T, X1, YR, YT, Z0 + T, 7.5, 'liso', FASC);
  caja(X1 - T, X2, YR, YT, 7.5, 7.5 + T, 'liso', FASC);
  caja(X2 - T, X2, YR, YT, 7.5 + T, 10.6, 'liso', FASC);
  caja(X2 - T, X3, YR, YT, 10.6, 10.6 + T, 'liso', FASC);
  caja(X3 - T, X3, YR, YT, 10.6 + T, ZC, 'liso', FASC);
  caja(43.35, X3 - T, YR, YT, ZC - T, ZC, 'liso', FASC);
  caja(43.35, 43.35 + T, YR, YT, ZB, ZC - T, 'liso', FASC);
  // fascia panel joints
  for (let x = 2.4; x < 30; x += 2.2) pano('frente', x, x + 0.03, YF, YT, Z0 - 0.01, 'liso', 0x33373b);
  pano('frente', X0, X1, 22.6, 22.63, Z0 - 0.012, 'liso', 0x363a3f);
  for (let z = 1.6; z < 20.5; z += 2.2) pano('izq', z, z + 0.03, YF, YT, X0 - 0.01, 'liso', 0x33373b);
  pano('izq', Z0, ZB, 22.6, 22.63, X0 - 0.012, 'liso', 0x363a3f);
  // roof surfaces
  techo(X0 + T, X1 - T, Z0 + T, ZB - T, YR + 0.02, 'concreto', GRIS);
  techo(X1 - T, X2 - T, 7.5 + T, ZB - T, YR + 0.02, 'concreto', GRIS);
  techo(X2 - T, X3 - T, 10.6 + T, ZB - T, YR + 0.02, 'concreto', GRIS);
  techo(43.65, X3 - T, ZB - T, ZC - T, YR + 0.02, 'concreto', GRIS);
  // roof equipment, set back from the street
  caja(19, 25, YR, 25.6, 11, 16, 'concreto', 0x77797a);
  caja(8, 11, YR, 24.6, 12, 14.5, 'metal', 0xa3a7a9);
  caja(12.5, 15.5, YR, 24.6, 12, 14.5, 'metal', 0xa3a7a9);
  caja(31, 34, YR, 24.5, 13, 15.5, 'metal', 0xa3a7a9);
  baranda('frente', 30.5, 42.5, YT, Z0 + 0.15, {alto: 0.35, color: 0x3a3f43, cada: 0.6});

  // main rooftop signs
  aviso('frente', 30.2, 31.7, 21.7, 23.5, Z0 - 0.05, 'CSB', {fondo: 0x25407f, tinta: 0xffffff});
  aviso('frente', 31.9, 36.6, 21.7, 23.5, Z0 - 0.05, 'Clínica', {fondo: FASC, tinta: 0x35b5ae});
  aviso('frente', 36.6, 42.5, 21.7, 23.3, Z0 - 0.05, 'Santa Bárbara', {fondo: FASC, tinta: 0xf2f3f2});
  aviso('der', 12.0, 15.6, 21.7, 23.5, X3 + 0.04, 'Clínica', {fondo: FASC, tinta: 0x35b5ae});
  aviso('der', 15.6, 21.0, 21.7, 23.3, X3 + 0.04, 'Santa Bárbara', {fondo: FASC, tinta: 0xf2f3f2});
}
