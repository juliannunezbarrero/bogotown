export const medidas = { ancho: 88.9, fondo: 81.5, alto: 13.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d5d6, GRIS = 0xa3a7ad, AZUL = 0x2862b8, AZULC = 0x3b82cf, AMAR = 0xe3b312;
  const AMAR2 = 0xb98f10, CONC = 0x9c9a92, LAMA = 0x85898d, LAMAO = 0x50545a, NEGRO = 0x1d1f24;
  const VID = 0x2c6670, VIDO = 0x39464c, MARCO = 0xc3c9cc, ROJO = 0xc22a30, H = 13;

  // Local frames: a = along the wall, y = height, w = depth inwards from the lot line
  const dx = 0.9251, dz = 0.3796;
  const F = (u, y, w) => [9.3 + u * dx - w * dz, y, u * dz + w * dx]; // oblique main facade
  const L = (a, y, w) => F(w, y, a);                                 // oblique left return
  const Q = (s, y, w) => [88.9 - w, y, 28.5 + s];                    // right side

  const q = (T, a0, a1, y0, y1, w, m, c) =>
    cuad(T(a0, y0, w), T(a1, y0, w), T(a1, y1, w), T(a0, y1, w), m, c);
  // sin: 'v' omits top and bottom (thin uprights), 'h' omits the ends (thin horizontals)
  const bx = (T, a, b, y0, y1, w0, w1, m, c, back, sin) => {
    const a0 = Math.min(a, b), a1 = Math.max(a, b);
    q(T, a0, a1, y0, y1, w0, m, c);
    if (sin !== 'h') {
      cuad(T(a0, y0, w1), T(a0, y0, w0), T(a0, y1, w0), T(a0, y1, w1), m, c);
      cuad(T(a1, y0, w0), T(a1, y0, w1), T(a1, y1, w1), T(a1, y1, w0), m, c);
    }
    if (sin !== 'v') {
      cuad(T(a0, y1, w0), T(a1, y1, w0), T(a1, y1, w1), T(a0, y1, w1), m, c);
      cuad(T(a0, y0, w1), T(a1, y0, w1), T(a1, y0, w0), T(a0, y0, w0), m, c);
    }
    if (back) q(T, a0, a1, y0, y1, w1, m, c);
  };
  // thick line in the plane of the wall; modo: 0 = full relief, 1 = flat, 2 = relief without stroke ends
  const trazo = (T, x0, y0, x1, y1, t, w0, w1, m, c, e, modo) => {
    const l = Math.hypot(x1 - x0, y1 - y0), ex = (x1 - x0) / l, ey = (y1 - y0) / l;
    const ax = x0 - ex * e, ay = y0 - ey * e, bx1 = x1 + ex * e, by = y1 + ey * e;
    const nx = -ey * t / 2, ny = ex * t / 2;
    const p = [[ax - nx, ay - ny], [bx1 - nx, by - ny], [bx1 + nx, by + ny], [ax + nx, ay + ny]];
    const f = p.map(k => T(k[0], k[1], w0));
    cuad(f[0], f[1], f[2], f[3], m, c);
    if (modo === 1) return;
    const g = p.map(k => T(k[0], k[1], w1));
    for (let i = 0; i < 4; i += (modo === 2 ? 2 : 1)) {
      const j = (i + 1) % 4;
      cuad(g[i], g[j], f[j], f[i], m, c);
    }
  };
  const lamas = (T, a0, a1, y0, y1, w0, w1, n, c, c2) => {
    bx(T, a0, a1, y0, y1, w0, w1, 'metal', c);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) q(T, a0, a1, y0 + i * h, y0 + i * h + h * 0.35, w0 - 0.02, 'liso', c2);
  };
  const vidriera = (T, a0, a1, y0, y1, w, nx, ys, cv, g) => {
    q(T, a0, a1, y0, y1, w, 'vidrio', cv);
    for (let i = 0; i <= nx; i++) {
      const a = a0 + (a1 - a0) * i / nx;
      const c = Math.min(Math.max(a, a0 + g / 2), a1 - g / 2);
      bx(T, c - g / 2, c + g / 2, y0, y1, w - 0.09, w, 'metal', MARCO, false, 'v');
    }
    ys.forEach(y => bx(T, a0, a1, y - g / 2, y + g / 2, w - 0.11, w, 'metal', MARCO, false, 'h'));
  };

  // ---------- Block lettering ----------
  const OO = [[.3, 0], [.7, 0], [1, .3], [1, .7], [.7, 1], [.3, 1], [0, .7], [0, .3], [.3, 0]];
  const CC = [[1, .22], [.7, 0], [.3, 0], [0, .3], [0, .7], [.3, 1], [.7, 1], [1, .78]];
  const PP = [[0, 0], [0, 1], [.7, 1], [1, .85], [1, .6], [.7, .45], [0, .45]];
  const G = {
    H: [1, 0, [[0, 0], [0, 1]], [[1, 0], [1, 1]], [[0, .5], [1, .5]]],
    O: [1.15, 1, OO], C: [1.05, 1, CC],
    M: [1.25, 0, [[0, 0], [0, 1], [.5, .25], [1, 1], [1, 0]]],
    E: [.82, 0, [[1, 1], [0, 1], [0, 0], [1, 0]], [[0, .5], [.85, .5]]],
    N: [1, 0, [[0, 0], [0, 1], [1, 0], [1, 1]]],
    T: [.9, 0, [[0, 1], [1, 1]], [[.5, 0], [.5, 1]]],
    R: [.95, 1, PP, [[.5, .45], [1, 0]]], P: [.9, 1, PP],
    S: [.9, 1, [[1, .85], [.7, 1], [.3, 1], [0, .82], [0, .65], [.3, .5], [.7, .5], [1, .35], [1, .18], [.7, 0], [.3, 0], [0, .15]]],
    U: [1, 1, [[0, 1], [0, .3], [.3, 0], [.7, 0], [1, .3], [1, 1]]],
    D: [1, 1, [[0, 0], [0, 1], [.6, 1], [1, .7], [1, .3], [.6, 0], [0, 0]]],
    I: [.35, 0, [[.5, 0], [.5, 1]]],
    A: [1.05, 0, [[0, 0], [.5, 1], [1, 0]], [[.2, .32], [.8, .32]]],
    J: [.7, 1, [[1, 1], [1, .3], [.7, 0], [.3, 0], [0, .25]]],
    B: [.9, 1, [[0, 0], [0, 1], [.7, 1], [1, .8], [.7, .52], [1, .25], [.7, 0], [0, 0]], [[0, .52], [.7, .52]]],
    V: [1, 0, [[0, 1], [.5, 0], [1, 1]]],
    L: [.75, 0, [[0, 1], [0, 0], [1, 0]]],
    Z: [.9, 0, [[0, 1], [1, 1], [0, 0], [1, 0]]],
    c: [1, 1, CC], o: [1.05, 1, OO],
    r: [.65, 1, [[0, 0], [0, 1]], [[0, .7], [.45, 1], [1, 1]]],
    n: [.95, 1, [[0, 0], [0, 1]], [[0, .7], [.3, 1], [.7, 1], [1, .7], [1, 0]]],
    a: [1.05, 1, OO, [[1, 0], [1, 1]]]
  };
  const texto = (T, s, a0, a1, y0, y1, t, w0, w1, c, modo) => {
    const gap = 0.16, cs = s.split('');
    let tot = -gap;
    cs.forEach(k => { tot += (G[k] ? G[k][0] : 0.45) + gap; });
    const e = (a1 - a0) / tot;
    let x = a0;
    cs.forEach(k => {
      const g = G[k];
      if (!g) { x += (0.45 + gap) * e; return; }
      const X = v => x + t / 2 + v * (g[0] * e - t), Y = v => y0 + t / 2 + v * (y1 - y0 - t);
      for (let i = 2; i < g.length; i++) for (let j = 1; j < g[i].length; j++) {
        const p = g[i][j - 1], r = g[i][j];
        const recto = p[0] === r[0] || p[1] === r[1];
        const ext = g[1] ? 0.2 * t : (recto ? 0.5 * t : 0);
        trazo(T, X(p[0]), Y(p[1]), X(r[0]), Y(r[1]), t, w0, w1, 'liso', c, ext, modo);
      }
      x += (g[0] + gap) * e;
    });
  };
  // House-shaped logo
  const casa = (T, a, y, s, w, wb) => {
    bx(T, a - .5 * s, a + .5 * s, y, y + .62 * s, w, wb, 'liso', NEGRO);
    const A = (k, h, d) => T(a + k * s, y + h * s, d);
    cuad(A(-.5, .62, w), A(.5, .62, w), A(.17, 1, w), A(-.17, 1, w), 'liso', NEGRO);
    cuad(A(-.5, .62, wb), A(-.5, .62, w), A(-.17, 1, w), A(-.17, 1, wb), 'liso', NEGRO);
    cuad(A(.5, .62, w), A(.5, .62, wb), A(.17, 1, wb), A(.17, 1, w), 'liso', NEGRO);
    cuad(A(-.17, 1, w), A(.17, 1, w), A(.17, 1, wb), A(-.17, 1, wb), 'liso', NEGRO);
    const v = w - 0.03;
    cuad(A(-.43, .56, v), A(-.04, .56, v), A(-.04, .9, v), A(-.15, .9, v), 'liso', 0xe8b92a);
    cuad(A(.04, .56, v), A(.43, .56, v), A(.15, .93, v), A(.04, .93, v), 'liso', 0x2a4fb0);
    cuad(A(-.43, .07, v), A(-.04, .07, v), A(-.04, .49, v), A(-.43, .49, v), 'liso', ROJO);
    cuad(A(.04, .07, v), A(.43, .07, v), A(.43, .49, v), A(.04, .49, v), 'liso', 0xf0f0f0);
  };
  // Zigzag steel fire stair
  const escalera = (T, a, d, yt, w0, w1) => {
    const C = 0x24272b, ym = yt / 2, r = 3.6, b = a + d * 2.3, f = b + d * r;
    bx(T, a, b, yt - .14, yt, w0, w1, 'metal', C);
    bx(T, f, f + d * 1.1, ym - .14, ym, w0, w1, 'metal', C);
    const n = 11;
    for (let i = 0; i < n; i++) {
      const y1 = yt - (yt - ym) * (i + 1) / (n + 1), y2 = ym - ym * (i + 1) / (n + 1);
      bx(T, b + d * r * i / n, b + d * r * (i + 1) / n, y1 - .05, y1, w0, w1, 'metal', C, false, 'h');
      bx(T, f - d * r * i / n, f - d * r * (i + 1) / n, y2 - .05, y2, w0, w1, 'metal', C, false, 'h');
    }
    const g = w0 + .05;
    [[0, .2], [.55, .04], [1, .06]].forEach(k => {
      trazo(T, b, yt + k[0] - .08, f, ym + k[0] - .08, k[1], w0, g, 'metal', C, 0);
      trazo(T, f, ym + k[0] - .08, b, k[0] + .1, k[1], w0, g, 'metal', C, 0);
      if (k[0]) {
        trazo(T, a, yt + k[0], b, yt + k[0], k[1], w0, g, 'metal', C, 0);
        trazo(T, f, ym + k[0], f + d * 1.1, ym + k[0], k[1], w0, g, 'metal', C, 0);
      }
    });
    for (let i = 0; i <= 6; i++) {
      const x = b + d * r * i / 6, y1 = yt - (yt - ym) * i / 6, y2 = ym * i / 6;
      bx(T, x - .025, x + .025, y1 - .1, y1 + .95, w0, g, 'metal', C, false, 'v');
      bx(T, x - .025, x + .025, y2, y2 + 1, w0, g, 'metal', C, false, 'v');
    }
    bx(T, a, a + d * .1, 0, yt + 1, w0, w0 + .1, 'metal', C);
    bx(T, b, b + d * .1, 0, yt, w0, w0 + .1, 'metal', C);
    bx(T, f + d * 1, f + d * 1.1, 0, ym + 1, w0, w0 + .1, 'metal', C);
  };

  // ---------- Main massing ----------
  caja(0.35, 70.9, 0, 12.2, 28.5, 81.2, 'liso', BLANCO);
  caja(70.9, 87.9, 0, 12.2, 28.8, 81.2, 'concreto', CONC);
  const A = F(.3, 12.23, .8), B = F(66.9, 12.23, .8);
  const R1 = [70.9, 12.23, 28.6], R2 = [.35, 12.23, 28.6], R3 = [.35, 12.23, 22.6];
  cuad(A, B, R1, R2, 'concreto', 0x8f9192);
  cuad(A, [(A[0] + R2[0]) / 2, 12.23, (A[2] + R2[2]) / 2], R2, R3, 'concreto', 0x8f9192);
  techo(.35, 87.9, 28.5, 81.2, 12.23, 'concreto', 0x8f9192);

  // ---------- Entrance bay (recessed under the white fascia) ----------
  bx(F, .1, 10.3, 11.3, H, .6, 2.3, 'liso', BLANCO, true);
  bx(F, .3, 9.25, 10.15, 11.3, .8, 2.3, 'liso', 0xe2e3e3);
  q(F, .1, 10.3, 11.27, 11.33, .58, 'liso', 0x8d9092);
  q(F, .1, 10.3, 12.25, 12.28, .58, 'liso', 0xa9acae);
  [2.2, 4.4, 6.8].forEach(u => bx(F, u, u + .22, 10.05, 10.16, 1.2, 1.42, 'metal', NEGRO));
  const W = 2.0;
  lamas(F, 1, 9.2, 9.3, 10.15, W - .05, W + .3, 6, LAMAO, 0x2b2e32);
  vidriera(F, 1, 9.2, 6.5, 9.3, W, 5, [6.55, 6.95, 7.8, 8.6, 9.25], VIDO, .08);
  lamas(F, .9, 9.2, 5.5, 6.5, W - .25, W + .3, 9, LAMA, LAMAO);
  lamas(F, 1, 9.2, 4.8, 5.5, W - .06, W + .3, 5, 0x9b9a96, 0x6e6f70);
  for (let i = 0; i <= 5; i++) { const u = 1 + i * 1.62; bx(F, u, u + .08, 4.8, 5.5, W - .14, W, 'metal', MARCO); }
  vidriera(F, 1, 4.3, .8, 4.8, W, 2, [.85, 1.9, 3.15, 3.9, 4.75], VID, .08);
  bx(F, .9, 4.3, 0, .8, W - .12, W + .3, 'concreto', 0xa39d90);
  for (let i = 0; i < 11; i++) q(F, 1.15 + i * .28, 1.27 + i * .28, 1.95, 3.1, W - .02, 'liso', 0x4f8792);
  texto(F, 'JUAN VALDEZ', 2.0, 4.15, 3.28, 3.58, .05, W - .06, W, 0xf2f2f2, 1);
  // entrance
  vidriera(F, 4.3, 9.2, 3.75, 4.8, W, 3, [4.75], VID, .08);
  bx(F, 4.2, 9.2, 3.15, 3.78, W - .5, W + .1, 'liso', 0x2f6cc4);
  bx(F, 4.2, 9.2, 3.05, 3.15, W - .52, W + .1, 'liso', ROJO);
  texto(F, 'ENTRADA', 5.8, 7.7, 3.29, 3.63, .07, W - .54, W - .49, 0xffffff, 1);
  q(F, 5.75, 7.8, 0, 3.1, W + .5, 'vidrio', 0x20282c);
  [[4.3, 5.75], [7.8, 9.2]].forEach(k => {
    vidriera(F, k[0], k[1], 0, 3.05, W, 1, [.05, 3], 0x2d7384, .08);
    for (let i = 0; i < 5; i++) {
      const u = k[0] + .16 + i * .25;
      bx(F, u, u + .12, .1, 2.95, W - .05, W, 'liso', 0x4b93a5, false, 'v');
    }
    const e = k[0] < 5 ? k[1] : k[0];
    cuad(F(e, 0, W), F(e, 0, W + .5), F(e, 3.1, W + .5), F(e, 3.1, W), 'metal', LAMAO);
  });
  bx(F, 6.74, 6.8, 0, 3.05, W + .4, W + .5, 'metal', MARCO);
  bx(F, 4.75, 5.6, 1.2, 1.95, W - .1, W, 'liso', 0xd98a4a);
  q(F, 4.75, 5.6, 1.72, 1.95, W - .12, 'liso', 0x3559a8);
  // concrete pillar and dark louvred return
  bx(F, 9.2, 10.35, 0, 11.3, .7, 2.5, 'concreto', 0xa9a8a2);
  bx(F, 9.08, 9.2, 5.5, 10.15, .95, 2.1, 'metal', LAMAO);

  // ---------- Left return ----------
  bx(L, .6, 24.3, 11.3, H, .1, .5, 'liso', BLANCO, true);
  bx(L, .8, 9.1, 10.15, 11.3, .3, 1.4, 'liso', 0xe2e3e3);
  bx(L, .8, 9.1, 11.25, 12.2, .3, 1.4, 'liso', BLANCO);
  lamas(L, 2, 9, 9.3, 10.15, .95, 1.3, 6, LAMAO, 0x2b2e32);
  vidriera(L, 2, 9, 6.5, 9.3, 1, 4, [6.55, 6.95, 7.8, 8.6, 9.25], VIDO, .08);
  lamas(L, 1.75, 9, 4.8, 6.5, .9, 1.3, 14, LAMA, LAMAO);
  vidriera(L, 2, 9, .8, 4.8, 1, 4, [.85, 1.9, 3.15, 3.9, 4.75], VID, .08);
  bx(L, 1.88, 9, 0, .8, .88, 1.3, 'concreto', 0xa39d90);
  bx(L, 9, 24.3, 4.6, 11.3, .3, 1.3, 'liso', BLANCO);
  bx(L, 9, 24.3, 0, 4.6, .25, 1.3, 'concreto', CONC);
  for (let i = 1; i < 6; i++) q(L, 9, 24.3, 4.6 + i * 1.12, 4.63 + i * 1.12, .28, 'liso', 0xa9acae);

  // ---------- Long main facade ----------
  const w = .8;
  q(F, 10.3, 60.8, 4.8, H, w, 'liso', BLANCO);
  bx(F, 10.3, 60.8, 12.1, H, w, 1.1, 'liso', BLANCO, true);
  for (let i = 0; i < 4; i++) {
    const y = 8.2 + i * 1.2;
    q(F, 23, 51, y, y + .025, w - .012, 'liso', 0xb0b3b5);
  }
  q(F, 10.3, 60.8, 12.3, 12.33, w - .012, 'liso', 0xb0b3b5);
  [16.5, 23.2, 30, 37, 44, 50.9].forEach(u => q(F, u, u + .03, u < 23 ? 11.6 : 7.2, H, w - .014, 'liso', 0xb0b3b5));
  bx(F, 10.35, 60.8, 0, .9, .68, 1.1, 'concreto', 0xa39d90);
  // ribbon shopfront glazing
  vidriera(F, 10.35, 41, .9, 4.8, .95, 9, [.95, 2.05, 3.3, 4.05, 4.75], VID, .09);
  for (let i = 0; i < 66; i++) {
    const u = 10.6 + i * .46;
    if (i % 22 < 17) q(F, u, u + .16, 2.1, 3.25, .93, 'liso', 0x4c7f88);
  }
  lamas(F, 10.35, 41, 4.8, 5.75, .65, 1.1, 8, LAMA, LAMAO);
  lamas(F, 41, 44.2, .9, 5.75, .62, 1.1, 30, 0xb3b7ba, 0x7b8085);
  // grey panelling
  bx(F, 44.2, 59.3, .9, 5.75, .72, 1.1, 'liso', GRIS);
  [2.1, 3.3, 4.5].forEach(y => q(F, 44.2, 59.3, y, y + .03, .7, 'liso', 0x858a90));
  [47.8, 51.4, 55].forEach(u => q(F, u, u + .03, .9, 5.75, .7, 'liso', 0x858a90));
  bx(F, 57.9, 59.1, 0, 2.3, .66, .8, 'metal', 0x3a3e43);
  // blue billboard volume
  bx(F, 10.3, 23, 5.75, 11.6, .5, 1, 'liso', AZUL);
  [12.8, 15.3, 17.9, 20.4].forEach(u => q(F, u, u + .03, 5.75, 11.6, .48, 'liso', 0x1f4f98));
  [6.7, 11.1].forEach(y => q(F, 10.3, 23, y, y + .03, .48, 'liso', 0x1f4f98));
  bx(F, 11, 22.7, 7.1, 10.85, .25, .55, 'metal', 0xd5d8da);
  q(F, 11.12, 22.58, 7.22, 10.73, .23, 'liso', 0x1b2436);
  for (let i = 0; i < 20; i++) {
    const u = 16.6 + i * .298;
    q(F, u, u + .298, 7.22, 10.73, .215, 'liso', [0x5b4a86, 0x8a5a78, 0x3d3a70, 0xa8705f][i % 4]);
  }
  q(F, 16.6, 22.56, 7.22, 7.9, .2, 'liso', 0x3a2c3e);
  // figure on the billboard
  const R = (a0, a1, y0, y1, d, c) => q(F, a0, a1, y0, y1, d, 'liso', c);
  R(16.7, 17.5, 7.5, 9.6, .19, 0x1c2030);
  R(17.4, 18.5, 7.6, 9.0, .18, 0x8fb2d6);
  R(17.45, 18.35, 8.8, 10.3, .17, 0x4a2a24);
  R(17.75, 18.25, 9.2, 10.05, .16, 0xd9a288);
  R(17.6, 17.8, 9.4, 9.9, .15, 0xd9eef2);
  R(17.6, 19.6, 7.4, 7.9, .15, 0x7ea4cc);
  R(18.4, 19.1, 8.3, 8.55, .15, 0xd9a288);
  R(20, 21, 8.3, 9.4, .19, 0x2b3a78);
  R(20.1, 20.9, 8.5, 9.2, .18, 0xd98ab0);
  R(21.6, 22.1, 7.8, 10, .19, 0x26345f);
  texto(F, 'MEJORAR', 11.6, 14.0, 9.45, 9.95, .1, .19, .25, 0xffffff, 1);
  texto(F, 'TU ESPACIO', 11.6, 14.9, 8.75, 9.25, .1, .19, .25, 0xffffff, 1);
  texto(F, 'TE HACE BIEN', 11.6, 15.7, 8.05, 8.55, .14, .19, .25, 0xffffff, 1);
  // blue band and main sign
  bx(F, 23, 51.2, 5.75, 7.2, .55, 1, 'liso', AZULC);
  for (let i = 1; i < 8; i++) q(F, 23 + i * 3.5, 23.03 + i * 3.5, 5.75, 7.2, .53, 'liso', 0x2c69b0);
  texto(F, 'HOMECENTER', 34.4, 48, 8.9, 10.5, .4, .4, .82, 0x1f3fa0, 0);
  texto(F, 'SODIMAC', 39.4, 43.5, 7.8, 8.5, .17, .55, .82, ROJO, 2);
  texto(F, 'corona', 43.9, 48, 7.65, 8.4, .18, .55, .82, 0x1f3478, 2);
  // blue panel with house logo and fire exit
  bx(F, 51.2, 59.3, 5.75, 11.5, .55, 1, 'liso', AZULC);
  [7.2, 8.6, 10.1].forEach(y => q(F, 51.2, 59.3, y, y + .03, .53, 'liso', 0x2c69b0));
  [53.9, 56.6].forEach(u => q(F, u, u + .03, 5.75, 11.5, .53, 'liso', 0x2c69b0));
  q(F, 51.4, 52.6, 5.8, 8.1, .51, 'liso', 0x14181f);
  casa(F, 56.3, 7.1, 3.3, .2, .6);
  escalera(F, 51.2, 1, 5.8, .03, .54);
  // vertical stair glazing
  vidriera(F, 59.3, 60.8, .9, 11.5, .72, 2, [.95, 2.1, 3.3, 4.5, 6.6, 7.8, 9, 10.2, 11.45], 0x4a6570, .08);
  bx(F, 59.3, 60.8, 5.3, 6.2, .6, .9, 'concreto', CONC);
  // grey tower
  bx(F, 60.8, 65.6, .9, 13.4, .1, 4, 'liso', GRIS, true);
  bx(F, 60.9, 65.5, 0, .9, .2, 4, 'concreto', CONC);
  for (let i = 1; i < 11; i++) q(F, 60.8, 65.6, .9 + i * 1.15, .93 + i * 1.15, .08, 'liso', 0x868b92);
  bx(F, 60.9, 65.4, 13.4, 13.65, .25, 3.6, 'metal', 0x6d7277, true);
  // recessed link between tower and yellow box
  q(F, 65.6, 66.9, 0, H, w, 'liso', GRIS);
  const E0 = F(66.9, 0, w);
  cuad([E0[0], 0, E0[2]], [70.9, 0, 28.9], [70.9, H, 28.9], [E0[0], H, E0[2]], 'liso', GRIS);
  caja(70.9, 74, .9, H, 28.65, 29, 'liso', GRIS);
  // parapet floodlights
  for (let i = 0; i < 13; i++) {
    const u = 9.6 + i * 3.8;
    bx(F, u, u + .06, 12.9, 13.7, .82, .88, 'metal', 0x55595d);
    bx(F, u - .15, u + .21, 13.6, 13.78, .4, .88, 'metal', 0x44484c);
  }

  // ---------- Yellow CONSTRUCTOR volume ----------
  caja(74, 88.4, .9, H, 28.5, 29, 'liso', AMAR);
  for (let i = 1; i < 10; i++) {
    const y = .9 + i * 1.21;
    pano('frente', 74, 88.4, y, y + .03, 28.485, 'liso', AMAR2);
    q(Q, .02, 5.9, y, y + .03, .48, 'liso', AMAR2);
    q(Q, 7.4, 32, y, y + .03, .48, 'liso', AMAR2);
  }
  caja(87.7, 88.4, .9, H, 28.5, 34.4, 'liso', AMAR);
  caja(87.7, 88.4, .9, H, 35.9, 60.5, 'liso', AMAR);
  lamas(Q, 5.9, 7.4, .9, H, .9, 1.3, 50, 0x8f8a78, 0x4d4a40);
  [12.8, 19.2, 25.6].forEach(s => q(Q, s, s + .04, .9, H, .47, 'liso', AMAR2));
  caja(87.7, 88.15, 0, .9, 28.8, 60.5, 'concreto', CONC);
  caja(87.8, 88.6, 0, .45, 33.5, 38.5, 'concreto', 0x8b887f);
  texto(Q, 'CONSTRUCTOR', 8.9, 25.6, 8.6, 10.3, .42, .1, .52, 0x26272b, 0);
  casa(Q, 15.7, 7.45, .95, .3, .52);
  texto(Q, 'SODIMAC', 16.5, 20.9, 7.5, 8.2, .17, .25, .52, ROJO, 2);
  texto(Q, 'corona', 21.4, 25.5, 7.45, 8.15, .18, .25, .52, 0x23284a, 2);
  caja(88.35, 88.5, 5.7, 6.65, 43.3, 54.1, 'liso', 0x2b2d31);
  aviso('der', 43.4, 54, 5.75, 6.6, 88.53, 'JUNTOS HACEMOS CRECER SU NEGOCIO', {fondo: 0x2b2d31, tinta: 0xffffff});
  caja(88.35, 88.46, 4.6, 5.6, 37.2, 38.3, 'metal', 0xa9adb0);

  // White rear part of the right side
  caja(87.7, 88, 4.6, H, 60.5, 69, 'liso', BLANCO);
  caja(87.7, 88, 4.6, 12.6, 69, 81.4, 'liso', BLANCO);
  caja(87.7, 88.05, 0, 4.6, 60.5, 81.4, 'concreto', 0x9a9384);
  for (let i = 1; i < 7; i++) q(Q, 32, 52.9, 4.6 + i * 1.15, 4.63 + i * 1.15, .88, 'liso', 0xb0b3b5);
  [36.5, 40.5, 47.5].forEach(s => q(Q, s, s + .03, 4.6, 12.6, .87, 'liso', 0xb0b3b5));
  lamas(Q, 42.6, 44.3, 8, 11.3, .82, 1, 14, LAMAO, 0x2b2e32);
  bx(Q, 42.8, 44.1, 5.8, 8, .8, 1, 'metal', 0x2f3337);
  escalera(Q, 44.5, -1, 5.8, .1, .87);

  // ---------- Left party side and back ----------
  caja(.15, .45, 4.6, H, 22.9, 81.4, 'liso', BLANCO);
  caja(.1, .45, 0, 4.6, 22.9, 81.4, 'concreto', CONC);
  for (let i = 0; i < 6; i++) {
    const z = 28 + i * 9;
    pano('izq', z, z + .05, 4.6, H, .13, 'liso', 0xa9acae);
    ventana('izq', z + 2, z + 6, 9.4, 10.6, .15, {vidrio: VIDO, marco: LAMAO, nx: 4, ny: 1});
  }
  caja(.15, 88, 4.6, H - .4, 81.1, 81.4, 'liso', BLANCO);
  caja(.15, 88, 0, 4.6, 81.1, 81.43, 'concreto', CONC);
  for (let i = 0; i < 5; i++) {
    const x = 12 + i * 8;
    pano('fondo', x, x + 4.2, 0, 4.2, 81.46, 'metal', 0x7d8388);
    for (let j = 1; j < 8; j++) pano('fondo', x, x + 4.2, j * .52, j * .52 + .04, 81.48, 'liso', 0x565b60);
  }
  pano('fondo', 60, 61.2, 0, 2.3, 81.46, 'metal', 0x3a3e43);
  for (let i = 0; i < 5; i++)
    ventana('fondo', 54 + i * 6, 57 + i * 6, 8.6, 10, 81.4, {vidrio: VIDO, marco: LAMAO, nx: 3, ny: 1});

  // ---------- Roof ----------
  for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) {
    const x = 7 + i * 11.4, z = 33 + j * 16;
    caja(x, x + 1.6, 12.2, 12.5, z, z + 11, 'metal', 0xb9bec1);
    techo(x + .12, x + 1.48, z + .12, z + 10.88, 12.52, 'vidrio', 0x9fb4bb);
  }
  [[13, 40], [24.5, 56], [36, 42], [47.5, 60], [59, 44], [78, 58], [78, 40]].forEach(k => {
    caja(k[0], k[0] + 3, 12.2, 13.5, k[1], k[1] + 2.2, 'metal', 0xa4a9ac);
    caja(k[0] + .5, k[0] + 2.5, 13.5, 13.65, k[1] + .3, k[1] + 1.9, 'metal', 0x4b5054);
  });
  caja(20, 20.7, 12.2, 12.9, 42, 56, 'metal', 0xb4b8ba);
  caja(20, 27, 12.2, 12.8, 56.6, 57.2, 'metal', 0xb4b8ba);
}
