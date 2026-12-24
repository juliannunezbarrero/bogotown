export const medidas = { ancho: 12, fondo: 24.5, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAV = 0xa3a5b4, OSC = 0x414246, GRIS = 0x5b5c61, NEGRO = 0x1b1b1e, CLARO = 0xb3b4ba;
  const F = 1.3;   // cafe facade plane
  const M = 0.24;  // mural plane

  // ---------- CAFE VOLUME (left, set back) ----------
  caja(0, 4.85, 0, 2.7, F, 14, 'liso', LAV);
  caja(4.85, 6.1, 0, 2.7, 2.4, 14, 'liso', 0x2a2628);
  caja(0, 6.1, 2.7, 5.6, F, 14, 'liso', LAV);
  caja(0, 6.1, 0, 5.0, 14, 24.2, 'concreto', 0x9a9a9c);
  techo(0.1, 6.0, 14.1, 24.1, 5.02, 'concreto', 0x77777a);
  // cornice and parapet
  caja(0, 6.1, 5.6, 5.92, 0.92, 1.6, 'liso', GRIS);
  caja(0, 6.1, 5.92, 6.0, 0.86, 1.6, 'metal', 0x77787d);
  caja(0, 0.2, 5.6, 5.9, 1.6, 14, 'concreto', 0x77777a);
  caja(0, 6.1, 5.6, 5.9, 13.8, 14, 'concreto', 0x77777a);
  techo(0.2, 6.1, 1.6, 13.8, 5.63, 'concreto', 0x6e6e70);

  // rainwater box and downpipe at the left end
  caja(0.02, 0.36, 5.45, 6.2, 0.8, 1.3, 'metal', 0x74767b);
  caja(0.05, 0.27, 2.75, 5.45, 1.08, F, 'metal', GRIS);
  caja(0.05, 0.42, 2.55, 2.78, 1.08, F, 'metal', GRIS);
  caja(0.2, 0.42, 0, 2.55, 1.08, F, 'metal', GRIS);

  // large upper windows with heavy grey surrounds
  [[0.5, 2.45, 'SOY CAFÉ'], [2.7, 4.65, 'CAFÉ']].forEach(([a, b, t]) => {
    ventana('frente', a, b, 2.95, 5.0, F, {vidrio: 0x20262c, marco: GRIS, grosor: 0.23, saliente: 0.12});
    caja(a + 0.23, b - 0.23, 4.36, 4.43, F - 0.07, F, 'metal', 0x2b2522);
    caja(a + 0.23, a + 0.28, 3.18, 4.77, F - 0.07, F, 'metal', 0x2b2522);
    caja(b - 0.28, b - 0.23, 3.18, 4.77, F - 0.07, F, 'metal', 0x2b2522);
    aviso('frente', a + 0.5, b - 0.5, 3.4, 3.95, F - 0.06, t, {fondo: 0x15171a, tinta: 0xf0f0ea});
    caja(a - 0.04, b + 0.04, 2.88, 2.96, F - 0.17, F, 'liso', GRIS);
  });
  // small upper window
  ventana('frente', 4.92, 5.8, 3.4, 4.5, F, {vidrio: 0x282d33, marco: GRIS, grosor: 0.17, saliente: 0.1});

  // ground floor: dark painted base
  pano('frente', 0.42, 1.55, 0, 1.95, F - 0.01, 'liso', 0x77787f);
  pano('frente', 0.42, 1.55, 0, 0.5, F - 0.02, 'liso', GRIS);
  // helper: thin stroke on a front plane
  const seg = (x0, y0, x1, y1, w, z, c, m) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], m || 'liso', c);
  };
  // glazed front behind ochre diamond lattice
  pano('frente', 1.6, 4.7, 0.1, 1.95, F - 0.015, 'vidrio', 0x35291c);
  rejilla(1.6, 4.7, 0.1, 1.95, 12, 5, (a, b, c, d) => {
    seg(a, c, b, d, 0.045, F - 0.035, 0xc6994a);
    seg(a, d, b, c, 0.045, F - 0.04, 0xb98a3c);
  });
  [1.57, 2.6, 3.63, 4.66].forEach(x => caja(x, x + 0.08, 0, 1.97, F - 0.07, F, 'metal', 0x6b5230));
  caja(1.57, 4.74, 0, 0.1, F - 0.07, F, 'metal', 0x6b5230);
  // graffiti fascia
  caja(1.45, 4.25, 1.95, 2.65, F - 0.1, F, 'liso', 0xdfa63a);
  for (let i = 0; i < 9; i++) {
    const x = 1.55 + i * 0.3, z = F - 0.108;
    cuad([x, 2.05, z], [x + 0.2, 2.02, z], [x + 0.25, 2.5, z], [x + 0.04, 2.57, z], 'liso', i % 2 ? 0xf0cf4e : 0xe0713a);
    seg(x + 0.05, 2.12, x + 0.2, 2.48, 0.035, F - 0.115, 0x7d3325);
    seg(x + 0.2, 2.1, x + 0.08, 2.35, 0.03, F - 0.12, 0xf7e7a8);
  }
  // graffiti tags on the left wall
  for (let i = 0; i < 5; i++) {
    seg(0.55 + i * 0.17, 2.1, 0.68 + i * 0.17, 2.5, 0.04, F - 0.012, i % 2 ? 0x37343f : 0xc65a80);
    seg(0.68 + i * 0.17, 2.5, 0.72 + i * 0.17, 2.15, 0.04, F - 0.016, 0x37343f);
  }
  // red sign above the entrance
  caja(4.25, 6.1, 2.05, 2.65, F - 0.12, F, 'liso', 0xb52f34);
  aviso('frente', 4.4, 5.95, 2.15, 2.55, F - 0.13, 'CAFÉ BAR', {fondo: 0xb52f34, tinta: 0xf3e6d6});
  // recessed entrance
  caja(4.74, 4.85, 0, 2.05, F - 0.04, 2.4, 'liso', GRIS);
  ventana('frente', 4.95, 6.0, 0.05, 2.2, 2.4, {vidrio: 0x2a2220, marco: 0x4a2f25, nx: 2});
  techo(4.85, 6.1, F, 2.4, 0.02, 'concreto', 0x6d6660);

  // ---------- MURAL VOLUME (right, projecting) ----------
  caja(6.1, 11.95, 0, 6.35, 0.3, 1.1, 'ladrillo', OSC);
  caja(6.1, 11.8, 0, 6.0, 1.1, 21.3, 'liso', CLARO);
  caja(6.1, 7.65, 0, 6.42, M, 1.0, 'ladrillo', 0x46474b);
  caja(7.65, 11.95, 6.35, 6.42, 0.27, 1.1, 'concreto', 0x55565a);
  caja(6.1, 6.3, 6.0, 6.3, 1.1, 21.3, 'concreto', 0x68696d);
  caja(11.6, 11.8, 6.0, 6.3, 1.1, 21.3, 'concreto', 0x68696d);
  caja(6.3, 11.6, 6.0, 6.3, 21.1, 21.3, 'concreto', 0x68696d);
  techo(6.3, 11.6, 1.1, 21.1, 6.03, 'concreto', 0x6b6b6d);
  // left return: lavender with a dark front edge
  pano('izq', 0.5, F, 0, 5.98, 6.085, 'liso', LAV);
  pano('izq', 0.5, F, 0, 0.45, 6.075, 'liso', GRIS);
  caja(6.0, 6.1, 0.1, 1.95, 0.5, 1.12, 'liso', 0xc08b3c);
  aviso('izq', 0.54, 1.08, 1.0, 1.4, 5.99, 'POKER', {fondo: 0xe2b43f, tinta: 0x2a2018});

  // ---------- MURAL (drawn in photo coordinates) ----------
  const X = px => 6.3 + (px - 255) * 0.01733;
  const Y = py => 0.15 + (798 - py) * 0.0189;
  const Z = n => M - 0.006 * n;
  caja(7.65, 11.5, 0.15, 4.74, M, 0.3, 'liso', 0xcfc7a4);
  pano('frente', 6.3, 11.5, 0.15, 4.74, Z(1), 'liso', 0xcfc7a4);
  const R = (n, x0, x1, y0, y1, c) => pano('frente', X(x0), X(x1), Y(y1), Y(y0), Z(n), 'liso', c);
  const Q = (n, p, c) => cuad(...p.map(q => [X(q[0]), Y(q[1]), Z(n)]), 'liso', c);
  const L = (n, x0, y0, x1, y1, w, c) => seg(X(x0), Y(y0), X(x1), Y(y1), w, Z(n), c);
  const D = (n, cx, cy, rx, ry, c) => {
    const v = [];
    for (let i = 0; i < 12; i++) {
      const t = i * Math.PI / 6;
      v.push([X(cx + rx * Math.cos(t)), Y(cy + ry * Math.sin(t)), Z(n)]);
    }
    for (let i = 1; i < 11; i += 2) cuad(v[0], v[i], v[i + 1], v[Math.min(i + 2, 11)], 'liso', c);
  };
  const DO = (n, cx, cy, rx, ry, c) => { D(n, cx, cy, rx + 2, ry + 2, NEGRO); D(n + 1, cx, cy, rx, ry, c); };

  // top tier: skyline, characters, LOAD STREET
  R(2, 256, 554, 556, 655, 0xb9c3c4);
  for (let i = 0; i < 12; i++) {
    const h = [24, 38, 30, 46, 34, 26, 42, 30, 48, 36, 28, 40][i];
    R(3, 258 + i * 24.5, 279 + i * 24.5, 610 - h, 654, [0x8fa3b0, 0xd9cfa4, 0xa9b7b8][i % 3]);
    R(4, 263 + i * 24.5, 267 + i * 24.5, 616 - h, 648, 0x56646e);
    R(4, 271 + i * 24.5, 275 + i * 24.5, 616 - h, 648, 0x56646e);
  }
  for (let i = 0; i < 4; i++)
    Q(5, [[322 + i * 25, 564], [343 + i * 25, 562], [340 + i * 25, 606], [316 + i * 25, 608]], [0xd99a9a, 0x9fc0d2, 0xe0b2a8, 0xa9c4d0][i]);
  Q(6, [[262, 655], [274, 618], [312, 618], [322, 655]], 0xc99a62);
  DO(7, 291, 603, 17, 17, 0xb98259);
  DO(9, 290, 582, 19, 13, 0x8fb6d8);
  R(11, 266, 314, 588, 594, 0x7ba4cb);
  L(12, 283, 608, 299, 608, 0.035, NEGRO);
  Q(7, [[308, 600], [358, 622], [366, 655], [316, 655]], 0x7b4a45);
  DO(9, 384, 630, 21, 22, 0xb47a55);
  Q(11, [[362, 622], [378, 620], [376, 654], [364, 654]], 0x2c2422);
  DO(12, 384, 602, 23, 14, 0xb8494a);
  Q(14, [[350, 600], [378, 604], [376, 613], [352, 610]], 0x9c3a3e);
  DO(5, 433, 588, 11, 11, 0x8a8f90);
  Q(12, [[418, 590], [500, 578], [503, 640], [412, 657]], NEGRO);
  aviso('frente', X(417), X(497), Y(618), Y(586), Z(14), 'LOAD', {fondo: 0x1b1b1e, tinta: 0xf0a92e});
  aviso('frente', X(414), X(501), Y(651), Y(619), Z(14), 'STREET', {fondo: 0x1b1b1e, tinta: 0xf3b83a});
  Q(6, [[504, 655], [508, 606], [545, 606], [552, 655]], 0x5f8fc0);
  DO(8, 520, 593, 14, 15, 0xc08a5c);
  DO(10, 520, 575, 14, 11, 0xdcb95a);
  R(12, 500, 541, 580, 586, 0xcda345);
  L(10, 508, 622, 545, 610, 0.13, 0xc08a5c);
  DO(12, 545, 611, 7, 7, 0xe3c65c);
  aviso('frente', X(533), X(554), 4.77, 4.92, 0.29, '©2022', {fondo: 0x414246, tinta: 0xe8e8e8});

  // middle tier: yellow coat, hand, giant letters
  R(2, 256, 554, 657, 714, 0xd8c873);
  Q(5, [[250, 714], [262, 664], [312, 664], [324, 714]], 0xdba938);
  L(6, 287, 668, 289, 712, 0.04, NEGRO);
  Q(6, [[276, 664], [298, 664], [292, 688], [286, 688]], 0xe9e2cd);
  DO(15, 296, 648, 15, 18, 0xb27a4c);
  DO(17, 298, 630, 17, 11, 0xe0ae34);
  R(19, 273, 325, 636, 643, 0xd09a2a);
  R(20, 284, 309, 647, 653, NEGRO);
  R(3, 325, 360, 660, 712, 0xb9b59a);
  DO(5, 383, 692, 17, 14, 0xcf9b68);
  for (let i = 0; i < 4; i++) L(7, 376 + i * 7, 688, 367 + i * 13, 665, 0.09, 0xcf9b68);
  [[407, 436, 0xe6ddb0], [441, 470, 0xe9e2c0], [476, 508, 0xe6ddb0], [513, 548, 0xdfd38e]].forEach(([a, b, c], i) => {
    R(4, a - 2, b + 2, 659, 713, NEGRO);
    R(5, a, b, 661, 711, c);
    if (i === 1) { DO(6, (a + b) / 2, 686, 9, 15, 0x9aa7a2); }
    else if (i === 0) { Q(6, [[418, 661], [436, 661], [436, 696], [430, 696]], NEGRO); }
    else { R(6, (a + b) / 2 - 4, (a + b) / 2 + 4, 670, 682, NEGRO); R(6, (a + b) / 2 - 4, (a + b) / 2 + 4, 696, 711, NEGRO); }
  });
  DO(8, 476, 687, 11, 12, 0xf1eee4);

  // bottom tier: DJ, turntable, boombox, sneaker
  R(2, 256, 554, 716, 797, 0xb8bd9a);
  for (let i = 0; i < 7; i++) R(3, 258 + i * 14, 268 + i * 14, 718, 760, i % 2 ? 0xc98f78 : 0xd8cfb0);
  Q(5, [[296, 768], [304, 716], [352, 712], [362, 762]], 0x232327);
  L(6, 310, 726, 256, 756, 0.3, 0x232327);
  L(7, 308, 722, 258, 750, 0.03, 0xe8e6de);
  L(7, 311, 729, 260, 757, 0.03, 0xe8e6de);
  for (let i = 0; i < 3; i++) L(7, 341 + i * 5, 724, 346 + i * 5, 760, 0.03, 0xe8e6de);
  DO(8, 334, 713, 16, 17, 0xc98f60);
  DO(10, 331, 697, 28, 11, 0xeceae2);
  R(12, 312, 352, 702, 708, 0x2a2a2e);
  R(12, 322, 346, 711, 717, NEGRO);
  DO(12, 354, 713, 6, 8, 0xe3b63c);
  Q(8, [[256, 797], [256, 772], [300, 768], [306, 797]], 0x5e6a5c);
  for (let i = 0; i < 4; i++) DO(9, 264 + i * 11, 784, 3, 3, 0xd9d2a8);
  Q(8, [[304, 797], [310, 764], [374, 762], [384, 797]], 0xc9b98c);
  DO(9, 342, 777, 27, 12, 0x2b2b30);
  DO(11, 342, 777, 9, 4, 0xd07a78);
  R(4, 362, 452, 722, 796, NEGRO);
  R(5, 364, 450, 724, 794, 0xb9bfc0);
  R(6, 368, 446, 728, 737, 0x6f797c);
  DO(6, 428, 766, 19, 24, 0x7e898c);
  DO(8, 428, 766, 11, 14, 0xd5d8d4);
  DO(10, 428, 766, 4, 5, NEGRO);
  DO(9, 384, 758, 12, 14, 0x8c9698);
  R(6, 398, 408, 744, 790, 0x59636a);
  for (let i = 0; i < 6; i++) R(3, 455 + i * 16, 467 + i * 16, 719, 768, i % 2 ? 0x8f9a55 : 0xc9bd62);
  Q(5, [[474, 780], [518, 742], [534, 704], [553, 704]], 0xc4545a);
  Q(5, [[474, 780], [518, 742], [553, 704], [553, 772]], 0xc4545a);
  Q(6, [[470, 794], [472, 779], [553, 762], [553, 780]], 0xeee6d8);
  Q(6, [[474, 781], [490, 766], [506, 772], [500, 776]], 0xeee6d8);
  for (let i = 0; i < 4; i++) L(7, 508 + i * 8, 752 - i * 11, 526 + i * 7, 758 - i * 11, 0.05, 0xf2ece0);
  DO(7, 540, 741, 7, 9, 0xeee6d8);
  // tier dividers and border
  R(16, 256, 554, 655.5, 657.5, NEGRO);
  R(4, 256, 554, 713.5, 716, NEGRO);

  // ---------- RIGHT SIDE ----------
  const S = 11.8;
  pano('der', 1.1, 21.3, 0, 0.6, S + 0.01, 'liso', GRIS);
  for (let i = 0; i < 6; i++) {
    const z = 1.9 + i * 3.2;
    ventana('der', z, z + 1.9, 3.4, 5.0, S, {vidrio: 0x2a3036, marco: GRIS, grosor: 0.12, saliente: 0.1, nx: 2});
    caja(S, S + 0.12, 0, 6.0, z + 2.4, z + 2.7, 'liso', 0x8c8d93);
    if (i === 1 || i === 4) ventana('der', z + 0.3, z + 1.5, 0.05, 2.25, S, {vidrio: 0x2a2624, marco: 0x3a3a3d, nx: 2});
    else ventana('der', z, z + 1.9, 0.8, 2.25, S, {vidrio: 0x2a3036, marco: 0x3a3a3d, nx: 3});
  }
  caja(S, 11.98, 2.45, 2.8, 1.4, 20.6, 'liso', 0xa83a38);
  caja(S, 11.9, 5.7, 6.0, 1.1, 21.3, 'liso', GRIS);

  // ---------- BACK ----------
  [0.8, 3.5].forEach(x => {
    ventana('fondo', x, x + 1.6, 3.0, 4.3, 24.2, {vidrio: 0x39434a, marco: GRIS, nx: 2});
  });
  ventana('fondo', 0.8, 2.4, 0.9, 2.2, 24.2, {vidrio: 0x39434a, marco: GRIS, nx: 2});
  ventana('fondo', 3.8, 4.8, 0.05, 2.2, 24.2, {vidrio: 0x2d3338, marco: 0x4a4a4d});
  [7.0, 9.5].forEach(x => {
    ventana('fondo', x, x + 1.6, 3.4, 4.8, 21.3, {vidrio: 0x39434a, marco: GRIS, nx: 2});
    ventana('fondo', x, x + 1.6, 0.9, 2.2, 21.3, {vidrio: 0x39434a, marco: GRIS, nx: 2});
  });

  // ---------- ROOF ITEMS ----------
  // satellite dish at the junction of both volumes
  caja(5.72, 5.78, 5.6, 6.6, 1.7, 1.76, 'metal', 0x4a4b4f);
  const d = [];
  for (let i = 0; i < 12; i++) {
    const t = i * Math.PI / 6;
    d.push([5.75 + 0.36 * Math.cos(t), 6.52 + 0.3 * Math.sin(t), 1.69 + 0.07 * Math.sin(t)]);
  }
  for (let i = 1; i < 11; i += 2) cuad(d[0], d[i], d[i + 1], d[Math.min(i + 2, 11)], 'metal', 0x55575c);
  caja(5.735, 5.765, 6.48, 6.51, 1.35, 1.72, 'metal', 0x3a3b3f);
  // low vent on the mural volume
  caja(8.9, 9.4, 6.0, 6.5, 1.5, 2.0, 'metal', 0x4a4b4f);
  caja(8.8, 9.5, 6.5, 6.56, 1.4, 2.1, 'metal', 0x2f3033);
  // skylights
  caja(2.0, 3.6, 5.6, 5.85, 6, 8, 'metal', 0x8a8c90);
  techo(2.1, 3.5, 6.1, 7.9, 5.87, 'vidrio', 0x6f8088);
  caja(8.2, 9.8, 6.0, 6.25, 10, 12, 'metal', 0x8a8c90);
  techo(8.3, 9.7, 10.1, 11.9, 6.27, 'vidrio', 0x6f8088);
}
