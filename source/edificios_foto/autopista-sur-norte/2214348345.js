export const medidas = { ancho: 25.7, fondo: 13.0, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 25.66, D = 12.9, C = 0.32, XC = W - C;
  const Y1 = 4.5, Y2 = 5.95, Y3 = 7.55, Y4 = 9.0;
  const BRICK = 0x8a5a4a, BRICKD = 0x75483b, JOINT = 0x553429;
  const WHITE = 0xd6d5cf, BLUE = 0x1f4a8c, BEIGE = 0xc9bda6, DARK = 0x2a2624;
  const GLASS = 0x3b3c44, IRON = 0x2b2523, SIGNW = 0xe9ebea, SIGNB = 0x2472ae;

  // box with a visible underside
  const box = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };
  // chamfered front-right corner
  const chaflan = (y0, y1, m, c) => {
    cuad([XC, y0, 0], [W, y0, C], [W, y1, C], [XC, y1, 0], m, c);
    for (const y of [y0, y1])
      cuad([XC, y, 0], [W, y, C], [XC, y, C], [XC, y, C / 2], m, c);
  };

  // ---------- GROUND FLOOR ----------
  caja(0, W, 0, 0.12, 0, D, 'concreto', 0x77736d);
  caja(0, 24.5, 0.12, Y1, 6, D, 'liso', WHITE);
  caja(0, 0.3, 0.12, Y1, 0.15, 6, 'liso', WHITE);
  caja(8.7, 9.1, 0.12, Y1, 0.3, 6, 'liso', WHITE);
  // soffit of the overhanging upper floor
  cuad([0, Y1 - 0.015, 0.02], [XC, Y1 - 0.015, 0.02], [XC, Y1 - 0.015, D], [0, Y1 - 0.015, D], 'liso', 0x8f8b84);
  cuad([XC, Y1 - 0.015, C], [W, Y1 - 0.015, C], [W, Y1 - 0.015, D], [XC, Y1 - 0.015, D], 'liso', 0x8f8b84);

  // left bay: garage with grey metal door
  caja(0.3, 4.4, 0.12, Y1, 2.6, 2.85, 'liso', WHITE);
  pano('frente', 0.5, 4.2, 0.12, 3.5, 2.58, 'metal', 0x74777a);
  for (let i = 0; i <= 12; i++) {
    const x = 0.5 + i * 0.3;
    caja(x, x + 0.05, 0.12, 3.5, 2.53, 2.6, 'metal', 0x5c5f62);
  }
  caja(4.4, 4.9, 0.12, Y1, 0.2, 2.9, 'liso', WHITE);
  box(0.3, 4.4, 3.6, Y1, 0.2, 0.5, 'liso', WHITE);

  // second bay: white lintel and barred gate
  box(4.9, 8.7, 3.55, Y1, 0.3, 0.6, 'liso', WHITE);
  pano('frente', 4.9, 8.7, 0.12, 1.6, 5.98, 'liso', BLUE);
  ventana('frente', 5.3, 8.3, 1.8, 3.3, 5.98, { vidrio: 0x2b3036, marco: DARK, nx: 3 });
  for (let i = 0; i <= 24; i++) {
    const x = 4.93 + i * 0.153;
    caja(x, x + 0.04, 0.12, 3.05, 0.42, 0.46, 'metal', IRON);
  }
  for (const y of [0.25, 1.6, 2.8]) caja(4.9, 8.7, y, y + 0.07, 0.4, 0.48, 'metal', IRON);
  caja(6.75, 6.87, 0.12, 3.1, 0.38, 0.5, 'metal', IRON);
  pano('frente', 7.9, 8.55, 1.3, 2.6, 0.37, 'liso', 0xe3e6df);
  pano('frente', 7.97, 8.48, 2.15, 2.5, 0.36, 'liso', 0x4c9a55);
  pano('frente', 7.97, 8.48, 1.4, 1.65, 0.36, 'liso', 0x3a3a3a);

  // side wall with blue dado and information poster
  pano('der', 0.3, 6, 0.12, 1.65, 9.12, 'liso', BLUE);
  pano('frente', 8.7, 9.1, 0.12, 1.65, 0.28, 'liso', 0xc4c5c2);
  pano('der', 1.5, 4.3, 2.05, 3.85, 9.13, 'liso', 0x24498a);
  pano('der', 1.5, 4.3, 2.05, 2.3, 9.14, 'liso', 0xdfe5ea);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++)
    pano('der', 1.8 + i * 0.8, 2.4 + i * 0.8, 2.5 + j * 0.42, 2.78 + j * 0.42, 9.14, 'liso', 0xcfd9e4);

  // workshop back wall
  pano('frente', 9.12, 24.5, 0.12, 1.65, 5.98, 'liso', BLUE);
  rejilla(9.4, 17.2, 3.35, 4.3, 5, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 5.97, { vidrio: 0x24282d, marco: DARK }), { margenX: 0.03, margenY: 0 });
  caja(9.5, 11.0, 0.12, 2.7, 5.9, 6, 'metal', 0x25282e);
  rejilla(11.4, 17.2, 1.25, 2.7, 3, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 5.96, { vidrio: 0x2b3036, marco: DARK, nx: 2 }), { margenX: 0.12, margenY: 0 });
  ventana('frente', 17.6, 19.8, 0.15, 3.9, 5.95, { vidrio: 0x2a2d32, marco: DARK, nx: 2, ny: 2 });
  pano('frente', 20.6, 23.2, 1.9, 3.9, 5.96, 'liso', 0x2f5d8f);
  cuad([21.0, 2.2, 5.94], [22.5, 2.1, 5.94], [22.9, 3.3, 5.94], [21.6, 3.5, 5.94], 'liso', 0xb9c3c9);

  // free-standing columns, white with blue base
  for (const [x, z] of [[15.75, 1.0], [17.8, 4.2], [23.7, 1.0], [23.95, 3.9]]) {
    caja(x, x + 0.5, 1.65, Y1, z, z + 0.5, 'liso', WHITE);
    caja(x, x + 0.5, 0.12, 1.65, z, z + 0.5, 'liso', BLUE);
  }
  // fluorescent fittings
  for (const x of [11, 13.6]) box(x, x + 1.3, Y1 - 0.12, Y1, 2.4, 2.55, 'liso', 0xe5e5e0);

  // right side and back, ground floor
  pano('der', 6, D, 0.12, 1.65, 24.52, 'liso', BLUE);
  rejilla(6.4, 12.6, 2.2, 3.6, 3, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, 24.52, { vidrio: GLASS, marco: DARK, nx: 2 }), { margenX: 0.25, margenY: 0 });
  rejilla(0.8, 24.0, 2.5, 3.6, 7, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, D, { vidrio: GLASS, marco: DARK, nx: 2 }), { margenX: 0.7, margenY: 0 });

  // ---------- LOWER BRICK BAND ----------
  caja(0, XC, Y1, Y2, 0, D, 'ladrillo', BRICK);
  caja(XC, W, Y1, Y2, C, D, 'ladrillo', BRICK);
  chaflan(Y1, Y2, 'ladrillo', BRICK);

  // ---------- RECESSED WINDOW STRIP ----------
  const ZV = 0.32, XV = 25.15;
  caja(0, XV, Y2, Y3, ZV, D, 'liso', BEIGE);
  pano('frente', 0.25, XV, Y2, Y3, ZV - 0.01, 'metal', DARK);
  caja(0, 0.25, Y2, Y3, 0, ZV, 'ladrillo', BRICK);
  cuad([0.25, Y3 - 0.01, 0.01], [XC, Y3 - 0.01, 0.01], [XC, Y3 - 0.01, ZV], [0.25, Y3 - 0.01, ZV], 'liso', 0x6d5148);
  cuad([XV, Y3 - 0.01, C], [W, Y3 - 0.01, C], [W, Y3 - 0.01, D], [XV, Y3 - 0.01, D], 'liso', 0x9a8f80);
  // 13 modules: one wide pane + one narrow pane
  const N = 13, X0 = 0.3, M = (XV - 0.03 - X0) / N;
  for (let i = 0; i < N; i++) {
    const a = X0 + i * M;
    ventana('frente', a + 0.03, a + M * 0.76, Y2 + 0.04, Y3 - 0.04, ZV - 0.02,
      { vidrio: GLASS, marco: IRON, grosor: 0.06, saliente: 0.05 });
    ventana('frente', a + M * 0.785, a + M - 0.03, Y2 + 0.04, Y3 - 0.04, ZV - 0.02,
      { vidrio: 0x45444a, marco: IRON, grosor: 0.05, saliente: 0.05 });
  }
  // right side windows
  ventana('der', 0.4, 1.7, Y2 + 0.04, Y3 - 0.04, XV + 0.01, { vidrio: GLASS, marco: IRON });
  rejilla(2.8, 12.4, Y2 + 0.04, Y3 - 0.04, 4, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, XV + 0.01, { vidrio: GLASS, marco: IRON, nx: 2 }), { margenX: 0.35, margenY: 0 });

  // ---------- UPPER BRICK BAND, PARAPET AND ROOF ----------
  caja(0, XC, Y3, Y4, 0, 0.25, 'ladrillo', BRICK);
  caja(0, 0.25, Y3, Y4, 0.25, D, 'ladrillo', BRICK);
  caja(XC, W, Y3, Y4, C, D, 'ladrillo', BRICK);
  caja(0.25, XC, Y3, Y4, D - 0.25, D, 'ladrillo', BRICK);
  chaflan(Y3, Y4, 'ladrillo', BRICK);
  caja(0.25, XC, Y3, 8.45, 0.25, D - 0.25, 'concreto', 0x8d8a84);
  techo(0.25, XC, 0.25, D - 0.25, 8.47, 'concreto', 0x85827c);
  // light coping
  const COP = 0xa59a88;
  caja(0, XC, Y4, Y4 + 0.07, -0.03, 0.28, 'concreto', COP);
  caja(0, 0.28, Y4, Y4 + 0.07, 0.28, D, 'concreto', COP);
  caja(XC - 0.02, W, Y4, Y4 + 0.07, C, D, 'concreto', COP);
  caja(0.28, XC - 0.02, Y4, Y4 + 0.07, D - 0.28, D, 'concreto', COP);
  chaflan(Y4, Y4 + 0.07, 'concreto', COP);

  // soldier courses at the foot of both bands
  for (const y of [Y1, Y3]) {
    pano('frente', 0, XC, y, y + 0.27, -0.012, 'ladrillo', BRICKD);
    pano('der', C, D, y, y + 0.27, W + 0.012, 'ladrillo', BRICKD);
    for (let x = 0.1; x < XC; x += 0.2)
      pano('frente', x, x + 0.025, y, y + 0.27, -0.022, 'liso', JOINT);
    for (let z = C + 0.1; z < D; z += 0.2)
      pano('der', z, z + 0.025, y, y + 0.27, W + 0.022, 'liso', JOINT);
  }
  // thin shadow course at the top of the lower band
  pano('frente', 0, XC, Y2 - 0.09, Y2, -0.012, 'ladrillo', BRICKD);

  // back facade: plaster with windows on the upper storey
  pano('fondo', 0, W, Y1, Y2, D + 0.012, 'liso', BEIGE);
  pano('fondo', 0, W, Y3, Y4, D + 0.012, 'liso', BEIGE);
  rejilla(0.6, 24.8, Y2 + 0.1, Y3 - 0.1, 9, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, D, { vidrio: GLASS, marco: IRON, nx: 2 }), { margenX: 0.35, margenY: 0 });

  // rooftop: stair housing, tanks, antenna
  caja(17.5, 21.5, 8.45, 10.2, 8.8, 12.3, 'liso', BEIGE);
  caja(17.4, 21.6, 10.2, 10.3, 8.7, 12.4, 'concreto', 0x96918a);
  caja(18.2, 19.1, 8.47, 10.0, 8.74, 8.8, 'metal', 0x5b5d60);
  caja(4.0, 5.3, 8.45, 9.4, 3.0, 4.3, 'liso', 0x24262a);
  caja(4.2, 5.1, 9.4, 9.6, 3.2, 4.1, 'liso', 0x1c1e21);
  caja(14.5, 15.7, 8.45, 9.7, 9.5, 10.7, 'liso', 0x2b5f9c);
  caja(8.0, 8.05, 8.45, 10.5, 1.5, 1.55, 'metal', 0x8c8f92);
  caja(7.93, 8.12, 8.45, 9.4, 1.43, 1.62, 'metal', 0xb9bbbb);

  // ---------- SIGN: SOLO FRENOS AUTOPISTA / INCOLBEST ----------
  const SX0 = 16.3, SX1 = 25.45, SY0 = 3.4, SZ = -0.3;
  box(SX0, SX1, SY0, Y1, SZ, 0.15, 'liso', SIGNW);
  caja(SX0, SX1, SY0 - 0.05, SY0 + 0.02, SZ - 0.03, 0.15, 'metal', 0x3a3a3a);
  caja(SX0, SX1, Y1 - 0.03, Y1 + 0.02, SZ - 0.03, 0, 'metal', 0x55524e);
  aviso('frente', 16.5, 21.8, 3.84, 4.4, SZ - 0.02, 'SOLO FRENOS AUTOPISTA', { fondo: SIGNW, tinta: SIGNB });
  aviso('frente', 17.9, 20.5, 3.47, 3.79, SZ - 0.02, 'PUNTO DE SERVICIO', { fondo: SIGNB, tinta: 0xffffff });
  aviso('frente', 21.95, 24.3, 3.68, 4.2, SZ - 0.02, 'INCOLBEST', { fondo: SIGNW, tinta: 0x1b5fa3 });
  // road-shaped swoosh
  const q = (a, b, c, d, z, col) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  q([23.95, 3.44], [25.4, 3.44], [25.4, 4.42], [25.3, 4.42], SZ - 0.025, SIGNB);
  q([24.3, 3.44], [24.48, 3.44], [25.32, 4.38], [25.29, 4.38], SZ - 0.035, SIGNW);
  q([24.8, 3.44], [24.95, 3.44], [25.36, 4.38], [25.33, 4.38], SZ - 0.035, SIGNW);
  // small emblem beside the brand name
  q([24.42, 4.24], [24.54, 4.16], [24.66, 4.24], [24.54, 4.32], SZ - 0.02, SIGNB);

  // ---------- SIGN: ELPERITO.COM ----------
  const EZ = -0.8;
  box(0.15, 5.3, 3.5, 4.85, EZ, 0.3, 'liso', SIGNW);
  box(0.15, 5.3, 2.75, 3.5, EZ, EZ + 0.15, 'liso', 0xe6d95c);
  pano('frente', 0.15, 5.3, 4.72, 4.79, EZ - 0.015, 'liso', 0x2c5fa8);
  pano('frente', 0.15, 5.3, 3.56, 3.63, EZ - 0.015, 'liso', 0x2c5fa8);
  aviso('frente', 1.35, 4.35, 3.75, 4.6, EZ - 0.02, 'Elperito.com', { fondo: SIGNW, tinta: 0x26282e });
  // round car logo (octagon)
  const cx = 0.78, cy = 4.18, r = 0.42;
  const pt = (k) => [cx + r * Math.cos(Math.PI * (k + 0.5) / 4), cy + r * Math.sin(Math.PI * (k + 0.5) / 4)];
  q(pt(0), pt(1), pt(2), pt(3), EZ - 0.02, 0x2463b0);
  q(pt(3), pt(4), pt(7), pt(0), EZ - 0.02, 0x2463b0);
  q(pt(4), pt(5), pt(6), pt(7), EZ - 0.02, 0x2463b0);
  pano('frente', 0.53, 1.03, 4.05, 4.2, EZ - 0.03, 'liso', 0xffffff);
  q([0.6, 4.2], [0.96, 4.2], [0.89, 4.36], [0.67, 4.36], EZ - 0.03, 0xffffff);
  pano('frente', 0.57, 0.67, 3.97, 4.05, EZ - 0.03, 'liso', 0xffffff);
  pano('frente', 0.89, 0.99, 3.97, 4.05, EZ - 0.03, 'liso', 0xffffff);
  pano('frente', 4.55, 5.1, 3.95, 4.4, EZ - 0.02, 'liso', 0x3a78bd);
  aviso('frente', 1.9, 3.5, 2.87, 3.38, EZ - 0.02, 'mercado libre', { fondo: 0xe6d95c, tinta: 0x2d3a66 });
  aviso('frente', 3.8, 5.0, 2.87, 3.38, EZ - 0.02, 'tucarro', { fondo: 0xe6d95c, tinta: 0x2d3a66 });
  // sign posts
  caja(0.15, 0.23, 0, 3.5, EZ + 0.15, EZ + 0.23, 'metal', 0xd8d8d4);
  caja(5.22, 5.3, 0, 3.5, EZ + 0.15, EZ + 0.23, 'metal', 0xd8d8d4);

  // ---------- PERIMETER FENCE ----------
  const FX = 13.3, FZ = -0.6;
  caja(FX, W, 0, 0.1, FZ, 0, 'concreto', 0x77736d);
  caja(FX, W, 0, 0.4, FZ, FZ + 0.2, 'concreto', 0x55524f);
  caja(W - 0.2, W, 0, 0.4, FZ + 0.2, D, 'concreto', 0x55524f);
  for (let x = FX + 0.1; x < W - 0.1; x += 0.18)
    caja(x, x + 0.04, 0.4, 3.0, FZ + 0.08, FZ + 0.12, 'metal', IRON);
  for (let z = FZ + 0.25; z < D - 0.1; z += 0.2)
    caja(W - 0.12, W - 0.08, 0.4, 3.0, z, z + 0.04, 'metal', IRON);
  for (const y of [0.55, 1.6, 2.7]) {
    caja(FX, W - 0.06, y, y + 0.07, FZ + 0.06, FZ + 0.14, 'metal', IRON);
    caja(W - 0.14, W - 0.06, y, y + 0.07, FZ + 0.14, D, 'metal', IRON);
  }
  for (const x of [FX, 19.2, 25.46])
    caja(x, x + 0.18, 0.3, 3.12, FZ + 0.01, FZ + 0.19, 'metal', IRON);
  for (const z of [4, 8.4, D - 0.18])
    caja(W - 0.19, W - 0.01, 0.3, 3.12, z, z + 0.18, 'metal', IRON);
}
