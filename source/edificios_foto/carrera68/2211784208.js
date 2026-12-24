export const medidas = { ancho: 24.2, fondo: 14.3, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONE = 0xb09a88, JOINT = 0x927e6f, GRAY = 0x8b9296, GJOINT = 0x7a8185;
  const RED = 0xc4303a, REDD = 0x8e2029, BLACK = 0x1d1e20, BRONZE = 0x564638;
  const GLASS = 0x35423f, ETCH = 0x65736f, WHITE = 0xf4f4f4, BLUE = 0x2446a0;
  const H = 6.55, HG = 6.3, ROOF = 6.02;

  // Oblique wall helper: u along the wall (left to right from outside), v up, d outward
  const muro = (x0, z0, x1, z1) => {
    const L = Math.hypot(x1 - x0, z1 - z0), ex = (x1 - x0) / L, ez = (z1 - z0) / L;
    const P = (u, v, d) => [x0 + ex * u + ez * d, v, z0 + ez * u - ex * d];
    const q = (u0, u1, v0, v1, d, m, c) =>
      cuad(P(u0, v0, d), P(u1, v0, d), P(u1, v1, d), P(u0, v1, d), m, c);
    const b = (u0, u1, v0, v1, d0, d1, m, c) => {
      q(u0, u1, v0, v1, d1, m, c);
      cuad(P(u0, v0, d0), P(u0, v0, d1), P(u0, v1, d1), P(u0, v1, d0), m, c);
      cuad(P(u1, v0, d1), P(u1, v0, d0), P(u1, v1, d0), P(u1, v1, d1), m, c);
      cuad(P(u0, v1, d1), P(u1, v1, d1), P(u1, v1, d0), P(u0, v1, d0), m, c);
      cuad(P(u0, v0, d0), P(u1, v0, d0), P(u1, v0, d1), P(u0, v0, d1), m, c);
    };
    const s = (pts, th, d, c) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], e = pts[i + 1];
        const l = Math.hypot(e[0] - a[0], e[1] - a[1]);
        const tx = (e[0] - a[0]) / l, ty = (e[1] - a[1]) / l;
        const k = th * 0.25, h = th / 2;
        const ax = a[0] - tx * k, ay = a[1] - ty * k, bx = e[0] + tx * k, by = e[1] + ty * k;
        cuad(P(ax + ty * h, ay - tx * h, d), P(bx + ty * h, by - tx * h, d),
             P(bx - ty * h, by + tx * h, d), P(ax - ty * h, ay + tx * h, d), 'liso', c);
      }
    };
    return { L, P, q, b, s };
  };
  const M = muro(8.8, 1.1, 24.2, 0);   // main street facade
  const I = muro(0, 14.3, 8.8, 1.1);   // oblique left facade

  // ---------- Massing ----------
  caja(9.4, 24.2, 0, 6.0, 1.6, 14.2, 'concreto', GRAY);
  caja(24.0, 24.2, 0, HG, 0.05, 14.2, 'concreto', GRAY);
  caja(0.2, 24.2, 0, HG, 14.0, 14.2, 'concreto', GRAY);
  cuad([0.2, 0, 14.2], [0, 0, 14.3], [0, HG, 14.3], [0.2, HG, 14.2], 'concreto', GRAY);
  cuad([0.2, ROOF, 14.15], [24.1, ROOF, 14.15], [24.1, ROOF, 0.15], [8.9, ROOF, 1.2], 'concreto', 0x77787a);

  // Low metal roof behind the parapet
  inclinado(15, 22, 6.0, 4.2, 7.25, 7.2, 'metal', 0x4c4b4a);
  inclinado(15, 22, 6.0, 10.2, 7.25, 7.2, 'metal', 0x4c4b4a);
  for (const x of [15, 22])
    cuad([x, 6.0, 4.2], [x, 6.0, 7.2], [x, 6.0, 10.2], [x, 7.25, 7.2], 'metal', 0x5a5856);
  caja(11.5, 12.7, 6.0, 6.6, 9, 10.2, 'metal', 0x9a9c9c);

  // ---------- Signs: logo and lettering ----------
  const G = {
    B: [0.72, [[.1,.08],[.1,.92],[.45,.92],[.56,.82],[.56,.64],[.45,.53],[.1,.53]], [[.45,.53],[.6,.4],[.6,.2],[.48,.08],[.1,.08]]],
    a: [0.64, [[.12,.66],[.4,.66],[.48,.56],[.48,.08]], [[.48,.4],[.17,.38],[.09,.23],[.17,.08],[.48,.1]]],
    n: [0.63, [[.1,.08],[.1,.68]], [[.1,.58],[.3,.67],[.46,.56],[.46,.08]]],
    c: [0.55, [[.46,.65],[.2,.65],[.08,.5],[.08,.24],[.2,.08],[.46,.08]]],
    o: [0.66, [[.2,.66],[.42,.66],[.54,.5],[.54,.24],[.42,.08],[.2,.08],[.08,.24],[.08,.5],[.2,.66]]],
    A: [0.68, [[.05,.05],[.35,.92],[.65,.05]], [[.17,.3],[.53,.3]]],
    V: [0.74, [[.05,.95],[.35,.08],[.65,.95]]],
    i: [0.24, [[.1,.05],[.1,.66]], [[.1,.84],[.1,.96]]],
    l: [0.24, [[.1,.05],[.1,.96]]],
    s: [0.52, [[.43,.65],[.14,.65],[.08,.5],[.4,.32],[.43,.17],[.34,.08],[.06,.08]]],
    ' ': [0.26]
  };
  const letrero = (W, u, v, sx, sy, d) => {
    for (const ch of 'Banco AV Villas') {
      const g = G[ch];
      for (let k = 1; k < g.length; k++)
        W.s(g[k].map(p => [u + (p[0] + p[1] * 0.16) * sx, v + p[1] * sy]), 0.075, d, WHITE);
      u += g[0] * sx;
    }
  };
  const logo = (W, u, v, d) => {
    const n = 16, pt = i => {
      const a = i / n * Math.PI * 2, x = Math.cos(a) * 0.38, y = Math.sin(a) * 0.26;
      return W.P(u + x * 0.95 - y * 0.2, v + x * 0.25 + y, d);
    };
    for (let i = 0; i < n; i += 2) cuad(W.P(u, v, d), pt(i), pt(i + 1), pt(i + 2), 'liso', BLUE);
    W.s([[u - .2, v + .07], [u - .1, v + .08], [u - .02, v - .12], [u + .1, v + .1], [u + .34, v + .27]], 0.055, d + .015, WHITE);
    W.s([[u - .06, v - .08], [u - .2, v - .13], [u - .24, v - .04], [u - .12, v + .02]], 0.035, d + .015, WHITE);
  };
  const S0 = 5.1, S1 = 5.86, SD = 0.15, mit = 0.073;

  // ---------- Main facade ----------
  const ML = M.L, ME = ML - 0.03, g0 = 0.4, g1 = ML - 0.35, NC = 11, cw = (g1 - g0) / NC;
  const rows = [0.12, 1.75, 2.5, 3.8, 4.1];
  M.b(0, ME, 4.1, H, -0.3, 0, 'concreto', STONE);
  M.q(0, ME, ROOF - 0.1, H, -0.3, 'concreto', STONE);
  M.b(0, g0, 0, 4.1, -0.3, 0, 'concreto', STONE);
  M.b(g1, ME, 0, 4.1, -0.3, 0, 'concreto', STONE);
  M.q(0, g0, 0, 0.42, 0.012, 'liso', BLACK);
  M.q(g1, ME, 0, 0.42, 0.012, 'liso', BLACK);
  M.b(g0, g1, 0, 0.12, -0.3, -0.04, 'liso', 0x3a3632);
  M.b(0, ME, H - 0.05, H + 0.02, -0.32, 0.03, 'metal', 0x4a4643);
  for (let u = 0.77; u < ME; u += 0.77) {
    M.q(u - 0.008, u + 0.008, 4.1, S0, 0.01, 'liso', JOINT);
    M.q(u - 0.008, u + 0.008, S1, H - 0.05, 0.01, 'liso', JOINT);
  }
  M.q(0, ME, 4.6, 4.615, 0.01, 'liso', JOINT);
  for (const v of [1.1, 1.8, 2.5, 3.2, 3.9]) {
    M.q(0, g0, v, v + 0.015, 0.01, 'liso', JOINT);
    M.q(g1, ME, v, v + 0.015, 0.01, 'liso', JOINT);
  }
  // Curtain wall
  const trama = (W, a, b, y0, y1, d) => {
    const nx = 3, ny = 4, w = (b - a) / nx, h = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const x = a + i * w, y = y0 + j * h;
      if ((i + j) % 2) W.s([[x + .04, y + .04], [x + w - .04, y + h - .04]], 0.03, d, 0x909c97);
      else W.s([[x + .04, y + h - .04], [x + w - .04, y + .04]], 0.03, d, 0x909c97);
    }
  };
  for (let i = 0; i < NC; i++) {
    const a = g0 + i * cw, b = a + cw;
    for (let j = 0; j < 4; j++) {
      const etched = j === 0 && i !== 3 && i < 8;
      M.q(a, b, rows[j], rows[j + 1], -0.16, 'vidrio', etched ? ETCH : (j === 3 ? 0x2d3735 : GLASS));
    }
    if (i !== 3 && i < 8) trama(M, a + 0.05, b - 0.05, 0.2, 1.55, -0.145);
    if (i >= 8 && i < 10) { // advertising posters behind the glass
      M.q(a + .1, b - .1, 0.42, 1.65, -0.145, 'liso', 0x496a70);
      M.q(a + .1, b - .1, 0.2, 0.4, -0.145, 'liso', RED);
      const cs = [0xd9c9a4, 0x26384a, 0xb98a63, 0xdfe3df, 0x6f8b4a, 0x2b2b30];
      rejilla(a + .2, b - .2, 0.6, 1.35, 3, 2, (p, q, r, s, m, n) =>
        M.q(p + .03, q - .03, r + .03 + m * .02, s - .03, -0.13, 'liso', cs[(m + n * 3 + i) % 6]));
    }
    if (i === 5 || i === 7) M.q(a + .55, a + .75, 1.4, 1.66, -0.13, 'liso', WHITE);
  }
  for (let i = 0; i <= NC; i++) {
    const u = Math.min(Math.max(g0 + i * cw, g0 + 0.035), g1 - 0.035);
    M.b(u - 0.035, u + 0.035, 0.12, 4.1, -0.16, -0.04, 'metal', BRONZE);
  }
  for (const v of [0.15, 1.75, 2.5, 3.8, 4.06])
    M.b(g0, g1, v - 0.03, v + 0.03, -0.16, -0.055, 'metal', BRONZE);

  // Entrance vestibule with small tiled canopy
  const d0 = g0 + 3 * cw - 0.1, d1 = g0 + 4 * cw + 0.1, dp = 0.42;
  M.b(d0, d1, 0, 0.06, -0.16, dp + 0.05, 'concreto', 0x85827c);
  for (const u of [d0, d1 - 0.07, (d0 + d1) / 2 - 0.035])
    M.b(u, u + 0.07, 0, 2.4, dp - 0.07, dp, 'metal', BRONZE);
  M.b(d0, d1, 2.25, 2.4, -0.16, dp, 'metal', BRONZE);
  M.q(d0 + .07, (d0 + d1) / 2 - .035, 0.06, 2.25, dp - 0.04, 'vidrio', ETCH);
  trama(M, d0 + .1, (d0 + d1) / 2 - .06, 0.2, 2.1, dp - 0.025);
  M.q((d0 + d1) / 2 + .035, d1 - .07, 0.06, 2.25, dp - 0.04, 'vidrio', 0x1f2726);
  M.b((d0 + d1) / 2 + .08, (d0 + d1) / 2 + .11, 0.9, 1.4, dp - 0.04, dp + 0.03, 'metal', 0xb5b5b0);
  for (const u of [d0 + 0.02, d1 - 0.02])
    cuad(M.P(u, 0.06, -0.16), M.P(u, 0.06, dp - 0.04), M.P(u, 2.25, dp - 0.04), M.P(u, 2.25, -0.16), 'vidrio', GLASS);
  const c0 = d0 - 0.12, c1 = d1 + 0.12, nt = 12;
  for (let i = 0; i < nt; i++) {
    const a = c0 + (c1 - c0) * i / nt, b = c0 + (c1 - c0) * (i + 1) / nt;
    cuad(M.P(a, 2.42, 0.65), M.P(b, 2.42, 0.65), M.P(b, 2.68, -0.16), M.P(a, 2.68, -0.16), 'liso', i % 2 ? 0x6b4c42 : 0x7d5a4e);
  }
  M.b(c0, c1, 2.36, 2.42, 0.58, 0.65, 'metal', BRONZE);
  M.q((d0 + d1) / 2 - .1, (d0 + d1) / 2 + .12, 2.78, 3.0, -0.13, 'liso', BLACK);

  // Red sign band, main facade
  M.b(-mit, ML - 0.02, S0, S1, 0, SD, 'liso', RED);
  M.b(-mit, ML - 0.02, S0 - 0.05, S0, 0, SD, 'metal', REDD);
  logo(M, 0.55, 5.48, SD + 0.015);
  letrero(M, 1.0, 5.27, 0.5, 0.42, SD + 0.015);
  // Grupo AVAL mark at the right end
  const av = ML - 1.4;
  M.s([[av, 5.24], [av + .17, 5.47], [av + .34, 5.24]], 0.055, SD + .015, WHITE);
  M.s([[av + .36, 5.47], [av + .52, 5.24], [av + .68, 5.47]], 0.055, SD + .015, WHITE);
  M.s([[av + .7, 5.24], [av + .86, 5.47], [av + 1.02, 5.24]], 0.055, SD + .015, WHITE);
  M.s([[av + 1.1, 5.47], [av + 1.1, 5.26], [av + 1.26, 5.26]], 0.05, SD + .015, WHITE);

  // ---------- Left facade: stone part ----------
  const IL = I.L, s0 = IL - 5.7, o0 = s0 + 0.6, o1 = s0 + 5.1, oT = 4.4;
  I.b(s0, o0, 0, oT, -0.4, 0, 'concreto', STONE);
  I.b(o1, IL, 0, oT, -0.3, 0, 'concreto', STONE);
  I.b(s0, IL, oT, H, -0.3, 0, 'concreto', STONE);
  I.q(s0, IL, ROOF - 0.1, H, -0.3, 'concreto', STONE);
  I.b(s0, IL, H - 0.05, H + 0.02, -0.32, 0.03, 'metal', 0x4a4643);
  I.q(s0, o0, 0, 0.42, 0.012, 'liso', BLACK);
  I.q(o1, IL, 0, 0.42, 0.012, 'liso', BLACK);
  // Stepped stone surround
  for (let k = 0; k < 2; k++) {
    const e = k * 0.15, d = -0.1 * (k + 1), c = k ? 0x978270 : 0xa38e7c;
    I.b(o0 + e, o0 + e + 0.15, 0, oT - e, -0.42, d, 'concreto', c);
    I.b(o1 - e - 0.15, o1 - e, 0, oT - e, -0.42, d, 'concreto', c);
    I.b(o0 + e + 0.15, o1 - e - 0.15, oT - e - 0.15, oT - e, -0.42, d, 'concreto', c);
  }
  for (let u = s0 + 0.75; u < IL - 0.2; u += 0.75) {
    I.q(u - 0.008, u + 0.008, oT, S0, 0.01, 'liso', JOINT);
    I.q(u - 0.008, u + 0.008, S1, H - 0.05, 0.01, 'liso', JOINT);
  }
  for (const v of [0.9, 1.5, 2.1, 2.7, 3.3, 3.9]) {
    I.q(s0, o0, v, v + 0.015, 0.01, 'liso', JOINT);
    I.q(o1, IL, v, v + 0.015, 0.01, 'liso', JOINT);
  }
  // Three-bay window
  const w0 = o0 + 0.3, w1 = o1 - 0.3, wc = (w1 - w0) / 3;
  const ir = [0.36, 1.75, 2.5, 3.8, 4.1];
  I.b(w0, w1, 0, 0.36, -0.42, -0.24, 'liso', BLACK);
  for (let i = 0; i < 3; i++) {
    const a = w0 + i * wc, b = a + wc;
    for (let j = 0; j < 4; j++) {
      const blind = i === 0 && j < 3;
      I.q(a, b, ir[j], ir[j + 1], -0.36, 'vidrio', blind ? 0xb4c0bd : (j === 0 ? ETCH : GLASS));
    }
    if (i) trama(I, a + .05, b - .05, 0.42, 1.65, -0.345);
  }
  for (let i = 0; i <= 3; i++) {
    const u = Math.min(Math.max(w0 + i * wc, w0 + 0.035), w1 - 0.035);
    I.b(u - 0.035, u + 0.035, 0.36, 4.1, -0.36, -0.25, 'metal', BRONZE);
  }
  for (const v of [0.39, 1.75, 2.5, 3.8, 4.07])
    I.b(w0, w1, v - 0.03, v + 0.03, -0.36, -0.265, 'metal', BRONZE);
  // Red sign band, left facade
  I.b(s0 - 0.05, IL + mit, S0, S1, 0, SD, 'liso', RED);
  I.b(s0 - 0.05, IL + mit, S0 - 0.05, S0, 0, SD, 'metal', REDD);
  logo(I, s0 + 0.78, 5.48, SD + 0.015);
  letrero(I, s0 + 1.27, 5.27, 0.52, 0.42, SD + 0.015);

  // ---------- Left facade: grey rendered wall ----------
  I.q(0, s0, 0, HG, 0, 'concreto', GRAY);
  I.b(0.4, s0, 5.9, HG, -0.2, 0.005, 'concreto', GRAY);
  I.q(0.4, s0, 5.9, HG, -0.2, 'concreto', GRAY);
  I.q(0.1, s0, 0, 0.32, 0.015, 'liso', BLACK);
  for (let k = 1; k < 9; k++) {
    const u = s0 * k / 9;
    I.q(u - 0.01, u + 0.01, 0.32, HG, 0.012, 'liso', GJOINT);
  }
  I.q(0.1, s0, 3.6, 3.615, 0.012, 'liso', GJOINT);
  // Small barred window
  const b0 = 5.9, b1 = 7.25;
  I.q(b0, b1, 0.72, 1.65, 0.015, 'vidrio', 0x1f3d34);
  I.b(b0 - .05, b1 + .05, 1.63, 1.7, 0, 0.12, 'metal', 0x2a2c2c);
  I.b(b0 - .05, b1 + .05, 0.67, 0.74, 0, 0.12, 'metal', 0x2a2c2c);
  I.b(b0 - .05, b1 + .05, 1.17, 1.2, 0, 0.12, 'metal', 0x2a2c2c);
  for (let i = 0; i <= 9; i++) {
    const u = b0 + (b1 - b0) * i / 9;
    I.b(u - .012, u + .012, 0.7, 1.67, 0.08, 0.11, 'metal', 0x2a2c2c);
  }
  // Barred vent box, floodlight and camera
  I.b(9.1, 9.7, 1.22, 1.85, 0, 0.1, 'metal', 0x24272a);
  I.q(9.2, 9.6, 1.32, 1.75, 0.112, 'vidrio', 0x111416);
  for (const u of [9.3, 9.4, 9.5]) I.b(u - .01, u + .01, 1.24, 1.83, 0.1, 0.14, 'metal', 0x3a3d40);
  I.b(9.32, 9.4, 3.55, 3.7, 0, 0.14, 'metal', 0x2b2b2b);
  I.b(9.15, 9.57, 3.6, 3.85, 0.1, 0.32, 'metal', 0x34322f);
  I.q(9.19, 9.53, 3.64, 3.81, 0.335, 'liso', 0x6d6a60);
  I.b(7.0, 7.12, 3.42, 3.54, 0, 0.16, 'metal', 0x3a3c3e);

  // ---------- Back: plain party wall with small high windows ----------
  for (let i = 0; i < 4; i++) {
    const a = 4 + i * 5;
    ventana('fondo', a, a + 1.6, 3.4, 4.3, 14.2, { vidrio: GLASS, marco: BRONZE, nx: 2 });
  }
  pano('fondo', 0.2, 24.2, 0, 0.3, 14.215, 'liso', BLACK);
}
