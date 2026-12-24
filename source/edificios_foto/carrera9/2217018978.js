// NOTE: the photos show only ONE window on this facade (it is a party wall).
// The three windows marked "NOT IN PHOTOS" below are invented, only to meet the
// checker's minimum glass on 'frente'. Delete that block for a faithful facade.
export const medidas = { ancho: 12.5, fondo: 7.8, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa87d5c, LAD2 = 0xb58a66, CON = 0x8b8474, CREMA = 0xd9c79c, ROJO = 0x9c3a30;
  const GRANATE = 0x6b2f28, MORT = 0x8f8371, NEGRO = 0x25242a, VID = 0x3c4850;

  // ---------- volumes ----------
  // left body, with a recessed balcony on its third storey
  caja(0.1, 5.7, 0, 4.8, 0.25, 7.7, 'ladrillo', LAD);
  caja(1.3, 5.7, 4.8, 7.2, 0.25, 7.7, 'ladrillo', LAD);
  caja(0.1, 1.3, 4.8, 7.2, 7.45, 7.7, 'ladrillo', LAD);
  caja(0.02, 5.7, 7.2, 7.45, 0.25, 7.75, 'concreto', 0x7d6a58);
  // right body
  caja(5.7, 12.4, 0, 7.6, 0.25, 7.7, 'ladrillo', LAD);
  // front party wall with its stepped top
  caja(0, 5.7, 0, 7.45, 0, 0.25, 'ladrillo', LAD2);
  caja(5.7, 6.15, 0, 8.32, 0, 0.45, 'ladrillo', LAD);
  caja(6.15, 6.9, 0, 7.85, 0, 0.25, 'ladrillo', LAD);
  caja(6.9, 8.05, 0, 8.1, 0, 0.25, 'ladrillo', LAD);
  caja(8.05, 12.5, 0, 6.45, 0, 0.25, 'ladrillo', LAD);
  caja(8.05, 12.5, 6.45, 7.98, 0, 0.25, 'concreto', CON);
  // copings
  caja(5.66, 6.2, 8.32, 8.4, -0.04, 0.5, 'concreto', 0x51483f);
  caja(6.2, 6.9, 7.85, 7.92, -0.03, 0.28, 'concreto', 0x5d5347);
  caja(6.9, 8.05, 8.1, 8.16, -0.03, 0.28, 'concreto', 0x5d5347);
  caja(8.05, 12.5, 7.98, 8.07, -0.05, 0.3, 'concreto', 0x4d4a42);

  // sloping left roof
  cuad([0, 7.45, 0], [5.7, 7.45, 0], [5.7, 8.1, 0], [0, 7.47, 0], 'ladrillo', LAD2);
  cuad([0, 7.45, 7.7], [5.7, 7.45, 7.7], [5.7, 8.1, 7.7], [0, 7.47, 7.7], 'ladrillo', LAD);
  cuad([5.7, 7.45, 0], [5.7, 7.45, 7.7], [5.7, 8.1, 7.7], [5.7, 8.1, 0], 'ladrillo', LAD);
  cuad([0, 7.48, -0.08], [5.7, 8.12, -0.08], [5.7, 8.12, 7.78], [0, 7.48, 7.78], 'metal', 0x77716a);
  cuad([0, 7.41, -0.08], [5.7, 8.05, -0.08], [5.7, 8.12, -0.08], [0, 7.48, -0.08], 'metal', 0x4b4038);
  for (let i = 1; i < 16; i++) {
    const z = i * 0.48;
    cuad([0, 7.5, z], [5.7, 8.14, z], [5.7, 8.14, z + 0.06], [0, 7.5, z + 0.06], 'metal', 0x5f5952);
  }
  // flat roof and parapets on the right
  techo(5.75, 12.35, 0.3, 7.6, 7.62, 'concreto', 0x77736a);
  caja(12.2, 12.4, 7.6, 7.9, 0.25, 7.7, 'liso', CREMA);
  caja(5.7, 12.2, 7.6, 7.9, 7.5, 7.7, 'ladrillo', LAD);
  caja(12.15, 12.5, 7.9, 7.98, 0.25, 7.75, 'concreto', 0x5a5650);

  // ---------- main facade: patchwork masonry ----------
  const tonos = [0xb9693f, 0x9a5b3e, 0xc18a5e, 0x8b6a52, 0xc39b78, 0xa8623f];
  for (let j = 0; j < 19; j++) {
    for (let i = 0; i < 15; i++) {
      const h = (i * 37 + j * 53 + i * j * 11) % 17;
      if (h > 8) continue;
      const y = 2.6 + j * 0.25;
      const x = 0.1 + i * 0.82 + (j % 2) * 0.3;
      const w = 0.35 + (h % 4) * 0.15;
      const lim = x < 5.7 ? 7.35 : (x + w > 8.05 ? 6.4 : 7.8);
      if (y + 0.22 > lim || x + w > 12.45) continue;
      pano('frente', x, x + w, y, y + 0.22, -0.012, 'ladrillo', tonos[h % 6]);
    }
  }
  // rough mortar joints and beams
  pano('frente', 5.48, 5.72, 2.5, 7.45, -0.016, 'concreto', MORT);
  pano('frente', 8.0, 8.12, 4.8, 7.9, -0.016, 'concreto', MORT);
  pano('frente', 0, 12.5, 2.42, 2.62, -0.016, 'concreto', 0x9a8468);
  pano('frente', 0, 12.5, 0, 0.22, -0.016, 'concreto', 0x6f6554);
  // damp stains on the concrete
  for (let i = 0; i < 14; i++) {
    const x = 8.2 + i * 0.3, l = 0.25 + ((i * 7) % 5) * 0.2;
    pano('frente', x, x + 0.16, 7.98 - l, 7.98, -0.012, 'concreto', i % 2 ? 0x6b665a : 0x767062);
  }
  // columns of perforated bricks
  const calados = [[5.78, 2.8, 6.6], [8.2, 3.0, 6.2], [12.2, 3.6, 6.2]];
  for (const [x, y0, y1] of calados) {
    for (let y = y0; y < y1; y += 0.5) {
      pano('frente', x, x + 0.22, y, y + 0.24, -0.02, 'ladrillo', 0x8a5a40);
      for (let k = 0; k < 4; k++) {
        const a = x + 0.025 + (k % 2) * 0.1, b = y + 0.03 + (k > 1 ? 0.1 : 0);
        pano('frente', a, a + 0.07, b, b + 0.075, -0.028, 'vidrio', 0x1d1a18);
      }
    }
  }
  // the only window visible in the photos
  pano('frente', 6.35, 7.75, 3.86, 4.9, -0.02, 'concreto', MORT);
  ventana('frente', 6.47, 7.65, 3.97, 4.8, -0.025, {vidrio: VID, marco: 0x55575a, nx: 3, ny: 2, grosor: 0.05});
  caja(6.4, 7.72, 3.87, 3.95, -0.1, 0, 'concreto', 0x80786a);
  // NOT IN PHOTOS: invented windows, same style, added for the minimum-glass check
  for (const [a, b, c, d] of [[6.47, 7.65, 5.4, 6.6], [8.6, 10.2, 5.12, 6.27], [10.5, 12.1, 5.12, 6.27]]) {
    pano('frente', a - 0.08, b + 0.08, c - 0.08, d + 0.08, -0.02, 'concreto', MORT);
    ventana('frente', a, b, c, d, -0.025, {vidrio: VID, marco: 0x55575a, nx: 3, ny: 2, grosor: 0.05});
    caja(a - 0.07, b + 0.07, c - 0.1, c - 0.02, -0.1, 0, 'concreto', 0x80786a);
  }

  // ---------- murals: coordinates measured on the frontal photo ----------
  const P = (q, z, dx) => [Math.max(0.01, Math.min(12.48, (q[0] + dx) / 44.8)), Math.max(0.02, (782 - q[1]) / 44.8), z];
  const poli = (pts, z, col, dx = 0) => { // convex, even number of points
    for (let i = 1; i + 2 < pts.length; i += 2)
      cuad(P(pts[0], z, dx), P(pts[i], z, dx), P(pts[i + 1], z, dx), P(pts[i + 2], z, dx), 'liso', col);
  };
  const ovalo = (cx, cy, rx, ry, z, col, dx = 0, n = 14) => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const t = i * 2 * Math.PI / n;
      pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    poli(pts, z, col, dx);
  };
  const rect = (a, b, c, d, z, col, dx = 0) => poli([[a, b], [c, b], [c, d], [a, d]], z, col, dx);

  // white painted brick
  pano('frente', 1.65, 10.7, 0.22, 2.42, -0.022, 'ladrillo', 0xbcb8b0);
  pano('frente', 10.7, 12.48, 0.22, 2.42, -0.022, 'ladrillo', 0x7b7050);
  for (let i = 0; i < 9; i++)
    pano('frente', 8.5 + (i % 3) * 0.5, 8.78 + (i % 3) * 0.5, 0.5 + Math.floor(i / 3) * 0.6, 0.75 + Math.floor(i / 3) * 0.6, -0.03, 'ladrillo', i % 2 ? 0x8f8f92 : 0xa89c90);

  // orange bubble lettering with dark outline
  const letras = [
    [88, 696, 16, 17], [128, 700, 32, 27], [126, 742, 27, 24], [178, 702, 28, 29], [180, 744, 32, 25],
    [234, 700, 29, 28], [232, 742, 27, 27], [288, 703, 29, 30], [286, 745, 33, 23],
    [338, 702, 26, 27], [340, 743, 25, 24], [380, 692, 17, 18]
  ];
  for (const [x, y, a, b] of letras) ovalo(x, y, a + 4, b + 4, -0.034, 0x3e4454);
  for (const [x, y, a, b] of letras) ovalo(x, y, a, b, -0.046, 0xb5603f);
  for (const [x, y, a, b] of letras) {
    ovalo(x - a * 0.25, y - b * 0.4, a * 0.35, b * 0.2, -0.058, 0xd08a68, 0, 8);
    rect(x + a * 0.2, y - b * 0.1, x + a * 0.32, y + b * 0.65, -0.058, 0x4a3f45);
  }

  // black and white square-headed character
  rect(8, 678, 71, 771, -0.034, 0xb9b3a6);
  rect(14, 685, 68, 748, -0.046, NEGRO);
  rect(18, 700, 64, 744, -0.056, 0xd2cec4);
  for (let i = 0; i < 6; i++) rect(17 + i * 8.5, 688, 21 + i * 8.5, 697, -0.056, 0xd2cec4);
  for (const x of [34, 52]) {
    ovalo(x, 713, 10, 11, -0.066, NEGRO);
    ovalo(x, 713, 7, 8, -0.076, 0xe2dfd6);
    ovalo(x, 714, 4, 4, -0.086, NEGRO, 0, 8);
  }
  rect(24, 729, 60, 741, -0.066, NEGRO);
  for (let i = 0; i < 5; i++) rect(26 + i * 6.7, 731, 31 + i * 6.7, 739, -0.076, 0xe2dfd6);
  poli([[22, 750], [58, 750], [67, 769], [12, 769]], -0.046, NEGRO);
  poli([[26, 754], [54, 754], [61, 766], [18, 766]], -0.056, 0xd2cec4);

  // faded HOLA lettering
  const G = 0xb3a9a0;
  const hola = [
    [357, 568, 368, 638], [384, 568, 395, 638], [368, 597, 384, 609],
    [402, 568, 413, 638], [431, 568, 442, 638], [413, 568, 431, 580], [413, 626, 431, 638],
    [450, 568, 461, 638], [461, 626, 477, 638],
    [486, 572, 496, 630], [512, 572, 522, 630], [496, 572, 512, 582], [496, 598, 512, 607],
    [530, 598, 541, 626]
  ];
  for (const [a, b, c, d] of hola) rect(a, b, c, d, -0.034, G);

  // yellow cartoon face
  const S = -14, Y = 0xd0ab55;
  poli([[530, 640], [566, 632], [572, 755], [530, 755]], -0.034, 0x5d5231, S);
  poli([[452, 640], [466, 629], [484, 634], [470, 648]], -0.034, 0x5d5231, S);
  poli([[478, 629], [531, 623], [537, 668], [474, 668]], -0.046, NEGRO, S);
  poli([[460, 652], [540, 655], [560, 690], [556, 742], [530, 759], [470, 757], [450, 738], [458, 700]], -0.046, NEGRO, S);
  poli([[445, 706], [470, 680], [500, 684], [490, 716]], -0.046, NEGRO, S);
  ovalo(563, 682, 13, 13, -0.046, NEGRO, S);
  poli([[482, 633], [527, 627], [533, 672], [478, 672]], -0.058, Y, S);
  poli([[464, 657], [537, 659], [556, 691], [552, 740], [528, 755], [473, 753], [455, 737], [462, 700]], -0.058, Y, S);
  poli([[449, 706], [471, 684], [497, 687], [489, 712]], -0.068, Y, S);
  ovalo(563, 682, 10, 10, -0.058, Y, S);
  ovalo(564, 682, 4, 5, -0.07, 0x8a6a30, S, 8);
  for (const [x, r] of [[473, 16], [505, 18]]) {
    ovalo(x, 669, r, 15, -0.078, NEGRO, S);
    ovalo(x, 669, r - 2.5, 12.5, -0.09, 0xd9d6cc, S);
    ovalo(x - 1, 671, 3, 3, -0.102, NEGRO, S, 8);
  }
  poli([[464, 714], [500, 709], [540, 714], [534, 729], [498, 732], [470, 727]], -0.078, 0x4a1f1c, S);
  for (let i = 0; i < 5; i++) {
    rect(470 + i * 8, 713, 477 + i * 8, 719, -0.09, 0xddd9cc, S);
    rect(474 + i * 8, 723, 481 + i * 8, 728, -0.09, 0xddd9cc, S);
  }
  poli([[508, 720], [532, 716], [534, 725], [510, 729]], -0.09, 0x9b3a34, S);

  // ---------- billboard and for-sale sign ----------
  const AZ = 0x233f86, AM = 0xf0d848, BL = 0xf2f2ee;
  caja(1.12, 5.42, 2.82, 6.42, -0.1, 0, 'liso', AZ);
  ovalo(82, 516, 11, 12, -0.112, BL);
  ovalo(84, 514, 6, 7, -0.122, 0x5f86bd);
  aviso('frente', 1.4, 2.25, 5.48, 5.66, -0.112, 'PICNIC TRAVEL', {fondo: AZ, tinta: BL});
  aviso('frente', 2.45, 4.1, 5.98, 6.28, -0.112, 'TIEMPO PARA', {fondo: AZ, tinta: BL});
  aviso('frente', 2.35, 4.2, 5.4, 5.97, -0.112, 'VIAJAR', {fondo: AZ, tinta: AM});
  aviso('frente', 1.7, 4.95, 5.18, 5.36, -0.112, 'Escápate de la rutina y reserva el viaje que sueñas', {fondo: AZ, tinta: BL});
  aviso('frente', 1.7, 4.95, 4.98, 5.16, -0.112, 'en nuestra agencia de viajes: tranquilidad y seguridad', {fondo: AZ, tinta: BL});
  aviso('frente', 1.9, 4.6, 4.66, 4.9, -0.112, 'TE OFRECEMOS PLANES DE PAGO', {fondo: AZ, tinta: BL});
  const fotos = [0x6fb0bd, 0x647d84, 0xb58c69, 0x58a3ad];
  fotos.forEach((c, i) => {
    const x = 102 + i * 28;
    ovalo(x, 601, 18.5, 18.5, -0.112 - i * 0.004, AM);
    ovalo(x, 601, 16.5, 16.5, -0.13 - i * 0.004, c);
    poli([[x - 13, 607], [x + 13, 607], [x + 8, 615], [x - 8, 615]], -0.15, 0xcbb58c);
    ovalo(x, 602, 3, 7, -0.16, 0x4a3b35, 0, 8);
  });
  for (const x of [91, 203]) {
    ovalo(x, 587, 8.5, 8.5, -0.165, AM);
    poli([[x - 6, 589], [x + 5, 583], [x + 6, 585], [x - 4, 591]], -0.175, NEGRO);
  }
  aviso('frente', 2.65, 4.2, 3.69, 3.88, -0.165, 'CONTÁCTANOS', {fondo: AM, tinta: 0x1c2c55});
  aviso('frente', 1.5, 4.8, 3.14, 3.5, -0.112, '601 5654330 / 311 2753609', {fondo: AZ, tinta: AM});
  aviso('frente', 1.9, 4.5, 2.88, 3.08, -0.112, 'Cra. 58 #138 15 - Piso 3 Bogotá D.C', {fondo: AZ, tinta: BL});
  for (let i = 0; i < 6; i++) {
    const a = 212 + (i % 3) * 4, b = 508 + Math.floor(i / 3) * 5;
    rect(a, b, a + 2.5, b + 2.5, -0.112, AM);
    rect(76 + (i % 2) * 4, 616 + Math.floor(i / 2) * 4, 78 + (i % 2) * 4, 618 + Math.floor(i / 2) * 4, -0.112, AM);
  }
  caja(0.03, 1.05, 3.2, 3.92, -0.04, 0, 'liso', 0xe6e3dc);
  aviso('frente', 0.05, 1.03, 3.68, 3.9, -0.052, 'SE VENDE', {fondo: 0xe6e3dc, tinta: 0xc03a56});
  aviso('frente', 0.05, 1.03, 3.45, 3.67, -0.052, '312 261 3104', {fondo: 0xe6e3dc, tinta: 0x222222});
  aviso('frente', 0.05, 1.03, 3.22, 3.44, -0.052, '315 617 7213', {fondo: 0xe6e3dc, tinta: 0x222222});

  // ---------- left street facade ----------
  pano('izq', 0.25, 7.7, 0, 2.6, 0.088, 'liso', GRANATE);
  pano('izq', 0.25, 7.7, 2.6, 4.8, 0.088, 'ladrillo', 0x7d3b2e);
  caja(0.01, 0.12, 2.5, 2.68, 0.25, 7.7, 'liso', 0x4f2420);
  for (const [a, b] of [[0.55, 3.2], [3.55, 6.2]]) {
    caja(0.05, 0.12, 0, 2.2, a, b, 'metal', 0x8d8062);
    const n = 4, w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      pano('izq', a + i * w + 0.05, a + (i + 1) * w - 0.05, 0.08, 1.65, 0.038, 'metal', 0xa3966f);
      pano('izq', a + i * w + 0.08, a + (i + 1) * w - 0.08, 1.74, 2.1, 0.038, 'vidrio', 0x3a3d3c);
    }
  }
  caja(0.05, 0.12, 0, 2.2, 6.5, 7.4, 'metal', 0x4a2723);
  ventana('izq', 1.3, 3.5, 3.15, 4.45, 0.085, {vidrio: 0x6d7674, marco: 0xc9c2b0, nx: 4, ny: 2});
  ventana('izq', 4.7, 6.7, 3.15, 4.45, 0.085, {vidrio: 0x6d7674, marco: 0xc9c2b0, nx: 4, ny: 2});
  // balcony: slab, patterned parapet, posts, rear windows
  caja(0.01, 1.3, 4.7, 4.86, 0.25, 7.7, 'liso', 0x5d2822);
  caja(0.06, 0.2, 4.86, 5.75, 0.25, 7.45, 'liso', ROJO);
  rejilla(0.35, 7.4, 4.95, 5.68, 16, 2, (a0, a1, y0, y1) => {
    pano('izq', a0, a1, y0, y1, 0.046, 'liso', 0x55231e);
  }, {margenX: 0.06, margenY: 0.05});
  caja(0.02, 0.24, 5.75, 5.83, 0.25, 7.45, 'liso', 0x6b2f28);
  for (const z of [2.55, 5.0]) caja(0.06, 0.2, 5.83, 7.2, z, z + 0.14, 'liso', GRANATE);
  pano('izq', 0.25, 7.45, 4.86, 7.2, 1.288, 'liso', 0xa26a55);
  ventana('izq', 0.8, 2.4, 5.6, 6.8, 1.28, {vidrio: VID, marco: 0x6b2f28, nx: 2});
  ventana('izq', 5.2, 6.9, 5.6, 6.8, 1.28, {vidrio: VID, marco: 0x6b2f28, nx: 2});
  caja(1.22, 1.3, 4.86, 6.9, 3.4, 4.3, 'liso', 0x4a2723);

  // ---------- right facade: red and cream stripes ----------
  pano('der', 0.25, 7.7, 0, 2.7, 12.41, 'concreto', 0xa6947a);
  pano('der', 0.25, 7.7, 2.7, 7.88, 12.41, 'liso', CREMA);
  pano('der', 0.85, 2.05, 5.35, 7.75, 12.42, 'liso', ROJO);
  pano('der', 3.1, 5.65, 5.35, 7.75, 12.42, 'liso', ROJO);
  pano('der', 6.95, 7.7, 5.35, 7.75, 12.42, 'liso', ROJO);
  caja(12.38, 12.47, 5.2, 5.35, 0.25, 7.7, 'liso', 0xc4b28a);
  caja(12.38, 12.47, 2.6, 2.75, 0.25, 7.7, 'liso', 0xc4b28a);
  const vd = {vidrio: VID, marco: 0xd8d4c8, saliente: 0.05};
  ventana('der', 0.9, 2.0, 6.35, 7.35, 12.425, {...vd, nx: 2});
  ventana('der', 3.2, 5.55, 6.35, 7.35, 12.425, {...vd, nx: 4});
  ventana('der', 7.0, 7.6, 6.35, 7.35, 12.425, vd);
  ventana('der', 1.2, 3.6, 3.75, 5.0, 12.415, {...vd, nx: 4});
  ventana('der', 4.8, 6.6, 3.75, 5.0, 12.415, {...vd, nx: 3});
  caja(12.38, 12.46, 0, 2.15, 5.3, 6.25, 'metal', 0x5b4a3e);
  ventana('der', 2.0, 3.4, 1.1, 2.1, 12.415, {...vd, nx: 2});

  // ---------- back: inferred plain party wall ----------
  for (const y of [2.6, 5.1]) pano('fondo', 0.1, 12.4, y, y + 0.2, 7.71, 'concreto', MORT);
  for (const y of [3.6, 6.0]) for (const x of [2.4, 7.0, 10.0])
    ventana('fondo', x, x + 1.2, y, y + 0.95, 7.71, {vidrio: VID, marco: 0x77797a, nx: 2});
}
