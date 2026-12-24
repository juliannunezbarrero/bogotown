export const medidas = { ancho: 52.5, fondo: 39.6, alto: 37.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb59f84, BR2 = 0xa8916f, SOF = 0xd9d6cf, NEG = 0x2b2d31, MET = 0x4b4f54,
        VAZ = 0x35607a, VCL = 0x66777b, VOS = 0x2c3336, VVE = 0xb0cbc7, VMO = 0x45446f,
        GRIS = 0x8b8b88, PLATA = 0xd0d0ce, CONC = 0xb8b2a6;
  const S = 7.5, FH = 3.3, YT = 30.6, YP = 31.3, YR = 34.2, YC = 34.7;

  // ---- oblique wall frames: t along the wall, d outward ----
  const muro = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    return { P, L, ux: dx / L, uz: dz / L, nx: dz / L, nz: -dx / L };
  };
  const pt = (w, t, d, y) => [w.P[0] + w.ux * t + w.nx * d, y, w.P[1] + w.uz * t + w.nz * d];
  const q = (w, t0, t1, y0, y1, d, m, c) =>
    cuad(pt(w, t0, d, y0), pt(w, t1, d, y0), pt(w, t1, d, y1), pt(w, t0, d, y1), m, c);
  const hor = (w, t0, t1, d0, d1, y, m, c) =>
    cuad(pt(w, t0, d0, y), pt(w, t1, d0, y), pt(w, t1, d1, y), pt(w, t0, d1, y), m, c);
  const blq = (w, t0, t1, y0, y1, d0, d1, m, c, cb) => {
    q(w, t0, t1, y0, y1, d1, m, c);
    hor(w, t0, t1, d0, d1, y1, m, c);
    hor(w, t0, t1, d0, d1, y0, m, cb === undefined ? c : cb);
    for (const t of [t0, t1])
      cuad(pt(w, t, d0, y0), pt(w, t, d1, y0), pt(w, t, d1, y1), pt(w, t, d0, y1), m, c);
  };
  const vent = (w, t0, t1, y0, y1, d, n, vid, ny) => {
    q(w, t0, t1, y0, y1, d + 0.03, 'vidrio', vid);
    const g = 0.07, e = d + 0.07;
    q(w, t0, t1, y0, y0 + g, e, 'metal', MET);
    q(w, t0, t1, y1 - g, y1, e, 'metal', MET);
    for (let i = 0; i <= n; i++) {
      const c = t0 + g / 2 + (t1 - t0 - g) * i / n;
      q(w, c - g / 2, c + g / 2, y0, y1, e, 'metal', MET);
    }
    for (let j = 1; j < (ny || 1); j++) {
      const y = y0 + (y1 - y0) * j / ny;
      q(w, t0, t1, y - g / 2, y + g / 2, e, 'metal', MET);
    }
  };
  const plano = (a, b, c, d, y, m, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], m, col);

  // ---- stroke lettering on oblique walls ----
  const LET = {
    D: [[0,0, 0,1, .5,1, .8,.7, .8,.3, .5,0, 0,0]],
    A: [[0,0, .4,1, .8,0]],
    V: [[0,1, .4,0, .8,1]],
    I: [[.4,0, .4,1]],
    E: [[.8,1, .2,1, 0,.8, 0,.2, .2,0, .8,0], [0,.5, .7,.5]],
    N: [[0,0, 0,1, .8,0, .8,1]],
    B: [[0,1, .65,1, .8,.75, .65,.5, .1,.5], [.65,.5, .8,.25, .65,0, 0,0]],
    Y: [[0,1, 0,.6, .15,.45, .65,.45, .8,.6, .8,1], [.4,.45, .4,0]],
    T: [[0,1, .8,1], [.4,1, .4,0]],
    O: [[.2,0, 0,.25, 0,.75, .2,1, .6,1, .8,.75, .8,.25, .6,0, .2,0]],
    R: [[0,0, 0,1, .6,1, .8,.75, .6,.5, 0,.5], [.4,.5, .8,0]],
    1: [[.15,.8, .45,1, .45,0]],
    2: [[0,.8, .2,1, .6,1, .8,.75, 0,0, .8,0]],
    3: [[0,1, .8,1, .4,.6, .8,.4, .8,.15, .6,0, 0,0]]
  };
  const trazos = (w, d, t, y, sx, sy, g, lista, m, c) => {
    for (const p of lista) for (let i = 0; i + 3 < p.length; i += 2) {
      const a = t + p[i] * sx, b = y + p[i + 1] * sy, a2 = t + p[i + 2] * sx, b2 = y + p[i + 3] * sy;
      const l = Math.sqrt((a2 - a) * (a2 - a) + (b2 - b) * (b2 - b));
      const ex = (a2 - a) / l * g / 2, ey = (b2 - b) / l * g / 2;
      cuad(pt(w, a - ex - ey, d, b - ey + ex), pt(w, a2 + ex - ey, d, b2 + ey + ex),
           pt(w, a2 + ex + ey, d, b2 + ey - ex), pt(w, a - ex + ey, d, b - ey - ex), m, c);
    }
  };
  const texto = (w, d, t, y, paso, sx, sy, g, s, c) => {
    for (let i = 0; i < s.length; i++) trazos(w, d, t + i * paso, y, sx, sy, g, LET[s[i]], 'metal', c);
  };

  // ---- plan ----
  const A = [0.2, 13.55], B = [6.6, 4.6], C = [45.25, 0.05], D = [46.35, 15.75], E = [46.35, 21],
        F = [43.5, 25.9], G = [48.1, 29.1], H = [41.9, 39.45], I = [30.5, 33.1], J = [10.4, 20.6],
        A2 = [1.7, 14.55], B2 = [8.6, 4.37];
  const fr = muro(B, C), ch = muro(A, B), L = fr.L;

  // solid core
  caja(11, 44, 0, 34, 7, 20, 'concreto', 0x77736b);

  // ---- perimeter walls ----
  const wCD = muro(C, D), wDE = muro(D, E), wEF = muro(E, F), wFG = muro(F, G),
        wGH = muro(G, H), wHI = muro(H, I), wIJ = muro(I, J), wJA = muro(J, A), wJA2 = muro(J, A2);
  q(wCD, 0, wCD.L, S, YC, 0, 'ladrillo', BR);
  q(wCD, 1.65, wCD.L, 0, S, 0, 'ladrillo', BR);
  for (const w of [wDE, wEF, wFG, wGH, wHI, wIJ]) q(w, 0, w.L, 0, YC, 0, 'ladrillo', BR);
  q(wJA, 0, wJA.L, 0, YP, 0, 'ladrillo', BR);
  q(wJA2, 0, wJA2.L, YT, YC, 0, 'ladrillo', BR);

  // roof, terrace over the chamfer
  plano(A2, B2, C, J, YR, 'concreto', 0x8f8b84);
  plano(J, C, D, I, YR, 'concreto', 0x8f8b84);
  plano(D, E, F, I, YR, 'concreto', 0x8f8b84);
  plano(F, G, H, I, YR, 'concreto', 0x8f8b84);
  plano(A, B, B2, A2, YT, 'concreto', 0x9a958c);

  // ---- main facade: brick bands and recessed ribbon windows ----
  const ini = [2.2, 2.2, 2.2, 2.2, 2.2, 3.0, 3.8, 4.6];
  const fin = L - 2.3;
  for (let i = 0; i < 8; i++) {
    const y = S + FH * i, a = i === 7 ? 2.02 : 0, s = ini[i];
    blq(fr, a, L, y, y + 1.4, -0.4, 0, 'ladrillo', BR, BR2);
    blq(fr, a, s, y + 1.4, y + FH, -0.4, 0, 'ladrillo', BR);
    blq(fr, fin, L, y + 1.4, y + FH, -0.4, 0, 'ladrillo', BR);
    vent(fr, s, fin, y + 1.4, y + FH, -0.4, Math.round((fin - s) / 1.55), VAZ);
  }
  blq(fr, 2.02, L, S + FH * 8, YC, -0.4, 0, 'ladrillo', BR, BR2);
  q(fr, 0, 2.02, YT, YP, 0, 'ladrillo', BR);

  // ---- chamfered corner ----
  q(ch, 0, 10.1, 0, S, 0, 'ladrillo', BR);
  q(ch, 0, ch.L, S, YP, 0, 'ladrillo', BR);
  vent(ch, 3.9, 8.1, 19.7, 24.3, 0, 3, VAZ, 2);
  const arco = [];
  for (let i = 0; i <= 10; i++) {
    const r = Math.PI * i / 10;
    arco.push(-Math.cos(r), Math.sin(r));
  }
  trazos(ch, 0.05, 6, 29.3, 1.15, 0.75, 0.17, [arco], 'liso', 0xe0a030);
  // set-back top storey
  const k = muro(A2, B2);
  q(k, 0, k.L, YT, YC, 0, 'ladrillo', BR);
  vent(k, 0.5, k.L - 0.5, 32.5, 33.9, 0, 9, VOS);

  // ---- glass prism on the corner ----
  const m4 = pt(ch, 10.1, 0, 0), Q0p = pt(ch, 3, 0, 0);
  const Q0 = [Q0p[0], Q0p[2]], Q1 = [0.35, 7.9], Q2 = [1.2, 6.55], Q3 = [5.4, 4.85], Q4 = [m4[0], m4[2]];
  const PT = 19.7;
  const franjas = [
    [0, 3.1, VCL], [3.1, 5.0, VCL], [5.0, 7.1, VCL], [7.1, 7.9, VOS], [7.9, 10.4, VVE],
    [10.4, 11.4, VMO], [11.4, 13.7, VVE], [13.7, 14.8, VMO], [14.8, 16.2, VVE],
    [16.2, 18.8, VMO], [18.8, PT, 0x8ea3b5]
  ];
  const cortina = (w, t0, t1, n, fs, dm) => {
    for (const f of fs) {
      q(w, t0, t1, f[0], f[1], 0, 'vidrio', f[2]);
      q(w, t0, t1, f[1] - 0.07, f[1], 0.03, 'metal', MET);
    }
    q(w, t0, t1, 0, 0.18, 0.04, 'metal', NEG);
    const top = fs[fs.length - 1][1];
    for (let i = 0; i <= n; i++) {
      const c = t0 + 0.07 + (t1 - t0 - 0.14) * i / n;
      blq(w, c - 0.07, c + 0.07, 0, top, 0, dm, 'metal', MET);
    }
  };
  cortina(muro(Q0, Q1), 0, muro(Q0, Q1).L, 2, franjas, 0.12);
  cortina(muro(Q1, Q2), 0, muro(Q1, Q2).L, 1, franjas, 0.12);
  cortina(muro(Q2, Q3), 0, muro(Q2, Q3).L, 2, franjas, 0.12);
  cortina(muro(Q3, Q4), 0, muro(Q3, Q4).L, 1, franjas, 0.04);
  plano(Q0, Q1, Q2, Q3, PT - 0.5, 'metal', 0x5b6068);
  plano(Q0, Q3, Q4, [(Q0[0] + Q4[0]) / 2, (Q0[1] + Q4[1]) / 2], PT - 0.5, 'metal', 0x5b6068);

  // ---- recessed double-height ground floor ----
  const R = -1.6;
  const g0 = pt(fr, 0, R, 0), G0 = [g0[0], g0[2]];
  hor(fr, 0, L, 0, R - 0.05, S, 'liso', SOF);
  plano(B, G0, Q4, [(B[0] + Q4[0]) / 2, (B[1] + Q4[1]) / 2], S, 'liso', SOF);
  const wq = muro(Q4, G0);
  q(wq, 0, wq.L, 0, S, 0, 'vidrio', VCL);

  const vitrina = (w, d, t0, t1, n, filas) => {
    for (const f of filas) {
      q(w, t0, t1, f[0], f[1], d, 'vidrio', f[2]);
      q(w, t0, t1, f[1] - 0.09, f[1], d + 0.05, 'metal', NEG);
    }
    q(w, t0, t1, 0, 0.2, d + 0.05, 'metal', NEG);
    for (let i = 0; i <= n; i++) {
      const c = t0 + 0.07 + (t1 - t0 - 0.14) * i / n;
      blq(w, c - 0.07, c + 0.07, 0, filas[filas.length - 1][1], d, d + 0.2, 'metal', NEG);
    }
  };

  // BYD showroom
  vitrina(fr, R, 0, 21.9, 10, [[0, 3.0, VCL], [3.0, 5.0, VCL], [5.0, S, VOS]]);
  texto(fr, R + 0.23, 0.55, 3.55, 1.35, 1.35, 0.95, 0.2, 'BYD', 0xf4f4f2);
  blq(fr, 0.1, 4.4, 2.9, 3.08, R, -0.7, 'metal', MET);
  q(fr, 2.3, 4.3, 0.2, 2.8, R + 0.04, 'vidrio', VOS);
  q(fr, 3.25, 3.35, 0, 2.9, R + 0.08, 'metal', NEG);

  // concrete column
  blq(fr, 21.9, 22.9, 0, S, R - 0.05, -1.15, 'concreto', CONC);

  // Torre 123 lobby
  vitrina(fr, R, 22.9, 29.2, 3, [[0, 2.7, VOS], [2.7, 4.8, VCL], [4.8, 6.9, VCL], [6.9, S, 0x94a5a2]]);
  q(fr, 25.1, 27.0, 0, 2.6, R + 0.06, 'vidrio', 0x1f2629);
  for (const t of [25.1, 26.0, 26.95]) q(fr, t, t + 0.07, 0, 2.65, R + 0.09, 'metal', PLATA);
  blq(fr, 21.2, 29.6, 2.65, 2.88, R, 0.45, 'metal', MET, 0x3a3d41);
  for (const t of [21.95, 23.0, 25.05, 27.1, 29.25])
    cuad(pt(fr, t, R + 0.1, 3.75), pt(fr, t, R + 0.1, 3.68), pt(fr, t, 0.3, 2.86), pt(fr, t, 0.3, 2.92), 'metal', PLATA);

  // brick pier with the building name
  blq(fr, 29.2, 32.2, 0, S, R - 0.05, -1.3, 'ladrillo', BR);
  texto(fr, -1.26, 30.2, 2.86, 0.23, 0.22, 0.27, 0.05, 'TORRE', 0x55524d);
  texto(fr, -1.26, 30.27, 2.32, 0.36, 0.36, 0.42, 0.085, '123', 0x77756f);
  q(fr, 30.2, 31.32, 2.12, 2.2, -1.26, 'liso', 0xd8622a);
  q(fr, 30.24, 31.28, 1.99, 2.07, -1.26, 'liso', 0x4a4038);

  // Davivienda under the overhang
  vitrina(fr, R, 32.2, L, 3, [[0, 1.1, VOS], [1.1, 2.6, VOS], [2.6, 3.95, 0x4c5788], [3.95, 4.2, 0xa9b8b6], [4.2, S, 0x3c3a35]]);
  blq(fr, 32.2, L, 4.15, 5.05, R, R + 0.26, 'metal', 0x17181b);

  // ---- right wing: glass tower and brick pier ----
  const T0 = [45.35, 1.75], T1 = [52.45, 0.75], T2 = [52.45, 14.8], T3 = [46.35, 15.72];
  const tw = muro(T0, T1), TH = 17.7;
  vitrina(tw, 0, 0, 5.9, 3, [[0, 2.7, VOS], [2.7, 4.2, 0x7b3034], [4.2, 5.1, VOS], [5.1, 7.1, 0x9a2f31], [7.1, 7.8, VVE]]);
  const alta = [
    [7.8, 8.6, VMO], [8.6, 10.9, VVE], [10.9, 12.2, VMO], [12.2, 14.1, VVE],
    [14.1, 16.9, VMO], [16.9, TH, 0x7f95aa]
  ];
  for (const f of alta) {
    q(tw, 0, 5.9, f[0], f[1], 0, 'vidrio', f[2]);
    q(tw, 0, 5.9, f[1] - 0.08, f[1], 0.04, 'metal', MET);
  }
  for (let i = 0; i <= 3; i++) {
    const c = 0.07 + 5.76 * i / 3;
    blq(tw, c - 0.07, c + 0.07, 7.8, TH, 0, 0.2, 'metal', MET);
  }
  blq(tw, 0, 5.9, 4.15, 5.05, 0, 0.27, 'metal', 0x17181b);
  // framed poster behind the glazing line
  q(tw, 1.2, 4.6, 5.3, 6.85, 0.03, 'liso', 0x4a2e2a);
  blq(tw, 5.9, tw.L, 0, TH, -0.3, 0.12, 'ladrillo', BR);
  blq(tw, 0, 6.6, 2.65, 2.8, 0, 0.75, 'metal', NEG);
  for (const t of [2.05, 3.0, 3.85]) q(tw, t, t + 0.07, 0, 2.65, 0.1, 'metal', PLATA);
  // Davivienda sign: little house and lettering
  const ds = R + 0.29;
  trazos(fr, ds, 33.55, 4.27, 0.75, 0.66, 0.055, [
    [0,.55, .2,.95, .8,.95, 1,.55, 0,.55], [.1,.55, .1,.1, .9,.1, .9,.55],
    [.4,.1, .4,.4, .6,.4, .6,.1], [.72,.95, .72,1.08, .84,1.08, .84,.9],
    [.2,.42, .32,.42], [.68,.42, .8,.42]
  ], 'metal', PLATA);
  texto(fr, ds, 34.5, 4.36, 0.44, 0.44, 0.46, 0.07, 'DAVIVIENDA', PLATA);

  // wing sides and roof
  const ws = muro(T1, T2), wb = muro(T2, T3);
  q(ws, 0, ws.L, 0, TH, 0, 'ladrillo', BR);
  q(wb, 0, wb.L, 0, TH, 0, 'ladrillo', BR);
  plano(T0, T1, T2, T3, TH - 0.4, 'concreto', 0x8f8b84);
  for (let i = 0; i < 3; i++) {
    const y = S + FH * i + 1.0;
    vent(wb, 1.5, 4.5, y, y + 1.6, 0, 2, VAZ);
    vent(ws, 8.5, 11.5, y, y + 1.6, 0, 2, VAZ);
  }

  // ---- side street facade ----
  const ja = wJA.L;
  for (let i = 0; i < 6; i++) {
    const y = S + FH * i + 1.1;
    vent(wJA, ja - 6.6, ja - 3.2, y, y + 2.0, 0, 3, VAZ);
  }
  vent(wJA, ja - 7.2, ja - 3.0, 0.3, 4.6, 0, 4, VOS);
  vent(wJA2, wJA2.L - 6, wJA2.L - 1, 32.2, 33.9, 0, 4, VAZ);

  // projecting curtain wall
  const cw = wIJ, ca = 2, cb = cw.L - 0.1, y0c = 4.2, y1c = 27.6;
  blq(cw, ca, cb, y0c, y1c, 0, 0.18, 'metal', MET);
  for (let i = 0; i < 7; i++) {
    const y = y0c + (y1c - y0c) * i / 7, h = (y1c - y0c) / 7;
    q(cw, ca, cb, y, y + 0.9, 0.21, 'vidrio', 0x2f4a56);
    q(cw, ca, cb, y + 0.9, y + h, 0.21, 'vidrio', 0x4d7f8a);
    q(cw, ca, cb, y - 0.04 + 0.9, y + 0.94, 0.25, 'metal', MET);
    q(cw, ca, cb, y, y + 0.08, 0.25, 'metal', MET);
  }
  for (let i = 0; i <= 14; i++) {
    const t = ca + 0.04 + (cb - ca - 0.08) * i / 14;
    q(cw, t - 0.04, t + 0.04, y0c, y1c, 0.27, 'metal', MET);
  }
  for (let i = 0; i < 5; i++) vent(cw, 2.4 + i * 4.2, 5.8 + i * 4.2, 0.3, 3.6, 0, 3, VOS);
  for (let i = 0; i < 2; i++) {
    const y = S + FH * (6 + i) + 1.4;
    vent(cw, 1.5, cw.L - 1, y, y + 1.6, 0, 14, VAZ);
  }

  // ---- back and right sides ----
  for (let i = 0; i < 8; i++) {
    const y = S + FH * i + 1.3;
    vent(wHI, 1.5, wHI.L - 1.5, y, y + 1.7, 0, 6, VAZ);
    vent(wGH, 1.5, 5.2, y, y + 1.7, 0, 2, VAZ);
    vent(wGH, 6.9, 10.6, y, y + 1.7, 0, 2, VAZ);
    if (i > 3) {
      vent(wCD, 3.0, 6.0, y, y + 1.7, 0, 2, VAZ);
      vent(wCD, 9.5, 12.5, y, y + 1.7, 0, 2, VAZ);
    }
  }
  vent(wHI, 2, wHI.L - 2, 0.3, 3.4, 0, 5, VOS);
  q(wGH, 4, 8, 0, 3.2, 0.04, 'metal', 0x5a5d60);

  // ---- rooftop: plant rooms and dark lightweight canopies ----
  caja(15, 37, YR, 36.7, 8, 18, 'metal', 0x3a3d42);
  caja(26, 33, YR, 37.3, 19, 25, 'concreto', 0xa29c90);
  caja(37.5, 42, YR, 36.4, 22, 30, 'concreto', 0xa29c90);
  // over the chamfer
  q(k, 0.4, k.L - 0.4, YR, 36.0, -0.8, 'vidrio', 0x23282c);
  for (let i = 0; i <= 7; i++) {
    const t = 0.45 + (k.L - 0.9) * i / 7;
    q(k, t - 0.05, t + 0.05, YR, 36.1, -0.75, 'metal', NEG);
  }
  cuad(pt(k, 0.1, -0.3, 35.9), pt(k, k.L - 0.1, -0.3, 36.3), pt(k, k.L - 0.1, -5.5, 36.9), pt(k, 0.1, -5.5, 36.5), 'metal', 0x25272a);
  q(k, 0.1, k.L - 0.1, 36.0, 36.12, -0.6, 'metal', NEG);
  // along the main facade
  q(fr, 3, 34, YR, 35.9, -2.2, 'vidrio', 0x2a3034);
  for (let i = 0; i <= 14; i++) {
    const t = 3.05 + 30.9 * i / 14;
    q(fr, t - 0.05, t + 0.05, YR, 36.0, -2.15, 'metal', NEG);
  }
  cuad(pt(fr, 2.6, -0.7, 35.7), pt(fr, 34.4, -0.7, 35.7), pt(fr, 34.4, -6.5, 36.65), pt(fr, 2.6, -6.5, 36.65), 'metal', 0x25272a);
  for (let i = 0; i <= 7; i++) {
    const t = 2.8 + 31.4 * i / 7;
    q(fr, t - 0.05, t + 0.05, YR, 35.72, -0.75, 'metal', NEG);
  }
}
