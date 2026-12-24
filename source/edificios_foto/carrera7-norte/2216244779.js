export const medidas = { ancho: 12.3, fondo: 4.1, alto: 3.82 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const RED = 0xad5a56, MORT = 0xd6a19b, DARKRED = 0x8f4541, BRICK = 0xa8674f;
  const WHITE = 0xeceae6, BLACK = 0x26262a, PURPLE = 0x5d4680, PINK = 0xd68fc6, LILAC = 0xb7a3d6;
  // The street front is bent: two oblique stretches
  const seg = (x0, z0, x1, z1) => {
    const L = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L;
    return { L, P: (s, y, d) => [x0 + ux * s + uz * d, y, z0 + uz * s - ux * d] };
  };
  const A = seg(0, 0.9, 7.3, 0.124), B = seg(7.3, 0.124, 11.5, 0.7);
  A.X = px => (px - 50) / 380 * A.L; A.Y = py => (826 - py) / 49;
  B.X = px => (px - 430) / 206 * B.L; B.Y = py => (808 - py) / 47;

  const q = (g, s0, s1, y0, y1, d, m, c) =>
    cuad(g.P(s0, y0, d), g.P(s1, y0, d), g.P(s1, y1, d), g.P(s0, y1, d), m, c);
  const bx = (g, s0, s1, y0, y1, d0, d1, m, c) => {
    q(g, s0, s1, y0, y1, d1, m, c);
    q(g, s0, s1, y0, y1, d0, m, c);
    for (const y of [y0, y1]) cuad(g.P(s0, y, d0), g.P(s1, y, d0), g.P(s1, y, d1), g.P(s0, y, d1), m, c);
    for (const s of [s0, s1]) cuad(g.P(s, y0, d0), g.P(s, y0, d1), g.P(s, y1, d1), g.P(s, y1, d0), m, c);
  };
  // Painted shapes, in pixel coordinates of the frontal photo
  const poly = (g, cx, cy, pts, k, d, c) => {
    const T = p => g.P(g.X(cx + (p[0] - cx) * k), g.Y(cy + (p[1] - cy) * k), d);
    const n = pts.length;
    for (let i = 0; i < n; i += 2)
      cuad(g.P(g.X(cx), g.Y(cy), d), T(pts[i]), T(pts[(i + 1) % n]), T(pts[(i + 2) % n]), 'liso', c);
  };
  const oval = (g, cx, cy, rx, ry, d, c) => {
    const pts = [];
    for (let i = 0; i < 12; i++) pts.push([cx + rx * Math.cos(i * Math.PI / 6), cy + ry * Math.sin(i * Math.PI / 6)]);
    poly(g, cx, cy, pts, 1, d, c);
  };
  const stroke = (g, pts, w, d, c) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const a = pts[i], b = pts[i + 1];
      const s0 = g.X(a[0]), y0 = g.Y(a[1]), s1 = g.X(b[0]), y1 = g.Y(b[1]);
      const l = Math.hypot(s1 - s0, y1 - y0), nx = -(y1 - y0) / l * w / 2, ny = (s1 - s0) / l * w / 2;
      cuad(g.P(s0 + nx, y0 + ny, d), g.P(s1 + nx, y1 + ny, d), g.P(s1 - nx, y1 - ny, d), g.P(s0 - nx, y0 - ny, d), 'liso', c);
    }
  };

  // Wall with real openings [s0, s1, y0, y1]
  const wall = (g, top, ops, rec) => {
    let s = 0;
    for (const [a, b, y0, y1] of ops) {
      if (a > s + 0.001) q(g, s, a, 0, top, 0, 'liso', RED);
      if (y0 > 0.01) q(g, a, b, 0, y0, 0, 'liso', RED);
      q(g, a, b, y1, top, 0, 'liso', RED);
      for (const e of [a, b])
        cuad(g.P(e, y0, 0), g.P(e, y1, 0), g.P(e, y1, -rec), g.P(e, y0, -rec), 'liso', DARKRED);
      for (const y of [y0, y1])
        if (y > 0.01) cuad(g.P(a, y, 0), g.P(b, y, 0), g.P(b, y, -rec), g.P(a, y, -rec), 'liso', DARKRED);
      s = b;
    }
    if (g.L > s + 0.001) q(g, s, g.L, 0, top, 0, 'liso', RED);
  };
  // Painted mortar joints
  const joints = (g, top, ops) => {
    const h = 0.2, w = 0.42;
    for (let r = 0; r * h < top - 0.05; r++) {
      const y = r * h;
      if (r > 0) {
        let s = 0;
        for (const o of ops) if (y > o[2] - 0.02 && y < o[3] + 0.02) {
          if (o[0] - s > 0.03) q(g, s, o[0], y - 0.009, y + 0.009, 0.01, 'liso', MORT);
          s = o[1];
        }
        if (g.L - s > 0.03) q(g, s, g.L, y - 0.009, y + 0.009, 0.01, 'liso', MORT);
      }
      const y1 = Math.min(y + h, top);
      for (let s = r % 2 ? 0.21 : 0.42; s < g.L - 0.03; s += w) {
        let ok = true;
        for (const o of ops) if (s > o[0] - 0.02 && s < o[1] + 0.02 && y1 > o[2] && y < o[3]) ok = false;
        if (ok) q(g, s - 0.008, s + 0.008, y, y1, 0.01, 'liso', MORT);
      }
    }
  };

  // ---------- Massing ----------
  caja(1.7, 11.4, 0, 2.9, 1.0, 4.05, 'concreto', 0x8f8a82);
  const TOPA = 3.31, RID = 3.72, BACK = 3.3, TOPB = 3.4;
  const win = [A.X(148), A.X(244), A.Y(805), A.Y(705)];
  const gar = [A.X(264), A.X(353), 0, A.Y(709)];
  const dr = [B.X(476), B.X(632), 0, B.Y(689)];
  wall(A, TOPA, [win, gar], 0.12);
  wall(B, TOPB, [dr], 0.12);
  joints(A, 3.2, [win, gar]);
  joints(B, 2.75, [dr]);

  // Left party wall, following the oblique lot line
  const lx = z => (z - 0.9) / 3.2 * 1.6;
  cuad([0, 0, 0.9], [lx(1.556), 0, 1.556], [lx(1.556), RID, 1.556], [0, TOPA, 0.9], 'ladrillo', BRICK);
  cuad([lx(1.556), 0, 1.556], [1.6, 0, 4.1], [1.6, BACK, 4.1], [lx(1.556), RID, 1.556], 'ladrillo', BRICK);
  // Right party wall
  cuad([11.5, 0, 0.7], [12.3, 0, 4.1], [12.3, TOPB, 4.1], [11.5, TOPB, 0.7], 'ladrillo', BRICK);
  // Back walls
  pano('fondo', 1.6, 7.7, 0, BACK, 4.1, 'ladrillo', BRICK);
  pano('fondo', 7.7, 12.3, 0, TOPB, 4.1, 'ladrillo', BRICK);
  // Step between the tiled part and the lower roof
  cuad([7.3, 0, 0.124], [7.37, 0, 0.82], [7.37, RID, 0.82], [7.3, TOPA, 0.124], 'liso', RED);
  cuad([7.37, 0, 0.82], [7.7, 0, 4.1], [7.7, BACK, 4.1], [7.37, RID, 0.82], 'ladrillo', BRICK);

  // ---------- Roofs ----------
  cuad([lx(1.556), RID, 1.556], [7.37, RID, 0.82], [7.7, BACK, 4.1], [1.6, BACK, 4.1], 'metal', 0x9a9389);
  for (let i = 1; i < 14; i++) {
    const f = i / 14, xa = 0.33 + 7.04 * f, za = 1.556 - 0.736 * f, xb = 1.6 + 6.1 * f;
    cuad([xa - 0.05, RID + 0.012, za], [xa + 0.05, RID + 0.012, za], [xb + 0.05, BACK + 0.012, 4.1], [xb - 0.05, BACK + 0.012, 4.1], 'metal', 0x7f786f);
  }
  cuad([7.31, 3.0, 0.13], [11.5, 3.0, 0.7], [12.3, 3.0, 4.1], [7.7, 3.0, 4.1], 'concreto', 0x8d877d);
  bx(B, 0.02, B.L - 0.03, 2.98, TOPB, -0.15, -0.004, 'liso', 0xb9857c);

  // Clay tile canopy with barrel tiles
  const T = (f, v, h) => {
    const s0 = 0.06 + 0.4 * v;
    return A.P(s0 + (A.L - s0) * f, 3.08 + 0.64 * v + h, 0.4 - 1.1 * v);
  };
  cuad(T(0, 0, 0), T(1, 0, 0), T(1, 1, 0), T(0, 1, 0), 'liso', 0x9c4a45);
  const N = 25, R = 3, prof = [[0, 0], [0.2, 0.065], [0.5, 0.1], [0.8, 0.065], [1, 0]];
  const cols = [0xc4706a, 0xb9635e, 0xcb7b73, 0xbd6962];
  for (let i = 0; i < N; i++) for (let r = 0; r < R; r++) {
    const c = cols[(i * 3 + r * 5 + (i % 7)) % 4], v0 = r / R, v1 = (r + 1) / R;
    for (let k = 0; k < 4; k++) {
      const [a, ha] = prof[k], [b, hb] = prof[k + 1];
      const fa = (i + a) / N, fb = (i + b) / N;
      // Split into flat halves only through the renderer's quad diagonal
      cuad(T(fa, v0, ha + 0.03), T(fb, v0, hb + 0.03), T(fb, v1, hb), T(fa, v1, ha), 'liso', c);
    }
    cuad(T(i / N, v0, 0.0), T((i + 1) / N, v0, 0.0), T((i + 0.8) / N, v0, 0.095), T((i + 0.2) / N, v0, 0.095), 'liso', 0x8a403c);
  }
  bx(A, 0.48, A.L, 3.64, 3.81, -0.77, -0.65, 'liso', 0xb5625c);
  // Beam under the eave
  bx(A, 0.06, A.L, 3.02, 3.14, 0, 0.09, 'liso', DARKRED);

  // ---------- "SPM'S" shop window ----------
  q(A, win[0], win[1], win[2], win[3], -0.12, 'vidrio', 0x3b3e45);
  bx(A, win[0], win[1], A.Y(724), win[3], -0.11, -0.03, 'metal', 0x4a4b50);
  for (let i = 0; i < 16; i++) {
    const s = win[0] + 0.06 + i * (win[1] - win[0] - 0.12) / 15;
    q(A, s - 0.012, s + 0.012, A.Y(723), win[3] - 0.02, -0.02, 'metal', 0x303136);
  }
  for (let i = 1; i < 11; i++) {
    const y = win[2] + i * (A.Y(724) - win[2]) / 11;
    q(A, win[0], win[1], y - 0.012, y + 0.012, -0.105, 'metal', 0x6b6d73);
  }
  bx(A, win[0] - 0.05, win[1] + 0.05, win[2] - 0.07, win[2], -0.1, 0.05, 'liso', DARKRED);
  for (const s of [win[0], win[1] - 0.05]) bx(A, s, s + 0.05, win[2], win[3], -0.12, 0.02, 'metal', 0x3a3b40);
  caja(2.46, 3.42, 2.13, 2.44, 0.525, 0.68, 'liso', 0x3e3f44);
  aviso('frente', 2.46, 3.42, 2.13, 2.44, 0.52, "SPM'S", { fondo: 0x3e3f44, tinta: 0xf2f2f2 });
  // Graffiti on the window
  stroke(A, [[161, 803], [161, 742], [168, 731], [226, 731], [234, 742], [234, 803]], 0.13, -0.085, LILAC);
  stroke(A, [[167, 800], [167, 745], [173, 738], [221, 738], [228, 745], [228, 800]], 0.04, -0.075, WHITE);
  oval(A, 207, 767, 17, 7, -0.08, WHITE);
  oval(A, 207, 767, 6, 5, -0.07, 0xc0605c);
  oval(A, 208, 788, 17, 6, -0.08, 0xd9b9c8);
  oval(A, 176, 766, 12, 10, -0.08, 0x9d9aa6);
  stroke(A, [[164, 757], [189, 757]], 0.05, -0.07, BLACK);
  stroke(A, [[166, 779], [188, 779], [188, 796], [166, 796], [166, 779]], 0.04, -0.07, WHITE);
  stroke(A, [[190, 757], [207, 752], [225, 759]], 0.04, -0.07, WHITE);
  stroke(A, [[247, 742], [255, 750], [255, 768], [247, 778]], 0.05, 0.03, 0xdda7b4);

  // ---------- Roller door ----------
  q(A, gar[0], gar[1], 0, gar[3], -0.12, 'metal', 0x56575c);
  for (let i = 1; i < 20; i++) {
    const y = i * gar[3] / 20;
    q(A, gar[0], gar[1], y - 0.014, y + 0.014, -0.108, 'metal', 0x3b3c41);
  }
  for (const s of [gar[0], gar[1] - 0.05]) bx(A, s, s + 0.05, 0, gar[3], -0.12, 0.015, 'metal', 0x3d3e43);
  bx(A, gar[0], gar[1], gar[3] - 0.08, gar[3], -0.12, 0.015, 'metal', 0x3d3e43);
  const star = [[313, 714], [324, 735], [344, 729], [338, 754], [349, 774], [334, 788], [318, 816], [300, 797], [276, 801], [286, 776], [271, 754], [291, 741]];
  poly(A, 312, 763, star, 1, -0.095, PURPLE);
  poly(A, 312, 763, star, 0.86, -0.085, WHITE);
  poly(A, 312, 763, [[283, 750], [306, 763], [300, 772], [285, 766]], 1, -0.07, PURPLE);
  poly(A, 296, 763, [[287, 755], [303, 764], [298, 769], [288, 764]], 1, -0.06, 0xd98a94);
  poly(A, 328, 760, [[318, 764], [342, 747], [340, 764], [324, 773]], 1, -0.075, PURPLE);
  poly(A, 330, 761, [[321, 764], [338, 752], [337, 762], [325, 769]], 1, -0.06, 0xd98a94);
  stroke(A, [[312, 722], [306, 742], [313, 756], [310, 776]], 0.05, -0.065, LILAC);
  stroke(A, [[294, 784], [312, 780], [330, 783]], 0.05, -0.065, PURPLE);
  stroke(A, [[312, 782], [316, 806]], 0.05, -0.065, LILAC);

  // ---------- Spiky face mural ----------
  const face = [[56, 719], [72, 728], [80, 716], [92, 723], [104, 713], [112, 725], [128, 722], [130, 735], [139, 742], [133, 752], [137, 768], [124, 772], [115, 785], [104, 778], [90, 788], [82, 778], [62, 783], [68, 765], [58, 752], [66, 740]];
  poly(A, 98, 750, face, 1.05, 0.02, BLACK);
  poly(A, 98, 750, face, 0.95, 0.03, WHITE);
  stroke(A, [[80, 736], [97, 745]], 0.08, 0.05, BLACK);
  stroke(A, [[107, 746], [126, 735]], 0.08, 0.05, BLACK);
  for (const cx of [88, 116]) {
    oval(A, cx, 747, 8, 5, 0.04, BLACK);
    oval(A, cx, 748, 6, 3.5, 0.05, WHITE);
    oval(A, cx, 748, 2, 2.5, 0.06, BLACK);
  }
  stroke(A, [[99, 749], [97, 758], [105, 759]], 0.035, 0.05, BLACK);
  stroke(A, [[86, 772], [96, 766], [110, 766], [120, 770]], 0.05, 0.05, BLACK);
  stroke(A, [[70, 750], [78, 757]], 0.03, 0.05, BLACK);

  // Low ventilation grille
  bx(A, A.X(82), A.X(120), 0.02, 0.66, 0, 0.04, 'metal', 0x6d5a4c);
  q(A, A.X(85), A.X(117), 0.07, 0.61, 0.05, 'metal', 0x33302e);
  for (let i = 1; i < 7; i++) q(A, A.X(85), A.X(117), 0.05 + i * 0.077, 0.075 + i * 0.077, 0.06, 'metal', 0x8b7565);

  // ---------- Pink lettering, wrapping round the bend ----------
  const blobs = [[A, 373, 722, 12, 13], [A, 377, 755, 14, 21], [A, 395, 742, 15, 29], [A, 414, 752, 14, 28], [B, 443, 747, 11, 33], [B, 459, 745, 11, 31]];
  for (const [g, x, y, rx, ry] of blobs) oval(g, x, y, rx + 1.8, ry + 2.5, 0.02, 0x8a4c93);
  for (const [g, x, y, rx, ry] of blobs) {
    oval(g, x, y, rx - 0.5, ry - 0.5, 0.03, PINK);
    oval(g, x - 1, y - ry * 0.35, rx * 0.6, ry * 0.35, 0.04, 0xe9b3dc);
    stroke(g, [[x - rx * 0.4, y + ry * 0.35], [x + rx * 0.4, y + ry * 0.15]], 0.05, 0.05, 0x8a4c93);
  }
  for (const [g, x, y0, y1] of [[A, 382, 774, 788], [A, 398, 768, 798], [A, 413, 777, 792], [B, 442, 777, 795], [B, 459, 773, 786]])
    stroke(g, [[x, y0], [x, y1]], 0.06, 0.025, PINK);
  stroke(A, [[366, 718], [373, 727], [380, 717]], 0.04, 0.05, 0x8a4c93);

  // Dark joint / pipe at the bend
  bx(B, 0.01, 0.05, 0, 3.1, 0, 0.04, 'metal', 0x59302f);

  // ---------- Black metal doors with glazed transom ----------
  const dTop = B.Y(706), mid = B.X(539);
  q(B, dr[0], dr[1], 0, dTop, -0.12, 'metal', 0x2d2f34);
  q(B, dr[0], dr[1], dTop, dr[3], -0.12, 'vidrio', 0x4b545c);
  bx(B, dr[0], dr[1], dTop - 0.03, dTop + 0.04, -0.12, 0, 'metal', 0x3a3b40);
  for (let i = 0; i <= 22; i++) {
    const s = dr[0] + 0.02 + i * (dr[1] - dr[0] - 0.04) / 22;
    q(B, s - 0.01, s + 0.01, dTop, dr[3], -0.08, 'metal', 0x8b4f4a);
    q(B, s - 0.009, s + 0.009, 0.04, dTop - 0.03, -0.108, 'metal', 0x45474d);
  }
  for (const s of [dr[0], B.X(508), mid - 0.03, B.X(601), dr[1] - 0.05])
    bx(B, s, s + 0.05, 0, dTop, -0.12, -0.03, 'metal', 0x1f2024);
  // Tags
  const tag = (pts, w) => stroke(B, pts, w || 0.035, -0.02, WHITE);
  tag([[490, 714], [490, 735], [497, 739]]);
  tag([[499, 738], [503, 722], [507, 738]]);
  tag([[509, 718], [513, 736], [517, 722], [521, 737], [526, 712]]);
  tag([[495, 742], [512, 746], [530, 733]]);
  tag([[481, 755], [494, 753]]); tag([[487, 752], [487, 778]]);
  tag([[481, 767], [494, 765]]); tag([[482, 779], [494, 777]]);
  tag([[510, 768], [513, 754], [517, 768]]);
  tag([[519, 756], [523, 755], [523, 767], [519, 767], [519, 756]]);
  tag([[525, 754], [531, 753]]); tag([[528, 754], [528, 767]]);
  const ghost = [[553, 726], [562, 718], [574, 721], [586, 717], [594, 727], [592, 742], [599, 752], [596, 768], [586, 777], [574, 774], [562, 779], [551, 771], [543, 760], [541, 744]];
  poly(B, 570, 748, ghost, 1, -0.025, WHITE);
  poly(B, 570, 748, ghost, 0.9, -0.015, 0x3a3c42);
  poly(B, 570, 748, ghost, 0.82, -0.005, 0xe4e4e4);
  stroke(B, [[553, 740], [563, 735], [565, 752], [554, 757], [553, 740]], 0.04, 0.005, BLACK);
  stroke(B, [[571, 730], [583, 728], [585, 746], [572, 748]], 0.04, 0.005, BLACK);
  stroke(B, [[556, 764], [572, 761], [588, 764]], 0.04, 0.005, BLACK);
  for (let i = 0; i < 8; i++) {
    const x = 545 + i * 7;
    tag(i % 2 ? [[x, 784], [x, 796], [x + 4, 794], [x + 4, 785], [x, 784]] : [[x, 797], [x + 2.5, 783], [x + 5, 796]], 0.03);
  }
  tag([[606, 745], [614, 730], [620, 748]], 0.025);

  // ---------- Peeling white plaster on the parapet ----------
  const px = [441, 450, 456, 466, 477, 488, 500, 512, 524, 536, 548, 560, 572, 584, 596, 606, 616, 626];
  const lo = [652, 660, 682, 693, 684, 690, 696, 683, 680, 687, 679, 682, 676, 684, 681, 668, 671, 660];
  for (let i = 0; i + 1 < px.length; i++) {
    const a = B.X(px[i]), b = B.X(px[i + 1]), t = B.Y(649.5);
    cuad(B.P(a, B.Y(lo[i] + 1.5), 0.012), B.P(b, B.Y(lo[i + 1] + 1.5), 0.012), B.P(b, t, 0.012), B.P(a, t, 0.012), 'liso', 0xc9a79c);
    cuad(B.P(a, B.Y(lo[i]), 0.022), B.P(b, B.Y(lo[i + 1]), 0.022), B.P(b, t, 0.022), B.P(a, t, 0.022), 'liso', 0xe9e3dc);
  }
  poly(B, 520, 664, [[508, 662], [517, 657], [531, 661], [534, 668], [522, 672], [511, 669]], 1, 0.032, 0xb56a62);
  poly(B, 586, 660, [[578, 658], [588, 654], [596, 660], [585, 666]], 1, 0.032, 0xb56a62);
}
