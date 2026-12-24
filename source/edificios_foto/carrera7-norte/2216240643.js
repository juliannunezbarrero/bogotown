export const medidas = { ancho: 8.9, fondo: 17.7, alto: 5.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const R = 8.82, F = 17.6, ZU = 5.0, XU = 1.35, H = 4.95;
  const beige = 0xb9a77c, beigeD = 0x9c8a62, azul = 0x2e4786, celeste = 0xb9cbdc;
  const blanco = 0xd9d8d2, lamina = 0x9b9890, crema = 0xd6cdb4, ladr = 0x96664c;
  const bordeIzq = z => 0.93 - 0.87 * (z - 0.1) / 17.5;
  const yP = z => 2.76 + 0.19 * z; // porch roof height

  // ---------- MASSING ----------
  caja(0.95, R, 0, 3.2, 2.6, ZU, 'liso', 0x8d8371);
  caja(XU, R, 0, H, ZU, 15.2, 'liso', azul);
  caja(4.55, R, 0, H, 15.2, F, 'liso', azul);
  caja(0.95, XU, 0, 3.4, ZU, 15.2, 'concreto', 0xaaa59a);
  caja(0.16, 1.5, 0, 3.0, 15.2, 17.55, 'concreto', 0xaaa59a);
  // oblique left party wall
  const zi = [0.12, 2.6, ZU, 15.2];
  for (let i = 0; i < 3; i++) {
    const a = zi[i], b = zi[i + 1], xa = bordeIzq(a), xb = bordeIzq(b);
    const ya = i < 2 ? yP(a) : 3.4, yb = i < 1 ? yP(b) : (i === 1 ? yP(b) : 3.4);
    cuad([xa, 0, a], [xb, 0, b], [xb, yb, b], [xa, ya, a], 'concreto', 0xb4afa3);
  }
  cuad([bordeIzq(ZU), 3.4, ZU], [XU, 3.4, ZU], [XU, 3.4, 15.2], [bordeIzq(15.2), 3.4, 15.2], 'metal', lamina);
  cuad([bordeIzq(ZU), 0, ZU], [XU, 0, ZU], [XU, 3.72, ZU], [bordeIzq(ZU), 3.72, ZU], 'concreto', 0xaaa59a);
  cuad([bordeIzq(15.2), 0, 15.2], [1.0, 0, 15.2], [1.0, 3.4, 15.2], [bordeIzq(15.2), 3.4, 15.2], 'concreto', 0xaaa59a);

  // right side wall of the porch (white, with graffiti)
  caja(R - 0.14, R, 0, 2.72, 0.05, ZU, 'liso', blanco);
  cuad([R, 2.7, 0.05], [R, 2.7, ZU], [R, yP(ZU), ZU], [R, yP(0.05), 0.05], 'liso', blanco);
  // porch floor
  caja(0.95, R, 0, 0.06, 0.12, 2.6, 'concreto', 0xa87f6c);

  // ---------- RECESSED SHOPFRONT ----------
  pano('frente', 0.97, 8.66, 0.06, 3.15, 2.58, 'liso', 0x6d6253);
  ventana('frente', 1.2, 2.1, 0.08, 2.2, 2.57, {vidrio: 0x39434a, marco: beigeD, ny: 2});
  ventana('frente', 2.5, 5.2, 0.6, 2.3, 2.57, {vidrio: 0x39434a, marco: beigeD, nx: 3});
  ventana('frente', 5.6, 8.4, 0.6, 2.3, 2.57, {vidrio: 0x39434a, marco: beigeD, nx: 3});

  // ---------- METAL FENCE ----------
  caja(0.95, 1.05, 0, 2.74, 0.12, 0.24, 'metal', beige);
  for (const x of [2.0, 3.72, 5.4, 7.1, 8.68]) caja(x - 0.05, x + 0.05, 0, 2.74, 0.08, 0.2, 'metal', beige);
  for (let i = 0; i < 59; i++) {
    const x = 1.12 + i * 0.129;
    const alto = x < 2.0 ? 2.1 : 2.45;
    caja(x - 0.018, x + 0.018, 0.04, alto, 0.12, 0.156, 'metal', i % 9 === 4 ? beigeD : beige);
  }
  for (const y of [0.22, 1.25]) caja(0.97, R - 0.05, y, y + 0.05, 0.13, 0.18, 'metal', beigeD);
  caja(2.0, R - 0.05, 2.28, 2.34, 0.13, 0.18, 'metal', beigeD);
  for (const y of [2.06, 2.22, 2.38]) caja(0.97, 2.0, y, y + 0.05, 0.12, 0.18, 'metal', beige);
  // ribbed rust-orange sheets behind the bars
  for (let i = 0; i < 18; i++) {
    const x = 2.98 + i * 0.145;
    caja(x, x + 0.145, 0.06, 2.3 + (i % 5 === 0 ? 0.04 : 0), 0.21 + (i % 2) * 0.025, 0.27, 'liso', [0xb27c52, 0xa46f49, 0xbb875c][i % 3]);
  }
  caja(5.6, R - 0.14, 0.06, 2.25, 0.23, 0.28, 'liso', 0x80634b);
  // mailbox and lock plate
  caja(2.28, 2.62, 1.35, 1.75, 0.17, 0.33, 'metal', 0x8f8465);
  caja(5.33, 5.52, 1.0, 1.3, 0.05, 0.12, 'metal', beigeD);
  // beam and gutter
  caja(0.95, R, 2.56, 2.7, 0.12, 0.26, 'metal', beigeD);
  caja(0.95, R, 2.66, 2.79, 0.0, 0.14, 'metal', crema);

  // ---------- BILLBOARD ----------
  const s0 = 5.6, s1 = 8.8, zs = -0.08;
  caja(s0, s1, 0.55, 2.92, zs, 0.1, 'metal', 0xc9c4b6);
  pano('frente', s0 + 0.04, s1 - 0.04, 1.5, 2.88, zs - 0.01, 'liso', 0x75685a);
  aviso('frente', s0 + 0.08, s1 - 0.08, 2.46, 2.86, zs - 0.02, 'COLCHONES', {fondo: 0x75685a, tinta: 0xf4f1ea});
  pano('frente', 6.72, 7.68, 1.84, 2.44, zs - 0.02, 'liso', 0xf5f5f3);
  aviso('frente', 6.1, 8.35, 1.51, 1.82, zs - 0.02, 'GARCIFLEX', {fondo: 0x75685a, tinta: 0xf4f1ea});
  pano('frente', s0 + 0.04, s1 - 0.04, 1.12, 1.5, zs - 0.01, 'liso', 0xe6e5e2);
  aviso('frente', s0 + 0.04, s1 - 0.04, 0.85, 1.12, zs - 0.01, '312 444 6185 - 315 380 66 24', {fondo: 0x4b443d, tinta: 0xf4f1ea});
  aviso('frente', s0 + 0.04, 7.2, 0.59, 0.84, zs - 0.01, 'RECIBIMOS TODAS LAS TARJETAS', {fondo: 0x75685a, tinta: 0xf4f1ea});
  pano('frente', 7.2, s1 - 0.04, 0.59, 0.84, zs - 0.01, 'liso', 0x75685a);
  pano('frente', 7.45, 8.6, 0.63, 0.79, zs - 0.02, 'liso', 0xe6e5e2);
  // tags on the billboard
  const trazo = (x0, y0, x1, y1, g, z, c) => cuad([x0, y0, z], [x1, y1, z], [x1, y1 + g, z], [x0, y0 + g, z], 'liso', c);
  for (let i = 0; i < 6; i++) {
    const up = i % 2;
    trazo(5.7 + i * 0.14, up ? 2.12 : 1.88, 5.84 + i * 0.14, up ? 1.88 : 2.12, 0.025, zs - 0.025, 0xbdb5a9);
    trazo(7.9 + i * 0.1, up ? 2.25 : 2.07, 8.0 + i * 0.1, up ? 2.07 : 2.25, 0.03, zs - 0.025, 0xf0eee8);
    trazo(5.66 + i * 0.1, up ? 1.35 : 1.2, 5.76 + i * 0.1, up ? 1.2 : 1.35, 0.03, zs - 0.025, 0x3a4a86);
  }

  // ---------- CORRUGATED PORCH ROOF ----------
  const tonos = [0xa5a299, 0x96928a, 0xaeaba2, 0x8c857a, 0x9f9a90];
  const nP = 40, wP = (R - 0.95) / nP;
  for (let i = 0; i < nP; i++) {
    const a = 0.95 + i * wP, m = a + wP / 2, b = a + wP, e = 0.05;
    const c1 = tonos[Math.floor(i / 4) % 5], c2 = tonos[(Math.floor(i / 5) + 2) % 5];
    const tr = [[-0.12, 2.5, c1], [2.5, ZU, c2]];
    for (const [z0, z1, c] of tr) {
      cuad([a, yP(z0), z0], [m, yP(z0) + e, z0], [m, yP(z1) + e, z1], [a, yP(z1), z1], 'metal', c);
      cuad([m, yP(z0) + e, z0], [b, yP(z0), z0], [b, yP(z1), z1], [m, yP(z1) + e, z1], 'metal', c - 0x0c0c0c);
    }
  }
  cuad([bordeIzq(0.12), yP(0.12), 0.12], [0.96, yP(0.12), 0.12], [0.96, yP(ZU), ZU], [bordeIzq(ZU), yP(ZU), ZU], 'metal', lamina);
  // patched, rusty sheets
  const parches = [[1.5, 2.6, 1.0, 2.1, 0x7d6d5f], [3.2, 4.1, 2.2, 3.5, 0x857361], [4.6, 5.9, 0.7, 1.5, 0xb5b1a7], [5.3, 6.3, 3.0, 4.2, 0x77685b], [6.8, 7.9, 1.5, 2.8, 0x8a7a6a], [2.2, 3.0, 3.6, 4.6, 0xb5b1a7]];
  for (const [a, b, z0, z1, c] of parches) inclinado(a, b, yP(z0) + 0.055, z0, yP(z1) + 0.055, z1, 'metal', c);

  // dark tarpaulin along the left boundary
  for (let i = 0; i < 6; i++) {
    const a = 0.3 + i * 0.78, b = a + 0.78, xa = bordeIzq(a) + 0.02, xb = bordeIzq(b) + 0.02;
    const t = k => 4.12 + 0.05 * k - (k % 2) * 0.08;
    cuad([xa, yP(a) - 0.02, a], [xb, yP(b) - 0.02, b], [xb, yP(b) + 0.3, b], [xa, yP(a) + 0.3, a], 'ladrillo', 0x8a5a48);
    cuad([xa, yP(a) + 0.26, a], [xb, yP(b) + 0.26, b], [xb, t(i + 1), b], [xa, t(i), a], 'liso', i % 2 ? 0x4a4b4c : 0x565758);
  }
  caja(0.95, 1.01, 2.7, 4.2, 0.28, 0.34, 'metal', 0xc8c6c0);
  caja(0.95, 1.01, 3.6, 4.5, 4.88, 4.96, 'metal', 0x8a8a86);

  // chimney / brick pillar
  caja(8.4, R - 0.02, 2.7, 4.72, 0.8, 1.2, 'ladrillo', 0x8f7564);
  caja(8.37, R, 4.72, 4.82, 0.77, 1.23, 'concreto', 0x81766b);

  // ---------- SET-BACK UPPER FLOOR ----------
  pano('frente', XU, 5.6, 3.2, H, ZU - 0.01, 'liso', celeste);
  pano('frente', 5.6, R, 3.2, H, ZU - 0.01, 'liso', 0xd3d8da);
  pano('frente', XU, R, 3.6, 3.82, ZU - 0.02, 'concreto', 0xa9aba6);
  // glazed bay with an angled right side
  const by0 = 3.5, by1 = 4.86, zb = 4.35;
  caja(2.1, 3.65, by0, 3.72, zb, ZU, 'liso', 0x8c9284);
  ventana('frente', 2.1, 3.65, 3.72, by1, zb, {vidrio: 0x8b9a80, marco: 0xa9b5a8, nx: 3, grosor: 0.05});
  cuad([3.65, by0, zb], [4.05, by0, ZU], [4.05, by1, ZU], [3.65, by1, zb], 'vidrio', 0x9db0a6);
  cuad([2.1, by0, zb], [2.1, by0, ZU], [2.1, by1, ZU], [2.1, by1, zb], 'vidrio', 0x9db0a6);
  caja(3.61, 3.68, by0, by1, zb, zb + 0.07, 'metal', 0xb9c4ba);
  caja(2.05, 4.05, by1, 4.96, zb - 0.05, ZU, 'metal', 0xb3b5b0);
  // downpipe, gutter and white window
  caja(5.55, 5.65, 3.6, 4.9, 4.88, ZU, 'metal', beige);
  caja(5.5, R, 4.82, 4.95, 4.84, ZU, 'metal', 0xc3ae86);
  caja(6.2, 8.2, 3.78, 3.84, 4.9, ZU, 'concreto', 0xc4c3bc);
  ventana('frente', 6.7, 8.05, 3.86, 4.7, ZU - 0.02, {vidrio: 0x4a5a68, marco: 0xf0f0ec, nx: 4, grosor: 0.06});
  pano('frente', 6.25, 6.66, 3.88, 4.7, ZU - 0.025, 'liso', 0xe5dfdc);

  // ---------- CORRUGATED MAIN ROOF ----------
  const nU = 44, wU = (R + 0.04 - XU) / nU;
  techo(XU, R, ZU, 15.2, 4.96, 'metal', lamina);
  techo(4.55, R, 15.2, F, 4.96, 'metal', lamina);
  for (let i = 0; i < nU; i++) {
    const a = XU + i * wU, m = a + wU / 2, b = a + wU;
    const zf = a >= 4.55 ? F : 15.2, c = tonos[Math.floor(i / 5) % 5] + 0x080808;
    cuad([a, 4.96, 4.72], [m, 5.05, 4.72], [m, 5.05, zf], [a, 4.96, zf], 'metal', c);
    cuad([m, 5.05, 4.72], [b, 4.96, 4.72], [b, 4.96, zf], [m, 5.05, zf], 'metal', c - 0x0c0c0c);
  }
  techo(0.16, 1.5, 15.2, 17.55, 3.02, 'metal', lamina);

  // ---------- RIGHT SIDE: BLUE WALL ----------
  const d = R + 0.012, d2 = R + 0.022, d3 = R + 0.032;
  // exposed uneven brick at the top and at the back corner
  for (let i = 0; i < 18; i++) {
    const a = ZU + i * 0.7;
    pano('der', a, a + 0.7, 4.72 - ((i * 7) % 5) * 0.035, H, d, 'ladrillo', ladr);
  }
  for (let i = 0; i < 8; i++) pano('der', F - 0.12 - ((i * 3) % 4) * 0.05, F, i * 0.58, (i + 1) * 0.58, d, 'ladrillo', ladr);
  // worn paint
  const gast = [[14.3, 15.6, 3.2, 4.4], [15.3, 17.1, 1.6, 2.9], [16.2, 17.2, 3.1, 4.3], [13.2, 14.1, 1.3, 1.9], [6.0, 6.9, 3.7, 4.4]];
  for (const [a, b, y0, y1] of gast) cuad([d, y0, a], [d, y0 + 0.12, b], [d, y1, b - 0.15], [d, y1 - 0.2, a + 0.2], 'liso', 0x5b74a8);
  // yellow, red and green mural at the base
  pano('der', ZU, 9.6, 0, 1.55, d, 'liso', 0xc9a53a);
  cuad([d2, 0, 6.2], [d2, 0, 8.4], [d2, 1.3, 7.7], [d2, 0.9, 6.4], 'liso', 0xa63d33);
  cuad([d2, 0, 8.3], [d2, 0, 10.4], [d2, 1.1, 9.8], [d2, 1.35, 8.6], 'liso', 0x4d7a48);
  cuad([d2, 0.5, 5.1], [d2, 0.3, 6.2], [d2, 1.2, 6.1], [d2, 1.5, 5.2], 'liso', 0x5a8a58);
  pano('der', 10.4, F, 0, 0.35, d, 'concreto', 0x77797c);
  // small openings
  ventana('der', 9.5, 10.8, 4.05, 4.6, R, {vidrio: 0x2f353b, marco: 0x8b8274, nx: 2, saliente: 0.04});
  pano('der', 14.2, 15.15, 2.3, 3.1, d2, 'ladrillo', 0xb98a4a);
  rejilla(14.27, 15.08, 2.37, 3.03, 3, 3, (a, b, y0, y1) => pano('der', a, b, y0, y1, d3, 'vidrio', 0x2c2a28), {margenX: 0.04, margenY: 0.04});
  // graffiti helper on the right side
  const g = (z0, y0, z1, y1, w, c, p) => cuad([p, y0, z0], [p, y1, z1], [p, y1 + w, z1 + 0.05], [p, y0 + w, z0 + 0.05], 'liso', c);
  for (let i = 0; i < 9; i++) {
    const a = 13.2 + i * 0.36, up = i % 2;
    g(a, up ? 1.2 : 0.5, a + 0.36, up ? 0.5 : 1.2, 0.13, 0xe4e6ea, d3);
  }
  // black lettering on the white front section
  pano('der', 0.7, 4.7, 0.45, 2.15, d, 'liso', 0xc4c6c6);
  for (let k = 0; k < 4; k++) {
    const a = 0.85 + k * 0.96;
    pano('der', a, a + 0.8, 0.6, 2.0, d2, 'liso', 0x25262a);
    pano('der', a + 0.2, a + 0.6, k % 2 ? 0.6 : 1.4, k % 2 ? 1.0 : 1.75, d3, 'liso', 0xe2e2de);
    g(a + 0.1, 1.05, a + 0.65, 1.25, 0.12, 0xe2e2de, d3);
  }

  // ---------- BACK ----------
  ventana('fondo', 5.3, 6.5, 3.5, 4.5, F, {vidrio: 0x46525c, marco: 0xc9c8c2, nx: 2});
  ventana('fondo', 7.0, 8.2, 3.5, 4.5, F, {vidrio: 0x46525c, marco: 0xc9c8c2, nx: 2});
  pano('fondo', 4.55, R, 0, 2.6, F + 0.012, 'concreto', 0xa19d94);
  pano('fondo', XU, 4.55, 0, H, 15.212, 'concreto', 0xb4b0a6);
  ventana('fondo', 2.2, 3.7, 3.4, 4.4, 15.22, {vidrio: 0x46525c, marco: 0xc9c8c2, nx: 2});
  pano('fondo', 2.5, 3.4, 0, 2.1, 15.225, 'metal', 0x6f6a60);
  // blank left party wall of the upper floor
  pano('izq', ZU, 15.2, 3.4, H, XU - 0.012, 'concreto', 0xb4b0a6);
  pano('izq', 15.2, F, 0, H, 4.538, 'concreto', 0xb4b0a6);
}
