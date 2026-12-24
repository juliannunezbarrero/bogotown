export const medidas = { ancho: 46, fondo: 22, alto: 19.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const RED = 0xc9252c, YEL = 0xe6b84a, CREAM = 0xe8cf96, WHITE = 0xe9e8e4, GREY = 0x8d9092;
  const DARK = 0x2a2e33, GLASS = 0x34424c, BLUE = 0x2467b8, BROWN = 0x6b5140, CONC = 0xa9a59c;

  // ---------- oblique frame of the shop: u along its front, v along its side ----------
  const P = (u, v, y) => [37.5 - 0.624 * u + 0.72 * v, y, 0.782 * u + 0.694 * v];
  const xz = (u, v) => { const p = P(u, v, 0); return [p[0], p[2]]; };

  function prism(pts, y0, y1, mat, col, roofMat, roofCol, bottom) {
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    const cap = (y, m, c) => {
      const q = k => [pts[k][0], y, pts[k][1]];
      let i = 1;
      while (i < n - 1) {
        if (i + 2 < n) { cuad(q(0), q(i), q(i + 1), q(i + 2), m, c); i += 2; }
        else {
          const a = q(i), b = q(i + 1);
          cuad(q(0), a, [(a[0] + b[0]) / 2, y, (a[2] + b[2]) / 2], b, m, c); i += 1;
        }
      }
    };
    cap(y1, roofMat || mat, roofCol === undefined ? col : roofCol);
    if (bottom) cap(y0, mat, col);
  }
  const lb = (u0, u1, v0, v1, y0, y1, mat, col, rm, rc, bot) =>
    prism([xz(u0, v0), xz(u1, v0), xz(u1, v1), xz(u0, v1)], y0, y1, mat, col, rm, rc, bot);

  // wall mappings: s runs left to right as seen from outside, o is outward offset
  const FR = v0 => (s, y, o) => P(15.8 - s, v0 - o, y);
  const SD = u0 => (s, y, o) => P(u0 - o, s, y);
  const MU = (s, y, o) => P(s, 11.7 + o, y);
  const OB = (s, y, o) => [22.55 + 0.7315 * s + 0.6818 * o, y, 8.1 + 0.6818 * s - 0.7315 * o];

  const rect = (f, s0, s1, y0, y1, o, mat, col) =>
    cuad(f(s0, y0, o), f(s1, y0, o), f(s1, y1, o), f(s0, y1, o), mat, col);
  const poly4 = (f, a, b, c, d, o, col) =>
    cuad(f(a[0], a[1], o), f(b[0], b[1], o), f(c[0], c[1], o), f(d[0], d[1], o), 'liso', col);
  function win(f, s0, s1, y0, y1, nx, ny, frame, glass) {
    rect(f, s0, s1, y0, y1, 0.02, 'vidrio', glass);
    const t = 0.07;
    for (let i = 0; i <= nx; i++) {
      const s = s0 + (s1 - s0 - t) * i / nx;
      rect(f, s, s + t, y0, y1, 0.05, 'metal', frame);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0 - t) * j / ny;
      rect(f, s0, s1, y, y + t, 0.055, 'metal', frame);
    }
  }
  function louver(f, s0, s1, y0, y1, n, bays) {
    rect(f, s0, s1, y0, y1, 0.02, 'metal', 0x73777a);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) rect(f, s0, s1, y0 + h * i, y0 + h * (i + 0.5), 0.04, 'metal', 0xa3a7a9);
    for (let i = 0; i <= bays; i++) {
      const s = s0 + (s1 - s0 - 0.07) * i / bays;
      rect(f, s, s + 0.07, y0, y1, 0.06, 'metal', 0x5c6063);
    }
  }

  // ---------- small lettering for oblique walls ----------
  const FONT = {
    A: '010/101/111/101/101', C: '111/100/100/100/111', D: '110/101/101/101/110',
    E: '111/100/110/100/111', I: '1/1/1/1/1', L: '100/100/100/100/111',
    M: '10001/11011/10101/10001/10001', N: '1001/1101/1011/1001/1001',
    O: '111/101/101/101/111', P: '111/101/111/100/100', R: '110/101/110/101/101',
    S: '111/100/111/001/111', T: '111/010/010/010/010', U: '101/101/101/101/111',
    V: '101/101/101/101/010', W: '10001/10001/10101/11011/10001',
    '-': '00/00/11/00/00', '.': '0/0/0/0/1', ' ': '00/00/00/00/00'
  };
  function text(f, s0, y0, px, str, o, col) {
    let s = s0;
    for (let k = 0; k < str.length; k++) {
      const rows = FONT[str[k]].split('/');
      const w = rows[0].length;
      for (let r = 0; r < 5; r++) {
        let c = 0;
        while (c < w) {
          if (rows[r][c] === '1') {
            let e = c;
            while (e < w && rows[r][e] === '1') e++;
            rect(f, s + c * px, s + e * px, y0 + (4 - r) * px, y0 + (5 - r) * px, o, 'liso', col);
            c = e;
          } else c++;
        }
      }
      s += (w + 1) * px;
    }
  }
  function oxxo(f, s0, y0, w, h) {
    rect(f, s0, s0 + w, y0, y0 + h, 0.02, 'liso', 0xf3ead6);
    rect(f, s0 + 0.05, s0 + w - 0.05, y0 + 0.05, y0 + h - 0.05, 0.03, 'liso', 0xe2a33a);
    rect(f, s0 + 0.05, s0 + w - 0.05, y0 + 0.19, y0 + h - 0.19, 0.04, 'liso', 0xd3202a);
    const lw = (w - 0.3) / 4, cy = y0 + h / 2, ry = h / 2 - 0.23, t = 0.09;
    for (let k = 0; k < 4; k++) {
      const cx = s0 + 0.15 + lw * (k + 0.5), rx = lw * 0.48;
      if (k === 0 || k === 3) {
        for (let i = 0; i < 12; i++) {
          const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
          poly4(f,
            [cx + rx * Math.cos(a), cy + ry * Math.sin(a)],
            [cx + rx * Math.cos(b), cy + ry * Math.sin(b)],
            [cx + (rx - t) * Math.cos(b), cy + (ry - t) * Math.sin(b)],
            [cx + (rx - t) * Math.cos(a), cy + (ry - t) * Math.sin(a)], 0.055, 0xffffff);
        }
      } else {
        poly4(f, [cx - rx, cy - ry], [cx - rx + 0.14, cy - ry], [cx + rx, cy + ry], [cx + rx - 0.14, cy + ry], 0.055, 0xffffff);
        poly4(f, [cx + rx - 0.14, cy - ry], [cx + rx, cy - ry], [cx - rx + 0.14, cy + ry], [cx - rx, cy + ry], 0.06, 0xffffff);
      }
    }
  }
  function beam(a, b, t, col) {
    cuad([a[0], a[1] - t, a[2]], [b[0], b[1] - t, b[2]], [b[0], b[1] + t, b[2]], [a[0], a[1] + t, a[2]], 'metal', col);
    const dx = b[0] - a[0], dz = b[2] - a[2], l = Math.sqrt(dx * dx + dz * dz);
    const nx = l > 0.01 ? -dz / l * t : t, nz = l > 0.01 ? dx / l * t : 0;
    cuad([a[0] - nx, a[1], a[2] - nz], [b[0] - nx, b[1], b[2] - nz], [b[0] + nx, b[1], b[2] + nz], [a[0] + nx, a[1], a[2] + nz], 'metal', col);
  }
  function tube(c, r0, r1, y0, y1, n, col, cap) {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([c[0] + r0 * ca, y0, c[1] + r0 * sa], [c[0] + r0 * cb, y0, c[1] + r0 * sb],
        [c[0] + r1 * cb, y1, c[1] + r1 * sb], [c[0] + r1 * ca, y1, c[1] + r1 * sa], 'metal', col);
    }
    if (cap) techo(c[0] - r1 * 0.7, c[0] + r1 * 0.7, c[1] - r1 * 0.7, c[1] + r1 * 0.7, y1, 'metal', col);
  }

  // ================= LEFT WING: AUTOLAVADO =================
  caja(0.1, 15, 0, 4.9, 8.1, 16.5, 'liso', WHITE);
  techo(0.3, 14.8, 8.3, 16.3, 4.92, 'metal', 0x9a9d9e);
  caja(0.1, 15, 4.9, 5.1, 8.1, 8.3, 'liso', 0xd9d8d3);
  caja(0.1, 0.3, 4.9, 5.1, 8.3, 16.5, 'liso', 0xd9d8d3);
  caja(0.1, 15, 4.9, 5.1, 16.3, 16.5, 'liso', 0xd9d8d3);
  pano('frente', 0.1, 15, 0, 0.45, 8.08, 'liso', 0xb9bab7);
  aviso('frente', 3.2, 11.4, 2.95, 4.25, 8.06, 'AUTOLAVADO', { fondo: 0xe9e8e4, tinta: 0x33363a });
  caja(7, 7.5, 4.3, 4.6, 8.02, 8.1, 'metal', 0x4a4d50);
  for (const x of [2.6, 5.2]) {
    pano('frente', x, x + 1.8, 0, 2.35, 8.06, 'metal', 0xbfc1c0);
    pano('frente', x + 0.08, x + 1.72, 0.05, 2.27, 8.04, 'metal', 0xf2f2ef);
    pano('frente', x + 1.45, x + 1.55, 1.0, 1.2, 8.03, 'metal', DARK);
  }
  pano('frente', 9.3, 11, 0.6, 2.8, 8.05, 'liso', 0x1f4c9c);
  pano('frente', 9.5, 10.8, 1.7, 2.7, 8.03, 'liso', 0xe6efe6);
  pano('frente', 9.8, 10.5, 1.95, 2.45, 8.02, 'liso', 0x3b9a5a);
  rejilla(12, 14.6, 0.1, 2.7, 1, 13, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1 - 0.04, 8.04, 'metal', 0xd2d3d0);
  });
  for (const x of [2, 6.5, 11]) ventana('fondo', x, x + 1.6, 2.6, 3.7, 16.5, { vidrio: GLASS, marco: 0xc9cac8, nx: 2, saliente: 0.04 });

  // ================= E.D.S. PASSAGE AND OBLIQUE LINK =================
  prism([[15, 8.1], [22.55, 8.1], [27.4, 12.62], [24.4, 16.5], [15, 16.5]], 0, 4, 'liso', WHITE, 'concreto', 0x96938c);
  pano('frente', 15, 22.55, 3.15, 4, 8.04, 'liso', 0xf3f2ee);
  rejilla(15.6, 18.6, 0.1, 2.9, 1, 14, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1 - 0.05, 8.05, 'metal', 0xc3c5c3);
  });
  ventana('frente', 18.9, 22.3, 0.5, 3.0, 8.1, { vidrio: GLASS, marco: 0xd4d5d2, nx: 4 });
  rect(OB, 0, 6.6, 3.15, 4, 0.05, 'liso', 0xf3f2ee);
  rect(OB, 1.0, 5.5, 2.35, 3.1, 0.04, 'liso', 0xc65f38);
  text(OB, 1.3, 2.52, 0.085, 'E.D.S. AVENIDA', 0.06, 0xf6eee4);
  rect(OB, 1.2, 2.7, 0, 2.3, 0.03, 'metal', 0x5a5e60);
  win((s, y, o) => OB(s, y, o + 0.025), 1.3, 2.6, 0.08, 2.25, 2, 1, 0xd0d2d0, 0x28332f);
  rect(OB, 3.0, 5.3, 0, 2.3, 0.03, 'metal', 0x85898a);
  for (let i = 0; i < 11; i++) rect(OB, 3.05, 5.25, 0.05 + i * 0.2, 0.17 + i * 0.2, 0.045, 'metal', 0xb4b7b6);
  rect(OB, 5.7, 6.6, 0, 3.15, 0.03, 'liso', CREAM);

  // set-back upper floor over the link: continuous ribbon of brown glazing
  caja(15, 22, 4, 6.1, 10.5, 16.4, 'liso', 0xe2e0d9);
  caja(14.9, 22.2, 6.1, 6.25, 10.2, 16.5, 'metal', 0xb7bab9);
  for (let i = 0; i < 3; i++) {
    const a = 15.2 + i * 2.22;
    ventana('frente', a, a + 2.14, 4.4, 5.95, 10.5, { vidrio: BROWN, marco: 0xd9d8d2, nx: 2 });
  }
  ventana('der', 11.5, 15.2, 4.6, 5.8, 22, { vidrio: BROWN, marco: 0xd9d8d2, nx: 4 });
  ventana('fondo', 16.5, 19.5, 4.7, 5.7, 16.4, { vidrio: GLASS, marco: 0xd9d8d2, nx: 3 });

  // ================= OXXO: MAIN VOLUME =================
  lb(0.75, 15.8, 0.95, 11.7, 0, 4.05, 'liso', 0xcfcac0, 'concreto', 0x918f89);
  prism([[27.45, 12.7], [24.4, 16.6], [35.07, 21.73], xz(15.8, 11.7)], 0, 4.05, 'liso', 0xd4d1c9, 'concreto', 0x918f89);

  // plinth and pillars
  lb(0.5, 15.7, 0.5, 0.95, 0, 0.12, 'concreto', 0x9b978e);
  lb(0.35, 2.1, 0.35, 1.3, 0, 3.45, 'concreto', 0xe3c68c);
  lb(14.7, 15.75, 0.4, 0.95, 0, 3.45, 'liso', CREAM);
  lb(0.35, 0.75, 7.3, 8.3, 0, 3.45, 'liso', YEL);

  // front: grey wall with posters
  const F = FR(0.95);
  rect(F, 1.1, 5.0, 0, 2.8, 0.03, 'concreto', 0xa7a6a2);
  rect(F, 1.1, 5.0, 0, 0.8, 0.045, 'concreto', 0x8c8a86);
  rect(F, 1.5, 3.9, 0.75, 2.55, 0.06, 'liso', 0x1c3fa8);
  rect(F, 1.75, 3.65, 2.05, 2.4, 0.075, 'liso', 0xe9ecf6);
  rect(F, 2.0, 3.4, 1.05, 1.7, 0.075, 'liso', 0x5a8be0);
  rect(F, 2.3, 3.1, 1.2, 1.55, 0.085, 'liso', 0xf0cf4a);
  rect(F, 4.1, 4.75, 1.35, 2.15, 0.06, 'liso', 0xcf2a34);
  rect(F, 4.2, 4.65, 1.6, 1.95, 0.075, 'liso', 0xf4e9e6);
  // front: shop glazing
  win(F, 5.0, 6.93, 0.12, 2.8, 2, 1, 0xc7cacb, GLASS);
  rect(F, 5.45, 6.4, 0.3, 1.95, 0.075, 'liso', 0xf1efec);
  rect(F, 5.55, 6.3, 1.2, 1.6, 0.085, 'liso', 0xd22a33);
  rect(F, 5.55, 6.3, 0.45, 0.8, 0.085, 'liso', 0xd22a33);
  win(F, 6.93, 7.78, 0.12, 2.8, 1, 1, 0xd8dada, GLASS);
  rect(F, 7.1, 7.6, 0.9, 1.7, 0.075, 'metal', 0xb8c0c4);
  win(F, 7.78, 9.03, 0.12, 2.8, 1, 1, 0x3a3d40, 0x171b1f);
  win(F, 9.03, 11.63, 0.12, 2.8, 3, 1, 0xc7cacb, GLASS);
  rect(F, 9.7, 10.5, 0.14, 2.0, 0.08, 'liso', 0xcf2630);
  for (let i = 0; i < 4; i++) rect(F, 9.8, 10.4, 0.35 + i * 0.4, 0.58 + i * 0.4, 0.095, 'liso', 0xf5dcd6);
  win(F, 11.63, 13.7, 0.12, 2.8, 2, 1, 0x767b7e, 0x263039);
  rect(F, 9.05, 9.5, 2.1, 2.5, 0.09, 'liso', 0xd152a5);
  louver(F, 1.1, 13.7, 2.8, 3.3, 5, 10);

  // side: low wall, windows, louvres
  lb(0.4, 0.75, 1.3, 7.3, 0, 0.8, 'concreto', 0xaaa59d);
  const S = SD(0.75), SL = SD(0.4), SP = SD(0.35);
  win(S, 1.32, 7.28, 0.82, 2.8, 5, 1, 0xd0d3d4, GLASS);
  // poster on the last pane
  rect(S, 6.15, 7.18, 0.92, 2.6, 0.07, 'liso', 0xc73a2e);
  poly4(S, [6.2, 0.98], [6.65, 0.98], [6.75, 2.2], [6.35, 2.4], 0.085, 0xe5ab7c);
  poly4(S, [6.67, 0.98], [7.12, 0.98], [7.08, 1.9], [6.82, 2.1], 0.085, 0x5a2620);
  rect(S, 2.7, 3.3, 1.1, 2.0, 0.07, 'liso', 0xcc3338);
  rect(S, 5.1, 5.7, 1.1, 2.0, 0.07, 'liso', 0x3c78b8);
  louver(S, 1.3, 7.3, 2.8, 3.3, 5, 5);
  // tags on the low wall and pillars
  for (let i = 0; i < 15; i++) {
    const s = 1.5 + i * 0.38, h = 0.15 * Math.sin(i * 2.3);
    poly4(SL, [s, 0.2], [s + 0.07, 0.2], [s + 0.25 + h, 0.65], [s + 0.18 + h, 0.65], 0.02, i % 3 ? 0x77727a : 0xe3e0dc);
  }
  const FP = FR(0.35);
  for (let i = 0; i < 9; i++) {
    const s = 13.85 + i * 0.16, h = 0.12 * Math.sin(i * 1.9);
    poly4(FP, [s, 0.7 + h], [s + 0.05, 0.7 + h], [s + 0.16, 1.25 - h], [s + 0.11, 1.25 - h], 0.02, 0x4a3b33);
    if (i % 2) poly4(FP, [s, 1.8 + h], [s + 0.18, 1.85 + h], [s + 0.18, 1.9 + h], [s, 1.86 + h], 0.02, 0x9a6a3b);
  }
  for (let i = 0; i < 5; i++) {
    const y = 0.5 + i * 0.5;
    poly4(SP, [7.5, y], [7.58, y], [8.05, y + 0.35], [7.97, y + 0.35], 0.02, 0x3b3a3a);
    poly4(SP, [7.95, y], [8.03, y], [7.6, y + 0.3], [7.52, y + 0.3], 0.025, i % 2 ? 0x3b3a3a : 0xd9d6cc);
  }

  // fascia, interrupted by the mast
  const band = (u0, u1, v0, v1) => {
    lb(u0 + 0.06, u1 - 0.02, v0 + 0.06, v1, 3.3, 3.46, 'liso', YEL, 'liso', YEL, true);
    lb(u0, u1, v0, v1, 3.45, 4.4, 'liso', RED, 'metal', 0xa32026, true);
  };
  band(4.05, 15.8, 0.1, 0.97);
  band(0.1, 2.95, 0.1, 0.97);
  band(0.1, 0.8, 0.97, 8.3);
  const FF = FR(0.1), SF = SD(0.1);
  oxxo(FF, 5.4, 3.48, 2.5, 0.9);
  oxxo(SF, 3.4, 3.48, 2.3, 0.9);
  for (const s of [2.6, 7.2]) {
    lb(0.02, 0.1, s, s + 0.35, 4.0, 4.2, 'metal', DARK);
  }

  // white service annex at the end of the side facade
  lb(0.35, 0.8, 8.3, 11.65, 3.05, 4.45, 'liso', 0xe6e4df, 'concreto', 0xa9a7a1, true);
  lb(0.35, 0.8, 11.35, 11.65, 0, 3.05, 'liso', 0xd6d3cc);
  lb(0.35, 0.8, 9.6, 9.8, 0, 3.05, 'liso', 0xd6d3cc);
  rect(S, 8.35, 9.6, 0, 3.05, 0.02, 'concreto', 0xb3aea5);
  lb(0.4, 0.8, 8.4, 9.55, 0, 0.7, 'concreto', 0xd2cfc8);
  for (let i = 0; i < 2; i++) {
    lb(0.5, 0.8, 8.5, 9.5, 0.75 + i * 0.75, 1.42 + i * 0.75, 'metal', 0x8c8982);
    rect(SD(0.5), 8.6, 9.4, 0.85 + i * 0.75, 1.32 + i * 0.75, 0.02, 'metal', 0x3d3d3e);
  }
  for (let i = 0; i < 14; i++) rect(S, 9.8, 11.35, 0.03 + i * 0.15, 0.13 + i * 0.15, 0.05, 'metal', 0xb9bdb8);
  rect(S, 9.8, 11.35, 0, 2.15, 0.02, 'metal', 0x6b706c);
  rect(S, 9.8, 11.35, 2.15, 3.05, 0.03, 'liso', 0xc9c6c0);
  for (let i = 0; i < 4; i++) rect(S, 9.9 + i * 0.36, 10.2 + i * 0.36, 2.25, 2.95, 0.045, 'liso', i % 2 ? 0xe9e7e2 : 0xa9a4a2);
  poly4(S, [10.0, 0.3], [10.12, 0.3], [10.6, 1.8], [10.48, 1.8], 0.07, 0x2b2d2c);
  poly4(S, [11.1, 0.3], [11.22, 0.3], [10.6, 1.8], [10.48, 1.8], 0.075, 0x2b2d2c);
  poly4(S, [10.75, 0.5], [11.1, 0.6], [11.05, 1.2], [10.7, 1.1], 0.08, 0x6fae72);

  // ================= REAR UPPER FLOOR =================
  lb(10, 17.4, 1.5, 11.7, 4.05, 6.3, 'liso', 0xebe9e3, 'metal', 0x8e9294);
  lb(9.9, 17.4, 1.4, 1.65, 6.3, 6.45, 'liso', 0xd5d3cc);
  lb(9.9, 10.15, 1.65, 11.7, 6.3, 6.45, 'liso', 0xd5d3cc);
  const U = SD(10);
  win(U, 1.75, 6.5, 4.5, 5.95, 5, 1, 0x4a4038, BROWN);
  win(U, 6.8, 11.4, 4.5, 5.95, 4, 1, 0x4a4038, BROWN);
  win(FR(1.5), -1.3, 5.5, 4.5, 5.95, 7, 1, 0x4a4038, BROWN);
  // brick rooftop room with tanks
  lb(14.2, 17.2, 6.8, 11.5, 6.3, 7.5, 'ladrillo', 0x9c5a3f, 'metal', 0x6f6a66);
  tube(xz(15.9, 10.2), 0.55, 0.5, 7.5, 8.6, 10, 0x1f5fb4, true);
  tube(xz(13.2, 9.6), 0.55, 0.55, 6.3, 7.3, 10, 0x26282a, true);
  tube(xz(13.2, 8.2), 0.55, 0.55, 6.3, 7.3, 10, 0x26282a, true);
  // roof equipment
  lb(5.5, 6.9, 4.2, 5.4, 4.05, 4.95, 'metal', 0xc4c7c6);
  lb(5.5, 6.9, 6.2, 7.4, 4.05, 4.95, 'metal', 0xc4c7c6);

  // ================= MURAL PARTY WALL =================
  lb(0.8, 10, 11.45, 11.7, 4.05, 4.4, 'liso', 0x3e8fa0);
  rect(MU, 0.8, 10, 0, 4.4, 0.01, 'liso', 0x4596a6);
  rect(MU, 10, 17.35, 0, 6.3, 0.01, 'liso', 0x7db7c5);
  for (let i = 0; i < 8; i++) {
    const s = 1.2 + i * 1.08, h = 0.3 * Math.sin(i * 1.7);
    poly4(MU, [s, 2.7], [s + 0.9, 2.6 + h * 0.3], [s + 0.8, 3.7 + h], [s + 0.15, 3.6 - h], 0.015, 0x2c7788);
  }
  for (let i = 1; i < 9; i++) rect(MU, 10, 17.35, i * 0.68, i * 0.68 + 0.025, 0.015, 'liso', 0x6aa3b2);
  // lettering band
  for (let i = 0; i < 9; i++) {
    const s = 1.0 + i * 0.86, h = 0.22 * Math.sin(i * 2.1);
    poly4(MU, [s, 0.2], [s + 0.88, 0.2], [s + 0.84, 2.5 + h], [s + 0.04, 2.45 - h], 0.02, 0x24282b);
    poly4(MU, [s + 0.08, 0.3], [s + 0.78, 0.3], [s + 0.74, 2.36 + h], [s + 0.12, 2.32 - h], 0.025, 0xa9b4b7);
    poly4(MU, [s + 0.3, 0.6], [s + 0.42, 0.6], [s + 0.56, 1.2], [s + 0.44, 1.2], 0.03, 0x24282b);
    poly4(MU, [s + 0.3, 1.5], [s + 0.55, 1.5], [s + 0.5, 1.95], [s + 0.35, 1.95], 0.03, 0x24282b);
  }
  // black and white animal figures
  const figs = [[9.3, 3.2, 1.3], [11.4, 3.8, 1.2], [13.3, 4.6, 1.5]];
  for (let k = 0; k < figs.length; k++) {
    const s = figs[k][0], h = figs[k][1], w = figs[k][2];
    poly4(MU, [s, 0.2], [s + w, 0.2], [s + w * 0.8, h * 0.72], [s + w * 0.2, h * 0.72], 0.03, 0x1d2022);
    poly4(MU, [s + w * 0.1, h * 0.7], [s + w * 0.9, h * 0.7], [s + w * 0.95, h * 0.92], [s + w * 0.05, h * 0.92], 0.032, 0x1d2022);
    poly4(MU, [s + w * 0.05, h * 0.9], [s + w * 0.35, h * 0.9], [s + w * 0.2, h * 1.08], [s + w * 0.08, h * 1.08], 0.032, 0x1d2022);
    poly4(MU, [s + w * 0.65, h * 0.9], [s + w * 0.95, h * 0.9], [s + w * 0.92, h * 1.08], [s + w * 0.8, h * 1.08], 0.032, 0x1d2022);
    poly4(MU, [s + w * 0.3, h * 0.73], [s + w * 0.7, h * 0.73], [s + w * 0.78, h * 0.86], [s + w * 0.22, h * 0.86], 0.04, 0xdfe5e6);
    rect(MU, s + w * 0.42, s + w * 0.58, h * 0.74, h * 0.79, 0.048, 'liso', 0x1d2022);
    for (let i = 0; i < 6; i++) {
      const y = 0.4 + i * h * 0.1;
      poly4(MU, [s + w * 0.28, y], [s + w * 0.72, y + 0.12], [s + w * 0.68, y + 0.22], [s + w * 0.32, y + 0.1], 0.04, 0xd4dcde);
    }
    poly4(MU, [s + w * 0.8, h * 0.55], [s + w * 1.25, h * 0.38], [s + w * 1.25, h * 0.48], [s + w * 0.8, h * 0.68], 0.035, 0x1d2022);
  }
  poly4(MU, [8.7, 4.2], [9.1, 4.25], [9.8, 2.4], [9.4, 2.2], 0.035, 0x1d2022);
  // pink corner of the mural
  poly4(MU, [15.2, 0], [17.35, 0], [17.35, 4.2], [16.275, 2.1], 0.025, 0xb9566a);
  rect(MU, 13.9, 14.25, 4.95, 6.1, 0.03, 'liso', 0x24282b);

  // ================= BILLBOARD MAST =================
  const M = xz(3.5, 0.6);
  // flared base
  {
    const b = [P(2.3, 0.14, 0), P(4.7, 0.14, 0), P(4.7, 0.94, 0), P(2.3, 0.94, 0)];
    const t = [P(3.1, 0.2, 3.4), P(3.9, 0.2, 3.4), P(3.9, 0.94, 3.4), P(3.1, 0.94, 3.4)];
    for (let i = 0; i < 4; i++) cuad(b[i], b[(i + 1) % 4], t[(i + 1) % 4], t[i], 'metal', i % 2 ? 0x1d559c : BLUE);
    cuad(P(3.45, 0.1, 0), P(3.55, 0.1, 0), P(3.55, 0.16, 3.4), P(3.45, 0.16, 3.4), 'metal', 0x4d8bd0);
  }
  tube(M, 0.42, 0.4, 0, 11.3, 12, BLUE, false);
  tube(M, 0.55, 0.55, 11.2, 11.4, 12, 0x1b4c8c, true);
  tube(M, 0.36, 0.33, 11.3, 19.2, 12, BLUE, true);
  // ladder
  for (const du of [-0.17, 0.17]) beam(P(3.5 + du, 0.14, 3.4), P(3.5 + du, 0.2, 15), 0.025, 0x1b4c8c);
  for (let i = 0; i < 28; i++) rect(FR(0.17), 12.13, 12.47, 3.7 + i * 0.4, 3.75 + i * 0.4, 0, 'metal', 0x1b4c8c);
  // equipment cabinets and brackets
  lb(3.85, 4.75, 0.2, 1.1, 9.1, 10.3, 'metal', 0xd6d6d3, 'metal', 0xd6d6d3, true);
  lb(2.1, 3.15, 0.2, 1.1, 9.8, 11.1, 'metal', 0xe6e6e2, 'metal', 0xe6e6e2, true);
  beam(P(4.7, 0.6, 9.1), P(3.7, 0.6, 8.3), 0.04, 0x8b9094);
  beam(P(2.15, 0.6, 9.8), P(3.3, 0.6, 8.7), 0.04, 0x8b9094);
  lb(3.85, 4.15, 0.4, 0.8, 7.2, 7.8, 'metal', 0xcfd0cd, 'metal', 0xcfd0cd, true);
  // anti-climb ring
  for (let i = 0; i < 6; i++) {
    const y = 6.7 + (i % 3) * 0.14;
    beam(P(2.5, 0.25 + i * 0.13, y), P(4.5, 0.25 + i * 0.13, y + 0.05), 0.025, 0x6d7276);
  }

  // billboard: two faces opening away from the mast
  const Y0 = 15.2, Y1 = 19.8, BC = 0x2a7fb4;
  prism([xz(2.6, 0.15), xz(15, 0.15), xz(15, 3.5), xz(2.6, 1.2)], Y0, Y1, 'metal', 0x2b3942, 'metal', 0x3a444b, true);
  const BF = (s, y, o) => P(15 - s, 0.15 - o, y);
  const BB = (s, y, o) => P(2.6 + s, 1.2 + 2.3 * s / 12.4 + o, y);
  for (const f of [BF, BB]) {
    rect(f, 0.05, 12.35, Y0 + 0.5, Y1 - 0.05, 0.02, 'liso', BC);
    poly4(f, [0.05, Y0 + 0.5], [12.35, Y0 + 0.5], [12.35, Y0 + 1.5], [0.05, Y0 + 2.6], 0.03, 0x1f6497);
    rect(f, 0.05, 12.35, Y0, Y0 + 0.45, 0.03, 'metal', 0x25323a);
    for (let i = 0; i < 4; i++) rect(f, 1.5 + i * 3, 1.8 + i * 3, Y0 + 0.4, Y0 + 0.65, 0.06, 'metal', DARK);
  }
  // front face: logo and slogan
  const logo = (f, s, y, k) => {
    rect(f, s, s + 0.12 * k, y, y + 2 * k, 0.045, 'liso', 0xf4f8fb);
    rect(f, s, s + 2.3 * k, y, y + 0.12 * k, 0.045, 'liso', 0xf4f8fb);
    rect(f, s, s + 1.5 * k, y + 1.88 * k, y + 2 * k, 0.045, 'liso', 0xf4f8fb);
    rect(f, s + 2.18 * k, s + 2.3 * k, y, y + 1.1 * k, 0.045, 'liso', 0xf4f8fb);
    text(f, s + 0.3 * k, y + 0.55 * k, 0.15 * k, 'I-CO', 0.045, 0xf4f8fb);
  };
  logo(BF, 0.8, 17.4, 1.05);
  text(BF, 0.8, 16.7, 0.09, 'MEDIOS', 0.045, 0xf4f8fb);
  text(BF, 4.3, 17.9, 0.15, 'CREAMOS MOMENTOS', 0.045, 0xf4f8fb);
  text(BF, 4.3, 16.8, 0.15, 'CONECTAN', 0.045, 0xf4f8fb);
  // rear face
  logo(BB, 0.4, 17.5, 0.85);
  text(BB, 2.9, 17.7, 0.115, 'TU MARCA POR LO ALTO', 0.045, 0xf4f8fb);
  text(BB, 5.2, 16.4, 0.085, 'WWW.ICOMEDIOS.COM', 0.045, 0xf4f8fb);
  rect(BB, 7.2, 11.6, 18.9, 19.5, 0.045, 'liso', 0xdfe6ea);
  for (let i = 0; i < 10; i++) rect(BB, 7.6 + i * 0.37, 7.82 + i * 0.37, 19.05, 19.35, 0.055, 'liso', 0x51636f);

  // truss below the panels
  const vb = u => 1.2 + 2.3 * (u - 2.6) / 12.4;
  beam(P(2.6, 0.2, 14.3), P(15, 0.2, 14.3), 0.07, BLUE);
  beam(P(2.6, 1.15, 14.3), P(15, 3.45, 14.3), 0.07, BLUE);
  beam(P(3.5, 0.6, 14.6), P(15, 1.8, 14.6), 0.16, 0x1d559c);
  for (let i = 0; i <= 8; i++) {
    const u = 2.6 + i * 1.55, w = vb(u) - 0.05;
    beam(P(u, 0.2, 14.3), P(u, 0.2, 15.25), 0.045, BLUE);
    beam(P(u, w, 14.3), P(u, w, 15.25), 0.045, BLUE);
    beam(P(u, 0.2, 14.3), P(u, w, 14.3), 0.045, BLUE);
    if (i < 8) {
      const u2 = u + 1.55, w2 = vb(u2) - 0.05;
      beam(P(u, 0.2, 14.3), P(u2, 0.2, 15.25), 0.035, BLUE);
      beam(P(u, w, 14.3), P(u2, w2, 15.25), 0.035, BLUE);
      beam(P(u, 0.2, 14.3), P(u2, w2, 14.3), 0.035, BLUE);
    }
  }
  // long struts from mast to truss
  beam(P(3.6, 0.6, 12.6), P(9.5, 0.4, 14.3), 0.09, BLUE);
  beam(P(3.6, 0.7, 12.6), P(9.5, 2.3, 14.3), 0.09, BLUE);
  // antennas at the far end
  lb(14.95, 15.1, 0.3, 0.55, 14.4, 16.4, 'metal', 0xe4e5e3, 'metal', 0xe4e5e3, true);
  lb(14.95, 15.1, 3.0, 3.25, 14.4, 16.4, 'metal', 0xe4e5e3, 'metal', 0xe4e5e3, true);
}
