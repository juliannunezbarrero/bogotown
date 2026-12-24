export const medidas = { ancho: 9.7, fondo: 22.8, alto: 7.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.7, D = 22.8;
  const CONC = 0x99938a, CONC2 = 0x858077, PARTY = 0xa39c90, TERRA = 0xb0714f;
  const DARK = 0x2b2a2a, BLACK = 0x17181a, GLASS = 0x3b4648, FRAME = 0x8d897f;
  const ROOF = 0x9a7460, ROOF2 = 0x87634f;

  // ---------- Main volumes ----------
  caja(0, W, 0, 2.8, 1.2, D, 'concreto', PARTY);
  caja(0, W, 2.8, 6.2, 0.25, D, 'concreto', PARTY);
  // soffit over the recessed ground floor
  cuad([0, 2.8, 0], [W, 2.8, 0], [W, 2.8, 1.2], [0, 2.8, 1.2], 'liso', 0x5c5953);

  // ---------- Pillars and three bays ----------
  const pil = [[0, 0.3], [3.1, 3.5], [6.25, 6.65], [9.35, W]];
  for (const [a, b] of pil) {
    caja(a, b, 0, 2.8, 0, 1.2, 'concreto', CONC);
    caja(a, b, 2.8, 5.1, 0, 0.25, 'concreto', CONC);
  }
  const bays = [[0.3, 3.1], [3.5, 6.25], [6.65, 9.35]];
  // concrete spandrels between floors
  for (const [a, b] of bays) {
    caja(a, b, 2.8, 3.66, 0.05, 0.25, 'concreto', CONC2);
    caja(a, b, 3.66, 3.74, 0, 0.25, 'concreto', CONC);
  }

  // ---------- Upper floor windows ----------
  const splits = [
    [0.3, 1.12, 1.5, 2.55, 3.1],
    [3.5, 4.2, 5.4, 6.25],
    [6.65, 7.6, 8.55, 9.35]
  ];
  for (const s of splits) {
    for (let i = 0; i < s.length - 1; i++) {
      ventana('frente', s[i], s[i + 1], 3.74, 5.1, 0.25, {vidrio: GLASS, marco: FRAME, grosor: 0.05, saliente: 0.06});
    }
  }

  // ---------- Dark beam, terracotta fascia ----------
  caja(0, W, 5.1, 5.55, -0.05, 0.25, 'liso', DARK);
  cuad([0, 5.1, -0.05], [W, 5.1, -0.05], [W, 5.1, 0.25], [0, 5.1, 0.25], 'liso', DARK);
  caja(0, W, 5.55, 6.72, -0.12, 0.25, 'liso', TERRA);
  cuad([0, 5.55, -0.12], [W, 5.55, -0.12], [W, 5.55, -0.05], [0, 5.55, -0.05], 'liso', 0x7d4d36);
  aviso('frente', 3.35, 6.3, 5.78, 6.55, -0.135, 'MAYWA', {fondo: TERRA, tinta: 0x211713});

  // ---------- Low-pitched corrugated roof ----------
  const zr = 11, yr = 7.4, yf = 6.72, yb = 6.45;
  inclinado(0, W, yf, -0.15, yr, zr, 'metal', ROOF);
  inclinado(0, W, yr, zr, yb, D, 'metal', ROOF);
  for (const x of [0, W]) {
    cuad([x, 6.2, 0.25], [x, 6.2, zr], [x, yr, zr], [x, 6.744, 0.25], 'concreto', PARTY);
    cuad([x, 6.2, zr], [x, 6.2, D], [x, yb, D], [x, yr, zr], 'concreto', PARTY);
  }
  pano('fondo', 0, W, 6.2, yb, D, 'concreto', PARTY);
  for (let i = 0; i < 24; i++) {
    const x = 0.12 + i * 0.41;
    inclinado(x, x + 0.13, yf + 0.03, -0.15, yr + 0.03, zr, 'metal', ROOF2);
    inclinado(x, x + 0.13, yr + 0.03, zr, yb + 0.03, D, 'metal', ROOF2);
  }
  caja(0, W, 7.34, 7.45, zr - 0.15, zr + 0.15, 'metal', ROOF2);
  // scalloped front edge of the roofing sheets
  for (let i = 0; i < 44; i++) {
    const x = 0.05 + i * 0.22;
    caja(x, x + 0.12, 6.69, 6.79, -0.18, 0.02, 'metal', ROOF2);
  }

  // ---------- Left bay: copy and photo shop ----------
  caja(0.3, 1.5, 0, 2.8, 0.3, 1.2, 'liso', 0xb9b7b0);
  ventana('frente', 0.4, 1.4, 0.35, 2.35, 0.3, {vidrio: 0xaebabb, marco: 0xd8d6cf, grosor: 0.06, nx: 2});
  pano('frente', 0.5, 0.86, 0.8, 2.1, 0.23, 'liso', 0xe2e0d8);
  caja(0.3, 1.5, 2.45, 2.72, 0.18, 0.3, 'liso', 0x55534f);
  // entrance with counter and partly raised roller shutter
  pano('frente', 1.5, 3.1, 0, 2.8, 1.19, 'liso', 0x34322f);
  caja(1.75, 2.85, 0, 1.05, 0.9, 1.2, 'liso', 0xa9a7a0);
  caja(1.5, 3.1, 2.1, 2.8, 0.35, 0.5, 'metal', 0x98958d);
  for (let i = 0; i < 6; i++) {
    caja(1.5, 3.1, 2.13 + i * 0.11, 2.17 + i * 0.11, 0.32, 0.35, 'metal', 0x74716b);
  }
  caja(1.5, 1.57, 0, 2.8, 0.28, 0.35, 'metal', 0x6d6a64);
  caja(3.03, 3.1, 0, 2.8, 0.28, 0.35, 'metal', 0x6d6a64);
  // signs above the shop
  caja(1.3, 2.65, 3.17, 3.64, -0.06, 0.05, 'liso', 0x20231f);
  aviso('frente', 1.32, 2.63, 3.19, 3.62, -0.07, 'Gama', {fondo: 0x20231f, tinta: 0x9ee35a});
  caja(1.3, 2.45, 2.84, 3.15, -0.04, 0.05, 'liso', 0xc5c93c);
  aviso('frente', 1.32, 2.43, 2.86, 3.13, -0.05, 'COPY COLOR', {fondo: 0xc5c93c, tinta: 0x26351f});
  caja(2.47, 3.08, 2.84, 3.13, -0.04, 0.05, 'liso', 0xe5e4de);
  aviso('frente', 2.49, 3.06, 2.86, 3.11, -0.05, 'FOTOS', {fondo: 0xe5e4de, tinta: 0x26292d});
  // blue advertising stack on the pillar
  caja(3.12, 3.48, 1.05, 2.6, -0.05, 0, 'liso', 0x1d2c4c);
  aviso('frente', 3.13, 3.47, 1.68, 1.95, -0.06, 'FOTOS', {fondo: 0x1d2c4c, tinta: 0xffffff});
  aviso('frente', 3.13, 3.47, 1.38, 1.65, -0.06, 'TARJETAS', {fondo: 0x1d2c4c, tinta: 0xffffff});
  aviso('frente', 3.13, 3.47, 1.08, 1.35, -0.06, 'CARNETS', {fondo: 0x1d2c4c, tinta: 0xffffff});
  pano('frente', 3.16, 3.44, 2.05, 2.52, -0.06, 'liso', 0xa8674e);

  // ---------- Middle bay: Trendy ----------
  caja(3.5, 4.0, 0, 2.8, 0.2, 1.2, 'liso', 0x353330);
  pano('frente', 4.0, 6.25, 0, 2.8, 1.19, 'liso', 0xc29b6d);
  pano('der', 0.2, 1.2, 0, 2.8, 4.01, 'liso', 0x8f7050);
  pano('izq', 0.2, 1.2, 0, 2.8, 6.24, 'liso', 0xb08a60);
  caja(4.0, 6.25, 2.62, 2.8, 0.15, 0.35, 'liso', 0x3a3734);
  caja(6.15, 6.25, 0, 2.62, 0.15, 0.3, 'liso', 0x3a3734);
  // planter and warm wall lights
  caja(4.2, 6.0, 0, 0.55, 0.95, 1.2, 'liso', 0x5f4b38);
  for (let i = 0; i < 9; i++) {
    const x = 4.22 + i * 0.195, h = 0.78 + (i % 3) * 0.09;
    caja(x, x + 0.18, 0.55, h, 0.97, 1.17, 'liso', i % 2 ? 0x3f5631 : 0x506a3b);
  }
  for (let i = 0; i < 3; i++) {
    caja(4.75 + i * 0.35, 4.85 + i * 0.35, 1.8 + (i % 2) * 0.2, 1.9 + (i % 2) * 0.2, 1.08, 1.2, 'liso', 0xffe2a0);
  }
  // projecting light box
  caja(3.38, 6.42, 2.98, 3.98, -0.2, 0.05, 'liso', 0xc9c8c2);
  cuad([3.38, 2.98, -0.2], [6.42, 2.98, -0.2], [6.42, 2.98, 0.05], [3.38, 2.98, 0.05], 'liso', 0x7b7973);
  aviso('frente', 3.6, 6.2, 3.26, 3.94, -0.215, 'Trendy', {fondo: 0xc9c8c2, tinta: 0x171717});
  aviso('frente', 3.9, 5.9, 3.04, 3.24, -0.215, 'PELUQUERIA', {fondo: 0xc9c8c2, tinta: 0x4b4a47});

  // ---------- Right bay: black glazed folding doors ----------
  caja(6.65, 9.35, 0, 2.8, 0.3, 1.2, 'liso', BLACK);
  caja(6.65, 9.35, 2.68, 2.8, 0.18, 0.3, 'metal', BLACK);
  const lw = 2.7 / 4;
  for (let i = 0; i < 4; i++) {
    const a = 6.65 + i * lw, b = a + lw;
    ventana('frente', a + 0.03, b - 0.03, 0.75, 2.62, 0.3, {vidrio: 0x46525a, marco: BLACK, grosor: 0.07, saliente: 0.06, nx: 2, ny: 4});
    caja(a + 0.09, b - 0.09, 0.14, 0.66, 0.25, 0.3, 'metal', 0x25272a);
    // angled top corners suggesting the arched lights
    cuad([a + 0.09, 2.56, 0.235], [a + 0.24, 2.56, 0.235], [a + 0.12, 2.36, 0.235], [a + 0.09, 2.3, 0.235], 'metal', BLACK);
    cuad([b - 0.09, 2.56, 0.235], [b - 0.24, 2.56, 0.235], [b - 0.12, 2.36, 0.235], [b - 0.09, 2.3, 0.235], 'metal', BLACK);
    caja(b - 0.06, b - 0.03, 1.0, 1.3, 0.2, 0.3, 'metal', 0x55575a);
  }

  // ---------- Back facade (inferred) ----------
  for (const [a, b] of bays) {
    ventana('fondo', a + 0.35, b - 0.35, 3.8, 5.1, D - 0.07, {vidrio: GLASS, marco: FRAME, nx: 3});
  }
  ventana('fondo', 0.65, 2.75, 1.0, 2.3, D - 0.07, {vidrio: GLASS, marco: FRAME, nx: 3});
  ventana('fondo', 6.95, 9.05, 1.0, 2.3, D - 0.07, {vidrio: GLASS, marco: FRAME, nx: 3});
  pano('fondo', 4.35, 5.35, 0, 2.2, D, 'metal', 0x4a4845);
}
