export const medidas = { ancho: 10, fondo: 15.5, alto: 11.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.9, D = 12.8, F = 0.3, B = 0.15, G = 0.8;
  const crema = 0xdcd8cb, crema2 = 0xcfcabb, sucio = 0xb9b3a4, marco = 0xd6d6d0;
  const oscuro = 0x24272a, azul = 0x1f5fb8, azul2 = 0x3176cf, techoC = 0x4b4d4e;
  const eave = 9.25, zr = 5.5, yr = 11.0, yb = 9.4;

  // ---------- Massing ----------
  caja(0, W, 0, 3.3, G, D, 'liso', crema2);
  caja(0, W, 3.3, 9.2, F, D, 'liso', crema);
  cuad([0, 3.3, B], [W, 3.3, B], [W, 3.3, G], [0, 3.3, G], 'liso', sucio);
  caja(0, W, 3.3, 4.9, B, F, 'liso', crema);
  caja(0, W, 6.75, 7.25, B, F, 'liso', crema);
  caja(0, 2.4, 7.25, 8.05, B, F, 'liso', crema);
  caja(6.8, W, 7.25, 8.05, B, F, 'liso', crema);
  // rear strip of the lot
  caja(0, 1.75, 0, 3.2, D, 15.35, 'liso', sucio);

  // ---------- Gables and roof ----------
  for (const x of [0.01, W]) {
    const c = x > 1 ? azul : crema2;
    cuad([x, 9.2, F], [x, 9.2, zr], [x, yr, zr], [x, 9.32, F], 'metal', c);
    cuad([x, 9.2, zr], [x, 9.2, D], [x, yb, D], [x, yr, zr], 'metal', c);
  }
  pano('fondo', 0, W, 9.2, yb, D, 'liso', crema2);
  inclinado(0, 10, eave, 0, yr + 0.04, zr, 'metal', techoC);
  inclinado(0, 10, yr + 0.04, zr, yb + 0.02, 12.88, 'metal', techoC);
  caja(0, 10, 9.17, eave, 0, F, 'metal', 0x37393b);
  for (let i = 0; i < 34; i++) {
    const x = 0.05 + i * 0.295;
    inclinado(x, x + 0.11, eave + 0.03, 0, yr + 0.07, zr, 'metal', 0x626466);
    inclinado(x, x + 0.11, yr + 0.07, zr, yb + 0.05, 12.88, 'metal', 0x626466);
    caja(x, x + 0.11, 9.19, eave + 0.03, -0.02, 0.05, 'metal', 0x55585a);
  }
  caja(0, 10, yr, yr + 0.1, zr - 0.12, zr + 0.12, 'metal', 0x55585a);

  // ---------- Second floor: continuous glazed band ----------
  const m2 = [[0.08, 2.1], [2.1, 4.5], [4.5, 7.1], [7.1, W - 0.03]];
  const cort = [0x8d979a, 0x929a9b, 0x8a8589, 0x959da0];
  m2.forEach((m, k) => {
    const mid = m[0] + (m[1] - m[0]) * 0.47;
    ventana('frente', m[0], mid, 4.9, 6.33, F, {vidrio: cort[k], marco, grosor: 0.06});
    ventana('frente', m[0], mid, 6.33, 6.75, F, {vidrio: 0x7d898e, marco, grosor: 0.05, saliente: 0.1});
    ventana('frente', mid, m[1], 4.9, 6.75, F, {vidrio: cort[k], marco, grosor: 0.06});
    if (k > 0) caja(m[0] - 0.05, m[0] + 0.05, 4.9, 6.75, 0.19, F, 'liso', crema2);
  });
  caja(0, W, 4.86, 4.93, 0.08, F, 'liso', crema2);

  // ---------- Third floor: low / tall / tall / low ----------
  ventana('frente', 0.15, 2.38, 8.05, 9.15, F, {vidrio: 0xa3adb0, marco, nx: 3});
  for (const a of [2.42, 4.62]) {
    caja(a, a + 2.18, 7.25, 9.17, B, F, 'liso', crema2);
    const mid = a + 0.98;
    ventana('frente', a, mid, 7.25, 8.77, B, {vidrio: 0x98a19f, marco, grosor: 0.06});
    ventana('frente', a, mid, 8.77, 9.15, B, {vidrio: 0x7f8b8f, marco, grosor: 0.05});
    ventana('frente', mid, a + 2.18, 7.25, 9.15, B, {vidrio: 0x98a19f, marco, grosor: 0.06});
    // horizontal blinds
    for (let j = 1; j < 9; j++) {
      pano('frente', a + 0.07, mid - 0.07, 7.25 + j * 0.165, 7.28 + j * 0.165, B - 0.035, 'liso', 0xc3c7c2);
      pano('frente', mid + 0.07, a + 2.11, 7.25 + j * 0.19, 7.28 + j * 0.19, B - 0.035, 'liso', 0xc3c7c2);
    }
  }
  ventana('frente', 6.9, 8.4, 8.05, 9.15, F, {vidrio: 0xb1babb, marco, nx: 2});
  ventana('frente', 8.4, W - 0.03, 8.05, 9.15, F, {vidrio: 0xb1babb, marco});
  caja(6.8, W, 8.0, 8.08, 0.05, F, 'liso', crema2);
  caja(0, 2.4, 8.0, 8.08, 0.05, F, 'liso', crema2);

  // ---------- Right side ----------
  ventana('der', F, 1.0, 4.9, 6.75, W, {vidrio: 0x6f7a7f, marco});
  ventana('der', F, 0.95, 8.1, 9.15, W, {vidrio: 0xa3adb0, marco});
  pano('der', 1.05, D, 8.15, 9.22, W + 0.01, 'metal', azul);
  for (let i = 0; i < 46; i++) {
    const z = 1.08 + i * 0.255, z2 = z + 0.09;
    const top = z < zr ? 9.24 + (z / zr) * 1.75 : yr - ((z - zr) / (12.88 - zr)) * 1.62;
    cuad([W + 0.03, 8.15, z], [W + 0.03, 8.15, z2], [W + 0.03, top - 0.03, z2], [W + 0.03, top - 0.03, z], 'metal', azul2);
  }
  caja(W - 0.05, W + 0.05, 8.08, 8.16, 1.0, D, 'liso', sucio);
  // advertising board
  caja(W - 0.02, W + 0.05, 5.15, 7.65, 1.15, 3.6, 'metal', 0x17384a);
  aviso('der', 1.2, 2.35, 6.75, 7.6, W + 0.06, 'Decoración artificial', {fondo: 0x17384a, tinta: 0xf0f0ea});
  aviso('der', 2.4, 3.55, 6.75, 7.6, W + 0.06, 'Jardín vertical', {fondo: 0x17384a, tinta: 0xf0f0ea});
  pano('der', 1.25, 2.3, 5.3, 6.65, W + 0.06, 'liso', 0xb9c4b4);
  pano('der', 1.25, 2.3, 5.55, 6.15, W + 0.07, 'liso', 0x4b7a37);
  pano('der', 1.85, 2.02, 5.4, 6.5, W + 0.08, 'liso', 0x20262a);
  pano('der', 2.45, 3.5, 5.3, 6.65, W + 0.06, 'liso', 0xc9ccc4);
  pano('der', 2.45, 3.5, 6.0, 6.35, W + 0.07, 'liso', 0x6c9155);
  pano('der', 2.85, 3.5, 5.3, 5.7, W + 0.07, 'liso', 0x9c4a45);
  // faded graffiti lettering
  for (let i = 0; i < 7; i++) {
    const z = 0.9 + i * 0.58, h = 4.75 + (i % 3) * 0.12, x = W + 0.015;
    cuad([x, 3.5, z], [x, 3.5, z + 0.42], [x, h, z + 0.5], [x, h, z + 0.08], 'liso', 0xaeb4b5);
    cuad([x + 0.01, 3.5, z], [x + 0.01, 3.5, z + 0.05], [x + 0.01, h, z + 0.13], [x + 0.01, h, z + 0.08], 'liso', 0x4d5355);
    cuad([x + 0.01, 3.9, z + 0.05], [x + 0.01, 3.96, z + 0.05], [x + 0.01, 4.4, z + 0.47], [x + 0.01, 4.34, z + 0.47], 'liso', 0x4d5355);
  }
  // slab line and stains
  caja(W - 0.05, W + 0.04, 3.25, 3.38, B, D, 'liso', sucio);
  pano('der', G, D, 0, 0.5, W + 0.01, 'liso', sucio);

  // ---------- Ground floor ----------
  caja(0, 0.3, 0, 3.3, F, G, 'liso', crema2);
  caja(9.2, W, 0, 3.3, F, G, 'liso', crema2);
  caja(5.95, 6.1, 0, 3.3, 0.5, G, 'liso', crema2);
  caja(0.3, 9.2, 3.0, 3.3, 0.6, G, 'liso', crema2);
  // white gate at the left
  pano('frente', 0.45, 2.05, 0, 2.75, G - 0.02, 'metal', 0xb9bdbb);
  for (let i = 0; i <= 12; i++) {
    const x = 0.45 + i * 0.13;
    caja(x, x + 0.03, 0, 2.75, G - 0.08, G, 'metal', 0xe4e5e1);
  }
  caja(0.45, 2.05, 1.2, 1.27, G - 0.09, G, 'metal', 0xe4e5e1);
  caja(0.45, 2.05, 2.68, 2.75, G - 0.09, G, 'metal', 0xe4e5e1);
  // graffitied shutter
  pano('frente', 2.35, 4.0, 0, 2.7, G - 0.02, 'metal', 0x8f9290);
  for (let j = 1; j < 14; j++) pano('frente', 2.35, 4.0, j * 0.19, j * 0.19 + 0.03, G - 0.03, 'metal', 0x6b6e6d);
  for (let i = 0; i < 5; i++) {
    const x = 2.45 + i * 0.3, z = G - 0.04;
    cuad([x, 1.0, z], [x + 0.07, 1.0, z], [x + 0.27, 1.9, z], [x + 0.2, 1.9, z], 'liso', 0x1d1e20);
    cuad([x, 1.7, z], [x, 1.77, z], [x + 0.28, 1.3, z], [x + 0.28, 1.23, z], 'liso', 0x1d1e20);
  }
  // barber shop
  pano('frente', 4.2, 5.9, 0, 2.95, G - 0.02, 'liso', oscuro);
  ventana('frente', 4.25, 4.95, 0.1, 2.35, G - 0.02, {vidrio: 0x394348, marco: 0x1b1c1e});
  ventana('frente', 4.98, 5.85, 0.05, 2.35, G - 0.02, {vidrio: 0x46525a, marco: 0x1b1c1e, ny: 2});
  aviso('frente', 4.25, 5.85, 2.42, 2.88, G - 0.05, 'BARBERÍA', {fondo: 0x232427, tinta: 0xe8e8e8});
  // barber pole
  caja(5.94, 6.08, 1.3, 2.2, 0.38, 0.5, 'liso', 0xf0f0f0);
  for (let j = 0; j < 4; j++)
    pano('frente', 5.94, 6.08, 1.36 + j * 0.21, 1.45 + j * 0.21, 0.37, 'liso', j % 2 ? 0x2456a8 : 0xc22d2d);
  // barred door
  pano('frente', 6.15, 7.05, 0, 2.7, G - 0.02, 'metal', 0xc8c9c3);
  ventana('frente', 6.23, 6.97, 1.2, 2.6, G - 0.02, {vidrio: 0x30373b, marco: 0xdadad4, nx: 5, ny: 3});
  // open decoration shop
  pano('frente', 7.2, 9.2, 0, 3.0, G - 0.02, 'liso', 0x1e2021);
  for (let j = 0; j < 6; j++) pano('frente', 7.9, 9.15, 1.75 + j * 0.2, 1.81 + j * 0.2, G - 0.03, 'metal', 0x6d7476);
  ventana('frente', 8.45, 9.15, 0.1, 1.7, G - 0.02, {vidrio: 0x3a4448, marco: 0x55595a});
  const tabla = [0x9a7348, 0xb08a5c, 0x7d5a38];
  for (let i = 0; i < 3; i++)
    caja(7.95 + i * 0.15, 8.07 + i * 0.15, 0, 1.3 - i * 0.2, G - 0.1, G, 'liso', tabla[i]);
  for (let i = 0; i <= 6; i++) {
    const x = 7.2 + i * 0.1;
    caja(x, x + 0.025, 0, 2.95, G - 0.14, G, 'metal', 0xd2d3ce);
  }
  for (const y of [0.1, 0.8, 1.5, 2.2, 2.9]) caja(7.2, 7.83, y, y + 0.03, G - 0.15, G, 'metal', 0xd2d3ce);
  // vertical price banner at the corner
  pano('frente', 9.23, W - 0.02, 0.35, 3.1, F - 0.02, 'liso', 0x70452f);
  const lista = ['CORTINAS', 'PANEL JAPONÉS', 'SHEER ELEGANCE', 'ENROLLABLES', 'PISOS', 'MURALES', 'LAMINADOS', 'MACIZA'];
  const tintas = [0xffffff, 0xf0d74a, 0x67c8ee, 0xf2a13c];
  lista.forEach((t, i) => aviso('frente', 9.26, W - 0.05, 2.75 - i * 0.33, 3.03 - i * 0.33, F - 0.04, t, {fondo: 0x70452f, tinta: tintas[i % 4]}));

  // ---------- Signs over the shops ----------
  caja(0.05, 1.5, 3.4, 4.3, 0.05, B, 'liso', 0xe9ebec);
  aviso('frente', 0.1, 1.45, 3.65, 4.25, 0.04, 'pagafácil', {fondo: 0xf2f3f4, tinta: 0x25408f});
  pano('frente', 0.1, 0.3, 3.5, 3.62, 0.04, 'liso', 0xe5792b);
  caja(1.53, 2.75, 3.4, 4.35, 0.05, B, 'liso', 0x1d1d1f);
  aviso('frente', 1.57, 2.71, 3.75, 4.25, 0.04, 'Bancolombia', {fondo: 0x1d1d1f, tinta: 0xffffff});
  pano('frente', 1.75, 2.5, 3.55, 3.62, 0.04, 'liso', 0xf2cf2f);
  caja(2.8, 5.25, 3.5, 4.5, -0.02, B, 'metal', 0x4a4a48);
  aviso('frente', 2.85, 5.2, 3.55, 4.45, -0.03, 'Barbería', {fondo: 0xd9d8d0, tinta: 0x1a1a1a});
  // blue banner
  caja(6.45, 9.86, 3.38, 4.82, 0.08, B, 'liso', 0x1d4fa6);
  aviso('frente', 6.6, 9.75, 4.3, 4.78, 0.07, 'Acabados y Decoraciones Floren', {fondo: 0x1d4fa6, tinta: 0xf0a08c});
  aviso('frente', 7.2, 9.1, 4.08, 4.29, 0.07, 'Remodelación y Pintura', {fondo: 0x1d4fa6, tinta: 0x9ad24a});
  aviso('frente', 6.5, 9.3, 3.42, 3.6, 0.07, '313 301 09 81  Autopista Norte # 163 A - 40', {fondo: 0x173f8a, tinta: 0xffffff});
  const fotos = [[6.6, 7.3, 'Cortinas'], [7.6, 8.25, 'Drywall'], [8.6, 9.2, 'Pisos Laminados']];
  for (const f of fotos) {
    pano('frente', f[0], f[1], 3.64, 4.05, 0.07, 'liso', 0x6f9c7c);
    aviso('frente', f[0], f[1], 3.88, 4.05, 0.06, f[2], {fondo: 0x2a6a86, tinta: 0xf4e04c});
  }
  cuad([9.35, 3.75, 0.07], [9.75, 3.75, 0.07], [9.56, 4.1, 0.07], [9.54, 4.1, 0.07], 'liso', 0xd8392f);
  pano('frente', 9.42, 9.68, 3.55, 3.76, 0.07, 'liso', 0xf1c232);

  // ---------- Grey awnings ----------
  for (const [a, b] of [[2.0, 3.95], [4.05, 5.95]]) {
    inclinado(a, b, 2.85, -0.7, 3.38, B, 'liso', 0x6c6e72);
    cuad([a, 2.85, -0.7], [b, 2.85, -0.7], [b, 2.7, -0.7], [a, 2.7, -0.7], 'liso', 0x5a5c60);
    for (const x of [a, b])
      cuad([x, 2.7, -0.7], [x, 2.85, -0.7], [x, 3.38, B], [x, 3.3, B], 'liso', 0x5a5c60);
  }

  // ---------- Exposed conduits and cable bracket ----------
  caja(9.72, 9.76, 6.75, 8.0, 0.11, B, 'metal', 0x77736a);
  caja(9.35, 9.85, 7.72, 7.77, 0.0, B, 'metal', 0x2b2b2b);
  caja(6.2, 6.24, 3.3, 4.86, 0.11, B, 'metal', 0x8b877c);

  // ---------- Back facade (inferred) ----------
  for (const y of [4.4, 7.4])
    rejilla(2.2, 9.6, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D, {vidrio: 0x7f8b90, marco, nx: 2});
    }, {margenX: 0.4, margenY: 0});
  ventana('fondo', 6.6, 8.6, 1.1, 2.4, D, {vidrio: 0x6f7a7f, marco, nx: 2});
  pano('fondo', 3.0, 3.95, 0, 2.2, D + 0.02, 'metal', 0x8d918f);
  pano('fondo', 0.4, 1.3, 0, 2.1, 15.37, 'metal', 0x8d918f);
}
