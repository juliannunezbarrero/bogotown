export const medidas = { ancho: 53, fondo: 44.6, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a6a55, CON = 0xa3a39b, CLARO = 0xb9bab4, AZUL = 0x253b70;
  const AMA = 0xb9a469, OSC = 0x2b3440, SOF = 0x6d6f70, MARCO = 0xc9c8bd;

  // ---------- oblique wall helper: p -> q, exterior on the right-hand normal ----------
  function muro(p, q, ha, hb, mat, col){
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const pt = (s, y, d) => [p[0] + ux * s + nx * d, y, p[1] + uz * s + nz * d];
    const top = s => ha + (hb - ha) * s / L;
    const placa = (s0, s1, y0, y1, d, m, c) =>
      cuad(pt(s0, y0, d), pt(s1, y0, d), pt(s1, y1, d), pt(s0, y1, d), m, c);
    const bloque = (s0, s1, y0, ya, yb, d, m, c) => {
      cuad(pt(s0, y0, d), pt(s1, y0, d), pt(s1, yb, d), pt(s0, ya, d), m, c);
      cuad(pt(s0, y0, 0), pt(s0, y0, d), pt(s0, ya, d), pt(s0, ya, 0), m, c);
      cuad(pt(s1, y0, 0), pt(s1, y0, d), pt(s1, yb, d), pt(s1, yb, 0), m, c);
      cuad(pt(s0, ya, 0), pt(s0, ya, d), pt(s1, yb, d), pt(s1, yb, 0), m, c);
    };
    const vent = (s0, s1, y0, y1, n, vid, mar) => {
      placa(s0, s1, y0, y1, 0.05, 'vidrio', vid);
      const g = 0.07;
      placa(s0, s1, y0 - g, y0, 0.1, 'metal', mar);
      placa(s0, s1, y1, y1 + g, 0.1, 'metal', mar);
      for (let i = 0; i <= n; i++) {
        const s = s0 + (s1 - s0) * i / n;
        placa(s - g / 2, s + g / 2, y0, y1, 0.1, 'metal', mar);
      }
    };
    cuad(pt(0, 0, 0), pt(L, 0, 0), pt(L, hb, 0), pt(0, ha, 0), mat, col);
    return { L, pt, top, placa, bloque, vent };
  }

  // ---------- main octagonal hall ----------
  // eave vertices: x, z, height
  const V = [
    [12.8, 0.3, 6], [39.1, 2.2, 6], [52.9, 17.5, 8.95], [52.9, 22.9, 10], [52.8, 28.3, 8.85],
    [36.5, 41.6, 6], [10, 40.9, 6], [0, 25.8, 6], [3.1, 9.2, 6]
  ];
  const N = V.length, D = 0.7;
  const nor = i => {
    const a = V[i], b = V[(i + 1) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l];
  };
  const I = V.map((v, i) => {
    const a = nor((i + N - 1) % N), b = nor(i), k = D / (1 + a[0] * b[0] + a[1] * b[1]);
    return [v[0] - (a[0] + b[0]) * k, v[1] - (a[1] + b[1]) * k];
  });
  const M = [];
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, a = V[i], b = V[j];
    M.push(muro(I[i], I[j], a[2] - 0.02, b[2] - 0.02, 'ladrillo', LAD));
    // blue fascia and soffit
    cuad([a[0], a[2] - 0.34, a[1]], [b[0], b[2] - 0.34, b[1]], [b[0], b[2] + 0.03, b[1]], [a[0], a[2] + 0.03, a[1]], 'metal', AZUL);
    cuad([a[0], a[2] - 0.34, a[1]], [b[0], b[2] - 0.34, b[1]], [I[j][0], b[2] - 0.34, I[j][1]], [I[i][0], a[2] - 0.34, I[i][1]], 'liso', SOF);
  }
  caja(12, 38, 0, 5.6, 6, 38, 'concreto', CON);

  // bays: brick panel, yellowish clerestory above, low windows at the base
  function tramos(w, bays, frontal) {
    const pw = 1.3, e = 0.6;
    w.placa(0, w.L, 0, 1.15, 0.03, 'concreto', CLARO);
    w.placa(0, w.L, 5.45, 5.72, 0.04, 'concreto', CON);
    w.placa(0, w.L, 3.72, 3.86, 0.08, 'concreto', CLARO);
    w.bloque(0, e, 0, 5.7, 5.7, 0.2, 'concreto', CLARO);
    w.bloque(w.L - e, w.L, 0, 5.7, 5.7, 0.2, 'concreto', CLARO);
    const bw = (w.L - 2 * e - pw * (bays - 1)) / bays;
    for (let b = 0; b < bays; b++) {
      const s0 = e + b * (bw + pw), s1 = s0 + bw;
      if (b < bays - 1) w.bloque(s1, s1 + pw, 0, 5.7, 5.7, 0.14, 'concreto', CON);
      const n = Math.max(3, Math.round(bw / 1.2));
      for (let k = 0; k < n; k++) {
        const a = s0 + bw * k / n + 0.03, c = s0 + bw * (k + 1) / n - 0.03;
        if (frontal) {
          const A = w.pt(a, 0, 0.04), C = w.pt(c, 0, 0.04);
          ventana('frente', A[0], C[0], 3.88, 5.45, Math.min(A[2], C[2]), { vidrio: AMA, marco: MARCO, grosor: 0.06, saliente: 0.05 });
          ventana('frente', A[0] + 0.05, C[0] - 0.05, 0.3, 0.98, Math.min(A[2], C[2]), { vidrio: OSC, marco: MARCO, grosor: 0.07, saliente: 0.05 });
        }
      }
      if (!frontal) {
        w.vent(s0 + 0.05, s1 - 0.05, 3.93, 5.38, n, AMA, MARCO);
        w.vent(s0 + 0.15, s1 - 0.15, 0.35, 0.95, n, OSC, MARCO);
      }
      // slim blue downpipe in the middle of the bay
      const m = (s0 + s1) / 2;
      w.bloque(m - 0.06, m + 0.06, 0, 5.68, 5.68, 0.16, 'metal', AZUL);
    }
  }
  tramos(M[0], 3, true);
  tramos(M[5], 3, false);
  tramos(M[6], 2, false);
  tramos(M[7], 2, false);
  tramos(M[8], 2, false);

  // diagonal wall towards the front right wing: porch entrance below
  const d1 = M[1];
  d1.bloque(0, 0.8, 0, 5.75, 5.85, 0.3, 'concreto', CLARO);
  d1.placa(0.8, 7, 0, 0.5, 0.03, 'concreto', CON);
  d1.vent(2.2, 4.6, 0.05, 2.5, 3, OSC, AZUL);
  d1.vent(5.1, 6.4, 1.1, 2.5, 2, OSC, AZUL);
  const lw = d1.L;
  d1.bloque(lw - 0.6, lw, 0, d1.top(lw - 0.6) - 0.35, d1.top(lw) - 0.35, 0.2, 'concreto', CLARO);
  const d2 = M[4];
  d2.bloque(0, 0.6, 0, d2.top(0) - 0.35, d2.top(0.6) - 0.35, 0.2, 'concreto', CLARO);

  // right gable end
  const g1 = M[2], g2 = M[3];
  g1.placa(0, g1.L, 0, 0.6, 0.03, 'concreto', CON);
  g2.placa(0, g2.L, 0, 0.6, 0.03, 'concreto', CON);
  g1.bloque(0, 0.6, 0, g1.top(0) - 0.35, g1.top(0.6) - 0.35, 0.2, 'concreto', CLARO);
  g2.bloque(g2.L - 0.6, g2.L, 0, g2.top(g2.L - 0.6) - 0.35, g2.top(g2.L) - 0.35, 0.2, 'concreto', CLARO);
  g1.vent(1.3, 4.3, 3.2, 4.6, 4, OSC, AZUL);
  g1.vent(1.3, 4.3, 0.7, 1.4, 4, OSC, MARCO);
  g2.vent(0.9, 3.7, 0.05, 2.6, 4, OSC, AZUL);
  g2.vent(0.9, 3.7, 3.2, 4.6, 4, OSC, AZUL);
  g2.bloque(0.6, 4, 2.72, 2.92, 2.92, 0.6, 'concreto', CLARO);

  // ---------- roofs, sheet by sheet ----------
  function cubierta(a, b, c, d, nx, ny, claras) {
    const P = (u, v) => [0, 1, 2].map(k =>
      (a[k] * (1 - u) + b[k] * u) * (1 - v) + (d[k] * (1 - u) + c[k] * u) * v);
    const tonos = [0x9b9e9e, 0xa4a7a6, 0x959898, 0xa9aba9, 0x9fa1a0];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      let col = tonos[(i * 7 + j * 3 + ((i * j) % 4)) % 5];
      if (claras && (j === ny - 2 || j === ny - 5) && (i + j) % 3 !== 0) col = 0xd2d6d6;
      else if (claras && j === ny - 3 && i % 4 === 1) col = 0x7c8080;
      cuad(P(i / nx, j / ny), P((i + 1) / nx, j / ny), P((i + 1) / nx, (j + 1) / ny), P(i / nx, (j + 1) / ny), 'metal', col);
    }
  }
  const v3 = i => [V[i][0], V[i][2], V[i][1]];
  const yT = 9.44;
  const TA = [14.5, yT, 21.5], TB = [16.5, yT, 20], TC = [39.1, yT, 20];
  const TE = [14.5, yT, 24], TF = [16.5, yT, 25.8], TG = [38.7, yT, 25.8], NN = [39.1, 10, 22.9];
  cubierta(v3(0), v3(1), TC, TB, 26, 11, true);
  cubierta(v3(1), v3(2), v3(3), NN, 12, 8, false);
  cubierta(v3(4), v3(5), NN, v3(3), 10, 6, false);
  cubierta(v3(5), v3(6), TF, TG, 18, 8, true);
  cubierta(v3(6), v3(7), TE, TF, 9, 8, false);
  cubierta(v3(7), v3(8), TA, TE, 9, 8, false);
  cubierta(v3(8), v3(0), TB, TA, 9, 8, false);

  // raised ridge cap with its small end gables
  caja(14.4, 39.3, 9.3, 9.78, 19.9, 25.9, 'liso', 0x7d8080);
  inclinado(14.0, 39.4, 9.74, 19.6, 10.6, 22.9, 'metal', 0xa6a9a8);
  inclinado(14.0, 39.4, 9.74, 26.2, 10.6, 22.9, 'metal', 0x9b9e9e);
  for (const x of [14.4, 39.3])
    cuad([x, 9.74, 19.9], [x, 9.74, 25.9], [x, 10.57, 22.95], [x, 10.57, 22.85], 'liso', 0x6b6e70);
  for (let i = 0; i < 8; i++) {
    const x = 16 + i * 2.9;
    cuad([x, 9.97, 20.3], [x + 1.3, 9.97, 20.3], [x + 1.3, 10.36, 21.8], [x, 10.36, 21.8], 'metal', 0xd2d6d6);
  }
  caja(14.0, 39.4, 10.54, 10.66, 22.75, 23.05, 'metal', 0x8b8e8e);
  // ridge of the right-hand section
  caja(39.3, 52.9, 9.93, 10.06, 22.75, 23.05, 'metal', 0x8b8e8e);

  // ---------- front right wing (single slope rising to the right) ----------
  const yw = x => 4.7 + (x - 39.1) * 0.169;
  const R = [[38.8, 2.9], [51.5, 0], [52.6, 9.2], [48.1, 13.2]].map(p => [p[0], yw(p[0]), p[1]]);
  cubierta(R[0], R[1], R[2], R[3], 10, 6, false);
  const W = [[43.5, 8.1], [43.5, 2.08], [50.9, 0.6], [51.95, 8.95], [48.1, 13.17]];
  for (let i = 0; i < 3; i++) {
    const a = R[i], b = R[i + 1];
    cuad([a[0], a[1] - 0.32, a[2]], [b[0], b[1] - 0.32, b[2]], [b[0], b[1] + 0.03, b[2]], [a[0], a[1] + 0.03, a[2]], 'metal', AZUL);
  }
  cuad(...R.map(p => [p[0], p[1] - 0.12, p[2]]), 'liso', SOF);
  const w = [];
  for (let i = 0; i < 4; i++)
    w.push(muro(W[i], W[i + 1], yw(W[i][0]) - 0.08, yw(W[i + 1][0]) - 0.08, 'ladrillo', LAD));
  // porch side
  w[0].placa(0, w[0].L, 0, 0.5, 0.03, 'concreto', CON);
  w[0].vent(2.2, 4.4, 1.1, 2.5, 3, OSC, AZUL);
  // front: concrete surround, barred window, basement window, brick end bay
  const f = w[1], fe = 5.5;
  f.bloque(0, 1.1, 0, f.top(0), f.top(1.1), 0.18, 'concreto', CLARO);
  cuad(f.pt(1.1, 4.65, 0.05), f.pt(fe, 4.65, 0.05), f.pt(fe, f.top(fe), 0.05), f.pt(1.1, f.top(1.1), 0.05), 'concreto', CON);
  f.placa(1.1, 2.7, 1.35, 4.65, 0.05, 'concreto', CON);
  f.placa(1.1, f.L, 0, 0.4, 0.04, 'concreto', CON);
  f.vent(2.85, 5.2, 3.15, 4.5, 3, OSC, AZUL);
  for (let i = 1; i < 14; i++) {
    const s = 2.85 + i * 2.35 / 14;
    f.placa(s - 0.018, s + 0.018, 3.15, 4.5, 0.13, 'metal', AZUL);
  }
  f.vent(1.5, 5.2, 0.5, 1.25, 5, OSC, AZUL);
  f.bloque(fe - 0.15, fe + 0.25, 0, f.top(fe - 0.15), f.top(fe + 0.25), 0.16, 'concreto', CLARO);
  // street side of the wing
  const r = w[2];
  r.placa(0, r.L, 0, 0.4, 0.04, 'concreto', CON);
  r.placa(0, r.L, 5.7, 5.9, 0.05, 'concreto', CON);
  r.vent(3.0, 5.4, 3.15, 4.5, 3, OSC, AZUL);
  r.vent(3.0, 5.4, 0.5, 1.25, 3, OSC, AZUL);
  r.bloque(6.0, 6.4, 0, 6.6, 6.6, 0.14, 'concreto', CLARO);
  w[3].placa(0, w[3].L, 0, 0.4, 0.04, 'concreto', CON);
  // porch post
  caja(39.5, 39.8, 0, yw(39.5) - 0.1, 2.95, 3.25, 'concreto', CLARO);

  // ---------- rear right wing ----------
  const yr = x => 4.7 + (x - 36.5) * 0.095;
  const S = [[47.1, 32.0], [51.3, 36.8], [48.3, 44.6], [36.3, 41.0]].map(p => [p[0], yr(p[0]), p[1]]);
  cubierta(S[0], S[1], S[2], S[3], 6, 9, false);
  cuad(...S.map(p => [p[0], p[1] - 0.12, p[2]]), 'liso', SOF);
  for (let i = 0; i < 3; i++) {
    const a = S[i], b = S[i + 1];
    cuad([a[0], a[1] - 0.32, a[2]], [b[0], b[1] - 0.32, b[2]], [b[0], b[1] + 0.03, b[2]], [a[0], a[1] + 0.03, a[2]], 'metal', AZUL);
  }
  const T = [[47.0, 32.4], [50.6, 36.9], [47.9, 43.85], [36.6, 40.75]];
  for (let i = 0; i < 3; i++) {
    const q = muro(T[i], T[i + 1], yr(T[i][0]) - 0.08, yr(T[i + 1][0]) - 0.08, 'ladrillo', LAD);
    q.placa(0, q.L, 0, 0.4, 0.04, 'concreto', CON);
    q.bloque(q.L - 0.5, q.L, 0, q.top(q.L - 0.5), q.top(q.L), 0.12, 'concreto', CLARO);
    if (i > 0) {
      const n = i === 1 ? 2 : 3, m = (q.L - 1.2) / n;
      for (let k = 0; k < n; k++) {
        q.vent(0.6 + k * m + 0.3, 0.6 + (k + 1) * m - 0.4, 3.0, 4.1, 3, OSC, AZUL);
        q.vent(0.6 + k * m + 0.3, 0.6 + (k + 1) * m - 0.4, 0.5, 1.2, 3, OSC, AZUL);
      }
    }
  }
}
