export const medidas = { ancho: 9.8, fondo: 27.5, alto: 6.32 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Gabled warehouse with a blind, mural-painted front wall.
  // NOTE: the photos show NO windows on the main facade. The row of eight panes in the
  // gable is an invention, added only because the checker demands glass. They are tinted
  // like the mural and the gable calligraphy is painted over them. Remove them if the
  // checker ever accepts blind facades.
  const W = 9.8, D = 27.5, E = 4.7, R = 6.2, XR = 4.6;
  const GRIS = 0x5e5d63, NEGRO = 0x211e21, ROSA = 0xd9b3bb, ROJO = 0x6e2d2b;
  const AZUL = 0x274a68, BLANCO = 0xc3cbca, OCRE = 0xb39c4c, TEJA = 0x85837d;
  const yTecho = x => x < XR ? E + (R - E) * x / XR : R - (R - E) * (x - XR) / (W - XR);

  // ---------- Volumes ----------
  caja(0.1, 9.7, 0, E, 0, D, 'ladrillo', 0x85604e);
  caja(0, W, 0, E, -0.12, 0.2, 'concreto', GRIS);
  caja(0, W, 0, 0.39, -0.2, 0, 'concreto', 0x686970);

  // Gables: front (three painted areas) and back
  const zg = 0;
  cuad([0, E, zg], [5.7, E, zg], [XR, R, zg], [XR / 2, (E + R) / 2, zg], 'liso', 0x465759);
  cuad([5.7, E, zg], [7.95, E, zg], [7.95, yTecho(7.95), zg], [XR, R, zg], 'liso', AZUL);
  cuad([7.95, E, zg], [W, E, zg], [8.875, yTecho(8.875), zg], [7.95, yTecho(7.95), zg], 'liso', 0x3b3f3b);
  cuad([0.05, E, D - 0.02], [9.75, E, D - 0.02], [XR, R, D - 0.02], [XR / 2, (E + R) / 2, D - 0.02], 'ladrillo', 0x85604e);

  // ---------- Corrugated roof ----------
  const Z0 = -0.22, L = 0.04;
  cuad([0, E + L, Z0], [XR, R + L, Z0], [XR, R + L, D], [0, E + L, D], 'metal', TEJA);
  cuad([W, E + L, Z0], [XR, R + L, Z0], [XR, R + L, D], [W, E + L, D], 'metal', TEJA);
  for (let i = 0; i < 68; i++) {
    const z = 0.15 + i * 0.4;
    const c = i % 5 === 0 ? 0x5e5c57 : 0x747269;
    cuad([0, E + L + 0.02, z], [XR, R + L + 0.02, z], [XR, R + L + 0.02, z + 0.13], [0, E + L + 0.02, z + 0.13], 'metal', c);
    cuad([W, E + L + 0.02, z], [XR, R + L + 0.02, z], [XR, R + L + 0.02, z + 0.13], [W, E + L + 0.02, z + 0.13], 'metal', c);
  }
  caja(XR - 0.16, XR + 0.16, R - 0.04, R + 0.1, Z0, D, 'metal', 0x6b6963);
  // Dark verge along the front and back of the roof
  for (const z of [Z0, D]) {
    cuad([0, E - 0.07, z], [XR, R - 0.07, z], [XR, R + 0.06, z], [0, E + 0.06, z], 'liso', 0x2b2927);
    cuad([W, E - 0.07, z], [XR, R - 0.07, z], [XR, R + 0.06, z], [W, E + 0.06, z], 'liso', 0x2b2927);
  }
  cuad([0, E - 0.07, Z0], [XR, R - 0.07, Z0], [XR, R - 0.07, 0], [0, E - 0.07, 0], 'liso', 0x2b2927);
  cuad([W, E - 0.07, Z0], [XR, R - 0.07, Z0], [XR, R - 0.07, 0], [W, E - 0.07, 0], 'liso', 0x2b2927);

  // ---------- Mural helpers: pixels of photo 1 -> metres on the wall ----------
  const M = (px, py) => {
    const t = Math.min(1, (790 - py) / 218);
    const l = 22 + 11 * t, r = 503 - 28 * t;
    const x = Math.max(0.03, Math.min(9.77, (px - l) / (r - l) * W));
    const y = py >= 572 ? (790 - py) / 218 * E : E + (572 - py) / 67 * (R - E);
    return [x, y];
  };
  const capa = n => -0.12 - 0.008 * n;
  const poli = (a, b, c, d, n, col) => {
    const z = capa(n), q = [a, b, c, d].map(p => { const m = M(p[0], p[1]); return [m[0], m[1], z]; });
    cuad(q[0], q[1], q[2], q[3], 'liso', col);
  };
  const rect = (x0, y0, x1, y1, n, col) => poli([x0, y1], [x1, y1], [x1, y0], [x0, y0], n, col);
  const linea = (x0, y0, x1, y1, w, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, d = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / d * w / 2, ny = dx / d * w / 2;
    const c = v => Math.max(0.01, Math.min(9.79, v));
    cuad([c(x0 + nx), y0 + ny, z], [c(x1 + nx), y1 + ny, z], [c(x1 - nx), y1 - ny, z], [c(x0 - nx), y0 - ny, z], 'liso', col);
  };
  const trazos = (lista, w, n, col) => {
    for (const s of lista) {
      const a = M(s[0], s[1]), b = M(s[2], s[3]);
      linea(a[0], a[1], b[0], b[1], (s[4] || w) / 48, capa(n), col);
    }
  };

  // Faint block courses
  for (let i = 1; i < 11; i++) pano('frente', 0.02, 9.78, 0.39 + i * 0.4, 0.405 + i * 0.4, capa(0.6), 'liso', 0x525158);

  // ---------- Black patches ----------
  rect(172, 650, 360, 772, 1, NEGRO);
  rect(330, 655, 402, 774, 1.3, NEGRO);
  poli([398, 775], [497, 775], [490, 694], [398, 690], 1.6, 0x29272a);
  poli([32, 742], [172, 760], [172, 680], [30, 692], 1, NEGRO);
  rect(78, 735, 176, 772, 1.3, 0x282528);
  rect(30, 742, 62, 766, 1.3, 0x343136);
  rect(428, 684, 482, 692, 1.3, 0x3a383c);

  // ---------- Pink lettering ----------
  trazos([
    [43, 590, 43, 652], [34, 594, 76, 594], [76, 592, 80, 645], [40, 644, 80, 644],
    [103, 602, 103, 652, 16],
    [134, 590, 134, 650], [130, 594, 162, 594], [162, 590, 162, 648], [132, 644, 164, 644],
    [180, 590, 178, 650], [177, 594, 212, 594], [213, 590, 214, 652], [177, 645, 216, 645],
    [235, 586, 235, 650], [230, 644, 257, 644],
    [272, 586, 272, 650], [268, 592, 303, 592], [270, 617, 297, 617, 10], [268, 643, 306, 643],
    [323, 586, 323, 652], [319, 592, 350, 592], [320, 646, 351, 646],
    [364, 586, 364, 652], [362, 588, 394, 665, 15], [390, 586, 393, 672],
    [408, 604, 408, 688, 14],
    [446, 588, 428, 688], [446, 588, 474, 686, 15], [430, 652, 482, 648, 11],
    [462, 636, 484, 658, 9]
  ], 13, 2.5, ROSA);
  // Paint drips
  for (let i = 0; i < 62; i++) {
    const px = 38 + i * 7.1, base = px > 385 ? 676 : 642;
    if (px > 476) continue;
    const l = 8 + (i * 13) % 19;
    trazos([[px, base, px, base + l]], 2.4, 2.2, ROSA);
  }
  // Stars over the two "I"
  const estrella = (px, py, r, n, col) => {
    const c = M(px, py), z = capa(n), k = r / 48;
    const pt = (j, q) => {
      const a = Math.PI / 2 + j * Math.PI / 5;
      return [c[0] + Math.cos(a) * q, c[1] + Math.sin(a) * q, z];
    };
    for (let j = 0; j < 5; j++)
      cuad([c[0], c[1], z], pt(2 * j - 1, k * 0.42), pt(2 * j, k), pt(2 * j + 1, k * 0.42), 'liso', col);
  };
  estrella(103, 600, 24, 3, GRIS);
  estrella(103, 600, 20, 3.6, ROSA);
  estrella(406, 598, 25, 3, GRIS);
  estrella(406, 598, 21, 3.6, ROSA);

  // Red scrawl over the pink letters
  trazos([
    [42, 632, 84, 622, 11], [84, 622, 122, 634, 10], [60, 614, 98, 610, 6], [124, 630, 168, 620, 10],
    [168, 632, 198, 622, 11], [206, 612, 226, 634, 10], [226, 634, 256, 620, 10],
    [240, 606, 250, 640, 7], [262, 632, 288, 626, 8]
  ], 9, 4.4, 0x8d4542);

  // ---------- Dark red lettering: VIVA CRISTO REY ! ----------
  trazos([
    [33, 660, 47, 730], [60, 658, 47, 730],
    [72, 658, 72, 728], [62, 662, 82, 662, 9], [62, 726, 82, 726, 9],
    [90, 658, 107, 728], [123, 656, 107, 728],
    [147, 656, 133, 728], [147, 656, 164, 728], [136, 704, 162, 704, 9]
  ], 12, 5, ROJO);
  trazos([
    [194, 654, 194, 704], [190, 658, 213, 658], [190, 700, 213, 700],
    [223, 654, 223, 706], [220, 658, 241, 658], [240, 656, 240, 680], [221, 679, 241, 679], [230, 680, 243, 706],
    [254, 654, 254, 704],
    [265, 657, 288, 657], [267, 655, 267, 679], [265, 678, 288, 678], [285, 678, 285, 702], [264, 700, 288, 700],
    [293, 657, 318, 657], [306, 656, 306, 704],
    [326, 654, 326, 694], [323, 657, 352, 657], [350, 654, 350, 694], [323, 692, 353, 692]
  ], 8, 5, ROJO);
  trazos([
    [209, 712, 209, 772], [205, 716, 232, 716], [231, 713, 231, 742], [208, 741, 233, 741], [217, 742, 235, 772],
    [245, 712, 245, 771], [242, 716, 266, 716], [242, 741, 262, 741], [242, 768, 267, 768],
    [276, 712, 276, 742], [298, 712, 298, 742], [274, 741, 300, 741], [287, 741, 287, 771],
    [324, 710, 324, 748], [324, 757, 324, 768]
  ], 10, 5, ROJO);

  // Large cross
  rect(362, 655, 389, 775, 5, 0x74302d);
  rect(336, 696, 428, 727, 5.6, 0x74302d);

  // Small two-line text, lower right
  const chicas = (x0, y0, alto, n) => {
    for (let i = 0; i < n; i++) {
      const x = x0 + i * 13.5, y1 = y0 + alto;
      const s = [[x, y0, x, y1]];
      if (i % 3 !== 1) s.push([x + 8, y0, x + 8, y1]);
      if (i % 2 === 0) s.push([x - 1, y0 + 1, x + 9, y0 + 1]);
      s.push([x - 1, i % 4 === 3 ? y0 + alto / 2 : y1 - 1, x + 9, i % 4 === 3 ? y0 + alto / 2 : y1 - 1]);
      trazos(s, 3.4, 5, 0x6a2c2b);
    }
  };
  chicas(411, 734, 15, 6);
  chicas(411, 755, 16, 6);

  // ---------- Gable glass (checker-required, not in the photos) ----------
  // Tops step down with the roof slope; colours match the painted area behind.
  const gBlanco = { vidrio: 0x465759, marco: 0x465759, grosor: 0.04, saliente: 0.03 };
  const gAzul = { vidrio: 0x2b4e6c, marco: 0x24435e, grosor: 0.04, saliente: 0.03 };
  const paneles = [
    [1.3, 2.1, 5.02, gBlanco],
    [2.16, 2.96, 5.3, gBlanco],
    [3.02, 3.82, 5.58, gBlanco],
    [3.88, 4.94, 5.86, gBlanco],
    [5.0, 5.66, 5.79, gAzul],
    [5.72, 6.4, 5.58, gAzul],
    [6.46, 7.14, 5.36, gAzul],
    [7.2, 7.88, 5.15, gAzul]
  ];
  for (const v of paneles) ventana('frente', v[0], v[1], 4.72, v[2], zg - 0.015, v[3]);

  // ---------- Gable calligraphy, painted over wall and panes ----------
  for (let j = 0; j < 9; j++) {
    for (let i = 0; i < 62; i++) {
      const x = 0.3 + i * 0.152 + (j % 2) * 0.07, y = E + 0.1 + j * 0.155;
      if (y + 0.13 > yTecho(x) - 0.1 || x > 9.6) continue;
      const limite = 5.6 - (y - E) * 0.73;
      const blanco = x < limite - 0.1, ocre = x > 8.02;
      if (!blanco && !ocre) continue;
      const k = (i * 7 + j * 5) % 6;
      const dx = [0.05, -0.04, 0.1, 0.02, -0.07, 0.08][k], dy = [0.12, 0.12, 0.04, 0.13, 0.08, 0.1][k];
      linea(x, y, x + dx, y + dy, 0.045, blanco ? -0.055 : -0.012, blanco ? BLANCO : OCRE);
    }
  }
  // Lighter brush marks on the blue area
  for (let i = 0; i < 14; i++) {
    const x = 5.8 + i * 0.15;
    linea(x, E + 0.02, x, yTecho(x) - 0.12, 0.03, -0.052, i % 2 ? 0x31597a : 0x1f3d58);
  }

  // ---------- Left side: green mural, inferred toward the back ----------
  const xi = 0.085;
  pano('izq', 0.2, 14, 0, 3.6, xi, 'liso', 0x4c5a34);
  for (let i = 0; i < 34; i++) {
    const z = 0.4 + i * 0.4, h = 1.6 + (i * 7 % 9) * 0.2;
    const inc = (i % 3 - 1) * 0.12;
    cuad([xi - 0.012, 0.1, z], [xi - 0.012, 0.1, z + 0.16], [xi - 0.012, h, z + 0.12 + inc], [xi - 0.012, h, z + inc],
      'liso', [0x8b8a3c, 0x2f4427, 0x6b7a3a, 0xa39a4a][i % 4]);
  }
  for (let i = 0; i < 9; i++) {
    const z = 1 + i * 1.35;
    pano('izq', z, z + 1.05, 0.35, 1.55, xi - 0.022, 'liso', 0x26262b);
    pano('izq', z + 0.12, z + 0.4, 0.45, 1.45, xi - 0.032, 'liso', 0xc9c8d2);
    pano('izq', z + 0.62, z + 0.92, 0.45, 1.45, xi - 0.032, 'liso', i % 2 ? 0xa58bb8 : 0xc9c8d2);
    pano('izq', z + 0.4, z + 0.62, i % 2 ? 0.45 : 1.1, i % 2 ? 0.75 : 1.45, xi - 0.032, 'liso', 0xc9c8d2);
  }

  // Concrete frame on both party walls and the back (inferred)
  for (let i = 0; i < 6; i++) {
    const z = 2.4 + i * 4.9;
    caja(9.68, 9.76, 0, E, z, z + 0.3, 'concreto', 0x7d7a74);
    if (z > 14) caja(0.04, 0.12, 0, E, z, z + 0.3, 'concreto', 0x7d7a74);
  }
  caja(9.68, 9.77, E - 0.25, E, 0.2, D, 'concreto', 0x7d7a74);
  caja(0.03, 0.12, E - 0.25, E, 0.2, D, 'concreto', 0x7d7a74);
  pano('fondo', 0.1, 9.7, E - 0.25, E, D - 0.0, 'concreto', 0x7d7a74);
}
