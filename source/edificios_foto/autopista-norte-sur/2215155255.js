export const medidas = { ancho: 19.2, fondo: 26.7, alto: 7.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.12, R = 18.1, M = 10.3, ZA = 11.5, ZB = 25.1;
  const BLANCO = 0xe6e6e8, NEGRO = 0x25262a, ROJO = 0xc23a2e, TEJA = 0x8e3a36, GRIS = 0x6d7073;
  const VID = 0x2b3238, MARCO = 0xe2e2e0;
  const ARCO = [0xf2d21f, 0x9ccb3b, 0x2fa65a, 0x23a5b8, 0x2b6fc4, 0x3a3f9e, 0x7a3a96, 0xc02f6a, 0xd8342c, 0xee7a22];
  const pt = (cara, a, y, p) => cara === 'frente' ? [a, y, p] : [p, y, a];

  // diamond security grille in front of a window
  function reja(cara, a0, a1, y0, y1, p, paso, color) {
    const W = a1 - a0, H = y1 - y0, k = 1.25, t = 0.014;
    for (let c = -H / k + paso / 2; c < W; c += paso) {
      const u0 = Math.max(0, c), u1 = Math.min(W, c + H / k);
      if (u1 - u0 < 0.03) continue;
      const v0 = y0 + k * (u0 - c), v1 = y0 + k * (u1 - c);
      cuad(pt(cara, a0 + u0, v0 - t, p), pt(cara, a0 + u1, v1 - t, p), pt(cara, a0 + u1, v1 + t, p), pt(cara, a0 + u0, v0 + t, p), 'metal', color);
      cuad(pt(cara, a1 - u0, v0 - t, p), pt(cara, a1 - u1, v1 - t, p), pt(cara, a1 - u1, v1 + t, p), pt(cara, a1 - u0, v0 + t, p), 'metal', color);
    }
  }
  function abanico(cara, cx, cy, r0, r1, p, n) {
    for (let i = 0; i < n; i++) {
      const b0 = Math.PI * (1 - i / n), b1 = Math.PI * (1 - (i + 0.88) / n);
      const c = ARCO[Math.floor(i * ARCO.length / n)];
      cuad(pt(cara, cx + r0 * Math.cos(b0), cy + r0 * Math.sin(b0), p),
           pt(cara, cx + r1 * Math.cos(b0), cy + r1 * Math.sin(b0), p),
           pt(cara, cx + r1 * Math.cos(b1), cy + r1 * Math.sin(b1), p),
           pt(cara, cx + r0 * Math.cos(b1), cy + r0 * Math.sin(b1), p), 'liso', c);
    }
  }
  function qr(cara, a0, a1, y0, y1, p) {
    pano(cara, a0, a1, y0, y1, p, 'liso', 0xf2f2f2);
    const n = 11, da = (a1 - a0) / n, dy = (y1 - y0) / n;
    const esquina = (i, j) => (i < 4 && j < 4) || (i < 4 && j > 6) || (i > 6 && j > 6);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      if (esquina(i, j) || (i * 7 + j * 5 + i * j) % 3 === 0) continue;
      pano(cara, a0 + i * da, a0 + (i + 1) * da, y0 + j * dy, y0 + (j + 1) * dy, p - 0.006, 'liso', 0x1c1c1e);
    }
    for (const [i, j] of [[0, 0], [0, 8], [8, 8]]) {
      const a = a0 + i * da, y = y0 + j * dy;
      pano(cara, a, a + 3 * da, y, y + 3 * dy, p - 0.006, 'liso', 0x1c1c1e);
      pano(cara, a + 0.6 * da, a + 2.4 * da, y + 0.6 * dy, y + 2.4 * dy, p - 0.01, 'liso', 0xf2f2f2);
      pano(cara, a + da, a + 2 * da, y + dy, y + 2 * dy, p - 0.014, 'liso', 0x1c1c1e);
    }
  }

  // ===== MASSING =====
  caja(L, M, 0, 4.9, 0, ZA, 'liso', BLANCO);
  caja(M, R, 0, 4.9, 1.2, ZA, 'liso', BLANCO);
  caja(L, R, 0, 4.0, ZA, ZB, 'liso', 0xc9c9c8);
  caja(5, R, 4.0, 4.9, ZA, ZB, 'liso', 0xc4c2bf);
  // front parapets
  caja(L, M, 4.9, 5.45, 0, 0.25, 'liso', BLANCO);
  caja(L, M, 5.45, 5.7, -0.03, 0.27, 'liso', NEGRO);
  caja(M, R, 3.0, 4.9, -0.15, 1.2, 'liso', BLANCO);
  caja(M, R, 4.9, 5.78, -0.15, 0.25, 'liso', BLANCO);
  caja(M, R, 5.78, 6.0, -0.2, 0.28, 'liso', NEGRO);
  caja(M - 0.08, M, 3.0, 6.0, -0.17, 0.02, 'liso', NEGRO);

  // ===== ROOFS =====
  function falda(x0, y0, x1, y1, z0, z1, color, linea) {
    cuad([x0, y0, z0], [x1, y1, z0], [x1, y1, z1], [x0, y0, z1], 'metal', color);
    for (let z = z0 + 0.3; z < z1 - 0.1; z += 0.6)
      cuad([x0, y0 + 0.02, z], [x1, y1 + 0.02, z], [x1, y1 + 0.02, z + 0.1], [x0, y0 + 0.02, z + 0.1], 'metal', linea);
  }
  falda(L, 4.93, M, 5.68, 0.25, ZA, TEJA, 0x74302d);
  falda(M, 5.68, R, 4.93, 0.25, ZA, TEJA, 0x74302d);
  falda(5, 4.93, 11.5, 6.0, ZA, ZB, TEJA, 0x74302d);
  falda(11.5, 6.0, R, 4.93, ZA, ZB, TEJA, 0x74302d);
  falda(L, 4.03, 5, 4.75, ZA, ZB, 0x9b9d9c, 0x808382);
  caja(M - 0.12, M + 0.12, 5.6, 5.74, 0.25, ZA, 'metal', 0x7d3431);
  caja(11.38, 11.62, 5.92, 6.06, ZA, ZB, 'metal', 0x7d3431);
  // gable infills
  for (const z of [ZA, ZB]) {
    cuad([5, 4.85, z], [11.5, 4.85, z], [11.5, 6.0, z], [5, 4.93, z], 'liso', 0xb9b5b0);
    cuad([11.5, 4.85, z], [R, 4.85, z], [R, 4.93, z], [11.5, 6.0, z], 'liso', 0xb9b5b0);
  }
  cuad([L, 4.85, ZA - 0.02], [M, 4.85, ZA - 0.02], [M, 5.68, ZA - 0.02], [L, 4.93, ZA - 0.02], 'liso', BLANCO);
  cuad([L, 3.95, ZB], [5, 3.95, ZB], [5, 4.75, ZB], [L, 4.03, ZB], 'liso', 0xb9b5b0);
  // translucent roof sheets
  for (const z of [4.2, 9.6])
    cuad([1.5, 5.085, z], [6, 5.45, z], [6, 5.45, z + 0.8], [1.5, 5.085, z + 0.8], 'liso', 0xc9d6dc);
  for (const z of [14, 19])
    cuad([6, 5.13, z], [10, 5.79, z], [10, 5.79, z + 0.8], [6, 5.13, z + 0.8], 'liso', 0xc9d6dc);

  // ===== FRONT, LEFT WING =====
  caja(L, M, 0, 0.33, -0.04, 0, 'liso', NEGRO);
  pano('frente', L, 0.4, 0.33, 5.45, -0.015, 'liso', NEGRO);
  pano('frente', 0.4, 1.7, 4.45, 5.4, -0.015, 'liso', 0xb03530);
  pano('frente', 0.4, 2.1, 0.33, 1.42, -0.015, 'liso', ROJO);
  pano('frente', 9.05, M, 0.33, 1.45, -0.015, 'liso', ROJO);
  ventana('frente', 2.88, 5.8, 0.38, 2.02, 0, {vidrio: VID, marco: MARCO, nx: 5, grosor: 0.06});
  caja(2.88, 5.8, 0.92, 0.97, -0.09, 0, 'metal', MARCO);
  reja('frente', 2.9, 5.78, 0.4, 2.0, -0.1, 0.17, 0xe9e9e6);
  ventana('frente', 7.68, 9.85, 3.05, 4.42, 0, {vidrio: VID, marco: MARCO, grosor: 0.08});
  caja(8.46, 8.54, 3.1, 4.38, -0.08, 0, 'metal', MARCO);
  caja(8.98, 9.06, 3.1, 4.38, -0.08, 0, 'metal', MARCO);
  caja(8.5, 9.0, 3.98, 4.04, -0.08, 0, 'metal', MARCO);
  reja('frente', 7.74, 8.46, 3.1, 4.36, -0.09, 0.17, 0xd8d8d6);
  reja('frente', 9.06, 9.8, 3.1, 4.36, -0.09, 0.17, 0xd8d8d6);
  caja(7.6, 9.93, 2.98, 3.05, -0.08, 0, 'liso', 0xdcdcdc);
  // parking and street signs
  pano('frente', 0.16, 0.78, 1.93, 2.65, -0.03, 'liso', 0x2461c4);
  aviso('frente', 0.34, 0.75, 2.12, 2.62, -0.036, 'P', {fondo: 0x2461c4, tinta: 0xffffff});
  pano('frente', 0.22, 0.27, 2.02, 2.45, -0.038, 'liso', 0xffffff);
  pano('frente', 0.22, 0.72, 2.0, 2.05, -0.038, 'liso', 0xffffff);
  cuad([0.17, 2.42, -0.038], [0.32, 2.42, -0.038], [0.25, 2.58, -0.038], [0.24, 2.58, -0.038], 'liso', 0xffffff);
  aviso('frente', 0.16, 0.64, 2.87, 3.07, -0.03, 'CARRERA 45', {fondo: 0x2f6b55, tinta: 0xffffff});
  // meter niche, boxes, camera
  caja(0.42, 0.74, 3.55, 3.87, -0.05, 0, 'metal', 0x8b8378);
  pano('frente', 0.47, 0.69, 3.6, 3.82, -0.056, 'liso', 0x3b332d);
  caja(0.2, 0.34, 3.4, 3.55, -0.12, 0, 'liso', 0xcfcdc6);
  caja(7.12, 7.29, 2.73, 2.89, -0.14, 0, 'liso', 0x1d1d1f);
  caja(1.42, 1.48, 4.75, 5.12, -0.09, 0, 'metal', 0xb8b8b4);
  caja(1.43, 1.47, 5.06, 5.12, -0.3, 0, 'metal', 0xb8b8b4);
  caja(1.28, 1.58, 5.1, 5.23, -0.46, -0.22, 'metal', 0xdcdcd8);
  // graffiti strokes
  const g1 = [[3.82, 2.25], [3.98, 2.58], [4.12, 2.2], [4.3, 2.55], [4.42, 2.4], [4.58, 2.55], [4.45, 2.18], [4.72, 2.5], [4.7, 2.2], [5.0, 2.52], [4.88, 2.2], [5.25, 2.25]];
  const g2 = [[6.25, 2.15], [6.35, 1.65], [6.6, 1.75], [6.65, 2.1], [6.72, 1.62], [6.92, 2.05], [6.98, 1.65], [7.12, 2.1], [6.95, 1.42]];
  for (const [g, c] of [[g1, 0x55575c], [g2, 0xc6d63a]])
    for (let i = 0; i + 1 < g.length; i++) {
      const a = g[i], b = g[i + 1];
      cuad([a[0] - 0.015, a[1], -0.012], [a[0] + 0.015, a[1] + 0.01, -0.012], [b[0] + 0.015, b[1] + 0.01, -0.012], [b[0] - 0.015, b[1], -0.012], 'liso', c);
    }

  // ===== BILLBOARD =====
  const F = -0.31;
  caja(1.77, 7.4, 3.1, 5.68, -0.3, -0.2, 'liso', 0xcfcfcf);
  caja(1.77, 7.4, 5.64, 5.72, -0.3, 0, 'metal', NEGRO);
  caja(1.6, 7.62, 3.0, 3.09, -0.34, -0.22, 'metal', NEGRO);
  for (const x of [1.7, 4.52, 7.5]) caja(x - 0.05, x + 0.05, 2.96, 3.12, -0.34, 0, 'metal', NEGRO);
  pano('frente', 1.77, 4.4, 3.2, 5.66, F, 'liso', 0xcf4438);
  pano('frente', 4.4, 5.2, 3.2, 5.66, F, 'liso', 0x9aa3a5);
  pano('frente', 5.2, 5.93, 3.2, 5.66, F, 'liso', 0x9a8b6c);
  pano('frente', 5.93, 7.4, 3.2, 5.66, F, 'liso', 0xe4e5e8);
  const TIRA = [0xe8c22e, 0xe98a2b, 0xd2402f, 0x8a3a86, 0x3c46a4, 0x2f6cc0, 0x2f9f7e, 0x8cc63f];
  for (let i = 0; i < 8; i++)
    pano('frente', 1.77 + 5.63 * i / 8, 1.77 + 5.63 * (i + 1) / 8, 3.1, 3.2, F, 'liso', TIRA[i]);
  let capa = 0;
  const fig = (pts, color) => {
    capa++;
    const q = pts.map(([a, b]) => [(a - 325) / 83, 3.2 + (598 - b) / 81.7, F - 0.004 - capa * 0.002]);
    cuad(q[0], q[1], q[2], q[3], 'liso', color);
  };
  // painter
  fig([[538, 597], [566, 582], [602, 584], [592, 597]], 0x8e2a25);
  fig([[620, 474], [656, 484], [672, 597], [604, 597]], 0xe9e9ea);
  fig([[569, 580], [600, 562], [612, 575], [580, 590]], 0xb08a70);
  fig([[620, 546], [652, 541], [655, 597], [596, 597]], 0x3f3a38);
  fig([[596, 446], [633, 444], [634, 474], [606, 489]], 0xb88468);
  fig([[599, 470], [612, 468], [614, 484], [604, 488]], 0x6b5a50);
  fig([[590, 432], [624, 425], [632, 446], [596, 452]], 0x2b2726);
  fig([[574, 454], [598, 442], [600, 456], [574, 465]], 0x2b2726);
  // woman
  fig([[708, 446], [741, 448], [736, 520], [702, 494]], 0x2c211e);
  fig([[665, 440], [675, 436], [706, 484], [694, 491]], 0xc08a68);
  fig([[658, 425], [670, 425], [673, 452], [661, 452]], 0xc9b98f);
  fig([[696, 494], [735, 490], [731, 562], [699, 562]], 0xc08a68);
  fig([[692, 498], [732, 494], [728, 530], [694, 526]], 0xeeeeec);
  fig([[698, 560], [733, 558], [736, 592], [699, 590]], 0x3d4a60);
  fig([[734, 490], [744, 496], [757, 540], [744, 546]], 0xc08a68);
  fig([[744, 536], [757, 540], [722, 577], [714, 568]], 0xc08a68);
  fig([[711, 450], [735, 452], [728, 478], [711, 476]], 0xc99474);
  fig([[709, 442], [736, 442], [741, 465], [711, 453]], 0x342c28);
  aviso('frente', 2.1, 5.62, 5.36, 5.6, F - 0.07, 'PINTURAS - REVESTIMIENTOS', {fondo: 0xcf4438, tinta: 0x161616});
  // brand panel
  qr('frente', 6.36, 6.94, 5.05, 5.6, F - 0.01);
  fig([[818, 462], [850, 458], [852, 466], [820, 468]], 0x9a9da2);
  fig([[838, 438], [846, 436], [862, 462], [850, 466]], 0x5a78b8);
  fig([[842, 460], [886, 456], [874, 480], [852, 480]], 0xd9562f);
  fig([[862, 460], [888, 446], [886, 458], [874, 478]], 0xb93a7c);
  aviso('frente', 6.8, 7.33, 4.6, 4.98, F - 0.01, '1A', {fondo: 0xe4e5e8, tinta: 0x8d9290});
  abanico('frente', 6.84, 4.12, 0.17, 0.52, F - 0.012, 20);
  pano('frente', 6.76, 6.92, 4.12, 4.32, F - 0.014, 'liso', 0x3a62b0);
  pano('frente', 6.79, 6.89, 4.3, 4.42, F - 0.016, 'liso', 0xe0a878);
  aviso('frente', 5.97, 6.33, 3.84, 4.12, F - 0.02, '1A', {fondo: 0xe4e5e8, tinta: 0x7f8a86});
  aviso('frente', 6.34, 7.36, 3.94, 4.17, F - 0.022, 'cabados', {fondo: 0xe4e5e8, tinta: 0x1b1b1d});
  aviso('frente', 6.34, 7.36, 3.83, 3.93, F - 0.02, 'ALTA DECORACIÓN', {fondo: 0xe4e5e8, tinta: 0xc25050});
  aviso('frente', 6.18, 6.65, 3.71, 3.81, F - 0.02, 'Síguenos:', {fondo: 0xe4e5e8, tinta: 0x222222});
  aviso('frente', 6.18, 7.0, 3.57, 3.69, F - 0.02, '1acabados', {fondo: 0xe4e5e8, tinta: 0xb8322c});
  aviso('frente', 6.18, 7.25, 3.44, 3.55, F - 0.02, 'www.1acabados.com', {fondo: 0xe4e5e8, tinta: 0xb8322c});
  aviso('frente', 6.2, 7.22, 3.26, 3.42, F - 0.02, '3176681031', {fondo: 0xe4e5e8, tinta: 0xb8322c});

  // ===== FRONT, SHOP WING =====
  caja(M, 10.7, 0, 3.0, 0, 1.2, 'liso', BLANCO);
  caja(10.7, 13.2, 0, 0.3, -0.05, 1.2, 'liso', NEGRO);
  caja(10.7, 13.2, 0.3, 3.0, 0.2, 1.2, 'liso', 0x55504a);
  caja(13.2, 13.7, 0, 3.0, 0, 1.2, 'liso', BLANCO);
  caja(17.2, R, 0, 3.0, 0, 1.2, 'liso', BLANCO);
  caja(M, 10.7, 0, 0.3, -0.04, 0, 'liso', NEGRO);
  caja(13.2, 13.7, 0, 0.3, -0.04, 0, 'liso', NEGRO);
  caja(17.2, R, 0, 0.3, -0.04, 0, 'liso', 0x8d8f90);
  ventana('frente', 10.72, 13.18, 0.32, 2.96, 0.2, {vidrio: 0x3a3a38, marco: MARCO, nx: 3});
  reja('frente', 10.72, 13.18, 0.32, 2.96, 0.06, 0.18, 0xe6e6e2);
  caja(11.92, 11.98, 0.3, 3.0, 0.04, 0.2, 'metal', MARCO);
  // recessed entrance
  techo(13.7, 17.2, 0, 1.2, 0.03, 'liso', 0xa5806a);
  ventana('frente', 13.72, 17.18, 0.03, 2.95, 1.19, {vidrio: 0x231f1d, marco: 0x4a4541, nx: 3});
  caja(13.7, 14.55, 0.03, 2.95, 0.1, 0.16, 'liso', 0xe2e2e0);
  pano('frente', 13.82, 14.43, 0.25, 1.35, 0.092, 'liso', 0xcfd0d0);
  pano('frente', 13.82, 14.43, 1.55, 2.75, 0.092, 'liso', 0xcfd0d0);
  // colour chart leaf
  caja(16.4, 17.2, 0.03, 2.95, 0.1, 0.16, 'liso', 0xe8e8e6);
  const CARTA = [0xd8452f, 0xe9a02c, 0x6fae45, 0x2f7fc0, 0x7d4b98, 0xe6d04a, 0x38a59a, 0xc8577f, 0x8a5a3c];
  rejilla(16.46, 17.14, 1.15, 2.85, 4, 8, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.09, 'liso', CARTA[(i * 4 + j * 5 + i * j) % 9]);
  }, {margenX: 0.02, margenY: 0.02});
  // small notices on the piers
  aviso('frente', 13.28, 13.6, 2.72, 2.9, -0.012, '58-23', {fondo: 0x2f6b55, tinta: 0xffffff});
  pano('frente', 13.3, 13.58, 2.2, 2.58, -0.012, 'liso', 0x24489a);
  pano('frente', 13.3, 13.58, 1.75, 2.1, -0.012, 'liso', 0xd5d8dc);
  pano('frente', 13.3, 13.58, 1.35, 1.65, -0.012, 'liso', 0xd9c5c0);
  pano('frente', 17.45, 17.85, 1.2, 2.3, -0.012, 'liso', 0xf4f4f2);
  pano('frente', 17.5, 17.8, 1.85, 2.25, -0.018, 'liso', 0xe2a636);
  for (let i = 0; i < 4; i++)
    pano('frente', 17.52 + (i % 2) * 0.15, 17.63 + (i % 2) * 0.15, i < 2 ? 1.3 : 1.55, i < 2 ? 1.45 : 1.7, -0.018, 'liso', ARCO[i * 2 + 1]);
  // rainbow fascia
  caja(M, R, 2.95, 3.2, -0.22, -0.1, 'liso', 0xd9b93a);
  for (let i = 0; i < 24; i++)
    pano('frente', M + (R - M) * i / 24, M + (R - M) * (i + 1) / 24, 2.95, 3.2, -0.23, 'liso', TIRA[Math.floor(i / 3)]);

  // relief logo
  const LX = 14.55, LY = 4.28;
  caja(LX - 0.95, LX + 0.95, 4.15, 4.32, -0.26, -0.15, 'liso', 0x2c2d31);
  abanico('frente', LX, LY, 0.36, 1.12, -0.25, 24);
  for (let i = 0; i < 12; i++) {
    const b0 = Math.PI * i / 12, b1 = Math.PI * (i + 1) / 12;
    const c0 = Math.cos(b0), s0 = Math.sin(b0), c1 = Math.cos(b1), s1 = Math.sin(b1);
    cuad([LX + 1.14 * c0, LY + 1.14 * s0, -0.25], [LX + 1.14 * c1, LY + 1.14 * s1, -0.25],
         [LX + 1.14 * c1, LY + 1.14 * s1, -0.15], [LX + 1.14 * c0, LY + 1.14 * s0, -0.15], 'liso', 0x35363a);
    cuad([LX + 0.34 * c0, LY + 0.34 * s0, -0.248], [LX + 1.14 * c0, LY + 1.14 * s0, -0.248],
         [LX + 1.14 * c1, LY + 1.14 * s1, -0.248], [LX + 0.34 * c1, LY + 0.34 * s1, -0.248], 'liso', 0xe8e8e8);
  }
  caja(LX - 0.18, LX + 0.18, 4.28, 4.58, -0.29, -0.15, 'liso', 0x3a62b0);
  caja(LX - 0.11, LX + 0.11, 4.58, 4.8, -0.29, -0.15, 'liso', 0xe0a878);
  caja(LX - 0.15, LX + 0.15, 4.78, 4.88, -0.3, -0.15, 'liso', 0xe9c52e);
  caja(12.78, 15.8, 3.66, 4.22, -0.27, -0.15, 'liso', BLANCO);
  aviso('frente', 12.8, 13.5, 3.68, 4.21, -0.28, '1A', {fondo: BLANCO, tinta: 0x7b828c});
  aviso('frente', 13.5, 15.78, 3.68, 4.21, -0.28, 'cabados', {fondo: BLANCO, tinta: 0x2a2c31});

  // giant dripping brushes
  function brocha(x, color, mango) {
    caja(x - 0.07, x + 0.07, 5.25, 5.85, -0.33, -0.15, 'liso', mango);
    caja(x - 0.14, x + 0.14, 5.1, 5.27, -0.34, -0.15, 'liso', mango);
    caja(x - 0.2, x + 0.2, 4.82, 5.12, -0.35, -0.15, 'metal', 0x77797c);
    caja(x - 0.21, x + 0.21, 4.42, 4.83, -0.33, -0.15, 'liso', color);
    const largos = [3.95, 3.6, 3.78, 3.5];
    for (let i = 0; i < 4; i++) {
      const a = x - 0.21 + i * 0.105, d = (i - 1.5) * 0.07;
      cuad([a, 4.44, -0.3], [a + 0.105, 4.44, -0.3], [a + 0.09 + d, 4.05, -0.26], [a + 0.02 + d, 4.05, -0.26], 'liso', color);
      cuad([a + 0.02 + d, 4.05, -0.26], [a + 0.09 + d, 4.05, -0.26], [a + 0.07 + d * 0.8, largos[i], -0.17], [a + 0.03 + d * 0.8, largos[i], -0.17], 'liso', color);
    }
  }
  brocha(10.95, 0x274f8f, 0x26364f);
  brocha(11.85, 0x6f7472, 0x3d4247);
  brocha(16.6, 0xc98a35, 0x2f3338);
  brocha(17.5, 0xa92f35, 0x3b2a2c);

  // ===== LEFT SIDE =====
  pano('izq', 0, 0.28, 0.3, 5.45, L - 0.015, 'liso', NEGRO);
  caja(L - 0.04, L, 0, 0.3, 0, ZB, 'liso', NEGRO);
  caja(L - 0.06, L + 0.05, 4.82, 4.95, 0.25, ZA, 'metal', 0x3a2c2b);
  pano('izq', 0.28, 2.3, 0.3, 1.5, L - 0.015, 'liso', ROJO);
  const bajas = [[3.0, 5.2], [6.4, 8.35], [8.65, 10.6]];
  for (const [a, b] of bajas) {
    ventana('izq', a, b, 0.38, 2.0, L, {vidrio: VID, marco: MARCO, nx: 2, grosor: 0.06, saliente: 0.05});
    reja('izq', a + 0.03, b - 0.03, 0.4, 1.97, L - 0.08, 0.19, 0xe9e9e6);
  }
  ventana('izq', 5.0, 7.75, 3.72, 4.7, L, {vidrio: VID, marco: MARCO, nx: 4, grosor: 0.06, saliente: 0.05});
  reja('izq', 5.03, 7.72, 3.75, 4.67, L - 0.08, 0.2, 0xd8d8d6);
  ventana('izq', 0.6, 1.25, 3.95, 4.4, L, {vidrio: 0x1f2326, marco: 0x55585b, grosor: 0.05, saliente: 0.05});
  qr('izq', 9.8, 10.9, 3.55, 4.6, L - 0.012);
  aviso('izq', 0.55, 2.75, 1.95, 3.8, L - 0.012, '1A', {fondo: BLANCO, tinta: 0x9b9fa6});
  // painted hummingbird-bowl mural
  let s = 0;
  const mural = (pts, c) => {
    s++;
    const q = pts.map(([z, y]) => [L - 0.014 - s * 0.003, y, z]);
    cuad(q[0], q[1], q[2], q[3], 'liso', c);
  };
  mural([[5.7, 2.95], [4.7, 3.05], [4.7, 2.8], [5.7, 2.7]], 0xa9acb2);
  mural([[4.75, 3.7], [4.55, 3.75], [4.1, 2.9], [4.4, 2.85]], 0x6a88c0);
  mural([[4.8, 3.0], [3.1, 3.05], [3.4, 2.4], [4.4, 2.35]], 0xd9562f);
  mural([[4.4, 2.4], [3.4, 2.45], [3.65, 2.1], [4.1, 2.1]], 0xb8326a);
  mural([[3.6, 2.95], [2.85, 3.4], [3.0, 2.85], [3.4, 2.5]], 0xe6b22e);
  mural([[4.6, 3.05], [3.3, 3.1], [3.5, 2.92], [4.4, 2.88]], 0xf0d9c0);

  // rear yard wall and gate
  pano('izq', ZA, 20.6, 0.3, 3.85, L - 0.012, 'liso', GRIS);
  pano('izq', 20.6, ZB, 0.3, 3.85, L - 0.012, 'liso', 0x3a3c3f);
  caja(L - 0.05, L + 0.15, 3.85, 4.06, ZA, ZB, 'liso', NEGRO);
  caja(L - 0.05, L, 0.1, 3.5, 20.9, 24.8, 'metal', 0xd9dad8);
  for (let i = 0; i <= 12; i++) {
    const z = 20.93 + i * 0.316;
    caja(L - 0.08, L - 0.05, 0.12, 3.48, z, z + 0.04, 'metal', i === 6 ? 0x6e7072 : 0xbfc1c0);
  }
  for (let i = 0; i < 8; i++) {
    const z = 11.8 + i * 1.85;
    caja(L, L + 0.04, 4.0, 4.55, z, z + 0.04, 'metal', 0x4a4c4e);
  }
  for (const y of [4.25, 4.48]) caja(L + 0.01, L + 0.025, y, y + 0.015, 11.8, 24.79, 'metal', 0x5a5c5e);

  // ===== RIGHT SIDE AND BACK =====
  pano('der', 0, ZB, 0, 0.3, R + 0.01, 'liso', 0x8d8f90);
  pano('der', ZA, ZB, 0.3, 4.85, R + 0.01, 'liso', 0xd0cfcc);
  caja(R - 0.05, R + 0.05, 4.84, 4.96, 0.28, ZB, 'metal', 0x4a3533);
  pano('fondo', L, R, 0, 0.3, ZB + 0.01, 'liso', 0x77797a);
  for (const x of [6.5, 10.5, 14.5])
    ventana('fondo', x, x + 1.6, 2.6, 3.7, ZB, {vidrio: VID, marco: 0xbfc1c0, nx: 2});

  // ===== ROOFTOP FIXTURES =====
  caja(4.27, 4.33, 5.65, 7.6, 0.08, 0.14, 'metal', NEGRO);
  caja(4.24, 4.36, 5.7, 6.2, 0.06, 0.16, 'metal', NEGRO);
  caja(4.12, 4.48, 7.58, 7.74, -0.2, 0.16, 'metal', 0x3a3c3e);
  pano('frente', 4.16, 4.44, 7.6, 7.72, -0.21, 'liso', 0xd6d8d8);
  // corner dome camera on its bracket
  caja(0.2, 0.25, 5.65, 6.4, 0.05, 0.1, 'metal', NEGRO);
  caja(0.2, 0.25, 6.35, 6.4, -0.7, 0.1, 'metal', NEGRO);
  caja(0.14, 0.31, 6.34, 6.52, -0.88, -0.65, 'liso', 0xc9cbca);
  caja(0.13, 0.32, 6.12, 6.35, -0.86, -0.67, 'liso', 0xe2e3e2);
  // sign light over the shop
  caja(14.5, 14.55, 5.95, 6.75, 0.05, 0.1, 'metal', NEGRO);
  caja(14.5, 14.55, 6.7, 6.75, -1.2, 0.1, 'metal', NEGRO);
  caja(14.41, 14.64, 6.65, 6.74, -1.4, -1.15, 'metal', 0x55585a);
}
