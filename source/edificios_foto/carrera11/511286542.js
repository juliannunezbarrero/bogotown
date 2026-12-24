export const medidas = { ancho: 21.1, fondo: 12.6, alto: 7.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xeeeef0, NEG = 0x1d1e21, GRIS = 0xa8a39c, BEIGE = 0xbdb7ac;
  const OSC = 0x2a2826, VID = 0x35424a, TEJ = 0x85837f, MARR = 0x3d2b22;
  const L = 1.5, R = 21.05, RB = 20.8;

  // ---------- Ground floor volumes ----------
  caja(L, 7.3, 0, 3.9, 0.2, 8.4, 'liso', BEIGE);
  caja(7.3, 13.1, 0, 3.9, 1.0, 8.4, 'liso', OSC);
  caja(13.1, RB, 0, 3.9, 0.9, 8.4, 'liso', BL);
  // ---------- Upper floor ----------
  caja(L, 13.1, 3.9, 7.2, 0, 1, 'liso', BL);
  caja(13.1, R, 3.9, 7.2, 0, 1, 'liso', BL);
  caja(L, RB, 3.9, 7.2, 1, 6.4, 'liso', GRIS);
  caja(L, RB, 3.9, 6.5, 6.4, 8.4, 'liso', GRIS);
  // Rear volume
  caja(5.05, RB, 0, 6.2, 8.4, 12.45, 'liso', 0xc9c5bd);
  // Soffit over the recessed shopfronts
  cuad([L, 3.89, 0], [R, 3.89, 0], [R, 3.89, 1], [L, 3.89, 1], 'liso', 0xd0cfcc);

  // ---------- Roofs and parapets ----------
  techo(L + 0.15, RB - 0.1, 0.2, 6.3, 7.23, 'concreto', TEJ);
  techo(L + 0.15, RB - 0.1, 6.4, 8.35, 6.53, 'concreto', TEJ);
  techo(5.2, RB - 0.1, 8.45, 12.3, 6.23, 'concreto', TEJ);
  caja(L, 13.1, 7.2, 7.5, 0, 0.2, 'liso', BL);
  caja(13.1, R, 7.2, 7.65, 0, 0.2, 'liso', BL);
  caja(L, L + 0.18, 7.2, 7.5, 0.2, 6.4, 'liso', GRIS);
  caja(RB - 0.18, RB, 7.2, 7.5, 0.2, 6.4, 'liso', BL);
  caja(L + 0.18, RB - 0.18, 7.2, 7.45, 6.22, 6.4, 'liso', GRIS);
  caja(L, L + 0.15, 6.5, 6.7, 6.4, 8.4, 'liso', GRIS);
  caja(5.05, RB, 6.2, 6.45, 12.28, 12.45, 'liso', 0xc9c5bd);
  caja(5.05, 5.2, 6.2, 6.45, 8.4, 12.28, 'liso', 0xc9c5bd);
  caja(RB - 0.15, RB, 6.2, 6.45, 8.4, 12.28, 'liso', 0xc9c5bd);

  // ---------- Black outline of the white facade ----------
  caja(L, 13.1, 7.2, 7.34, -0.05, 0, 'liso', NEG);
  caja(13.1, R, 7.28, 7.44, -0.05, 0, 'liso', NEG);
  caja(L, L + 0.16, 3.95, 7.2, -0.05, 0, 'liso', NEG);
  caja(R - 0.2, R, 3.72, 7.28, -0.05, 0, 'liso', NEG);
  caja(L, 7.3, 3.95, 4.12, -0.06, 0, 'liso', NEG);
  caja(13.1, R, 3.68, 3.9, -0.06, 0.9, 'liso', NEG);

  // ---------- Upper windows ----------
  // Beauty-advert window
  ventana('frente', 3.2, 6.4, 4.8, 6.1, 0, {vidrio: 0x3c5663, marco: 0xb9b8b2, grosor: 0.09});
  pano('frente', 3.75, 5.75, 4.92, 5.98, -0.075, 'liso', 0x527b8c);
  pano('frente', 4.15, 4.75, 4.92, 5.7, -0.085, 'liso', 0xc99c83);
  pano('frente', 5.0, 5.5, 5.35, 5.85, -0.085, 'liso', 0x2c4fae);
  pano('frente', 5.2, 5.6, 4.98, 5.3, -0.085, 'liso', 0x7c4a91);
  caja(3.1, 6.5, 4.68, 4.8, -0.12, 0, 'liso', BL);
  // Window above the drugstore
  ventana('frente', 7.55, 10.9, 4.8, 6.15, 0, {vidrio: 0x343c40, marco: 0xd6d6d3, grosor: 0.08});
  pano('frente', 7.68, 8.75, 4.92, 6.03, -0.075, 'liso', 0x9c8b80);
  pano('frente', 7.68, 8.3, 5.05, 5.6, -0.085, 'liso', 0x55423b);
  caja(8.18, 8.24, 4.85, 6.1, -0.1, 0, 'metal', 0xd6d6d3);
  caja(8.98, 9.04, 4.85, 6.1, -0.1, 0, 'metal', 0xd6d6d3);
  caja(7.45, 11.0, 4.68, 4.8, -0.12, 0, 'liso', BL);
  // Two barred windows of Murano
  for (const [a, b] of [[13.7, 15.7], [17.7, 19.9]]) {
    ventana('frente', a, b, 4.9, 6.3, 0, {vidrio: 0x343b40, marco: 0xe2e2e2, grosor: 0.07, nx: 4, ny: 5});
    caja(a - 0.08, b + 0.08, 4.8, 4.9, -0.1, 0, 'liso', BL);
  }

  // ---------- Left shop: Doña Dicha ----------
  caja(L, L + 0.22, 0, 3.9, 0, 0.2, 'liso', BEIGE);
  caja(7.1, 7.35, 0, 3.9, 0, 1.0, 'liso', 0x4b4541);
  pano('frente', 1.85, 2.9, 0, 2.75, 0.18, 'liso', 0x231c19);
  caja(1.78, 1.86, 0, 2.8, 0.1, 0.2, 'liso', MARR);
  caja(2.88, 2.96, 0, 2.8, 0.1, 0.2, 'liso', MARR);
  caja(1.78, 2.96, 2.75, 2.85, 0.1, 0.2, 'liso', MARR);
  ventana('frente', 3.95, 6.45, 0.4, 2.75, 0.2, {vidrio: 0x3f3a35, marco: MARR, grosor: 0.1, nx: 2});
  caja(3.85, 6.55, 0.28, 0.4, 0.08, 0.2, 'liso', 0x8c857b);

  // Striped front awning
  const n = 38, aw0 = L, aw1 = 7.2, dw = (aw1 - aw0) / n;
  for (let i = 0; i < n; i++) {
    const c = i % 2 ? 0xe2dfd8 : 0x6b6a6a;
    const a = aw0 + i * dw, b = a + dw;
    inclinado(a, b, 3.0, -1.2, 3.92, 0, 'liso', c);
    cuad([a, 3.0, -1.2], [b, 3.0, -1.2], [b, 2.78, -1.2], [a, 2.78, -1.2], 'liso', c);
  }
  for (const x of [aw0, aw1]) {
    cuad([x, 3.92, 0], [x, 3.0, -1.2], [x, 2.92, -1.2], [x, 3.75, 0], 'metal', 0x55534f);
  }

  // ---------- Side terrace: striped canopy and dark enclosure ----------
  const m = 40, z0 = 0.3, z1 = 8.2, dz = (z1 - z0) / m;
  for (let i = 0; i < m; i++) {
    const c = i % 2 ? 0xc9c5bd : 0x77746f;
    const a = z0 + i * dz, b = a + dz;
    cuad([L, 3.75, a], [L, 3.75, b], [0.25, 2.55, b], [0.25, 2.55, a], 'liso', c);
    cuad([0.25, 2.55, a], [0.25, 2.55, b], [0.25, 2.33, b], [0.25, 2.33, a], 'liso', c);
  }
  cuad([0.27, 0, z0], [L, 0, z0], [L, 3.73, z0], [0.27, 2.53, z0], 'liso', 0x37322f);
  cuad([0.27, 0, z1], [L, 0, z1], [L, 3.73, z1], [0.27, 2.53, z1], 'liso', 0x37322f);
  pano('izq', z0, z1, 0, 0.95, 0.27, 'liso', 0x37322f);
  pano('izq', z0, z1, 0.95, 2.5, 0.27, 'vidrio', 0x4a4c4b);
  for (let i = 0; i <= 5; i++) {
    const z = z0 + i * (z1 - z0 - 0.07) / 5;
    caja(0.23, 0.3, 0, 2.55, z, z + 0.07, 'metal', 0x302c2a);
  }
  pano('frente', 0.4, 1.4, 1.0, 2.35, z0 - 0.02, 'vidrio', 0x4a4c4b);
  aviso('frente', 0.45, 1.4, 2.05, 2.4, z0 - 0.04, 'Doña Dicha', {fondo: 0xc87832, tinta: 0x3a2010});

  // ---------- Left side wall, upper floor ----------
  aviso('izq', 1.0, 3.9, 4.9, 6.5, L - 0.03, 'Doña Dicha', {fondo: GRIS, tinta: 0x272324});
  ventana('izq', 4.75, 5.95, 4.6, 5.8, L, {vidrio: 0x4a5558, marco: 0xd0cdc5, nx: 2});
  ventana('izq', 7.0, 7.95, 4.6, 5.7, L, {vidrio: 0x4a5558, marco: 0xd0cdc5, nx: 2});
  for (let i = 0; i < 4; i++) {
    const z = 1.2 + i * 0.8;
    caja(L - 0.15, L, 4.5, 4.58, z, z + 0.1, 'metal', NEG);
  }

  // ---------- Centre shop: Tu Droguería ----------
  caja(7.35, 13.0, 3.72, 4.05, -0.45, 0, 'metal', 0x2b2725);
  cuad([7.35, 3.71, -0.45], [13.0, 3.71, -0.45], [13.0, 3.71, 0], [7.35, 3.71, 0], 'liso', 0x2b2725);
  caja(7.35, 13.0, 3.0, 3.72, -0.05, 0.12, 'liso', 0x3a312c);
  aviso('frente', 7.45, 11.75, 2.95, 3.72, -0.09, 'TU DROGUERÍA', {fondo: 0x4aa3d4, tinta: 0xffffff});
  pano('frente', 7.52, 8.15, 3.02, 3.65, -0.11, 'liso', 0xd9eef7);
  pano('frente', 7.72, 7.95, 3.12, 3.55, -0.12, 'liso', 0x67b6dc);
  // Folded brown door leaf
  caja(7.35, 8.1, 0, 3.0, 0.1, 0.2, 'liso', 0x4a3428);
  caja(7.45, 8.0, 0.25, 1.4, 0.07, 0.1, 'liso', 0x5a4030);
  caja(7.45, 8.0, 1.6, 2.8, 0.07, 0.1, 'liso', 0x5a4030);
  // Glazed interior front with product shelving
  ventana('frente', 8.15, 12.95, 0.05, 2.98, 1.0, {vidrio: 0x2e3b45, marco: 0x3a3735, nx: 4});
  const prod = [0x3f78a8, 0xc9c4b8, 0xa8553c, 0x5d8f9c, 0xd2b25c];
  rejilla(8.3, 12.8, 1.75, 2.85, 12, 3, (a, b, c, d, i, j) => {
    pano('frente', a, b, c, d, 0.92, 'liso', prod[(i * 2 + j * 3) % 5]);
  }, {margenX: 0.05, margenY: 0.08});

  // ---------- Right shop: Murano ----------
  caja(13.0, 13.45, 0, 3.9, 0, 0.9, 'liso', BL);
  caja(17.0, 17.45, 0, 3.68, 0.15, 0.9, 'liso', BL);
  caja(R - 0.2, R, 0, 3.68, 0, 1.0, 'liso', BL);
  caja(13.45, 17.0, 0, 0.35, 0.3, 0.9, 'liso', 0xd8d8d6);
  caja(13.45, 17.0, 3.4, 3.68, 0.3, 0.9, 'liso', BL);
  caja(13.45, 17.0, 0.35, 3.4, 0.4, 0.9, 'liso', 0x59646a);
  ventana('frente', 13.5, 16.95, 0.38, 3.38, 0.4, {vidrio: 0x71848b, marco: 0xe6e8e8, nx: 6, ny: 8});
  // Entrance
  ventana('frente', 17.5, 19.6, 0.03, 3.4, 0.9, {vidrio: 0x5b6666, marco: 0xe0e0de, nx: 2});
  pano('frente', 18.45, 19.45, 0.1, 1.1, 0.82, 'liso', 0xf0f0ee);
  // Projecting glass showcase and angled glass leaf
  caja(19.7, R - 0.2, 0, 0.12, 0.1, 0.9, 'liso', 0xd8d8d6);
  caja(19.7, R - 0.2, 0.12, 3.68, 0.2, 0.9, 'vidrio', 0x8fa5a8);
  ventana('frente', 19.72, R - 0.22, 0.12, 3.6, 0.2, {vidrio: 0x8fa5a8, marco: 0xdfe3e3, grosor: 0.05, nx: 2});
  pano('frente', 19.8, 20.25, 1.9, 3.2, 0.11, 'liso', 0x8a6a55);
  // Raised sign
  caja(15.5, 18.95, 4.0, 4.72, -0.12, 0, 'liso', 0xd9d7d2);
  aviso('frente', 15.52, 18.93, 4.02, 4.52, -0.14, 'murano.', {fondo: 0xe6e4df, tinta: 0x4a4038});
  aviso('frente', 16.1, 18.4, 4.53, 4.7, -0.14, 'PELUQUERÍA', {fondo: 0xe6e4df, tinta: 0x6a625a});

  // ---------- Back facade (inferred) ----------
  for (let i = 0; i < 4; i++) {
    const a = 6.5 + i * 3.6;
    ventana('fondo', a, a + 1.8, 4.1, 5.4, 12.45, {vidrio: 0x46545a, marco: 0xd0cdc5, nx: 2});
    if (i !== 1) ventana('fondo', a, a + 1.8, 1.2, 2.5, 12.45, {vidrio: 0x46545a, marco: 0xd0cdc5, nx: 2});
  }
  pano('fondo', 10.3, 11.3, 0, 2.2, 12.48, 'metal', 0x5b5752);
  ventana('fondo', 2.4, 4.0, 4.5, 5.7, 8.4, {vidrio: 0x46545a, marco: 0xd0cdc5, nx: 2});
  ventana('izq', 9.6, 11.2, 4.1, 5.4, 5.05, {vidrio: 0x46545a, marco: 0xd0cdc5, nx: 2});

  // ---------- Roof details ----------
  caja(15.5, 17.0, 7.2, 7.5, 3.2, 4.4, 'metal', 0x9b9c9b);
  caja(8.6, 9.8, 7.2, 7.45, 3.6, 4.8, 'vidrio', 0x7d9096);
}
