export const medidas = { ancho: 18, fondo: 31.6, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24221f, ORO = 0xc07a3a, ORO2 = 0xb56f33, LAM = 0x8f979b, OXIDO = 0x86604a;
  const BLANCO = 0xd6d2c6, TEJA = 0xa65a4c, VID = 0x2c3438, LAD = 0x8a4b38, GRANATE = 0x6e3f38;

  // ---------- 1. VIKINGO PARRILLA (left corner) ----------
  caja(0.15, 6.1, 0, 3.0, 1.5, 7, 'liso', NEGRO);
  // corner bay with brick base and serving window
  caja(0.15, 2.5, 0, 0.95, 0.12, 1.5, 'ladrillo', LAD);
  caja(0.15, 2.5, 0.95, 2.6, 0.12, 1.5, 'liso', NEGRO);
  caja(0.1, 2.55, 0.92, 1.02, 0.02, 0.3, 'liso', 0x4a4440);
  ventana('frente', 0.3, 2.35, 1.05, 2.4, 0.12, {vidrio: VID, marco: 0x55585a, nx: 3, ny: 1});
  ventana('izq', 0.3, 1.4, 1.05, 2.4, 0.15, {vidrio: VID, marco: 0x55585a, nx: 2, ny: 1});
  aviso('frente', 0.45, 1.05, 1.95, 2.25, 0.04, 'VIKINGO', {fondo: 0x2a1512, tinta: 0xff5a36});
  // recessed entrance
  ventana('frente', 2.75, 3.95, 0.05, 2.35, 1.5, {vidrio: 0x1d2224, marco: 0x3a3029, nx: 2, ny: 1});
  // barred right part
  caja(4.05, 4.2, 0, 2.6, 0.1, 1.5, 'liso', NEGRO);
  caja(5.95, 6.1, 0, 2.6, 0.1, 1.5, 'liso', NEGRO);
  ventana('frente', 4.35, 5.85, 0.9, 2.35, 1.5, {vidrio: VID, marco: 0x2f2c29, nx: 2, ny: 1});
  for (let i = 0; i <= 12; i++) {
    const x = 4.24 + i * 0.138;
    caja(x, x + 0.03, 0, 2.6, 0.14, 0.17, 'metal', 0x151515);
  }
  caja(4.2, 5.95, 0.15, 0.21, 0.12, 0.19, 'metal', 0x151515);
  caja(4.2, 5.95, 1.2, 1.26, 0.12, 0.19, 'metal', 0x151515);
  // dark fascia and roof slab
  caja(0.1, 6.12, 2.55, 3.0, 0.0, 1.6, 'liso', 0x1d1b19);
  inclinado(0.1, 6.1, 2.72, -0.45, 2.98, 0.02, 'metal', 0x35322f);
  techo(0.15, 6.1, 0, 7, 3.05, 'concreto', 0x77736b);
  // corrugated metal parapet
  caja(0.1, 5.3, 2.98, 4.05, 0.0, 0.12, 'metal', LAM);
  caja(0.1, 0.22, 2.98, 4.05, 0.12, 5.2, 'metal', 0x8b7d72);
  caja(0.22, 6.1, 2.98, 3.7, 5.08, 5.2, 'metal', 0x7f8486);
  caja(5.98, 6.1, 2.98, 3.7, 0.12, 5.08, 'metal', 0x7f8486);
  for (let i = 0; i < 20; i++) {
    const x = 0.14 + i * 0.26;
    caja(x, x + 0.1, 2.98, 4.05, -0.04, 0.0, 'metal', i % 5 === 3 ? 0x94806f : 0xa3abae);
  }
  for (let i = 0; i < 20; i++) {
    const z = 0.08 + i * 0.255;
    caja(0.05, 0.1, 2.98, 4.05, z, z + 0.1, 'metal', i % 3 === 1 ? OXIDO : (i % 3 === 2 ? 0x9c8f85 : 0xa3a5a3));
    if (i % 2 === 0) pano('izq', z, z + 0.25, 3.72, 4.05, 0.045, 'liso', 0x77503d);
  }
  // Vikingo badge
  caja(2.55, 4.55, 3.2, 3.95, -0.14, -0.04, 'liso', 0x25272a);
  caja(2.85, 4.25, 3.95, 4.18, -0.14, -0.04, 'liso', 0x25272a);
  caja(2.8, 4.3, 2.92, 3.2, -0.14, -0.04, 'liso', 0x25272a);
  cuad([2.6, 3.85, -0.15], [4.5, 3.85, -0.15], [4.2, 4.13, -0.15], [2.9, 4.13, -0.15], 'liso', 0xb9bcba);
  aviso('frente', 2.62, 4.48, 3.3, 3.88, -0.16, 'VIKINGO', {fondo: 0x303337, tinta: 0xe2e2dc});
  aviso('frente', 2.88, 4.22, 2.97, 3.22, -0.16, 'PARRILLA', {fondo: 0x25272a, tinta: 0xd8d8d0});
  // viking head emblem
  caja(1.5, 2.1, 3.45, 3.85, -0.12, -0.04, 'liso', 0x2c2e30);
  cuad([1.5, 3.85, -0.12], [2.1, 3.85, -0.12], [1.92, 4.12, -0.12], [1.68, 4.12, -0.12], 'liso', 0xb5b8b5);
  cuad([1.53, 3.5, -0.13], [2.07, 3.5, -0.13], [1.86, 3.05, -0.13], [1.74, 3.05, -0.13], 'liso', 0xb5b8b5);
  pano('frente', 1.6, 1.76, 3.62, 3.74, -0.13, 'liso', 0xdededa);
  pano('frente', 1.84, 2.0, 3.62, 3.74, -0.13, 'liso', 0xdededa);
  cuad([1.52, 3.8, -0.12], [1.52, 3.65, -0.12], [1.2, 3.85, -0.12], [1.22, 4.08, -0.12], 'liso', 0x3a3c3e);
  cuad([2.08, 3.8, -0.12], [2.08, 3.65, -0.12], [2.4, 3.85, -0.12], [2.38, 4.08, -0.12], 'liso', 0x3a3c3e);
  // dark billboard panel at the right end of the parapet
  caja(4.75, 6.25, 2.98, 5.05, 0.13, 0.25, 'liso', 0x55524f);
  caja(6.2, 6.3, 2.9, 5.15, 0.1, 0.3, 'metal', 0x2f2e2d);
  cuad([5.2, 4.2, 0.12], [5.95, 4.3, 0.12], [5.8, 4.85, 0.12], [5.45, 4.6, 0.12], 'liso', 0x2b2928);
  aviso('frente', 4.85, 6.1, 3.65, 4.1, 0.11, 'El Corral', {fondo: 0x55524f, tinta: 0x9a9690});
  // chimney
  caja(1.1, 2.1, 3.0, 6.05, 2.6, 3.6, 'concreto', 0xa7a293);
  caja(1.06, 2.14, 5.85, 5.95, 2.56, 3.64, 'metal', 0x5b544c);
  for (const [x, z] of [[1.12, 2.62], [2.0, 2.62], [1.12, 3.5], [2.0, 3.5]])
    caja(x, x + 0.08, 6.05, 6.28, z, z + 0.08, 'metal', 0x2b2a29);
  caja(0.95, 2.25, 6.26, 6.34, 2.45, 3.75, 'metal', 0x2f2e2d);
  // side wall of the grill: maroon sheeting
  pano('izq', 1.55, 7, 0.95, 2.55, 0.13, 'metal', GRANATE);
  pano('izq', 1.55, 7, 0, 0.95, 0.13, 'ladrillo', LAD);
  caja(0.08, 0.16, 2.5, 2.98, 1.5, 7, 'liso', 0xb8b2a6);

  // ---------- 2. LOW SHED ALONG THE SIDE STREET ----------
  caja(0.6, 8.6, 0, 2.75, 7, 31.5, 'liso', GRANATE);
  caja(0.5, 0.62, 2.5, 2.95, 7, 31.5, 'liso', BLANCO);
  for (let i = 0; i < 48; i++) {
    const z = 7.1 + i * 0.5;
    pano('izq', z, z + 0.2, 0.5, 2.5, 0.585, 'metal', 0x7d4a42);
  }
  // shed roof, sloping up toward the two-storey building
  const cub = (z0, z1, c) => cuad([0.3, 2.95, z0], [0.3, 2.95, z1], [8.6, 3.55, z1], [8.6, 3.55, z0], 'metal', c);
  cub(6.9, 11.5, 0x3d64a3);
  cub(11.5, 31.55, 0x85837d);
  for (let i = 0; i < 20; i++) {
    const z = 11.9 + i;
    cuad([0.3, 2.98, z], [0.3, 2.98, z + 0.12], [8.6, 3.58, z + 0.12], [8.6, 3.58, z], 'metal', 0x6d6b66);
  }
  cuad([0.6, 2.7, 7], [8.6, 2.7, 7], [8.6, 3.55, 7], [0.6, 2.97, 7], 'liso', 0x5b5650);
  cuad([0.6, 2.7, 31.5], [8.6, 2.7, 31.5], [8.6, 3.55, 31.5], [0.6, 2.97, 31.5], 'liso', GRANATE);
  // white picket fence on its kerb
  caja(0.04, 0.62, 0, 0.3, 7, 31.5, 'concreto', 0x7d7870);
  for (let i = 0; i < 88; i++) {
    const z = 7.05 + i * 0.277;
    caja(0.06, 0.12, 0.3, 2.25, z, z + 0.12, 'liso', BLANCO);
  }
  caja(0.12, 0.17, 0.6, 0.68, 6.95, 31.5, 'metal', BLANCO);
  caja(0.12, 0.17, 1.9, 1.98, 6.95, 31.5, 'metal', BLANCO);
  for (let i = 0; i < 7; i++) {
    const z = 7 + i * 4.06;
    caja(0.04, 0.18, 0, 2.95, z, z + 0.12, 'liso', 0xb79a72);
    caja(0.04, 0.6, 2.8, 2.92, z, z + 0.12, 'liso', 0xb79a72);
  }
  // dark gate bars next to the grill
  for (let i = 0; i < 20; i++) {
    const z = 3.2 + i * 0.19;
    caja(0.05, 0.1, 0, 2.3, z, z + 0.05, 'metal', i < 9 ? 0x1b1b1b : BLANCO);
  }
  caja(0.05, 0.14, 0.4, 0.46, 3.2, 7, 'metal', 0x3a3a38);
  caja(0.05, 0.14, 2.1, 2.16, 3.2, 7, 'metal', 0x3a3a38);

  // ---------- 3. SHOP ROW ----------
  caja(6.1, 17.9, 0, 3.0, 0.1, 5, 'liso', 0x6b5a48);
  // red corrugated roof
  inclinado(6.12, 17.95, 3.06, -0.45, 3.72, 5, 'metal', TEJA);
  for (let i = 0; i < 29; i++) {
    const x = 6.35 + i * 0.4;
    inclinado(x, x + 0.15, 3.09, -0.45, 3.75, 5, 'metal', i % 4 === 2 ? 0xc48a7c : 0x8d483d);
  }
  cuad([17.9, 2.95, 0.1], [17.9, 2.95, 5], [17.9, 3.71, 5], [17.9, 3.12, 0.1], 'liso', ORO2);
  cuad([6.12, 2.95, 0.1], [6.12, 2.95, 5], [6.12, 3.71, 5], [6.12, 3.12, 0.1], 'liso', ORO2);

  // Delicious Coffee Shop
  caja(6.12, 11.0, 2.72, 3.06, -0.3, 0.1, 'liso', 0xc9743a);
  pano('frente', 6.12, 11, 0, 2.72, 0.08, 'liso', 0x2a2523);
  caja(6.12, 6.3, 0, 2.72, -0.05, 0.1, 'liso', ORO);
  caja(10.85, 11.0, 0, 2.72, -0.05, 0.1, 'liso', ORO);
  caja(6.4, 8.3, 0, 0.9, -0.03, 0.1, 'ladrillo', LAD);
  ventana('frente', 6.4, 8.3, 0.95, 2.3, 0.08, {vidrio: VID, marco: 0x1c1a19, nx: 2, ny: 1});
  ventana('frente', 8.45, 9.5, 0.03, 2.3, 0.08, {vidrio: 0x1e2426, marco: 0x1c1a19, nx: 1, ny: 1});
  ventana('frente', 9.65, 10.75, 0.6, 2.3, 0.08, {vidrio: VID, marco: 0x1c1a19, nx: 2, ny: 2});
  inclinado(6.2, 10.9, 2.42, -1.25, 2.78, -0.28, 'liso', 0x2b2b2d);
  caja(6.2, 10.9, 2.16, 2.43, -1.27, -1.23, 'liso', 0x262628);
  aviso('frente', 6.6, 9.4, 2.18, 2.41, -1.29, 'DELICIOUS COFFEE SHOP', {fondo: 0x262628, tinta: 0xf0f0ec});
  aviso('frente', 9.7, 10.6, 2.2, 2.39, -1.29, 'ESTD 2021', {fondo: 0x262628, tinta: 0xd8d8d4});
  cuad([6.2, 2.43, -1.25], [6.2, 2.78, -0.28], [6.2, 2.7, -0.28], [6.2, 2.16, -1.25], 'liso', 0x222224);
  cuad([10.9, 2.43, -1.25], [10.9, 2.78, -0.28], [10.9, 2.7, -0.28], [10.9, 2.16, -1.25], 'liso', 0x222224);

  // Fruit and juice shop
  caja(11.0, 17.92, 2.62, 3.06, -0.3, 0.1, 'liso', 0xa9b83c);
  aviso('frente', 12.4, 16.6, 2.68, 3.0, -0.32, 'FRUTAS · JUGOS · ENSALADAS', {fondo: 0xb4c343, tinta: 0x9a3324});
  for (let i = 0; i < 4; i++) {
    pano('frente', 11.2 + i * 0.28, 11.36 + i * 0.28, 2.76, 2.92, -0.31, 'liso', [0xd8452e, 0xe9a52c, 0x4b8a35, 0xd8452e][i]);
    pano('frente', 16.75 + i * 0.28, 16.91 + i * 0.28, 2.76, 2.92, -0.31, 'liso', [0xe9a52c, 0xd8452e, 0xf0e6c0, 0x4b8a35][i]);
  }
  pano('frente', 11, 17.9, 0, 2.62, 0.08, 'liso', 0x3a322b);
  caja(11.05, 12.3, 0, 2.62, -0.06, 0.1, 'liso', 0xc3d36a);
  aviso('frente', 11.15, 12.2, 2.0, 2.45, -0.08, 'JUGOS', {fondo: 0xe6ebc0, tinta: 0x3f7a2c});
  rejilla(11.2, 12.15, 0.5, 1.9, 2, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -0.07, 'liso', [0xe0a63a, 0xcf5a3a, 0x7da53e][(i + j) % 3]);
  }, {margenX: 0.1, margenY: 0.1});
  caja(12.4, 14.4, 0, 0.8, -0.04, 0.1, 'ladrillo', LAD);
  ventana('frente', 12.4, 14.4, 0.85, 2.5, 0.08, {vidrio: 0x3a3a34, marco: 0x5c4a36, nx: 2, ny: 3});
  for (let i = 0; i < 6; i++) {
    const x = 12.5 + i * 0.31;
    caja(x, x + 0.24, 0.8, 0.98, -0.12, 0.09, 'liso', [0xd9962f, 0xc9502f, 0x8aa63a][i % 3]);
  }
  caja(14.5, 16.9, 0, 0.7, -0.04, 0.1, 'ladrillo', LAD);
  ventana('frente', 14.6, 16.8, 0.75, 2.5, 0.08, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  for (let i = 0; i < 13; i++) {
    const x = 14.52 + i * 0.193;
    caja(x, x + 0.05, 0.65, 2.62, -0.09, -0.03, 'metal', 0xe4e2da);
  }
  caja(14.5, 16.9, 1.5, 1.57, -0.1, -0.03, 'metal', 0xe4e2da);
  ventana('frente', 17.0, 17.75, 0.03, 2.4, 0.08, {vidrio: 0x1e2426, marco: 0x3a332c});

  // ---------- 4. TWO-STOREY ORANGE GABLED BUILDING ----------
  const XL = 8.6, XR = 17.85, XC = 13.2, Z0 = 5, Z1 = 24, YE = 5.35, YA = 5.5, YR = 6.88;
  caja(XL, XR, 0, YE, Z0, Z1, 'liso', ORO);
  for (const z of [Z0, Z1]) {
    cuad([XL, YE, z], [XC, YE, z], [XC, YR, z], [XL, YA, z], 'liso', ORO);
    cuad([XC, YE, z], [XR, YE, z], [XR, YA, z], [XC, YR, z], 'liso', ORO);
  }
  pano('izq', Z0, Z1, YE, YA, XL, 'liso', ORO);
  pano('der', Z0, Z1, YE, YA, XR, 'liso', ORO);
  // roof planes with eaves
  const za = Z0 - 0.35, zb = Z1 + 0.3, xl = XL - 0.3, xr = 17.98;
  const yl = 5.5, yr = 5.56, yc = 6.98;
  cuad([xl, yl, za], [XC, yc, za], [XC, yc, zb], [xl, yl, zb], 'metal', 0x8c6a58);
  cuad([XC, yc, za], [xr, yr, za], [xr, yr, zb], [XC, yc, zb], 'metal', 0x8c6a58);
  for (const z of [za, zb]) {
    cuad([xl, yl, z], [XC, yc, z], [XC, yc - 0.16, z], [xl, yl - 0.16, z], 'liso', 0x5a3a28);
    cuad([XC, yc, z], [xr, yr, z], [xr, yr - 0.16, z], [XC, yc - 0.16, z], 'liso', 0x5a3a28);
  }
  for (let i = 1; i < 19; i++) {
    const z = Z0 + i;
    cuad([xl, yl + 0.02, z], [XC, yc + 0.015, z], [XC, yc + 0.015, z + 0.1], [xl, yl + 0.02, z + 0.1], 'metal', 0x74564a);
    cuad([XC, yc + 0.015, z], [xr, yr + 0.02, z], [xr, yr + 0.02, z + 0.1], [XC, yc + 0.015, z + 0.1], 'metal', 0x74564a);
  }
  // upper front windows
  for (const [a, b] of [[9.55, 11.75], [12.6, 14.8], [15.6, 17.55]]) {
    ventana('frente', a, b, 4.1, 5.12, Z0, {vidrio: 0x39434a, marco: 0x4b4540, nx: 4, ny: 1});
    caja(a - 0.08, b + 0.08, 3.99, 4.08, Z0 - 0.1, Z0, 'liso', 0xa8622e);
  }
  // small vent duct rising from the shop roof
  caja(14.35, 14.75, 3.4, 4.45, 4.3, 4.7, 'metal', 0x9a9c9a);
  caja(14.28, 14.82, 4.45, 4.53, 4.23, 4.77, 'metal', 0x7d807f);
  // side and rear windows
  for (let i = 0; i < 5; i++) {
    const z = 6.6 + i * 3.5;
    ventana('izq', z, z + 2, 4.1, 5.1, XL, {vidrio: 0x39434a, marco: 0x4b4540, nx: 3, ny: 1});
  }
  for (const a of [9.6, 12.4, 15.2])
    ventana('fondo', a, a + 1.9, 4.1, 5.1, Z1, {vidrio: 0x39434a, marco: 0x4b4540, nx: 3, ny: 1});

  // ---------- 5. REAR SERVICE VOLUME ----------
  caja(8.6, 17.85, 0, 3.1, 24, 31.5, 'ladrillo', 0x9a5a42);
  inclinado(8.6, 17.9, 3.6, 24, 3.12, 31.55, 'metal', 0x85837d);
  cuad([17.85, 3.05, 24], [17.85, 3.05, 31.5], [17.85, 3.12, 31.5], [17.85, 3.6, 24], 'ladrillo', 0x9a5a42);
  cuad([8.62, 3.05, 24], [8.62, 3.05, 31.5], [8.62, 3.12, 31.5], [8.62, 3.6, 24], 'ladrillo', 0x9a5a42);
  ventana('fondo', 10, 11.8, 1.2, 2.3, 31.5, {vidrio: VID, marco: 0x4b4540, nx: 2, ny: 1});
  ventana('fondo', 14.6, 16.4, 1.2, 2.3, 31.5, {vidrio: VID, marco: 0x4b4540, nx: 2, ny: 1});
  caja(12.6, 13.7, 0, 2.2, 31.48, 31.56, 'metal', 0x5b5f60);
}
