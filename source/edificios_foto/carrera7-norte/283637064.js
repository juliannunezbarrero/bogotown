export const medidas = { ancho: 46.4, fondo: 19.2, alto: 33.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x85848a, JUNTA = 0x626167, PIZARRA = 0x4b4f5a, BLANCO = 0xeceeed, MARCO = 0xd5dbdb;
  const VT = 0x9db4b9, VP = 0x5c9490, VB = 0x7fa3a2, ACERO = 0x9aa0a2, OSCURO = 0x2b2c30, AZUL = 0x14284b;
  const YS = 4.4, YP = 15.4, YT = 32, H = 3.15;

  // Local frame of an oblique wall P->Q (right to left seen from outside)
  const F = (P, Q) => {
    const ex = Q[0] - P[0], ez = Q[1] - P[1], L = Math.sqrt(ex * ex + ez * ez);
    const dx = ex / L, dz = ez / L;
    const pt = (s, y, o) => [P[0] + dx * s - dz * o, y, P[1] + dz * s + dx * o];
    const q = (s0, s1, y0, y1, o, m, c) => cuad(pt(s0, y0, o), pt(s1, y0, o), pt(s1, y1, o), pt(s0, y1, o), m, c);
    const b = (s0, s1, y0, y1, o0, o1, m, c) => {
      q(s0, s1, y0, y1, o1, m, c);
      cuad(pt(s0, y0, o0), pt(s0, y0, o1), pt(s0, y1, o1), pt(s0, y1, o0), m, c);
      cuad(pt(s1, y0, o0), pt(s1, y0, o1), pt(s1, y1, o1), pt(s1, y1, o0), m, c);
      cuad(pt(s0, y1, o0), pt(s0, y1, o1), pt(s1, y1, o1), pt(s1, y1, o0), m, c);
      cuad(pt(s0, y0, o0), pt(s0, y0, o1), pt(s1, y0, o1), pt(s1, y0, o0), m, c);
    };
    return { L, pt, q, b };
  };

  // Hotel window: white frame, narrow side pane and transom
  const vent = (f, s0, s1, y0, y1, o) => {
    f.b(s0, s1, y0, y1, o, o + 0.08, 'metal', MARCO);
    const g = 0.07, sm = s0 + (s1 - s0) * 0.26, ym = y0 + (y1 - y0) * 0.76, p = o + 0.1;
    f.q(s0 + g, sm - g / 2, y0 + g, ym - g / 2, p, 'vidrio', VT);
    f.q(sm + g / 2, s1 - g, y0 + g, ym - g / 2, p, 'vidrio', VT);
    f.q(s0 + g, sm - g / 2, ym + g / 2, y1 - g, p, 'vidrio', VT);
    f.q(sm + g / 2, s1 - g, ym + g / 2, y1 - g, p, 'vidrio', VT);
  };
  const filas = (f, s0, s1, o) => {
    for (let i = 0; i < 5; i++) vent(f, s0, s1, YP + i * H + 0.75, YP + i * H + 2.75, o);
  };
  const lamas = (f, s0, s1, o) => {
    for (let i = 0; i < 5; i++) for (let k = 0; k < 5; k++) {
      const y = YP + i * H + 0.7 + k * 0.26;
      f.b(s0, s1, y, y + 0.12, o, o + 0.1, 'metal', 0x9b9da3);
    }
  };
  const juntas = (f, s0, s1, y0, y1) => {
    for (let y = y0; y < y1; y += 1.05) f.q(s0, s1, y, y + 0.035, 0.015, 'liso', JUNTA);
  };

  // ---------- Outlines ----------
  const A = [3.1, 0.3], B = [0, 16.2], C = [15.1, 19.1], D = [16.1, 13.5], E = [42.7, 19.2], G = [46.4, 0.1];
  const HH = [38.4, 0.1], I = [36.9, 1.8], J = [29.1, 0.1], K = [28.6, 2.4], Lp = [16.2, 0.02], M = [15.8, 1.9], N = [7.4, 0.1], O = [7.3, 1.2];
  const AP = [3.1, 0.1];
  const losa = (pts, y, m, c) => cuad([pts[0][0], y, pts[0][1]], [pts[1][0], y, pts[1][1]], [pts[2][0], y, pts[2][1]], [pts[3][0], y, pts[3][1]], m, c);

  // ---------- Podium slabs ----------
  const plantaP = [[AP, B, C, [15.1, 0.1]], [[15.1, 0.1], C, D, [16.1, 0.1]], [[16.1, 0.1], D, E, G]];
  for (const p of plantaP) {
    losa(p, YS, 'liso', 0xc9c9c6);
    losa(p, YP, 'concreto', 0x77777a);
  }

  // ---------- Podium walls ----------
  const muroPodio = (f, vanos) => {
    f.b(0, f.L, YS, 5.7, -0.2, 0, 'concreto', GRIS);
    f.b(0, f.L, 14.3, YP, -0.2, 0, 'concreto', GRIS);
    let s = 0;
    for (const v of vanos) {
      f.b(s, v[0], 5.7, 14.3, -0.2, 0, 'concreto', GRIS);
      s = v[1];
      f.q(v[0], v[1], 5.7, 14.3, -0.17, 'vidrio', VP);
      f.q(v[0], v[1], 8.2, 8.7, -0.15, 'liso', 0x9fb3b2);
      f.q(v[0], v[1], 11.3, 11.6, -0.15, 'vidrio', VB);
      const n = Math.max(2, Math.round((v[1] - v[0]) / 1.5));
      for (let i = 1; i < n; i++) {
        const c = v[0] + (v[1] - v[0]) * i / n;
        f.q(c - 0.025, c + 0.025, 5.7, 14.3, -0.13, 'metal', 0x86a5a3);
      }
    }
    f.b(s, f.L, 5.7, 14.3, -0.2, 0, 'concreto', GRIS);
  };
  const pf = F(G, AP), pi = F(AP, B), pd = F(E, G);
  const X = x => 46.4 - x;
  muroPodio(pf, [[X(38.2), X(29.1)], [X(28.4), X(16.5)], [X(15.8), X(7.9)], [X(7.2), X(3.9)]]);
  muroPodio(pi, [[1.2, 8.0], [8.8, 15.4]]);
  muroPodio(pd, [[pd.L - 15.6, pd.L - 9.8], [pd.L - 8.9, pd.L - 1.2]]);
  juntas(pf, 0.02, 8.1, 5.75, 14.3);
  for (const f of [pf, pi, pd]) {
    for (const y of [5.05, 14.85]) f.q(0.3, f.L - 0.3, y, y + 0.035, 0.015, 'liso', JUNTA);
  }

  // ---------- Tower ----------
  const torre = (P, Q, base) => {
    const f = F(P, Q);
    f.q(0, f.L, YP, YT, -0.2, 'liso', base);
    f.b(0, f.L, 31.25, YT, -0.3, 0, 'concreto', GRIS);
    return f;
  };
  const gris = (f, s0, s1) => f.b(s0, s1, YP, 31.25, -0.2, 0, 'concreto', GRIS);

  // front corner pier
  const tp = torre(G, HH, GRIS);
  gris(tp, 0, tp.L);
  juntas(tp, 0.02, tp.L - 0.02, YP + 0.3, 31.8);
  // return with service louvres
  const tl = torre(HH, I, PIZARRA);
  gris(tl, 0, 0.3); gris(tl, tl.L - 0.2, tl.L);
  lamas(tl, 0.3, tl.L - 0.2, -0.2);
  // sawtooth window bays
  for (const [P, Q, n] of [[I, J, 2], [K, Lp, 3], [M, N, 2], [O, A, 1]]) {
    const f = torre(P, Q, PIZARRA);
    const a = 0.3, z = f.L - 0.75;
    gris(f, 0, a); gris(f, z, f.L);
    const w = (z - a) / n;
    for (let i = 0; i < n; i++) filas(f, a + w * i + 0.12, a + w * (i + 1) - 0.12, -0.2);
    for (let k = 1; k < 5; k++) f.q(a, z, YP + k * H, YP + k * H + 0.05, -0.185, 'liso', 0x363944);
  }
  for (const [P, Q] of [[J, K], [Lp, M], [N, O]]) {
    const f = torre(P, Q, GRIS);
    gris(f, 0, f.L);
    juntas(f, 0.05, f.L - 0.05, YP + 0.3, 31.2);
  }
  // left side
  const ti = torre(A, B, PIZARRA);
  gris(ti, 0, 5.1); gris(ti, 8, 9); gris(ti, 15.5, ti.L);
  juntas(ti, 0.1, 5.1, YP + 0.3, 31.8);
  lamas(ti, 5.1, 8, -0.2);
  filas(ti, 9.15, 12.15, -0.2); filas(ti, 12.35, 15.35, -0.2);
  // right side
  const td = torre(E, G, PIZARRA), R = td.L;
  gris(td, R - 1.1, R); gris(td, R - 9.8, R - 8.9); gris(td, 0, R - 14.9);
  filas(td, R - 4.9, R - 1.25, -0.2); filas(td, R - 8.75, R - 5.1, -0.2);
  filas(td, R - 13, R - 9.95, -0.2);
  lamas(td, R - 14.9, R - 13.15, -0.2);
  filas(td, R - 18.1, R - 15.9, 0);

  // back, full height above the ground floor
  for (const [P, Q, n] of [[B, C, 4], [C, D, 0], [D, E, 7]]) {
    const f = F(P, Q);
    f.q(0, f.L, 0, YT, 0, 'concreto', 0x807f84);
    f.b(0, f.L, 31.25, YT, -0.3, -0.01, 'concreto', GRIS);
    for (let i = 0; i < n; i++) {
      const w = (f.L - 1.2) / n, a = 0.6 + w * i + 0.6, b = 0.6 + w * (i + 1) - 0.6;
      for (let k = 0; k < 8; k++) {
        const y = k < 3 ? 5.7 + k * 3.2 : YP + (k - 3) * H + 0.75;
        f.b(a, b, y, y + 1.9, -0.05, 0.05, 'metal', MARCO);
        f.q(a + 0.07, (a + b) / 2 - 0.03, y + 0.07, y + 1.83, 0.07, 'vidrio', VT);
        f.q((a + b) / 2 + 0.03, b - 0.07, y + 0.07, y + 1.83, 0.07, 'vidrio', VT);
      }
    }
  }

  // roof
  const YR = 31.2, CR = 0x8b8a86;
  for (const p of [
    [A, O, [7.39, 17.62], B], [N, M, C, [7.39, 17.62]], [M, Lp, D, C],
    [Lp, K, [28.6, 16.17], D], [K, J, [29, 16.26], [28.6, 16.17]], [J, I, [36.9, 17.95], [29, 16.26]],
    [I, HH, [38.4, 18.27], [36.9, 17.95]], [HH, G, E, [38.4, 18.27]]
  ]) losa(p, YR, 'concreto', CR);
  caja(20, 27, YR - 0.1, 33.4, 6.5, 12, 'concreto', 0x7b7b7f);
  pano('frente', 21, 22, YR, 33.2, 6.48, 'metal', 0x55585c);
  caja(33, 35.4, YR - 0.1, 32.4, 8, 10, 'metal', 0xa7aaac);
  caja(9, 11.4, YR - 0.1, 32.4, 8, 10, 'metal', 0xa7aaac);

  // ---------- Ground floor ----------
  const vidriera = (f, s0, s1) => {
    f.q(s0, s1, 0, YS, 0, 'vidrio', 0x86a3a1);
    f.b(s0, s1, 0, 0.22, 0, 0.06, 'liso', 0x4a4b4e);
    f.q(s0, s1, 1.05, 1.22, 0.02, 'liso', 0xc8d3d2);
    f.b(s0, s1, YS - 0.15, YS, 0, 0.06, 'metal', ACERO);
    const n = Math.max(1, Math.round((s1 - s0) / 1.6));
    for (let i = 0; i <= n; i++) {
      const c = s0 + 0.05 + (s1 - s0 - 0.1) * i / n;
      f.b(c - 0.035, c + 0.035, 0, YS, 0, 0.1, 'metal', ACERO);
    }
  };
  const gA = [3.9, 1.0], gG = [45.4, 1.0], gE = [41.9, 19.0], gB = [0.9, 16.35];
  const r1 = [2.73, 7], r2 = [4.3, 7.3], r3 = [2.95, 14.2], r4 = [1.36, 14];
  const gf = F(gG, gA);
  vidriera(gf, 0, gf.L);
  const gi = F(gA, r1);
  vidriera(gi, 0, gi.L);
  for (const [P, Q] of [[r1, r2], [r3, r4], [r4, gB]]) {
    const f = F(P, Q);
    f.q(0, f.L, 0, YS, 0, 'liso', 0x3b3c41);
  }
  // white corner columns
  caja(3.72, 4.6, 0, YS, 0.93, 1.85, 'liso', BLANCO);
  caja(44.5, 45.42, 0, YS, 0.93, 1.8, 'liso', BLANCO);

  // hotel entrance, left side
  const ge = F(r2, r3);
  ge.q(0, ge.L, 0, YS, 0, 'liso', OSCURO);
  for (let i = 0; i < 4; i++) {
    const a = 0.4 + i * 1.6;
    ge.b(a, a + 1.45, 0.4, 3.1, 0, 0.06, 'metal', 0x55585c);
    ge.q(a + 0.07, a + 1.38, 0.47, 3.03, 0.08, 'vidrio', 0x5d7472);
  }
  pi.b(7.1, 13.9, 0, 0.45, -2.6, -0.5, 'concreto', 0x55565a);
  pi.b(10.6, 13.9, 0, 0.3, -0.5, -0.2, 'concreto', 0x606165);
  pi.b(10.6, 13.9, 0, 0.15, -0.2, 0.1, 'concreto', 0x606165);
  baranda('izq', 7.5, 9.8, 0.45, 2.3, { alto: 0.95, color: 0xb5b9ba, cada: 0.8 });
  pi.b(6.7, 13.9, 3.35, 3.5, -2.8, 0.4, 'metal', 0xb3bbbb);
  for (let i = 0; i < 5; i++) {
    const s = 7 + i * 1.6;
    pi.b(s, s + 0.08, 3.5, 3.62, -2.6, 0.35, 'metal', ACERO);
  }

  // right side ground floor with second entrance
  const gd = F(gE, gG);
  vidriera(gd, gd.L - 9.6, gd.L);
  gd.q(0, gd.L - 9.6, 0, YS, 0, 'liso', 0x3b3c41);
  for (let i = 0; i < 3; i++) {
    const a = 3.6 + i * 1.6;
    gd.b(a, a + 1.4, 0.4, 3.0, 0, 0.06, 'metal', 0x55585c);
    gd.q(a + 0.07, a + 1.33, 0.47, 2.93, 0.08, 'vidrio', 0x5d7472);
  }
  gd.b(3.2, 8.6, 0, 0.4, 0, 0.7, 'concreto', 0x606165);
  gd.b(3.2, 8.6, 0, 0.2, 0.7, 1.0, 'concreto', 0x606165);
  gd.b(2.6, 10.6, 3.3, 3.45, 0, 1.7, 'metal', 0xb3bbbb);

  // ---------- Signs ----------
  const disco = (f, s, y, r, o, c) => {
    for (let i = 0; i < 10; i++) {
      const a = (-85 + i * 17) * Math.PI / 180, b = (-85 + (i + 1) * 17) * Math.PI / 180;
      const ca = r * Math.cos(a), cb = r * Math.cos(b), ya = y + r * Math.sin(a), yb = y + r * Math.sin(b);
      cuad(f.pt(s - ca, ya, o), f.pt(s + ca, ya, o), f.pt(s + cb, yb, o), f.pt(s - cb, yb, o), 'liso', c);
    }
  };
  const vw = (f, s, y, r, o) => {
    disco(f, s, y, r, o, AZUL);
    disco(f, s, y, r * 0.92, o + 0.012, 0xf4f6f7);
    disco(f, s, y, r * 0.82, o + 0.024, AZUL);
    const w = 0.075 * r;
    const linea = (a, b) => cuad(
      f.pt(s + a[0] * r - w, y + a[1] * r, o + 0.036), f.pt(s + a[0] * r + w, y + a[1] * r, o + 0.036),
      f.pt(s + b[0] * r + w, y + b[1] * r, o + 0.036), f.pt(s + b[0] * r - w, y + b[1] * r, o + 0.036), 'liso', 0xf4f6f7);
    linea([-0.3, 0.74], [0, 0.1]); linea([0.3, 0.74], [0, 0.1]);
    linea([-0.65, 0.45], [-0.3, -0.7]); linea([0.65, 0.45], [0.3, -0.7]);
    linea([-0.3, -0.7], [0, -0.05]); linea([0.3, -0.7], [0, -0.05]);
  };

  // white showroom portals
  const portal = (x0, x1, izq, der) => {
    caja(x0, x0 + izq, 0, 3.9, -0.3, 1.05, 'liso', BLANCO);
    caja(x1 - der, x1, 0, 3.9, -0.3, 1.05, 'liso', BLANCO);
    caja(x0 + izq, x1 - der, 2.65, 3.9, -0.3, 1.05, 'liso', BLANCO);
    ventana('frente', x0 + izq, x1 - der, 0.1, 2.65, 0.85, { vidrio: 0x7d9a98, marco: 0xc4c9c9, nx: 3, ny: 1 });
    caja(x0 + izq, x1 - der, 0, 0.12, 0.7, 1.05, 'liso', 0xb9bbbb);
  };
  portal(11.5, 18.5, 1.0, 0.7);
  aviso('frente', 11.8, 14.3, 2.95, 3.6, -0.32, 'Autoland', { fondo: BLANCO, tinta: 0x26282c });
  portal(29.5, 36.5, 0.8, 1.2);
  vw(pf, X(35.5), 3.2, 0.55, 0.42);

  // advertising panel beside the corner
  caja(38.2, 43.2, 2.1, 4.25, 0.82, 1.05, 'liso', AZUL);
  aviso('frente', 40.7, 43.0, 2.9, 3.7, 0.8, 'Volkswagen', { fondo: AZUL, tinta: 0xf2f4f6 });
  pano('frente', 38.4, 40.5, 2.35, 4.0, 0.8, 'liso', 0x5d7488);

  // VW box on the right side
  pd.b(pd.L - 3.7, pd.L - 2.0, 2.4, 4.2, -0.95, 0.1, 'liso', 0xe4e6e6);
  vw(pd, pd.L - 2.85, 3.3, 0.7, 0.12);

  // bh HOTELES sign; sr = right-hand end in wall coordinates, W x A panel
  const bh = (f, sr, y0, W, A2, o) => {
    f.b(sr, sr + W, y0, y0 + A2, 0, o, 'liso', 0xe2e3e4);
    const sl = sr + W;
    const r = (u0, u1, v0, v1, k, c) => f.q(sl - u1 * W, sl - u0 * W, y0 + v0 * A2, y0 + v1 * A2, o + k, 'liso', c);
    r(0.06, 0.94, 0.25, 0.95, 0.015, 0x343842);
    const c = 0xf3f4f5;
    r(0.16, 0.21, 0.34, 0.88, 0.03, c); r(0.21, 0.47, 0.34, 0.39, 0.03, c);
    r(0.21, 0.47, 0.63, 0.68, 0.03, c); r(0.42, 0.47, 0.39, 0.63, 0.03, c);
    r(0.55, 0.60, 0.34, 0.88, 0.03, c); r(0.60, 0.84, 0.63, 0.68, 0.03, c);
    r(0.79, 0.84, 0.34, 0.63, 0.03, c);
    const trazos = {
      l: [0, 0.2, 0, 1], r: [0.8, 1, 0, 1], t: [0, 1, 0.84, 1], m: [0, 1, 0.42, 0.58], b: [0, 1, 0, 0.16],
      c: [0.4, 0.6, 0, 1], p: [0, 0.2, 0.5, 1], q: [0.8, 1, 0, 0.5]
    };
    const letras = ['lrm', 'lrtb', 'tc', 'ltmb', 'lb', 'ltmb', 'tmbpq'];
    for (let i = 0; i < 7; i++) {
      const u = 0.1 + i * 0.118;
      for (const k of letras[i]) {
        const t = trazos[k];
        r(u + t[0] * 0.075, u + t[1] * 0.075, 0.08 + t[2] * 0.11, 0.08 + t[3] * 0.11, 0.015, 0x44474f);
      }
    }
  };
  bh(ti, 0.8, 27.2, 3.6, 3.5, 0.15);
  // tall front sign: ribbed dark panel with the logo on top
  const sx = X(43.7);
  tp.b(sx, sx + 4.6, 21.3, 30.9, 0, 0.2, 'metal', 0x34363d);
  for (let i = 0; i < 17; i++) {
    const y = 21.45 + i * 0.29;
    tp.b(sx + 0.05, sx + 4.55, y, y + 0.12, 0.2, 0.28, 'metal', 0x565962);
  }
  bh(tp, sx + 0.25, 26.5, 4.1, 4.1, 0.3);
}
