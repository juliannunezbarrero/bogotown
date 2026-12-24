export const medidas = { ancho: 12.6, fondo: 6.0, alto: 5.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.6, D = 6.0;
  const NEGRO = 0x2b2c30, NEGRO2 = 0x37383d, GRISP = 0xa3a5a8;
  const BLANCO = 0xdcdcd8, MURO = 0xb4b6b5, SIDING = 0x9da1a2;
  const TEJA = 0x8b857c, TEJA2 = 0x77716a, VID = 0x3a464e, MARCO = 0xd5d6d4;

  // ---------- Black entrance portal ----------
  const PZ = 0.9, B0 = 3.8, H = 5.2;
  caja(0, 0.7, 0, B0, 0, PZ, 'liso', NEGRO);
  caja(0.7, 0.95, 0, B0, 0.12, PZ - 0.12, 'liso', GRISP);
  caja(11.9, W, 0, B0, 0, PZ, 'liso', NEGRO);
  caja(0, W, B0, H, 0, PZ, 'liso', NEGRO);
  // cladding joints
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    pano('frente', x - 0.012, x + 0.012, B0, H, -0.006, 'liso', NEGRO2);
    pano('fondo', x - 0.012, x + 0.012, B0, H, PZ + 0.006, 'liso', NEGRO2);
  }
  // metal coping and lower trim
  caja(0, W, H - 0.05, H, -0.03, 0.02, 'metal', NEGRO2);
  caja(0.95, 11.9, B0, B0 + 0.04, -0.02, 0.02, 'metal', NEGRO2);

  // Lettering
  aviso('frente', 1.35, 4.45, 4.42, 4.94, -0.025, 'CasaToro Usados', {fondo: NEGRO, tinta: 0xf0f0f0});
  aviso('frente', 1.35, 4.45, 4.16, 4.38, -0.025, 'Compre con confianza', {fondo: NEGRO, tinta: 0xc4c4c4});
  aviso('frente', 8.75, 11.7, 4.34, 4.8, -0.025, 'PREMIUM', {fondo: NEGRO, tinta: 0xe6e6e6});
  // simplified line-drawn bull logo
  const trazo = (x0, y0, x1, y1) => cuad(
    [x0, y0, -0.02], [x0 + 0.045, y0, -0.02],
    [x1 + 0.045, y1, -0.02], [x1, y1, -0.02], 'liso', 0xc8c8c8);
  trazo(0.86, 4.92, 0.95, 4.72);
  trazo(1.2, 4.92, 1.11, 4.72);
  trazo(0.95, 4.72, 0.88, 4.45);
  trazo(1.11, 4.72, 1.18, 4.45);
  trazo(0.88, 4.45, 0.98, 4.18);
  trazo(1.18, 4.45, 1.08, 4.18);

  // ---------- Low sales office behind the portal ----------
  const X0 = 4.9, X1 = 12.4, Z0 = 2.0, Z1 = 5.8, HM = 2.8;
  caja(X0, X1, 0, HM, Z0, Z1, 'liso', MURO);
  caja(X0 - 0.04, X1 + 0.04, 0, 0.18, Z0 - 0.04, Z1 + 0.04, 'concreto', 0x7d7d7a);

  // Overhanging roof slab with white fascia, joined to the portal
  const E0 = 4.4, EZ = 0.85, HE = 3.05, HR = 3.7, ZR = 3.6;
  caja(E0, W, HM, HE, EZ, D, 'liso', BLANCO);
  // Low gabled roof
  inclinado(E0, W, HE, EZ, HR, ZR, 'concreto', TEJA);
  inclinado(E0, W, HR, ZR, HE, D, 'concreto', TEJA);
  for (const x of [E0, W]) {
    cuad([x, HE, EZ], [x, HE, D], [x, HR, ZR + 0.02], [x, HR, ZR - 0.02], 'liso', SIDING);
  }
  // roof sheet ribs
  for (let i = 0; i <= 16; i++) {
    const a = E0 + i * (W - E0 - 0.05) / 16;
    inclinado(a, a + 0.05, HE + 0.015, EZ, HR + 0.015, ZR, 'concreto', TEJA2);
    inclinado(a, a + 0.05, HR + 0.015, ZR, HE + 0.015, D, 'concreto', TEJA2);
  }
  caja(E0, W, HR - 0.06, HR + 0.05, ZR - 0.12, ZR + 0.12, 'concreto', TEJA2);

  // Slim posts carrying the front eave
  for (const x of [4.5, 6.95, 9.4]) {
    caja(x, x + 0.1, 0, HM, 0.95, 1.05, 'metal', 0x54575a);
  }

  // Front: shop windows and glazed entrance
  ventana('frente', 5.15, 7.0, 0.75, 2.45, Z0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 7.3, 9.0, 0.18, 2.45, Z0, {vidrio: VID, marco: 0x4a4d50, nx: 2, ny: 1});
  caja(8.02, 8.06, 0.95, 1.4, Z0 - 0.1, Z0, 'metal', 0xc8c8c8);
  caja(8.24, 8.28, 0.95, 1.4, Z0 - 0.1, Z0, 'metal', 0xc8c8c8);
  ventana('frente', 9.3, 12.15, 0.75, 2.45, Z0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(7.2, 9.1, 0, 0.1, Z0 - 0.5, Z0, 'concreto', 0x9a9994);

  // Horizontal siding on both ends and the back
  for (let i = 1; i < 9; i++) {
    const y = 0.18 + i * 0.29;
    pano('izq', Z0, Z1, y, y + 0.025, X0 - 0.008, 'liso', SIDING);
    pano('der', Z0, Z1, y, y + 0.025, X1 + 0.008, 'liso', SIDING);
    pano('fondo', X0, X1, y, y + 0.025, Z1 + 0.008, 'liso', SIDING);
  }

  // Left side windows
  ventana('izq', 2.35, 3.75, 1.0, 2.4, X0 - 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 4.1, 5.4, 1.0, 2.4, X0 - 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // Right side window
  ventana('der', 3.1, 4.7, 1.0, 2.4, X1 + 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // Back: high windows and service door
  for (const x of [5.4, 7.4, 9.4]) {
    ventana('fondo', x, x + 1.3, 1.5, 2.4, Z1 + 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  caja(11.1, 12.0, 0, 2.15, Z1, Z1 + 0.05, 'metal', 0x63676a);
}
