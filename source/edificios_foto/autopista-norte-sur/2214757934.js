export const medidas = { ancho: 10.1, fondo: 17.1, alto: 10.36 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 17.1;
  const BEIGE = 0xb9a988, BEIGE2 = 0xc9b893, GRIS = 0x9b9a94, MARCO = 0xc3c5c0;
  const VID = 0x71828a, VID2 = 0x8fa0a8, OSCURO = 0x25272a, LADR = 0xa9674a, LAMINA = 0x55585a;
  const arco = x => 9.0 + 1.2 * (1 - Math.pow((x - W / 2) / (W / 2), 2));

  // ---------- Massing ----------
  caja(0.1, W - 0.1, 0, 3.0, 0.9, D, 'concreto', GRIS);
  caja(0.1, W - 0.1, 3.0, 8.6, 0, D, 'concreto', BEIGE);
  caja(0, 0.1, 0, 9.0, 0, D, 'concreto', 0xa3a19a);
  caja(W - 0.1, W, 0, 9.0, 0, D, 'ladrillo', LADR);

  // ---------- Curved roof, glazed front gable, rear gable ----------
  const N = 24, zf = -0.55, t = 0.14;
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N, ya = arco(a), yb = arco(b);
    cuad([a, 8.6, 0], [b, 8.6, 0], [b, yb, 0], [a, ya, 0], 'vidrio', VID2);
    cuad([b, 8.6, D], [a, 8.6, D], [a, ya, D], [b, yb, D], 'concreto', GRIS);
    cuad([a, ya + t, zf], [b, yb + t, zf], [b, yb + t, D], [a, ya + t, D], 'metal', i % 2 ? 0x74787a : 0x6b6f71);
    cuad([a, ya, zf], [b, yb, zf], [b, yb, D], [a, ya, D], 'metal', LAMINA);
    cuad([a, ya, zf], [b, yb, zf], [b, yb + t, zf], [a, ya + t, zf], 'metal', 0x3d4042);
    cuad([a, ya, D], [b, yb, D], [b, yb + t, D], [a, ya + t, D], 'metal', 0x3d4042);
    // light frame following the arch
    cuad([a, ya - 0.1, -0.05], [b, yb - 0.1, -0.05], [b, yb, -0.05], [a, ya, -0.05], 'metal', MARCO);
  }
  pano('izq', zf, D, 9.0, 9.0 + t, 0, 'metal', LAMINA);
  pano('der', zf, D, 9.0, 9.0 + t, W, 'metal', LAMINA);
  // gable mullions
  for (let i = 1; i < 9; i++) {
    const x = W * i / 9;
    caja(x - 0.03, x + 0.03, 8.65, arco(x) - 0.02, -0.06, 0, 'metal', MARCO);
  }
  caja(0, W, 8.55, 8.68, -0.09, 0, 'metal', MARCO);
  // roof supports under the overhang
  for (const x of [0.12, 3.6, 6.75, 9.98])
    caja(x - 0.05, x + 0.05, arco(x) - 0.14, arco(x) - 0.02, -0.5, 0, 'metal', LAMINA);

  // ---------- Third floor: near continuous glazing ----------
  caja(0, 0.25, 7.0, 8.6, -0.06, 0, 'concreto', GRIS);
  caja(W - 0.18, W, 7.0, 8.6, -0.06, 0, 'concreto', GRIS);
  const piso3 = [
    [0.27, 0.8, 1, 3], [0.8, 2.85, 1, 1], [2.98, 3.6, 1, 3],
    [3.72, 4.15, 1, 3], [4.15, 6.2, 2, 1], [6.2, 6.68, 1, 3],
    [6.82, 7.4, 1, 3], [7.46, 8.7, 1, 1], [8.7, 9.9, 1, 1]
  ];
  for (const [a, b, nx, ny] of piso3)
    ventana('frente', a, b, 7.05, 8.55, 0, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.07, nx, ny});
  for (const [a, b] of [[2.85, 2.98], [3.6, 3.72], [6.68, 6.82]])
    caja(a, b, 7.0, 8.55, -0.08, 0, 'metal', 0xaeb0aa);

  // ---------- Projecting band and gym banner ----------
  caja(0, W, 5.78, 6.98, -0.25, 0, 'concreto', BEIGE2);
  caja(0, W, 6.96, 7.05, -0.32, 0, 'concreto', 0xa39a86);
  caja(0, W, 5.72, 5.82, -0.32, 0, 'concreto', 0x9c8d70);
  caja(0.3, 9.9, 5.98, 6.93, -0.29, -0.25, 'liso', 0xd8cfac);
  aviso('frente', 1.6, 8.2, 6.08, 6.86, -0.30, 'PRACTICA BOXEO + FITNES + JUDO', {fondo: 0xd8cfac, tinta: 0x29251d});
  pano('frente', 8.25, 9.88, 6.0, 6.91, -0.30, 'liso', 0x2c3a26);

  const disco = (cx, cy, r, z, color) => {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(2 * Math.PI * k / n), cy + r * Math.sin(2 * Math.PI * k / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
    }
  };
  // boxing logo
  disco(0.95, 6.45, 0.45, -0.305, 0x1f211c);
  disco(0.95, 6.45, 0.35, -0.315, 0xb9b58f);
  disco(0.95, 6.45, 0.29, -0.325, 0x24261f);
  aviso('frente', 0.71, 1.19, 6.36, 6.54, -0.335, 'BOXING', {fondo: 0x24261f, tinta: 0xe0d8b0});
  // judo picture, simplified
  disco(8.75, 6.52, 0.22, -0.31, 0xc9b765);
  disco(9.12, 6.38, 0.27, -0.315, 0xd8d0a0);
  disco(9.42, 6.55, 0.17, -0.31, 0x9d9a55);
  // small floodlights under the banner
  for (const x of [2.3, 4.3, 6.2, 8.1]) {
    caja(x - 0.02, x + 0.02, 5.86, 5.9, -0.55, -0.25, 'metal', OSCURO);
    caja(x - 0.09, x + 0.09, 5.84, 5.96, -0.65, -0.53, 'metal', OSCURO);
  }

  // ---------- Second floor: three large windows ----------
  for (const [a, b] of [[0.35, 2.9], [3.65, 6.5], [7.25, 9.9]]) {
    const c = a + 0.5;
    ventana('frente', a, c, 4.45, 5.7, 0, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 1, ny: 2});
    ventana('frente', c, b, 4.45, 5.7, 0, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
    ventana('frente', a, b, 3.92, 4.45, 0, {vidrio: VID2, marco: 0xd4d5cf, grosor: 0.05, nx: 6, ny: 1});
  }
  for (const [a, b] of [[0, 0.32], [2.93, 3.62], [6.53, 7.22], [9.93, W]])
    caja(a, b, 3.9, 5.75, -0.12, 0, 'concreto', BEIGE);

  // sill band and floor slab
  caja(0, W, 3.15, 3.9, -0.25, 0, 'concreto', BEIGE2);
  caja(0, W, 3.84, 3.92, -0.3, 0, 'concreto', 0xa39677);
  caja(0, W, 2.88, 3.16, -0.32, 0.95, 'concreto', 0xaaa9a3);
  for (const x of [1.9, 3.75, 5.6]) pano('frente', x, x + 0.03, 3.16, 3.84, -0.255, 'liso', 0x8f8268);

  // DOSO CINCO sign
  caja(2.35, 4.05, 3.65, 4.88, -0.4, -0.12, 'liso', 0xf0f0ec);
  aviso('frente', 2.4, 3.62, 4.38, 4.84, -0.41, 'DOSO', {fondo: 0xf0f0ec, tinta: 0x51317f});
  disco(3.8, 4.61, 0.21, -0.41, 0x51317f);
  disco(3.8, 4.61, 0.14, -0.42, 0x79b04a);
  aviso('frente', 2.4, 4.0, 3.9, 4.38, -0.41, 'CINCO', {fondo: 0xf0f0ec, tinta: 0x3f8f45});
  aviso('frente', 2.5, 3.95, 3.68, 3.88, -0.41, 'FUN LOUNGE', {fondo: 0xf0f0ec, tinta: 0x51317f});

  // FERREDEPOSITO sign
  caja(6.2, 9.98, 2.95, 3.88, -0.42, -0.2, 'liso', 0xe9e9e8);
  aviso('frente', 6.95, 8.6, 3.45, 3.82, -0.43, 'FERREDEPOSITO', {fondo: 0xe9e9e8, tinta: 0x263f7d});
  aviso('frente', 8.62, 9.9, 3.45, 3.84, -0.43, 'El Pais', {fondo: 0xe9e9e8, tinta: 0xc92832});
  aviso('frente', 6.95, 9.9, 3.24, 3.43, -0.43, 'Todo lo Relacionado con Materiales para Construccion', {fondo: 0xe9e9e8, tinta: 0xb23a3a});
  aviso('frente', 6.95, 9.9, 3.0, 3.2, -0.43, '311 2944412 - 310 7648782 - 294 5784', {fondo: 0xe9e9e8, tinta: 0x30384e});
  caja(6.05, 6.75, 3.08, 3.76, -0.45, -0.2, 'liso', 0xb42a30);
  disco(6.4, 3.42, 0.54, -0.46, 0xb42a30);
  disco(6.4, 3.42, 0.42, -0.47, 0xf0f0ee);
  disco(6.4, 3.42, 0.33, -0.48, 0x2b4a86);
  aviso('frente', 6.12, 6.68, 3.32, 3.54, -0.49, 'El Pais', {fondo: 0x2b4a86, tinta: 0xffffff});

  // ---------- Ground floor, recessed ----------
  caja(0, 0.38, 0, 2.9, -0.05, 0.92, 'concreto', 0xc0c1bd);
  caja(1.3, 1.5, 0, 2.9, 0, 0.92, 'concreto', 0xaaa9a3);
  caja(5.45, 5.75, 0, 2.9, 0, 0.92, 'concreto', 0xa09c91);
  caja(9.8, W, 0, 2.9, 0, 0.92, 'concreto', 0xa09c91);
  // barred stair door
  pano('frente', 0.38, 1.3, 0, 2.88, 0.88, 'liso', 0x4a4e50);
  for (let i = 0; i < 6; i++) {
    const x = 0.42 + i * 0.16;
    caja(x, x + 0.04, 0, 2.88, 0.3, 0.34, 'metal', 0xc9cbc8);
  }
  for (const y of [0.05, 1.1, 2.1, 2.8]) caja(0.38, 1.3, y, y + 0.05, 0.29, 0.35, 'metal', 0xc9cbc8);

  // left shop: rolled shutter, dark glazing and white grille
  pano('frente', 1.5, 5.45, 0, 2.88, 0.88, 'liso', OSCURO);
  ventana('frente', 1.55, 5.4, 0.1, 2.25, 0.87, {vidrio: 0x34393d, marco: 0x505457, nx: 4, ny: 1});
  caja(1.5, 5.45, 2.3, 2.9, 0.1, 0.4, 'metal', 0x3a3c3e);
  for (let i = 0; i < 4; i++) pano('frente', 1.5, 5.45, 2.38 + i * 0.13, 2.41 + i * 0.13, 0.09, 'metal', 0x5a5d5f);
  for (let i = 0; i <= 14; i++) {
    const x = 1.85 + i * 0.17;
    caja(x, x + 0.04, 0, 1.75, 0.5, 0.54, 'metal', 0xb9bcbb);
  }
  for (const y of [0.1, 0.9, 1.7]) caja(1.5, 4.27, y, y + 0.05, 0.49, 0.55, 'metal', 0xb9bcbb);

  // right shop: hardware store entrance
  pano('frente', 5.75, 9.8, 0, 2.88, 0.88, 'liso', 0x2e3134);
  ventana('frente', 5.8, 7.7, 0.1, 2.2, 0.87, {vidrio: 0x3b444a, marco: 0x5b6063, nx: 2, ny: 1});
  ventana('frente', 7.75, 9.75, 0.1, 2.2, 0.87, {vidrio: 0x3b444a, marco: 0x5b6063, nx: 2, ny: 1});
  caja(5.75, 9.8, 2.5, 2.9, 0.12, 0.42, 'metal', 0x55585a);
  aviso('frente', 5.85, 8.1, 2.24, 2.5, 0.84, 'FERREDEPOSITO', {fondo: 0x2f5c94, tinta: 0xf0f0f0});

  // ---------- Back facade ----------
  for (const [y0, y1] of [[3.95, 5.4], [6.9, 8.2]])
    rejilla(0.7, W - 0.7, y0, y1, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, D - 0.07, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 3, ny: 1});
      pano('fondo', a0 + 0.06, a1 - 0.06, b0 + 0.06, b1 - 0.06, D, 'vidrio', VID);
    }, {margenX: 0.35, margenY: 0});
  pano('fondo', 4.4, 5.4, 0, 2.2, D, 'metal', 0x5b5f60);
}
