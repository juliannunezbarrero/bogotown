export const medidas = { ancho: 8.4, fondo: 19.6, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.4, D = 19.6, H = 8.2, R = 7.8;
  const blanco = 0xd6d5d1, negro = 0x292a2d, gris = 0x8d8c88;
  // photo pixels -> metres
  const X = px => Math.max(0.02, Math.min(8.38, (px - 35) / 52.4));
  const Y = py => Math.max(0, (755 - py) / 52.4);

  // ---------- massing ----------
  caja(0, W, 2.6, R, 0, D, 'concreto', blanco);
  caja(0, W, 0, 2.6, 0.5, D, 'concreto', 0xbdbbb5);
  // parapets and roof
  caja(0, W, R, H, 0, 0.2, 'concreto', blanco);
  caja(0, W, R, H, D - 0.2, D, 'concreto', blanco);
  caja(0, 0.2, R, H, 0.2, D - 0.2, 'concreto', 0xb5b3ad);
  caja(W - 0.2, W, R, H, 0.2, D - 0.2, 'concreto', 0xb5b3ad);
  techo(0.2, W - 0.2, 0.2, D - 0.2, R + 0.01, 'concreto', 0x77756f);
  caja(4.3, W, H, H + 0.05, 0, 0.25, 'metal', 0x9b9b98);
  // roof hatch and skylight
  caja(5.6, 7.4, R, 8.45, 12.5, 14.8, 'concreto', 0xaaa8a2);
  caja(1.6, 3.2, R, R + 0.25, 7, 9.5, 'metal', 0x85888a);
  techo(1.7, 3.1, 7.1, 9.4, R + 0.27, 'vidrio', 0x71858d);

  // ---------- mural box ----------
  const M = -0.3, MX = 4.42;
  caja(0, MX, 2.95, H + 0.03, M, 0, 'liso', negro);
  caja(0, 0.07, 2.95, H + 0.06, M - 0.05, 0, 'metal', 0x3a3b3d);
  caja(MX - 0.05, MX, 2.95, H + 0.06, M - 0.04, 0, 'metal', 0x37383a);
  caja(0, MX, H, H + 0.06, M - 0.04, 0, 'metal', 0x37383a);
  for (let i = 1; i < 6; i++) pano('frente', i * 0.73, i * 0.73 + 0.012, 3, H, M - 0.004, 'liso', 0x17181a);

  const q = (a, b, c, d, z, col) => cuad(
    [X(a[0]), Y(a[1]), z], [X(b[0]), Y(b[1]), z],
    [X(c[0]), Y(c[1]), z], [X(d[0]), Y(d[1]), z], 'liso', col);
  const elipse = (cx, cy, rx, ry, z, col) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const y0 = cy + ry * Math.sin(t0), y1 = cy + ry * Math.sin(t1);
      const w0 = Math.max(0.3, rx * Math.cos(t0)), w1 = Math.max(0.3, rx * Math.cos(t1));
      q([cx - w0, y0], [cx + w0, y0], [cx + w1, y1], [cx - w1, y1], z, col);
    }
  };
  // pointed leaf from base to tip
  const hoja = (x0, y0, x1, y1, w, z, col, nervio) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w, ny = dx / l * w, mx = x0 + dx * 0.45, my = y0 + dy * 0.45;
    q([x0, y0], [mx + nx, my + ny], [x1, y1], [mx - nx, my - ny], z, col);
    if (nervio) q([x0 - 0.6, y0], [x0 + 0.6, y0], [x1 + 0.2, y1], [x1 - 0.2, y1], z - 0.004, nervio);
  };
  const z1 = M - 0.01, z2 = M - 0.016, z3 = M - 0.022, z4 = M - 0.028, z5 = M - 0.034;

  // lettering
  const palabras = [
    ['Welcome', 102, 135, 345, 356, 0x55b5d8], ['Good Style', 140, 190, 339, 352, 0xb9c8d4],
    ['COOL', 104, 126, 359, 371, 0xe36a45], ['JAZZ', 158, 186, 357, 371, 0x4c7fd0],
    ['SALSA', 106, 134, 374, 385, 0x45b7a5], ['MEXICO', 152, 184, 378, 391, 0xe6e4dc],
    ['HIP-HOP', 170, 199, 364, 375, 0x6cc1df], ['REGGAE', 188, 213, 382, 393, 0xd75a4c],
    ['CARNAVAL', 214, 256, 383, 393, 0x58b6d8], ['COLOMBIA', 218, 258, 396, 406, 0xe0c24f],
    ['Rosarito', 90, 137, 394, 416, 0xf0eee8], ['House', 169, 205, 393, 410, 0xf0eee8],
    ['Vibes', 139, 165, 395, 406, 0x4da7d8], ['BLUE CLUB', 58, 88, 404, 417, 0xd9cf63],
    ['Musica', 56, 82, 420, 431, 0xb9d6dc], ['LOVE', 82, 104, 427, 443, 0xdc5b86],
    ['LOVE', 174, 198, 412, 424, 0x4dafe0], ['AFRO', 218, 242, 409, 419, 0xd77b9d],
    ['FUNK', 202, 229, 421, 433, 0x55b4df], ['Musica', 173, 206, 428, 441, 0xe5cf52],
    ['Salsa', 173, 202, 443, 455, 0xd94f68], ['VIDA', 206, 228, 440, 451, 0xe0a946],
    ['HOUSE', 64, 88, 456, 468, 0x4eb1d5], ['PERREO', 87, 113, 456, 469, 0xe05a58],
    ['QUE', 99, 119, 474, 487, 0xe9e5da], ['CARNAVAL', 170, 199, 474, 485, 0xe8e1d3],
    ['MIAMI', 88, 112, 491, 503, 0xd96a9b], ['CUMBIA', 169, 198, 490, 502, 0xdd617e],
    ['ROCK', 228, 256, 432, 443, 0x68b9ce], ['SOUL', 235, 258, 453, 464, 0xd0d5d3],
    ['PRIMAVERA', 239, 266, 548, 557, 0x8f77d0]
  ];
  for (const w of palabras) aviso('frente', X(w[1]), X(w[2]), Y(w[4]), Y(w[3]), z1, w[0], { fondo: negro, tinta: w[5] });

  // top fan leaves
  for (let i = 0; i < 9; i++) {
    const t = Math.PI * (1.0 + i / 8);
    hoja(226, 380, 226 + 29 * Math.cos(t), 380 + 37 * Math.sin(t), 2.6, z2, i % 2 ? 0x4c9fc4 : 0x79bdd4);
  }
  for (let i = 0; i < 6; i++) {
    hoja(76, 397 - i * 8, 54 + i * 2, 387 - i * 8, 3, z2, 0xc3c66b);
    hoja(76, 397 - i * 8, 97 - i * 2, 384 - i * 8, 3, z2, 0xb1b95b);
  }
  // shoulders, blouse
  q([112, 508], [176, 508], [216, 542], [72, 542], z1, 0xcf8590);
  q([72, 542], [216, 542], [210, 597], [78, 597], z1, 0x57a9a5);
  q([78, 520], [108, 510], [104, 550], [70, 552], z2, 0xdfa1ad);
  q([180, 510], [210, 524], [216, 552], [184, 548], z2, 0xe0c27c);
  // arms and hands
  q([56, 496], [76, 492], [78, 545], [60, 553], z2, 0x8c777b);
  q([203, 492], [230, 490], [240, 542], [214, 546], z2, 0x9a7c79);
  elipse(66, 487, 14, 15, z2, 0xa28c8d);
  elipse(217, 483, 14, 17, z2, 0xad8d85);
  for (let i = 0; i < 4; i++) {
    hoja(58 + i * 5, 486, 60 + i * 8, 454 + i * 3, 2.6, z3, 0xb39b99);
    hoja(224 - i * 5, 482, 222 - i * 8, 447 + i * 3, 2.6, z3, 0xba9a90);
  }
  q([57, 519], [77, 516], [77, 522], [58, 525], z3, 0x1c1a1d);
  q([207, 513], [234, 510], [235, 516], [208, 519], z3, 0x1c1a1d);
  // hair, neck, face
  elipse(143, 440, 36, 36, z2, 0x19171b);
  q([129, 475], [158, 475], [163, 512], [123, 512], z3, 0x9c716d);
  elipse(143, 449, 27, 41, z4, 0xb98b82);
  q([143, 412], [160, 424], [168, 455], [150, 484], z5, 0xa57872);
  q([118, 430], [130, 414], [156, 414], [168, 430], z5 - 0.004, 0x211d22);
  q([118, 447], [133, 452], [130, 462], [120, 460], z5, 0xde7893);
  q([155, 452], [168, 445], [166, 460], [157, 462], z5 - 0.004, 0xe3a34f);
  const zf = z5 - 0.008;
  q([122, 437], [137, 438], [137, 441], [122, 440], zf, 0x211b1d);
  q([149, 438], [165, 435], [165, 438], [149, 441], zf, 0x211b1d);
  hoja(122, 446, 138, 446, 3, zf, 0xe7e1d8);
  hoja(149, 446, 165, 444, 3, zf, 0xe7e1d8);
  elipse(130, 446, 2.3, 3, zf - 0.004, 0x241c1c);
  elipse(157, 445, 2.3, 3, zf - 0.004, 0x241c1c);
  q([142, 445], [145, 445], [149, 461], [139, 461], zf, 0xd1a092);
  hoja(131, 471, 156, 470, 5, zf, 0xc74866);
  q([134, 470.5], [153, 470], [153, 471], [134, 471.5], zf - 0.004, 0x70283b);
  // necklaces
  for (let k = 0; k < 3; k++) for (let i = 0; i < 12; i++) {
    const t = Math.PI * (i + 0.5) / 12, rx = 28 + k * 9, ry = 13 + k * 8;
    const cx = 143 - rx * Math.cos(t), cy = 507 + ry * Math.sin(t);
    const c = k === 2 ? 0x1a181b : [0xe6d5b1, 0xd45b4c, 0x47aaa8][(i + k) % 3];
    q([cx - 3, cy], [cx, cy - 4], [cx + 3, cy], [cx, cy + 4], z4, c);
  }
  // lower foliage
  const hojas = [
    [62, 597, 40, 538, 9, 0xa87840], [64, 597, 78, 543, 7, 0x8a693e],
    [105, 597, 84, 568, 8, 0x4b91bd], [106, 597, 104, 540, 9, 0x5aa5cf],
    [108, 597, 130, 562, 8, 0x397ba9], [134, 597, 128, 556, 7, 0xe3b48a],
    [160, 597, 138, 563, 8, 0xbf3e42], [166, 597, 164, 556, 8, 0xd4494a],
    [172, 597, 192, 563, 8, 0xb93940], [198, 597, 192, 548, 7, 0x4d8b5b],
    [203, 597, 215, 552, 7, 0x3d7550], [226, 597, 211, 556, 8, 0xb98146],
    [230, 597, 238, 541, 9, 0xa9763f], [236, 597, 257, 565, 7, 0x8d6337]
  ];
  for (const h of hojas) hoja(h[0], h[1], h[2], h[3], h[4], z4, h[5], 0xe2cfa7);

  // letting banner
  const zb = M - 0.06;
  caja(X(134), X(216), Y(568), Y(528), zb, M, 'liso', 0xf1f0ee);
  aviso('frente', X(134), X(216), Y(542), Y(528), zb - 0.006, 'DISPONIBLE', { fondo: 0x51358b, tinta: 0xffffff });
  aviso('frente', X(134), X(216), Y(553), Y(542), zb - 0.006, 'INMOBILIARE', { fondo: 0xf4f3f1, tinta: 0x3c3548 });
  aviso('frente', X(134), X(216), Y(568), Y(553), zb - 0.006, '3204740120', { fondo: 0x25232b, tinta: 0xffffff });

  // floodlights above the mural
  caja(0.95, 1.0, H, 8.45, M, M + 0.05, 'metal', 0x27282a);
  caja(1.65, 1.7, H, 8.45, M, M + 0.05, 'metal', 0x27282a);
  caja(0.85, 1.8, 8.4, 8.45, M, M + 0.05, 'metal', 0x27282a);
  caja(0.85, 1.1, 8.35, 8.5, M - 0.25, M + 0.02, 'metal', 0x303134);
  caja(1.55, 1.8, 8.35, 8.5, M - 0.25, M + 0.02, 'metal', 0x303134);

  // ---------- white facade ----------
  const osc = 0x343c41, marco = 0x292b2d;
  // third floor ribbon: uneven panes
  const cortes = [4.45, 5.3, 6.78, 7.6, 8.1];
  for (let i = 0; i < 4; i++)
    ventana('frente', cortes[i], cortes[i + 1], 5.88, 7.28, 0, { vidrio: osc, marco, grosor: 0.045, saliente: 0.05 });
  caja(4.42, 8.15, 5.8, 5.88, -0.09, 0, 'concreto', 0xc5c4bf);
  // second floor pair
  ventana('frente', 4.57, 6.1, 4.0, 5.02, 0, { vidrio: osc, marco, grosor: 0.05, nx: 2 });
  ventana('frente', 6.85, 8.32, 4.0, 5.02, 0, { vidrio: osc, marco, grosor: 0.05, nx: 2 });
  caja(4.52, 6.15, 3.93, 4.0, -0.08, 0, 'concreto', 0xc5c4bf);
  caja(6.8, 8.37, 3.93, 4.0, -0.08, 0, 'concreto', 0xc5c4bf);
  // cladding joints
  for (const y of [3.45, 5.4, 7.55]) pano('frente', MX, W, y, y + 0.018, -0.005, 'liso', 0xaaa9a5);
  for (const x of [5.3, 6.45, 7.6]) {
    pano('frente', x, x + 0.015, 7.3, H, -0.005, 'liso', 0xb0afaa);
    pano('frente', x, x + 0.015, 5.03, 5.79, -0.005, 'liso', 0xb0afaa);
    pano('frente', x, x + 0.015, 2.65, 3.92, -0.005, 'liso', 0xb0afaa);
  }
  // peeling paint
  for (let i = 0; i < 46; i++) {
    const banda = i % 3;
    const x = 4.55 + ((i * 0.618034) % 1) * 3.6;
    const y = banda === 0 ? 7.42 + ((i * 0.371) % 1) * 0.62
      : banda === 1 ? 5.12 + ((i * 0.457) % 1) * 0.55 : 3.08 + ((i * 0.293) % 1) * 0.7;
    const a = 0.04 + ((i * 0.733) % 1) * 0.11, b = 0.03 + ((i * 0.547) % 1) * 0.07;
    cuad([x - a, y, -0.009], [x - a * 0.2, y - b, -0.009], [x + a, y + b * 0.2, -0.009], [x + a * 0.1, y + b, -0.009],
      'liso', i % 4 === 0 ? 0x65645f : i % 2 ? 0xaaa8a1 : gris);
  }

  // ---------- canopy ----------
  caja(0, 6.25, 2.66, 2.96, -1.0, 0.02, 'metal', 0x2c2d30);
  caja(0, 6.25, 2.92, 2.98, -1.04, -0.98, 'metal', 0x45464a);

  // ---------- ground floor ----------
  // green wall
  caja(0, 3.55, 0, 2.66, 0, 0.5, 'liso', 0x1c2a17);
  const verdes = [0x263d1c, 0x34502a, 0x1e3218, 0x456236, 0x2c4724];
  for (let j = 0; j < 17; j++) for (let i = 0; i < 24; i++) {
    const k = j * 24 + i;
    const x = 0.12 + i * 0.144 + ((k * 0.618) % 1) * 0.06;
    const y = 0.13 + j * 0.148 + ((k * 0.414) % 1) * 0.06;
    const s = 0.075 + ((k * 0.732) % 1) * 0.035, d = 0.03 + ((k * 0.271) % 1) * 0.08;
    cuad([x - s, y, -0.005], [x, y - s, -d], [x + s, y + 0.02, -0.01], [x, y + s, -0.005], 'liso', verdes[(k * 7 + j) % 5]);
  }
  // yellow entrance
  caja(3.55, 4.5, 0, 0.1, 0.1, 0.5, 'concreto', 0x55534f);
  caja(3.55, 4.5, 0.1, 2.6, 0.3, 0.5, 'liso', 0xc99a1c);
  caja(3.68, 4.4, 0.12, 2.3, 0.26, 0.3, 'metal', 0xe0ae22);
  pano('frente', 3.68, 4.4, 2.3, 2.33, 0.29, 'liso', 0x7d6012);
  pano('frente', 3.9, 4.03, 1.3, 1.5, 0.25, 'liso', 0x292822);
  pano('frente', 4.1, 4.23, 1.3, 1.5, 0.25, 'liso', 0x292822);
  pano('frente', 3.92, 4.2, 1.58, 1.82, 0.25, 'liso', 0xe2d6a1);
  caja(4.31, 4.35, 1.0, 1.25, 0.2, 0.26, 'metal', 0x303030);
  // store window
  caja(4.5, 5.62, 0, 0.12, 0.2, 0.5, 'concreto', 0x4b4946);
  ventana('frente', 4.52, 5.6, 0.12, 1.18, 0.4, { vidrio: 0x778187, marco: 0x4b4138, grosor: 0.05 });
  ventana('frente', 4.52, 5.6, 1.2, 2.58, 0.4, { vidrio: 0x3c4847, marco: 0x4b4138, grosor: 0.05 });
  aviso('frente', 4.88, 5.5, 2.15, 2.38, 0.33, 'STORE', { fondo: 0x303a39, tinta: 0xe8e8e2 });
  // timber pier
  caja(5.6, 5.9, 0, 2.66, 0, 0.5, 'liso', 0x574638);
  for (let i = 0; i < 16; i++) pano('frente', 5.6, 5.9, 0.12 + i * 0.16, 0.135 + i * 0.16, -0.005, 'liso', 0x33291f);
  // shutter bay
  caja(5.9, W, 2.2, 2.62, 0, 0.5, 'concreto', 0xd2d1cc);
  caja(5.9, W, 2.16, 2.24, -0.05, 0.1, 'metal', 0x777a7a);
  caja(8.3, W, 0, 2.2, 0, 0.5, 'concreto', 0xc4c3be);
  pano('frente', 5.9, 8.3, 0.45, 2.2, 0.3, 'vidrio', 0x303a3b);
  pano('frente', 5.98, 6.3, 1.42, 2.05, 0.285, 'liso', 0xb7c832);
  pano('frente', 6.3, 6.85, 1.42, 2.05, 0.285, 'liso', 0xd9ddd2);
  caja(5.9, 8.3, 0, 0.48, 0.12, 0.5, 'metal', 0xb8babb);
  for (let i = 0; i < 5; i++) caja(5.9, 8.3, 0.05 + i * 0.09, 0.08 + i * 0.09, 0.09, 0.12, 'metal', 0x8d9091);
  for (let i = 0; i < 18; i++) caja(5.9, 8.3, 0.52 + i * 0.093, 0.55 + i * 0.093, 0.1, 0.14, 'metal', 0xb5b8b8);
  for (let i = 0; i <= 12; i++) caja(5.9 + i * 0.198, 5.922 + i * 0.198, 0.45, 2.2, 0.11, 0.15, 'metal', 0x9da1a2);

  // ---------- party walls and rear ----------
  for (const y of [2.75, 5.3]) {
    pano('izq', 0.02, D, y, y + 0.12, -0 + 0.0, 'concreto', 0xa3a19b);
    pano('der', 0.02, D, y, y + 0.12, W, 'concreto', 0xa3a19b);
  }
  for (const y of [3.75, 6.25]) rejilla(0.7, 7.7, y, y + 1.2, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, D, { vidrio: 0x46525a, marco: 0x55585a, nx: 2, saliente: 0 });
  }, { margenX: 0.3, margenY: 0 });
  pano('fondo', 1.0, 2.0, 0, 2.15, D, 'metal', 0x55585a);
  ventana('fondo', 3.4, 7.2, 1.0, 2.2, D, { vidrio: 0x46525a, marco: 0x55585a, nx: 3, saliente: 0 });
}
