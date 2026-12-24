export const medidas = { ancho: 21.0, fondo: 7.1, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xc77f88, ROSA2 = 0xb56f78, BLANCO = 0xe9e8e4, NEGRO = 0x24262b;
  const TEAL = 0x86c3c9, ROJO = 0xd9606c, AZUL = 0x3f93bd, OSCURO = 0x3a3634;
  const XL = 2.5, XR = 20.9, F = 0.1, B = 7.08, EAVE = 6.7, XP = 13.6, YP = 7.45, YR = 6.8;
  const roofY = x => x < XP ? EAVE + (YP - EAVE) * (x - XL) / (XP - XL)
                            : YP + (YR - YP) * (x - XP) / (XR - XP);

  // ---------- Massing ----------
  caja(XL, 20.3, 0, 3.2, F, B, 'liso', ROSA);
  caja(XL, XR, 3.2, EAVE, F, B, 'liso', ROSA);
  caja(20.3, XR, 0, 3.2, F, 0.38, 'liso', ROSA);
  caja(20.3, XR, 0, 3.2, 6.85, B, 'liso', ROSA2);
  caja(0.1, XL, 0, 5.4, 4.0, B, 'concreto', 0xb9a7a2);
  caja(0.1, XL, 5.4, 5.55, 3.95, B, 'concreto', 0x8f8883);

  // Gable ends (front mural wall and back party wall)
  for (const z of [F, B]) {
    const c = z === F ? ROSA : 0xa89d94;
    cuad([XL, EAVE, z], [XP, EAVE, z], [XP, YP, z], [XL + 0.02, EAVE + 0.002, z], 'liso', c);
    cuad([XP, EAVE, z], [XR, EAVE, z], [XR, YR, z], [XP, YP, z], 'liso', c);
  }
  cuad([XR, EAVE, F], [XR, EAVE, B], [XR, YR, B], [XR, YR, F], 'liso', ROSA);
  pano('fondo', XL, XR, 0, EAVE, B + 0.01, 'concreto', 0xa89d94);

  // Corrugated two-slope roof
  const rz0 = 0.02, rz1 = 7.1;
  cuad([XL - 0.08, EAVE + 0.03, rz0], [XP, YP + 0.04, rz0], [XP, YP + 0.04, rz1], [XL - 0.08, EAVE + 0.03, rz1], 'metal', 0x827d77);
  cuad([XP, YP + 0.04, rz0], [20.98, YR + 0.03, rz0], [20.98, YR + 0.03, rz1], [XP, YP + 0.04, rz1], 'metal', 0x827d77);
  for (let i = 0; i < 46; i++) {
    const x = XL + i * 0.4, y = roofY(x + 0.2);
    caja(x, Math.min(x + 0.3, XR), y - 0.05, y + 0.09, 0.0, 0.16, 'liso', i % 2 ? OSCURO : 0x514a46);
  }
  for (let k = 1; k < 7; k++) {
    const z = k;
    cuad([XL, EAVE + 0.05, z], [XP, YP + 0.06, z], [XP, YP + 0.06, z + 0.07], [XL, EAVE + 0.05, z + 0.07], 'metal', 0x6d6863);
    cuad([XP, YP + 0.06, z], [XR, YR + 0.05, z], [XR, YR + 0.05, z + 0.07], [XP, YP + 0.06, z + 0.07], 'metal', 0x6d6863);
  }

  // ---------- Mural: drawn in photo pixels, converted to metres ----------
  const X = px => XL + (px - 40) * 0.046;
  const Y = py => Math.max(0.02, (742 - py) * 0.0296);
  const Z = n => F - 0.012 * n;
  const poly = (cx, cy, pts, n, col, mat) => {
    const z = Z(n), c = [X(cx), Y(cy), z];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const p = [X(a[0]), Y(a[1]), z], q = [X(b[0]), Y(b[1]), z];
      cuad(c, p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, z], q, mat || 'liso', col);
    }
  };
  const seg = (x1, y1, x2, y2, w, n, col) => {
    const ax = X(x1), ay = Y(y1), bx = X(x2), by = Y(y2), z = Z(n);
    const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const ox = -dy / l * w / 2, oy = dx / l * w / 2;
    cuad([ax + ox, ay + oy, z], [bx + ox, by + oy, z], [bx - ox, by - oy, z], [ax - ox, ay - oy, z], 'liso', col);
  };
  const disc = (cx, cy, rx, ry, n, col, mat) => {
    const pts = [];
    for (let i = 0; i < 16; i++) {
      const t = i * Math.PI / 8;
      pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    poly(cx, cy, pts, n, col, mat);
  };

  // White background, then faint block courses
  poly(270, 540, [[133, 507], [280, 492], [398, 507], [398, 565], [300, 610], [172, 580]], 1, BLANCO);
  for (let i = 1; i < 11; i++) pano('frente', XL, XR, i * 0.6, i * 0.6 + 0.018, Z(1.5), 'liso', 0xbd8d93);

  // Rooster tail
  poly(155, 588, [[136, 580], [148, 582], [152, 570], [158, 580], [170, 565], [166, 586], [174, 598], [150, 602]], 2, NEGRO);
  seg(144, 584, 160, 596, 0.05, 3, BLANCO);
  seg(156, 578, 160, 594, 0.05, 3, BLANCO);
  seg(167, 572, 162, 592, 0.05, 3, ROJO);

  // Jacket
  poly(230, 665, [[107, 645], [122, 618], [140, 600], [190, 572], [235, 566], [270, 600], [330, 640], [352, 670], [362, 733], [330, 740], [175, 739], [150, 708], [114, 674]], 2, NEGRO);
  // Shoulder patch
  cuad([X(163), Y(598), Z(3)], [X(198), Y(582), Z(3)], [X(203), Y(596), Z(3)], [X(168), Y(613), Z(3)], 'liso', BLANCO);
  for (let i = 0; i < 6; i++) seg(169 + i * 5.5, 600 - i * 2.5, 172 + i * 5.5, 606 - i * 2.5, 0.09, 4, NEGRO);
  // Jacket folds
  for (const s of [[120, 640, 140, 612], [122, 655, 146, 640], [132, 680, 150, 672], [205, 580, 222, 574], [290, 700, 325, 668], [300, 715, 340, 680], [275, 705, 300, 688]])
    seg(s[0], s[1], s[2], s[3], 0.05, 3, BLANCO);

  // Rooster body and feathers
  poly(200, 660, [[152, 655], [172, 628], [200, 602], [232, 588], [262, 620], [242, 655], [226, 695], [218, 722], [182, 727], [156, 695]], 3, BLANCO);
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const x = 160 + c * 10 + (r % 2) * 5, y = 612 + r * 12.5;
      const u = (x - 201) / 42, v = (y - 664) / 54;
      const w = u + v * 0.45;
      if (w * w + v * v < 0.86) seg(x, y, x - 4, y + 9, 0.1, 4, NEGRO);
    }
  }
  // Feet / lower feathers
  seg(168, 733, 215, 718, 0.14, 4, BLANCO);
  seg(172, 722, 184, 738, 0.1, 4, BLANCO);

  // Face, neck and collar
  poly(308, 615, [[285, 562], [340, 572], [358, 620], [346, 648], [318, 658], [285, 652], [262, 630], [268, 598]], 3, BLANCO);
  poly(292, 667, [[262, 655], [327, 651], [319, 675], [286, 686], [265, 682]], 4, BLANCO);
  seg(262, 655, 327, 651, 0.07, 5, NEGRO);
  seg(300, 654, 288, 684, 0.06, 5, NEGRO);
  disc(281, 664, 7, 8, 5, NEGRO);
  disc(281, 664, 5.4, 6, 6, TEAL);
  seg(290, 606, 286, 622, 0.06, 4, NEGRO);
  seg(286, 622, 297, 626, 0.07, 4, NEGRO);
  seg(276, 628, 290, 640, 0.13, 4, NEGRO);
  seg(290, 640, 304, 638, 0.1, 4, NEGRO);
  seg(284, 647, 296, 649, 0.05, 4, NEGRO);

  // Hair
  poly(348, 690, [[338, 650], [356, 640], [360, 680], [369, 726], [352, 722], [344, 737], [336, 712], [326, 700]], 3, NEGRO);
  for (let i = 0; i < 5; i++) seg(341 + i * 3.5, 662 + i * 3, 338 + i * 6, 704 + i * 3, 0.045, 4, BLANCO);

  // Beanie, ribbed band and label
  poly(366, 565, [[284, 552], [310, 530], [350, 520], [385, 528], [398, 556], [397, 598], [376, 632], [358, 626], [344, 592], [318, 570]], 4, NEGRO);
  for (let i = 0; i < 7; i++) seg(300 + i * 12, 545 + i * 9, 308 + i * 12, 536 + i * 9, 0.04, 5, 0x9b9b9b);
  for (let i = 0; i < 5; i++) seg(328 + i * 13, 530 + i * 5, 342 + i * 11, 543 + i * 9, 0.04, 5, 0x6f7175);
  cuad([X(334), Y(550), Z(6)], [X(372), Y(588), Z(6)], [X(364), Y(603), Z(6)], [X(328), Y(565), Z(6)], 'liso', BLANCO);
  for (let i = 0; i < 9; i++) seg(335 + i * 3.7, 556 + i * 3.7, 332 + i * 3.7, 564 + i * 3.7, 0.055, 7, NEGRO);

  // Sunglasses: the painted lenses use reflective glass
  seg(316, 604, 322, 614, 0.2, 5, TEAL);
  for (const l of [[303, 591], [331, 630]]) {
    disc(l[0], l[1], 19.5, 22, 5, NEGRO);
    disc(l[0], l[1], 18, 20.5, 6, TEAL);
    disc(l[0], l[1], 14.5, 16.5, 7, 0x1c2229, 'vidrio');
    const x = l[0], y = l[1];
    seg(x - 9, y + 5, x - 3, y - 6, 0.1, 8, BLANCO);
    seg(x - 3, y - 6, x + 2, y + 5, 0.1, 8, BLANCO);
    seg(x + 2, y + 5, x + 9, y - 6, 0.1, 8, BLANCO);
  }

  // Rooster neck and head
  poly(256, 585, [[230, 575], [243, 556], [262, 548], [280, 555], [292, 571], [279, 580], [268, 600], [262, 626], [234, 614]], 5, BLANCO);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++)
    seg(238 + c * 8, 575 + r * 9, 236 + c * 8, 581 + r * 9, 0.08, 6, NEGRO);
  poly(269, 547, [[252, 552], [250, 532], [258, 538], [259, 523], [266, 533], [271, 520], [275, 533], [283, 524], [283, 538], [289, 536], [286, 560], [270, 554]], 6, ROJO);
  poly(269, 587, [[260, 576], [277, 577], [278, 591], [270, 601], [261, 596]], 6, ROJO);
  poly(283, 570, [[274, 563], [286, 563], [293, 573], [275, 577]], 7, 0xc9c4b8);
  seg(275, 570, 292, 572, 0.05, 8, NEGRO);
  disc(265, 563, 3.6, 4.5, 7, NEGRO);
  disc(265, 563, 1.6, 2, 8, BLANCO);

  // Hand, with black outlines, and cuff
  poly(240, 690, [[212, 655], [222, 640], [264, 645], [269, 700], [257, 724], [230, 724], [212, 690]], 5, NEGRO);
  poly(240, 690, [[217, 662], [262, 662], [265, 698], [255, 721], [232, 721], [216, 688]], 6, BLANCO);
  for (const d of [[222, 668, 218, 640], [233, 668, 230, 627], [245, 668, 244, 624], [257, 668, 258, 634]]) {
    seg(d[0], d[1], d[2], d[3] - 2, 0.5, 5, NEGRO);
    seg(d[0], d[1], d[2], d[3], 0.38, 6, BLANCO);
    seg(d[2] - 2, d[3] + 5, d[2] + 2, d[3] + 5, 0.05, 7, 0x8b8b8b);
  }
  seg(227, 662, 228, 678, 0.05, 7, NEGRO);
  seg(239, 660, 239, 678, 0.05, 7, NEGRO);
  seg(251, 662, 250, 678, 0.05, 7, NEGRO);
  poly(248, 729, [[230, 720], [262, 716], [266, 735], [234, 739]], 7, NEGRO);
  for (let i = 0; i < 6; i++) seg(235 + i * 5, 723, 237 + i * 5, 735, 0.035, 8, 0xa7a7a7);

  // Blue brush strokes at the base
  poly(222, 734, [[203, 738], [212, 729], [226, 731], [234, 739]], 4, AZUL);
  poly(320, 732, [[303, 738], [312, 722], [320, 727], [328, 720], [338, 739]], 4, AZUL);
  poly(278, 736, [[266, 739], [274, 731], [292, 739]], 4, AZUL);

  // Artist signature
  aviso('frente', X(181), X(201), Y(558), Y(547), Z(2), 'ERRE', { fondo: BLANCO, tinta: 0x2f5551 });
  // Utility box close to the right corner
  caja(X(423), X(432), Y(579), Y(564), F - 0.08, F + 0.02, 'metal', 0xd8d2cc);

  // ---------- Set-back strip at the left ----------
  // The mural wall is blind in the photos; these windows in the hidden set-back are inferred.
  ventana('frente', 0.4, 2.2, 0.95, 2.35, 4.0, { vidrio: 0x34424a, marco: 0x4b4a48, nx: 2 });
  ventana('frente', 0.4, 2.2, 3.5, 4.8, 4.0, { vidrio: 0x34424a, marco: 0x4b4a48, nx: 2 });

  // ---------- Right side: two-storey street facade ----------
  caja(20.25, 20.98, 3.0, 3.28, 0.38, 6.85, 'concreto', 0xc49a98);
  caja(20.7, 20.98, 6.45, 6.72, F, B, 'concreto', 0xa8918c);
  pano('der', 0.4, 6.8, 3.28, 3.95, 20.915, 'liso', 0xb87a80);
  ventana('der', 0.55, 3.45, 4.0, 5.95, 20.9, { vidrio: 0x2c3a42, marco: 0x5a4a48, nx: 4, ny: 2 });
  ventana('der', 3.85, 6.7, 4.0, 5.95, 20.9, { vidrio: 0x2c3a42, marco: 0x5a4a48, nx: 4, ny: 2 });
  // Yellow notice on the upper windows (lettering is illegible in the photos)
  pano('der', 4.2, 5.8, 4.35, 5.35, 20.98, 'liso', 0xe9c52f);
  pano('der', 4.4, 5.6, 4.95, 5.13, 20.99, 'liso', 0xa8432f);
  pano('der', 4.4, 5.6, 4.6, 4.72, 20.99, 'liso', 0xa8432f);

  // Recessed ground floor
  pano('der', 0.38, 6.85, 0, 0.6, 20.31, 'liso', 0x8c4a48);
  ventana('der', 0.75, 2.5, 1.0, 2.6, 20.3, { vidrio: 0x2a363d, marco: 0xe4e2dc, nx: 3 });
  for (let i = 0; i < 8; i++) caja(20.36, 20.4, 0.95, 2.65, 0.8 + i * 0.23, 0.83 + i * 0.23, 'metal', 0xe4e2dc);
  caja(20.28, 20.38, 0, 2.4, 2.85, 3.8, 'metal', 0x5b3a36);
  ventana('der', 2.95, 3.7, 2.45, 2.85, 20.3, { vidrio: 0x2a363d, marco: 0x5b3a36 });
  caja(20.28, 20.36, 0, 2.6, 4.15, 6.6, 'metal', 0x8d8a86);
  for (let i = 1; i < 9; i++) caja(20.35, 20.39, i * 0.28, i * 0.28 + 0.04, 4.15, 6.6, 'metal', 0x6e6b68);
}
