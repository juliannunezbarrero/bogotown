export const medidas = { ancho: 18.2, fondo: 42.0, alto: 27.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const DARK = 0x626973, JOINT = 0x3c4148, LIGHT = 0xb9bdc2, GLASS = 0x5c7c9e, FR = 0x3a4048;
  const BROWN = 0x342d2d, CORN = 0x747b84, STONE = 0xd9d2c6, WHITE = 0xe6e6e3, SIDE = 0x8b8f94;
  const X = 17.7, Z = 4.9, TOP = 24;

  // ---------- MASSING ----------
  caja(6.3, X, 0, TOP, Z, 29.6, 'liso', DARK);
  caja(9.45, X, 0, TOP, 29.6, 40.4, 'liso', DARK);
  caja(9.45, 16.1, 0, TOP, 40.4, 41.5, 'liso', SIDE);
  caja(3.25, 6.3, 0, TOP, 6.2, 29.6, 'liso', DARK);
  // oblique party wall on the left
  cuad([2.9, 0, 4.75], [0.04, 0, 29.6], [0.04, 25.5, 29.6], [2.9, 25.5, 4.75], 'concreto', SIDE);
  cuad([0.04, 0, 29.6], [3.25, 0, 29.6], [3.25, 25.5, 29.6], [0.04, 25.5, 29.6], 'concreto', SIDE);
  cuad([2.9, 24.6, 4.75], [3.25, 24.6, 4.75], [3.25, 24.6, 29.6], [0.04, 24.6, 29.6], 'concreto', 0x85868a);
  // projecting end fin beside the stair tower
  caja(2.92, 3.25, 0, TOP, 4.75, 6.25, 'liso', 0x9aa0a7);

  // ---------- CORNICE, PARAPET, ROOF ----------
  caja(6.3, 17.95, TOP, 24.6, 4.75, 40.43, 'metal', DARK);
  caja(2.95, 6.3, TOP, 24.6, 4.75, 29.6, 'metal', DARK);
  caja(9.45, 16.1, TOP, 24.6, 40.4, 41.5, 'liso', SIDE);
  caja(2.95, 18.15, 24.6, 25.5, 4.65, 5.0, 'metal', CORN);
  caja(17.8, 18.15, 24.6, 25.5, 5.0, 40.45, 'metal', CORN);
  caja(16.1, 17.8, 24.6, 25.5, 40.15, 40.45, 'metal', CORN);
  caja(9.45, 16.1, 24.6, 25.5, 41.2, 41.5, 'liso', SIDE);
  caja(9.45, 9.75, 24.6, 25.5, 29.6, 41.2, 'liso', SIDE);
  caja(3.25, 9.75, 24.6, 25.5, 29.3, 29.6, 'liso', SIDE);
  // undersides
  cuad([2.95, TOP, 4.75], [6.3, TOP, 4.75], [6.3, TOP, 6.2], [2.95, TOP, 6.2], 'liso', 0xa8a39c);
  cuad([6.3, TOP, 4.75], [17.95, TOP, 4.75], [17.95, TOP, Z], [6.3, TOP, Z], 'liso', DARK);
  cuad([X, TOP, Z], [17.95, TOP, Z], [17.95, TOP, 40.4], [X, TOP, 40.4], 'liso', DARK);
  cuad([17.9, 24.6, 4.65], [18.15, 24.6, 4.65], [18.15, 24.6, 40.45], [17.9, 24.6, 40.45], 'liso', JOINT);
  // set-back rooftop volumes
  caja(9, 16.6, 24.6, 26.5, 9.5, 36, 'concreto', 0xc3bcae);
  caja(4.5, 9, 24.6, 27.6, 9.5, 16, 'concreto', 0xaaa79f);
  for (let i = 0; i < 4; i++) caja(10.5, 12, 26.5, 27.2, 14 + i * 5, 16 + i * 5, 'metal', 0x9fa3a6);

  // ---------- PANEL JOINTS ----------
  for (let y = 4.75 + 1.475; y < 23.9; y += 1.475) {
    pano('frente', 6.3, X, y, y + 0.045, Z - 0.012, 'liso', JOINT);
    pano('der', Z, 40.4, y, y + 0.045, X + 0.012, 'liso', JOINT);
  }

  // ---------- WINDOW GRID: 5 office floors ----------
  const rowY = k => 7.7 + 2.95 * k;
  const openF = { '1,0': 1, '0,3': 1, '2,1': 1, '2,4': 1, '1,2': 1 };
  const openD = { '0,0': 1, '0,4': 1, '2,3': 1, '2,4': 1, '4,0': 1, '5,0': 1, '7,1': 1, '8,2': 1, '3,1': 1 };
  for (let k = 0; k < 5; k++) {
    const y0 = rowY(k), y1 = y0 + 1.95, ym = (y0 + y1) / 2;
    for (let c = 0; c < 3; c++) {
      const a = 7.3 + 3.4 * c, b = a + 2.3;
      pano('frente', a, b, y0 - 1.0, y0, Z - 0.03, 'metal', LIGHT);
      ventana('frente', a, b, y0, y1, Z, { vidrio: GLASS, marco: FR, grosor: 0.05, saliente: 0.05, nx: 2, ny: 2 });
      if (openF[c + ',' + k]) {
        const m = a + 1.15;
        pano('frente', m, b - 0.05, ym, y1 - 0.05, Z - 0.055, 'liso', 0x20242a);
        cuad([m, y1 - 0.05, Z - 0.05], [b, y1 - 0.05, Z - 0.05], [b, ym + 0.2, Z - 0.28], [m, ym + 0.2, Z - 0.28], 'vidrio', 0x8296aa);
      }
    }
    for (let c = 0; c < 10; c++) {
      if (k >= 2 && c >= 3 && c <= 6) continue; // large pink glass panel
      const a = 7.2 + 3.2 * c, b = a + 2.2;
      pano('der', a, b, y0 - 1.0, y0, X + 0.03, 'metal', LIGHT);
      ventana('der', a, b, y0, y1, X, { vidrio: GLASS, marco: FR, grosor: 0.05, saliente: 0.05, nx: 2, ny: 2 });
      if (openD[c + ',' + k]) {
        const m = a + 1.1;
        pano('der', m, b - 0.05, ym, y1 - 0.05, X + 0.055, 'liso', 0x20242a);
        cuad([X + 0.05, y1 - 0.05, m], [X + 0.05, y1 - 0.05, b], [X + 0.47, ym + 0.2, b], [X + 0.47, ym + 0.2, m], 'vidrio', 0x9fb0bf);
      }
    }
  }

  // ---------- TOP FLOOR CONTINUOUS STRIP ----------
  ventana('frente', 6.6, 17.4, 21.95, 23.85, Z, { vidrio: 0x7890a6, marco: 0x9aa0a8, grosor: 0.08, saliente: 0.06, nx: 11 });
  for (let i = 0; i < 7; i++) {
    const a = 5.2 + i * 5;
    ventana('der', a, a + 5, 21.95, 23.85, X, { vidrio: 0x7890a6, marco: 0x9aa0a8, grosor: 0.08, saliente: 0.06, nx: 5 });
  }

  // ---------- PINK GLASS PANEL WITH DARK FRAME AND LOGO ----------
  const pa = 16.5, pb = 28.9, py0 = 12.65, py1 = 21.6;
  ventana('der', pa + 0.3, pb - 0.4, py0, py1 - 0.4, X, { vidrio: 0xb58e8c, marco: 0x7d6264, grosor: 0.04, saliente: 0.05, nx: 10, ny: 7 });
  caja(X, X + 0.28, py0, py1, pa, pa + 0.3, 'liso', 0x2f3238);
  caja(X, X + 0.28, py0, py1, pb - 0.4, pb, 'liso', 0x2f3238);
  caja(X, X + 0.28, py1 - 0.4, py1, pa + 0.3, pb - 0.4, 'liso', 0x2f3238);
  const LG = 0x2b2326;
  caja(X, X + 0.2, 16.0, 16.3, 20.1, 25.5, 'liso', LG);
  caja(X, X + 0.2, 16.6, 16.75, 20.1, 25.5, 'liso', LG);
  caja(X, X + 0.2, 18.2, 18.35, 21.0, 24.6, 'liso', LG);
  for (const z of [21.0, 22.15, 23.3, 24.45]) caja(X, X + 0.2, 16.3, 18.2, z, z + 0.15, 'liso', LG);

  // ---------- CURVED STAIR TOWER ----------
  const N = 6;
  const P = (i, b, y) => {
    const t = i / N;
    return [3.25 + 3.05 * t, y, 6.2 - b * Math.sin(Math.PI * t)];
  };
  for (let i = 0; i < N; i++) {
    const strip = (b, y0, y1, m, c) => cuad(P(i, b, y0), P(i + 1, b, y0), P(i + 1, b, y1), P(i, b, y1), m, c);
    const cap = (b, y, c) => cuad(P(i, b, y), P(i + 1, b, y), P(i + 1, 0, y), P(i, 0, y), 'liso', c);
    strip(0.6, 6.7, 21.8, 'liso', 0x555b64);
    cap(0.6, 6.7, 0xb0aca5);
    cap(0.6, 21.8, DARK);
    for (let j = 0; j < 10; j++) strip(0.63, 7.35 + 1.45 * j, 7.9 + 1.45 * j, 'vidrio', (i + j) % 4 === 0 ? 0x8aa3bb : 0x4d6680);
    // balcony at the second floor
    strip(1.1, 3.7, 4.45, 'liso', BROWN);
    cap(1.1, 4.45, 0x77736e);
    cap(1.1, 3.7, 0xb0aca5);
    for (let r = 0; r < 4; r++) strip(1.06, 4.7 + r * 0.24, 4.75 + r * 0.24, 'metal', 0x9b9a96);
    if (i > 0) {
      const q = P(i, 1.04, 0);
      caja(q[0] - 0.025, q[0] + 0.025, 4.45, 5.5, q[2], q[2] + 0.05, 'metal', 0x9b9a96);
    }
  }
  ventana('frente', 3.4, 6.2, 22.1, 23.7, 6.2, { vidrio: 0x46515c, marco: FR, nx: 4 });
  ventana('frente', 3.35, 6.2, 4.5, 6.6, 6.2, { vidrio: 0x4b5660, marco: 0xa3a5a5, nx: 5 });
  pano('frente', 3.25, 6.3, 0, 3.7, 6.17, 'liso', WHITE);
  ventana('frente', 3.7, 6.0, 0.45, 3.1, 6.16, { vidrio: 0x55636d, marco: 0x8f9496, nx: 4 });

  // entrance platform and steps
  caja(3.5, 6.3, 0, 0.45, 1.0, 6.2, 'concreto', 0x9b9792);
  caja(6.3, 7.7, 0, 0.45, 1.0, Z, 'concreto', 0x9b9792);
  caja(3.5, 7.7, 0, 0.3, 0.65, 1.0, 'concreto', 0xa5a19b);
  caja(3.5, 7.7, 0, 0.15, 0.3, 0.65, 'concreto', 0xaeaaa4);

  // ---------- SECOND FLOOR GLAZING ----------
  ventana('frente', 7.0, 9.7, 4.5, 6.65, Z, { vidrio: 0x5a6972, marco: 0xb3b5b5, nx: 3 });
  ventana('frente', 10.5, 16.4, 4.5, 6.65, Z, { vidrio: 0x6b7b80, marco: 0xc9cbca, nx: 4 });
  for (const x of [10.5, 16.3]) caja(x, x + 0.1, 4.5, 6.6, 4.65, Z, 'metal', WHITE);
  for (let i = 0; i < 4; i++) {
    const a = 7.2 + i * 5.25, b = a + 5.0;
    if (i === 1) {
      ventana('der', a, b, 4.5, 6.65, X, { vidrio: 0x858b8c, marco: 0xb3b5b5, nx: 1 });
      for (let j = 1; j < 7; j++) pano('der', a + 0.1, b - 0.1, 4.5 + j * 0.3, 4.53 + j * 0.3, X + 0.07, 'liso', 0x666b6d);
    } else {
      ventana('der', a, b, 4.5, 6.65, X, { vidrio: i === 0 ? 0x506354 : 0x64747a, marco: 0xb3b5b5, nx: 3 });
    }
    // open white vertical casements
    for (const z of [a, b - 0.1]) {
      cuad([X, 4.55, z], [X + 0.38, 4.55, z + 0.22], [X + 0.38, 5.5, z + 0.22], [X, 5.5, z], 'metal', WHITE);
      cuad([X, 5.6, z], [X + 0.38, 5.6, z + 0.22], [X + 0.38, 6.6, z + 0.22], [X, 6.6, z], 'metal', WHITE);
    }
  }

  // ---------- DARK FASCIA OVER THE SHOPS ----------
  const FE = 28.3;
  caja(6.3, 17.95, 3.75, 4.45, 4.7, Z, 'liso', BROWN);
  caja(X, 17.95, 3.75, 4.45, Z, FE, 'liso', BROWN);
  caja(6.3, 18.08, 3.62, 3.75, 4.63, Z, 'metal', 0xd2d0cb);
  caja(X, 18.08, 3.62, 3.75, Z, FE, 'metal', 0xd2d0cb);
  caja(6.3, 17.95, 3.3, 3.62, 4.7, Z, 'liso', 0x4a4240);
  caja(X, 17.95, 3.3, 3.62, Z, FE, 'liso', 0x4a4240);
  cuad([6.3, 3.3, 4.7], [17.95, 3.3, 4.7], [17.95, 3.3, Z], [6.3, 3.3, Z], 'liso', WHITE);
  cuad([X, 3.3, Z], [17.95, 3.3, Z], [17.95, 3.3, FE], [X, 3.3, FE], 'liso', WHITE);

  // ---------- GROUND FLOOR, MAIN FACADE ----------
  const PINK = 0xf0ddd6, MINT = 0x8fd6c8;
  pano('frente', 6.3, 9.6, 0, 3.3, Z - 0.015, 'liso', 0xd8d8d4);
  ventana('frente', 6.6, 9.3, 0.45, 3.0, Z - 0.02, { vidrio: 0x5b686f, marco: 0x9a9d9e, nx: 4 });
  pano('frente', 9.6, X, 0, 3.3, Z - 0.015, 'liso', PINK);
  pano('frente', 15.7, 16.5, 0, 3.3, Z - 0.025, 'liso', MINT);
  ventana('frente', 10.9, 12.9, 0.6, 2.75, Z - 0.02, { vidrio: 0x7a8584, marco: 0xe9e4de, nx: 2 });
  ventana('frente', 13.0, 14.0, 0.05, 2.75, Z - 0.02, { vidrio: 0x46525a, marco: 0x2c2c2e });
  ventana('frente', 14.1, 15.7, 0.6, 2.75, Z - 0.02, { vidrio: 0x7a8584, marco: 0xe9e4de });
  aviso('frente', 11.6, 13.2, 2.82, 3.25, Z - 0.05, 'Popsy', { fondo: PINK, tinta: 0xd9642b });
  // ice cream mural
  const cono = (f) => {
    cuad(f(0, 0.5), f(0, 0.5), f(0.3, 1.5), f(-0.3, 1.5), 'liso', 0xe59ab0);
    cuad(f(-0.36, 1.5), f(0.36, 1.5), f(0.28, 2.0), f(-0.28, 2.0), 'liso', 0xd7668a);
    cuad(f(-0.26, 2.0), f(0.26, 2.0), f(0.1, 2.55), f(-0.1, 2.55), 'liso', 0xe58aa5);
  };
  cono((d, y) => [10.25 + d, y, Z - 0.04]);

  // ---------- GROUND FLOOR, LONG RIGHT SIDE ----------
  pano('der', Z, 12.4, 0, 3.3, X + 0.015, 'liso', PINK);
  pano('der', 10.6, 12.4, 0, 3.3, X + 0.025, 'liso', MINT);
  pano('der', 6.6, 10.6, 0, 0.6, X + 0.025, 'liso', 0xe9e6e2);
  pano('der', 9.6, 10.6, 0, 0.6, X + 0.03, 'liso', MINT);
  cono((d, y) => [X + 0.04, y, 6.15 + d]);
  ventana('der', 6.7, 10.5, 0.65, 2.75, X + 0.02, { vidrio: 0x5c6564, marco: 0xe9e4de, nx: 3 });
  ventana('der', 10.9, 12.0, 0.05, 2.7, X + 0.02, { vidrio: 0x52625f, marco: 0xd5dcd8 });
  aviso('der', 6.5, 8.1, 2.8, 3.27, X + 0.06, 'Popsy', { fondo: PINK, tinta: 0xd9642b });
  aviso('der', 9.9, 11.9, 2.8, 3.2, X + 0.06, 'COLO JUGOS', { fondo: MINT, tinta: 0x5b7a2c });
  // round blade sign near the corner
  caja(X, X + 0.4, 2.55, 3.05, 5.2, 5.28, 'liso', 0xc9a878);

  pano('der', 12.4, 26.2, 0, 3.3, X + 0.015, 'liso', 0x2e2c30);
  ventana('der', 12.7, 13.9, 0.05, 2.9, X + 0.02, { vidrio: 0x2a3036, marco: 0x1d1d20 });
  ventana('der', 14.2, 17.0, 0.7, 2.5, X + 0.02, { vidrio: 0x76868a, marco: 0xb8babb, nx: 2 });
  aviso('der', 14.0, 17.1, 2.55, 3.22, X + 0.1, 'Notaria 35', { fondo: 0x26408e, tinta: 0xffffff });
  pano('der', 17.3, 21.2, 2.6, 2.7, X + 0.06, 'liso', 0xe0c02c);
  aviso('der', 17.5, 21.0, 2.75, 3.2, X + 0.05, 'NOTARIA TREINTA Y CINCO', { fondo: 0x2e2c30, tinta: 0xc9c9c9 });
  ventana('der', 17.4, 20.0, 0.7, 2.55, X + 0.02, { vidrio: 0x7f918f, marco: 0xa9acad, nx: 2 });
  ventana('der', 20.2, 21.3, 0.05, 2.55, X + 0.02, { vidrio: 0x3b4348, marco: 0x1d1d20 });
  ventana('der', 21.6, 22.7, 0.05, 2.9, X + 0.02, { vidrio: 0x3b4348, marco: 0x8f9293 });
  ventana('der', 23.0, 25.9, 0.7, 2.9, X + 0.02, { vidrio: 0x83999a, marco: 0xa9acad, nx: 2 });
  pano('der', 26.2, FE, 0, 3.3, X + 0.015, 'liso', STONE);
  ventana('der', 26.7, 27.9, 0.05, 2.9, X + 0.02, { vidrio: 0x343b40, marco: 0x3a3533, nx: 2 });

  // ---------- CARTIER BOUTIQUE (two-storey stone volume) ----------
  const CX = 17.92, GR = 0x5a5d62;
  caja(X, CX, 0, 6.72, FE, 40.4, 'liso', STONE);
  pano('der', FE, 40.4, 3.2, 3.23, CX + 0.01, 'liso', 0xa9a297);
  for (const z of [29.1, 33.9, 39.2]) pano('der', z, z + 0.025, 0, 6.7, CX + 0.01, 'liso', 0xb5aea3);
  for (const a of [29.9, 34.25]) {
    const b = a + 3.7;
    caja(CX, CX + 0.06, 0, 6.6, a, b, 'liso', GR);
    pano('der', a, b, 3.2, 3.26, CX + 0.07, 'liso', 0x3c3e42);
    for (let i = 0; i < 2; i++) {
      const u = a + 0.42 + i * 1.5, v = u + 1.36, p = CX + 0.06;
      pano('der', u, v, 0.1, 1.05, p + 0.012, 'liso', 0x80705c);
      ventana('der', u, v, 1.1, 2.95, p, { vidrio: 0x4c5f4a, marco: 0x9aa070, grosor: 0.09, saliente: 0.05 });
      ventana('der', u, v, 3.9, 6.3, p, { vidrio: 0x4b545b, marco: 0x3c3e42, saliente: 0.03 });
      // white sloped awnings
      cuad([p + 0.04, 6.3, u], [p + 0.04, 6.3, v], [18.18, 4.15, v], [18.18, 4.15, u], 'liso', 0xf1eee6);
      cuad([18.18, 4.15, u], [18.18, 4.15, v], [18.18, 3.95, v], [18.18, 3.95, u], 'liso', 0xe2ded4);
      for (const s of [u, v]) cuad([p, 6.3, s], [p, 4.15, s], [18.18, 4.15, s], [p + 0.04, 6.3, s], 'liso', 0xe2ded4);
    }
  }
  aviso('der', 38.3, 40.1, 1.25, 1.85, CX + 0.03, 'Cartier', { fondo: STONE, tinta: 0x4a3b2c });
  caja(CX, CX + 0.05, 2.05, 2.45, 38.95, 39.45, 'metal', 0x5b4632);
  caja(CX, CX + 0.05, 2.45, 2.65, 39.08, 39.32, 'metal', 0x5b4632);

  // ---------- BACK (inferred) ----------
  for (let k = 0; k < 7; k++) {
    const y = k === 0 ? 4.8 : 7.7 + 2.95 * (k - 1);
    if (y + 1.5 > 24) continue;
    for (let c = 0; c < 2; c++) {
      const a = 10.3 + c * 3;
      ventana('fondo', a, a + 2.1, y, y + 1.5, 41.5, { vidrio: GLASS, marco: FR, nx: 2 });
      const d = 1.6 + c * 3.9;
      ventana('fondo', d, d + 2.1, y, y + 1.5, 29.6, { vidrio: GLASS, marco: FR, nx: 2 });
    }
  }
  pano('fondo', 11.5, 14, 0, 2.8, 41.52, 'metal', 0x6b6f73);
}
