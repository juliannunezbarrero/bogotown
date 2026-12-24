export const medidas = { ancho: 37.5, fondo: 15.4, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9553b, BRICK_D = 0x6b3d30, CONC = 0x98928a, COPING = 0x79746b;
  const STEEL = 0x5d6063, WIRE = 0x8b8f92, ROOF = 0x7b7871, ROOF_D = 0x54514c, PLASTER = 0xa3a39e;
  const WALL = 3.4, TOP = 3.7, FENCE = 5.8;

  // ---------- helpers for oblique perimeter segments ----------
  const seg = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az);
    const dx = (bx - ax) / L, dz = (bz - az) / L;
    return { L, P: (s, y, n) => [ax + dx * s - dz * n, y, az + dz * s + dx * n] };
  };
  const obox = (g, s0, s1, y0, y1, n0, n1, m, c) => {
    const P = g.P;
    cuad(P(s0, y0, n0), P(s1, y0, n0), P(s1, y1, n0), P(s0, y1, n0), m, c);
    cuad(P(s1, y0, n1), P(s0, y0, n1), P(s0, y1, n1), P(s1, y1, n1), m, c);
    cuad(P(s0, y1, n0), P(s1, y1, n0), P(s1, y1, n1), P(s0, y1, n1), m, c);
    cuad(P(s0, y0, n1), P(s0, y0, n0), P(s0, y1, n0), P(s0, y1, n1), m, c);
    cuad(P(s1, y0, n0), P(s1, y0, n1), P(s1, y1, n1), P(s1, y1, n0), m, c);
  };

  const pts = [
    [6.65, 0.12], [37.35, 1.5], [36.95, 11.45], [12.7, 10.45], [12.65, 7.9],
    [6.45, 7.8], [6.28, 15.25], [0.15, 15.25], [0.42, 2.95], [6.5, 3.05]
  ];
  const segs = pts.map((p, i) => {
    const q = pts[(i + 1) % pts.length];
    return seg(p[0], p[1], q[0], q[1]);
  });

  // ---------- yard slab, ties everything together ----------
  caja(6.9, 36.7, 0, 0.06, 1.6, 7.6, 'concreto', 0x7f7a72);
  caja(12.9, 36.7, 0, 0.06, 7.6, 10.2, 'concreto', 0x7f7a72);
  caja(0.5, 6.2, 0, 0.06, 3.1, 15.1, 'concreto', 0x7f7a72);
  caja(6.2, 6.9, 0, 0.06, 3.1, 7.6, 'concreto', 0x7f7a72);
  cuad([6.7, 0.05, 0.3], [36.8, 0.05, 1.6], [36.7, 0.05, 1.7], [6.7, 0.05, 1.7], 'concreto', 0x7f7a72);

  // ---------- perimeter wall, pilasters, coping, fence, razor wire ----------
  segs.forEach((g, i) => {
    const front = i === 0, street = i === 0 || i === 8;
    obox(g, 0, g.L, 0, WALL, 0, 0.2, 'ladrillo', BRICK);
    obox(g, 0, g.L, WALL, TOP, -0.06, 0.26, 'concreto', COPING);

    const np = Math.max(1, Math.round(g.L / 3.07));
    for (let k = 0; k <= np; k++) {
      const c = Math.min(g.L - 0.17, Math.max(0.17, k * g.L / np));
      obox(g, c - 0.16, c + 0.16, 0, WALL, -0.03, 0.22, 'concreto', CONC);
    }

    // fence rails
    obox(g, 0, g.L, FENCE - 0.06, FENCE, 0.12, 0.18, 'metal', STEEL);
    obox(g, 0, g.L, TOP, TOP + 0.06, 0.12, 0.18, 'metal', STEEL);

    // main posts with leaning arms, thin posts between them
    const nf = Math.max(1, Math.round(g.L / 3.8));
    const lean = street ? -0.3 : 0.2;
    for (let k = 0; k <= nf; k++) {
      const c = Math.min(g.L - 0.07, Math.max(0.07, k * g.L / nf));
      obox(g, c - 0.06, c + 0.06, TOP, FENCE, 0.09, 0.21, 'metal', STEEL);
      cuad(g.P(c - 0.05, FENCE - 0.05, 0.12), g.P(c + 0.05, FENCE - 0.05, 0.12),
        g.P(c + 0.05, 6.4, 0.12 + lean), g.P(c - 0.05, 6.4, 0.12 + lean), 'metal', STEEL);
      cuad(g.P(c, FENCE - 0.05, 0.1), g.P(c, FENCE - 0.05, 0.2),
        g.P(c, 6.4, 0.18 + lean), g.P(c, 6.4, 0.08 + lean), 'metal', STEEL);
      if (k < nf) {
        const m = (k + 0.5) * g.L / nf;
        obox(g, m - 0.025, m + 0.025, TOP, FENCE, 0.125, 0.175, 'metal', STEEL);
      }
    }

    // chain link, drawn as crossing diagonal wires
    const H = FENCE - TOP, step = front ? 0.22 : 0.5, w = 0.016;
    for (let s = -H + step; s < g.L - 0.05; s += step) {
      const a = Math.max(0, s), b = Math.min(g.L, s + H);
      if (b - a < 0.08) continue;
      const ya = a - s, yb = b - s;
      cuad(g.P(a, TOP + ya, 0.15), g.P(a, TOP + ya + w, 0.15),
        g.P(b, TOP + yb, 0.15), g.P(b, TOP + yb - w, 0.15), 'metal', WIRE);
      cuad(g.P(a, FENCE - ya, 0.155), g.P(a, FENCE - ya - w, 0.155),
        g.P(b, FENCE - yb, 0.155), g.P(b, FENCE - yb + w, 0.155), 'metal', WIRE);
    }

    // razor wire coil
    const pitch = front ? 0.5 : 0.9, n = front ? 7 : 5;
    const turns = Math.floor((g.L - 0.5) / pitch);
    const coil = (t) => {
      const th = t * Math.PI * 2;
      return [0.25 + t * pitch + 0.17 * Math.sin(th), 6.06 - 0.28 * Math.cos(th),
        (street ? 0.06 : 0.2) + 0.12 * Math.sin(th)];
    };
    for (let k = 0; k < turns * n; k++) {
      const a = coil(k / n), b = coil((k + 1) / n);
      cuad(g.P(a[0], a[1], a[2]), g.P(b[0], b[1], b[2]),
        g.P(b[0] + 0.014, b[1] + 0.014, b[2]), g.P(a[0] + 0.014, a[1] + 0.014, a[2]), 'metal', 0xa2a6a8);
    }
  });

  // ---------- graffiti on the street wall ----------
  const F = segs[0];
  const S = (px) => (px - 150) / 49;
  const Y = (py) => (840 - py) / 57;
  const paint = (g, q, n, c) => cuad(g.P(q[0], q[1], n), g.P(q[2], q[3], n), g.P(q[4], q[5], n), g.P(q[6], q[7], n), 'liso', c);

  const BL = 0x5b93bd, PB = 0x9db7c2, WH = 0xc6c5bd;
  [
    [156, 200, 690, WH], [200, 262, 668, PB], [262, 310, 692, WH], [310, 350, 675, PB],
    [350, 470, 668, BL], [470, 594, 672, BL],
    [620, 700, 672, PB], [700, 790, 692, WH], [790, 830, 652, WH], [830, 905, 690, WH],
    [905, 1000, 676, PB], [1000, 1045, 692, PB],
    [1075, 1130, 690, PB], [1130, 1240, 668, PB], [1240, 1330, 680, WH], [1330, 1420, 670, PB], [1420, 1450, 702, PB]
  ].forEach(b => {
    paint(F, [S(b[0]), 0.22, S(b[1]), 0.22, S(b[1]), Y(b[2]), S(b[0]), Y(b[2])], -0.04, b[3]);
  });

  const BK = 0x24242a;
  const letters = [
    // first piece
    [165, 805, 235, 712, 320, 706, 225, 805], [225, 760, 330, 735, 335, 765, 240, 790],
    [325, 790, 335, 700, 355, 680, 385, 795], [365, 735, 465, 692, 497, 705, 400, 770],
    [385, 765, 420, 745, 470, 800, 415, 822], [440, 775, 495, 735, 590, 738, 480, 795],
    // second piece
    [628, 765, 640, 700, 690, 697, 660, 770], [660, 725, 740, 700, 750, 725, 680, 750],
    [665, 800, 720, 735, 752, 745, 705, 828], [762, 805, 765, 705, 795, 700, 792, 812],
    [805, 800, 825, 700, 858, 692, 845, 812], [860, 745, 900, 690, 905, 735, 880, 800],
    [925, 755, 940, 700, 1000, 722, 965, 752],
    // third piece
    [1045, 720, 1090, 742, 1088, 755, 1050, 768], [1098, 790, 1105, 690, 1135, 692, 1130, 795],
    [1135, 695, 1205, 720, 1180, 750, 1135, 735], [1130, 795, 1190, 745, 1210, 765, 1150, 805],
    [1215, 790, 1220, 695, 1250, 695, 1248, 795], [1255, 795, 1290, 695, 1320, 695, 1290, 800],
    [1330, 795, 1335, 690, 1410, 690, 1365, 795], [1370, 760, 1420, 715, 1430, 745, 1390, 795],
    // fourth piece, directly on brick
    [1475, 775, 1485, 700, 1515, 690, 1510, 770], [1500, 730, 1545, 715, 1545, 735, 1500, 752],
    [1530, 775, 1555, 690, 1575, 690, 1572, 775], [1580, 710, 1625, 692, 1625, 712, 1582, 730],
    [1595, 780, 1598, 715, 1618, 710, 1618, 780]
  ];
  letters.forEach((q, i) => {
    let cx = 0, cy = 0;
    for (let k = 0; k < 4; k++) { cx += q[k * 2] / 4; cy += q[k * 2 + 1] / 4; }
    const o = [], b = [];
    for (let k = 0; k < 4; k++) {
      const x = q[k * 2], y = q[k * 2 + 1];
      const ox = x + Math.sign(x - cx) * 5, oy = Math.min(832, y + Math.sign(y - cy) * 5);
      o.push(S(ox), Y(oy));
      b.push(S(x), Y(y));
    }
    paint(F, o, -0.052 - (i % 2) * 0.002, 0xd9d8d0);
    paint(F, b, -0.062 - (i % 2) * 0.002, BK);
  });
  // yellow bubbles and torn white posters
  [[290, 790], [415, 700], [455, 815], [560, 690], [735, 685], [985, 795], [1165, 690], [1440, 740]].forEach(p => {
    const x = S(p[0]), y = Y(p[1]);
    paint(F, [x - 0.14, y, x, y - 0.14, x + 0.14, y, x, y + 0.14], -0.068, 0xd3bd6a);
  });
  [[785, 700, 60, 40], [845, 760, 45, 50], [880, 700, 50, 28], [800, 815, 60, 20]].forEach(p => {
    paint(F, [S(p[0]), Y(p[1] + p[3]), S(p[0] + p[2]), Y(p[1] + p[3] - 6),
      S(p[0] + p[2] - 5), Y(p[1]), S(p[0] + 4), Y(p[1] + 5)], -0.07, 0xd0cec6);
  });

  // set-back left stretch: beige and torn-paper mural
  const W = segs[8];
  paint(W, [0.25, 0.25, 5.8, 0.25, 5.8, 2.75, 0.25, 2.6], -0.04, 0xa8926f);
  for (let k = 0; k < 7; k++) {
    const x = 0.45 + k * 0.76;
    paint(W, [x, 0.7, x + 0.42, 0.55, x + 0.5, 2.35, x + 0.08, 2.5], -0.052, k % 2 ? 0xc5c0b5 : 0x857660);
    paint(W, [x + 0.12, 1.2, x + 0.34, 1.15, x + 0.36, 1.8, x + 0.15, 1.85], -0.062, k % 2 ? 0x8b6248 : 0xcbc6b8);
  }

  // ---------- warehouses ----------
  // corrugated sheet with deep trapezoidal profile
  const corr = (xa, xb, z0, y0, z1, y1, h) => {
    const n = Math.round((xb - xa) / 0.9), p = (xb - xa) / n;
    const fx = [0, 0.3, 0.5, 0.8, 1], fy = [0, h, h, 0, 0];
    for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) {
      const a = xa + (i + fx[k]) * p, b = xa + (i + fx[k + 1]) * p;
      const ha = fy[k], hb = fy[k + 1];
      const col = k === 1 ? 0x8b8880 : (k === 3 ? ROOF_D : ROOF);
      cuad([a, y0 + ha, z0], [b, y0 + hb, z0], [b, y1 + hb, z1], [a, y1 + ha, z1], 'concreto', col);
      cuad([a, y0 + ha - 0.07, z0], [b, y0 + hb - 0.07, z0], [b, y0 + hb, z0], [a, y0 + ha, z0], 'concreto', 0x8f8c85);
    }
  };
  const gable = (x, z0, z1, zr, ye, yr, m, c) =>
    cuad([x, ye, zr], [x, ye, z1], [x, yr, zr], [x, ye, z0], m, c);

  const shed = (x0, x1, z0, z1, ye, yr, nw) => {
    const zr = (z0 + z1) / 2;
    caja(x0, x1, 0, ye, z0, z1, 'ladrillo', BRICK_D);
    gable(x0, z0, z1, zr, ye, yr, 'ladrillo', BRICK_D);
    gable(x1, z0, z1, zr, ye, yr, 'ladrillo', BRICK_D);
    const sl = (yr - ye) / (zr - z0);
    corr(x0 - 0.05, x1 + 0.05, z0 - 0.5, ye - 0.5 * sl + 0.03, zr, yr + 0.03, 0.2);
    inclinado(x0 - 0.05, x1 + 0.05, ye - 0.12 * sl + 0.03, z1 + 0.12, yr + 0.03, zr, 'concreto', ROOF);
    // ridge cap
    caja(x0 - 0.05, x1 + 0.05, yr - 0.02, yr + 0.25, zr - 0.12, zr + 0.12, 'concreto', ROOF_D);
    // dark industrial glazing under the eaves
    rejilla(x0 + 0.2, x1 - 0.2, 2.3, ye - 0.3, nw, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, z0, { vidrio: 0x2f3a40, marco: 0x4a3a33, grosor: 0.06, nx: 3, ny: 2 });
    }, { margenX: 0.2, margenY: 0 });
  };
  shed(7.3, 12.9, 3.2, 7.35, 4.6, 5.45, 3);
  shed(13.1, 19.0, 2.9, 9.8, 4.55, 5.5, 3);
  shed(19.2, 25.9, 3.2, 9.9, 4.75, 5.6, 3);
  shed(26.1, 36.4, 3.0, 10.4, 5.0, 6.05, 5);

  // plastered party walls rising between the sheds
  const party = (x0, x1, z0, z1, ye, yr) => {
    const zr = (z0 + z1) / 2;
    caja(x0, x1, 0, ye, z0, z1, 'concreto', PLASTER);
    gable(x0, z0, z1, zr, ye, yr, 'concreto', PLASTER);
    gable(x1, z0, z1, zr, ye, yr, 'concreto', PLASTER);
    inclinado(x0, x1, ye, z0, yr, zr, 'concreto', COPING);
    inclinado(x0, x1, ye, z1, yr, zr, 'concreto', COPING);
  };
  party(12.9, 13.1, 3.0, 7.5, 4.95, 5.85);
  party(19.0, 19.2, 2.95, 9.9, 5.0, 5.9);
  party(25.9, 26.1, 3.0, 10.1, 5.2, 6.2);

  // grey gabled volume emerging behind the centre roofs
  const gx0 = 22.4, gx1 = 25.9, gm = 23.7, gz0 = 5.2, gz1 = 8.4;
  caja(gx0, gx1, 4.6, 5.55, gz0, gz1, 'concreto', PLASTER);
  [gz0, gz1].forEach(z => {
    cuad([gx0, 5.55, z], [gx1, 5.55, z], [gx1, 5.95, z], [gm, 6.25, z], 'concreto', PLASTER);
  });
  cuad([gx1, 5.55, gz0], [gx1, 5.55, gz1], [gx1, 5.95, gz1], [gx1, 5.95, gz0], 'concreto', PLASTER);
  cuad([gx0 - 0.1, 5.52, gz0 - 0.15], [gm, 6.29, gz0 - 0.15], [gm, 6.29, gz1 + 0.1], [gx0 - 0.1, 5.52, gz1 + 0.1], 'concreto', ROOF_D);
  cuad([gm, 6.29, gz0 - 0.15], [gx1 + 0.1, 5.98, gz0 - 0.15], [gx1 + 0.1, 5.98, gz1 + 0.1], [gm, 6.29, gz1 + 0.1], 'concreto', ROOF_D);

  // cream low-gabled building in the deep left wing
  const cz0 = 8.6, cz1 = 14.8, czr = 11.7, cy = 3.9, cr = 4.8;
  caja(0.75, 5.9, 0, cy, cz0, cz1, 'liso', 0xcdc6b2);
  gable(0.75, cz0, cz1, czr, cy, cr, 'liso', 0xcdc6b2);
  gable(5.9, cz0, cz1, czr, cy, cr, 'liso', 0xcdc6b2);
  inclinado(0.6, 6.0, cy - 0.03, cz0 - 0.2, cr + 0.03, czr, 'concreto', ROOF);
  inclinado(0.6, 6.0, cy - 0.03, cz1 + 0.15, cr + 0.03, czr, 'concreto', ROOF);
  rejilla(1.0, 5.7, 1.4, 2.8, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, cz0, { vidrio: 0x3a474e, marco: 0x6a6a68, nx: 3, ny: 2 });
  }, { margenX: 0.3, margenY: 0 });
}
