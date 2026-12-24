export const medidas = { ancho: 160.3, fondo: 78.0, alto: 31.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e9e7, BL2 = 0xdcdddb, GR = 0x8f9291, OSC = 0x4a4e50, ROJO = 0xc8323a, MET = 0xb4b8b9;
  const V = [0x39434a, 0x465159, 0x39434a, 0x8d9698];
  const VT = [0x4b5a62, 0x55666e];

  // ---------- helpers for oblique walls ----------
  // corners always run: front-left, front-right, back-right, back-left
  const cara = (A, B) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const P = (s, y, d) => [A[0] + ux * s + nx * d, y, A[1] + uz * s + nz * d];
    const q = (s0, s1, y0, y1, d, m, c) => cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
    const box = (s0, s1, y0, y1, d0, d1, m, c) => {
      q(s0, s1, y0, y1, d1, m, c);
      cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), m, c);
      cuad(P(s1, y0, d1), P(s1, y0, d0), P(s1, y1, d0), P(s1, y1, d1), m, c);
      cuad(P(s0, y1, d1), P(s1, y1, d1), P(s1, y1, d0), P(s0, y1, d0), m, c);
      if (y0 > 0.01) cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), m, c);
    };
    return { L, P, q, box };
  };
  const lado = (Q, i) => cara(Q[i], Q[(i + 1) % 4]);
  const inset = (Q, ds) => {
    const e = Q.map((A, i) => {
      const B = Q[(i + 1) % 4], dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz);
      const nx = dz / L, nz = -dx / L;
      return [nx, nz, nx * A[0] + nz * A[1] - ds[i]];
    });
    return Q.map((_, i) => {
      const a = e[(i + 3) % 4], b = e[i], det = a[0] * b[1] - a[1] * b[0];
      return [(a[2] * b[1] - b[2] * a[1]) / det, (a[0] * b[2] - b[0] * a[2]) / det];
    });
  };
  const prisma = (Q, y0, y1, m, c, ct) => {
    for (let i = 0; i < 4; i++) {
      const A = Q[i], B = Q[(i + 1) % 4];
      cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], m, c);
    }
    cuad(...Q.map(p => [p[0], y1, p[1]]), m, ct === undefined ? c : ct);
    if (y0 > 0.01) cuad(...Q.map(p => [p[0], y0, p[1]]), m, c);
  };
  const cubierta = (Q, y) => cuad(...inset(Q, [0.35, 0.35, 0.35, 0.35]).map(p => [p[0], y + 0.03, p[1]]), 'concreto', GR);
  const cinta = (F, s0, s1, y0, y1, d, n, cols, marco) => {
    const w = (s1 - s0) / n, mc = marco === undefined ? MET : marco;
    for (let i = 0; i < n; i++) F.q(s0 + i * w, s0 + (i + 1) * w, y0, y1, d + 0.02, 'vidrio', cols[i % cols.length]);
    for (let i = 0; i <= n; i++) {
      const c = Math.min(s1 - 0.04, Math.max(s0 + 0.04, s0 + i * w));
      F.q(c - 0.04, c + 0.04, y0, y1, d + 0.05, 'metal', mc);
    }
    F.q(s0, s1, y0, y0 + 0.08, d + 0.05, 'metal', mc);
    F.q(s0, s1, y1 - 0.08, y1, d + 0.05, 'metal', mc);
  };
  // block of white slabs with recessed ribbon windows between them
  const bloque = (Q, base, ins, losas, vanos, caras, paso, pilar) => {
    const top = losas[losas.length - 1][1];
    prisma(inset(Q, [ins, ins, ins, ins]), base, top - 0.1, 'liso', BL2);
    losas.forEach(l => prisma(Q, l[0], l[1], 'liso', BL));
    cubierta(Q, top);
    caras.forEach(i => {
      const F = lado(Q, i);
      vanos.forEach(v => {
        F.box(0.02, pilar, v[0], v[1], -ins, -0.01, 'liso', BL);
        F.box(F.L - pilar, F.L - 0.02, v[0], v[1], -ins, -0.01, 'liso', BL);
        cinta(F, pilar, F.L - pilar, v[0], v[1], -ins, Math.max(2, Math.round((F.L - 2 * pilar) / (i === 0 ? paso : paso * 1.9))), V);
      });
    });
  };
  const linea = (p, q, w, c) => {
    const v = Math.abs(q[1] - p[1]) > 1.6 * Math.hypot(q[0] - p[0], q[2] - p[2]);
    if (v) {
      cuad(p, [p[0] + w, p[1], p[2]], [q[0] + w, q[1], q[2]], q, 'metal', c);
      cuad(p, [p[0], p[1], p[2] + w], [q[0], q[1], q[2] + w], q, 'metal', c);
    } else cuad(p, q, [q[0], q[1] + w, q[2]], [p[0], p[1] + w, p[2]], 'metal', c);
  };

  // ================= MAIN BUILDING (Cruz Roja, 3 storeys + set-back 4th) =================
  const M = [[36.5, 12.2], [61.3, 0.3], [62.86, 28], [37.4, 29.5]];
  const R0 = 0.6;
  prisma(inset(M, [R0, R0, R0, R0]), 0, 11.6, 'liso', BL2);
  prisma(M, 6.8, 8.5, 'liso', BL);
  prisma(M, 10.3, 11.8, 'liso', BL);
  cubierta(M, 11.8);

  // front
  const F = lado(M, 0);
  F.box(0, 3, 0, 6.8, -R0, 0, 'liso', BL);
  F.box(0, 3, 8.5, 10.3, -R0, 0, 'liso', BL);
  F.box(3, 13.8, 3.5, 5.3, -R0, 0, 'liso', BL);
  F.box(13.8, 19.3, 0, 6.8, -R0, 0, 'liso', BL);
  F.box(3, 13.8, 0, 0.5, -R0, -0.1, 'liso', BL2);
  cinta(F, 3, 13.8, 0.5, 2.6, -R0, 6, [0x9aa3a4, 0x7f898c]);
  cinta(F, 3, 13.8, 2.6, 3.5, -R0, 6, [0x39434a]);
  cinta(F, 3, 13.8, 5.3, 6.8, -R0, 9, V);
  cinta(F, 3, F.L - 0.9, 8.5, 10.3, -R0, 20, V);
  // tall lobby glazing, front
  cinta(F, 19.3, F.L - 0.9, 0.15, 2.7, -R0, 6, VT);
  cinta(F, 19.3, F.L - 0.9, 2.7, 6.8, -R0, 6, VT);
  F.box(20.6, 21.2, 0, 6.8, -R0, -0.3, 'liso', BL);
  F.box(26.1, 26.8, 0, 6.8, -0.9, -0.1, 'liso', BL);

  // red cross
  const cx = 16.6, cy = 4.7;
  F.box(cx - 0.57, cx + 0.57, cy - 1.68, cy + 1.68, -0.05, 0.16, 'liso', ROJO);
  F.box(cx - 1.68, cx - 0.57, cy - 0.57, cy + 0.57, -0.05, 0.16, 'liso', ROJO);
  F.box(cx + 0.57, cx + 1.68, cy - 0.57, cy + 0.57, -0.05, 0.16, 'liso', ROJO);
  // lettering on the oblique wall
  const letras = {
    C: [14, 17, 16, 16, 16, 17, 14], R: [30, 17, 17, 30, 20, 18, 17], r: [0, 0, 22, 25, 16, 16, 16],
    u: [0, 0, 17, 17, 17, 19, 13], z: [0, 0, 31, 2, 4, 8, 31], o: [0, 0, 14, 17, 17, 17, 14],
    j: [2, 0, 6, 2, 2, 18, 12], a: [0, 0, 14, 1, 15, 17, 15], l: [12, 4, 4, 4, 4, 4, 14],
    m: [0, 0, 26, 21, 21, 21, 21], b: [16, 16, 30, 17, 17, 17, 30], i: [4, 0, 12, 4, 4, 4, 14],
    n: [0, 0, 30, 17, 17, 17, 17]
  };
  const rotulo = (txt, centro, yTop, pw, ph) => {
    const ini = centro - (txt.length * 6 - 1) * pw / 2;
    for (let k = 0; k < txt.length; k++) {
      const g = letras[txt[k]];
      if (!g) continue;
      for (let r = 0; r < 7; r++) {
        let c = 0;
        while (c < 5) {
          if (g[r] & (16 >> c)) {
            let e = c;
            while (e < 5 && (g[r] & (16 >> e))) e++;
            const s = ini + (k * 6 + c) * pw;
            F.q(s, s + (e - c) * pw, yTop - (r + 1) * ph, yTop - r * ph, 0.04, 'liso', 0x2c2e30);
            c = e;
          } else c++;
        }
      }
    }
  };
  rotulo('Cruz Roja', cx, 2.6, 0.072, 0.1);
  rotulo('Colombiana', cx, 1.65, 0.072, 0.1);

  // right side
  const S = lado(M, 1);
  cinta(S, 0.9, 9, 0.15, 2.7, -R0, 6, VT);
  cinta(S, 0.9, 9, 2.7, 6.8, -R0, 6, VT);
  S.box(9, 9.6, 0, 6.8, -R0, 0, 'liso', BL);
  S.box(9.6, 17, 3.5, 5.3, -R0, 0, 'liso', BL);
  cinta(S, 9.6, 17, 0.15, 3.5, -R0, 5, VT);
  S.box(13, 13.5, 0, 3.5, -R0, -0.1, 'liso', BL);
  cinta(S, 9.6, 17, 5.3, 6.8, -R0, 6, V);
  cinta(S, 0.9, 17, 8.5, 10.3, -R0, 13, V);
  S.box(17, 27.6, 0, 6.8, -R0, 0, 'liso', BL);
  S.box(17, 27.6, 8.5, 10.3, -R0, 0, 'liso', BL);
  S.box(17.4, 19.6, 11.7, 14.4, -1.8, -0.02, 'liso', BL);

  // back and left sides
  [2, 3].forEach(i => {
    const G = lado(M, i);
    G.box(0.02, G.L - 0.02, 0, 5.3, -R0, 0, 'liso', BL);
    [[5.3, 6.8], [8.5, 10.3]].forEach(v => {
      G.box(0.02, 2.2, v[0], v[1], -R0, 0, 'liso', BL);
      G.box(G.L - 2.2, G.L - 0.02, v[0], v[1], -R0, 0, 'liso', BL);
      cinta(G, 2.2, G.L - 2.2, v[0], v[1], -R0, 8, V);
    });
  });

  // set-back fourth floor
  const PH = inset(M, [2.6, 1.2, 1, 8.5]);
  bloque(PH, 11.6, 0.25, [[11.7, 12.4], [13.8, 15.2]], [[12.4, 13.8]], [0, 1, 2, 3], 1.5, 0.7);

  // ================= LONG WING (Banco Nacional de Sangre) =================
  const Wa = [[62.4, 19.8], [124.4, 17.75], [125, 36.1], [63, 40.1]];
  const Wb = [[124.4, 18.6], [144.2, 17.95], [138.6, 35.3], [125, 36.1]];
  [[Wa, 8.0, 46, 9], [Wb, 7.7, 14, 3]].forEach(([Q, H, n, nc]) => {
    prisma(inset(Q, [2.6, 0.5, 0.5, 0.5]), 0, 3.4, 'liso', BL2);
    prisma(inset(Q, [0.5, 0.5, 0.5, 0.5]), 3.3, H - 0.1, 'liso', BL2);
    prisma(Q, 3.3, 5.4, 'liso', BL);
    prisma(Q, 6.4, H, 'liso', BL);
    cubierta(Q, H);
    const W = lado(Q, 0), T = lado(Q, 2);
    // upper ribbon
    W.box(0.02, 1, 5.4, 6.4, -0.5, 0, 'liso', BL);
    W.box(W.L - 0.9, W.L - 0.02, 5.4, 6.4, -0.5, 0, 'liso', BL);
    cinta(W, 1, W.L - 0.9, 5.4, 6.4, -0.5, n, V);
    // recessed ground floor with colonnade
    const g0 = 1.2, g1 = W.L - 1.4, ng = nc * 3, gw = (g1 - g0) / ng;
    cinta(W, g0, g1, 0.15, 2.9, -2.6, ng, [0x2f383d, 0x3b454b]);
    for (let i = 0; i < ng; i++) {
      if (i % 3 === 1) continue;
      const a = g0 + i * gw + 0.25, b = g0 + (i + 1) * gw - 0.25;
      W.q(a, b, 1.5, 2.6, -2.53, 'liso', i % 2 ? 0xe4e2df : 0xb9bcbc);
      W.q(a + 0.1, a + (b - a) * 0.4, 1.7, 2.4, -2.51, 'liso', ROJO);
    }
    for (let i = 0; i <= nc; i++) {
      const s = 0.4 + i * (W.L - 1.5) / nc;
      W.box(s, s + 0.6, 0, 3.3, -1.2, -0.55, 'liso', BL);
    }
    // back of the wing
    T.box(0.02, T.L - 0.02, 0, 0.9, -0.5, -0.05, 'liso', BL);
    cinta(T, 0.8, T.L - 0.8, 0.9, 3.3, -0.5, Math.round(n / 2), V);
    cinta(T, 0.8, T.L - 0.8, 5.4, 6.4, -0.5, Math.round(n / 2), V);
  });
  // exposed end wall where the wing steps back
  const We = lado(Wa, 1);
  We.box(0.02, 3, 5.4, 6.4, -0.5, 0, 'liso', BL);

  // signs
  caja(68, 72.5, 3.8, 5.15, 19.45, 19.9, 'liso', BL);
  aviso('frente', 68, 72.5, 4.05, 5.05, 19.43, 'LOTERÍA', { fondo: BL, tinta: 0x252729 });
  pano('frente', 68.6, 71.9, 3.88, 3.98, 19.43, 'liso', ROJO);
  caja(78, 85.5, 3.75, 5.15, 19.02, 19.5, 'liso', BL);
  aviso('frente', 78, 85.5, 4.0, 4.7, 19.0, 'Banco Nacional de Sangre', { fondo: BL, tinta: 0x252729 });
  aviso('frente', 78.7, 82, 4.74, 5.08, 19.0, 'Cruz Roja Colombiana', { fondo: BL, tinta: 0x5a4444 });
  pano('frente', 78.15, 78.55, 4.86, 4.98, 18.99, 'liso', ROJO);
  pano('frente', 78.29, 78.41, 4.72, 5.12, 18.985, 'liso', ROJO);
  pano('frente', 78, 85.5, 3.8, 3.93, 19.0, 'liso', ROJO);

  // roof volumes and small fixtures on the wing
  caja(103, 111, 7.9, 10.7, 23.5, 29.5, 'liso', BL);
  caja(109.4, 109.5, 10.6, 13.6, 25, 25.1, 'metal', GR);
  caja(108.2, 110.7, 12.3, 12.38, 25, 25.1, 'metal', GR);
  caja(106.5, 106.6, 10.6, 11.6, 24.5, 24.6, 'metal', GR);
  [92, 114, 119].forEach(x => {
    caja(x, x + 0.12, 7.9, 8.5, 19.6, 19.72, 'metal', OSC);
    caja(x - 0.2, x + 0.32, 8.45, 8.8, 19.45, 19.8, 'metal', OSC);
  });

  // ================= LEFT BLOCK, REAR BLOCK, REAR WING =================
  const losas2 = [[0, 0.8], [3.0, 4.4], [6.0, 7.4]], vanos2 = [[0.8, 3.0], [4.4, 6.0]];
  const LB = [[0.05, 14.55], [32.5, 12.5], [33.5, 48.2], [7.62, 49.6]];
  bloque(LB, 0, 0.6, losas2, vanos2, [0, 1, 2, 3], 1.6, 1.6);
  const RB = [[33.5, 28], [74.1, 28], [74.7, 46], [33.5, 48.2]];
  bloque(RB, 0, 0.5, losas2, vanos2, [1, 2], 1.8, 1.2);
  const RW = [[129, 35.6], [138.55, 35.4], [140.4, 76.1], [130.9, 76.6]];
  bloque(RW, 0, 0.5, losas2, vanos2, [1, 2, 3], 1.8, 1.2);

  // ================= RIGHT BLOCK (3 storeys) =================
  const DB = [[144.2, 17.1], [159.5, 7.45], [160.05, 47.3], [138.65, 35.3]];
  bloque(DB, 0, 0.6, [[0, 0.9], [2.9, 4.3], [6.0, 7.4], [9.0, 10.6]], [[0.9, 2.9], [4.3, 6.0], [7.4, 9.0]], [0, 1, 2], 1.5, 1.8);
  caja(146, 150, 10.5, 12.6, 20, 24.5, 'concreto', 0xa3a5a2);

  // ================= STEEL TRUSS CANOPY behind the junction =================
  caja(64.3, 74.6, 10.4, 10.55, 30.5, 44.5, 'metal', 0x9da2a3);
  [32, 37.5, 43].forEach(z => {
    [65, 73.8].forEach(x => caja(x, x + 0.2, 7.3, 10.4, z, z + 0.2, 'metal', OSC));
    caja(65, 74, 9.4, 9.52, z + 0.04, z + 0.16, 'metal', OSC);
    caja(65, 74, 10.28, 10.4, z + 0.04, z + 0.16, 'metal', OSC);
    for (let i = 0; i < 6; i++) {
      const a = 65.1 + i * 1.46, up = i % 2 === 0;
      linea([a, up ? 9.42 : 10.3, z + 0.1], [a + 1.46, up ? 10.3 : 9.42, z + 0.1], 0.09, OSC);
    }
  });
  [65, 73.8].forEach(x => {
    caja(x + 0.04, x + 0.16, 9.4, 9.52, 32, 43.2, 'metal', OSC);
    for (let i = 0; i < 8; i++) {
      const a = 32.1 + i * 1.375, up = i % 2 === 0;
      linea([x + 0.1, up ? 9.42 : 10.3, a], [x + 0.1, up ? 10.3 : 9.42, a + 1.375], 0.09, OSC);
    }
  });

  // ================= LATTICE RADIO TOWER =================
  const tx = 34.9, tz = 22, TH = 29, NP = 16;
  // concrete footing joined to the left block and the main building
  caja(32.0, 37.6, 0, 0.5, 20.8, 23.2, 'concreto', GR);
  // steel ties anchoring the tower to the main building's slabs
  [7.6, 11].forEach(y => {
    const m = 0.85 - 0.5 * y / TH;
    [-1, 1].forEach(s => caja(tx - m - 0.05, 37.4, y, y + 0.14, tz + s * m - 0.06, tz + s * m + 0.1, 'metal', GR));
  });
  const media = y => 0.85 - 0.5 * y / TH;
  const esq = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (let k = 0; k < NP; k++) {
    const y0 = k * TH / NP, y1 = (k + 1) * TH / NP, a = media(y0), b = media(y1);
    const col = Math.floor(k / 2) % 2 ? 0xd9d6d2 : 0xa8483f;
    for (let i = 0; i < 4; i++) {
      const e = esq[i], f = esq[(i + 1) % 4];
      linea([tx + e[0] * a, y0, tz + e[1] * a], [tx + e[0] * b, y1, tz + e[1] * b], 0.1, col);
      const p = k % 2 ? f : e, q = k % 2 ? e : f;
      linea([tx + p[0] * a, y0, tz + p[1] * a], [tx + q[0] * b, y1, tz + q[1] * b], 0.07, col);
      linea([tx + e[0] * b, y1 - 0.06, tz + e[1] * b], [tx + f[0] * b, y1 - 0.06, tz + f[1] * b], 0.06, col);
    }
  }
  caja(tx - 0.4, tx + 0.4, 28.9, 29.05, tz - 0.4, tz + 0.4, 'metal', GR);
  caja(tx - 0.06, tx + 0.06, 29, 31.1, tz - 0.06, tz + 0.06, 'metal', GR);
  caja(tx - 5, tx + 5, 29.7, 29.82, tz - 0.06, tz + 0.06, 'metal', GR);
  for (let i = 0; i < 6; i++) {
    const x = tx - 4.9 + i * 1.95, l = 2.9 - i * 0.18;
    caja(x, x + 0.05, 29.74, 29.79, tz - l, tz + l, 'metal', GR);
  }
  caja(tx + 0.4, tx + 1.2, 20.6, 21.5, tz - 0.4, tz - 0.1, 'metal', 0xd5d6d5);
  caja(tx - 1.1, tx - 0.4, 19, 19.7, tz - 0.4, tz - 0.1, 'metal', 0xd5d6d5);

  // second antenna on the main roof
  const mx = 61.9, mz = 23.5;
  caja(mx - 0.06, mx + 0.06, 11.7, 19.8, mz - 0.06, mz + 0.06, 'metal', GR);
  caja(mx - 3, mx + 3, 19.3, 19.4, mz - 0.05, mz + 0.05, 'metal', GR);
  for (let i = 0; i < 5; i++) {
    const x = mx - 2.95 + i * 1.45;
    caja(x, x + 0.05, 19.33, 19.38, mz - 2 + i * 0.12, mz + 2 - i * 0.12, 'metal', GR);
  }
}
