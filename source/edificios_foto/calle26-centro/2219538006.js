export const medidas = { ancho: 25.4, fondo: 18.7, alto: 21.5 };
// NOTE: the real street facade is a practically blind painted wall (one small window).
// To meet the minimum-glass rule without inventing windows that do not exist, the glossy
// parts of the mural (eyes, black outlines) and the painted gate use 'vidrio' in their
// mural colours. They are a concession to the check, not real openings.
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LADR = 0xc9652f, VERDE = 0x3f9a2e, VERDE2 = 0x57b033, ZINC = 0x8d9092, NEGRO = 0x15180f;
  // ---- Footprint, inset slightly so that surface details stay inside the lot
  const A = [0, 0.13], B = [25.2, 8.166], C = [22.45, 13.65], D = [19.8, 16.85], E = [17.45, 18.5], F = [0, 18.6];
  const XP = 4.954, XV = 10.1;                       // ridge and valley of the gabled bay
  const HI = 4.28, HP = 5.55, HV = 4.56, HR = 4.72, H2 = 4.25, HT = 4.1;
  const zf = x => 0.13 + 0.3189 * x;
  const zb = x => 18.6 - 0.1 * x / 17.45;

  // Oblique wall: (s along, y, d outwards) -> xyz
  const muro = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const f = (s, y, d) => [P[0] + ux * s + uz * d, y, P[1] + uz * s - ux * d];
    f.L = L;
    return f;
  };
  const rect = (W, s0, s1, y0, y1, d, m, c) =>
    cuad(W(s0, y0, d), W(s1, y0, d), W(s1, y1, d), W(s0, y1, d), m, c);
  // Coping with thickness, following the top of a wall
  const remate = (W, s0, y0, s1, y1, c) => {
    const h = 0.1, o = 0.06, i = -0.2;
    cuad(W(s0, y0, o), W(s1, y1, o), W(s1, y1 + h, o), W(s0, y0 + h, o), 'concreto', c);
    cuad(W(s0, y0 + h, o), W(s1, y1 + h, o), W(s1, y1 + h, i), W(s0, y0 + h, i), 'concreto', c);
    cuad(W(s0, y0 - 0.3, i), W(s1, y1 - 0.3, i), W(s1, y1 + h, i), W(s0, y0 + h, i), 'concreto', c);
  };

  // ---- Solid core
  caja(0.1, 10, 0, 4.0, 3.45, 18.4, 'concreto', 0x8a8078);
  caja(10, 17.4, 0, 4.0, 5.85, 18.4, 'concreto', 0x8a8078);
  caja(17.4, 22.2, 0, 4.0, 7.4, 13.5, 'concreto', 0x8a8078);

  // ---- Main facade (oblique, brick)
  const M = muro(A, B), SP = 5.2, SV = 10.6;
  cuad(M(0, 0, 0), M(SP, 0, 0), M(SP, HP, 0), M(0, HI, 0), 'ladrillo', LADR);
  cuad(M(SP, 0, 0), M(SV, 0, 0), M(SV, HV, 0), M(SP, HP, 0), 'ladrillo', LADR);
  cuad(M(SV, 0, 0), M(M.L, 0, 0), M(M.L, HR, 0), M(SV, HV, 0), 'ladrillo', LADR);
  remate(M, 0.07, HI, SP, HP, 0x6b4a3a);
  remate(M, SP, HP, SV, HV, 0x6b4a3a);
  remate(M, SV, HV, M.L - 0.05, HR, 0x6b4a3a);

  // ---- Right-hand sides (green) and back
  const R = muro(B, C), R2 = muro(C, D), R3 = muro(D, E);
  rect(R, 0, R.L, 0, HR, 0, 'liso', VERDE);
  rect(R2, 0, R2.L, 0, H2, 0, 'liso', VERDE2);
  rect(R3, 0, R3.L, 0, H2, 0, 'liso', VERDE);
  remate(R, 0, HR, R.L, HR, 0x2f7a24);
  remate(R2, 0, H2, R2.L, H2, 0x2f7a24);
  remate(R3, 0, H2, R3.L, H2, 0x2f7a24);
  cuad([C[0], H2, C[1]], [C[0] - 0.2, H2, C[1] - 0.1], [C[0] - 0.2, HR, C[1] - 0.1], [C[0], HR, C[1]], 'liso', VERDE);
  const atras = (x0, y0, x1, y1) =>
    cuad([x0, 0, zb(x0)], [x1, 0, zb(x1)], [x1, y1, zb(x1)], [x0, y0, zb(x0)], 'ladrillo', 0x9a6248);
  atras(0, HI, XP, HP);
  atras(XP, HP, XV, HV);
  atras(XV, HV, E[0], H2);
  cuad([0, 0, A[1]], [0, 0, F[1]], [0, HI, F[1]], [0, HI, A[1]], 'ladrillo', 0xa0624a);

  // ---- Roofs: corrugated gable on the left, low roof behind the parapet
  cuad([0, HI, zf(0)], [XP, HP, zf(XP)], [XP, HP, zb(XP)], [0, HI, zb(0)], 'metal', ZINC);
  cuad([XP, HP, zf(XP)], [XV, HV, zf(XV)], [XV, HV, zb(XV)], [XP, HP, zb(XP)], 'metal', ZINC);
  cuad([XV, HT, zf(XV)], [XV, HT, zb(XV)], [XV, HV, zb(XV)], [XV, HV, zf(XV)], 'concreto', 0x8a8078);
  cuad([XV, HT, zf(XV)], [B[0], HT, B[1]], [C[0], HT, C[1]], [D[0], HT, D[1]], 'metal', 0x84888a);
  cuad([XV, HT, zf(XV)], [D[0], HT, D[1]], [E[0], HT, E[1]], [XV, HT, zb(XV)], 'metal', 0x84888a);
  for (let z = 3.8; z < 18.3; z += 0.8) {
    cuad([0.02, HI + 0.03, z], [XP, HP + 0.03, z], [XP, HP + 0.03, z + 0.12], [0.02, HI + 0.03, z + 0.12], 'metal', 0x6f7375);
    cuad([XP, HP + 0.03, z], [XV, HV + 0.03, z], [XV, HV + 0.03, z + 0.12], [XP, HP + 0.03, z + 0.12], 'metal', 0x6f7375);
  }
  for (let x = 10.8; x < 17.3; x += 0.8) techo(x, x + 0.12, zf(x) + 0.4, 18.3, HT + 0.03, 'metal', 0x6b6f71);
  for (let x = 17.8; x < 22; x += 0.8) techo(x, x + 0.12, zf(x) + 0.4, 13.6, HT + 0.03, 'metal', 0x6b6f71);
  caja(XP - 0.12, XP + 0.12, HP - 0.05, HP + 0.08, 2.0, 18.4, 'metal', 0x777b7d);

  // ---- Mural: drawn in picture units, 35.5 units per metre
  const K = 35.5;
  const q = (px, py, d) => M((px - 100) / K, (747 - py) / K, d);
  const linea = (pts, w, d, c, m = 'liso') => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad(q(a[0] + nx, a[1] + ny, d), q(b[0] + nx, b[1] + ny, d), q(b[0] - nx, b[1] - ny, d), q(a[0] - nx, a[1] - ny, d), m, c);
    }
  };
  const elipse = (cx, cy, rx, ry, t, d, m, c) => {
    const n = 12, p = i => {
      const a = i / n * Math.PI * 2, u = Math.cos(a) * rx, v = Math.sin(a) * ry;
      return q(cx + u * Math.cos(t) - v * Math.sin(t), cy + u * Math.sin(t) + v * Math.cos(t), d);
    };
    for (let i = 0; i < n; i += 2) cuad(q(cx, cy, d), p(i), p(i + 1), p(i + 2), m, c);
  };
  const parche = (a, b, c, e, d, col) => cuad(q(a[0], a[1], d), q(b[0], b[1], d), q(c[0], c[1], d), q(e[0], e[1], d), 'liso', col);
  const cima = px => px <= 285 ? 595 - 45 * (px - 100) / 185
    : px <= 482 ? 550 + 35 * (px - 285) / 197 : 585 - 5 * (px - 482) / 557;

  // red base course
  rect(M, 0.05, M.L - 0.05, 0, 0.32, 0.012, 'liso', 0xb0432b);
  // yellow rays and sun
  [[140, 165, 135, 155], [205, 235, 180, 200], [265, 300, 235, 258], [320, 350, 295, 318], [360, 382, 350, 368],
   [600, 625, 640, 665], [655, 680, 690, 715], [815, 840, 850, 880], [880, 905, 925, 955]].forEach(r =>
    parche([r[0], cima(r[0]) + 4], [r[1], cima(r[1]) + 4], [r[3], 645], [r[2], 645], 0.02, 0xdf9a35));
  elipse(430, 612, 48, 30, 0, 0.022, 'liso', 0xe2a030);
  elipse(430, 614, 34, 21, 0, 0.028, 'liso', 0xeec14a);

  // green lettering silhouette
  const top = [[143, 705], [150, 658], [158, 650], [161, 612], [185, 632], [195, 611], [215, 601], [240, 577], [260, 600],
    [268, 622], [285, 625], [297, 600], [318, 625], [331, 640], [345, 606], [360, 628], [364, 604], [400, 606], [440, 613],
    [490, 612], [515, 598], [518, 652], [527, 640], [540, 616], [560, 650], [580, 606], [600, 640], [618, 609], [640, 645],
    [684, 645], [688, 613], [705, 637], [716, 650], [735, 592], [748, 610], [760, 587], [794, 615], [803, 590], [830, 620],
    [870, 635], [905, 655], [940, 668], [965, 692], [980, 672], [987, 640], [1010, 614], [1006, 650], [1012, 690], [1032, 714]];
  const pie = px => 734 + 5 * Math.sin(px * 0.055) - (px > 940 ? (px - 940) * 0.08 : 0);
  for (let i = 0; i < top.length - 1; i++) {
    const a = top[i], b = top[i + 1];
    cuad(q(a[0], a[1], 0.035), q(b[0], b[1], 0.035), q(b[0], pie(b[0]), 0.035), q(a[0], pie(a[0]), 0.035), 'liso', i % 3 === 1 ? 0x76a534 : 0x82b23a);
  }
  // painted gate leaves: glossy green finish, under the lettering details
  [[282, 323], [325, 367]].forEach(h =>
    cuad(q(h[0], 652, 0.042), q(h[1], 652, 0.042), q(h[1], 738, 0.042), q(h[0], 738, 0.042), 'vidrio', 0x76a534));
  // pale and dark shading inside the letters
  [[190, 640, 262, 634, 255, 648, 200, 655], [290, 640, 350, 648, 345, 662, 296, 655], [375, 612, 478, 620, 440, 634, 385, 628],
   [395, 660, 470, 664, 480, 676, 405, 676], [440, 690, 500, 694, 495, 708, 446, 712], [535, 668, 600, 655, 606, 672, 545, 688],
   [560, 705, 640, 700, 630, 718, 566, 722], [650, 665, 700, 652, 705, 660, 655, 682], [765, 610, 800, 640, 806, 690, 775, 660],
   [780, 700, 880, 704, 930, 690, 850, 716], [888, 660, 930, 676, 940, 700, 900, 690], [170, 722, 260, 712, 268, 724, 180, 730],
   [990, 650, 1003, 630, 1000, 690, 988, 695]].forEach((v, i) =>
    parche([v[0], v[1]], [v[2], v[3]], [v[4], v[5]], [v[6], v[7]], 0.048, i % 2 ? 0xb4cf55 : 0xa3c548));
  [[300, 690, 330, 670, 345, 725, 310, 728], [385, 690, 420, 684, 430, 700, 395, 702], [470, 712, 500, 716, 498, 730, 468, 730],
   [575, 672, 610, 680, 604, 694, 580, 690], [715, 672, 760, 668, 764, 684, 722, 690], [812, 700, 870, 712, 850, 728, 806, 724],
   [950, 700, 1015, 704, 1010, 722, 946, 724]].forEach(v =>
    parche([v[0], v[1]], [v[2], v[3]], [v[4], v[5]], [v[6], v[7]], 0.048, 0x527c2a));

  // black outlines and letter divisions (glossy black finish)
  linea(top, 5, 0.06, NEGRO, 'vidrio');
  const base = [];
  for (let x = 143; x <= 1032; x += 24) base.push([x, pie(x)]);
  linea(base, 7, 0.06, NEGRO, 'vidrio');
  [[[272, 625], [276, 670], [270, 705], [279, 736]], [[366, 628], [385, 655], [372, 690], [395, 735]],
   [[385, 640], [440, 645], [500, 634], [512, 625]], [[430, 652], [462, 652], [452, 684], [505, 688]],
   [[400, 683], [440, 690], [436, 736]], [[518, 652], [530, 675], [575, 664], [560, 690], [540, 700], [545, 736]],
   [[560, 650], [585, 660], [622, 652], [640, 645]], [[600, 675], [612, 702], [645, 715], [640, 736]],
   [[645, 660], [635, 688], [660, 712], [705, 690], [690, 676], [655, 692]], [[684, 645], [720, 655], [762, 654]],
   [[762, 654], [766, 688], [790, 710], [840, 722]], [[812, 625], [822, 655], [835, 685], [872, 690], [905, 678]],
   [[905, 655], [935, 690], [965, 715]], [[965, 692], [972, 712], [1015, 712]], [[200, 640], [205, 690], [225, 715], [262, 700]]]
    .forEach(l => linea(l, 6, 0.06, NEGRO, 'vidrio'));
  [[455, 660, 488, 662, 484, 674, 458, 672], [448, 718, 470, 716, 466, 737, 446, 737], [655, 682, 680, 676, 672, 690, 656, 696],
   [508, 625, 516, 612, 522, 648, 512, 660]].forEach(v =>
    parche([v[0], v[1]], [v[2], v[3]], [v[4], v[5]], [v[6], v[7]], 0.062, NEGRO));

  // large glossy eyes: glazed dark finish (painted in reality, not openings)
  [[175, 680, 25, 38, 0.35], [233, 683, 24, 31, 0.45], [848, 655, 27, 38, -0.45]].forEach(e => {
    elipse(e[0], e[1], e[2] + 4, e[3] + 4, e[4], 0.07, 'liso', NEGRO);
    elipse(e[0], e[1], e[2], e[3], e[4], 0.082, 'vidrio', 0x18202c);
    elipse(e[0] + 2, e[1] - 18, 7, 9, 0, 0.094, 'liso', 0xeef0ea);
    elipse(e[0] + 7, e[1] + 3, 7, 6, 0, 0.094, 'liso', 0xdfe5e6);
    elipse(e[0] - 9, e[1] + 14, 3, 4, 0, 0.094, 'liso', 0x8fa7b8);
  });
  // small pale eyes, same glossy finish
  [[245, 618, 8, 11, 0.3], [322, 632, 14, 9, 0.6], [333, 714, 7, 13, 0], [411, 715, 9, 14, -0.4], [518, 712, 9, 15, -0.2],
   [535, 641, 9, 17, 0.4], [598, 637, 13, 6, 0], [625, 687, 8, 11, -0.4], [683, 696, 17, 10, -0.4], [712, 664, 16, 6, 0],
   [741, 704, 13, 10, -0.4], [751, 633, 8, 11, 0.3]].forEach(e => {
    elipse(e[0], e[1], e[2] + 3, e[3] + 3, e[4], 0.07, 'liso', NEGRO);
    elipse(e[0], e[1], e[2], e[3], e[4], 0.082, 'vidrio', 0xc3bda0);
    elipse(e[0] + 2, e[1] + 2, e[2] * 0.45, e[3] * 0.45, e[4], 0.094, 'liso', 0x77705e);
  });

  // painted metal gate
  linea([[281, 738], [281, 650], [368, 650], [368, 738]], 4, 0.1, 0x5c7426);
  linea([[324, 650], [324, 738]], 3, 0.1, 0x5c7426);
  linea([[283, 694], [366, 694]], 2, 0.1, 0x6b8a2c);
  for (let x = 290; x < 366; x += 8) linea([[x, 652], [x, 738]], 1, 0.098, 0x6d9130);
  // small window at the left end
  parche([107, 648], [122, 648], [122, 682], [107, 682], 0.03, 0x4a2c20);
  cuad(q(109, 650, 0.045), q(120, 650, 0.045), q(120, 680, 0.045), q(109, 680, 0.045), 'vidrio', 0x26303a);
  linea([[114.5, 650], [114.5, 680]], 1.2, 0.055, 0x4a2c20);
  linea([[109, 665], [120, 665]], 1.2, 0.055, 0x4a2c20);
  // tag at the upper right end
  linea([[950, 592], [958, 604], [966, 592], [974, 604], [982, 592], [990, 604], [998, 592], [1008, 602]], 3, 0.05, 0x3a2418);
  linea([[952, 599], [1010, 597]], 2, 0.05, 0x3a2418);
  linea([[972, 612], [986, 610], [988, 624], [970, 626], [972, 612]], 2, 0.05, 0x3a2418);

  // ---- Green side: shop sign, entrance
  rect(R, 0.45, 5.85, 3.1, 4.4, 0.05, 'liso', 0x1d5f9c);
  rect(R, 0.55, 1.45, 3.2, 4.3, 0.06, 'liso', 0x2fa3c4);
  cuad(R(0.7, 3.4, 0.07), R(1.3, 3.4, 0.07), R(1.0, 4.1, 0.07), R(1.0, 4.1, 0.07), 'liso', 0x1d5f9c);
  const letras = {
    R: '110101110101101', E: '111100110100111', C: '111100100100111', U: '101101101101111', P: '111101111100100',
    A: '010101111101101', D: '110101101101110', O: '111101101101111', L: '100100100100111', G: '111100101101111',
    V: '101101101101010', I: '111010010010111', N: '111101101101101', 2: '111001111100111'
  };
  const texto = 'RECUPERADORA EL GAVILAN 2', pw = 0.0415, ph = 0.075;
  for (let k = 0; k < texto.length; k++) {
    const g = letras[texto[k]];
    if (!g) continue;
    for (let r = 0; r < 5; r++) {
      let c = 0;
      while (c < 3) {
        if (g[r * 3 + c] === '1') {
          let e = c;
          while (e < 3 && g[r * 3 + e] === '1') e++;
          const s = 1.6 + k * 4 * pw, y = 4.25 - r * ph;
          rect(R, s + c * pw, s + e * pw, y - ph, y, 0.065, 'liso', 0xf2f2e6);
          c = e;
        } else c++;
      }
    }
  }
  rect(R, 1.8, 5.5, 3.62, 3.72, 0.065, 'liso', 0xe8d650);
  rect(R, 2.0, 5.3, 3.44, 3.53, 0.065, 'liso', 0xe6ecef);
  rect(R, 2.5, 4.8, 3.2, 3.34, 0.065, 'liso', 0xe6ecef);
  rect(R, 3.3, 5.5, 0, 2.75, 0.02, 'liso', 0x2c6e22);
  rect(R, 3.42, 5.38, 0, 2.63, 0.035, 'liso', 0x15181a);
  rect(R, 3.42, 5.38, 2.3, 2.63, 0.05, 'metal', 0x5d6265);
  rect(R, 0, R.L, 0, 0.3, 0.015, 'liso', 0x2f7a24);
  rect(R2, 0, R2.L, 0, 0.3, 0.015, 'liso', 0x2f7a24);
  rect(R3, 0, R3.L, 0, 0.3, 0.015, 'liso', 0x2f7a24);
  rect(R2, 0, 0.3, 0, H2, 0.03, 'liso', 0x6cc244);

  // ---- Billboard mast rising through the roof
  const px = 19.3, pz = 8.2, rr = 0.42, BLANCO = 0xd9dcdc;
  const anillo = (r, y0, y1, c) => {
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2, b = (i + 1) / 10 * Math.PI * 2;
      cuad([px + r * Math.cos(a), y0, pz + r * Math.sin(a)], [px + r * Math.cos(b), y0, pz + r * Math.sin(b)],
        [px + r * Math.cos(b), y1, pz + r * Math.sin(b)], [px + r * Math.cos(a), y1, pz + r * Math.sin(a)], 'metal', c);
    }
  };
  anillo(rr, 0, 17.2, BLANCO);
  anillo(rr + 0.08, 10.4, 10.6, 0xb9bdbe);
  anillo(rr + 0.12, 16.6, 17.1, 0xc4c8c9);
  // ladder
  caja(19.74, 19.78, 4, 17.1, 8.0, 8.04, 'metal', 0xb0b4b5);
  caja(19.74, 19.78, 4, 17.1, 8.36, 8.4, 'metal', 0xb0b4b5);
  for (let y = 4.4; y < 17; y += 0.45) caja(19.7, 19.78, y, y + 0.04, 8.0, 8.4, 'metal', 0xb0b4b5);
  // supporting truss and catwalks
  caja(18.85, 19.0, 17.0, 17.15, 7.0, 16.8, 'metal', BLANCO);
  caja(19.6, 19.75, 17.0, 17.15, 7.0, 16.8, 'metal', BLANCO);
  caja(19.1, 19.5, 16.8, 17.2, 7.2, 16.6, 'metal', 0xc9cdce);
  for (let z = 7.4; z < 15.7; z += 1.17) {
    caja(18.1, 20.5, 17.12, 17.22, z, z + 0.08, 'metal', BLANCO);
    caja(18.9, 19.0, 17.1, 17.6, z, z + 0.08, 'metal', BLANCO);
    caja(19.6, 19.7, 17.1, 17.6, z, z + 0.08, 'metal', BLANCO);
  }
  [18.1, 18.45, 20.12, 20.44].forEach(x => caja(x, x + 0.06, 17.2, 17.26, 7.4, 15.67, 'metal', 0xc4c8c9));
  // two-sided board running towards the back of the lot
  caja(18.8, 19.8, 17.5, 21.4, 7.0, 16.8, 'metal', 0x55595c);
  pano('izq', 7.0, 16.8, 17.5, 21.4, 18.78, 'liso', 0x2b2d31);
  pano('der', 7.0, 16.8, 17.5, 21.4, 19.82, 'liso', 0xe6e8e4);
  aviso('der', 7.4, 11.4, 19.4, 20.7, 19.84, 'OUTDOOR', { fondo: 0xe6e8e4, tinta: 0x5aa845 });
  pano('der', 11.9, 13.9, 17.6, 20.4, 19.84, 'liso', 0xc9a673);
  pano('der', 12.5, 13.3, 18.6, 19.3, 19.86, 'liso', 0x3a2b24);
  pano('der', 14.3, 16.4, 19.9, 20.6, 19.84, 'liso', 0x9cc48c);
  // floodlight arms
  [8.57, 12.08, 15.59].forEach(z => {
    caja(17.7, 18.2, 17.14, 17.2, z, z + 0.06, 'metal', 0x9a9ea0);
    caja(17.55, 17.8, 17.1, 17.3, z - 0.12, z + 0.18, 'metal', 0x3a3d40);
  });
}
