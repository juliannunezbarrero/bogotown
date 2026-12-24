export const medidas = { ancho: 14.9, fondo: 5.1, alto: 4.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdcdcda, W2 = 0xcfd0cf, G = 0x8d8c86, K = 0x18191c, K2 = 0x25272b;
  const MAR = 0x4a2024, WOOD = 0xb49a74, RED = 0xd8301f, ZB = 5.0;

  // ---------- main volumes ----------
  caja(0, 4.5, 0, 3.45, 0.15, ZB, 'liso', W2);
  caja(4.5, 11.1, 0, 3.45, 0.15, ZB, 'liso', W2);
  caja(11.1, 14.9, 0, 3.6, 0.15, ZB, 'liso', W);
  techo(0.2, 11.1, 0.16, ZB - 0.15, 3.47, 'concreto', 0x8f8f8b);
  techo(11.25, 14.75, 0.16, ZB - 0.15, 3.62, 'concreto', 0x99988f);
  // back parapets
  caja(0.2, 11.1, 3.45, 3.65, ZB - 0.15, ZB, 'concreto', G);
  caja(11.1, 14.9, 3.6, 3.95, ZB - 0.15, ZB, 'liso', W2);
  caja(11.1, 11.25, 3.45, 3.95, 0.15, ZB - 0.15, 'liso', W2);
  caja(14.75, 14.9, 3.6, 3.95, 0.15, ZB - 0.15, 'liso', W2);
  // weathered party wall, left
  caja(0, 0.2, 3.45, 4.0, 0.5, ZB, 'concreto', 0x77756e);
  caja(0, 0.32, 3.45, 4.4, 0.12, 0.5, 'concreto', 0x85827a);
  // floodlight on the pillar
  caja(0.13, 0.18, 4.4, 4.55, 0.25, 0.3, 'metal', K);
  caja(0.05, 0.3, 4.48, 4.65, 0.12, 0.25, 'metal', K2);
  // low clay tile roof behind the parapet
  const tx0 = 1.3, tx1 = 4.3, tz0 = 2.0, tzm = 3.4, tz1 = 4.8, ty0 = 3.46, ty1 = 4.2, T = 0x9a5a42;
  cuad([tx0, ty0, tz0], [tx1, ty0, tz0], [tx1, ty1, tzm], [tx0, ty1, tzm], 'ladrillo', T);
  cuad([tx0, ty1, tzm], [tx1, ty1, tzm], [tx1, ty0, tz1], [tx0, ty0, tz1], 'ladrillo', T);
  for (const x of [tx0, tx1])
    cuad([x, ty0, tz0], [x, ty0, tzm], [x, ty0, tz1], [x, ty1, tzm], 'liso', W2);
  caja(tx0, tx1, ty1 - 0.04, ty1 + 0.05, tzm - 0.08, tzm + 0.08, 'liso', 0x87503c);

  // ---------- roller shutter helper ----------
  function cortina(a0, a1, y0, y1, col, rib) {
    pano('frente', a0, a1, y0, y1, 0.14, 'metal', col);
    const n = Math.round((y1 - y0) / 0.11), h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      caja(a0, a1, y0 + i * h + 0.02, y0 + (i + 1) * h - 0.012, 0.11, 0.15, 'metal', i % 2 ? col : rib);
    caja(a0, a1, y0, y0 + 0.07, 0.09, 0.15, 'metal', rib);
  }

  // ---------- 1. white shop with graffiti (x 0 - 4.5) ----------
  caja(0, 0.14, 0, 3.4, 0, 0.15, 'liso', W);
  caja(0.14, 0.98, 0, 2.75, 0.07, 0.15, 'liso', W);
  caja(0.14, 0.98, 2.75, 2.9, 0, 0.15, 'liso', W);
  caja(0.14, 0.98, 2.9, 3.1, 0.07, 0.15, 'liso', W2);
  caja(0.14, 0.98, 3.1, 3.4, 0, 0.15, 'liso', W);
  caja(0.98, 1.34, 0, 3.4, 0, 0.15, 'liso', W);
  caja(0.96, 1.08, 0.1, 3.3, -0.05, 0, 'liso', W);
  caja(1.34, 4.3, 2.55, 3.4, 0, 0.15, 'liso', W);
  caja(1.34, 4.3, 0, 0.2, 0, 0.15, 'concreto', 0xa9a8a3);
  caja(4.3, 4.5, 0, 3.4, 0, 0.15, 'liso', W);
  cortina(1.34, 4.3, 0.2, 2.55, 0xd6d7d8, 0xc6c8ca);
  caja(1.34, 4.3, 2.47, 2.55, 0.05, 0.15, 'metal', 0x9fa1a2);
  caja(0, 4.5, 0, 0.12, -0.03, 0, 'concreto', 0x9a9994);
  // cornice slab
  caja(0, 4.9, 3.35, 3.47, -0.3, 0.15, 'liso', 0xe6e6e4);
  caja(0, 4.9, 3.47, 3.72, -0.16, 0.2, 'liso', W);
  caja(0, 4.9, 3.72, 3.76, -0.2, 0.24, 'concreto', 0xa3a29d);
  // hanging cable
  const cab = [[1.15, 3.2], [1.7, 2.92], [2.4, 2.78], [3.2, 2.8], [4.3, 3.05]];
  for (let i = 0; i < cab.length - 1; i++) {
    const a = cab[i], b = cab[i + 1];
    cuad([a[0], a[1], -0.01], [b[0], b[1], -0.01], [b[0], b[1] + 0.02, -0.01], [a[0], a[1] + 0.02, -0.01], 'liso', 0x55565a);
  }
  // graffiti: strokes in photo pixels [x0, y0, x1, y1, width]
  const S = [
    [180, 698, 224, 692, 0.13], [205, 688, 222, 698, 0.12],
    [224, 660, 236, 728, 0.15], [228, 658, 243, 690, 0.14],
    [250, 662, 262, 735, 0.17], [262, 660, 248, 738, 0.12], [248, 700, 275, 694, 0.11],
    [274, 662, 280, 736, 0.16], [274, 664, 300, 676, 0.15], [300, 676, 280, 700, 0.14], [280, 700, 312, 736, 0.16],
    [284, 652, 304, 652, 0.17], [288, 660, 302, 660, 0.12],
    [306, 672, 334, 666, 0.14], [312, 672, 308, 712, 0.15], [308, 712, 332, 716, 0.13], [332, 690, 330, 738, 0.15],
    [330, 738, 304, 742, 0.13], [312, 692, 336, 690, 0.11],
    [342, 658, 350, 716, 0.16], [342, 660, 374, 676, 0.15], [374, 676, 350, 694, 0.14], [352, 692, 388, 716, 0.15],
    [336, 716, 366, 712, 0.11], [252, 735, 244, 746, 0.08], [270, 730, 268, 750, 0.06]
  ];
  for (const s of S) {
    const x0 = (s[0] - 165) / 61, x1 = (s[2] - 165) / 61;
    const y0 = (775 - s[1]) / 53, y1 = (775 - s[3]) / 53;
    const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L * s[4] / 2, ny = (x1 - x0) / L * s[4] / 2;
    const z = (x0 + x1) / 2 < 1.36 ? -0.012 : 0.085;
    cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', RED);
  }

  // ---------- 2. black shop (x 4.5 - 7.2) ----------
  caja(4.5, 4.72, 0, 3.4, 0, 0.15, 'liso', K);
  caja(6.9, 7.2, 0, 3.4, 0, 0.15, 'liso', K);
  caja(4.72, 6.9, 2.45, 3.4, 0, 0.15, 'liso', K);
  for (let i = 0; i < 9; i++)
    caja(4.8 + i * 0.235, 4.86 + i * 0.235, 2.5, 2.8, -0.03, 0, 'metal', K2);
  cortina(4.72, 6.9, 0.15, 2.45, 0x2b2d31, 0x3a3d42);
  caja(5.78, 5.84, 0.15, 2.45, 0.06, 0.15, 'metal', K);

  // ---------- 3. maroon shutter and green glazing (x 7.2 - 11.1) ----------
  caja(7.2, 7.32, 0, 3.4, 0, 0.15, 'liso', W);
  caja(7.32, 9.0, 2.45, 3.4, 0, 0.15, 'liso', W);
  caja(7.32, 9.0, 2.4, 2.5, -0.03, 0.15, 'metal', K);
  cortina(7.32, 9.0, 0.15, 2.4, MAR, 0x5c2a2d);
  caja(9.0, 9.12, 0, 3.4, 0, 0.15, 'liso', K);
  caja(9.12, 11.0, 3.0, 3.4, 0, 0.15, 'liso', 0x9fb5a8);
  caja(11.0, 11.1, 0, 3.4, 0, 0.15, 'liso', W);
  ventana('frente', 9.12, 11.0, 1.1, 3.0, 0.14, {vidrio: 0x7fa592, marco: K2, nx: 2, ny: 1});
  ventana('frente', 9.12, 11.0, 0.15, 1.1, 0.14, {vidrio: 0x3f7560, marco: K2, nx: 2, ny: 1});
  // parapet strip over the terrace shops
  caja(4.9, 11.1, 3.4, 3.62, 0, 0.18, 'concreto', 0xb5b4af);

  // ---------- black billboard on the roof ----------
  caja(6.9, 10.9, 3.6, 4.65, 0, 0.12, 'liso', K);
  for (let i = 0; i < 4; i++)
    pano('frente', 6.93 + i, 7.87 + i, 3.65, 4.61, -0.012, 'liso', 0x26272b);
  for (let i = 1; i < 4; i++)
    caja(6.885 + i, 6.915 + i, 3.62, 4.64, -0.025, 0, 'metal', 0x6c6e72);
  caja(10.9, 10.94, 3.6, 4.65, 0, 0.12, 'metal', 0xc9cacb);
  for (let i = 0; i < 5; i++) {
    const x = 7.0 + i * 0.93;
    caja(x, x + 0.05, 3.45, 4.55, 0.12, 0.17, 'metal', 0x4b4d50);
    cuad([x, 4.35, 0.15], [x + 0.05, 4.35, 0.15], [x + 0.05, 3.46, 0.95], [x, 3.46, 0.95], 'metal', 0x4b4d50);
  }

  // ---------- terrace: floor, canopy, posts and fence ----------
  const F = -1.42;
  caja(4.8, 11.1, 0, 0.15, -1.5, 0, 'concreto', 0x85837b);
  caja(4.7, 11.1, 3.12, 3.18, -1.48, 0, 'metal', 0x2d2f33);
  caja(4.7, 11.1, 3.0, 3.14, -1.5, -1.4, 'metal', K);
  for (let i = 0; i < 7; i++) {
    const x = 4.72 + i * 1.05;
    caja(x, x + 0.06, 3.02, 3.12, -1.4, 0, 'metal', K);
  }
  for (const x of [4.85, 7.55, 8.65, 11.0])
    caja(x - 0.05, x + 0.05, 0.15, 3.05, F - 0.05, F + 0.05, 'metal', K);
  // left stretch: low horizontal bars
  const zb0 = F - 0.018, zb1 = F + 0.018;
  for (let i = 0; i < 9; i++) {
    const y = 0.3 + i * 0.165;
    caja(4.85, 7.55, y, y + 0.035, zb0, zb1, 'metal', K);
  }
  for (const x of [5.75, 6.65])
    caja(x - 0.03, x + 0.03, 0.15, 1.7, F - 0.03, F + 0.03, 'metal', K);
  // gate: vertical bars below, wooden slats above
  for (const y of [0.25, 1.08, 2.2])
    caja(7.6, 8.6, y, y + 0.05, F - 0.025, F + 0.025, 'metal', K);
  for (let i = 0; i < 9; i++) {
    const x = 7.68 + i * 0.105;
    caja(x - 0.014, x + 0.014, 0.25, 1.1, F - 0.014, F + 0.014, 'metal', K);
  }
  // slatted wood, gate and right stretch
  for (let i = 0; i < 10; i++) {
    const y = 1.16 + i * 0.104, c = i % 3 === 1 ? 0xa0865f : WOOD;
    caja(7.6, 8.6, y, y + 0.07, F, F + 0.03, 'liso', c);
    caja(8.7, 10.95, y, y + 0.07, F, F + 0.03, 'liso', c);
    caja(11.02, 11.05, y, y + 0.07, F + 0.05, 0, 'liso', c);
  }
  for (let i = 0; i < 6; i++) {
    const y = 0.27 + i * 0.155;
    caja(8.65, 11.0, y, y + 0.035, zb0, zb1, 'metal', K);
    caja(10.98, 11.02, y, y + 0.035, F, 0, 'metal', K);
  }
  caja(8.65, 11.0, 2.2, 2.25, F - 0.025, F + 0.025, 'metal', K);
  caja(10.98, 11.03, 2.2, 2.25, F, 0, 'metal', K);
  for (const x of [9.45, 10.25])
    caja(x - 0.025, x + 0.025, 0.15, 2.25, F - 0.03, F + 0.02, 'metal', K);
  caja(10.97, 11.03, 0.15, 2.25, -0.74, -0.68, 'metal', K);
  // alarm and address plates by the gate
  caja(7.44, 7.72, 2.1, 2.48, F - 0.07, F - 0.04, 'liso', 0xe0a020);
  pano('frente', 7.52, 7.64, 2.24, 2.41, F - 0.075, 'liso', K);
  caja(7.05, 7.5, 2.08, 2.19, F - 0.05, F - 0.02, 'liso', 0xa03338);
  caja(7.05, 7.55, 2.02, 2.08, F - 0.02, F + 0.02, 'metal', K);

  // ---------- 4. white shop on the right (x 11.1 - 14.9) ----------
  caja(11.1, 11.75, 0, 3.95, 0, 0.15, 'liso', W);
  caja(11.75, 13.6, 2.5, 3.95, 0, 0.15, 'liso', W);
  caja(13.6, 13.75, 0, 3.95, 0, 0.15, 'liso', W);
  caja(13.75, 14.3, 2.5, 3.95, 0, 0.15, 'liso', W);
  caja(14.3, 14.9, 0, 3.95, 0, 0.15, 'liso', W);
  caja(11.1, 14.9, 3.95, 4.0, -0.04, 0.19, 'concreto', 0xb9b8b2);
  cortina(11.75, 13.6, 0.25, 2.5, 0xdedfdd, 0xcdcfce);
  caja(11.8, 13.65, 2.58, 2.86, -0.16, 0, 'metal', 0xc3c5c4);
  caja(11.76, 13.69, 2.86, 2.9, -0.19, 0, 'metal', 0x9c9e9d);
  aviso('frente', 11.95, 13.4, 1.72, 2.05, 0.08, 'SE ARRIENDA', {fondo: 0xd8d9d7, tinta: 0x151515});
  aviso('frente', 11.95, 13.4, 1.47, 1.71, 0.08, '311 843 6289', {fondo: 0xd8d9d7, tinta: 0x151515});
  // brown narrow door
  caja(13.75, 14.3, 0.25, 2.5, 0.07, 0.15, 'liso', 0x4b3228);
  caja(13.8, 14.25, 0.35, 1.3, 0.05, 0.07, 'liso', 0x5a3d30);
  caja(13.8, 14.25, 1.4, 2.42, 0.05, 0.07, 'liso', 0x5a3d30);
  // health-test banner
  caja(11.6, 14.4, 3.05, 3.8, -0.07, 0, 'metal', 0x6d6f78);
  pano('frente', 11.64, 14.36, 3.09, 3.76, -0.075, 'liso', 0xd3d3dc);
  aviso('frente', 11.68, 12.7, 3.44, 3.72, -0.082, 'Pruebas para', {fondo: 0xd3d3dc, tinta: 0x39305e});
  aviso('frente', 11.68, 12.7, 3.13, 3.42, -0.082, 'COVID-19', {fondo: 0xd3d3dc, tinta: 0x39305e});
  aviso('frente', 12.75, 13.6, 3.46, 3.68, -0.082, 'Llámenos', {fondo: 0xd3d3dc, tinta: 0x2f86a8});
  aviso('frente', 12.75, 13.6, 3.2, 3.42, -0.082, '317 656 6277', {fondo: 0xd3d3dc, tinta: 0xc03a4a});
  pano('frente', 13.72, 13.9, 3.36, 3.6, -0.082, 'liso', 0x3a7ab0);
  pano('frente', 14.0, 14.3, 3.09, 3.45, -0.082, 'liso', 0x34364a);
  pano('frente', 14.07, 14.24, 3.45, 3.68, -0.082, 'liso', 0x23242e);
  // yellow boards on the parapet
  for (const a of [11.65, 14.0]) {
    caja(a, a + 0.82, 4.0, 4.5, 0.03, 0.07, 'liso', 0xe2d81f);
    for (let i = 0; i < 3; i++)
      pano('frente', a + 0.1, a + 0.72, 4.12 + i * 0.12, 4.145 + i * 0.12, 0.022, 'liso', 0x8f8a2a);
  }
  // satellite dish
  caja(11.28, 11.33, 3.95, 4.3, 0.08, 0.13, 'metal', 0x55575a);
  const cx = 11.3, cy = 4.32, R = 0.27;
  for (let i = 0; i < 4; i++) {
    const p = k => [cx + R * Math.cos(k * Math.PI / 4), cy + R * Math.sin(k * Math.PI / 4), 0.04];
    cuad([cx, cy, 0.09], p(2 * i), p(2 * i + 1), p(2 * i + 2), 'metal', 0xb9bbbc);
  }
  // entrance platform with black edge
  caja(11.1, 14.9, 0, 0.22, -1.5, 0, 'liso', 0x222327);
  caja(11.2, 14.8, 0.22, 0.25, -1.38, 0, 'concreto', 0xaaa196);

  // ---------- back and sides (inferred) ----------
  for (const x of [1.4, 5.2, 8.6, 12.4]) {
    ventana('fondo', x, x + 1.1, 1.5, 2.4, ZB, {vidrio: 0x53636b, marco: 0x8b8d8e, nx: 2, ny: 1});
    caja(x - 0.08, x + 1.18, 1.38, 1.46, ZB, ZB + 0.08, 'concreto', 0xa3a29d);
  }
  caja(10.0, 10.9, 0, 2.15, ZB, ZB + 0.05, 'metal', 0x5b5e62);
  pano('izq', 0.15, ZB, 0, 3.45, -0.0, 'concreto', 0xa5a49e);
  caja(0, 14.9, 0, 0.3, ZB, ZB + 0.03, 'concreto', 0x8b8a84);
}
