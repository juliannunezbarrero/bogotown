export const medidas = { ancho: 10.0, fondo: 15.3, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.0, D = 15.3;
  const BLANCO = 0xe6e5e2, NEGRO = 0x222227, MARCO = 0xdcdcda, GRIS = 0x8b8b88;
  const ROJIZO = 0x5e3028, VERDE = 0x3f5f38, ORO = 0xc9a25c, TUL = 0xc3d6c8;

  // ---------- Massing ----------
  caja(0, W, 0, 6.45, 0.4, D, 'liso', BLANCO);
  // front wall, leaving the entrance recessed
  caja(0, 3.3, 0, 3.1, 0, 0.4, 'liso', BLANCO);
  caja(6.05, W, 0, 3.1, 0, 0.4, 'liso', BLANCO);
  caja(0, W, 3.1, 6.45, 0, 0.4, 'liso', BLANCO);

  // black sign fascia and parapets
  caja(0, W, 5.82, 6.8, -0.14, 0.2, 'liso', NEGRO);
  caja(0, W, 6.8, 6.85, -0.18, 0.24, 'metal', 0x37373b);
  caja(0, 0.18, 6.45, 6.75, 0.2, D, 'liso', 0xd2d1cc);
  caja(W - 0.18, W, 6.45, 6.75, 0.2, D, 'liso', 0xd2d1cc);
  caja(0.18, W - 0.18, 6.45, 6.75, D - 0.18, D, 'liso', 0xd2d1cc);
  techo(0.18, W - 0.18, 0.2, D - 0.18, 6.47, 'concreto', 0x85837d);

  // grey base strip
  caja(0, 3.3, 0, 0.14, -0.03, 0, 'concreto', 0xa9a69f);
  caja(6.05, W, 0, 0.14, -0.03, 0, 'concreto', 0xa9a69f);

  // ---------- Helpers ----------
  // printed bridal gown: strips between profile points
  const vestido = (pts, base, z) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      cuad([a[0], base, z], [b[0], base, z], [b[0], b[1], z], [a[0], a[1], z], 'liso', i % 2 ? TUL : 0xcfdfd3);
    }
  };
  // casement leaf standing ajar, hinged at xh
  const hoja = (xh, xf, y0, y1) => {
    const z0 = -0.05, z1 = -0.3, g = 0.055;
    const P = (t, y) => [xh + (xf - xh) * t, y, z0 + (z1 - z0) * t];
    const q = (t0, t1, a, b, m, c) => cuad(P(t0, a), P(t1, a), P(t1, b), P(t0, b), m, c);
    q(0.16, 0.84, y0 + g, y1 - g, 'vidrio', 0x8fa0a6);
    q(0, 0.16, y0, y1, 'metal', MARCO);
    q(0.84, 1, y0, y1, 'metal', MARCO);
    q(0.16, 0.84, y0, y0 + g, 'metal', MARCO);
    q(0.16, 0.84, y1 - g, y1, 'metal', MARCO);
  };

  // ---------- Upper floor windows ----------
  const Y0 = 3.83, Y1 = 5.77;
  const op = (vidrio) => ({ vidrio, marco: MARCO, grosor: 0.055, saliente: 0.06 });

  // left bay
  ventana('frente', 0.12, 0.55, Y0, 4.45, 0, op(ROJIZO));
  ventana('frente', 0.12, 0.55, 4.45, Y1, 0, op(ROJIZO));
  ventana('frente', 0.55, 2.75, Y0, Y1, 0, op(ROJIZO));
  ventana('frente', 2.75, 3.12, Y0, 4.45, 0, op(0x4b3430));
  ventana('frente', 2.75, 3.12, 4.45, Y1, 0, op(0x4b3430));
  hoja(3.1, 2.8, 4.45, Y1);

  // centre bay with bridal print
  ventana('frente', 3.4, 3.78, Y0, 4.45, 0, op(0x55753f));
  ventana('frente', 3.4, 3.78, 4.45, Y1, 0, op(0x55753f));
  ventana('frente', 3.78, 5.72, Y0, Y1, 0, op(0x35522a));
  ventana('frente', 5.72, 6.02, Y0, 4.45, 0, op(0x55753f));
  ventana('frente', 5.72, 6.02, 4.45, Y1, 0, op(0x55753f));
  pano('frente', 3.84, 5.66, 3.89, 5.3, -0.035, 'liso', 0x6d9a3c);
  vestido([[3.86, 4.45], [4.0, 4.95], [4.12, 5.5], [4.36, 5.58], [4.6, 5.1], [4.9, 4.65], [5.25, 4.3], [5.64, 4.1]], 3.92, -0.048);
  hoja(3.42, 3.72, 4.45, Y1);

  // right bay
  ventana('frente', 6.38, 6.7, Y0, 4.45, 0, op(0x3b4b50));
  ventana('frente', 6.38, 6.7, 4.45, Y1, 0, op(0x3b4b50));
  ventana('frente', 6.7, 9.42, Y0, Y1, 0, op(0x6b3423));
  ventana('frente', 9.42, 9.88, Y0, 4.45, 0, op(ROJIZO));
  ventana('frente', 9.42, 9.88, 4.45, Y1, 0, op(ROJIZO));
  hoja(6.4, 6.68, 4.45, Y1);

  // gowns displayed behind the upper glass, as muted silhouettes
  const maniqui = (x, c) => {
    cuad([x - 0.24, 3.9, -0.04], [x + 0.24, 3.9, -0.04], [x + 0.09, 4.75, -0.04], [x - 0.09, 4.75, -0.04], 'liso', c);
    cuad([x - 0.09, 4.75, -0.04], [x + 0.09, 4.75, -0.04], [x + 0.15, 5.2, -0.04], [x - 0.15, 5.2, -0.04], 'liso', c);
  };
  maniqui(1.0, 0x8a5048);
  maniqui(1.75, 0x7d3b33);
  maniqui(7.4, 0x95594f);
  maniqui(8.2, 0x9b6258);
  maniqui(9.0, 0x8e5145);

  // sills
  caja(0.08, 3.16, 3.77, 3.83, -0.08, 0, 'liso', 0xb9b8b4);
  caja(3.36, 6.06, 3.77, 3.83, -0.08, 0, 'liso', 0xb9b8b4);
  caja(6.34, 9.92, 3.77, 3.83, -0.08, 0, 'liso', 0xb9b8b4);

  // ---------- Ground floor display windows ----------
  const S0 = 0.42, S1 = 3.03;
  ventana('frente', 0.2, 0.62, S0, S1, 0, op(0x34463a));
  ventana('frente', 0.62, 3.05, S0, S1, 0, op(VERDE));
  ventana('frente', 6.36, 6.78, S0, S1, 0, op(0x34463a));
  ventana('frente', 6.78, 9.4, S0, S1, 0, op(VERDE));
  ventana('frente', 9.4, 9.85, S0, S1, 0, op(0x34463a));
  pano('frente', 0.68, 2.99, 0.48, 1.7, -0.035, 'liso', 0x55784a);
  pano('frente', 6.84, 9.34, 0.48, 1.6, -0.035, 'liso', 0x55784a);
  vestido([[0.75, 1.5], [0.88, 2.55], [1.0, 2.9], [1.2, 2.85], [1.4, 2.2], [1.7, 1.6], [2.1, 1.1], [2.9, 0.65]], 0.5, -0.048);
  vestido([[6.86, 1.15], [7.15, 1.5], [7.4, 2.25], [7.65, 2.3], [7.95, 1.75], [8.35, 1.45], [8.8, 1.38], [9.32, 1.6]], 0.5, -0.048);
  // horizontal security bars
  for (let i = 0; i < 11; i++) {
    const y = 0.66 + i * 0.215;
    caja(0.2, 3.05, y, y + 0.018, -0.08, -0.055, 'metal', 0xb9bdb9);
    caja(6.36, 9.85, y, y + 0.018, -0.08, -0.055, 'metal', 0xb9bdb9);
  }
  caja(0.15, 3.1, 0.35, 0.42, -0.09, 0, 'liso', 0xc9c8c4);
  caja(6.31, 9.9, 0.35, 0.42, -0.09, 0, 'liso', 0xc9c8c4);

  // ---------- Recessed entrance ----------
  caja(3.3, 6.05, 0, 0.12, -0.12, 0.4, 'concreto', 0x8f8c86);
  caja(4.7, 5.8, 0.12, 0.14, -0.08, 0.32, 'liso', 0x2c2c2e);
  const puerta = { vidrio: 0x2d3336, marco: 0xa9acac, grosor: 0.06, saliente: 0.05 };
  ventana('frente', 3.34, 4.62, 0.12, 2.75, 0.4, { vidrio: 0x2d3336, marco: 0xa9acac, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
  ventana('frente', 4.62, 5.32, 0.12, 2.75, 0.4, puerta);
  ventana('frente', 5.32, 6.01, 0.12, 2.75, 0.4, puerta);
  caja(5.22, 5.26, 1.0, 1.6, 0.29, 0.4, 'metal', 0xd0d0d0);
  caja(5.38, 5.42, 1.0, 1.6, 0.29, 0.4, 'metal', 0xd0d0d0);
  // folded security shutter, left leaf
  for (let i = 0; i < 11; i++) {
    const y = 0.35 + i * 0.215;
    caja(3.34, 4.62, y, y + 0.018, 0.31, 0.4, 'metal', 0xa9acac);
  }
  pano('frente', 3.5, 3.9, 2.05, 2.3, 0.33, 'liso', 0xdedbd0);
  // lintel with street address
  caja(3.3, 6.05, 2.75, 3.1, 0.05, 0.4, 'liso', 0xd9d8d4);
  aviso('frente', 3.7, 5.65, 2.8, 3.04, 0.035, 'CRA 12A N 78-61', { fondo: 0xd9d8d4, tinta: 0x222222 });

  // glass canopy with tie rods
  inclinado(3.15, 6.2, 3.1, -0.85, 3.22, 0, 'vidrio', 0xa9b4b5);
  caja(3.15, 6.2, 3.07, 3.11, -0.88, -0.84, 'metal', GRIS);
  for (const x of [3.35, 4.68, 6.0]) {
    cuad([x - 0.015, 3.11, -0.85], [x + 0.015, 3.11, -0.85], [x + 0.015, 3.57, 0], [x - 0.015, 3.57, 0], 'metal', GRIS);
    caja(x - 0.02, x + 0.02, 3.08, 3.12, -0.85, 0, 'metal', GRIS);
    caja(x - 0.05, x + 0.05, 3.52, 3.62, -0.04, 0, 'metal', GRIS);
  }

  // ---------- Signs and logo ----------
  aviso('frente', 3.25, 6.95, 5.87, 6.75, -0.155, 'Moreen Bridal', { fondo: NEGRO, tinta: ORO });
  aviso('frente', 6.65, 9.82, 3.25, 3.66, -0.015, 'www.MoreenBridal.com', { fondo: BLANCO, tinta: 0x1b1b1d });

  // tuxedo emblem: bow tie, lapels, buttons
  const zl = -0.03, cx = 1.55, T = 0x17171a;
  cuad([cx - 0.17, 3.62, zl], [cx, 3.67, zl], [cx, 3.71, zl], [cx - 0.17, 3.76, zl], 'liso', T);
  cuad([cx + 0.17, 3.62, zl], [cx, 3.67, zl], [cx, 3.71, zl], [cx + 0.17, 3.76, zl], 'liso', T);
  for (const s of [-1, 1]) {
    cuad([cx + s * 0.02, 3.06, zl], [cx + s * 0.31, 3.36, zl], [cx + s * 0.27, 3.5, zl], [cx + s * 0.15, 3.44, zl], 'liso', T);
    cuad([cx + s * 0.15, 3.44, zl], [cx + s * 0.27, 3.5, zl], [cx + s * 0.38, 3.56, zl], [cx + s * 0.19, 3.65, zl], 'liso', T);
  }
  for (const y of [3.3, 3.41, 3.52]) caja(cx - 0.018, cx + 0.018, y, y + 0.036, -0.03, 0, 'liso', T);

  // ---------- Back facade (inferred) ----------
  const atras = { vidrio: 0x46545a, marco: MARCO, nx: 3, ny: 1 };
  ventana('fondo', 0.9, 3.3, 4.1, 5.5, D, atras);
  ventana('fondo', 3.9, 6.1, 4.1, 5.5, D, atras);
  ventana('fondo', 6.7, 9.1, 4.1, 5.5, D, atras);
  ventana('fondo', 0.9, 3.3, 1.0, 2.5, D, atras);
  ventana('fondo', 6.7, 9.1, 1.0, 2.5, D, atras);
  caja(4.4, 5.5, 0, 2.25, D - 0.1, D, 'metal', 0x6d706f);
  pano('fondo', 4.45, 5.45, 0.05, 2.2, D, 'metal', 0x6d706f);

  // ---------- Roof equipment ----------
  caja(8.75, 8.93, 6.45, 7.6, 2.4, 2.58, 'metal', 0x9b9d9c);
  caja(9.38, 9.43, 6.45, 7.2, 2.4, 2.45, 'metal', GRIS);
  // satellite dish as an octagon
  const r = 0.24, dy = 7.22, dx = 9.42, k = 0.41;
  cuad([dx - r, dy - r * k, 2.39], [dx + r, dy - r * k, 2.39], [dx + r, dy + r * k, 2.39], [dx - r, dy + r * k, 2.39], 'metal', 0xb8bab8);
  cuad([dx - r, dy + r * k, 2.39], [dx + r, dy + r * k, 2.39], [dx + r * k, dy + r, 2.39], [dx - r * k, dy + r, 2.39], 'metal', 0xb8bab8);
  cuad([dx - r * k, dy - r, 2.39], [dx + r * k, dy - r, 2.39], [dx + r, dy - r * k, 2.39], [dx - r, dy - r * k, 2.39], 'metal', 0xb8bab8);
  // TV aerial on the left
  caja(1.1, 1.13, 6.45, 7.5, 2.5, 2.53, 'metal', GRIS);
  caja(0.8, 1.43, 7.38, 7.4, 2.5, 2.53, 'metal', GRIS);
  caja(0.9, 1.33, 7.2, 7.22, 2.5, 2.53, 'metal', GRIS);
  // rooflight over the rear half
  caja(3.8, 6.2, 6.45, 6.7, 8, 10.4, 'liso', 0xc4c3be);
  techo(3.9, 6.1, 8.1, 10.3, 6.72, 'vidrio', 0x7f9297);
}
