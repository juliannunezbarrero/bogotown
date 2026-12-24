export const medidas = { ancho: 72.2, fondo: 35.2, alto: 33.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9593b, BRD = 0x5e3426, CO = 0xaca697, COD = 0x8b867a;
  const GL = 0x3a444c, FR = 0x2c2b2a, TOP = 32, ROOF = 31.1;
  const fl = i => i === 0 ? 0 : 4.8 + (i - 1) * 3.3;

  // footprint, following the lot (slightly inset)
  const H = [0.6, 30.03], A = [32.88, 0.6], B = [41.57, 0.6], C = [71.4, 32.86];
  const D = [71.2, 34.7], E = [40.5, 33.9], F = [30.2, 32.9], G = [0.6, 31.6];

  // wall frame: s along the wall, d outwards
  const cara = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, P: (s, y, d) => [a[0] + ux * s + uz * d, y, a[1] + uz * s - ux * d] };
  };
  const q = (f, s0, s1, y0, y1, d, m, c) =>
    cuad(f.P(s0, y0, d), f.P(s1, y0, d), f.P(s1, y1, d), f.P(s0, y1, d), m, c);
  const lat = (f, s, y0, y1, d0, d1, m, c) =>
    cuad(f.P(s, y0, d0), f.P(s, y0, d1), f.P(s, y1, d1), f.P(s, y1, d0), m, c);
  const hor = (f, s0, s1, y, d0, d1, m, c) =>
    cuad(f.P(s0, y, d0), f.P(s1, y, d0), f.P(s1, y, d1), f.P(s0, y, d1), m, c);
  const bx = (f, s0, s1, y0, y1, d0, d1, m, c) => {
    q(f, s0, s1, y0, y1, d1, m, c);
    lat(f, s0, y0, y1, d0, d1, m, c);
    lat(f, s1, y0, y1, d0, d1, m, c);
    hor(f, s0, s1, y0, d0, d1, m, c);
    hor(f, s0, s1, y1, d0, d1, m, c);
  };
  // glass plus one quad per mullion / frame bar (they end on the reveals)
  const win = (f, s0, s1, y0, y1, d, n, simple) => {
    q(f, s0, s1, y0, y1, d, 'vidrio', GL);
    const w = 0.07;
    for (let k = 0; k <= n; k++) {
      const s = s0 + (s1 - s0 - w) * k / n;
      q(f, s, s + w, y0, y1, d + 0.06, 'metal', FR);
    }
    if (!simple) {
      q(f, s0, s1, y0, y0 + w, d + 0.06, 'metal', FR);
      q(f, s0, s1, y1 - w, y1, d + 0.06, 'metal', FR);
    }
  };
  // vertical strip of wall with real openings: [y0, y1, depth, kind, divisions]
  const col = (f, s0, s1, yb, yt, d0, ops, m, c) => {
    let y = yb;
    for (const [y0, y1, dep, kind, n] of ops) {
      if (y0 > y + 0.001) q(f, s0, s1, y, y0, d0, m, c);
      const di = d0 - dep;
      lat(f, s0, y0, y1, di, d0, m, c);
      lat(f, s1, y0, y1, di, d0, m, c);
      hor(f, s0, s1, y0, di, d0, m, c);
      hor(f, s0, s1, y1, di, d0, m, c);
      if (kind === 'r') q(f, s0, s1, y0, y1, di, 'ladrillo', BRD);
      else if (kind === 'w') q(f, s0, s1, y0, y1, di, 'liso', 0xe4e2dc);
      else win(f, s0, s1, y0, y1, di, n, kind === 't');
      if (kind === 'b') {
        bx(f, s0, s1, y0, y0 + 0.85, d0 - 0.25, d0 + 0.06, 'concreto', CO);
        bx(f, s0, s1, y0 + 1.08, y0 + 1.14, d0 - 0.12, d0 - 0.06, 'metal', FR);
        for (const s of [s0, (s0 + s1) / 2, s1 - 0.06])
          bx(f, s, s + 0.06, y0 + 0.85, y0 + 1.08, d0 - 0.12, d0 - 0.06, 'metal', FR);
      }
      y = y1;
    }
    if (y < yt - 0.001) q(f, s0, s1, y, yt, d0, m, c);
  };

  const izq = cara(H, A), fr = cara(A, B), der = cara(B, C);

  // ---------- the two long oblique street facades ----------
  const lado = (f, mir) => {
    const L = f.L;
    const S = (a, b) => mir ? [L - b, L - a] : [a, b];
    for (const [a, b] of [[0, 4.5], [10.5, 12], [30, 31.5], [38.2, L]]) {
      const [s0, s1] = S(a, b);
      q(f, s0, s1, 0, TOP, 0, 'ladrillo', BR);
    }
    // far column: deep brick recesses, one glazed floor, terraces on top
    let [a0, a1] = S(4.5, 10.5);
    const lejos = [[0.15, 4.0, 0.7, mir ? 's' : 'w', 4]];
    for (let i = 1; i <= 6; i++)
      lejos.push([fl(i) + 0.8, fl(i) + 2.45, i === 3 ? 0.35 : 1.5, i === 3 ? 'g' : 'r', 5]);
    lejos.push([fl(7), fl(7) + 2.6, 1.6, 'b', 4], [fl(8), fl(8) + 2.6, 1.6, 'b', 4]);
    col(f, a0, a1, 0, TOP, 0, lejos, 'ladrillo', BR);
    if (!mir) {
      // LV monogram on the pale shopfront
      const o = 'liso', k = 0xb39a5a, d = -0.66, x = a0 + 2.7;
      bx(f, x - 0.3, x - 0.18, 1.9, 2.8, -0.7, d, o, k);
      bx(f, x - 0.18, x + 0.2, 1.9, 2.0, -0.7, d, o, k);
      cuad(f.P(x, 2.9, d), f.P(x + 0.12, 2.9, d), f.P(x + 0.42, 2.1, d), f.P(x + 0.32, 2.1, d), o, k);
      cuad(f.P(x + 0.7, 2.9, d), f.P(x + 0.8, 2.9, d), f.P(x + 0.42, 2.1, d), f.P(x + 0.32, 2.1, d), o, k);
    }
    // near-corner column: strip windows, terraces on top
    [a0, a1] = S(31.5, 38.2);
    const cerca = [[0.4, 3.9, 0.6, 's', 4]];
    for (let i = 1; i <= 5; i++) cerca.push([fl(i) + 0.95, fl(i) + 2.4, 0.4, 'g', 6]);
    for (let i = 6; i <= 8; i++) cerca.push([fl(i), fl(i) + 2.6, 1.7, 'b', 4]);
    col(f, a0, a1, 0, TOP, 0, cerca, 'ladrillo', BR);
    if (!mir) bx(f, a0, a1, 1.6, 2.35, -0.6, -0.45, 'liso', 0xe0602a);
    else {
      bx(f, a0 + 0.5, a0 + 2.8, 0.6, 1.7, -0.6, -0.5, 'liso', 0x3c7f9c);
      bx(f, a0 + 3.4, a0 + 6.1, 0.6, 1.5, -0.6, -0.5, 'liso', 0xc98a3a);
    }
    // recessed central section
    const [c0, c1] = S(12, 30), R = -0.5, YT = fl(8) + 2.6;
    lat(f, c0, 0, YT, R, 0, 'ladrillo', BR);
    lat(f, c1, 0, YT, R, 0, 'ladrillo', BR);
    hor(f, c0, c1, YT, R, 0, 'ladrillo', BR);
    q(f, c0, c1, YT, TOP, 0, 'ladrillo', BR);
    for (let k = 0; k < 3; k++) {
      const w = (c1 - c0) / 3, x = c0 + k * w;
      q(f, x, x + 0.4, 0, 4.8, R, 'ladrillo', BR);
      q(f, x + w - 0.4, x + w, 0, 4.8, R, 'ladrillo', BR);
      col(f, x + 0.4, x + w - 0.4, 0, 4.8, R, [[0.25, 3.8, 0.5, 's', 4]], 'concreto', CO);
      const colr = mir ? [0x1f63b5, 0xe9e6de, 0x2b2b2b][k] : [0x2b2b2b, 0xe9e6de, 0xe0602a][k];
      bx(f, x + 1.2, x + w - 1.2, 3.95, 4.5, R, R + 0.12, 'liso', colr);
    }
    const [m0, m1] = S(16.5, 30);
    const medio = [], salido = [], alto = [];
    for (let i = 1; i <= 5; i++) {
      medio.push([fl(i) + 0.9, fl(i) + 2.65, 0.25, 'g', 9]);
      salido.push([fl(i) + 0.95, fl(i) + 2.6, 0.3, 'g', 3]);
    }
    for (let i = 6; i <= 8; i++) alto.push([fl(i), fl(i) + 2.6, 1.5, 'b', 10]);
    col(f, m0, m1, 4.8, fl(6), R, medio, 'concreto', CO);
    col(f, c0, c1, fl(6), YT, R, alto, 'concreto', CO);
    // projecting concrete bay
    const [b0, b1] = S(12, 16.5);
    col(f, b0, b1, 4.8, fl(6), 0.25, salido, 'concreto', CO);
    lat(f, b0, 4.8, fl(6), R, 0.25, 'concreto', CO);
    lat(f, b1, 4.8, fl(6), R, 0.25, 'concreto', CO);
    hor(f, b0, b1, 4.8, R, 0.25, 'concreto', COD);
    hor(f, b0, b1, fl(6), R, 0.25, 'concreto', CO);
  };
  lado(izq, false);
  lado(der, true);

  // ---------- chamfered main corner ----------
  const s0 = 2.1, s1 = 6.6, N = 8, Y6 = fl(6), YU = 30.6;
  q(fr, 0, s0, 0, TOP, 0, 'ladrillo', BR);
  q(fr, s1, fr.L, 0, TOP, 0, 'ladrillo', BR);
  q(fr, s0, s1, YU, TOP, 0, 'ladrillo', BR);
  const arco = (a, b, d0, bul, y0, y1, m, c, back) => {
    const at = k => { const t = 2 * k / N - 1; return [a + (b - a) * k / N, d0 + bul * (1 - t * t)]; };
    for (let k = 0; k < N; k++) {
      const [x, d] = at(k), [x2, e] = at(k + 1);
      cuad(fr.P(x, y0, d), fr.P(x2, y0, e), fr.P(x2, y1, e), fr.P(x, y1, d), m, c);
      if (back !== undefined) for (const y of [y0, y1])
        cuad(fr.P(x, y, back), fr.P(x2, y, back), fr.P(x2, y, e), fr.P(x, y, d), m, c);
    }
  };
  // deep entrance
  for (const s of [s0, s1]) {
    lat(fr, s, 0, 4.3, -3, 0, 'ladrillo', BRD);
    lat(fr, s, Y6, YU, -2, 0, 'ladrillo', BR);
  }
  hor(fr, s0, s1, 4.3, -3, 0, 'concreto', COD);
  hor(fr, s0, s1, 0.04, -3, 0, 'concreto', COD);
  const X = A[0], Z = A[1];
  pano('frente', X + s0, X + s1, 0, 4.3, Z + 3, 'liso', 0x35241e);
  ventana('frente', X + s0 + 0.3, X + s1 - 0.3, 0.05, 2.9, Z + 3, { vidrio: 0x2c3338, marco: FR, nx: 4, ny: 1 });
  // glazed bay: concrete frame and five bowed windows
  bx(fr, s0, s0 + 0.4, 4.3, Y6 + 0.35, -0.9, 0.14, 'concreto', CO);
  bx(fr, s1 - 0.4, s1, 4.3, Y6 + 0.35, -0.9, 0.14, 'concreto', CO);
  const g0 = s0 + 0.4, g1 = s1 - 0.4;
  for (let i = 1; i <= 6; i++)
    bx(fr, g0, g1, i === 1 ? 4.3 : fl(i) - 0.28, fl(i) + 0.35, -0.9, 0.1, 'concreto', CO);
  for (let i = 1; i <= 5; i++) {
    const y0 = fl(i) + 0.35, y1 = fl(i + 1) - 0.28;
    arco(g0, g1, -0.75, 0.65, y0, y1, 'vidrio', GL);
    arco(g0, g1, -0.72, 0.66, y0 + 0.8, y0 + 0.86, 'metal', FR, -0.75);
    for (let k = 2; k < N; k += 2) {
      const t = 2 * k / N - 1, d = -0.75 + 0.65 * (1 - t * t), x = g0 + (g1 - g0) * k / N;
      bx(fr, x - 0.035, x + 0.035, y0, y1, d - 0.05, d + 0.05, 'metal', FR);
    }
  }
  // upper terraces with curved concrete parapets
  hor(fr, s0, s1, Y6 + 0.35, -2, 0, 'concreto', CO);
  hor(fr, s0, s1, YU, -2, 0, 'concreto', COD);
  pano('frente', X + s0, X + s1, Y6, YU, Z + 2, 'concreto', COD);
  for (let i = 6; i <= 8; i++) {
    ventana('frente', X + s0 + 0.1, X + s1 - 0.1, fl(i) + 0.4, fl(i) + 2.65, Z + 2, { vidrio: GL, marco: FR, nx: 5, ny: 1 });
    if (i > 6) arco(s0, s1, 0, 0.55, fl(i) - 0.35, fl(i) + 0.75, 'concreto', CO, -2);
  }

  // ---------- back and short end walls ----------
  const cd = cara(C, D), gh = cara(G, H);
  q(cd, 0, cd.L, 0, TOP, 0, 'ladrillo', BR);
  q(gh, 0, gh.L, 0, TOP, 0, 'ladrillo', BR);
  const atras = (f, n) => {
    const w = f.L / n, p = 1.1;
    for (let k = 0; k < n; k++) {
      const x = k * w;
      q(f, x, x + p, 0, TOP, 0, 'ladrillo', BR);
      q(f, x + w - p, x + w, 0, TOP, 0, 'ladrillo', BR);
      const ops = [];
      for (let i = 1; i <= 8; i++) ops.push([fl(i) + 0.95, fl(i) + 2.4, 0.25, 't', 3]);
      col(f, x + p, x + w - p, 0, TOP, 0, ops, 'ladrillo', BR);
    }
  };
  const de = cara(D, E), ef = cara(E, F), fg = cara(F, G);
  atras(de, 4);
  atras(ef, 1);
  atras(fg, 4);

  // ---------- roof, parapets, plant rooms ----------
  const r = p => [p[0], ROOF, p[1]];
  cuad(r(H), r(A), r(B), r(C), 'concreto', COD);
  cuad(r(H), r(C), r(D), r(G), 'concreto', COD);
  cuad(r(G), r(F), r(E), r(D), 'concreto', COD);
  for (const f of [izq, fr, der, cd, de, ef, fg, gh]) {
    q(f, 0, f.L, ROOF, TOP, -0.35, 'ladrillo', BR);
    hor(f, 0, f.L, TOP, -0.35, 0, 'ladrillo', 0x9a5238);
  }
  caja(29, 45, ROOF, 33.6, 18, 27, 'ladrillo', BR);
  caja(28.8, 45.2, 33.6, 33.8, 17.8, 27.2, 'concreto', CO);
  caja(18, 23, ROOF, 32.7, 23, 27, 'metal', 0x9a9d9e);
  caja(50, 55, ROOF, 32.7, 23, 27, 'metal', 0x9a9d9e);
}
