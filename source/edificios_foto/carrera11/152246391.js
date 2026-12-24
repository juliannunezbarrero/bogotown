export const medidas = { ancho: 51.9, fondo: 60, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CLARO = 0xb4b6ba, GRIS = 0x737a84, JUNTA = 0x6d7075, NEGRO = 0x1d1f22;
  const VID = 0x3d4a50, TECHO = 0x85868a, MET = 0x9a9da1;
  const X0 = 7, X1 = 43, V0 = 11, V1 = 39, H = 8, ZF = 48;
  const YB = 0.68, YH = 5.3, YG = 2.2;

  // ---------- main volume ----------
  caja(X0, X1, 0, 7.6, 0.6, ZF, 'liso', CLARO);
  techo(X0 + 0.3, X1 - 0.3, 0.6, ZF - 0.3, 7.62, 'concreto', TECHO);
  // front frame: two piers and a deep header around the recessed glazing
  for (const [a, b] of [[X0, V0], [V1, X1]]) {
    caja(a, b, 0, YG, 0, 0.6, 'liso', GRIS);
    caja(a, b, YG, H, 0, 0.6, 'liso', CLARO);
  }
  caja(V0, V1, YH, H, 0, 0.6, 'liso', CLARO);
  cuad([V0, YH, 0], [V1, YH, 0], [V1, YH, 0.6], [V0, YH, 0.6], 'liso', 0x55585c);
  // parapets
  caja(X0, X0 + 0.3, 7.6, H, 0.6, ZF, 'liso', CLARO);
  caja(X1 - 0.3, X1, 7.6, H, 0.6, ZF, 'liso', CLARO);
  caja(X0 + 0.3, X1 - 0.3, 7.6, H, ZF - 0.3, ZF, 'liso', CLARO);
  // weathered coping line
  pano('frente', X0, X1, 7.92, 8, -0.012, 'liso', 0x77797b);

  // ---------- front cladding joints ----------
  const j = 0.018, pj = -0.012;
  for (const y of [7.48, 6.35]) pano('frente', X0, X1, y - j, y + j, pj, 'liso', JUNTA);
  for (const [a, b] of [[X0, V0], [V1, X1]]) {
    for (const y of [5.3, 4.3, 3.25, 2.2, 1.1])
      pano('frente', a, b, y - j, y + j, pj, 'liso', y < 2 ? 0x4d535b : JUNTA);
    const m = (a + b) / 2;
    pano('frente', m - j, m + j, 0, YH, pj, 'liso', JUNTA);
  }
  for (let x = X0 + 2; x < X1 - 0.5; x += 2)
    pano('frente', x - j, x + j, YH, 7.92, pj, 'liso', JUNTA);
  pano('frente', V0, V1, YH, YH + 0.09, pj, 'metal', 0x4b4e52);

  // ---------- recessed glazing ----------
  pano('frente', V0, V1, YB, YH, 0.58, 'vidrio', VID);
  caja(V0, V1, 0, 0.42, 0.22, 0.6, 'liso', 0x4a4f56);
  caja(V0, V1, 0.42, YB, 0.36, 0.6, 'liso', NEGRO);
  // ventilation grilles in the plinth
  for (let i = 0; i < 7; i++) {
    const a = V0 + 0.3 + i * 3.95;
    pano('frente', a, a + 3.7, 0.08, 0.37, 0.205, 'metal', 0x8b8e90);
    for (let k = 0; k < 4; k++)
      pano('frente', a, a + 3.7, 0.11 + k * 0.07, 0.135 + k * 0.07, 0.195, 'liso', 0x3a3d40);
  }

  // ---------- fruit mural applied on the glass ----------
  const X = px => Math.max(V0 + 0.02, Math.min(V1 - 0.02, V0 + (px - 105) / 1030 * (V1 - V0)));
  const Y = py => Math.max(YB + 0.01, Math.min(YH - 0.05, YB + (685 - py) * 0.0245));
  const Z = c => 0.565 - c * 0.011;
  const N = 16;
  // ellipse in picture coordinates, r = rotation
  const el = (cx, cy, rx, ry, col, c, r = 0) => {
    const p = [], cs = Math.cos(r), sn = Math.sin(r);
    for (let i = 0; i < N; i++) {
      const t = i / N * Math.PI * 2, u = Math.cos(t) * rx, v = Math.sin(t) * ry;
      p.push([X(cx + u * cs - v * sn), Y(cy + u * sn + v * cs), Z(c)]);
    }
    for (let i = 0; i < N / 2 - 1; i++)
      cuad(p[i], p[i + 1], p[N - 2 - i], p[N - 1 - i], 'liso', col);
  };
  // leaf from base to tip
  const hoja = (x0, y0, x1, y1, w, col, c) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w, ny = dx / l * w, mx = x0 + dx * 0.45, my = y0 + dy * 0.45;
    cuad([X(x0), Y(y0), Z(c)], [X(mx + nx), Y(my + ny), Z(c)],
         [X(x1), Y(y1), Z(c)], [X(mx - nx), Y(my - ny), Z(c)], 'liso', col);
  };
  const VERDE = 0x3f7d2f, VERDE2 = 0x62a03a, AZUL = 0x5f9fd6, NAR = 0xe8913a, ROJO = 0xb23a2c, AMA = 0xd9a53c;
  pano('frente', V0, V1, YB, 1.75, Z(0), 'liso', 0x44692f);

  // back leaves
  for (const [a, b, c, d, w] of [[215, 620, 185, 570, 13], [240, 615, 280, 568, 12], [340, 600, 325, 562, 12],
    [375, 600, 380, 540, 14], [390, 600, 420, 550, 13], [365, 600, 350, 545, 11], [640, 610, 622, 535, 11],
    [660, 610, 668, 532, 12], [690, 612, 692, 540, 12], [715, 615, 725, 558, 10], [790, 630, 752, 598, 11]])
    hoja(a, b, c, d, w, VERDE, 1);
  // blue sprig and soursop
  for (const [a, b] of [[135, 528], [158, 518], [182, 528], [196, 543]]) hoja(162, 552, a, b, 7, AZUL, 1);
  el(155, 585, 48, 27, 0x4d7a3a, 2, -0.45);
  el(155, 585, 44, 23, 0xece8d2, 3, -0.45);
  for (const [a, b] of [[128, 598], [140, 588], [155, 578], [172, 570], [150, 600], [168, 590], [182, 580]])
    el(a, b, 3.5, 6, 0x2b2622, 4, 0.4);
  // peaches
  el(200, 617, 26, 23, NAR, 2);
  el(150, 628, 30, 22, 0xeaa04a, 4);
  el(118, 650, 22, 34, NAR, 4);
  el(152, 656, 31, 30, 0xf0a63e, 5);
  el(154, 660, 18, 21, 0x7c3f1f, 6);
  el(202, 652, 25, 21, 0xd8c04a, 4, -0.3);
  // mangosteen, potatoes, passion fruit
  el(258, 612, 24, 23, 0x4a2748, 3);
  el(290, 632, 22, 16, 0x5a2c55, 3);
  el(288, 581, 19, 14, AMA, 2);
  el(320, 586, 15, 12, AMA, 2);
  el(335, 606, 33, 21, 0xcf9a55, 3);
  el(376, 610, 25, 20, 0xd2a05c, 3);
  el(320, 645, 42, 26, AMA, 4);
  el(246, 657, 26, 21, 0x6a4a2a, 5);
  el(246, 657, 22, 17, 0xe3c367, 6);
  el(246, 657, 14, 11, 0xa8742a, 7);
  for (const [a, b] of [[285, 652], [305, 622], [330, 616], [355, 640], [362, 660], [300, 668]])
    hoja(328, 664, a, b, 8, AZUL, 6);
  // tomato and onion
  el(395, 652, 46, 32, ROJO, 5);
  for (const [a, b] of [[365, 628], [382, 640], [400, 625]]) hoja(380, 632, a, b, 4, VERDE, 6);
  // cauliflower with yellow leaves
  el(460, 588, 40, 24, 0xd8d4bc, 2);
  el(440, 578, 20, 15, 0xe6e2cc, 3);
  el(474, 576, 22, 15, 0xe9e5d0, 3);
  for (const [a, b] of [[510, 540], [540, 566], [538, 588], [500, 565]]) hoja(512, 588, a, b, 9, 0xe5a33a, 4);
  hoja(462, 625, 470, 585, 9, 0x7a2446, 5);
  el(453, 645, 28, 34, 0x7a2446, 6);
  el(453, 647, 14, 32, 0x95385c, 7);
  // bananas and red onion slice
  el(530, 618, 55, 17, 0x79a93c, 3, -0.55);
  el(562, 595, 17, 40, 0x86b545, 4, 0.35);
  el(592, 588, 14, 33, 0x6d9f38, 3, -0.4);
  el(499, 660, 24, 21, 0xb78aa6, 6);
  el(499, 660, 19, 16, 0xeee6ea, 7);
  el(499, 660, 9, 8, 0xc9a5bb, 8);
  // avocados
  el(636, 598, 46, 27, 0x26302a, 3, 0.25);
  el(590, 642, 73, 43, 0x55812f, 5, -0.08);
  el(590, 642, 67, 38, 0xdfe39a, 6, -0.08);
  el(600, 644, 36, 26, 0x7a4524, 7);
  el(594, 638, 20, 14, 0x945a33, 8);
  for (const [a, b] of [[640, 640], [660, 594], [690, 612], [650, 668], [715, 648], [722, 672]])
    hoja(686, 668, a, b, 10, 0x79b0dd, 7);
  // golden sprig and kiwi
  for (const [a, b] of [[738, 562], [758, 550], [775, 562], [782, 582], [730, 585]])
    hoja(745, 614, a, b, 3.5, 0xd6a52e, 4);
  el(712, 632, 20, 22, 0xa87a3c, 4);
  el(744, 648, 25, 33, 0x6b5a2c, 5);
  el(744, 648, 22, 29, 0x6fae35, 6);
  el(744, 648, 12, 17, 0x2f4a1c, 7);
  el(744, 648, 7, 10, 0xd9e2a8, 8);
  // red apples with blue leaves
  for (const [a, b] of [[806, 592], [824, 573], [846, 588], [868, 604]]) hoja(836, 626, a, b, 8, AZUL, 2);
  el(800, 650, 36, 30, ROJO, 4);
  el(860, 646, 34, 28, 0xa93327, 5);
  el(842, 670, 32, 18, 0xc24a36, 6);
  hoja(800, 626, 755, 602, 9, VERDE2, 6);
  // limes, papaya
  el(893, 626, 20, 16, 0x6fa53e, 3);
  el(965, 630, 24, 20, NAR, 3);
  el(927, 645, 25, 48, 0xdc7f33, 5, 0.42);
  el(926, 647, 19, 41, 0xf0a04c, 6, 0.42);
  el(922, 655, 9, 26, 0x33251f, 7, 0.42);
  for (const [a, b] of [[950, 638], [945, 662], [978, 655], [990, 676], [952, 676]])
    hoja(972, 680, a, b, 8, AZUL, 8);
  // oranges and big leaves at the right end
  el(1010, 636, 30, 27, NAR, 3);
  el(1082, 630, 28, 20, NAR, 2);
  for (const [a, b, c, d, w] of [[1065, 625, 1092, 556, 13], [1055, 622, 1040, 580, 11], [1075, 622, 1122, 594, 11],
    [1060, 632, 1010, 612, 10], [1080, 640, 1130, 622, 13], [1085, 650, 1130, 664, 14]])
    hoja(a, b, c, d, w, VERDE2, 4);
  el(1038, 662, 46, 34, 0xe07f28, 6);
  el(1038, 663, 40, 29, 0xf3b25c, 7);
  el(1038, 663, 36, 25, 0xec8f38, 8);
  el(1112, 676, 22, 14, NAR, 6);

  // glazing bars, over the mural
  for (let i = 0; i <= 14; i++) {
    const x = Math.min(V1 - 0.04, Math.max(V0 + 0.04, V0 + i * 2));
    pano('frente', x - 0.025, x + 0.025, i % 14 ? 3.2 : YB, YH, 0.455, 'metal', 0x2c3032);
    if (i % 14) pano('frente', x - 0.01, x + 0.01, YB, 3.2, 0.455, 'liso', 0x3a4038);
  }
  for (const y of [4.28, 3.24, 2.2])
    caja(V0, V1, y - 0.03, y + 0.03, 0.43, 0.58, 'metal', y > 3 ? 0x969a9b : 0x5a6058);
  caja(V0, V1, YH - 0.08, YH, 0.42, 0.58, 'metal', 0x2c3032);

  // ---------- floodlights and small fixtures on the header ----------
  for (const px of [310, 487, 676, 880]) {
    const x = V0 + (px - 105) / 1030 * 28;
    caja(x - 0.1, x + 0.1, 6.02, 6.22, -0.1, 0, 'metal', NEGRO);
    caja(x - 0.025, x + 0.025, 6.12, 6.17, -1.0, -0.08, 'metal', NEGRO);
    caja(x - 0.17, x + 0.17, 6.1, 6.3, -1.18, -0.98, 'metal', 0x4a4d50);
  }
  for (const px of [180, 350, 823, 1050]) {
    const x = V0 + (px - 105) / 1030 * 28;
    caja(x - 0.14, x + 0.14, 7.16, 7.3, -0.12, 0, 'metal', px === 1050 ? 0xc5c7c8 : NEGRO);
  }

  // ---------- side walls: same panelled cladding ----------
  for (const [c, p] of [['izq', X0 - 0.012], ['der', X1 + 0.012]]) {
    pano(c, 0, ZF, 0, YG, p, 'liso', GRIS);
    const q = c === 'izq' ? p - 0.012 : p + 0.012;
    for (const y of [1.1, 2.2, 3.25, 4.3, 5.3, 6.35, 7.48])
      pano(c, 0, ZF, y - j, y + j, q, 'liso', JUNTA);
    for (let z = 2; z < ZF; z += 2)
      pano(c, z - j, z + j, 0, 7.92, q, 'liso', JUNTA);
  }

  // ---------- low set-back side wings ----------
  const HW = 3.6;
  caja(0, X0, 0, HW, 14, 36, 'liso', GRIS);
  caja(X1, 51.9, 0, HW, 12, 36, 'liso', GRIS);
  techo(0.2, X0, 14.2, 35.8, HW + 0.02, 'concreto', TECHO);
  techo(X1, 51.7, 12.2, 35.8, HW + 0.02, 'concreto', TECHO);
  caja(0, X0, HW, HW + 0.3, 14, 14.2, 'liso', CLARO);
  caja(0, 0.2, HW, HW + 0.3, 14.2, 36, 'liso', CLARO);
  caja(X1, 51.9, HW, HW + 0.3, 12, 12.2, 'liso', CLARO);
  caja(51.7, 51.9, HW, HW + 0.3, 12.2, 36, 'liso', CLARO);
  // glazed entrance on the side-street wing
  ventana('frente', 44, 51, 0.1, 2.9, 12, {vidrio: VID, marco: 0x3a3e42, nx: 5, ny: 1});
  caja(43.6, 51.4, 3.0, 3.2, 10.8, 12, 'metal', MET);
  for (let i = 0; i < 5; i++)
    ventana('der', 14 + i * 4.3, 17.4 + i * 4.3, 0.7, 2.9, 51.82,
      {vidrio: VID, marco: 0x3a3e42, nx: 2, ny: 1, saliente: 0.05});
  for (let i = 0; i < 4; i++)
    ventana('izq', 16 + i * 5, 19 + i * 5, 2.1, 3.0, 0.08,
      {vidrio: VID, marco: 0x3a3e42, nx: 3, ny: 1, saliente: 0.05});

  // ---------- rear service volume ----------
  caja(12, 38, 0, 5, ZF, 58, 'concreto', 0xa3a4a5);
  techo(12.2, 37.8, ZF, 57.8, 5.02, 'concreto', TECHO);
  caja(12, 38, 5, 5.3, 57.8, 58, 'concreto', 0x929394);
  caja(12, 12.2, 5, 5.3, ZF, 57.8, 'concreto', 0x929394);
  caja(37.8, 38, 5, 5.3, ZF, 57.8, 'concreto', 0x929394);
  for (const a of [15, 21]) {
    pano('fondo', a, a + 4, 0, 3.6, 58.02, 'metal', 0x7d8286);
    for (let k = 1; k < 9; k++)
      pano('fondo', a, a + 4, k * 0.4 - 0.015, k * 0.4 + 0.015, 58.035, 'liso', 0x5a5e62);
  }
  pano('fondo', 29, 30.1, 0, 2.2, 58.02, 'metal', 0x4a4f56);
  for (let i = 0; i < 3; i++)
    ventana('fondo', 31 + i * 2.2, 32.6 + i * 2.2, 2.8, 3.8, 58, {vidrio: VID, marco: 0x3a3e42, nx: 2});
  for (const y of [5.3, 6.35, 7.48])
    pano('fondo', X0, X1, y - j, y + j, ZF + 0.012, 'liso', JUNTA);

  // ---------- roof: skylights and set-back equipment ----------
  for (let r = 0; r < 3; r++)
    for (let i = 0; i < 4; i++) {
      const x = 11 + i * 8, z = 12 + r * 8;
      caja(x, x + 3.5, 7.6, 7.85, z, z + 1.6, 'metal', MET);
      techo(x + 0.12, x + 3.38, z + 0.12, z + 1.48, 7.87, 'vidrio', 0x9fb2b8);
    }
  for (let i = 0; i < 4; i++) {
    const x = 12 + i * 7;
    caja(x, x + 3, 7.6, 9.1, 38, 40.4, 'metal', 0xa9acae);
    pano('frente', x + 0.25, x + 2.75, 7.95, 8.85, 37.98, 'metal', 0x5d6164);
    techo(x + 0.6, x + 2.4, 38.4, 40, 9.12, 'metal', 0x4c5053);
  }
}
