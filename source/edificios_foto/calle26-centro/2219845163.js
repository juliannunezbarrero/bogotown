export const medidas = { ancho: 13.0, fondo: 14.1, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const YEL = 0xe9a01f, GRN = 0x12704a, WHT = 0xc9c8ce, PUR = 0x443f86, CON = 0x8d887f;
  // Facade layout helpers: photo pixels -> metres
  const X = (px) => Math.min(13, Math.max(0, (px - 173) / 66.5));
  const Y = (py) => (838 - py) / 66.5;
  const R = (x0, x1, yTop, yBot, p, c) => pano('frente', X(x0), X(x1), Y(yBot), Y(yTop), p, 'liso', c);
  const Q = (a, b, c, d, p, col) => cuad(
    [X(a[0]), Y(a[1]), p], [X(b[0]), Y(b[1]), p], [X(c[0]), Y(c[1]), p], [X(d[0]), Y(d[1]), p], 'liso', col);

  // ---------- Volumes ----------
  caja(0, 13, 0, 3.9, 0, 0.4, 'liso', YEL);
  caja(0, 13, 3.9, 4.4, -0.06, 0.4, 'concreto', CON);
  caja(0, 10.7, 0, 8.1, 0.4, 14.0, 'ladrillo', 0x8f4a38);
  caja(10.7, 13, 0, 10.0, 0.4, 14.0, 'ladrillo', 0x8f4a38);
  caja(9.1, 10.7, 8.1, 9.0, 0.4, 6, 'liso', 0x6b3440);
  caja(9.1, 10.7, 9.0, 9.08, 0.4, 6, 'concreto', 0x5d5a55);
  caja(0, 1.7, 8.1, 9.0, 0.4, 3.2, 'concreto', 0x857b6c);
  caja(1.7, 9.1, 8.1, 8.2, 0.36, 0.6, 'concreto', 0x6a675f);
  caja(10.7, 13, 10.0, 10.1, 0.36, 0.65, 'concreto', 0x5a5d50);
  caja(10.7, 13, 10.0, 10.1, 13.75, 14.0, 'concreto', 0x5a5d50);
  techo(0, 10.7, 3.2, 14.0, 8.12, 'concreto', 0x77746e);
  techo(10.7, 13, 0.65, 13.75, 10.02, 'concreto', 0x77746e);

  // Curved light roof behind the mural wall
  const n = 10, ax0 = 2.7, ax1 = 9.05, zA = 0.9, zB = 13.4;
  const arc = (i) => [ax0 + (ax1 - ax0) * i / n, 8.1 + 1.05 * Math.sin(Math.PI * i / n)];
  for (let i = 0; i < n; i++) {
    const a = arc(i), b = arc(i + 1);
    cuad([a[0], a[1], zA], [b[0], b[1], zA], [b[0], b[1], zB], [a[0], a[1], zB], 'liso', 0xcfccc2);
    for (const z of [zA, zB]) {
      cuad([a[0], 8.1, z], [b[0], 8.1, z], [b[0], b[1], z], [a[0], a[1], z], 'liso', 0xb9b6ac);
    }
  }

  // Water tank
  const tx = 0.56, tz = 1.4, N = 12;
  const ring = (i, r, y) => [tx + r * Math.cos(2 * Math.PI * i / N), y, tz + r * Math.sin(2 * Math.PI * i / N)];
  for (let i = 0; i < N; i++) {
    cuad(ring(i, 0.43, 9.0), ring(i + 1, 0.43, 9.0), ring(i + 1, 0.5, 9.65), ring(i, 0.5, 9.65), 'liso', 0x25272a);
    cuad(ring(i, 0.53, 9.65), ring(i + 1, 0.53, 9.65), ring(i + 1, 0.53, 9.74), ring(i, 0.53, 9.74), 'liso', 0x1b1d20);
    cuad(ring(i, 0.53, 9.74), ring(i + 1, 0.53, 9.74), ring(i + 1, 0.1, 9.82), ring(i, 0.1, 9.82), 'liso', 0x2d2f33);
  }
  // Satellite dish and aerial
  caja(1.5, 1.55, 9.0, 9.4, 0.8, 0.85, 'metal', 0x55585a);
  cuad([1.45, 9.1, 0.8], [1.8, 9.2, 0.7], [1.9, 9.45, 0.85], [1.52, 9.35, 0.95], 'metal', 0xb9b9b4);
  caja(9.75, 9.79, 9.05, 9.85, 1.0, 1.04, 'metal', 0x606468);
  for (let i = 0; i < 3; i++) {
    caja(9.4, 10.1, 9.45 + i * 0.16, 9.47 + i * 0.16, 1.0, 1.03, 'metal', 0x606468);
  }

  // ---------- Upper murals ----------
  pano('frente', 0, 10.7, 4.4, 8.1, 0.39, 'liso', PUR);
  pano('frente', 10.7, 13, 4.4, 10.0, 0.39, 'liso', 0x3b3f88);
  // JCA lettering
  Q([173, 288], [300, 288], [312, 416], [173, 416], 0.38, 0xc5cad6);
  Q([290, 325], [352, 325], [362, 408], [285, 412], 0.38, 0xc5cad6);
  Q([180, 291], [220, 291], [222, 406], [180, 408], 0.37, 0x17222e);
  Q([173, 366], [190, 366], [190, 408], [173, 400], 0.37, 0x17222e);
  Q([187, 297], [214, 297], [215, 398], [186, 400], 0.36, 0x78afbd);
  Q([173, 374], [188, 374], [188, 400], [173, 393], 0.36, 0x78afbd);
  Q([232, 292], [304, 292], [298, 408], [224, 408], 0.37, 0x17222e);
  Q([240, 298], [262, 298], [254, 401], [231, 401], 0.36, 0x78afbd);
  Q([262, 298], [298, 298], [296, 326], [260, 326], 0.36, 0x78afbd);
  Q([256, 373], [292, 373], [290, 401], [254, 401], 0.36, 0x78afbd);
  Q([314, 332], [326, 332], [308, 402], [295, 402], 0.36, 0x17303c);
  Q([318, 332], [330, 332], [349, 402], [336, 402], 0.36, 0x17303c);
  Q([298, 368], [350, 368], [350, 379], [298, 379], 0.35, 0x17303c);
  // Grey wildstyle tag
  R(173, 235, 510, 545, 0.38, 0x4c8790);
  Q([200, 505], [240, 505], [232, 545], [205, 545], 0.37, 0x80568f);
  Q([173, 432], [290, 440], [302, 500], [173, 512], 0.375, 0x343947);
  for (let i = 0; i < 6; i++) {
    const a = 176 + i * 19, d = (i % 2) * 12;
    Q([a, 432 + d], [a + 15, 440 - d / 2], [a + 23, 494 + d / 2], [a + 7, 506 - d], 0.36, i % 2 ? 0x879596 : 0xa0acab);
    Q([a + 2, 462 + d], [a + 26, 452 + d], [a + 26, 459 + d], [a + 2, 470 + d], 0.35, 0x454e58);
  }
  aviso('frente', X(306), X(446), Y(524), Y(430), 0.37, 'ARU', { fondo: PUR, tinta: 0xd6d6df });
  // Pale blue lettering behind the tree
  for (let i = 0; i < 6; i++) {
    const a = 462 + i * 49, d = (i % 2) * 9;
    Q([a, 428 + d], [a + 42, 420 + d], [a + 45, 496 - d], [a + 3, 502 - d], 0.375, 0x26355f);
    Q([a + 5, 434 + d], [a + 37, 427 + d], [a + 39, 490 - d], [a + 8, 495 - d], 0.365, 0x7ba6b8);
    Q([a + 17, 452], [a + 27, 450], [a + 28, 473], [a + 18, 475], 0.355, 0x26355f);
  }
  // Right mural: teal haze, parrot, grey letters
  Q([925, 205], [1037, 180], [1037, 325], [955, 330], 0.38, 0x2b6590);
  Q([965, 225], [1037, 195], [1037, 310], [985, 305], 0.37, 0x297f94);
  Q([1000, 235], [1037, 215], [1037, 285], [1010, 280], 0.36, 0x3c99a4);
  Q([885, 400], [1000, 370], [1000, 410], [885, 430], 0.38, 0x5a479b);
  Q([1003, 338], [1037, 324], [1037, 404], [1000, 404], 0.35, 0x86504a);
  Q([984, 362], [1002, 349], [1014, 378], [990, 406], 0.34, 0xc9bdb4);
  Q([1017, 362], [1037, 352], [1037, 397], [1022, 393], 0.34, 0xd4d2cc);
  R(1030, 1037, 366, 377, 0.33, 0x1c1c20);
  Q([895, 410], [1037, 398], [1037, 523], [890, 523], 0.35, 0x39434f);
  for (let i = 0; i < 4; i++) {
    const a = 897 + i * 35, d = (i % 2) * 7;
    Q([a, 415 + d], [a + 29, 405 + d], [a + 31, 455], [a + 3, 462], 0.34, 0xa9b1b9);
    Q([a + 2, 468], [a + 31, 461], [a + 30, 512 - d], [a, 518 - d], 0.34, 0x98a2ad);
    Q([a + 10, 432], [a + 21, 429], [a + 21, 436], [a + 10, 440], 0.33, 0x39434f);
    Q([a + 10, 486], [a + 22, 482], [a + 22, 489], [a + 10, 494], 0.33, 0x39434f);
  }
  // Panel joints
  for (let i = 1; i < 6; i++) pano('frente', 0, 10.7, 4.4 + i * 0.62, 4.412 + i * 0.62, 0.32, 'liso', 0x2c2b58);
  for (let i = 1; i < 9; i++) pano('frente', 10.7, 13, 4.4 + i * 0.62, 4.412 + i * 0.62, 0.32, 'liso', 0x292e60);

  // ---------- Yellow street wall ----------
  // Openwork blocks: dark recess openings in a checkerboard
  const lattice = (x0, x1, yT, yB, solid) => {
    const a0 = X(x0), a1 = X(x1), b0 = Y(yB), b1 = Y(yT);
    const nx = Math.max(1, Math.round((a1 - a0) / 0.085)), ny = Math.round((b1 - b0) / 0.09);
    const w = (a1 - a0) / nx, h = (b1 - b0) / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      if ((i + j) % 2) continue;
      const u = a0 + i * w, v = b0 + j * h;
      const px = 173 + (u + w / 2) * 66.5, py = 838 - (v + h / 2) * 66.5;
      if (solid(px, py)) continue;
      pano('frente', u, u + w, v + h * 0.17, v + h * 0.83, -0.04, 'vidrio', 0x1d1a16);
    }
  };
  const inside = (x, y, r) => x > r[0] && x < r[1] && y > r[2] && y < r[3];

  // Green edges beside the columns
  R(226, 237, 584, 838, -0.02, GRN);
  R(262, 272, 578, 838, -0.02, GRN);
  R(498, 507, 578, 688, -0.02, GRN);
  R(498, 507, 710, 836, -0.02, GRN);
  R(535, 543, 578, 653, -0.02, GRN);
  R(535, 543, 738, 836, -0.02, GRN);
  R(776, 787, 578, 653, -0.02, GRN);
  R(784, 796, 738, 836, -0.02, GRN);
  R(817, 828, 578, 836, -0.02, GRN);

  // Bay 0: tail of the first letter panel
  lattice(173, 197, 623, 783, () => false);

  // Bay 1: letter C
  R(330, 437, 648, 755, -0.02, GRN);
  R(437, 507, 681, 717, -0.02, GRN);
  R(339, 428, 657, 746, -0.03, WHT);
  R(428, 507, 689, 709, -0.03, WHT);
  lattice(290, 470, 615, 780, (x, y) =>
    (inside(x, y, [328, 439, 646, 757]) && !inside(x, y, [339, 428, 657, 746])) ||
    inside(x, y, [428, 507, 679, 719]));

  // Bay 2: letter I formed between two white notches
  R(535, 624, 645, 746, -0.02, GRN);
  R(692, 796, 645, 746, -0.02, GRN);
  R(535, 615, 654, 737, -0.03, WHT);
  R(701, 796, 654, 737, -0.03, WHT);
  lattice(570, 757, 608, 777, (x, y) =>
    (inside(x, y, [535, 626, 643, 748]) && !inside(x, y, [535, 615, 654, 737])) ||
    (inside(x, y, [690, 796, 643, 748]) && !inside(x, y, [701, 796, 654, 737])));

  // Bay 3: letter D with chamfered corners
  R(903, 985, 638, 745, -0.02, GRN);
  Q([985, 638], [1024, 675], [1024, 706], [985, 745], -0.02, GRN);
  R(912, 981, 647, 736, -0.03, WHT);
  Q([981, 647], [1015, 679], [1015, 702], [981, 736], -0.03, WHT);
  const dShape = (x, y, l, r, t, b, k) => {
    if (x < l || x > r || y < t || y > b) return false;
    const c = Math.max(0, x - k) * 0.95;
    return y > t + c && y < b - c;
  };
  lattice(853, 1037, 605, 770, (x, y) =>
    dShape(x, y, 901, 1026, 636, 747, 985) && !dShape(x, y, 912, 1015, 647, 736, 981));

  // Columns with bevelled faces and concrete heads
  for (const c of [1.18, 5.22, 9.49]) {
    caja(c - 0.2, c + 0.2, 0, 3.9, -0.09, 0, 'liso', 0xb7b4b4);
    caja(c - 0.12, c + 0.12, 0, 3.9, -0.16, -0.09, 'liso', 0xc3c0c0);
    caja(c - 0.19, c + 0.19, 3.9, 4.58, -0.14, 0.3, 'concreto', 0x77736a);
  }
  // Soiled base, interrupted by the columns
  for (const s of [[0, 0.98], [1.38, 5.02], [5.42, 9.29], [9.69, 13]]) {
    pano('frente', s[0], s[1], 0, 0.07, -0.045, 'liso', 0x5e5139);
  }

  // ---------- Back (inferred) ----------
  for (let f = 0; f < 2; f++) {
    rejilla(0.6, 10.2, 1.1 + f * 3.6, 2.7 + f * 3.6, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.4, a1 - 0.4, y0, y1, 14.0, { vidrio: 0x44525a, marco: 0x8a8a86, nx: 3, ny: 1 });
    });
  }
  pano('fondo', 0, 13, 3.75, 3.95, 14.02, 'concreto', CON);
}
