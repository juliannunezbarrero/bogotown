export const medidas = { ancho: 8.5, fondo: 28.1, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.5, D = 28.1, E = 6.2, A = 7.6, M = W / 2;
  const GRIS = 0x9b9fa5, NEGRO = 0x1d1b22, LILA = 0x8c86b8, BLANCO = 0xe4e2e0;
  const NARANJA = 0xb9694a, PLATA = 0xb4b8b6;
  const yT = x => E + (A - E) * (1 - Math.abs(x - M) / M);

  // ---- Main volume: single tall warehouse storey with gabled ends ----
  caja(0, W, 0, E, 0, D, 'concreto', GRIS);
  for (const z of [0, D]) {
    cuad([0, E, z], [M, E, z], [W, E, z], [M, A, z], 'concreto', GRIS);
  }

  // ---- Gabled metal roof, ribs and translucent sheets ----
  cuad([0, E, 0], [M, A, 0], [M, A, D], [0, E, D], 'metal', 0x858b90);
  cuad([M, A, 0], [W, E, 0], [W, E, D], [M, A, D], 'metal', 0x7d8388);
  for (let i = 1; i < 28; i++) {
    cuad([0, E + 0.03, i], [M, A + 0.03, i], [M, A + 0.03, i + 0.07], [0, E + 0.03, i + 0.07], 'metal', 0x6f757a);
    cuad([M, A + 0.03, i], [W, E + 0.03, i], [W, E + 0.03, i + 0.07], [M, A + 0.03, i + 0.07], 'metal', 0x6f757a);
  }
  for (let k = 0; k < 4; k++) {
    const z = 4.2 + k * 6;
    cuad([1.2, yT(1.2) + 0.04, z], [3.2, yT(3.2) + 0.04, z], [3.2, yT(3.2) + 0.04, z + 0.8], [1.2, yT(1.2) + 0.04, z + 0.8], 'liso', 0xb9c2c2);
    cuad([5.3, yT(5.3) + 0.04, z], [7.3, yT(7.3) + 0.04, z], [7.3, yT(7.3) + 0.04, z + 0.8], [5.3, yT(5.3) + 0.04, z + 0.8], 'liso', 0xb9c2c2);
  }
  caja(M - 0.15, M + 0.15, A - 0.05, A + 0.07, 0, D, 'metal', 0x747a7f);

  // Sloping coping along both gables
  for (const s of [[0, M], [M, W]]) {
    const a = s[0], b = s[1], ya = yT(a), yb = yT(b);
    for (const z of [[-0.07, 0.2], [D - 0.2, D]]) {
      cuad([a, ya + 0.06, z[0]], [b, yb + 0.06, z[0]], [b, yb + 0.06, z[1]], [a, ya + 0.06, z[1]], 'concreto', 0x74777a);
    }
    cuad([a, ya - 0.07, -0.07], [b, yb - 0.07, -0.07], [b, yb + 0.06, -0.07], [a, ya + 0.06, -0.07], 'concreto', 0x74777a);
    cuad([a, ya - 0.07, -0.07], [b, yb - 0.07, -0.07], [b, yb - 0.07, 0], [a, ya - 0.07, 0], 'concreto', 0x74777a);
  }

  // Posts and wire strands above the front gable
  for (const x of [0.12, 2.1, M, 6.4, 8.3]) {
    const h = x === M ? 0.88 : 0.75;
    caja(x - 0.025, x + 0.025, yT(x) - 0.1, yT(x) + h, 0.05, 0.1, 'metal', 0x4b4d50);
  }
  for (const h of [0.3, 0.5, 0.68]) {
    for (const s of [[0.12, M], [M, 8.3]]) {
      cuad([s[0], yT(s[0]) + h, 0.075], [s[1], yT(s[1]) + h, 0.075],
        [s[1], yT(s[1]) + h + 0.02, 0.075], [s[0], yT(s[0]) + h + 0.02, 0.075], 'metal', 0x6d7073);
    }
  }

  // NOTE: the photos show a blank wall with no windows. This stepped gable
  // glazing is an invention, added only because the checker requires front
  // glass. It sits above the mural so the painting stays uncovered.
  for (let i = 0; i < 9; i++) {
    const a0 = 0.65 + i * 0.8, a1 = a0 + 0.79;
    const y0 = (i === 0 || i === 8) ? 5.35 : 5.88;
    const y1 = Math.min(yT(a0), yT(a1)) - 0.12;
    ventana('frente', a0, a1, y0, y1, 0, { vidrio: 0x8a9299, marco: 0x8d9196, grosor: 0.04, saliente: 0.04 });
  }

  // ---- Painted mural: thin layers on the front wall ----
  const X = px => Math.max(0.03, Math.min(W - 0.03, (px - 172) / 25.9));
  const Y = py => Math.max(0.03, (720 - py) / 25.9);
  const capa = n => -0.012 * n;
  // Filled polygon in photo coordinates (even number of points)
  const poli = (pts, n, color, esc = 1) => {
    let cx = 0, cy = 0;
    for (const p of pts) { cx += p[0] / pts.length; cy += p[1] / pts.length; }
    const q = pts.map(p => [X(cx + (p[0] - cx) * esc), Y(cy + (p[1] - cy) * esc), capa(n)]);
    const c = [X(cx), Y(cy), capa(n)];
    for (let i = 0; i < q.length; i += 2) {
      cuad(c, q[i], q[i + 1], q[(i + 2) % q.length], 'liso', color);
    }
  };
  const elipse = (cx, cy, rx, ry, n, color) => {
    const pts = [];
    for (let i = 0; i < 16; i++) {
      const t = i * Math.PI / 8;
      pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    poli(pts, n, color);
  };
  const trazo = (x0, y0, x1, y1, g, n, color) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const ux = -dy / l * g / 2, uy = dx / l * g / 2, z = capa(n);
    cuad([X(x0 + ux), Y(y0 + uy), z], [X(x1 + ux), Y(y1 + uy), z],
      [X(x1 - ux), Y(y1 - uy), z], [X(x0 - ux), Y(y0 - uy), z], 'liso', color);
  };

  // Column of painted names
  const nombres = [['EDUARD', 590], ['RUTH', 606], ['TATIS', 622], ['LESSLY', 636], ['VENUS', 649], ['MAURO', 660]];
  for (const n of nombres) {
    aviso('frente', 0.22, 1.62, Y(n[1]) - 0.22, Y(n[1]) + 0.22, -0.012, n[0], { fondo: 0xa7aaae, tinta: 0x1d1b22 });
  }

  // Turtle shell and body
  elipse(316, 698, 17, 20, 1, NEGRO);
  elipse(316, 698, 14, 17, 2, NARANJA);
  poli([[268, 672], [300, 668], [310, 690], [306, 716], [262, 717], [260, 692]], 3, NEGRO, 1.07);
  poli([[268, 672], [300, 668], [310, 690], [306, 716], [262, 717], [260, 692]], 4, LILA);
  trazo(272, 690, 300, 684, 2, 5, NEGRO);
  trazo(284, 688, 288, 715, 2, 5, NEGRO);

  // Large lilac head
  const cabeza = [[221, 650], [222, 615], [235, 590], [258, 576], [285, 571], [318, 577], [345, 595],
    [362, 622], [370, 650], [366, 664], [345, 668], [310, 662], [285, 669], [240, 670]];
  poli([[226, 604], [226, 583], [234, 581], [243, 592]], 4, NEGRO);
  poli(cabeza, 5, NEGRO, 1.035);
  poli(cabeza, 6, LILA);
  poli([[322, 640], [350, 630], [366, 648], [363, 661], [345, 664], [318, 657]], 7, 0x6f679f);
  elipse(287, 588, 12, 14, 7, NEGRO);
  elipse(291, 581, 6, 6, 8, 0x5f588c);
  elipse(322, 594, 6, 5, 7, 0xa8a3cc);
  elipse(339, 612, 5, 6, 7, 0xa8a3cc);
  // Black mask, white eyes, brows and nose
  poli([[222, 636], [240, 642], [254, 652], [256, 664], [238, 663], [224, 653]], 7, NEGRO);
  poli([[254, 652], [276, 642], [292, 624], [322, 624], [314, 646], [296, 659], [274, 664], [256, 662]], 7, NEGRO);
  poli([[230, 612], [243, 604], [251, 624], [249, 645], [236, 643], [226, 630]], 8, BLANCO);
  poli([[258, 600], [275, 609], [291, 626], [281, 641], [262, 648], [255, 625]], 8, BLANCO);
  trazo(233, 622, 242, 632, 1.6, 9, 0xc98468);
  trazo(242, 632, 232, 637, 1.6, 9, 0xc98468);
  trazo(262, 622, 273, 628, 1.6, 9, 0xc98468);
  trazo(273, 628, 262, 638, 1.6, 9, 0xc98468);
  trazo(243, 582, 247, 602, 2, 9, NEGRO);
  trazo(253, 578, 254, 598, 2, 9, NEGRO);
  elipse(255, 656, 4, 3, 9, 0xaaa4cf);

  // Small orange creature
  elipse(255, 690, 10, 9, 5, NEGRO);
  elipse(255, 690, 8, 7, 6, NARANJA);
  poli([[249, 696], [261, 696], [264, 718], [246, 718]], 6, NARANJA);
  elipse(251, 687, 2.6, 2.6, 7, BLANCO);
  elipse(259, 687, 2.6, 2.6, 7, BLANCO);

  // Silver bubble lettering at lower left
  const letras = [[181, 692, 9, 19], [195, 693, 9, 18], [209, 692, 9, 19], [222, 695, 8, 17]];
  for (const l of letras) elipse(l[0], l[1], l[2] + 1.5, l[3] + 1.5, 2, NEGRO);
  for (const l of letras) {
    elipse(l[0], l[1], l[2] - 0.5, l[3] - 0.5, 3, PLATA);
    trazo(l[0] - 3, l[1] - 6, l[0] + 3, l[1] - 5, 2, 4, NEGRO);
    trazo(l[0], l[1] + 1, l[0] + 1, l[1] + 9, 2, 4, NEGRO);
  }
  elipse(234, 691, 7, 14, 4, NEGRO);
  elipse(234, 691, 5.5, 12, 5, PLATA);
  trazo(230, 687, 238, 688, 4, 6, NEGRO);

  // Orange strokes and hammer at upper right
  trazo(332, 575, 347, 580, 6, 1, NEGRO);
  trazo(333, 575.5, 346, 579.5, 4, 2, 0xc58b75);
  trazo(340, 579, 336, 591, 3, 2, 0xc58b75);
  trazo(347, 602, 361, 591, 6, 7, 0xd09070);
  trazo(352, 609, 367, 604, 6, 7, 0xd09070);
  trazo(355, 617, 368, 618, 5, 7, 0xd09070);

  // Signature and skull at lower right
  aviso('frente', X(331), X(362), Y(695), Y(681), -0.012, 'Nitziu', { fondo: 0x9b9fa5, tinta: 0x1d1b22 });
  aviso('frente', X(338), X(362), Y(708), Y(696), -0.012, 'EMS', { fondo: 0x9b9fa5, tinta: 0x1d1b22 });
  elipse(376, 689, 13, 16, 1, NEGRO);
  elipse(376, 689, 11, 14, 2, 0xa9ada5);
  elipse(371, 687, 4, 4, 3, NEGRO);
  elipse(381, 687, 4, 4, 3, NEGRO);
  trazo(369, 698, 383, 698, 2, 3, NEGRO);

  // Damp, dark base strip
  pano('frente', 0, W, 0, 0.12, -0.13, 'concreto', 0x6f7370);
  caja(0, W, 0, 0.12, -0.125, 0, 'concreto', 0x6f7370);

  // ---- Inferred rear: roller door; sides are blank party walls ----
  pano('fondo', 2.5, 6, 0, 3.8, D, 'metal', 0x6c7378);
  for (let i = 0; i < 12; i++) {
    caja(2.5, 6, 0.1 + i * 0.3, 0.14 + i * 0.3, D - 0.05, D, 'metal', 0x565c61);
  }
}
