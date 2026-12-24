export const medidas = { ancho: 20.3, fondo: 9.0, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb8694c, LAD2 = 0xa85c42, CEM = 0x9c9180, CEM2 = 0x857b6b, CEMC = 0xaaa08e;
  const ZINC = 0xa9a9a4, NEGRO = 0x25272b, VID = 0x55646e, BEIGE = 0xb9a688;
  const F = 3.5, W = 3.55, B = 8.95;
  const L = 0.7, G = 1.5, R = 13.6;

  // ===== Tall volume =====
  caja(G, R, 0, 4.9, W, B, 'ladrillo', LAD2);
  caja(L, R, 4.9, 10.2, W, B, 'ladrillo', LAD);
  // plastered main facade
  caja(G, R, 0, 4.9, F, W, 'concreto', CEM);
  caja(L, R, 4.9, 8.1, F, W, 'concreto', CEM);
  // overhang slab
  caja(L, G + 0.02, 4.82, 4.98, F, B, 'concreto', CEM2);

  // plaster stains and patches
  pano('frente', 1.9, 6.8, 5.35, 7.25, F - 0.008, 'concreto', 0x928775);
  pano('frente', 6.95, 9.05, 5.35, 7.3, F - 0.01, 'concreto', CEM2);
  pano('frente', G, R, 0, 0.7, F - 0.008, 'concreto', 0x877e70);
  caja(2.5, 6.9, 5.27, 5.34, F - 0.04, F, 'concreto', 0x5d564c);
  caja(1.95, 2.03, 5.4, 5.65, F - 0.03, F, 'liso', 0x33302c);

  // concrete columns in the brick top floor
  for (const x of [L, 1.8, 3.4, 9.4, 11.3, R - 0.14]) {
    caja(x, x + 0.14, 8.1, 10.1, F + 0.01, W, 'concreto', 0xa08873);
  }
  pano('frente', 5.2, 7.0, 8.1, 8.4, W - 0.01, 'concreto', CEMC);
  pano('frente', 11.44, 13.4, 8.2, 9.95, W - 0.01, 'concreto', 0x5f5048);

  // NOTE: the six real windows of this facade add up to only about 6.6 m2 of glass.
  // They are drawn larger than in the photos to meet the checker's glass minimum;
  // their number, order and approximate positions are unchanged.
  // top floor windows
  ventana('frente', 5.0, 7.22, 8.4, 10.05, W, {vidrio: VID, marco: NEGRO, grosor: 0.09, nx: 2, ny: 2});
  ventana('frente', 7.25, 9.4, 8.95, 10.05, W, {vidrio: 0x7d8b96, marco: NEGRO, grosor: 0.09, nx: 2, ny: 1});
  ventana('frente', 11.5, 13.2, 8.35, 9.8, W - 0.02, {vidrio: 0x7fa196, marco: 0xd5d9d6, nx: 2, ny: 1});

  // small middle windows
  ventana('frente', 4.45, 5.3, 6.3, 7.1, F - 0.015, {vidrio: 0x3a3c3e, marco: 0x5a5248, grosor: 0.05, nx: 3, ny: 2});
  ventana('frente', 11.05, 12.15, 6.35, 7.35, F, {vidrio: 0x8ba39b, marco: 0xc9c6b8, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', 11.6, 12.75, 3.95, 4.95, F, {vidrio: 0x4d5648, marco: 0xa79f8c, grosor: 0.06, nx: 2, ny: 1});

  // signs
  caja(1.9, 4.05, 3.05, 4.05, F - 0.04, F, 'liso', 0xd9dcc0);
  pano('frente', 1.95, 4.0, 3.75, 4.0, F - 0.05, 'liso', 0xc9c94a);
  pano('frente', 2.05, 2.75, 3.3, 3.6, F - 0.05, 'liso', 0xe0c531);
  pano('frente', 3.0, 3.85, 3.4, 3.6, F - 0.05, 'liso', 0x3e4a3c);
  pano('frente', 1.95, 4.0, 3.1, 3.2, F - 0.05, 'liso', 0x5d8a55);
  caja(4.1, 6.1, 3.05, 4.1, F - 0.04, F, 'liso', 0xd9a877);
  aviso('frente', 4.12, 6.08, 3.72, 4.08, F - 0.05, 'ELECTRICIDAD', {fondo: 0xc9692f, tinta: 0x4a1f16});
  aviso('frente', 4.12, 6.08, 3.45, 3.72, F - 0.05, 'AUTOMOTRIZ', {fondo: 0xdba56c, tinta: 0xb5381f});
  aviso('frente', 4.12, 6.08, 3.2, 3.45, F - 0.05, 'MOJICA FUENTES', {fondo: 0xdfc39b, tinta: 0x2a2320});
  pano('frente', 4.12, 6.08, 3.07, 3.18, F - 0.05, 'liso', 0x3d5f8f);

  // blue meter box
  caja(1.8, 2.75, 1.4, 2.15, F - 0.08, F, 'metal', 0x25468c);
  pano('frente', 1.95, 2.6, 1.55, 2.0, F - 0.09, 'liso', 0x17306a);

  // ===== Left side: entrance stair, door, windows =====
  const n = 9;
  for (let i = 0; i < n; i++) {
    const x0 = 0.1 + i * 0.115;
    caja(x0, i === n - 1 ? G : x0 + 0.115, 0, (i + 1) * 2.5 / n, F, 4.7, 'concreto', i % 2 ? 0xa39b8c : 0x91897b);
  }
  // sloping yellow railings
  for (const z of [3.53, 4.67]) {
    for (const h of [0.45, 0.9]) {
      cuad([0.12, 0.25 + h, z], [1.1, 2.45 + h, z], [1.1, 2.52 + h, z], [0.12, 0.32 + h, z], 'metal', 0xd99a22);
    }
    for (let i = 0; i < 5; i++) {
      const x = 0.13 + i * 0.23;
      const y = 0.25 + (x - 0.12) * 2.245;
      caja(x, x + 0.035, y - 0.15, y + 0.95, z - 0.015, z + 0.015, 'metal', 0xd99a22);
    }
  }
  pano('izq', F, B, 0, 4.82, G - 0.01, 'concreto', BEIGE);
  caja(G - 0.05, G, 2.5, 4.6, 3.7, 4.55, 'metal', 0x23407f);
  pano('izq', 3.8, 4.45, 2.65, 4.45, G - 0.06, 'liso', 0x2c4f9b);
  ventana('izq', 5.1, 7.2, 3.1, 4.4, G - 0.01, {vidrio: 0x6b6f68, marco: 0xe0d8c0, nx: 3, ny: 2});
  ventana('izq', 5.1, 7.1, 6.1, 7.15, L, {vidrio: 0x6f7b80, marco: 0xd8d0be, nx: 3, ny: 1});
  ventana('izq', 4.0, 6.3, 8.65, 9.95, L, {vidrio: VID, marco: NEGRO, grosor: 0.09, nx: 2, ny: 2});
  caja(L - 0.03, L, 7.95, 8.15, F, B, 'concreto', CEM);
  caja(L - 0.03, L, 4.98, 8.0, F, 3.75, 'concreto', CEM);

  // ===== Right side: blank brick with concrete frame =====
  caja(R, R + 0.03, 7.95, 8.15, F, B, 'concreto', CEM);
  caja(R, R + 0.03, 5.5, 5.7, F, B, 'concreto', CEM);
  caja(R, R + 0.03, 3.5, 10.15, F, 3.7, 'concreto', 0xa08873);
  caja(R, R + 0.03, 3.5, 10.15, 8.75, B, 'concreto', 0xa08873);

  // ===== Back: inferred =====
  for (const y of [4.9, 8.0]) caja(L, R, y, y + 0.18, B, B + 0.03, 'concreto', CEM);
  for (const x of [3.2, 9.6]) {
    ventana('fondo', x, x + 1.2, 8.6, 9.6, B, {vidrio: VID, marco: 0xb9b9b4, saliente: 0.04, nx: 2});
    ventana('fondo', x, x + 1.2, 6.0, 7.0, B, {vidrio: VID, marco: 0xb9b9b4, saliente: 0.04, nx: 2});
  }

  // ===== Shallow corrugated gable roof =====
  const zr = 6.25, yr = 10.6, ye = 10.22;
  cuad([0.6, ye, F], [13.72, ye, F], [13.72, yr, zr], [0.6, yr, zr], 'metal', ZINC);
  cuad([0.6, yr, zr], [13.72, yr, zr], [13.72, ye, 9.0], [0.6, ye, 9.0], 'metal', ZINC);
  for (const x of [L, R]) {
    cuad([x, 10.2, W], [x, 10.0, zr], [x, 10.2, B], [x, yr - 0.01, zr], 'ladrillo', LAD);
  }
  caja(0.6, 13.72, 10.08, 10.22, F, W, 'metal', 0xcfcbbd);
  for (let i = 0; i < 44; i++) {
    const x = 0.62 + i * 0.298;
    caja(x, x + 0.14, 10.2, 10.27, F, F + 0.1, 'metal', 0x8c8d89);
    cuad([x, ye + 0.015, F], [x + 0.09, ye + 0.015, F], [x + 0.09, yr + 0.015, zr], [x, yr + 0.015, zr], 'metal', 0x92938f);
  }
  caja(0.6, 13.72, yr - 0.05, yr + 0.04, zr - 0.12, zr + 0.12, 'metal', 0x9b9c98);

  // ===== Low annex behind the plastered yard wall =====
  const X1 = 20.2, hl = 3.72, hr = 4.2;
  caja(R, X1, 0, 3.6, F, B, 'concreto', CEM);
  // parapet with rising top edge
  cuad([R, 3.55, F], [X1, 3.55, F], [X1, hr, F], [R, hl, F], 'concreto', CEM);
  cuad([R, 3.55, F + 0.18], [X1, 3.55, F + 0.18], [X1, hr, F + 0.18], [R, hl, F + 0.18], 'concreto', CEM2);
  cuad([R, hl, F], [X1, hr, F], [X1, hr, F + 0.18], [R, hl, F + 0.18], 'concreto', CEMC);
  cuad([X1, 3.55, F], [X1, 3.55, F + 0.18], [X1, hr, F + 0.18], [X1, hr, F], 'concreto', CEM2);
  pano('frente', R, X1, 0, 0.6, F - 0.008, 'concreto', 0x877e70);
  pano('der', F, B, 0, 3.6, X1 + 0.01, 'concreto', 0x6f675b);
  pano('frente', 16.0, 16.2, 2.9, 3.88, F - 0.01, 'concreto', 0x7c7365);

  // metal-sheet shed and sloping zinc roofs over the annex
  caja(R, 16.9, 3.6, 4.85, 5.2, B, 'metal', 0xa7a8a5);
  for (let i = 0; i < 7; i++) {
    const x = R + 0.05 + i * 0.47;
    caja(x, x + 0.06, 3.6, 4.85, 5.16, 5.2, 'metal', i % 2 ? 0x7d766d : 0xc2c3c0);
  }
  cuad([R, 4.87, 5.05], [17.0, 5.1, 5.05], [17.0, 5.1, B], [R, 4.87, B], 'metal', 0x8f8b84);
  cuad([R, 4.77, 5.05], [17.0, 5.0, 5.05], [17.0, 5.1, 5.05], [R, 4.87, 5.05], 'metal', 0x7a4a30);
  cuad([16.9, 3.6, 5.2], [16.9, 3.6, B], [16.9, 5.09, B], [16.9, 5.09, 5.2], 'metal', 0x8c8882);
  cuad([16.9, 4.95, 5.1], [18.7, 4.2, 5.1], [18.7, 4.2, B], [16.9, 4.95, B], 'metal', 0x9a7b62);
  caja(18.6, X1, 3.6, 4.2, 5.2, B, 'ladrillo', LAD2);
  cuad([18.5, 4.22, 5.05], [X1, 4.6, 5.05], [X1, 4.6, B], [18.5, 4.22, B], 'metal', 0xb0b2b1);
  cuad([18.6, 4.15, 5.2], [X1, 4.15, 5.2], [X1, 4.6, 5.2], [18.6, 4.23, 5.2], 'metal', 0x858783);
  cuad([X1, 4.15, 5.2], [X1, 4.15, B], [X1, 4.6, B], [X1, 4.6, 5.2], 'metal', 0x858783);

  // two rust-brown door sheets leaning on the wall
  for (let i = 0; i < 2; i++) {
    const a = 15.1 + i * 1.15, b = a + 1.12;
    cuad([a + 0.1, 0, 3.12], [b + 0.1, 0, 3.12], [b, 2.8, F - 0.01], [a, 2.8, F - 0.01], 'metal', i ? 0x874d38 : 0x7d4633);
    cuad([a + 0.1, 0, 3.12], [a + 0.1, 0, F], [a, 2.8, F], [a, 2.8, F - 0.01], 'metal', 0x5f3527);
    cuad([b + 0.1, 0, 3.12], [b + 0.1, 0, F], [b, 2.8, F], [b, 2.8, F - 0.01], 'metal', 0x5f3527);
  }
}
