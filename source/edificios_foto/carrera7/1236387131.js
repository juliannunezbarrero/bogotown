export const medidas = { ancho: 27.2, fondo: 43.6, alto: 45.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe3e6e8, BL2 = 0xd3d7da, SOF = 0xbfc0be, MET = 0xc4cacf, GRIS = 0x8c9094;
  const Y0 = 3.8, H = 3.3, N = 12, YT = Y0 + N * H, Y1 = Y0 + H;
  const VID = { v: 0x86a3bb, g: 0x9db5b6, w: 0xc2cad3, n: 0x7f9bb2, s: 0x93a9bc, c: 0xa3bac8 };

  // ---------- helpers for oblique planes ----------
  const linea = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    return { o: a, d: [dx / l, dz / l], n: [dz / l, -dx / l], l };
  };
  const pt = (L, t, off) => [L.o[0] + L.d[0] * t + L.n[0] * off, L.o[1] + L.d[1] * t + L.n[1] * off];
  const vert = (a, b, y0, y1, m, c) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  const plano = (a, b, c, d, y, m, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], m, col);
  const q = (L, t0, t1, y0, y1, off, m, c) => vert(pt(L, t0, off), pt(L, t1, off), y0, y1, m, c);
  const barraH = (L, t0, t1, y0, y1, o0, o1, c) => {
    q(L, t0, t1, y0, y1, o1, 'metal', c);
    const a = pt(L, t0, o0), b = pt(L, t1, o0), e = pt(L, t1, o1), f = pt(L, t0, o1);
    plano(a, b, e, f, y1, 'metal', c);
    plano(a, b, e, f, y0, 'metal', c);
  };
  const barraV = (L, t, w, y0, y1, o0, o1, c) => {
    q(L, t - w / 2, t + w / 2, y0, y1, o1, 'metal', c);
    vert(pt(L, t - w / 2, o0), pt(L, t - w / 2, o1), y0, y1, 'metal', c);
    vert(pt(L, t + w / 2, o0), pt(L, t + w / 2, o1), y0, y1, 'metal', c);
  };
  const muros = (pts, y0, y1, m, c) => {
    for (let i = 0; i < pts.length; i++) vert(pts[i], pts[(i + 1) % pts.length], y0, y1, m, c);
  };

  // Curtain wall: bays = [width, type], storeys k0..k1-1
  const fachada = (L, t0, bays, k0, k1, seed) => {
    let fin = t0;
    for (const b of bays) fin += b[0];
    const ya = Y0 + k0 * H, yb = Y0 + k1 * H;
    for (let k = k0; k < k1; k++) {
      const y = Y0 + k * H;
      barraH(L, t0, fin, y, y + 0.07, 0, 0.1, MET);
      barraH(L, t0, fin, y + 0.56, y + 0.63, 0, 0.1, MET);
      let t = t0;
      for (let i = 0; i < bays.length; i++) {
        const w = bays[i][0], tp = bays[i][1];
        let col = VID[tp];
        const r = (i * 7 + k * 5 + seed * 3) % 6;
        if (tp === 'v' && r === 0) col = 0x6f8ea9;
        if (tp === 'v' && r === 3) col = 0x9db4c6;
        if (tp === 'g' && r === 1) col = 0x869fa3;
        if (tp === 'w' && r === 2) col = 0xb3bfca;
        if (tp === 'n') {
          q(L, t + 0.03, t + w - 0.03, y + 0.63, y + H, 0.03, 'liso', 0xeceeef);
          q(L, t + 0.1, t + w - 0.1, y + 0.7, y + 1.42, 0.05, 'vidrio', col);
          q(L, t + 0.1, t + w - 0.1, y + 1.52, y + H - 0.08, 0.05, 'vidrio', col);
        } else {
          q(L, t, t + w, y + 0.63, y + H, 0.04, 'vidrio', col);
        }
        if (tp === 'c') q(L, t, t + w, y + 0.07, y + 0.56, 0.04, 'vidrio', 0xc3cfd6);
        t += w;
      }
    }
    let t = t0;
    barraV(L, t, 0.07, ya, yb, 0, 0.12, MET);
    for (const b of bays) { t += b[0]; barraV(L, t, 0.07, ya, yb, 0, 0.12, MET); }
  };

  // ---------- plan ----------
  const A = [1.70, 1.06], S1 = [14.30, 7.62], S2 = [14.72, 6.98], B = [25.29, 12.65], G = [24.6, 14.6];
  const M = [7.36, 26.5], Nn = [7.7, 39.5], ZB = 39.5, ZL = 19, ZH = 24.5, ZC = 26.5, XR = 26.2, XI = 24.6, XL = 23.2;

  // ---------- ground floor (recessed) ----------
  const g1 = [3.61, 4.98], g2 = [13.1, 9.93], g3 = [23.9, 15.56];
  muros([g1, g2, g3, [23.9, ZC], [XL, ZC], [XL, ZB], Nn, M], 0, Y0, 'liso', BL2);
  const Lg1 = linea(g1, g2), Lg2 = linea(g2, g3);
  for (let i = 0; i < 7; i++) {
    const w = Lg1.l / 7;
    q(Lg1, i * w, (i + 1) * w, 0.3, 3.7, 0.03, 'vidrio', i < 6 ? 0x7d878b : 0x929a9d);
    barraV(Lg1, i * w + 0.04, 0.07, 0, Y0, 0, 0.08, MET);
  }
  for (let i = 0; i < 8; i++) {
    const w = Lg2.l / 8;
    if (i > 2) q(Lg2, i * w, (i + 1) * w, 0.3, 3.7, 0.03, 'vidrio', 0x5f7475);
    else q(Lg2, i * w, (i + 1) * w, 0.1, 3.7, 0.03, 'liso', 0xd6d6d2);
    barraV(Lg2, i * w + 0.04, 0.07, 0, Y0, 0, 0.08, MET);
  }
  for (let i = 0; i < 3; i++) ventana('der', 15.9 + i * 1.7, 17.5 + i * 1.7, 0.3, 3.6, 23.9, { vidrio: 0x6b8080, marco: MET, ny: 2 });

  // round columns under the front overhang
  const L1 = linea(A, S1), L2 = linea(S2, B);
  const columna = (c, r, y1) => {
    const p = [];
    for (let i = 0; i < 10; i++) p.push([c[0] + r * Math.cos(i * Math.PI / 5), c[1] + r * Math.sin(i * Math.PI / 5)]);
    muros(p, 0, y1, 'liso', 0xe9eaea);
  };
  columna(pt(L1, 2.6, -1.0), 0.42, Y0);
  columna(pt(L1, 7.6, -1.0), 0.42, Y0);
  columna(pt(L1, 12.6, -1.0), 0.42, Y0);
  columna(pt(L2, 5.0, -1.5), 0.42, Y0);
  columna(pt(L2, 10.5, -1.5), 0.42, Y0);

  // ---------- upper body ----------
  muros([A, S1, S2, B, G, [XI, ZL], [XR, ZL], [XR, ZC], [XL, ZC], [XL, ZB], Nn, M], Y0, Y1, 'liso', BL);
  muros([A, S1, S2, B, G, [XI, ZL], [XR, ZL], [XR, ZB], Nn, M], Y1, Y0 + 3 * H, 'liso', BL);
  muros([A, S1, S2, B, G, [XI, ZH], [XR, ZH], [XR, ZB], Nn, M], Y0 + 3 * H, YT, 'liso', BL);
  const tapa = (y, ze, xr, m, c) => {
    plano(A, S1, [14.3, ZC], M, y, m, c);
    plano(S1, S2, B, G, y, m, c);
    plano(S1, G, [XI, ZC], [14.3, ZC], y, m, c);
    plano([XI, ze], [XR, ze], [XR, ZC], [XI, ZC], y, m, c);
    plano(M, [xr, ZC], [xr, ZB], Nn, y, m, c);
  };
  tapa(Y0, ZL, XL, 'liso', SOF);
  tapa(YT, ZH, XR, 'concreto', 0x9d9d99);

  // ---------- main glass facade: two planes with a step ----------
  fachada(L1, 0, [[1.3, 'w'], [1.5, 'w'], [1.6, 'w'], [1.7, 'v'], [1.7, 'v'], [1.9, 'w'], [0.6, 's'], [1.7, 'w'], [0.6, 'n'], [L1.l - 12.6, 'v']], 0, N, 1);
  fachada(L2, 0, [[1.9, 'c'], [0.55, 'n'], [1.55, 'v'], [1.8, 'v'], [1.7, 'v'], [0.55, 'n'], [1.25, 'v'], [1.35, 'g'], [L2.l - 10.65, 'g']], 0, N, 2);
  const paso = linea(S1, S2);
  q(paso, 0, paso.l, Y0, YT + 1.1, 0.02, 'vidrio', VID.c);
  // glass parapet over the front
  for (const L of [L1, L2]) {
    q(L, 0, L.l, YT, YT + 1.1, 0.03, 'vidrio', 0xb4c6d2);
    barraH(L, 0, L.l, YT + 1.04, YT + 1.12, -0.04, 0.1, MET);
    barraH(L, 0, L.l, YT, YT + 0.08, 0, 0.1, MET);
    for (let i = 0; i <= 8; i++) barraV(L, 0.04 + i * (L.l - 0.08) / 8, 0.06, YT, YT + 1.1, 0, 0.1, MET);
  }

  // glazed corner return beside the balconies
  const LR = linea(B, G);
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    q(LR, 0.05, LR.l - 0.05, y + 0.6, y + H - 0.05, 0.03, 'vidrio', VID.g);
    barraV(LR, LR.l / 2, 0.06, y + 0.55, y + H, 0, 0.07, MET);
  }

  // ---------- right facade ----------
  const Ld = linea([XR, 0], [XR, 1]), Ld2 = linea([XR + 0.12, 0], [XR + 0.12, 1]);
  fachada(Ld, ZL + 0.05, [[1.2, 'w'], [0.5, 'n'], [1.8, 'w'], [0.5, 'n'], [1.45, 'g']], 0, 3, 3);
  fachada(Ld, ZH, [[2.0, 'g']], 0, 1, 1);
  fachada(Ld, ZH, [[0.5, 'n'], [1.6, 'g'], [1.6, 'g'], [1.5, 'w'], [0.5, 'n'], [1.6, 'g'], [1.6, 'g'], [1.4, 'w']], 1, N, 4);
  caja(XR - 0.1, XR + 0.12, Y1, YT + 0.4, 34.8, 38.75, 'liso', BL);
  fachada(Ld2, 34.85, [[1.7, 'g'], [1.65, 'g'], [0.5, 'n']], 1, N, 5);

  // recessed wall behind the balconies
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H, ze = k < 3 ? ZL : ZH;
    ventana('der', 14.75, 16.0, y + 0.55, y + 3.0, XI, { vidrio: 0x8fa3a6, marco: MET, nx: 2 });
    if (k >= 3) ventana('der', 18.2, 24.3, y + 0.55, y + 3.0, XI, { vidrio: 0x74898f, marco: MET, nx: 4 });
    else {
      pano('der', 16.9, 16.94, y + 0.55, y + H, XI + 0.02, 'liso', 0xa9adb0);
      pano('der', 17.9, 17.94, y + 0.55, y + H, XI + 0.02, 'liso', 0xa9adb0);
    }
    ventana('frente', XI + 0.15, XR - 0.12, y + 0.6, y + 3.0, ze, { vidrio: 0x8ea5a8, marco: MET, nx: 2 });
  }

  // ---------- balconies with chamfered solid ends ----------
  const balcon = (y, p) => {
    const f = 0.55, r = 1.5;
    for (let i = 0; i < 4; i++) vert(p[i], p[i + 1], y, y + f, 'liso', BL);
    plano(p[0], p[1], p[2], p[3], y, 'liso', SOF);
    plano(p[0], p[3], p[4], p[5], y, 'liso', SOF);
    plano(p[0], p[1], p[2], p[3], y + f, 'concreto', 0xb5b3ae);
    plano(p[0], p[3], p[4], p[5], y + f, 'concreto', 0xb5b3ae);
    // solid corner
    vert(p[0], p[1], y + f, y + r, 'liso', 0xeaecec);
    vert(p[1], p[2], y + f, y + r, 'liso', BL);
    for (let i = 0; i < 2; i++) {
      const L = linea(p[i], p[i + 1]);
      barraH(L, 0, L.l, y + f + 0.12, y + f + 0.14, 0, 0.012, 0x9da2a5);
    }
    // glass balustrade
    const L = linea(p[2], p[3]);
    q(L, 0, L.l, y + f, y + r - 0.05, 0, 'vidrio', 0xbccbd1);
    barraH(L, 0, L.l, y + r - 0.05, y + r + 0.01, -0.03, 0.03, MET);
    const n = Math.max(2, Math.round(L.l / 1.7));
    for (let i = 1; i <= n; i++) q(L, i * L.l / n - 0.05, i * L.l / n, y, y + r, 0.02, 'metal', MET);
    vert(p[3], p[4], y + f, y + r, 'vidrio', 0xbccbd1);
  };
  for (let k = 0; k <= N; k++) {
    const y = Y0 + k * H, ze = k < 3 ? ZL : ZH;
    balcon(y, [B, [26.26, 13.20], [26.8, 14.3], [26.8, ze], [XI, ze], G]);
    const P4 = [4.36, 13];
    balcon(y, [A, [0.75, 0.95], [0.85, 2.4], [3.15, 13], P4, [(A[0] + P4[0]) / 2, (A[1] + P4[1]) / 2]]);
  }

  // ---------- left facade ----------
  const Li = linea(M, A);
  fachada(Li, 0.1, [[0.6, 'n'], [1.8, 'g'], [1.8, 'g'], [1.8, 'w'], [0.6, 'n'], [1.8, 'g'], [1.8, 'w'], [0.6, 'n'], [1.8, 'g']], 0, N, 6);
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    q(Li, 14.4, 20.4, y + 0.56, y + 3.0, 0.03, 'vidrio', 0x74898f);
    for (let i = 0; i <= 4; i++) q(Li, 14.4 + i * 1.5 - 0.04, 14.4 + i * 1.5 + 0.04, y + 0.56, y + 3.0, 0.06, 'metal', MET);
    q(Li, 23.6, 25.4, y + 0.56, y + 3.0, 0.03, 'vidrio', 0x8fa3a6);
  }
  const Li2 = linea(Nn, M);
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    for (const t of [2.0, 6.0, 10.0]) {
      q(Li2, t - 0.07, t + 1.57, y + 1.03, y + 2.87, 0.03, 'metal', MET);
      q(Li2, t, t + 1.5, y + 1.1, y + 2.8, 0.05, 'vidrio', VID.g);
    }
  }

  // ---------- back facade ----------
  const Lf = linea([XR, ZB], Nn);
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    q(Lf, 0, Lf.l, y, y + 0.05, 0.02, 'liso', 0xaab0b4);
    for (let i = 0; i < 5; i++) {
      if (k === 0 && i === 0) continue;
      const t = 1.0 + i * 3.5;
      if (k === 0 && t < 3.2) continue;
      q(Lf, t - 0.07, t + 2.47, y + 0.83, y + 2.97, 0.03, 'metal', MET);
      q(Lf, t, t + 1.6, y + 0.9, y + 2.9, 0.05, 'vidrio', VID.g);
      q(Lf, t + 1.7, t + 2.4, y + 0.9, y + 2.9, 0.05, 'vidrio', VID.v);
    }
  }

  // ---------- entrance: double-height lobby, canopy and columns ----------
  caja(XL - 0.1, 26.25, Y1 - 0.6, Y1, ZC, 43.4, 'liso', BL);
  caja(17.5, XL - 0.1, Y1 - 0.6, Y1, ZB, 43.4, 'liso', BL);
  for (let i = 1; i < 11; i++) pano('der', ZC + i * 1.53, ZC + i * 1.53 + 0.03, Y1 - 0.6, Y1, 26.265, 'liso', 0xa9adb0);
  for (const z of [29.4, 35.2, 41.6]) caja(25.2, 26.0, 0, Y1 - 0.6, z, z + 0.8, 'liso', 0xdcdedd);
  caja(18, 18.7, 0, Y1 - 0.6, 42.3, 43.0, 'liso', 0xdcdedd);
  for (let i = 0; i < 6; i++) {
    const z = 27.0 + i * 0.9;
    pano('der', z, z + 0.84, 0.1, 6.3, XL + 0.04, 'liso', i % 2 ? 0x7a4029 : 0x874a30);
  }
  ventana('der', 32.7, 35.7, 0.05, 6.2, XL, { vidrio: 0x4b5a5e, marco: MET, nx: 3, ny: 3 });
  ventana('der', 36.0, 39.2, 0.05, 6.2, XL, { vidrio: 0x58686c, marco: MET, nx: 3, ny: 3 });
  // low wall carrying the building name: runs into the first entrance column
  // and returns to the ground-floor wall
  caja(25.7, 26.1, 0, 1.2, 24.6, 29.45, 'liso', 0xe4e3df);
  caja(23.88, 25.72, 0, 1.2, 24.6, 24.9, 'liso', 0xe4e3df);
  aviso('der', 25.0, 28.4, 0.3, 1.0, 26.12, 'VITRVM', { fondo: 0xe4e3df, tinta: 0x777a7c });

  // ---------- roof ----------
  caja(XR - 0.25, XR, YT, YT + 1.2, ZH, ZB, 'liso', BL);
  caja(XI, XR - 0.25, YT, YT + 1.2, ZH, ZH + 0.25, 'liso', BL);
  caja(7.8, XR - 0.25, YT, YT + 1.2, ZB - 0.25, ZB, 'liso', BL);
  q(Li2, 0, Li2.l, YT, YT + 1.2, 0, 'liso', BL);
  q(Li, 0, Li.l, YT, YT + 1.2, 0, 'liso', BL);
  caja(12.5, 21.5, YT, YT + 2.4, 21.5, 34, 'liso', BL2);
  techo(12.6, 21.4, 21.6, 33.9, YT + 2.42, 'concreto', 0xa3a39f);
  for (let i = 0; i < 4; i++) ventana('frente', 13.0 + i * 2.1, 14.8 + i * 2.1, YT + 0.3, YT + 2.1, 21.5, { vidrio: VID.v, marco: MET });
  caja(15, 17, YT, YT + 1.1, 35.3, 37.3, 'metal', GRIS);
  caja(18.5, 20.5, YT, YT + 1.1, 35.3, 37.3, 'metal', GRIS);
}
