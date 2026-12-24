export const medidas = { ancho: 21.1, fondo: 20.1, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const YB = 3.9, YT = 6.5, YR = 6.1;
  const PLATA = [0xb6babf, 0xb1b5bb, 0xbabec2, 0xb4b8bc];
  const PIEDRA = [0x38373b, 0x3d3c40, 0x343337, 0x414045, 0x39383d];
  const JUNTA = 0x4d5054, JPIEDRA = 0x29282b, ALU = 0xc3c6c6, VID = 0x35504d;
  const MADERA = 0x7a5138, MADERA2 = 0x5f3e2c, ROJO = 0xb3202a, BEIGE = 0xc9c3b6;

  // ---- wall frame: s along the wall, y up, o outward ----
  const W = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, pt: (s, y, o) => [P[0] + ux * s + uz * o, y, P[1] + uz * s - ux * o] };
  };
  const poly = (w, q, o, m, c) =>
    cuad(w.pt(q[0][0], q[0][1], o), w.pt(q[1][0], q[1][1], o), w.pt(q[2][0], q[2][1], o), w.pt(q[3][0], q[3][1], o), m, c);
  const rect = (w, s0, s1, y0, y1, o, m, c) => poly(w, [[s0, y0], [s1, y0], [s1, y1], [s0, y1]], o, m, c);
  const ext = (w, q, o0, o1, m, c) => {
    poly(w, q, o1, m, c);
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad(w.pt(a[0], a[1], o0), w.pt(b[0], b[1], o0), w.pt(b[0], b[1], o1), w.pt(a[0], a[1], o1), m, c);
    }
  };
  const bloque = (w, s0, s1, y0, y1, o0, o1, m, c) => {
    const q = [[s0, y0], [s1, y0], [s1, y1], [s0, y1]];
    ext(w, q, o0, o1, m, c);
    poly(w, q, o0, m, c);
  };
  const trazo = (w, s1, y1, s2, y2, g, o0, o1, m, c) => {
    const ds = s2 - s1, dy = y2 - y1, l = Math.sqrt(ds * ds + dy * dy);
    const a = -dy / l * g / 2, b = ds / l * g / 2;
    ext(w, [[s1 - a, y1 - b], [s2 - a, y2 - b], [s2 + a, y2 + b], [s1 + a, y1 + b]], o0, o1, m, c);
  };
  const losas = (w, s0, s1, y0, y1, o) => {
    const n = Math.max(1, Math.round((s1 - s0) / 0.58)), k = Math.max(1, Math.round((y1 - y0) / 0.36));
    const a = (s1 - s0) / n, h = (y1 - y0) / k, g = 0.006;
    rect(w, s0, s1, y0, y1, o - 0.02, 'liso', JPIEDRA);
    for (let i = 0; i < n; i++) for (let j = 0; j < k; j++)
      rect(w, s0 + i * a + g, s0 + (i + 1) * a - g, y0 + j * h + g, y0 + (j + 1) * h - g, o, 'liso', PIEDRA[(i * 7 + j * 3 + i * j) % 5]);
  };
  const paneles = (w, cols) => {
    bloque(w, 0, w.L, YB, YT, -0.25, -0.03, 'liso', JUNTA);
    cuad(w.pt(0, YT, -0.25), w.pt(w.L, YT, -0.25), w.pt(w.L, YT, 0), w.pt(0, YT, 0), 'metal', 0xa9adb1);
    const filas = [YB, 5.0, 6.1, YT], g = 0.013;
    for (let i = 0; i < cols.length - 1; i++) for (let j = 0; j < 3; j++)
      rect(w, cols[i] + g, cols[i + 1] - g, filas[j] + g, filas[j + 1] - (j === 2 ? 0 : g), 0, 'liso', PLATA[(i * 3 + j) % 4]);
  };
  const reparte = (L, n) => { const r = []; for (let i = 0; i <= n; i++) r.push(L * i / n); return r; };
  const vidriera = (w, s0, s1, y0, y1, nx, o, g, vid, marco) => {
    rect(w, s0, s1, y0, y1, o, 'vidrio', vid);
    bloque(w, s0, s1, y0, y0 + g, o - 0.02, o + 0.06, 'metal', marco);
    bloque(w, s0, s1, y1 - g, y1, o - 0.02, o + 0.06, 'metal', marco);
    for (let i = 0; i <= nx; i++) {
      const c = s0 + g / 2 + (s1 - s0 - g) * i / nx;
      bloque(w, c - g / 2, c + g / 2, y0, y1, o - 0.02, o + 0.06, 'metal', marco);
    }
  };
  // little Davivienda house
  const casita = (w, s, y, a, o) => {
    const q = (p) => p.map(v => [s + v[0] * a, y + v[1] * a]);
    const e = 0.09;
    ext(w, q([[0.08, -0.03], [0.92, -0.03], [1.03, 0.2], [-0.03, 0.2]]), o, o + e, 'liso', 0x3a2020);
    ext(w, q([[-0.03, 0.2], [1.03, 0.2], [0.96, 0.55], [0.04, 0.55]]), o, o + e, 'liso', 0x3a2020);
    ext(w, q([[0.76, 0.55], [0.92, 0.55], [0.92, 0.93], [0.76, 0.93]]), o, o + e, 'liso', 0xa8322c);
    ext(w, q([[-0.04, 0.47], [1.04, 0.47], [0.74, 0.91], [0.26, 0.91]]), o, o + e + 0.02, 'liso', 0x4a2a1c);
    poly(w, q([[0.1, 0], [0.9, 0], [1, 0.2], [0, 0.2]]), o + e + 0.012, 'liso', 0xc93038);
    poly(w, q([[0, 0.2], [1, 0.2], [0.93, 0.5], [0.07, 0.5]]), o + e + 0.012, 'liso', 0xc93038);
    poly(w, q([[0, 0.5], [1, 0.5], [0.72, 0.88], [0.28, 0.88]]), o + e + 0.035, 'liso', 0xe8792f);
    poly(w, q([[0.37, 0.03], [0.63, 0.03], [0.63, 0.3], [0.37, 0.3]]), o + e + 0.025, 'liso', 0xf0b429);
    poly(w, q([[0.37, 0.3], [0.63, 0.3], [0.56, 0.42], [0.44, 0.42]]), o + e + 0.025, 'liso', 0xf0b429);
    for (const c of [0.2, 0.8]) {
      poly(w, q([[c - 0.11, 0.24], [c + 0.11, 0.24], [c + 0.03, 0.42], [c - 0.03, 0.42]]), o + e + 0.025, 'liso', 0x2b3f86);
      poly(w, q([[c - 0.05, 0.26], [c + 0.05, 0.26], [c + 0.02, 0.35], [c - 0.02, 0.35]]), o + e + 0.035, 'liso', 0xf0b429);
    }
    for (const c of [0.28, 0.72])
      poly(w, q([[c - 0.1, 0], [c + 0.1, 0], [c + 0.07, 0.1], [c - 0.07, 0.1]]), o + e + 0.03, 'liso', 0x3f6fb5);
  };

  // ---- plan ----
  const P0 = [2.3, 0], A = [14.1, 0], A2 = [13.634, 0.77], B2 = [20.234, 4.77], B = [20.7, 4.0], C = [21.1, 15.8],
    D = [17.5, 15.9], E = [17.4, 15.0], F = [13.1, 11.4], G = [5.2, 20.1], H = [0, 15.6], I = [7.6, 6.9],
    J = [5.1, 4.8], K = [4.7, 5.5], L = [2.2, 4.0];

  // solid cores
  caja(5.2, 13.2, 0, 6.05, 1.2, 4.7, 'concreto', 0x77787a);
  caja(14, 20, 0, 6.05, 5.2, 11, 'concreto', 0x77787a);
  caja(5.2, 9, 0, 6.05, 10.5, 14, 'concreto', 0x77787a);

  // flat roof
  const S = [2.28, 0.77];
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  for (const q of [[P0, A, A2, S], [S, J, K, L], [S, A2, I, J], [I, F, G, H], [I, A2, F, mid(I, F)],
    [A2, B2, E, F], [B2, B, C, E], [C, D, E, mid(C, E)]])
    cuad([q[0][0], YR, q[0][1]], [q[1][0], YR, q[1][1]], [q[2][0], YR, q[2][1]], [q[3][0], YR, q[3][1]], 'concreto', 0x8b8a86);

  // ---- main facade ----
  const f = W(P0, A);
  const xs = x => x - 2.3;
  losas(f, 0, xs(7.05), 0, YB, -0.04);
  losas(f, xs(7.05), xs(11), 2.6, YB, -0.04);
  losas(f, xs(11), f.L, 0, 1.3, -0.04);
  rect(f, xs(11), f.L, 1.3, YB, -0.07, 'liso', 0x2c2c2f);
  const cf = [0];
  for (let i = 0; i < 10; i++) cf.push(0.75 + i * 1.12);
  cf[10] = 10.83; cf.push(f.L);
  paneles(f, cf);
  ventana('frente', 11.08, 14.02, 1.32, 3.78, 0.05, { vidrio: 0x3b5254, marco: ALU, grosor: 0.08, saliente: 0.05 });
  bloque(f, xs(11.08), xs(14.02), 1.5, 1.56, -0.05, 0.03, 'metal', 0xd6d8d6);
  // small window and plate
  bloque(f, 0.93, 1.42, 2.07, 2.57, -0.05, -0.01, 'liso', 0x1d1d20);
  ventana('frente', 3.45, 3.7, 2.1, 2.54, 0.005, { vidrio: 0x5a6466, marco: 0xb9bbb8, grosor: 0.035, saliente: 0.03 });
  bloque(f, 2.1, 2.5, 3.3, 3.55, -0.05, -0.01, 'metal', 0xa9abae);

  // recessed side entrance
  ventana('frente', 7.05, 7.75, 0.15, 2.6, 0.12, { vidrio: 0xa7aca8, marco: ALU, grosor: 0.06, saliente: 0.05 });
  cuad([7.05, 0, 0.12], [7.05, 0, 0.05], [7.05, 2.6, 0.05], [7.05, 2.6, 0.12], 'liso', PIEDRA[0]);
  const pu = W([7.75, 0.12], [9.1, 1.1]);
  rect(pu, 0, pu.L, 0, 0.15, 0, 'liso', 0x8d897f);
  vidriera(pu, 0, pu.L, 0.15, 2.6, 2, 0, 0.09, 0x5c5a58, ALU);
  rect(pu, 0.1, 0.78, 0.35, 1.2, 0.012, 'liso', 0x7c1c26);
  rect(pu, 0.1, 0.78, 1.65, 2.05, 0.012, 'liso', 0xbfc2be);
  rect(pu, 0.89, 1.57, 0.35, 2.0, 0.012, 'liso', 0xa9aca6);
  bloque(pu, 0.1, 0.24, 1.18, 1.34, 0, 0.07, 'metal', 0xd4d6d6);
  bloque(pu, 1.42, 1.56, 1.18, 1.34, 0, 0.07, 'metal', 0xd4d6d6);
  const la = W([9.1, 1.1], [11, 0.05]);
  losas(la, 0, la.L, 0, 2.6, 0);
  cuad([7.05, 0.15, 0.02], [11, 0.15, 0.02], [9.1, 0.15, 1.1], [7.75, 0.15, 0.13], 'concreto', 0xb9ac94);
  cuad([7.05, 2.6, 0.05], [11, 2.6, 0.05], [9.1, 2.6, 1.1], [7.75, 2.6, 0.13], 'liso', 0x2b2a2d);
  pano('frente', 7.05, 11, 0, 0.15, 0.02, 'concreto', 0xb0a48e);

  // 3D lettering DAVIVIENDA
  const dD = [[5, 0, 5, 0.62], [0, 1, 34, 1], [34, 1, 54, 0.68], [54, 0.68, 50, 0.25], [50, 0.25, 30, 0], [32, 0, 1, 0]];
  const dA = [[0, 0, 28, 0.93], [25, 0.95, 43, 0.95], [40, 0.93, 72, 0]];
  const dV = [[0, 1, 28, 0.05], [25, 0.04, 45, 0.04], [42, 0.05, 74, 1]];
  const dI = [[5, 0, 5, 1]];
  const dE = [[66, 1, 20, 1], [22, 1, 3, 0.55], [3, 0.55, 20, 0], [18, 0, 66, 0], [5, 0.5, 60, 0.5]];
  const dN = [[4, 0, 4, 0.97], [2, 0.95, 16, 0.95], [13, 0.97, 57, 0.04], [54, 0.05, 68, 0.05], [66, 0.03, 66, 1]];
  const texto = [[dD, 325], [dA, 384], [dV, 450], [dI, 535], [dV, 551], [dI, 631], [dE, 649], [dN, 727], [dD, 806], [dA, 888]];
  for (const [t, px] of texto) for (const k of t)
    trazo(f, 2.1 + (px + k[0] - 325) * 0.01015, 4.18 + k[1] * 0.56, 2.1 + (px + k[2] - 325) * 0.01015, 4.18 + k[3] * 0.56, 0.115, -0.02, 0.12, 'liso', ROJO);
  casita(f, 0.82, 4.12, 0.8, -0.01);

  // ---- returns of the recessed corner ----
  for (const w of [W(A, A2), W(B2, B)]) {
    rect(w, 0, w.L, 0, YB, 0, 'liso', 0x3a3b3e);
    rect(w, 0, w.L, YB, YT, 0, 'liso', PLATA[1]);
  }

  // ---- corner entrance under the timber gable ----
  const c = W(A2, B2), M = c.L / 2;
  rect(c, 0, c.L, 0, 0.6, 0, 'concreto', 0x6b6965);
  bloque(c, 0, 0.18, 0, YB, -0.1, 0.1, 'liso', 0x47494c);
  bloque(c, c.L - 0.18, c.L, 0, YB, -0.1, 0.1, 'liso', 0x47494c);
  vidriera(c, 0.18, 2.4, 0.6, 3.85, 1, 0, 0.08, VID, ALU);
  vidriera(c, 5.1, c.L - 0.18, 0.6, 3.85, 1, 0, 0.08, VID, ALU);
  vidriera(c, 2.4, 5.1, 3.0, 3.85, 1, 0.01, 0.08, 0x2b3a39, ALU);
  rect(c, 2.95, 4.55, 3.3, 3.55, 0.03, 'liso', 0x8e2028);
  vidriera(c, 2.4, 3.05, 0.6, 3.0, 1, 0.01, 0.07, VID, ALU);
  vidriera(c, 3.05, 5.1, 0.6, 3.0, 2, 0.02, 0.1, 0x55706a, 0xd2d4d2);
  for (const s of [3.93, 4.22]) bloque(c, s - 0.02, s + 0.02, 1.2, 2.2, 0.03, 0.14, 'metal', 0xe0e2e2);
  // metal band
  rect(c, 0, c.L, YB, 5.65, 0, 'liso', JUNTA);
  const bs = [0, 1.25, 2.5, 5.2, 6.45, c.L];
  for (let i = 0; i < 5; i++) if (i !== 2) {
    rect(c, bs[i] + 0.013, bs[i + 1] - 0.013, 3.92, 4.75, 0.02, 'liso', 0x85898d);
    rect(c, bs[i] + 0.013, bs[i + 1] - 0.013, 4.775, 5.62, 0.02, 'liso', 0x8c9094);
  }
  // gable wall: dark void behind the truss, green-grey panels below
  poly(c, [[0, 5.65], [M, 5.65], [M, 9.3], [0, 6.2]], 0, 'liso', 0x3b3734);
  poly(c, [[M, 5.65], [c.L, 5.65], [c.L, 6.2], [M, 9.3]], 0, 'liso', 0x3b3734);
  poly(c, [[0.35, 5.65], [M - 0.01, 5.65], [M - 0.01, 8.0], [0.35, 5.67]], 0.03, 'liso', 0x8b9a94);
  poly(c, [[M + 0.01, 5.65], [c.L - 0.35, 5.65], [c.L - 0.35, 5.67], [M + 0.01, 8.0]], 0.03, 'liso', 0x8b9a94);
  // logo panel
  bloque(c, M - 1.3, M + 1.3, 3.95, 6.55, 0, 0.14, 'liso', 0xc3c7ca);
  casita(c, M - 0.85, 4.5, 1.7, 0.13);

  // timber trusses
  const cercha = (o0, o1, col) => {
    for (const k of [-1, 1]) {
      trazo(c, M + k * 3.88, 6.1, M, 9.2, 0.28, o0, o1, 'liso', col);
      trazo(c, M + k * 3.75, 5.5, M, 8.0, 0.2, o0, o1, 'liso', col);
      bloque(c, M + k * 3.72 - 0.13, M + k * 3.72 + 0.13, 5.35, 6.3, o0, o1, 'liso', col);
      bloque(c, M + k * 1.9 - 0.07, M + k * 1.9 + 0.07, 6.7, 7.7, o0 + 0.02, o1 - 0.02, 'liso', MADERA2);
      trazo(c, M + k * 1.9, 6.8, M + k * 0.95, 8.4, 0.12, o0 + 0.02, o1 - 0.02, 'liso', MADERA2);
      trazo(c, M + k * 2.9, 6.85, M + k * 1.6, 6.95, 0.12, o0 + 0.02, o1 - 0.02, 'liso', MADERA2);
    }
    bloque(c, M - 0.13, M + 0.13, 7.9, 9.36, o0, o1, 'liso', col);
    trazo(c, M - 1.5, 7.95, M + 1.5, 7.95, 0.13, o0 + 0.02, o1 - 0.02, 'liso', MADERA2);
  };
  cercha(0.74, 0.92, MADERA);
  cercha(0.12, 0.26, MADERA2);
  // purlins joining the trusses to the wall
  for (const k of [-1, 1]) for (const t of [0.02, 0.35, 0.68]) {
    const s = M + k * 3.8 * (1 - t), y = 6.1 + 3.1 * t;
    bloque(c, s - 0.07, s + 0.07, y - 0.1, y + 0.1, -0.05, 0.85, 'liso', MADERA2);
  }
  // red gable roof running back
  const OF = 0.95, OB = -7;
  for (const k of [-1, 1]) {
    const e = M + k * 3.92;
    cuad(c.pt(e, 6.24, OF), c.pt(M, 9.38, OF), c.pt(M, 9.38, OB), c.pt(e, 6.24, OB), 'liso', 0x7f3b34);
    cuad(c.pt(e, 6.08, OF), c.pt(e, 6.24, OF), c.pt(e, 6.24, OB), c.pt(e, 6.08, OB), 'liso', MADERA2);
    for (let i = 1; i < 14; i++) {
      const o = OF + (OB - OF) * i / 14;
      cuad(c.pt(e, 6.255, o), c.pt(M, 9.395, o), c.pt(M, 9.395, o - 0.05), c.pt(e, 6.255, o - 0.05), 'liso', 0x693029);
    }
    poly(c, [[e, YR], [M, YR], [M, 9.38], [e, 6.24]], OB, 'liso', 0x8c8f91);
  }

  // entrance steps and brick planters
  for (let i = 0; i < 3; i++)
    bloque(c, 1.6, 6.0, 0, 0.6 - i * 0.2, i * 0.3, (i + 1) * 0.3, 'concreto', 0xaaa69c);
  bloque(c, 0.1, 1.6, 0, 1.1, 0.02, 0.88, 'ladrillo', 0x8e4f3c);
  bloque(c, 0.07, 1.63, 1.1, 1.17, 0.02, 0.9, 'ladrillo', 0x7d4636);
  bloque(c, 6.0, 7.6, 0, 0.85, 0.02, 0.88, 'ladrillo', 0x8e4f3c);
  bloque(c, 5.97, 7.63, 0.85, 0.92, 0.02, 0.9, 'ladrillo', 0x7d4636);

  // ---- right side facade ----
  const r = W(B, C);
  paneles(r, reparte(r.L, 10));
  rect(r, 0, r.L, 0, YB, -0.12, 'liso', 0x2f2f32);
  losas(r, 0, 8.9, 0, 0.5, -0.04);
  bloque(r, 0, 0.25, 0, YB, -0.12, -0.03, 'liso', 0x47494c);
  vidriera(r, 0.25, 6.1, 0.5, 3.82, 2, -0.1, 0.08, VID, ALU);
  bloque(r, 6.1, 6.35, 0.5, YB, -0.12, -0.03, 'liso', 0x47494c);
  vidriera(r, 6.35, 8.9, 0.5, 3.82, 1, -0.1, 0.08, 0x3a5a4c, ALU);
  losas(r, 8.9, r.L, 0, YB, -0.04);

  // ---- left return ----
  const l = W(L, P0);
  paneles(l, reparte(l.L, 4));
  rect(l, 0, l.L, 0, YB, -0.04, 'concreto', 0xa39d8d);

  // ---- back street end ----
  const b = W(C, D);
  paneles(b, reparte(b.L, 3));
  losas(b, 0, b.L, 0, YB, -0.04);

  // ---- party and rear walls ----
  const ciegos = [[D, E, 0], [E, F, 2], [F, G, 4], [G, H, 2], [H, I, 4], [I, J, 0], [J, K, 0], [K, L, 0]];
  for (const [p, q, n] of ciegos) {
    const w = W(p, q);
    rect(w, 0, w.L, 0, YT, -0.04, 'concreto', BEIGE);
    bloque(w, 0, w.L, YR - 0.05, YT, -0.2, -0.04, 'concreto', BEIGE);
    bloque(w, 0, w.L, YT - 0.08, YT, -0.22, -0.01, 'metal', 0x9a9d9f);
    rect(w, 0, w.L, 0, 0.45, -0.025, 'concreto', 0x8a867c);
    for (let i = 0; i < n; i++) {
      const m = w.L * (i + 0.5) / n;
      vidriera(w, m - 0.7, m + 0.7, 1.6, 2.9, 2, -0.03, 0.06, 0x4a5a5c, 0x9da0a0);
      bloque(w, m - 0.78, m + 0.78, 1.52, 1.6, -0.05, 0, 'concreto', 0xa8a397);
    }
  }
  // service door at the back wing
  const g = W(G, H);
  bloque(g, g.L / 2 - 0.5, g.L / 2 + 0.5, 0, 2.2, -0.05, -0.005, 'metal', 0x6d7072);

  // rooftop equipment
  caja(9.3, 10.7, YR, 6.95, 2.2, 3.3, 'metal', 0xa7aaab);
  caja(4.4, 5.6, YR, 6.9, 13.2, 14.4, 'metal', 0xa7aaab);
  caja(6.6, 8.0, YR, 6.4, 11.2, 12.6, 'concreto', 0x9b9992);
  techo(6.7, 7.9, 11.3, 12.5, 6.42, 'vidrio', 0x6f8890);
}
