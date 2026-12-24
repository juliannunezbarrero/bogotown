export const medidas = { ancho: 155.2, fondo: 42.1, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAN = 0xb8a486, TAN2 = 0xa18d70, BEIGE = 0xb9a585, CREMA = 0xc9b98f, CREMA2 = 0xd2c398;
  const AZUL = 0x4d5b69, AZUL2 = 0x3d4a57, BANDA = 0x5d6974, ROOF = 0x9a9c9a, BLANCO = 0xd5d8d8;
  const OSC = 0x25282b, CONC = 0xa39c8e, VID = 0x6f8490, BORDE = 0x8c7a60, VOSC = 0x3a454c;

  // Volume with a roof sloping along x, from hA (left) to hB (right)
  function prisma(x0, x1, z0, z1, hA, hB, col, borde) {
    const b = Math.min(hA, hB) - 0.2;
    caja(x0, x1, 0, b, z0, z1, 'liso', col);
    cuad([x0, b, z0], [x1, b, z0], [x1, hB, z0], [x0, hA, z0], 'liso', col);
    cuad([x1, b, z1], [x0, b, z1], [x0, hA, z1], [x1, hB, z1], 'liso', col);
    pano('izq', z0, z1, b, hA, x0, 'liso', col);
    pano('der', z0, z1, b, hB, x1, 'liso', col);
    cuad([x0, hA, z0 - 0.15], [x1, hB, z0 - 0.15], [x1, hB, z1 + 0.1], [x0, hA, z1 + 0.1], 'metal', ROOF);
    cuad([x0, hA - 0.3, z0 - 0.15], [x1, hB - 0.3, z0 - 0.15], [x1, hB, z0 - 0.15], [x0, hA, z0 - 0.15], 'metal', borde);
    cuad([x0, hA - 0.3, z1 + 0.1], [x1, hB - 0.3, z1 + 0.1], [x1, hB, z1 + 0.1], [x0, hA, z1 + 0.1], 'metal', borde);
  }
  // Corrugated cladding: thin vertical shadow lines
  function nervios(cara, a0, a1, paso, y0, h, p, col) {
    for (let a = a0 + paso; a < a1 - 0.05; a += paso) {
      pano(cara, a - 0.04, a + 0.04, y0, h(a) - 0.3, p, 'liso', col);
    }
  }

  // ---------- A: glazed annex at the left, set back ----------
  prisma(0.3, 9.9, 26.5, 41.5, 7.3, 8.1, TAN, BORDE);
  pano('frente', 0.5, 8.6, 3.35, 4.0, 26.46, 'liso', CREMA);
  pano('frente', 0.5, 8.6, 0, 1.2, 26.46, 'liso', BANDA);
  // Dark glazing behind the ground-floor slats
  pano('frente', 0.5, 8.6, 1.2, 3.3, 26.46, 'vidrio', VOSC);
  for (let x = 0.6; x < 8.6; x += 0.24) pano('frente', x, x + 0.11, 1.2, 3.3, 26.42, 'metal', 0xaeb0aa);
  ventana('frente', 0.7, 4.5, 4.0, 6.1, 26.46, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  ventana('frente', 4.7, 7.2, 4.0, 6.1, 26.46, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 0.7, 7.2, 6.15, 6.95, 26.46, {vidrio: 0x9fb0b6, marco: BLANCO, nx: 8, ny: 1});
  pano('frente', 7.3, 9.8, 4.0, 6.9, 26.46, 'liso', BANDA);
  caja(0.2, 0.55, 0, 7.05, 26.35, 26.6, 'liso', CREMA2);
  for (let i = 0; i < 5; i++) {
    const z = 27.2 + i * 2.8;
    ventana('izq', z, z + 2.3, 4.0, 6.5, 0.3, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
    pano('izq', z, z + 2.3, 1.2, 3.2, 0.26, 'metal', 0x858b8c);
    caja(0.14, 0.32, 0, 7, z - 0.32, z - 0.12, 'metal', CREMA2);
  }
  // Ventilation duct on the roof
  caja(7.6, 9.2, 7.6, 8.9, 27.2, 28.8, 'metal', 0xb4b8ba);
  caja(8.1, 8.7, 8.8, 9.4, 27.6, 28.3, 'metal', 0xc4c8ca);
  caja(9.35, 9.43, 7.9, 10.4, 27.2, 27.28, 'metal', 0x777777);

  // ---------- B1: tan warehouse front, roof rising to the right ----------
  const h1 = x => 7.7 + (x - 10) * 0.115;
  prisma(10, 30, 9, 20.1, 7.7, 10, TAN, BORDE);
  pano('frente', 10, 30, 0, 6.5, 8.97, 'ladrillo', BEIGE);
  pano('frente', 10, 30, 3.3, 4.7, 8.94, 'liso', BANDA);
  caja(10, 30, 6.5, 6.65, 8.88, 9.02, 'metal', BORDE);
  nervios('frente', 10, 30, 0.45, 6.65, h1, 8.97, TAN2);
  for (const x of [10, 16.6, 23.2, 29.75]) caja(x, x + 0.25, 0, h1(x) - 0.3, 8.85, 9.02, 'metal', CREMA);
  caja(25.7, 25.95, 3.9, 6.6, 8.75, 9.0, 'metal', OSC);
  for (const x of [24.4, 27]) {
    caja(x, x + 0.4, 5.3, 5.7, 8.88, 9, 'metal', 0x4b4a46);
    pano('frente', x + 0.1, x + 0.3, 5.4, 5.6, 8.86, 'metal', BLANCO);
  }
  pano('frente', 28.3, 29.1, 7, 7.7, 8.94, 'metal', BORDE);
  // Left side with brick, blue-grey band and joints
  pano('izq', 9, 26.4, 0, 7.4, 9.97, 'ladrillo', BEIGE);
  pano('izq', 9, 26.4, 2.6, 4.4, 9.94, 'liso', BANDA);
  for (const y of [5.4, 6.4]) pano('izq', 9, 26.4, y, y + 0.06, 9.94, 'liso', BORDE);
  for (const z of [9, 14.5, 20]) caja(9.85, 10.05, 0, 7.4, z, z + 0.22, 'metal', CREMA);
  // Exterior steel stair
  for (let i = 0; i < 16; i++) {
    const z = 14.6 + i * 0.4, y = 0.24 * (i + 1);
    caja(8.6, 10, y - 0.07, y, z, z + 0.42, 'metal', AZUL);
  }
  cuad([8.58, 0, 14.5], [8.58, 0.3, 14.5], [8.58, 4.05, 21], [8.58, 3.65, 21], 'metal', AZUL2);
  cuad([8.58, 1.15, 14.5], [8.58, 1.23, 14.5], [8.58, 5.0, 21], [8.58, 4.92, 21], 'metal', AZUL);
  for (let i = 0; i < 9; i++) {
    const z = 14.6 + i * 0.78, y = (z - 14.5) * 0.585;
    caja(8.56, 8.61, y, y + 1.2, z, z + 0.05, 'metal', AZUL);
  }
  caja(8.5, 10, 3.75, 3.9, 21, 24.4, 'metal', AZUL2);
  for (const z of [21.1, 24.2]) caja(8.55, 8.67, 0, 3.8, z, z + 0.12, 'metal', AZUL2);
  baranda('izq', 21, 24.4, 3.9, 8.56, {alto: 1.05, color: AZUL, cada: 0.25});
  pano('izq', 22, 23.1, 3.9, 6, 9.91, 'metal', AZUL2);
  caja(8.8, 10, 6.2, 6.3, 21.6, 23.5, 'metal', BORDE);
  pano('izq', 22.2, 24, 0, 2.4, 9.91, 'metal', OSC);

  // ---------- B2: high gabled warehouse behind ----------
  const h2 = x => 12.5 - Math.abs(x - 30) * 0.15;
  prisma(10, 30, 20, 41.5, 9.5, 12.5, TAN, BORDE);
  prisma(30, 50, 20, 41.5, 12.5, 9.5, TAN, BORDE);
  nervios('frente', 10, 30, 0.6, 7.6, h2, 19.96, TAN2);
  nervios('frente', 30, 50, 0.6, 7.6, h2, 19.96, TAN2);
  nervios('fondo', 10, 50, 1, 0.6, h2, 41.54, TAN2);
  caja(29.6, 30.4, 12.4, 12.65, 20, 41.5, 'metal', ROOF);
  // Blue emblem panel on the gable
  caja(13, 16, 8.6, 9.95, 19.86, 20.02, 'metal', 0x35466b);
  pano('frente', 13.4, 14.1, 8.9, 9.7, 19.84, 'liso', 0xd9dce0);
  pano('frente', 13.55, 13.95, 9.05, 9.5, 19.82, 'liso', 0xa83a3a);

  // ---------- C: blue-grey panelled volume ----------
  caja(30, 59, 0, 7.7, 8.5, 20, 'liso', AZUL);
  caja(50, 59, 0, 7.7, 20, 41.5, 'liso', AZUL);
  techo(30, 59, 8.5, 20, 7.72, 'metal', ROOF);
  techo(50, 59, 20, 41.5, 7.72, 'metal', ROOF);
  caja(30, 59.05, 7.55, 7.8, 8.4, 8.6, 'metal', 0x7d8890);
  caja(58.95, 59.1, 7.55, 7.8, 8.4, 41.5, 'metal', 0x7d8890);
  for (let x = 31; x < 59; x += 1) pano('frente', x - 0.025, x + 0.025, 0, 7.5, 8.47, 'liso', AZUL2);
  for (const x of [30.4, 34.3, 35.9, 40, 44, 45.1, 49.2, 53.2, 57.8]) {
    caja(x, x + 0.16, 0, 7.6, 8.32, 8.52, 'metal', BLANCO);
  }
  caja(42, 42.15, 0, 7.6, 8.35, 8.52, 'metal', AZUL2);
  ventana('frente', 37.4, 38.4, 4.3, 5.1, 8.5, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  for (let z = 9.5; z < 16; z += 1) pano('der', z, z + 0.05, 0, 7.5, 59.03, 'liso', AZUL2);
  for (const z of [11, 15]) caja(58.98, 59.16, 0, 7.6, z, z + 0.16, 'metal', BLANCO);
  for (const x of [51, 54.5]) caja(x, x + 1.4, 7.7, 8.4, 24, 25.4, 'metal', 0xb0b4b5);

  // Lean-to roof between perimeter wall and warehouse
  inclinado(16, 35, 3.85, 3.2, 4.4, 8.5, 'metal', BLANCO);
  caja(16, 35, 3.68, 3.86, 3.15, 3.3, 'metal', BLANCO);
  for (let x = 16; x <= 35; x += 2.7) caja(x, x + 0.12, 0, 3.75, 3.2, 3.32, 'metal', AZUL2);
  pano('frente', 16, 35, 0, 2.4, 8.3, 'liso', OSC);
  // Dark glazed strip under the lean-to
  pano('frente', 16, 35, 2.4, 3.6, 8.3, 'vidrio', VOSC);
  caja(16, 35, 4.2, 4.38, 8.25, 9, 'metal', BLANCO);

  // ---------- D: long tan warehouses on the right ----------
  const naves = [[59, 105.5], [105.5, 152.5]];
  for (const n of naves) {
    const m = (n[0] + n[1]) / 2, s = 1.5 / (m - n[0]);
    const h = x => 10 - Math.abs(x - m) * s;
    prisma(n[0], m, 16, 41.5, 8.5, 10, 0xa89374, BORDE);
    prisma(m, n[1], 16, 41.5, 10, 8.5, 0xa89374, BORDE);
    nervios('frente', n[0], n[1], 0.6, 0.6, h, 15.96, 0x8f7b5f);
    nervios('fondo', n[0], n[1], 1, 0.6, h, 41.54, 0x8f7b5f);
    caja(n[0], n[1], 6.2, 6.4, 15.88, 16.02, 'metal', BORDE);
    caja(m - 0.4, m + 0.4, 9.9, 10.12, 16, 41.5, 'metal', ROOF);
    for (let i = 0; i < 6; i++) {
      // Clerestory strip, one long window per structural bay
      const xf = n[0] + 0.7 + i * 7.6;
      ventana('frente', xf, xf + 7, 6.7, 7.9, 15.95, {vidrio: VID, marco: CREMA, nx: 6, ny: 1});
      const x = n[0] + 3 + i * 7.6;
      ventana('fondo', x, x + 2.6, 5.8, 6.8, 41.55, {vidrio: VID, marco: CREMA, nx: 3, ny: 1});
    }
  }
  // Loading docks and canopy facing the yard
  for (let i = 0; i < 5; i++) {
    const x = 67 + i * 7.6;
    caja(x - 0.2, x + 4.2, 0, 4.7, 15.8, 16.02, 'metal', AZUL2);
    pano('frente', x, x + 4, 0, 4.5, 15.77, 'metal', 0x555c60);
    for (let y = 0.5; y < 4.4; y += 0.5) pano('frente', x, x + 4, y, y + 0.05, 15.74, 'metal', OSC);
  }
  inclinado(61, 105, 5.1, 12, 5.7, 16, 'metal', BLANCO);
  caja(61, 105, 4.9, 5.12, 11.95, 12.1, 'metal', BLANCO);
  for (let x = 61; x < 105.1; x += 7.3) {
    caja(x, x + 0.16, 0, 5, 12, 12.16, 'metal', CONC);
    caja(x, x + 0.12, 4.9, 5.05, 12, 16, 'metal', BLANCO);
  }

  // ---------- E: low blue building on the right ----------
  caja(110, 152.3, 0, 5.6, 5, 16, 'liso', AZUL);
  techo(110, 152.3, 5, 16, 5.62, 'metal', ROOF);
  caja(110, 152.35, 5.4, 5.7, 4.9, 5.1, 'metal', 0x6f7b85);
  pano('frente', 110, 152.3, 4.35, 4.42, 4.97, 'liso', AZUL2);
  for (let i = 0; i < 10; i++) {
    const x = 110.5 + i * 4.18;
    ventana('frente', x, x + 3.8, 2.6, 4.25, 5, {vidrio: 0x8d9a9e, marco: BLANCO, nx: 4, ny: 2});
    pano('frente', x - 0.25, x - 0.19, 0, 5.4, 4.96, 'liso', AZUL2);
  }

  // Right side facade
  for (let z = 17; z < 41.4; z += 1) pano('der', z, z + 0.07, 0.5, 8.1, 152.54, 'liso', 0x8f7b5f);
  for (let i = 0; i < 4; i++) {
    const z = 18 + i * 5.8;
    ventana('der', z, z + 2.6, 5.8, 6.8, 152.55, {vidrio: VID, marco: CREMA, nx: 3, ny: 1});
  }
  // Rear service doors
  for (const x of [18, 38, 72, 92, 118, 138]) {
    caja(x, x + 4, 0, 4.4, 41.45, 41.65, 'metal', 0x5b6267);
  }

  // ---------- Perimeter wall, following the oblique front line ----------
  const zf = x => 1.7 - (x - 8) * 1.7 / 145.2 + 0.12;
  function muro(x0, x1, h) {
    const n = Math.max(1, Math.round((x1 - x0) / 7.2)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, z = zf(a);
      caja(a, a + w, 0, h, z, z + 0.38, 'ladrillo', CREMA);
      caja(a, a + w, h, h + 0.09, z - 0.05, z + 0.43, 'concreto', 0x77705f);
      caja(a, a + w, 0, 0.45, z - 0.03, z + 0.1, 'concreto', CREMA2);
    }
  }
  muro(8.1, 10.2, 2.7);
  muro(10.2, 53.4, 3.3);
  muro(53.4, 110, 2.75);
  // Pairs of framed blind panels
  for (let i = 0; i < 6; i++) {
    const a = 10.2 + i * 7.2, z = zf(a);
    for (const d of [1.3, 3.75]) {
      const x = a + d;
      pano('frente', x, x + 2.15, 2.45, 3.1, z - 0.015, 'liso', CREMA2);
      caja(x, x + 2.15, 3.06, 3.12, z - 0.06, z + 0.02, 'liso', 0xa89870);
      caja(x, x + 2.15, 2.42, 2.48, z - 0.06, z + 0.02, 'liso', 0xa89870);
      caja(x, x + 0.06, 2.45, 3.1, z - 0.06, z + 0.02, 'liso', 0xa89870);
      caja(x + 2.09, x + 2.15, 2.45, 3.1, z - 0.06, z + 0.02, 'liso', 0xa89870);
    }
  }
  // Wall vents and small service door
  for (const x of [44.3, 45.6]) {
    const z = zf(39);
    pano('frente', x, x + 0.42, 1.0, 1.6, z - 0.04, 'metal', 0x857a60);
    for (let y = 1.08; y < 1.55; y += 0.12) pano('frente', x, x + 0.42, y, y + 0.04, z - 0.06, 'metal', 0x4f4a3d);
  }
  pano('frente', 54.3, 55.2, 0.1, 2.2, zf(53.4) - 0.05, 'metal', 0xb5a57d);

  // Slatted gate between the wall and the warehouse
  caja(10, 10.15, 0, 0.5, 1.8, 9, 'concreto', CONC);
  caja(10.02, 10.12, 2.9, 3.05, 1.8, 9, 'metal', 0x8b8f90);
  for (let z = 2.2; z < 9; z += 0.25) pano('izq', z, z + 0.12, 0.5, 3, 10.04, 'metal', 0x9a9c98);

  // Blue fence with concrete pillars and pale slats on the right
  for (let i = 0; i < 6; i++) {
    const w = 42.6 / 6, a = 110 + i * w, z = zf(a);
    caja(a, a + w, 0, 2.3, z, z + 0.25, 'liso', AZUL);
    for (const y of [0.55, 1.1, 1.65]) pano('frente', a, a + w, y, y + 0.04, z - 0.02, 'liso', AZUL2);
    // Dark glazing behind the pale slats
    pano('frente', a, a + w, 2.3, 3.4, z + 0.16, 'vidrio', VOSC);
    for (let x = a + 0.3; x < a + w; x += 0.27) pano('frente', x, x + 0.14, 2.3, 3.4, z + 0.12, 'metal', 0xb2b5b1);
    caja(a, a + w, 3.38, 3.5, z + 0.05, z + 0.25, 'metal', AZUL2);
    caja(a, a + 0.42, 0, 3.6, z - 0.06, z + 0.36, 'concreto', CONC);
    caja(a + w / 2, a + w / 2 + 0.08, 0, 3.4, z - 0.05, z + 0.05, 'metal', AZUL2);
  }
  caja(152.3, 152.7, 0, 3.6, 0.15, 5.1, 'concreto', CONC);
  caja(109.9, 110.15, 0, 2.75, 0.7, 5.1, 'ladrillo', CREMA);
}
