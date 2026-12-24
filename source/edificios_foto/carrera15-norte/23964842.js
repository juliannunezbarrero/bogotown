export const medidas = { ancho: 17.9, fondo: 2.5, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e8e3, CLAD = 0xd9d6cb, JOINT = 0xb9b6ab, SOFFIT = 0xc9c7c0;
  const GREEN = 0x0b6b38, GLASS = 0x34434a, FRAME = 0x55585a, ROOF = 0x9b9a94;
  const X0 = 0.1, XF = 13.3, ZB = 2.45;

  // ---------- Ground storey and long white fascia ----------
  caja(X0, XF, 0, 4.2, 0, ZB, 'liso', W);
  caja(X0, XF, 2.75, 4.2, -0.9, 0, 'liso', 0xf0efeb);
  cuad([X0, 2.745, -0.9], [XF, 2.745, -0.9], [XF, 2.745, 0], [X0, 2.745, 0], 'liso', SOFFIT);
  pano('frente', X0, XF, 0, 0.3, -0.012, 'concreto', 0x8d8b85);
  techo(X0, XF, -0.85, ZB, 4.212, 'concreto', ROOF);

  // horizontal strip windows below the sign
  ventana('frente', 0.5, 2.5, 1.35, 2.4, 0, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  ventana('frente', 3.0, 5.8, 1.35, 2.4, 0, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 1});
  ventana('frente', 6.4, 9.2, 1.35, 2.4, 0, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 1});
  // glazed entrance beside the pylon
  ventana('frente', 10.5, 12.7, 0.08, 2.45, 0, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  caja(11.52, 11.56, 0.95, 1.4, -0.12, 0, 'metal', 0xb8bcbe);
  caja(11.64, 11.68, 0.95, 1.4, -0.12, 0, 'metal', 0xb8bcbe);

  // ---------- Servientrega sign ----------
  caja(2.8, 9.4, 2.77, 4.18, -0.96, -0.9, 'liso', GREEN);
  aviso('frente', 4.35, 9.2, 2.92, 4.03, -0.975, 'servientrega', {fondo: GREEN, tinta: 0xffffff});
  const lx = 3.72, ly = 3.47, lz = -0.975;
  const N = 20;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    const r = 0.46, q = 0.39;
    cuad([lx + r * Math.cos(a), ly + r * Math.sin(a), lz], [lx + r * Math.cos(b), ly + r * Math.sin(b), lz],
         [lx + q * Math.cos(b), ly + q * Math.sin(b), lz], [lx + q * Math.cos(a), ly + q * Math.sin(a), lz], 'liso', 0xffffff);
  }
  const barra = (x0, y0, x1, y1, h) => cuad([lx + x0, ly + y0, lz], [lx + x1, ly + y1, lz],
    [lx + x1, ly + y1 + h, lz], [lx + x0, ly + y0 + h, lz], 'liso', 0xffffff);
  barra(-0.2, 0.15, 0.25, 0.15, 0.08);
  barra(-0.2, -0.04, 0.2, -0.04, 0.08);
  barra(-0.25, -0.23, 0.2, -0.23, 0.08);
  barra(-0.2, 0.0, -0.12, 0.0, 0.2);
  barra(0.12, -0.2, 0.2, -0.2, 0.2);

  // ---------- Recessed upper storey ----------
  const Z1 = 0.5;
  caja(X0, 2.8, 4.2, 6.5, Z1, ZB, 'liso', CLAD);
  caja(5.4, 11.2, 4.2, 6.5, Z1, ZB, 'liso', CLAD);
  caja(11.2, 12.7, 4.2, 6.5, 1.7, ZB, 'liso', CLAD);
  for (let y = 4.55; y < 5.5; y += 0.33) {
    pano('frente', X0, 2.8, y, y + 0.02, Z1 - 0.01, 'liso', JOINT);
    pano('frente', 5.4, 11.2, y, y + 0.02, Z1 - 0.01, 'liso', JOINT);
  }
  // clerestory strip under the eaves
  ventana('frente', 0.35, 2.6, 5.6, 6.35, Z1, {vidrio: GLASS, marco: 0x77756e, nx: 3, ny: 1});
  ventana('frente', 5.7, 9.2, 5.6, 6.35, Z1, {vidrio: GLASS, marco: 0x77756e, nx: 5, ny: 1});
  ventana('frente', 9.4, 11.0, 5.9, 6.35, Z1, {vidrio: GLASS, marco: 0x77756e, nx: 2, ny: 1});
  // corner terrace
  ventana('frente', 11.4, 12.5, 4.25, 6.3, 1.7, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  caja(12.45, 12.65, 4.2, 6.5, 0.2, 0.4, 'liso', W);
  baranda('frente', 11.2, 12.65, 4.2, 0.1, {alto: 0.95, color: 0x3a3a3a, cada: 0.15});
  baranda('der', 0.1, 1.7, 4.2, 12.65, {alto: 0.95, color: 0x3a3a3a, cada: 0.15});

  // projecting flat eaves
  const alero = (a, b) => {
    caja(a, b, 6.5, 6.8, -0.5, ZB, 'liso', 0xe2e0d8);
    cuad([a, 6.495, -0.5], [b, 6.495, -0.5], [b, 6.495, ZB], [a, 6.495, ZB], 'liso', SOFFIT);
    techo(a + 0.08, b - 0.08, -0.42, ZB - 0.08, 6.812, 'concreto', ROOF);
  };
  alero(X0, 2.8);
  alero(5.4, 12.9);
  caja(8.0, 9.1, 6.8, 7.25, 1.3, 2.1, 'metal', 0xa9acab);

  // colourful flower emblem on the upper wall
  const fx = 10.15, fy = 5.12, fz = Z1 - 0.03;
  const cols = [0xd8432b, 0xe8792a, 0xefa92e, 0xc92f3c, 0xe25a2b, 0xf0b93a, 0xb82c48, 0xe06b2c, 0xd63b35];
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2, d = 0.27;
    cuad([fx + 0.1 * Math.cos(a), fy + 0.1 * Math.sin(a), fz],
         [fx + 0.4 * Math.cos(a - d), fy + 0.4 * Math.sin(a - d), fz],
         [fx + 0.6 * Math.cos(a), fy + 0.6 * Math.sin(a), fz],
         [fx + 0.4 * Math.cos(a + d), fy + 0.4 * Math.sin(a + d), fz], 'liso', cols[i]);
  }

  // ---------- Portal-shaped tower ----------
  const T0 = 2.8, T1 = 5.4, TH = 9.6, ZF = -0.5, ZR = 0.3;
  caja(T0, T1, 4.2, TH, ZR, ZB, 'liso', CLAD);
  caja(T0, T0 + 0.32, 4.2, TH, ZF, ZR, 'liso', 0xe2dfd5);
  caja(T1 - 0.32, T1, 4.2, TH, ZF, ZR, 'liso', 0xe2dfd5);
  caja(T0 + 0.32, T1 - 0.32, 9.2, TH, ZF, ZR, 'liso', 0xe2dfd5);
  cuad([T0 + 0.32, 9.195, ZF], [T1 - 0.32, 9.195, ZF], [T1 - 0.32, 9.195, ZR], [T0 + 0.32, 9.195, ZR], 'liso', SOFFIT);
  ventana('frente', T0 + 0.34, T1 - 0.34, 6.9, 9.18, ZR, {vidrio: 0x9dbcc0, marco: 0xc4cbc9, nx: 3, ny: 2});
  for (let y = 4.55; y < 9.5; y += 0.33) {
    if (y < 6.8) pano('frente', T0 + 0.32, T1 - 0.32, y, y + 0.02, ZR - 0.01, 'liso', JOINT);
    pano('der', ZF, ZB, y, y + 0.02, T1 + 0.01, 'liso', JOINT);
    pano('izq', ZF, ZB, y, y + 0.02, T0 - 0.01, 'liso', JOINT);
  }
  techo(T0 + 0.1, T1 - 0.1, ZF + 0.1, ZB - 0.1, TH - 0.0, 'concreto', ROOF);

  // ---------- White pylon and boarded right end ----------
  caja(XF, 14.7, 0, 5.3, -0.95, ZB, 'liso', 0xf0efec);
  pano('frente', XF, 14.7, 0, 0.3, -0.962, 'concreto', 0x9b9992);
  const RH = 4.5;
  caja(14.7, 16.9, 0, RH, 0, ZB, 'liso', W);
  // angled end following the lot
  cuad([16.9, 0, 0], [17.88, 0, 1.88], [17.88, RH, 1.88], [16.9, RH, 0], 'liso', W);
  cuad([17.88, 0, 1.88], [17.2, 0, ZB], [17.2, RH, ZB], [17.88, RH, 1.88], 'liso', W);
  cuad([16.9, 0, ZB], [17.2, 0, ZB], [17.2, RH, ZB], [16.9, RH, ZB], 'liso', W);
  cuad([16.9, RH, 0], [17.88, RH, 1.88], [17.2, RH, ZB], [16.9, RH, ZB], 'concreto', ROOF);
  techo(14.7, 16.9, 0.05, ZB - 0.05, RH + 0.012, 'concreto', ROOF);
  // plywood sheets
  const ply = [0xb58a56, 0xa97e4c, 0xbc925f, 0xb08450, 0xba8e58, 0xa67b49];
  rejilla(14.8, 16.5, 0.1, 4.1, 2, 3, (a, b, c, d, i, j) => {
    caja(a, b, c, d, -0.06, 0, 'liso', ply[(i + j * 2) % 6]);
  }, {margenX: 0.012, margenY: 0.012});
  caja(14.7, 16.6, 4.1, 4.2, -0.09, 0, 'liso', 0xd9d6cc);
  caja(16.5, 16.6, 0, 4.1, -0.09, 0, 'liso', 0xd9d6cc);

  // ---------- Rear and left side ----------
  rejilla(0.6, 12.8, 1.4, 2.5, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, ZB - 0.02, {vidrio: GLASS, marco: FRAME, saliente: 0.05, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  pano('izq', 0, ZB, 0, 0.3, X0 - 0.01, 'concreto', 0x8d8b85);
}
