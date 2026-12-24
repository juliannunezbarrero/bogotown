export const medidas = { ancho: 14.4, fondo: 14.1, alto: 14.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc4b08a, BEIGE2 = 0xb9a47c, JUNTA = 0xa08c68, REMATE = 0x5a5348;
  const MARCO = 0xc6c8c4, OSCURO = 0x4b565c, CLARO = 0x8d9797, TECHO = 0x8b877d;
  const PIEDRA = [0xa98553, 0xb5905c, 0x9b7849, 0xb08a60, 0xa27c45];
  const ZB = 13.4;

  // Wall running from P to Q (left to right seen from outside), n = outward normal
  function muro(P, Q){
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const pt = (t, y, o) => [P[0] + ux * t + nx * o, y, P[1] + uz * t + nz * o];
    return {
      L, pt,
      r: (a, b, y0, y1, o, m, c) => cuad(pt(a, y0, o), pt(b, y0, o), pt(b, y1, o), pt(a, y1, o), m, c),
      h: (a, b, y, o0, o1, m, c) => cuad(pt(a, y, o0), pt(b, y, o0), pt(b, y, o1), pt(a, y, o1), m, c),
      v: (t, y0, y1, o0, o1, m, c) => cuad(pt(t, y0, o0), pt(t, y0, o1), pt(t, y1, o1), pt(t, y1, o0), m, c)
    };
  }
  // Glazing with frame; cuts = pane limits, includes both ends
  function vidriera(W, cuts, y0, y1, o, tono, g){
    const a = cuts[0], b = cuts[cuts.length - 1], w = g || 0.06;
    for (let i = 0; i < cuts.length - 1; i++)
      W.r(cuts[i], cuts[i + 1], y0, y1, o, 'vidrio', (i + tono) % 3 === 0 ? OSCURO : CLARO);
    W.r(a, b, y0, y0 + w, o + 0.04, 'metal', MARCO);
    W.r(a, b, y1 - w, y1, o + 0.04, 'metal', MARCO);
    for (let i = 0; i < cuts.length; i++) {
      const c = Math.min(Math.max(cuts[i], a + w / 2), b - w / 2);
      W.r(c - w / 2, c + w / 2, y0, y1, o + 0.045, 'metal', MARCO);
    }
  }
  // Wall made of solid bands with recessed window strips
  function bandas(W, yBase, yTop, filas, a, b, cortes){
    let y = yBase;
    filas.forEach((f, k) => {
      W.r(0, W.L, y, f[0], 0, 'concreto', BEIGE);
      if (a > 0.01) { W.r(0, a, f[0], f[1], 0, 'concreto', BEIGE); W.v(a, f[0], f[1], 0, -0.16, 'concreto', BEIGE2); }
      if (b < W.L - 0.01) { W.r(b, W.L, f[0], f[1], 0, 'concreto', BEIGE); W.v(b, f[0], f[1], 0, -0.16, 'concreto', BEIGE2); }
      W.h(a, b, f[0], 0.03, -0.16, 'concreto', BEIGE2);
      W.h(a, b, f[1], 0, -0.16, 'concreto', JUNTA);
      vidriera(W, cortes[k], f[0], f[1], -0.13, k);
      y = f[1];
    });
    W.r(0, W.L, y, yTop, 0, 'concreto', BEIGE);
  }
  function juntas(W, a, b, y0, y1, paso){
    for (let t = a + paso; t < b - 0.1; t += paso) W.r(t - 0.012, t + 0.012, y0, y1, 0.012, 'liso', JUNTA);
  }
  function piedra(W, y1, col, fil){
    for (let i = 0; i < col; i++) for (let j = 0; j < fil; j++)
      W.r(W.L * i / col, W.L * (i + 1) / col, y1 * j / fil, y1 * (j + 1) / fil, 0, 'concreto', PIEDRA[(i * 7 + j * 3 + i * j) % 5]);
  }

  const A = [4.4, 1.65], B = [14.3, 7.1], Ag = [4.18, 2.04], Bg = [14.08, 7.5];
  const C0 = [1.6, 4.9], K = [4.06, 4.18];
  const F = [[4.2, 5.6], [6.8, 8.2], [9.4, 10.8]];

  // Inner solid core
  caja(4.7, 11, 0, 13.5, 5.7, 13.3, 'concreto', BEIGE2);

  // ---------- Stone ground floor ----------
  const G = muro(Ag, Bg);
  piedra(G, 3.0, 13, 3);
  [[0.3, 1.0, 1.65, 2.2], [2.6, 3.0, 3.4], [3.7, 4.4, 5.2, 6.0, 7.0], [7.3, 8.2, 9.1, 10.0, 10.9]]
    .forEach((c, i) => vidriera(G, c, 2.45, 2.92, 0.02, i, 0.05));
  const GD = muro(Bg, [14.08, ZB]);
  piedra(GD, 3.0, 7, 3);
  vidriera(GD, [0.4, 1.3, 2.2, 3.1], 2.45, 2.92, 0.02, 0, 0.05);
  GD.r(3.7, 4.8, 0, 2.3, 0.03, 'metal', 0x54504a);
  GD.r(4.23, 4.27, 0, 2.3, 0.05, 'metal', 0x2f2d2a);
  // underside of the overhang
  cuad([4.4, 3, 1.65], [14.3, 3, 7.1], [14.08, 3, 7.5], [4.18, 3, 2.04], 'concreto', 0x857657);
  cuad([14.3, 3, 7.1], [14.3, 3, ZB], [14.08, 3, ZB], [14.08, 3, 7.5], 'concreto', 0x857657);

  // ---------- Low left body with terrace ----------
  const T = 4.0;
  const P1 = [0.25, 3.3], P2 = [2.1, 3.6];
  const L1 = muro(P1, P2), L2 = muro(P2, Ag), LI = muro([0.25, ZB], P1);
  piedra(L1, T, 2, 4);
  piedra(L2, T, 3, 4);
  LI.r(0, LI.L, 0, T, 0, 'concreto', BEIGE2);
  cuad([4.18, 3, 2.04], [4.4, 3, 1.65], [4.4, T, 1.65], [4.18, T, 2.04], 'concreto', BEIGE);
  cuad([0.25, T, 3.3], [2.1, T, 3.6], [2.1, T, ZB], [0.25, T, ZB], 'concreto', TECHO);
  cuad([2.1, T, 3.6], [4.18, T, 2.04], [4.18, T, 6], [2.1, T, 6], 'concreto', TECHO);
  // small barred window
  vidriera(L1, [0.45, 1.15], 1.5, 2.6, 0.02, 0, 0.07);
  for (let i = 1; i < 6; i++) L1.r(0.45 + i * 0.117 - 0.012, 0.45 + i * 0.117 + 0.012, 1.5, 2.6, 0.08, 'metal', 0x77756e);
  // white terrace railing
  [L1, L2].forEach(W => {
    W.r(0, W.L, T, T + 0.12, 0.02, 'metal', 0xdcdad0);
    W.r(0, W.L, T + 1.02, T + 1.12, 0.02, 'metal', 0xdcdad0);
    W.h(0, W.L, T + 1.12, 0.02, -0.06, 'metal', 0xdcdad0);
    const n = Math.round(W.L / 0.15);
    for (let i = 0; i <= n; i++) {
      const t = 0.025 + (W.L - 0.05) * i / n;
      W.r(t - 0.025, t + 0.025, T + 0.1, T + 1.04, 0.01, 'metal', 0xdcdad0);
    }
  });

  // ---------- Concave curved section ----------
  const N = 8, curva = [];
  for (let i = 0; i <= N; i++) {
    const s = i / N, q = 1 - s;
    curva.push([q * q * C0[0] + 2 * q * s * K[0] + s * s * A[0], q * q * C0[1] + 2 * q * s * K[1] + s * s * A[1]]);
  }
  const FC = [F[0], F[1], F[2], [11.95, 13.1]], YC = 13.5;
  for (let i = 0; i < N; i++) {
    const p = curva[i], q = curva[i + 1], W = muro(p, q);
    if (i < N - 1) {
      const c = i === 3 ? [0, W.L / 2, W.L] : [0, W.L];
      let y = 3.9;
      FC.forEach((f, k) => {
        W.r(0, W.L, y, f[0], 0, 'concreto', BEIGE);
        W.h(0, W.L, f[0], 0.03, -0.12, 'concreto', BEIGE2);
        W.h(0, W.L, f[1], 0, -0.12, 'concreto', 0x6f6248);
        for (let j = 0; j < c.length - 1; j++)
          W.r(c[j], c[j + 1], f[0], f[1], -0.1, 'vidrio', (i < 4) === (k % 2 === 0) ? CLARO : OSCURO);
        W.r(0, W.L, f[0], f[0] + 0.06, -0.07, 'metal', MARCO);
        W.r(0, W.L, f[1] - 0.06, f[1], -0.07, 'metal', MARCO);
        if (i === 0 || i === 3 || i === 5) W.r(0, 0.07, f[0], f[1], -0.06, 'metal', MARCO);
        if (i === N - 2) W.r(W.L - 0.07, W.L, f[0], f[1], -0.06, 'metal', MARCO);
        y = f[1];
      });
      W.r(0, W.L, y, YC, 0, 'concreto', BEIGE);
    } else {
      W.r(0, W.L, 3.0, YC, 0, 'concreto', BEIGE);
    }
    W.r(0, W.L, YC - 0.08, YC + 0.03, 0.03, 'metal', REMATE);
    cuad([p[0], YC - 0.1, p[1]], [q[0], YC - 0.1, q[1]], [q[0], YC - 0.1, ZB], [p[0], YC - 0.1, ZB], 'concreto', TECHO);
  }

  // ---------- Main oblique facade ----------
  const M = muro(A, B), TS = 7.6, YT = 13.9;
  bandas(M, 3.0, 11.3, F, 0.95, 10.9, [
    [0.95, 1.9, 3.7, 4.7, 5.85, 7.1, 8.15, 10.9],
    [0.95, 1.9, 2.5, 4.75, 5.95, 7.1, 8.15, 9.4, 10.9],
    [0.95, 1.9, 3.4, 4.75, 7.05, 8.15, 10.9]
  ]);
  // stouter white posts
  F.forEach(f => [4.8, 5.85, 7.1].forEach(t => M.r(t - 0.08, t + 0.08, f[0], f[1], -0.07, 'metal', 0xd8d8d2)));
  // lower sill of the right-hand windows on the fourth level
  M.r(7.1, 10.9, 9.2, 9.4, 0.015, 'vidrio', CLARO);
  M.r(7.1, 10.9, 9.17, 9.23, 0.03, 'metal', MARCO);
  M.r(0, TS, 11.3, YT, 0, 'concreto', BEIGE);
  cuad(M.pt(TS, 11.3, 0), M.pt(M.L, 11.3, 0), M.pt(M.L, 11.4, 0), M.pt(TS, 13.0, 0), 'concreto', BEIGE);
  cuad(M.pt(TS, 12.94, 0.03), M.pt(M.L, 11.34, 0.03), M.pt(M.L, 11.45, 0.03), M.pt(TS, 13.05, 0.03), 'metal', REMATE);
  M.r(0, TS, YT - 0.08, YT + 0.04, 0.03, 'metal', REMATE);
  // top floor windows
  vidriera(M, [0.05, 1.3, 1.85], 11.95, 13.25, 0.02, 0);
  vidriera(M, [4.9, 5.35, 6.5], 11.95, 13.25, 0.02, 2);
  vidriera(M, [7.85, 8.3], 11.65, 12.3, 0.02, 0);
  // stone panel joints
  juntas(M, 0, M.L, 3.0, 4.2, 0.95);
  juntas(M, 0, M.L, 5.6, 6.8, 0.95);
  juntas(M, 0, M.L, 8.2, 9.15, 0.95);
  juntas(M, 0, M.L, 10.8, 11.35, 0.95);
  juntas(M, 1.9, 4.8, 11.35, 13.8, 0.95);
  M.r(0, M.L, 3.0, 3.07, 0.025, 'liso', JUNTA);
  // street nameplate
  M.r(10.6, 11.05, 3.35, 3.6, 0.03, 'liso', 0x1f6b52);

  // ---------- Right side ----------
  const D = muro(B, [14.3, ZB]);
  bandas(D, 3.0, 11.4, F, 0.35, 5.9, [
    [0.35, 1.4, 2.5, 3.6, 4.7, 5.9],
    [0.35, 1.4, 2.5, 3.6, 4.7, 5.9],
    [0.35, 1.4, 2.5, 3.6, 4.7, 5.9]
  ]);
  D.r(0, D.L, 11.34, 11.45, 0.03, 'metal', REMATE);
  juntas(D, 0, D.L, 3.0, 4.2, 1.05);
  juntas(D, 0, D.L, 5.6, 6.8, 1.05);
  juntas(D, 0, D.L, 8.2, 9.4, 1.05);

  // ---------- Set-back top floor and terrace ----------
  const S = M.pt(TS, 0, 0), sx = S[0], sz = S[2];
  const S2 = [sx, 6.9], S3 = [12.9, 7.9];
  cuad([sx, 11.05, sz], [14.3, 11.05, 7.1], [14.3, 11.05, ZB], [sx, 11.05, ZB], 'concreto', TECHO);
  const R1 = muro([sx, sz], S2), R2 = muro(S2, S3), R3 = muro(S3, [12.9, ZB]);
  R1.r(0, R1.L, 11.05, YT, 0, 'concreto', BEIGE);
  [R2, R3].forEach(W => {
    W.r(0, W.L, 11.05, YT, 0, 'concreto', BEIGE);
    W.r(0, W.L, YT - 0.08, YT + 0.04, 0.03, 'metal', REMATE);
  });
  R1.r(0, R1.L, YT - 0.08, YT + 0.04, 0.03, 'metal', REMATE);
  vidriera(R2, [0.25, 1.05, 1.85], 11.9, 13.2, 0.02, 0);
  vidriera(R3, [0.3, 1.4, 2.5, 3.6, 4.7], 11.9, 13.2, 0.02, 1);

  // ---------- Main roof ----------
  const YR = 13.6;
  cuad([4.4, YR, 1.65], [sx, YR, sz], [sx, YR, ZB], [4.4, YR, ZB], 'concreto', TECHO);
  cuad([sx, YR, 6.9], [12.9, YR, 7.9], [12.9, YR, ZB], [sx, YR, ZB], 'concreto', TECHO);
  pano('izq', 1.65, ZB, 13.35, YT, 4.4, 'concreto', BEIGE);
  // chimney and stair hatch
  caja(12.0, 12.75, 13.5, 14.7, 12.2, 12.95, 'concreto', BEIGE2);
  caja(11.95, 12.8, 14.7, 14.8, 12.15, 13.0, 'concreto', REMATE);
  caja(6.5, 8.6, 13.5, 14.15, 9.5, 11.6, 'concreto', BEIGE2);

  // ---------- Left party wall and back ----------
  pano('izq', C0[1], ZB, 3.9, YC, 1.6, 'concreto', BEIGE2);
  pano('fondo', 0.25, 1.6, 0, T, ZB, 'concreto', BEIGE2);
  pano('fondo', 1.6, 4.4, 0, YC, ZB, 'concreto', BEIGE2);
  pano('fondo', 4.4, 12.9, 0, YT, ZB, 'concreto', BEIGE2);
  pano('fondo', 12.9, 14.08, 0, 11.4, ZB, 'concreto', BEIGE2);
  pano('fondo', 14.08, 14.3, 3, 11.4, ZB, 'concreto', BEIGE2);
  [4.3, 6.9, 9.5, 12.0].forEach(y => {
    [2.4, 5.2, 8.0, 10.6].forEach(x => {
      ventana('fondo', x, x + 1.6, y, y + 1.15, ZB, { vidrio: OSCURO, marco: MARCO, nx: 2 });
    });
  });
  pano('fondo', 6.2, 7.2, 0, 2.2, ZB + 0.03, 'metal', 0x54504a);
}
