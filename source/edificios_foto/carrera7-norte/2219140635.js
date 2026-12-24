export const medidas = { ancho: 15.6, fondo: 40.2, alto: 24.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa3573d, LAD2 = 0x874431, OSC = 0x24211f, VID = 0x8b9ca1, VID2 = 0x35424e, GRIS = 0x77736d;
  const YB = 4.0, PISO = 2.75, N = 6, YT = 21.3, YR = 20.7;
  // Oblique main facade: u runs along it, w goes inwards
  const F = (u, w) => [u * 0.83 - w * 0.5577, u * 0.5577 + w * 0.83];

  // Quad on wall p->q, from t0 to t1 metres, offset o outwards
  function base(p, q){
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
    return { L, at: (t, o, y) => [p[0] + ux * t + uz * o, y, p[1] + uz * t - ux * o] };
  }
  function W(b, t0, t1, y0, y1, o, mat, col){
    cuad(b.at(t0, o, y0), b.at(t1, o, y0), b.at(t1, o, y1), b.at(t0, o, y1), mat, col);
  }
  function hueco(b, c, y0, y1){
    const R = -0.14, G = -0.11, m = 0.05, a = c.a, z = c.b;
    W(b, a, z, y0, y1, R, 'metal', OSC);
    cuad(b.at(a, 0, y0), b.at(z, 0, y0), b.at(z, R, y0), b.at(a, R, y0), 'ladrillo', LAD2);
    cuad(b.at(a, 0, y1), b.at(z, 0, y1), b.at(z, R, y1), b.at(a, R, y1), 'ladrillo', LAD2);
    cuad(b.at(a, 0, y0), b.at(a, R, y0), b.at(a, R, y1), b.at(a, 0, y1), 'ladrillo', LAD2);
    cuad(b.at(z, 0, y0), b.at(z, R, y0), b.at(z, R, y1), b.at(z, 0, y1), 'ladrillo', LAD2);
    const xs = [0].concat(c.div || [], [1]);
    let ys = [y0, y1];
    if (c.rail) ys = [y0, y0 + 0.42, y1];
    if (c.full) { ys = [y0]; for (let k = 1; k < N; k++) ys.push(YB + k * PISO, YB + k * PISO + 0.7); ys.push(y1); }
    for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++){
      W(b, a + (z - a) * xs[i] + m, a + (z - a) * xs[i + 1] - m, ys[j] + m, ys[j + 1] - m, G, 'vidrio', c.vid || VID);
    }
  }
  // Wall with real openings; cols = [{a,b,div,rail,s,h,full}]
  function pared(p, q, cols, yb, yt, filas){
    const b = base(p, q);
    let t = 0;
    for (const c of cols){
      if (c.a - t > 0.001) W(b, t, c.a, yb, yt, 0, 'ladrillo', LAD);
      let y = yb;
      const n = c.full ? 1 : filas;
      for (let k = 0; k < n; k++){
        const y0 = c.full ? yb + 0.4 : yb + (c.s || 1.2) + k * PISO;
        const y1 = c.full ? 20.5 : y0 + (c.h || 1.55);
        W(b, c.a, c.b, y, y0, 0, 'ladrillo', LAD);
        hueco(b, c, y0, y1);
        // dark corner posts where the glazing turns the corner
        if (c.a < 0.11) W(b, 0, c.a, y0, y1, 0.012, 'metal', OSC);
        if (b.L - c.b < 0.11) W(b, c.b, b.L, y0, y1, 0.012, 'metal', OSC);
        y = y1;
      }
      W(b, c.a, c.b, y, yt, 0, 'ladrillo', LAD);
      t = c.b;
    }
    if (b.L - t > 0.001) W(b, t, b.L, yb, yt, 0, 'ladrillo', LAD);
  }
  function prisma(pts, y0, y1, mat, col){
    for (let i = 0; i < pts.length; i++){
      const p = pts[i], q = pts[(i + 1) % pts.length];
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
    }
  }
  // Mitred outward offset of a closed polygon
  function desfase(pts, d){
    const n = pts.length, r = [];
    for (let i = 0; i < n; i++){
      const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n];
      const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
      const n1 = [(b[1] - a[1]) / l1, -(b[0] - a[0]) / l1], n2 = [(c[1] - b[1]) / l2, -(c[0] - b[0]) / l2];
      const k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
      r.push([b[0] + (n1[0] + n2[0]) * k, b[1] + (n1[1] + n2[1]) * k]);
    }
    return r;
  }
  function anillo(a, b, y, mat, col){
    for (let i = 0; i < a.length; i++){
      const j = (i + 1) % a.length;
      cuad([a[i][0], y, a[i][1]], [a[j][0], y, a[j][1]], [b[j][0], y, b[j][1]], [b[i][0], y, b[i][1]], mat, col);
    }
  }

  // ---------- Upper body outline, with the openings of each wall ----------
  const ch = { s: 1.5, h: 1.05 };
  const v = (a, b, div) => ({ a, b, div, s: ch.s, h: ch.h, vid: 0x74838a });
  const S = [
    [[0.15, 1.75], []],
    [[2.1, 1.85], [{ a: 0.45, b: 1.05 }]],
    [F(3.9, 0.15), [{ a: 0.08, b: 3.1, div: [0.24] }]],
    [F(7.2, 0.15), []],
    [F(7.4, 0.75), [{ a: 0.15, b: 1.45, div: [0.7] }]],
    [F(9.0, 0.75), [{ a: 0.6, b: 1.0, rail: true }]],
    [F(9.9, 0.15), [{ a: 0.06, b: 4.54, div: [0.38, 0.5, 0.62], rail: true }]],
    [F(14.5, 0.15), [{ a: 0.06, b: 0.75, rail: true }]],
    [[12.45, 9.0], []],
    [[12.45, 9.5], [{ a: 0.15, b: 0.65, rail: true }]],
    [[12.95, 10.0], [{ a: 0.05, b: 2.15, div: [0.28, 0.5, 0.72], rail: true }]],
    [[12.95, 12.2], [{ a: 0.05, b: 0.55, rail: true }]],
    [[12.45, 12.7], []],
    [[12.45, 13.0], [{ a: 0.12, b: 0.59, rail: true }]],
    [[12.95, 13.4], [{ a: 0.05, b: 2.15, div: [0.33, 0.66], rail: true }]],
    [[12.95, 15.8], [v(0.5, 1.4, [0.5]), v(2.25, 3.25, [0.35, 0.68])]],
    [[13.9, 19.2], [v(0.15, 0.6), v(1.2, 1.65), v(2.0, 2.65, [0.5])]],
    [[14.4, 22.0], []],
    [[15.35, 22.6], [{ a: 0.2, b: 1.5, full: true, vid: VID2 }]],
    [[15.35, 24.3], [{ a: 2.55, b: 2.9, full: true, vid: 0x66737a }]],
    [[12.55, 26.2], [v(0.5, 0.95), v(2.2, 3.2, [0.5]), v(5.0, 5.75, [0.5])]],
    [[12.55, 33.1], []],
    [[12.85, 33.6], [{ a: 0.2, b: 2.8, div: [0.33, 0.66], rail: true }]],
    [[12.85, 36.6], []],
    [[12.55, 37.0], []],
    [[12.55, 38.4], []],
    [[11.8, 39.42], [v(1.5, 3.0, [0.5]), v(4.5, 5.5, [0.5]), v(7.5, 8.5, [0.5]), v(10.0, 11.5, [0.5])]],
    [[0.15, 33.6], [v(3, 4.2, [0.5]), v(8, 9, [0.5]), v(13, 14.2, [0.5]), v(18, 19, [0.5]), v(23, 24.2, [0.5])]]
  ];
  const P = S.map(s => s[0]);
  for (let i = 0; i < S.length; i++) pared(P[i], P[(i + 1) % P.length], S[i][1], YB, YT, N);

  // ---------- Roof and soffit ----------
  const izq = z => z <= 33.6 ? 0.14 : 0.14 + (z - 33.6) * 2;
  function losa(y, col){
    for (let i = 0; i < P.length - 2; i++){
      const a = P[i], b = P[i + 1];
      if (b[1] - a[1] < 0.02) continue;
      cuad([izq(a[1]), y, a[1]], [a[0], y, a[1]], [b[0], y, b[1]], [izq(b[1]), y, b[1]], 'concreto', col);
    }
  }
  losa(YR, GRIS);
  losa(YB, 0x8f887c);
  // Parapet with projecting brick coping
  const ext = desfase(P, 0.1), inte = desfase(P, -0.2);
  prisma(ext, 20.98, YT, 'ladrillo', LAD2);
  anillo(ext, P, 20.98, 'ladrillo', LAD2);
  anillo(ext, inte, YT, 'ladrillo', LAD2);
  prisma(inte, YR, YT, 'ladrillo', LAD);

  // ---------- Stair / lift tower head ----------
  const T = [[11.5, 22.0], [14.4, 22.0], [15.35, 22.6], [15.35, 24.3], [12.7, 26.1], [11.5, 26.1]];
  prisma(T, 20.95, 23.5, 'ladrillo', LAD);
  caja(11.52, 12.3, YR, 21.4, 22.02, 26.08, 'ladrillo', LAD);
  const TE = desfase(T, 0.09);
  prisma(TE, 23.2, 23.5, 'ladrillo', LAD2);
  anillo(TE, T, 23.2, 'ladrillo', LAD2);
  cuad([TE[0][0], 23.5, TE[0][1]], [TE[1][0], 23.5, TE[1][1]], [TE[4][0], 23.5, TE[4][1]], [TE[5][0], 23.5, TE[5][1]], 'concreto', GRIS);
  cuad([TE[1][0], 23.5, TE[1][1]], [TE[2][0], 23.5, TE[2][1]], [TE[3][0], 23.5, TE[3][1]], [TE[4][0], 23.5, TE[4][1]], 'concreto', GRIS);
  // Round window
  function disco(r, x, mat, col){
    const cy = 22.35, cz = 23.45, n = 12;
    for (let i = 0; i < n / 2; i++){
      const a = -Math.PI / 2 + Math.PI * i / (n / 2), b = -Math.PI / 2 + Math.PI * (i + 1) / (n / 2);
      const ca = Math.max(0.01, Math.cos(a)) * r, cb = Math.max(0.01, Math.cos(b)) * r;
      cuad([x, cy + r * Math.sin(a), cz - ca], [x, cy + r * Math.sin(a), cz + ca],
           [x, cy + r * Math.sin(b), cz + cb], [x, cy + r * Math.sin(b), cz - cb], mat, col);
    }
  }
  disco(0.5, 15.37, 'ladrillo', LAD2);
  disco(0.39, 15.39, 'vidrio', VID2);
  // Antenna
  caja(13.0, 13.05, 23.48, 24.7, 24.6, 24.65, 'metal', 0x8a8a8a);
  caja(12.99, 13.06, 24.4, 24.44, 24.0, 25.2, 'metal', 0x8a8a8a);
  caja(12.99, 13.06, 24.1, 24.14, 24.2, 25.0, 'metal', 0x8a8a8a);

  // ---------- Brick relief arch around the small windows ----------
  const rb = base([13.9, 19.2], [14.4, 22.0]);
  const am = 0.93, ar = 0.83, ay = 17.0;
  W(rb, am - ar - 0.06, am - ar + 0.04, YB, ay, 0.05, 'ladrillo', LAD2);
  W(rb, am + ar - 0.04, am + ar + 0.06, YB, ay, 0.05, 'ladrillo', LAD2);
  for (let i = 0; i < 8; i++){
    const a = Math.PI * i / 8, b = Math.PI * (i + 1) / 8, r0 = ar - 0.04, r1 = ar + 0.06;
    const pt = (r, g) => rb.at(am - r * Math.cos(g), 0.05, ay + r * Math.sin(g));
    cuad(pt(r0, a), pt(r1, a), pt(r1, b), pt(r0, b), 'ladrillo', LAD2);
  }

  // ---------- Rainwater pipes ----------
  function tubo(x, z, y0, y1){
    caja(x - 0.05, x + 0.05, y0, y1, z - 0.05, z + 0.05, 'metal', 0x4a2a22);
  }
  const t1 = F(7.47, 0.7), t2 = F(8.95, 0.7);
  tubo(t1[0], t1[1], YB, 20.98);
  tubo(t2[0], t2[1], YB, 20.98);
  tubo(1.1, 1.77, YB, 20.98);
  tubo(12.47, 12.85, YB, 20.98);

  // ---------- Ground floor: enclosed part set back behind the parking porch ----------
  const reja = (a, b) => ({ a, b, s: 0.7, h: 1.5, vid: 0x1f2325, div: [0.2, 0.4, 0.6, 0.8] });
  const g0 = [0.15, 5.7], g1 = [12.45, 13.8];
  pared(g0, g1, [
    reja(1.2, 5.4),
    { a: 6.2, b: 7.3, s: 0.1, h: 2.3, div: [0.5], vid: VID2 },
    reja(8.2, 12.6)
  ], 0, YB, 1);
  const gb = base(g0, g1);
  for (const [a, b] of [[2.6, 4.6], [5.5, 6.0], [9.8, 10.8]]){
    W(gb, a, b, 2.55, 3.6, 0.02, 'metal', OSC);
    W(gb, a + 0.06, (a + b) / 2 - 0.02, 2.61, 3.54, 0.04, 'vidrio', VID);
    W(gb, (a + b) / 2 + 0.02, b - 0.06, 2.61, 3.54, 0.04, 'vidrio', VID);
  }
  // bars of the porch grilles
  for (const [a, b] of [[1.2, 5.4], [8.2, 12.6]]){
    for (let k = 0; k <= 14; k++){
      const t = a + (b - a) * k / 14;
      W(gb, t - 0.02, t + 0.02, 0.7, 2.2, 0.01, 'metal', 0x111111);
    }
    W(gb, a, b, 1.42, 1.48, 0.015, 'metal', 0x111111);
  }
  const GP = [g1, [12.45, 15.7]].concat(P.slice(15), [g0]);
  for (let i = 0; i < GP.length - 1; i++){
    const L = Math.hypot(GP[i + 1][0] - GP[i][0], GP[i + 1][1] - GP[i][1]);
    let c = [];
    if (L > 6) for (let t = 1.5; t + 1.2 < L; t += 4.5) c.push({ a: t, b: t + 1.1, s: 1.6, h: 1.1, div: [0.5], vid: 0x74838a });
    pared(GP[i], GP[i + 1], c, 0, YB, 1);
  }
  // side wall between the corner pier and the enclosed ground floor
  caja(12.2, 12.45, 0, YB, 9.6, 13.85, 'ladrillo', LAD);
  // porch paving
  cuad([0.2, 0.03, 1.9], [11.9, 0.03, 9.1], [12.4, 0.03, 13.75], [0.2, 0.03, 5.65], 'concreto', 0x85807a);

  // ---------- Piers and arches ----------
  const w0 = 0.75, w1 = 1.45;
  const pilar = (a, b, e, y0, y1, col) =>
    prisma([F(a - e, w0 - e), F(b + e, w0 - e), F(b + e, w1 + e), F(a - e, w1 + e)], y0, y1, 'ladrillo', col);
  const pil = [[1.9, 2.9], [7.8, 8.8], [13.5, 14.5]];
  for (const [a, b] of pil){
    pilar(a, b, 0, 0, YB, LAD);
    pilar(a, b, 0.08, 2.4, 2.7, LAD2);
    for (const y of [2.4, 2.7]){
      const c = [F(a - 0.08, w0 - 0.08), F(b + 0.08, w0 - 0.08), F(b + 0.08, w1 + 0.08), F(a - 0.08, w1 + 0.08)];
      cuad([c[0][0], y, c[0][1]], [c[1][0], y, c[1][1]], [c[2][0], y, c[2][1]], [c[3][0], y, c[3][1]], 'ladrillo', LAD2);
    }
  }
  const fb = base(F(0, w0), F(10, w0));
  const gr = w1 - w0;
  for (const [a, b] of [[2.9, 7.8], [8.8, 13.5]]){
    const m = (a + b) / 2, r = (b - a) / 2, n = 14;
    const pt = (g, e) => [m - (r + e) * Math.cos(g), 2.7 + (1.05 + e) * Math.sin(g)];
    for (let i = 0; i < n; i++){
      const g = Math.PI * i / n, h = Math.PI * (i + 1) / n;
      const p = pt(g, 0), q = pt(h, 0), p2 = pt(g, 0.22), q2 = pt(h, 0.22);
      for (const o of [0, -gr])
        cuad(fb.at(p[0], o, p[1]), fb.at(q[0], o, q[1]), fb.at(q[0], o, YB), fb.at(p[0], o, YB), 'ladrillo', LAD);
      cuad(fb.at(p[0], 0.03, p[1]), fb.at(q[0], 0.03, q[1]), fb.at(q[0], -gr, q[1]), fb.at(p[0], -gr, p[1]), 'ladrillo', LAD2);
      cuad(fb.at(p[0], 0.03, p[1]), fb.at(q[0], 0.03, q[1]), fb.at(q2[0], 0.03, q2[1]), fb.at(p2[0], 0.03, p2[1]), 'ladrillo', LAD2);
    }
  }
  // small yellow notice on the central pier
  W(fb, 8.1, 8.5, 2.78, 3.12, 0.04, 'liso', 0xd8b83a);
  W(fb, 8.16, 8.44, 2.9, 2.94, 0.05, 'liso', 0x3a3420);
  W(fb, 8.16, 8.44, 3.0, 3.04, 0.05, 'liso', 0x3a3420);
}
