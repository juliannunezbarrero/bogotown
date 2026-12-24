export const medidas = { ancho: 8.2, fondo: 6.5, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3aaa6, GRIS2 = 0x8f9692, LADR = 0xa8644a, LADR2 = 0x8f5440, ESC = 0x7d6c5d;
  const OSC = 0x34322f, CHAPA = 0x3b3a3b, NEGRO = 0x1c1d1f, METAL = 0x9a9d98, VID = 0x6d7274;

  // ---------- helpers ----------
  // Vertical prism over a convex five-point outline
  function prisma(P, y0, y1, mat, col){
    for (let i = 0; i < 5; i++){
      const a = P[i], b = P[(i + 1) % 5];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    const m = [(P[0][0] + P[4][0]) / 2, (P[0][1] + P[4][1]) / 2];
    for (const y of [y0, y1]){
      cuad([P[0][0], y, P[0][1]], [P[1][0], y, P[1][1]], [P[2][0], y, P[2][1]], [P[3][0], y, P[3][1]], mat, col);
      cuad([P[0][0], y, P[0][1]], [P[3][0], y, P[3][1]], [P[4][0], y, P[4][1]], [m[0], y, m[1]], mat, col);
    }
  }
  // Wall frame: s along the wall (left to right from outside), d outward
  function muro(P, Q){
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const pt = (s, y, d) => [P[0] + s * ux + d * nx, y, P[1] + s * uz + d * nz];
    const plano = (s0, s1, y0, y1, d, mat, col) =>
      cuad(pt(s0, y0, d), pt(s1, y0, d), pt(s1, y1, d), pt(s0, y1, d), mat, col);
    const bloque = (s0, s1, y0, y1, d0, d1, mat, col) => {
      plano(s0, s1, y0, y1, d1, mat, col);
      plano(s0, s1, y0, y1, d0, mat, col);
      for (const s of [s0, s1]) cuad(pt(s, y0, d0), pt(s, y0, d1), pt(s, y1, d1), pt(s, y1, d0), mat, col);
      for (const y of [y0, y1]) cuad(pt(s0, y, d0), pt(s1, y, d0), pt(s1, y, d1), pt(s0, y, d1), mat, col);
    };
    const vent = (s0, s1, y0, y1, cortes, vid, marco, g) => {
      plano(s0, s1, y0, y1, 0.015, 'vidrio', vid);
      bloque(s0, s1, y0, y0 + g, 0, 0.06, 'metal', marco);
      bloque(s0, s1, y1 - g, y1, 0, 0.06, 'metal', marco);
      for (const s of [s0 + g / 2, ...cortes, s1 - g / 2])
        bloque(s - g / 2, s + g / 2, y0, y1, 0, 0.055, 'metal', marco);
    };
    const trazo = (pts, w, col) => {
      for (let i = 0; i < pts.length - 1; i++){
        const a = pts[i], b = pts[i + 1];
        const ds = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(ds * ds + dy * dy);
        if (l < 0.001) continue;
        const ox = -dy / l * w / 2, oy = ds / l * w / 2;
        cuad(pt(a[0] + ox, a[1] + oy, 0.012), pt(b[0] + ox, b[1] + oy, 0.012),
             pt(b[0] - ox, b[1] - oy, 0.012), pt(a[0] - ox, a[1] - oy, 0.012), 'liso', col);
      }
    };
    return { L, pt, plano, bloque, vent, trazo };
  }
  function arco(cs, cy, rs, ry, t0, t1, n){
    const r = [];
    for (let i = 0; i <= n; i++){
      const t = t0 + (t1 - t0) * i / n;
      r.push([cs + rs * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return r;
  }
  // Corrugated sheet: a,b front edge; d,c back edge
  function zinc(a, b, c, d, n, col, col2){
    const mez = (p, q, t, h) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t + h, p[2] + (q[2] - p[2]) * t];
    for (let i = 0; i < n; i++){
      const h0 = i % 2 ? 0.025 : -0.025, h1 = -h0, t0 = i / n, t1 = (i + 1) / n;
      cuad(mez(a, b, t0, h0), mez(a, b, t1, h1), mez(d, c, t1, h1), mez(d, c, t0, h0), 'metal', i % 2 ? col : col2);
    }
  }

  // ---------- volumes ----------
  const A = [0.1, 0.175], B = [7.15, 3.27], C = [7.98, 5.42], D = [2.5, 6.4], E = [0.1, 6.4];
  const Ab = [0.3, 0.70], Bb = [7.1, 3.68], Cb = [7.9, 5.4], Db = [2.5, 6.38], Eb = [0.3, 6.38];
  prisma([Ab, Bb, Cb, Db, Eb], 0, 2.45, 'concreto', 0x77766f);          // recessed ground floor
  prisma([A, B, C, D, E], 2.4, 5.2, 'concreto', GRIS);                  // overhanging grey storey
  prisma([[0.5, 0.75], [7.0, 3.6], [7.75, 5.3], [2.5, 6.28], [0.5, 6.28]], 5.15, 7.15, 'concreto', OSC); // attic

  const F = muro(A, B), R = muro(B, C), K = muro(C, D), K2 = muro(D, E), W = muro(E, A);
  const G = muro(Ab, Bb), GR = muro(Bb, Cb), GW = muro(Eb, Ab);

  // ---------- front: ground floor ----------
  G.bloque(0, G.L, 0, 0.25, 0, 0.04, 'concreto', 0x5e5c56);
  G.plano(0.5, 1.5, 0.05, 2.15, 0.05, 'metal', 0x4a4b49);
  G.bloque(0.42, 0.5, 0, 2.2, 0, 0.08, 'metal', 0x2f302f);
  G.bloque(1.5, 1.58, 0, 2.2, 0, 0.08, 'metal', 0x2f302f);
  G.bloque(0.42, 1.58, 2.15, 2.23, 0, 0.08, 'metal', 0x2f302f);
  G.bloque(1.3, 1.36, 1.0, 1.15, 0.04, 0.09, 'metal', 0xb0b0aa);
  G.vent(1.95, 3.2, 0.95, 2.15, [2.57], 0x3c4042, 0x4a4742, 0.06);
  G.plano(3.6, 6.7, 0.05, 2.2, 0.045, 'metal', 0x8b8a84);
  for (let i = 0; i < 14; i++)
    G.bloque(3.6, 6.7, 0.1 + i * 0.15, 0.135 + i * 0.15, 0.03, 0.07, 'metal', 0x73736e);
  for (const s of [3.52, 5.15, 6.7]) G.bloque(s, s + 0.08, 0, 2.25, 0, 0.1, 'metal', 0x4d4c49);
  // Slab edge and drip
  F.bloque(0, F.L, 2.36, 2.48, -0.3, 0.05, 'concreto', 0x6b6d69);
  W.bloque(0, W.L, 2.36, 2.48, -0.15, 0.04, 'concreto', 0x6b6d69);

  // ---------- front: upper storey ----------
  F.vent(1.95, 7.05, 3.6, 4.95, [3.75, 5.35], VID, 0x5d5148, 0.07);
  F.bloque(3.75, 5.35, 4.45, 4.51, 0, 0.055, 'metal', 0x5d5148);
  F.bloque(1.88, 7.12, 3.52, 3.6, 0, 0.08, 'concreto', GRIS2);
  // Torn curtain and patched panes
  cuad(F.pt(2.45, 4.87, 0.022), F.pt(3.7, 4.87, 0.022), F.pt(3.7, 3.98, 0.022), F.pt(3.3, 4.25, 0.022), 'liso', 0xc3b394);
  F.plano(2.03, 3.7, 3.68, 3.95, 0.021, 'liso', 0x81766a);
  cuad(F.pt(4.75, 4.43, 0.022), F.pt(5.3, 4.43, 0.022), F.pt(5.3, 4.05, 0.022), F.pt(5.1, 4.2, 0.022), 'liso', 0x3a3431);
  // Green street nameplate
  F.bloque(6.35, 7.25, 2.92, 3.27, 0, 0.03, 'metal', 0x3f7d66);
  F.plano(6.43, 7.1, 3.12, 3.18, 0.034, 'liso', 0xdfe8e2);
  F.plano(6.43, 6.85, 3.01, 3.05, 0.034, 'liso', 0xdfe8e2);
  // Weathering streaks
  F.plano(0, F.L, 2.48, 2.6, 0.006, 'concreto', 0x858b86);
  F.plano(0, F.L, 5.08, 5.2, 0.006, 'concreto', 0x7f807a);

  // Front graffiti: stacked figures
  for (const q of [[0.65, 4.35, 0.3, 0.27], [0.8, 3.8, 0.34, 0.25], [0.52, 3.72, 0.24, 0.22],
                   [0.6, 3.05, 0.26, 0.28], [1.05, 2.98, 0.26, 0.25]])
    F.trazo(arco(q[0], q[1], q[2], q[3], 0, Math.PI * 2, 14), 0.03, NEGRO);
  F.trazo([[0.35, 4.55], [0.55, 4.72], [0.8, 4.62], [1.0, 4.4]], 0.03, NEGRO);
  F.trazo([[0.5, 3.3], [0.75, 3.45], [1.0, 3.3]], 0.03, NEGRO);

  // ---------- brick parapet ----------
  F.bloque(0, F.L, 5.2, 5.62, -0.3, 0.02, 'ladrillo', ESC);
  for (let i = 0; i < 16; i++)
    F.bloque(0.1 + i * 0.47, 0.42 + i * 0.47, 5.27 + (i % 3) * 0.09, 5.34 + (i % 3) * 0.09, 0, 0.055, 'ladrillo', i % 2 ? 0x8d7a69 : 0x695b50);
  F.bloque(0, 1.35, 5.6, 6.55, -0.22, 0, 'ladrillo', LADR);
  F.bloque(1.35, 2.5, 5.6, 6.32, -0.22, 0, 'ladrillo', LADR2);
  F.bloque(2.5, 3.6, 5.6, 6.12, -0.22, 0, 'ladrillo', LADR);
  W.bloque(2.9, W.L, 5.2, 6.4, -0.22, 0, 'ladrillo', LADR);
  W.bloque(4.9, W.L, 6.4, 6.55, -0.22, 0, 'ladrillo', LADR2);
  // Individually toned bricks and mortar joints
  for (let j = 0; j < 5; j++){
    const y = 5.22 + j * 0.235;
    W.plano(2.9, W.L, y + 0.215, y + 0.235, 0.008, 'concreto', 0x8c8177);
    for (let i = 0; i < 7; i++){
      const s = 2.95 + i * 0.45 + (j % 2) * 0.2;
      if ((i * 3 + j * 5) % 4 < 2 && s + 0.4 < W.L)
        W.plano(s, s + 0.4, y + 0.01, y + 0.205, 0.01, 'ladrillo', (i + j) % 2 ? 0xbd7857 : 0x8a4f3c);
    }
  }
  for (let j = 0; j < 3; j++){
    const y = 5.62 + j * 0.235;
    F.plano(0, j < 2 ? 3.6 : 2.5, y + 0.215, y + 0.235, 0.008, 'concreto', 0x85796e);
    for (let i = 0; i < 5; i++)
      if ((i + j) % 2) F.plano(0.1 + i * 0.47, 0.5 + i * 0.47, y + 0.01, y + 0.205, 0.01, 'ladrillo', 0xb87052);
  }

  // ---------- open attic: column, tarp, metal glazing ----------
  F.bloque(0.5, 0.78, 5.2, 7.7, -0.5, -0.22, 'concreto', 0x8f887c);
  F.bloque(0.5, F.L - 0.1, 7.1, 7.28, -0.4, -0.08, 'liso', 0x4d4238);
  const lona = [[1.35, 7.12, 6.4], [1.85, 7.08, 6.22], [2.35, 7.12, 6.3], [2.85, 7.1, 6.08], [3.4, 7.12, 6.05]];
  for (let i = 0; i < 4; i++){
    const a = lona[i], b = lona[i + 1], da = i % 2 ? -0.08 : -0.16, db = i % 2 ? -0.16 : -0.08;
    cuad(F.pt(a[0], a[2], da), F.pt(b[0], b[2], db), F.pt(b[0], b[1], db), F.pt(a[0], a[1], da), 'liso', i % 2 ? 0x9a9385 : 0x867f73);
  }
  F.plano(3.6, 7.3, 5.62, 7.12, -0.12, 'vidrio', 0x72797b);
  F.plano(3.65, 4.3, 5.62, 6.35, -0.11, 'liso', 0x25262a);
  F.plano(5.1, 5.65, 5.7, 6.4, -0.11, 'liso', 0x2b2a2c);
  for (let i = 0; i < 7; i++)
    F.bloque(3.58 + i * 0.61, 3.64 + i * 0.61, 5.6, 7.15, -0.14, -0.05, 'metal', METAL);
  for (const y of [5.64, 6.1, 6.62, 7.06])
    F.bloque(3.58, 7.3, y, y + 0.05, -0.14, -0.05, 'metal', METAL);
  // Projecting metal grille
  for (const s of [4.1, 5.0, 5.9, 6.8]){
    F.bloque(s, s + 0.04, 5.7, 7.0, 0.18, 0.22, 'metal', 0xb3b5ae);
    F.bloque(s, s + 0.04, 5.7, 5.74, -0.12, 0.22, 'metal', 0xb3b5ae);
    F.bloque(s, s + 0.04, 6.96, 7.0, -0.12, 0.22, 'metal', 0xb3b5ae);
  }
  for (const y of [5.7, 6.3, 6.96]) F.bloque(4.1, 6.84, y, y + 0.04, 0.18, 0.22, 'metal', 0xb3b5ae);

  // ---------- left side ----------
  W.bloque(0, 2.9, 5.2, 7.1, -0.45, 0, 'concreto', GRIS2);
  W.bloque(2.86, 2.94, 2.48, 5.2, 0, 0.02, 'concreto', 0x7e8480);
  W.vent(0.25, 2.15, 5.15, 6.4, [0.88, 1.52], 0x4c5458, 0x8a4a35, 0.08);
  W.bloque(0, 3.1, 5.0, 5.08, 0, 0.08, 'liso', 0xc9cac2);      // horizontal pipe
  W.bloque(2.55, 2.59, 2.95, 5.02, 0, 0.05, 'liso', 0xc4c6bf);
  W.trazo([[0.15, 5.0], [0.1, 3.6], [0.35, 2.75], [2.57, 3.0]], 0.04, 0xc9cac4);
  W.plano(0.3, 0.6, 4.3, 4.52, 0.01, 'liso', 0x4b443c);
  W.plano(0.5, 0.8, 3.75, 3.92, 0.01, 'liso', 0x3c3630);
  W.plano(2.4, 2.8, 2.85, 3.1, 0.014, 'liso', 0x2f2b27);
  W.plano(0, W.L, 2.48, 2.62, 0.006, 'concreto', 0x747a75);
  GW.plano(0, GW.L, 0, 0.5, 0.01, 'concreto', 0x5f605a);
  GW.bloque(3.3, 4.2, 0, 2.05, 0, 0.05, 'metal', 0x574c42);

  // Side graffiti: one-eyed character
  const gs = 4.15, PI2 = Math.PI * 2;
  W.trazo(arco(gs, 3.95, 0.66, 0.78, -0.35, Math.PI + 0.35, 20), 0.045, NEGRO);
  W.trazo(arco(gs, 3.95, 0.4, 0.55, 0, PI2, 22), 0.045, NEGRO);
  W.trazo(arco(gs - 0.05, 3.93, 0.27, 0.42, 0, PI2, 18), 0.03, NEGRO);
  W.trazo(arco(gs - 0.13, 3.95, 0.07, 0.2, 0, PI2, 12), 0.1, NEGRO);
  W.trazo(arco(gs - 0.62, 3.42, 0.24, 0.27, 1.2, 5.2, 10), 0.045, NEGRO);
  W.trazo(arco(gs + 0.62, 3.42, 0.24, 0.27, -2.0, 1.9, 10), 0.045, NEGRO);
  W.trazo(arco(gs, 3.22, 0.58, 0.42, Math.PI, PI2, 14), 0.045, NEGRO);
  W.trazo(arco(gs, 3.45, 0.42, 0.25, Math.PI, PI2, 10), 0.035, NEGRO);
  W.trazo([[gs - 0.3, 3.2], [gs - 0.12, 3.0], [gs + 0.05, 3.17], [gs + 0.22, 2.98]], 0.035, NEGRO);
  for (let i = 0; i < 5; i++)
    W.trazo([[gs - 0.24 + i * 0.12, 2.84], [gs - 0.24 + i * 0.12, 2.68 - (i % 2) * 0.1]], 0.025, NEGRO);
  aviso('izq', 0.3, 1.2, 3.95, 4.4, 0.085, 'YA VENGO MANI', { fondo: GRIS, tinta: NEGRO });
  W.trazo(arco(5.65, 3.82, 0.12, 0.1, Math.PI, PI2, 8), 0.025, NEGRO);

  // ---------- right side (inferred from photo 2: ochre panel, glazing, red shutter) ----------
  R.bloque(0, R.L, 5.2, 7.1, -0.25, 0, 'liso', 0xb99a5c);
  R.bloque(0, R.L, 5.18, 5.28, 0, 0.05, 'concreto', 0x8f8c82);
  R.vent(0.25, 2.05, 3.7, 4.95, [0.85, 1.45], VID, 0x5a5752, 0.06);
  GR.plano(0.25, 1.65, 0.3, 2.15, 0.02, 'metal', 0x7a3532);
  for (let i = 0; i < 12; i++)
    GR.bloque(0.25, 1.65, 0.33 + i * 0.15, 0.365 + i * 0.15, 0, 0.05, 'metal', 0x632927);

  // ---------- back (inferred) ----------
  K.bloque(0, K.L, 5.2, 7.12, -0.2, 0, 'ladrillo', LADR2);
  K2.bloque(0, K2.L, 5.2, 7.12, -0.2, 0, 'ladrillo', LADR2);
  K.vent(1.0, 2.2, 3.6, 4.7, [1.6], VID, 0x5d5148, 0.06);
  K.vent(3.4, 4.6, 3.6, 4.7, [4.0], VID, 0x5d5148, 0.06);

  // ---------- roof: mismatched corrugated sheets ----------
  zinc([0.03, 7.9, -0.25], [3.37, 7.5, 1.17], [3.4, 7.3, 3.6], [0.03, 7.3, 3.5], 30, CHAPA, 0x4b4948);
  zinc([0.03, 7.32, 3.3], [3.4, 7.3, 3.4], [3.4, 7.15, 6.3], [0.03, 7.15, 6.45], 28, 0x444345, 0x353538);
  zinc([3.19, 7.55, 1.09], [5.48, 7.36, 2.1], [5.6, 7.17, 5.85], [3.2, 7.17, 6.25], 22, 0x504d4a, 0x3d3c3c);
  zinc([5.3, 7.34, 2.02], [7.25, 7.26, 2.9], [7.98, 7.16, 5.4], [5.5, 7.16, 5.85], 20, 0x3f3f42, 0x4e4c4b);
  // Rafters carrying the raised front sheets
  for (const q of [[2.2, 7.56], [3.4, 7.44], [4.7, 7.36], [6.1, 7.27]])
    F.bloque(q[0], q[0] + 0.09, 7.1, q[1], -0.4, -0.1, 'liso', 0x5a4c3f);
  // Loose timbers and bricks weighing down the sheets
  caja(1.0, 2.6, 7.15, 7.4, 4.3, 4.42, 'liso', 0x5b5046);
  caja(4.0, 5.2, 7.15, 7.42, 4.0, 4.12, 'liso', 0x665a4e);
  caja(6.2, 6.5, 7.15, 7.36, 4.4, 4.6, 'ladrillo', LADR);

  // Aerials
  caja(4.6, 4.65, 7.1, 8.5, 2.7, 2.75, 'metal', 0x6c6d6d);
  caja(3.7, 5.6, 8.3, 8.34, 2.7, 2.74, 'metal', 0x6c6d6d);
  for (let i = 0; i < 6; i++) caja(3.8 + i * 0.33, 3.83 + i * 0.33, 8.31, 8.34, 2.4, 3.05, 'metal', 0x6c6d6d);
  caja(5.9, 5.95, 7.1, 8.1, 3.2, 3.25, 'metal', 0x55504a);
  cuad([4.62, 7.75, 2.72], [7.1, 8.2, 3.6], [7.1, 8.26, 3.6], [4.62, 7.81, 2.72], 'metal', 0x4c4844);
}
