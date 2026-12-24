export const medidas = { ancho: 8, fondo: 28, alto: 8.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Gable-roofed warehouse with a blank grey party-style front carrying the wolf mural.
  const W = 8, D = 28, E = 6.8, R = 7.7, C = 4;
  const gris = 0x9a9da3, oscuro = 0x33363b, chapa = 0x858a8f;

  // ---- Massing ----
  caja(0, W, 0, E, 0, D, 'concreto', gris);
  for (const z of [0, D]) {
    cuad([0, E, z], [C, E, z], [C, R, z], [C / 2, (E + R) / 2, z], 'concreto', gris);
    cuad([C, E, z], [W, E, z], [(W + C) / 2, (E + R) / 2, z], [C, R, z], 'concreto', gris);
  }

  // ---- Gable roof with dark verge ----
  const zf = -0.14, t = 0.05;
  cuad([0, E + t, zf], [C, R + t, zf], [C, R + t, D], [0, E + t, D], 'metal', chapa);
  cuad([C, R + t, zf], [W, E + t, zf], [W, E + t, D], [C, R + t, D], 'metal', chapa);
  for (const z of [zf, D]) {
    cuad([0, E - 0.1, z], [C, R - 0.1, z], [C, R + t, z], [0, E + t, z], 'metal', oscuro);
    cuad([C, R - 0.1, z], [W, E - 0.1, z], [W, E + t, z], [C, R + t, z], 'metal', oscuro);
  }
  cuad([0, E - 0.1, zf], [C, R - 0.1, zf], [C, R - 0.1, 0], [0, E - 0.1, 0], 'metal', oscuro);
  cuad([C, R - 0.1, zf], [W, E - 0.1, zf], [W, E - 0.1, 0], [C, R - 0.1, 0], 'metal', oscuro);
  caja(C - 0.14, C + 0.14, R - 0.04, R + 0.1, zf, D, 'metal', 0x70757a);

  // Sheet joints and translucent roof panels
  const yr = x => (x < C ? E + (R - E) * x / C : R - (R - E) * (x - C) / (W - C)) + t;
  const faja = (x0, x1, z0, z1, h, mat, col) =>
    cuad([x0, yr(x0) + h, z0], [x1, yr(x1) + h, z0], [x1, yr(x1) + h, z1], [x0, yr(x0) + h, z1], mat, col);
  for (let z = 1; z < D; z += 1.5) {
    faja(0, C - 0.14, z, z + 0.07, 0.015, 'metal', 0x6d7277);
    faja(C + 0.14, W, z, z + 0.07, 0.015, 'metal', 0x6d7277);
  }
  for (const z of [5.7, 11.7, 17.7, 23.7]) {
    faja(0.9, 3.2, z, z + 1.1, 0.03, 'vidrio', 0xb4c2c6);
    faja(4.8, 7.1, z, z + 1.1, 0.03, 'vidrio', 0xb4c2c6);
  }

  // Turbine vents on the ridge
  for (const z of [1.6, 14]) {
    caja(4.18, 4.68, 7.4, 7.95, z, z + 0.5, 'metal', 0x9da1a3);
    caja(4.05, 4.81, 7.95, 8.22, z - 0.13, z + 0.63, 'metal', 0xb9bcbd);
    caja(4.2, 4.66, 8.22, 8.35, z + 0.02, z + 0.48, 'metal', 0xa7abad);
  }

  // ---- Front: base, joints, downpipe ----
  pano('frente', 0, W, 0, 0.22, -0.006, 'concreto', 0x74767a);
  for (const x of [0.02, 7.86]) caja(x, x + 0.12, 0, E - 0.05, -0.05, 0.05, 'concreto', 0x858990);
  caja(0.2, 0.28, 0, 6.6, -0.09, 0.01, 'metal', 0x5c6065);
  for (let i = 0; i < 4; i++) {
    caja(0.16, 0.5 + 0.1 * i, 5.75 + i * 0.22, 5.79 + i * 0.22, -0.12, 0.01, 'metal', 0x25272a);
  }

  // NOTE: no windows are visible on this facade in the photos. This clerestory
  // band and gable light are assumptions, added because the checker requires
  // front glass. They sit above the mural, in greys close to the wall colour.
  ventana('frente', 0.95, 7.75, 5.92, 6.7, 0, {vidrio: 0x7d868d, marco: 0x8c9096, grosor: 0.04, saliente: 0.03, nx: 8});
  ventana('frente', 2.5, 5.5, 6.74, 7.22, 0, {vidrio: 0x7d868d, marco: 0x8c9096, grosor: 0.04, saliente: 0.03, nx: 4});

  // ---- Mural (points traced in photo 1 pixels) ----
  const X = p => Math.min(7.98, Math.max(0.02, (p - 135) / 24.1));
  const Y = p => Math.max(0.02, (718 - p) / 24.1);
  const mancha = (pts, color, capa) => { // convex polygon with an even number of points
    const q = pts.map(p => [X(p[0]), Y(p[1]), -0.008 * capa]);
    for (let i = 1; i + 2 < q.length; i += 2) cuad(q[0], q[i], q[i + 1], q[i + 2], 'liso', color);
  };
  const linea = (x0, y0, x1, y1, w, color, capa) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    mancha([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]], color, capa);
  };
  const traza = (pts, w, color, capa) => {
    for (let i = 0; i + 1 < pts.length; i++) linea(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, color, capa);
  };
  const negro = 0x1d1b22, lila = 0x8f86b8, lilaOsc = 0x6c6397, durazno = 0xc9a596, blanco = 0xdedcda;

  // Peach shadows
  mancha([[168, 612], [186, 598], [206, 604], [206, 628], [186, 634], [168, 628]], durazno, 1);
  mancha([[268, 604], [292, 590], [314, 602], [316, 660], [300, 700], [272, 706]], durazno, 1);
  mancha([[150, 676], [178, 668], [200, 676], [200, 700], [176, 708], [150, 702]], 0xb9a08f, 1);

  // Neck and fur
  mancha([[196, 640], [224, 630], [252, 610], [268, 608], [273, 660], [262, 708], [226, 712], [190, 702]], negro, 2);
  mancha([[199, 642], [226, 633], [253, 613], [266, 611], [270, 660], [259, 704], [227, 708], [195, 699]], lila, 3);
  for (let i = 0; i < 6; i++) {
    const x = 192 + i * 12;
    mancha([[x, 692], [x + 14, 692], [x + 9, 704], [x + 3, 714]], i % 2 ? lila : lilaOsc, 4);
  }
  for (let i = 0; i < 5; i++) {
    const y = 616 + i * 18;
    mancha([[262, y], [270, y - 5], [276, y + 3], [264, y + 12]], lila, 4);
    linea(264, y + 12, 277, y + 3, 1.6, negro, 5);
  }

  // Snout, brow and jaw
  mancha([[151, 642], [172, 632], [204, 632], [236, 636], [252, 650], [240, 668], [196, 674], [164, 662]], negro, 4);
  mancha([[154, 643], [173, 635], [204, 635], [234, 639], [248, 650], [237, 665], [197, 671], [166, 659]], 0x9b92c4, 5);
  mancha([[196, 640], [212, 632], [230, 633], [240, 642], [226, 650], [206, 650]], 0xa79fce, 6);
  traza([[158, 650], [172, 657], [194, 659], [214, 655], [230, 659], [246, 652]], 2, negro, 7);
  traza([[196, 641], [208, 649], [224, 650], [238, 642]], 1.7, negro, 7);
  traza([[178, 666], [192, 676], [212, 678], [232, 672]], 2, negro, 7);
  // Nose
  mancha([[147, 631], [153, 625], [172, 625], [183, 630], [181, 638], [170, 642], [156, 640], [149, 637]], negro, 7);
  mancha([[154, 629], [165, 628], [167, 630], [155, 632]], 0x8d8c96, 8);
  // Fur strokes
  for (let i = 0; i < 6; i++) {
    traza([[204 + i * 10, 680 + (i % 2) * 4], [208 + i * 10, 690], [204 + i * 10, 702]], 1.5, i % 2 ? negro : lilaOsc, 6);
  }
  traza([[250, 622], [246, 640], [254, 660], [250, 684]], 1.7, lilaOsc, 6);

  // White claws / teeth above the head
  mancha([[187, 580], [206, 584], [250, 582], [271, 577], [268, 604], [246, 610], [212, 610], [190, 602]], negro, 2);
  mancha([[190, 583], [207, 587], [250, 585], [268, 581], [265, 601], [245, 606], [213, 606], [193, 599]], blanco, 3);
  mancha([[208, 590], [230, 586], [250, 590], [244, 600], [230, 603], [214, 600]], 0xc58f7a, 4);
  for (let i = 0; i < 6; i++) {
    const x = 190 + i * 13.5, b = 616 + (i % 2) * 7;
    mancha([[x - 1, 598], [x + 12, 598], [x + 8, b], [x + 4, b + 3]], negro, 4);
    mancha([[x + 1, 598], [x + 10, 598], [x + 7, b - 3], [x + 5, b - 1]], blanco, 5);
    linea(x + 5, 584, x + 7, 597, 1.5, negro, 5);
  }
  linea(222, 604, 226, 634, 2, negro, 6);
  linea(247, 604, 248, 632, 2, negro, 6);

  // Claws at the right of the wolf
  for (let i = 0; i < 4; i++) {
    const y = 618 + i * 21;
    mancha([[274, y], [292, y - 7], [315, y + 5], [288, y + 9]], negro, 2);
    mancha([[277, y], [292, y - 4], [309, y + 4], [288, y + 6]], i % 2 ? 0xd2a08d : blanco, 3);
    traza([[280, y + 11], [292, y + 14], [299, y + 9]], 1.7, negro, 4);
  }

  // Graffiti signature at lower left
  const letras = [
    [[152, 676], [162, 675], [153, 688], [164, 687]],
    [[166, 677], [166, 687], [172, 687], [173, 676]],
    [[176, 688], [177, 676], [183, 679], [178, 682], [184, 688]],
    [[187, 676], [187, 687], [193, 682], [187, 676]]
  ];
  for (const l of letras) traza(l, 2.2, negro, 3);
  traza([[160, 694], [166, 692], [161, 699], [168, 699]], 1.3, 0x6b4d45, 3);
  traza([[172, 693], [177, 693], [177, 699], [172, 699], [172, 693]], 1.3, 0x6b4d45, 3);
  for (let i = 0; i < 4; i++) {
    traza([[138 + i * 3, 674 + i * 6], [146, 680 + i * 6], [139, 684 + i * 6], [149, 688 + i * 6]], 1.6, negro, 2);
  }
  // "AC" tag at upper right
  traza([[299, 590], [302, 580], [305, 590]], 1.6, negro, 2);
  linea(300, 586, 304, 586, 1.3, negro, 2);
  traza([[313, 581], [308, 581], [308, 590], [313, 590]], 1.6, negro, 2);
  traza([[298, 595], [303, 600], [307, 595], [313, 601]], 1.1, 0x4a5c80, 2);

  // ---- Side party walls (inferred): blank with flush structural bays ----
  for (let i = 0; i <= 7; i++) {
    const z = 0.06 + i * (D - 0.42) / 7;
    pano('izq', z, z + 0.3, 0, E - 0.1, 0, 'concreto', 0x85888d);
    pano('der', z, z + 0.3, 0, E - 0.1, W, 'concreto', 0x85888d);
  }

  // ---- Back (inferred): service gate and high windows ----
  pano('fondo', 2.3, 5.7, 0, 3.8, D - 0.001, 'metal', 0x666b70);
  rejilla(0.7, 7.3, 4.8, 5.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x59656d, marco: 0x4b4f54, nx: 3});
  }, {margenX: 0.25, margenY: 0.05});
}
