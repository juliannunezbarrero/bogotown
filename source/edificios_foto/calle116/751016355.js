export const medidas = { ancho: 9.0, fondo: 23.6, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9, D = 23.6;
  const G = 0.8;            // recessed shopfront plane
  const Y1 = 4.7, Y2 = 5.35, YT = 8.6;
  const blanco = 0xdedfdb, gris = 0xc3cbc8, marco = 0xd5d8d6, negro = 0x17181a;
  const verde = 0x86c232, oscuro = 0x27323a, claro = 0x9fb5b3, naranja = 0xe2602f;

  // ---------- massing ----------
  caja(0, W, 0, Y1, G, D, 'liso', blanco);
  caja(0, W, Y1, YT, 0, D, 'liso', blanco);
  caja(0, 0.12, 0, Y1, 0, G, 'liso', blanco);
  caja(W - 0.12, W, 0, Y1, 0, G, 'liso', blanco);
  // projecting slab band between storeys
  caja(0, W, Y1, Y2, -0.35, 0, 'liso', gris);
  caja(0, W, Y2 - 0.07, Y2, -0.4, -0.35, 'metal', 0xe3e7e5);
  caja(0, W, Y1, Y1 + 0.06, -0.4, -0.35, 'metal', 0x8f9997);

  // ---------- curved roof, crown towards the right end ----------
  const h = x => 8.75 + 1.05 * (1 - Math.pow(1 - x / W, 2));
  const N = 12, zf = -0.3;
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N, ha = h(a), hb = h(b);
    cuad([a, ha, zf], [b, hb, zf], [b, hb, D], [a, ha, D], 'metal', 0xb9bebd);
    cuad([a, YT, 0], [b, YT, 0], [b, hb, 0], [a, ha, 0], 'liso', 0xe4e4df);
    cuad([a, YT, D], [b, YT, D], [b, hb, D], [a, ha, D], 'liso', blanco);
    cuad([a, ha - 0.15, zf], [b, hb - 0.15, zf], [b, hb, zf], [a, ha, zf], 'metal', 0xf0f0ec);
    cuad([a, ha - 0.15, zf], [b, hb - 0.15, zf], [b, hb - 0.15, 0], [a, ha - 0.15, 0], 'liso', 0xc9cbc8);
  }
  cuad([0, YT, 0], [0, YT, D], [0, h(0), D], [0, h(0), 0], 'liso', blanco);
  cuad([W, YT, 0], [W, YT, D], [W, h(W), D], [W, h(W), 0], 'liso', blanco);

  // ---------- upper storey: continuous glazing ----------
  const n = 8, x0 = 0.1, paso = (W - 0.2) / n;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * paso, b = a + paso;
    ventana('frente', a, b, Y2 + 0.03, 7.75, 0, {vidrio: oscuro, marco: 0x8d9896, grosor: 0.05, nx: 1, ny: 2});
    ventana('frente', a, b, 7.8, 8.55, 0, {vidrio: claro, marco: marco, grosor: 0.05});
  }
  caja(0, W, 7.72, 7.83, -0.1, 0, 'metal', 0xc8cfcc);
  caja(0, W, 8.52, 8.62, -0.12, 0, 'metal', 0xe0e3e0);
  // dark horizontal-bar railing on the slab edge
  for (let k = 0; k < 5; k++) {
    const y = Y2 + 0.18 + k * 0.19;
    caja(0.03, W - 0.03, y, y + 0.035, -0.3, -0.265, 'metal', 0x25282a);
  }
  for (let i = 0; i <= 8; i++) {
    const x = 0.03 + i * (W - 0.1) / 8;
    caja(x, x + 0.04, Y2, Y2 + 0.98, -0.3, -0.26, 'metal', 0x25282a);
  }
  // black gym banner, fixed to the railing and the facade
  caja(2.75, 6.2, Y2 + 0.05, 7.8, -0.36, 0, 'liso', negro);
  aviso('frente', 3.5, 5.5, 7.35, 7.7, -0.38, 'PILATES & WORKOUT', {fondo: negro, tinta: 0xa5d63f});
  aviso('frente', 2.85, 6.1, 6.6, 7.32, -0.38, 'AMPLIAMOS', {fondo: negro, tinta: 0x9bdc35});
  aviso('frente', 2.9, 6.05, 6.1, 6.5, -0.38, 'Porque tu meta es mejor y es el', {fondo: negro, tinta: 0xf2f2f2});
  aviso('frente', 2.9, 6.05, 5.65, 6.05, -0.38, 'efectivo método de entrenamiento', {fondo: negro, tinta: 0xf2f2f2});

  // ---------- ground floor ----------
  const P = G - 0.03, Q = G - 0.09;
  caja(0.12, W - 0.12, 0, 0.12, G - 0.1, G, 'concreto', 0x8f8e89);
  // white pillars between shops
  [[1.36, 1.56], [4.26, 4.42], [7.68, 7.82]].forEach(c =>
    caja(c[0], c[1], 0, Y1, G - 0.18, G, 'liso', 0xe6e7e4));

  // 1) pilates studio entrance
  caja(0.14, 1.36, 2.72, 4.5, G - 0.06, G, 'liso', verde);
  aviso('frente', 0.22, 1.28, 4.08, 4.4, Q, 'PILATES', {fondo: verde, tinta: 0x1d3010});
  pano('frente', 0.6, 0.9, 3.2, 3.75, Q, 'liso', 0x2f5fa0);
  pano('frente', 0.65, 0.85, 3.75, 3.98, Q, 'liso', 0xc99772);
  pano('frente', 0.35, 0.6, 3.62, 3.74, Q, 'liso', 0xc99772);
  pano('frente', 0.9, 1.15, 3.62, 3.74, Q, 'liso', 0xc99772);
  pano('frente', 0.6, 0.9, 2.85, 3.2, Q, 'liso', 0x23262b);
  ventana('frente', 0.14, 1.36, 0.12, 2.65, G, {vidrio: 0x46545a, marco: 0xe6e7e4});
  pano('frente', 0.32, 1.2, 0.25, 2.55, Q, 'liso', verde);
  pano('frente', 0.5, 1.02, 1.95, 2.4, Q - 0.02, 'liso', negro);
  aviso('frente', 0.35, 1.17, 1.45, 1.8, Q - 0.02, 'PILATES', {fondo: verde, tinta: 0xffffff});
  aviso('frente', 0.35, 1.17, 1.08, 1.42, Q - 0.02, 'STUDIO', {fondo: verde, tinta: 0xffffff});
  pano('frente', 0.5, 1.02, 0.4, 0.85, Q - 0.02, 'liso', negro);

  // 2) dental shop
  caja(1.56, 2.62, 2.72, 4.5, G - 0.06, G, 'liso', 0xe8e5e0);
  pano('frente', 1.6, 2.58, 3.6, 4.45, Q, 'liso', naranja);
  pano('frente', 1.8, 2.38, 3.85, 4.2, Q - 0.02, 'liso', 0xf1d9c8);
  aviso('frente', 1.62, 2.56, 3.18, 3.5, Q, 'DISEÑO DE', {fondo: 0xe8e5e0, tinta: 0x555a60});
  aviso('frente', 1.62, 2.56, 2.82, 3.14, Q, 'SONRISA', {fondo: 0xe8e5e0, tinta: 0x555a60});
  caja(2.66, 4.26, 2.72, 4.5, G - 0.06, G, 'liso', 0xd3d6d7);
  // red-orange ribbon logo
  const cinta = [[2.8, 4.1], [3.2, 4.25], [3.45, 3.85], [3.2, 3.45], [3.5, 3.1], [4.1, 3.35]];
  for (let i = 0; i < cinta.length - 1; i++) {
    const a = cinta[i], b = cinta[i + 1];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * 0.09, ny = dx / l * 0.09;
    cuad([a[0] - nx, a[1] - ny, Q], [b[0] - nx, b[1] - ny, Q], [b[0] + nx, b[1] + ny, Q], [a[0] + nx, a[1] + ny, Q], 'liso', 0xe0452f);
  }
  ventana('frente', 1.58, 2.62, 0.12, 2.65, G, {vidrio: 0x66767a, marco: 0xeceeec, nx: 1, ny: 3});
  ventana('frente', 2.66, 4.24, 0.12, 2.65, G, {vidrio: 0x1d2428, marco: 0xeceeec, nx: 2, ny: 1});
  aviso('frente', 3.05, 3.85, 1.85, 2.2, Q, 'SE ARRIENDA', {fondo: 0xf4f4f2, tinta: 0xd23a30});
  pano('frente', 3.05, 3.85, 1.2, 1.8, Q, 'liso', 0xeef0f0);
  aviso('frente', 3.08, 3.82, 1.3, 1.55, Q - 0.02, 'INFORMES', {fondo: 0xeef0f0, tinta: 0x2d4f8c});

  // 3) ASALIA spa
  ventana('frente', 4.42, 7.68, 3.85, 4.6, G, {vidrio: 0x20282c, marco: 0x3a3f42, nx: 4, ny: 1});
  caja(4.42, 7.68, 2.7, 3.82, G - 0.22, G, 'liso', 0x111214);
  aviso('frente', 4.95, 7.15, 3.08, 3.7, G - 0.24, 'ASALÍA', {fondo: 0x111214, tinta: 0xf1efe9});
  aviso('frente', 5.6, 6.5, 2.8, 3.03, G - 0.24, 'nail spa', {fondo: 0x111214, tinta: 0xd8d5cd});
  ventana('frente', 4.44, 6.06, 0.12, 2.65, G, {vidrio: 0x58666a, marco: 0xeceeec});
  aviso('frente', 4.55, 5.95, 2.15, 2.55, Q, 'SPA UÑAS', {fondo: 0xe9e4de, tinta: 0x40393a});
  pano('frente', 4.55, 5.95, 0.25, 2.13, Q, 'liso', 0xd9b9a5);
  // nail artwork on the poster
  cuad([4.65, 0.75, Q - 0.02], [5.6, 1.5, Q - 0.02], [5.4, 1.95, Q - 0.02], [4.65, 1.4, Q - 0.02], 'liso', 0xb97862);
  for (let i = 0; i < 4; i++) {
    const a = 4.85 + i * 0.25;
    cuad([a, 1.1 + i * 0.13, Q - 0.04], [a + 0.12, 1.18 + i * 0.13, Q - 0.04], [a + 0.04, 1.42 + i * 0.13, Q - 0.04], [a - 0.08, 1.34 + i * 0.13, Q - 0.04], 'liso', 0xa52a35);
  }
  aviso('frente', 4.6, 5.9, 0.32, 0.62, Q - 0.02, 'MANICURE', {fondo: 0x7b3038, tinta: 0xffffff});
  ventana('frente', 6.1, 6.84, 0.12, 2.65, G, {vidrio: 0x34454b, marco: 0xeceeec, grosor: 0.09});
  caja(6.7, 6.74, 1.0, 1.6, G - 0.13, G, 'metal', 0xc7cbcc);
  ventana('frente', 6.88, 7.66, 0.12, 2.65, G, {vidrio: 0x58666a, marco: 0xeceeec});
  pano('frente', 6.98, 7.56, 0.3, 2.5, Q, 'liso', 0xe5d5cb);
  pano('frente', 7.06, 7.48, 1.35, 2.2, Q - 0.02, 'liso', 0xb98570);
  pano('frente', 7.06, 7.48, 0.5, 1.15, Q - 0.02, 'liso', 0x9b4750);

  // 4) narrow shop with printed panels
  caja(7.82, 8.88, 2.95, 4.5, G - 0.06, G, 'liso', 0xcdb3a0);
  pano('frente', 7.95, 8.75, 3.35, 4.3, Q, 'liso', 0x87544c);
  pano('frente', 8.15, 8.55, 3.55, 4.15, Q - 0.02, 'liso', 0xe0b796);
  ventana('frente', 7.84, 8.86, 0.12, 2.88, G, {vidrio: 0x2a3344, marco: 0x30343c});
  pano('frente', 7.98, 8.72, 0.25, 2.75, Q, 'liso', 0x25264f);
  pano('frente', 8.08, 8.62, 1.35, 2.2, Q - 0.02, 'liso', 0xd39a3a);
  aviso('frente', 8.02, 8.68, 2.3, 2.62, Q - 0.02, 'OFERTA', {fondo: 0x25264f, tinta: 0xffffff});
  aviso('frente', 8.02, 8.68, 0.45, 0.95, Q - 0.02, '$5.300', {fondo: 0xd2452e, tinta: 0xffffff});

  // ---------- left side: plain white wall, green sign near the front ----------
  pano('izq', 0.15, 1.35, 5.5, 7.9, -0 + 0.0 - 0.0, 'liso', verde);
  caja(0, 0.1, 5.45, 7.95, -0.12, 0, 'liso', verde);

  // ---------- back ----------
  rejilla(0.5, 8.5, 5.7, 7.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x3c494e, marco: marco, saliente: 0.06, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0.1});
}
