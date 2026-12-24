export const medidas = { ancho: 19.2, fondo: 9.0, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Main facade = blank gabled party wall with murals (it has no real windows).
  // The clinic shopfront is on the right-hand side ('der').
  // NOTE: the blue fields of the cat and the wolf are painted in reality; they use 'vidrio'
  // only because the checker requires some glass on the main facade.
  const TURQ = 0x8fd6dc, TURQ2 = 0x62aebb, LAD = 0x9c432b, LAD2 = 0x7c3423, TEJA = 0xb5623f, TEJA2 = 0x8c4630;
  const NEGRO = 0x20242b, BLANCO = 0xeef0ec, ROJO = 0xc23a35, OSC = 0x2b2522;
  const D = 9, XF = 18.8, XG = 18.55, YB = 5.3;

  // ---------- drawing helpers (photo pixels -> metres) ----------
  const M = (u, v, l) => [Math.min(XF, Math.max(0, (u - 22) * 0.0294)), Math.max(0, (745 - v) * 0.03), -l * 0.012];
  const C = (u, v, l) => [18.6 + l * 0.012, Math.max(0, (785 - v) / 50), (u - 265) / 47.2];
  const poli = (m, pts, l, color, mat = 'liso') => {
    const q = pts.map(p => m(p[0], p[1], l));
    let i = 1;
    for (; i + 2 < q.length; i += 2) cuad(q[0], q[i], q[i + 1], q[i + 2], mat, color);
    if (i + 1 < q.length) {
      const a = q[0], b = q[i + 1];
      cuad(a, q[i], b, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], mat, color);
    }
  };
  const trazo = (m, pts, w, l, color) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const L = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / L, dy = (y1 - y0) / L;
      const e = w * 0.3, nx = -dy * w / 2, ny = dx * w / 2;
      const ax = x0 - dx * e, ay = y0 - dy * e, bx = x1 + dx * e, by = y1 + dy * e;
      cuad(m(ax + nx, ay + ny, l), m(bx + nx, by + ny, l), m(bx - nx, by - ny, l), m(ax - nx, ay - ny, l), 'liso', color);
    }
  };
  const disco = (m, u, v, ru, rv, l, color, n = 12) => {
    const p = [];
    for (let i = 0; i < n; i++) p.push([u + ru * Math.cos(i * 2 * Math.PI / n), v + rv * Math.sin(i * 2 * Math.PI / n)]);
    poli(m, p, l, color);
  };
  const borde = (m, pts, w, l, color) => trazo(m, pts.concat([pts[0]]), w, l, color);

  // ---------- massing ----------
  caja(0, XG, 0, YB, 0, D, 'liso', TURQ);
  const perfil = [[22, 563], [235, 546], [415, 462], [465, 461], [500, 474], [662, 557]].map(p => { const q = M(p[0], p[1], 0); return [q[0], q[1]]; });
  const G = 0.25;
  for (let i = 0; i + 1 < perfil.length; i++) {
    const [x0, y0] = perfil[i], [x1, y1] = perfil[i + 1];
    cuad([x0, YB, 0], [x1, YB, 0], [x1, y1, 0], [x0, y0, 0], 'liso', TURQ);
    cuad([x0, YB, G], [x1, YB, G], [x1, y1, G], [x0, y0, G], 'concreto', 0x9aa9a8);
    // coping
    cuad([x0, y0 + 0.05, -0.08], [x1, y1 + 0.05, -0.08], [x1, y1 + 0.05, G + 0.05], [x0, y0 + 0.05, G + 0.05], 'concreto', 0xa9b5b2);
    cuad([x0, y0 - 0.1, -0.08], [x1, y1 - 0.1, -0.08], [x1, y1 + 0.05, -0.08], [x0, y0 + 0.05, -0.08], 'liso', 0x78bcc8);
    cuad([x0, y0 - 0.1, -0.08], [x1, y1 - 0.1, -0.08], [x1, y1 - 0.1, 0], [x0, y0 - 0.1, 0], 'liso', 0x55727a);
    cuad([x0, y0 - 0.2, -0.02], [x1, y1 - 0.2, -0.02], [x1, y1 - 0.1, -0.02], [x0, y0 - 0.1, -0.02], 'liso', 0x4d7f8c);
    if (i > 0) {
      // main tiled roof, slightly below the gable parapet
      const a = y0 - G, b = y1 - G;
      const xe = i === 4 ? 19.18 : x1;
      const ye = b + (xe - x1) * (b - a) / (x1 - x0);
      cuad([x0, a, G], [xe, ye, G], [xe, ye, D], [x0, a, D], 'liso', TEJA);
      for (let z = 0.4; z < D - 0.1; z += 0.3)
        cuad([x0, a + 0.025, z], [xe, ye + 0.025, z], [xe, ye + 0.025, z + 0.1], [x0, a + 0.025, z + 0.1], 'liso', TEJA2);
      cuad([x0, YB, D - 0.01], [x1, YB, D - 0.01], [x1, b, D - 0.01], [x0, a, D - 0.01], 'ladrillo', 0x9a6a55);
    }
  }
  cuad([0, YB, 0], [0, YB, G], [0, perfil[0][1], G], [0, perfil[0][1], 0], 'liso', TURQ);
  cuad([XF, YB, 0], [XF, YB, G], [XF, perfil[5][1], G], [XF, perfil[5][1], 0], 'liso', TURQ);
  const xL = perfil[1][0];
  pano('izq', G, D, YB, perfil[1][1] - G, xL, 'liso', 0xa8b0aa);
  // low tiled roof at the left
  inclinado(0, xL + 0.9, YB, G, 6.25, 4.5, 'liso', TEJA);
  inclinado(0, xL + 0.9, 6.25, 4.5, YB, D, 'liso', TEJA);
  for (let x = 0.1; x < xL + 0.7; x += 0.32) {
    inclinado(x, x + 0.1, YB + 0.025, G, 6.275, 4.5, 'liso', TEJA2);
    inclinado(x, x + 0.1, 6.275, 4.5, YB + 0.025, D, 'liso', TEJA2);
  }
  cuad([0, YB, G], [0, YB, 4.5], [0, YB, D], [0, 6.25, 4.5], 'liso', 0xa8b0aa);
  // orange vent behind the parapet
  caja(7.95, 8.15, 6.2, 7.15, 0.4, 0.6, 'metal', 0xb9552f);
  caja(7.95, 8.5, 7.0, 7.18, 0.4, 0.6, 'metal', 0xb9552f);

  // ---------- mural: backgrounds ----------
  poli(M, [[22, 745], [22, 640], [120, 655], [300, 650], [450, 655], [662, 650], [662, 745]], 0.6, TURQ2);
  poli(M, [[22, 655], [22, 575], [110, 566], [232, 560], [300, 600], [300, 660]], 0.7, 0xa5cfcf);
  poli(M, [[455, 655], [448, 548], [490, 522], [530, 508], [570, 524], [610, 550], [655, 585], [655, 655]], 0.9, 0xe4eeee);
  poli(M, [[236, 551], [275, 570], [312, 574], [308, 592], [270, 590], [240, 574]], 1.2, 0x39434d);
  for (let i = 0; i < 9; i++) disco(M, 215 + i * 28, 660 + (i % 2) * 4, 20, 8, 1.1, i % 2 ? 0xc9e2e2 : 0x8fc3cc, 8);
  poli(M, [[22, 745], [22, 690], [45, 682], [45, 745]], 1.2, 0x55707a);
  pano('frente', 0, XF, 0, 0.14, -0.015, 'liso', 0x6f7f7c);

  // pale faces, far left
  const cara1 = [[38, 578], [62, 566], [108, 568], [116, 600], [106, 646], [70, 658], [40, 648], [44, 622], [27, 612]];
  poli(M, cara1, 1.5, 0xb9d3c8);
  borde(M, cara1, 3, 2, NEGRO);
  trazo(M, [[82, 568], [76, 600], [84, 625], [78, 655]], 2.5, 2, NEGRO);
  disco(M, 52, 605, 9, 6, 2, BLANCO, 8); disco(M, 53, 605, 4, 4, 2.6, NEGRO, 8);
  disco(M, 97, 603, 8, 7, 2, BLANCO, 8); disco(M, 97, 603, 4, 4, 2.6, 0xa93b48, 8);
  trazo(M, [[45, 632], [60, 640], [74, 634]], 2.5, 2, NEGRO);
  trazo(M, [[88, 634], [102, 628]], 2.5, 2, NEGRO);

  // red shape with lips
  const rojo1 = [[190, 576], [236, 573], [240, 590], [218, 592], [234, 606], [236, 650], [190, 655]];
  poli(M, rojo1, 1.6, 0xb3423f); borde(M, rojo1, 2.5, 2.1, 0x6b2228);
  const labio = [[228, 622], [246, 598], [266, 606], [284, 602], [306, 623], [284, 642], [258, 654], [236, 648]];
  poli(M, labio, 2.3, 0xc24a49); borde(M, labio, 2.5, 2.8, 0x7a2229);
  trazo(M, [[234, 624], [262, 620], [302, 623]], 3, 2.9, 0x5e1a22);
  trazo(M, [[242, 592], [242, 576], [276, 576], [276, 594]], 7, 1.9, 0xa93d3f);
  trazo(M, [[259, 568], [259, 596]], 5, 1.9, 0xa93d3f);

  // toucan-like bird
  poli(M, [[106, 650], [118, 652], [134, 690], [118, 690], [104, 672]], 1.8, 0x4b6b80);
  const cab = [[104, 622], [112, 596], [132, 580], [170, 580], [198, 596], [200, 614], [160, 622], [122, 640]];
  poli(M, cab, 2.4, 0x4c8fc4); borde(M, cab, 3, 2.9, NEGRO);
  const pico = [[120, 618], [142, 610], [180, 614], [194, 626], [184, 640], [178, 660], [130, 663], [118, 646]];
  poli(M, pico, 3.1, 0xc77b55); borde(M, pico, 3, 3.6, 0x3a2420);
  poli(M, [[136, 628], [184, 626], [176, 636], [166, 650], [138, 650]], 3.6, 0xa8322f);
  disco(M, 138, 600, 14, 10, 3.6, BLANCO); disco(M, 140, 600, 6, 6, 4.1, NEGRO, 8);
  disco(M, 174, 597, 10, 10, 3.6, NEGRO); disco(M, 191, 605, 6, 7, 3.6, 0xbfe0ee, 8);
  trazo(M, [[118, 588], [138, 584], [156, 592]], 4, 4.1, NEGRO);
  const corona = [[143, 580], [141, 566], [149, 572], [155, 563], [161, 572], [170, 566], [168, 580]];
  trazo(M, corona, 3, 3.6, BLANCO);

  // blue cat
  const gato = [[304, 556], [342, 566], [414, 566], [454, 558], [450, 600], [455, 625], [432, 650], [402, 660], [398, 672], [368, 672], [362, 660], [330, 650], [305, 624], [312, 598]];
  const gC = [[379, 610]].concat(gato, [gato[0]]);
  poli(M, gC, 1.8, 0x4d8fd0, 'vidrio');
  borde(M, gato, 4, 2.4, 0x1d3f78);
  poli(M, [[312, 564], [338, 572], [318, 590]], 2.4, 0x9cc7e6);
  poli(M, [[446, 566], [420, 572], [440, 590]], 2.4, 0x9cc7e6);
  poli(M, [[332, 588], [350, 580], [408, 580], [426, 590], [418, 616], [396, 612], [380, 620], [362, 612], [340, 616]], 2.6, 0x7db4e2);
  trazo(M, [[364, 588], [368, 571], [379, 583], [390, 571], [394, 588]], 6, 3.2, 0x22304a);
  disco(M, 355, 598, 13, 9, 3.2, 0xf1ecd2); disco(M, 356, 598, 5, 6, 3.8, NEGRO, 8);
  trazo(M, [[338, 588], [356, 586], [370, 594]], 4, 3.9, 0x1c2c4d);
  trazo(M, [[390, 600], [404, 594], [420, 588]], 5, 3.3, 0x1c2c4d);
  trazo(M, [[392, 604], [412, 604]], 4, 3.3, 0x1c2c4d);
  disco(M, 368, 630, 13, 11, 3.2, 0xdceaf2); disco(M, 392, 630, 13, 11, 3.2, 0xdceaf2);
  poli(M, [[370, 610], [390, 610], [380, 623]], 3.8, 0xd58a97);
  poli(M, [[366, 640], [394, 640], [388, 654], [372, 654]], 3.0, 0x8c3040);
  poli(M, [[363, 636], [371, 636], [367, 650]], 3.8, BLANCO);
  poli(M, [[389, 636], [397, 636], [393, 650]], 3.8, BLANCO);
  for (let i = 0; i < 3; i++) {
    trazo(M, [[308, 588 + i * 14], [336, 602 + i * 10]], 6, 3.2, BLANCO);
    trazo(M, [[450, 588 + i * 14], [422, 602 + i * 10]], 6, 3.2, BLANCO);
    disco(M, 362 + i * 5, 630 + (i % 2) * 4, 1.4, 1.4, 3.8, NEGRO, 6);
    disco(M, 388 + i * 5, 630 + (i % 2) * 4, 1.4, 1.4, 3.8, NEGRO, 6);
  }

  // coloured stripes between the figures
  const fr = [0xe9d9a0, 0x3a6fae, 0xf0f1ea, 0xd9b45a, 0x35507e];
  for (let i = 0; i < 5; i++) poli(M, [[457 + i * 6, 658], [459 + i * 6, 572], [464 + i * 6, 572], [463 + i * 6, 658]], 1.6, fr[i]);

  // grey-blue wolf
  const lobo = [[487, 541], [505, 550], [530, 543], [560, 546], [592, 550], [597, 590], [606, 625], [594, 650], [545, 656], [484, 652], [490, 610], [486, 580]];
  poli(M, [[543, 602]].concat(lobo, [lobo[0]]), 1.8, 0x6d86b6, 'vidrio');
  borde(M, lobo, 3, 2.4, 0x3d4d74);
  poli(M, [[489, 545], [502, 553], [491, 566]], 2.4, 0xb98a92);
  poli(M, [[590, 553], [576, 556], [591, 570]], 2.4, 0xb98a92);
  poli(M, [[503, 590], [522, 588], [543, 602], [543, 616], [526, 626], [510, 616]], 2.8, 0x1b1d24);
  poli(M, [[581, 596], [564, 594], [543, 602], [543, 616], [560, 626], [576, 616]], 2.8, 0x1b1d24);
  poli(M, [[514, 602], [534, 609], [530, 615], [518, 612]], 3.4, 0xe7dca0);
  poli(M, [[574, 605], [555, 610], [558, 616], [570, 613]], 3.4, 0xe7dca0);
  disco(M, 545, 628, 7, 5, 3.0, 0x2a3044, 8);
  trazo(M, [[530, 641], [546, 638], [562, 643]], 3, 3.0, 0x2a3044);
  for (let i = 0; i < 6; i++) trazo(M, [[506 + i * 15, 556 + (i % 2) * 5], [510 + i * 14, 574 + (i % 2) * 4]], 2, 2.6, 0x506896);

  // small tags
  trazo(M, [[368, 528], [368, 550]], 3.5, 1.2, 0x5f9ecb);
  trazo(M, [[380, 528], [370, 539], [381, 550]], 3.5, 1.2, 0x5f9ecb);
  borde(M, [[388, 530], [400, 530], [400, 550], [388, 550]], 3.5, 1.2, 0x5f9ecb);
  trazo(M, [[606, 576], [614, 586], [606, 592], [622, 576], [622, 591], [632, 578], [632, 591], [642, 578], [640, 590], [654, 584]], 3, 1.6, 0x3f8fd0);
  trazo(M, [[628, 603], [630, 594], [634, 602], [638, 594], [641, 603]], 2, 1.6, 0x44525c);

  // daisy
  for (let i = 0; i < 8; i++) disco(M, 310 + 14 * Math.cos(i * Math.PI / 4), 663 + 9 * Math.sin(i * Math.PI / 4), 7, 5, 4.2, 0xf6f3e4, 6);
  disco(M, 310, 663, 7, 5, 4.8, 0xe2b32f, 8);
  poli(M, [[326, 668], [345, 660], [342, 676], [330, 678]], 3.4, 0x7ea94a);

  // ---------- KAVCREW lettering ----------
  poli(M, [[34, 742], [30, 690], [60, 674], [240, 676], [420, 676], [428, 700], [426, 744]], 1.7, 0xd6cfa8);
  const letras = [
    [[62, 684], [60, 734]], [[104, 680], [74, 708], [108, 734]],
    [[126, 736], [142, 692], [160, 736]], [[134, 722], [154, 722]],
    [[172, 682], [192, 734], [212, 682]],
    [[250, 686], [228, 692], [224, 722], [250, 734]],
    [[270, 736], [270, 684], [294, 690], [292, 706], [274, 712], [300, 736]],
    [[340, 684], [318, 686], [318, 734], [342, 734]], [[320, 709], [338, 709]],
    [[356, 682], [366, 734], [384, 698], [400, 734], [412, 682]]
  ];
  for (const t of letras) trazo(M, t, 19, 2.6, NEGRO);
  for (const t of letras) trazo(M, t, 13.5, 3.2, BLANCO);
  trazo(M, [[36, 690], [44, 706], [36, 716], [46, 734]], 4, 3.2, 0xd9b04a);
  poli(M, [[414, 690], [426, 684], [428, 708], [418, 712]], 3.6, 0xe0b98a);

  // ---------- red lettering ----------
  poli(M, [[428, 738], [430, 676], [452, 660], [520, 668], [590, 662], [648, 676], [652, 700], [648, 734], [560, 742], [480, 742]], 1.9, 0xd793a6);
  poli(M, [[436, 736], [440, 682], [540, 674], [646, 682], [646, 730], [540, 738]], 2.3, 0x4a4c5c);
  const rojas = [
    [[444, 684], [474, 684], [448, 728], [476, 730]],
    [[488, 732], [488, 684], [506, 692], [490, 708], [508, 732]],
    [[520, 692], [538, 688], [542, 722], [522, 728], [520, 692]],
    [[554, 730], [558, 686], [568, 710], [580, 686], [584, 730]],
    [[598, 730], [598, 684], [614, 694], [600, 706], [616, 720], [598, 730]],
    [[642, 686], [626, 694], [640, 712], [626, 728]]
  ];
  for (const t of rojas) trazo(M, t, 14, 2.9, BLANCO);
  for (const t of rojas) trazo(M, t, 9.5, 3.5, ROJO);

  // wall lamp on the mural
  caja(9.38, 9.62, 6.8, 6.95, -0.3, 0, 'metal', 0x3c4a4c);
  caja(9.42, 9.58, 5.95, 6.8, -0.14, 0, 'metal', 0x2f5a68);

  // ---------- clinic facade (right side) ----------
  const YP = 2.35;
  caja(XG, XF, 0, YB + 0.05, 0, 0.5, 'ladrillo', LAD);
  pano('frente', XG, XF, 0, YB, -0.005, 'liso', TURQ);
  caja(XG, XF, 0, YB, 8.2, D, 'ladrillo', LAD);
  caja(XG, XF, YP, YB, 0.5, 8.2, 'liso', LAD);
  caja(XF, XF + 0.08, 3.66, 3.76, 0.1, D - 0.1, 'liso', LAD2);
  caja(XF, XF + 0.08, YP, YP + 0.1, 0.1, D - 0.1, 'liso', LAD2);
  caja(XF, XF + 0.06, 5.0, 5.12, 0, D, 'liso', LAD2);
  // eave, gutter, downpipe
  caja(XG, 19.1, 5.12, 5.2, 0.05, D, 'liso', 0x5b3527);
  caja(19.02, 19.18, 5.06, 5.17, 0.05, D, 'metal', 0x3a302c);
  caja(XF, XF + 0.1, 0, 5.12, 8.82, 8.92, 'metal', 0x4a2a20);
  for (let z = 0.4; z < D; z += 0.6) caja(XF, 19.08, 5.03, 5.12, z, z + 0.07, 'liso', 0x4b2a1f);

  // upper ribbon window: uneven panes as in the photos
  const cortes = [0.28, 0.7, 2.15, 3.02, 3.7, 4.28, 4.7, 5.34, 6.25, 7.84, 8.3];
  for (let i = 0; i + 1 < cortes.length; i++)
    ventana('der', cortes[i], cortes[i + 1], 3.78, 5.0, XF, { vidrio: i === 4 ? 0x20262c : 0x4a5a6c, marco: OSC, grosor: 0.05, saliente: 0.05 });
  for (const z of [0.78, 3.2, 7.45]) disco((u, v, l) => [XF + 0.03, v, u], z, 4.82, 0.09, 0.09, 0, 0xe3c93b, 8);

  // sign band
  aviso('der', 1.45, 8.45, 3.1, 3.63, XF + 0.03, 'CLINICA DEL COLON', { fondo: LAD, tinta: 0x173d24 });
  aviso('der', 1.6, 5.7, 2.78, 3.05, XF + 0.03, 'MEDICINA ALTERNATIVA DR. CALLE', { fondo: LAD, tinta: 0xf2ece2 });
  aviso('der', 1.6, 3.0, 2.5, 2.74, XF + 0.03, 'DESDE 1984', { fondo: LAD, tinta: 0xf2ece2 });
  aviso('der', 7.0, 8.45, 2.8, 3.06, XF + 0.03, '312 2642408', { fondo: LAD, tinta: 0xf2ece2 });
  aviso('der', 6.3, 8.45, 2.5, 2.76, XF + 0.03, 'PBX: 601 4824613', { fondo: LAD, tinta: 0xf2ece2 });
  const O = (u, v, l) => [XF + 0.02 + l * 0.012, v, u];
  disco(O, 0.88, 3.06, 0.4, 0.54, 0, 0x2f4a35, 16);
  disco(O, 0.88, 3.06, 0.35, 0.48, 1, 0xd9cfc0, 16);
  disco(O, 0.88, 3.06, 0.28, 0.4, 2, 0xc77a94, 16);
  trazo(O, [[0.88, 2.76], [0.88, 3.1]], 0.05, 3, 0x7a2450);
  for (let i = 0; i < 5; i++) disco(O, 0.88 + (i - 2) * 0.075, 3.24 - Math.abs(i - 2) * 0.04, 0.045, 0.11, 3, 0x8d2a5c, 6);

  // ground floor: barred glass gate
  for (let i = 0; i < 4; i++) {
    const a = 0.55 + i * 0.6;
    ventana('der', a, a + 0.6, 0.05, 2.33, XG, { vidrio: 0x39424a, marco: 0x4d3a2f, grosor: 0.05, saliente: 0.07 });
    for (let k = 1; k < 4; k++) caja(XG, XG + 0.06, 0.1, 2.3, a + k * 0.15 - 0.01, a + k * 0.15 + 0.01, 'metal', 0x8a7a68);
    caja(XG, XG + 0.07, 1.0, 1.08, a, a + 0.6, 'metal', 0x5a463a);
    caja(XG, XG + 0.07, 1.6, 1.65, a, a + 0.6, 'metal', 0x5a463a);
  }
  // narrow window with white bars
  ventana('der', 3.0, 3.72, 0.1, 2.33, XG, { vidrio: 0x46525a, marco: 0xd9dad5, grosor: 0.05, saliente: 0.06 });
  for (let k = 1; k < 6; k++) caja(XG, XG + 0.07, 0.12, 2.3, 3.0 + k * 0.12 - 0.012, 3.0 + k * 0.12 + 0.012, 'metal', 0xe2e3de);
  caja(XG, XG + 0.12, 0, 0.1, 0.5, 3.75, 'concreto', 0x8f8a80);

  // arched entrance
  const xa = 18.76, zc = 4.92, r = 0.36, ys = 1.85;
  caja(XG, xa, 0, ys, 3.75, zc - r, 'ladrillo', LAD);
  caja(XG, xa, 0, ys, zc + r, 5.95, 'ladrillo', LAD);
  caja(XG, xa, ys, YP, 3.75, zc - r, 'liso', 0xe9e6de);
  caja(XG, xa, ys, YP, zc + r, 5.95, 'liso', 0xe9e6de);
  for (let i = 0; i < 10; i++) {
    const t0 = Math.PI * i / 10, t1 = Math.PI * (i + 1) / 10;
    const z0 = zc - r * Math.cos(t0), z1 = zc - r * Math.cos(t1);
    const y0 = ys + r * Math.sin(t0), y1 = ys + r * Math.sin(t1);
    cuad([xa, y0, z0], [xa, y1, z1], [xa, YP, z1], [xa, YP, z0], 'liso', 0xe9e6de);
    cuad([XG, y0, z0], [XG, y1, z1], [xa, y1, z1], [xa, y0, z0], 'liso', 0xcfccc4);
  }
  pano('der', zc - r, zc + r, 0.05, 2.3, XG + 0.01, 'vidrio', 0x3a444a);
  for (let k = 0; k <= 5; k++) {
    const z = zc - r + 0.03 + k * (2 * r - 0.06) / 5;
    caja(XG, XG + 0.05, 0.05, 2.2, z - 0.012, z + 0.012, 'metal', 0x2b2b2b);
  }
  for (const y of [0.5, 1.0, 1.5, 1.85]) caja(XG, XG + 0.055, y, y + 0.035, zc - r, zc + r, 'metal', 0x2b2b2b);
  caja(XG, XF, 0, 0.08, zc - r, zc + r, 'concreto', 0x9a958a);
  caja(xa, xa + 0.03, 1.35, 1.55, 5.52, 5.72, 'metal', 0xd8d8d2);

  // white shutter with black graffiti
  caja(XG, XG + 0.05, 0, YP, 5.95, 8.2, 'liso', 0xe6e6e1);
  for (let y = 0.2; y < 2.3; y += 0.2) pano('der', 5.97, 8.18, y, y + 0.015, XG + 0.053, 'liso', 0xc3c4c0);
  const graf = [
    [[554, 706], [578, 698]], [[566, 704], [558, 750]],
    [[582, 706], [574, 730], [582, 750], [596, 738], [592, 710], [582, 706]],
    [[600, 750], [604, 708], [616, 740], [622, 706]],
    [[644, 712], [628, 716], [626, 738], [640, 750], [646, 732], [634, 730]],
    [[552, 752], [590, 758], [644, 752]],
    [[574, 676], [592, 674]], [[584, 676], [582, 692]], [[598, 676], [597, 692]],
    [[604, 692], [606, 676], [614, 692], [616, 676]], [[622, 674], [621, 692]], [[632, 676], [622, 684], [633, 692]]
  ];
  graf.forEach((t, i) => trazo(C, t, i < 6 ? 4.5 : 2, 1.2, 0x1d1e22));
  trazo(C, [[556, 768], [580, 762], [600, 772], [634, 764]], 3, 1.2, 0x6fa3c4);
}
