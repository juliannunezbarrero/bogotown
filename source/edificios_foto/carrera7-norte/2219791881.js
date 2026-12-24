export const medidas = { ancho: 22, fondo: 19.1, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WHITE = 0xe4e4e0, RED = 0xa3262b, YEL = 0xdca51c, PALE = 0xe6d264, BROWN = 0x33211f,
        DARK = 0x33373c, GLASS = 0x2f3b40, FROST = 0x9ba3a5, RAIL = 0xd5d9dc, STEEL = 0x44494f;

  // ---- oblique frames: s along the wall, d outwards ----
  const mk = (p, q) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L;
    return { x: p[0], z: p[1], ux, uz, nx: uz, nz: -ux, L };
  };
  const P = (f, s, d, y) => [f.x + f.ux * s + f.nx * d, y, f.z + f.uz * s + f.nz * d];
  const pane = (f, s0, s1, y0, y1, d, m, c) =>
    cuad(P(f, s0, d, y0), P(f, s1, d, y0), P(f, s1, d, y1), P(f, s0, d, y1), m, c);
  const box = (f, s0, s1, y0, y1, d0, d1, m, c) => {
    pane(f, s0, s1, y0, y1, d1, m, c);
    cuad(P(f, s0, d0, y0), P(f, s0, d1, y0), P(f, s0, d1, y1), P(f, s0, d0, y1), m, c);
    cuad(P(f, s1, d1, y0), P(f, s1, d0, y0), P(f, s1, d0, y1), P(f, s1, d1, y1), m, c);
    cuad(P(f, s0, d1, y1), P(f, s1, d1, y1), P(f, s1, d0, y1), P(f, s0, d0, y1), m, c);
    cuad(P(f, s0, d0, y0), P(f, s1, d0, y0), P(f, s1, d1, y0), P(f, s0, d1, y0), m, c);
  };
  const glass = (f, s0, s1, y0, y1, n, gc, fc) => {
    pane(f, s0, s1, y0, y1, 0.03, 'vidrio', gc);
    box(f, s0, s1, y0, y0 + 0.07, 0, 0.09, 'metal', fc);
    box(f, s0, s1, y1 - 0.07, y1, 0, 0.09, 'metal', fc);
    for (let i = 0; i <= n; i++) {
      const c = s0 + 0.03 + (s1 - s0 - 0.06) * i / n;
      box(f, c - 0.03, c + 0.03, y0, y1, 0, 0.09, 'metal', fc);
    }
  };
  const FONT = {
    S: [[0,4,3,5],[0,2,3,3],[0,0,3,1],[0,3,1,4],[2,1,3,2]],
    O: [[0,0,1,5],[2,0,3,5],[1,0,2,1],[1,4,2,5]],
    P: [[0,0,1,5],[1,4,3,5],[1,2,3,3],[2,3,3,4]],
    A: [[0,0,1,5],[2,0,3,5],[1,4,2,5],[1,2,2,3]],
    I: [[1,0,2,5]],
    T: [[0,4,3,5],[1,0,2,4]]
  };
  const text = (f, s0, s1, y0, y1, d, t, c) => {
    const w = (s1 - s0) / t.length, k = w * 0.8 / 3, h = (y1 - y0) / 5;
    for (let i = 0; i < t.length; i++) {
      for (const r of (FONT[t[i]] || [])) {
        const o = s0 + i * w + w * 0.1;
        pane(f, o + r[0] * k, o + r[2] * k, y0 + r[1] * h, y0 + r[3] * h, d, 'liso', c);
      }
    }
  };
  const logo = (f, s, y, r, d, disc) => {
    const a = r * 0.42;
    cuad(P(f, s - a, d, y - r), P(f, s + a, d, y - r), P(f, s + r, d, y - a), P(f, s - r, d, y - a), 'liso', disc);
    pane(f, s - r, s + r, y - a, y + a, d, 'liso', disc);
    cuad(P(f, s - r, d, y + a), P(f, s + r, d, y + a), P(f, s + a, d, y + r), P(f, s - a, d, y + r), 'liso', disc);
    cuad(P(f, s - r * 0.55, d + 0.015, y - r * 0.8), P(f, s + r * 0.55, d + 0.015, y - r * 0.8),
         P(f, s + r * 0.4, d + 0.015, y - r * 0.2), P(f, s - r * 0.4, d + 0.015, y - r * 0.2), 'liso', 0xd9622a);
    cuad(P(f, s - r * 0.35, d + 0.03, y - r * 0.4), P(f, s + r * 0.35, d + 0.03, y - r * 0.4),
         P(f, s + r * 0.52, d + 0.03, y + r * 0.3), P(f, s - r * 0.52, d + 0.03, y + r * 0.3), 'liso', 0x1c1716);
    pane(f, s - r * 0.6, s + r * 0.6, y + r * 0.3, y + r * 0.45, d + 0.03, 'liso', 0x1c1716);
  };

  const U = [0.9578, -0.2873], O = [0.201, 7.27];
  const at = s => [O[0] + U[0] * s, O[1] + U[1] * s];
  const S0 = 1.6, S1 = 22.6;
  const F = mk(O, at(S1));                 // main facade
  const b = at(S0), a = [0.6, 8.9], c = at(S1);
  const C = mk(a, b);                      // chamfered corner
  const I = mk([0.6, 18.9], a);            // left facade
  const xr = c[0], TOP = 6.6;

  // ---- main two-storey volume ----
  caja(1.2, 18.2, 0, 6.5, 9.2, 18.7, 'liso', DARK);
  for (const [f, s0, s1] of [[F, S0, S1], [C, 0, C.L], [I, 0, I.L]]) {
    pane(f, s0, s1, 0, 3.7, 0, 'liso', WHITE);
    pane(f, s0, s1, 3.7, TOP, 0, 'liso', DARK);
  }
  pano('der', c[1], 16, 0, TOP, xr, 'liso', 0xd8d8d2);
  pano('fondo', 18.4, xr, 0, TOP, 16, 'liso', 0xd0d0ca);
  pano('der', 16, 18.9, 0, TOP, 18.4, 'liso', 0xd0d0ca);
  pano('fondo', 0.6, 18.4, 0, TOP, 18.9, 'liso', 0xd0d0ca);
  const v = (p, y) => [p[0], y, p[1]];
  const mid = [(a[0] + xr) / 2, (a[1] + 16) / 2], RC = 0x85857f;
  cuad(v(a, TOP), v(b, TOP), v(c, TOP), [xr, TOP, 16], 'concreto', RC);
  cuad(v(a, TOP), v(mid, TOP), [xr, TOP, 16], [0.6, TOP, 16], 'concreto', RC);
  techo(0.6, 18.4, 16, 18.9, TOP, 'concreto', RC);
  // back and right parapets, back windows
  caja(0.6, 18.4, 6.5, 7.1, 18.72, 18.9, 'liso', 0xd0d0ca);
  caja(18.22, 18.4, 6.5, 7.1, 16, 18.9, 'liso', 0xd0d0ca);
  caja(18.3, xr, 6.5, 7.1, 15.82, 16, 'liso', 0xd0d0ca);
  caja(xr - 0.18, xr, 6.5, 7.1, 7, 16, 'liso', 0xd0d0ca);
  for (let i = 0; i < 5; i++) {
    const x = 2 + i * 3.3;
    ventana('fondo', x, x + 1.7, 4.3, 5.7, 18.9, { vidrio: GLASS, marco: 0xb8bcbe, nx: 2, ny: 1 });
    if (i !== 2) ventana('fondo', x, x + 1.7, 1.5, 2.4, 18.9, { vidrio: GLASS, marco: 0xb8bcbe, nx: 2, ny: 1 });
  }
  caja(8.8, 9.9, 0, 2.2, 18.85, 18.96, 'metal', 0x6a6e70);

  // ---- mitred bands round the corner ----
  const wrap = (iS, fE, y0, y1, d, col) => {
    box(I, iS, I.L + 0.253 * d, y0, y1, 0, d, 'liso', col);
    box(C, -0.253 * d, C.L + 0.414 * d, y0, y1, 0, d, 'liso', col);
    box(F, S0 - 0.414 * d, fE, y0, y1, 0, d, 'liso', col);
  };
  wrap(5.3, S1, 2.75, 3.7, 0.16, RED);
  wrap(0, 6.1, 6.0, 6.75, 0.35, YEL);
  box(F, 16.6, S1, 6.0, 6.65, 0, 0.35, 'liso', YEL);

  // ---- ground floor, main facade ----
  cuad(P(F, S0, 0.02, 0), P(F, S0 + 0.12, 0.02, 0), P(F, S0 + 0.6, 0.02, 2.75), P(F, S0, 0.02, 2.75), 'liso', RED);
  pane(C, 0, C.L, 0, 2.75, 0.02, 'liso', RED);
  glass(F, 4.6, 8.4, 0.08, 2.75, 3, FROST, 0xb4b9bb);
  glass(F, 8.4, 12.4, 0.05, 2.75, 4, 0x4d5b5e, 0xc2c6c8);
  box(F, 8.4, 12.4, 2.3, 2.38, 0, 0.12, 'metal', 0xc2c6c8);
  box(F, 9.5, 11.3, 2.2, 2.45, 0, 0.2, 'metal', 0x3a3e40);
  for (const s of [8.9, 9.9, 10.9]) {
    const g = 0x8fbf3a, r = 0.27, k = 0.12;
    pane(F, s - r, s + r, 1.5 - k, 1.5 + k, 0.05, 'liso', g);
    cuad(P(F, s - k, 0.05, 1.5 - r), P(F, s + k, 0.05, 1.5 - r), P(F, s + r, 0.05, 1.5 - k), P(F, s - r, 0.05, 1.5 - k), 'liso', g);
    cuad(P(F, s - r, 0.05, 1.5 + k), P(F, s + r, 0.05, 1.5 + k), P(F, s + k, 0.05, 1.5 + r), P(F, s - k, 0.05, 1.5 + r), 'liso', g);
  }
  pane(F, 9.5, 11.3, 0.95, 1.08, 0.06, 'liso', 0xc4252b);
  pane(F, 9.55, 10.3, 0.25, 0.85, 0.06, 'liso', 0xe6e6e2);
  glass(F, 12.4, 16.9, 0.08, 2.75, 3, FROST, 0xb4b9bb);
  pane(F, 12.75, 13.45, 1.2, 2.45, 0.06, 'liso', 0xd6dde0);
  pane(F, 12.83, 13.37, 1.3, 1.8, 0.07, 'liso', 0x4b93b8);
  pane(F, 14.2, 15.1, 1.3, 2.45, 0.06, 'liso', 0xc9333a);
  pane(F, 14.3, 15.0, 1.45, 1.85, 0.07, 'liso', 0xe8dcd8);
  box(F, 16.9, 17.4, 0, 2.75, 0, 0.12, 'liso', WHITE);
  glass(F, 17.4, 21.1, 0.08, 2.75, 3, FROST, 0xb4b9bb);
  pane(F, 21.15, 21.85, 0, 2.75, 0.02, 'metal', 0x6d7173);
  for (let i = 0; i < 9; i++) pane(F, 21.2, 21.8, 0.2 + i * 0.28, 0.32 + i * 0.28, 0.04, 'metal', 0xb3b7b9);
  box(F, 21.9, S1, 0, 2.75, 0, 0.1, 'liso', RED);
  // service hatches on the white wall
  pane(F, 3.2, 3.95, 1.0, 1.4, 0.02, 'liso', 0xd2d2cc);
  pane(F, 4.1, 4.45, 1.15, 1.35, 0.02, 'liso', 0xc8b98c);

  // D1 sign on the main facade
  {
    const p = P(F, 12.2, 0, 0), x0 = p[0], x1 = x0 + 1.1, zf = 6.75 - 0.3 * x1;
    caja(x0, x1, 2.25, 3.85, zf, zf + 0.75, 'liso', 0xe9e9e6);
    aviso('frente', x0 + 0.05, x1 - 0.05, 2.3, 3.8, zf - 0.02, 'D1', { fondo: 0xd0202c, tinta: 0xffffff });
  }

  // ---- ground floor, left side ----
  pane(I, 8.2, 9.9, 0, 2.7, 0.02, 'metal', 0xb9b4b4);
  for (let i = 0; i < 16; i++) pane(I, 8.25, 9.85, 0.05 + i * 0.165, 0.17 + i * 0.165, 0.04, 'metal', 0xe3dede);
  box(I, 5.3, 5.95, 0, 2.75, 0, 0.12, 'liso', RED);
  caja(0.26, 0.62, 2.0, 3.8, 10.9, 12.1, 'liso', 0xe9e9e6);
  aviso('izq', 10.95, 12.05, 2.35, 3.75, 0.24, 'D1', { fondo: 0xd0202c, tinta: 0xffffff });
  aviso('izq', 10.95, 12.05, 2.03, 2.33, 0.24, 'de todos!', { fondo: 0xf0f0ee, tinta: 0xb01c26 });
  // restaurant entrance
  glass(I, 0, 3.7, 0.05, 2.7, 3, GLASS, 0x2a2522);
  pane(I, 3.7, 5.3, 0, 2.8, 0.02, 'liso', BROWN);
  box(I, 3.85, 5.05, 0.1, 2.6, 0, 0.1, 'liso', YEL);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++)
    pane(I, 3.95 + i * 0.53, 4.4 + i * 0.53, 0.3 + j * 0.5, 0.68 + j * 0.5, 0.115, 'liso', j % 2 ? 0x5a3018 : 0x3a2115);
  text(I, 3.95, 4.95, 2.32, 2.5, 0.115, 'SOPAS', 0x3a2115);
  box(I, 0, 2.3, 2.7, 3.7, 0, 0.3, 'liso', YEL);

  // ---- upper floor ----
  glass(I, 0, 2.3, 3.7, 6.0, 2, GLASS, 0x6c7274);
  box(I, 2.3, 5.3, 2.7, 7.1, 0, 0.42, 'liso', BROWN);
  box(I, 2.75, 4.95, 3.3, 6.2, 0.4, 0.5, 'liso', PALE);
  logo(I, 3.85, 5.0, 0.7, 0.515, 0xefdd7c);
  text(I, 2.85, 4.85, 3.6, 3.95, 0.52, 'SOPAS O SOPITAS', 0x4a2a1c);
  glass(I, 5.3, I.L, 3.7, 6.0, 3, GLASS, 0x5d6466);
  glass(C, 0, C.L, 3.7, 6.0, 1, GLASS, 0x5d6466);
  box(F, S0, 4.7, 3.7, 6.0, 0, 0.3, 'liso', BROWN);
  logo(F, 3.2, 4.95, 0.68, 0.315, 0xe2d83a);
  text(F, 2.3, 4.1, 4.02, 4.26, 0.33, 'SOPAS O SOPITAS', 0xd8a42e);
  glass(F, 4.7, 16.5, 3.7, 6.0, 8, GLASS, 0x4b5052);
  for (const s of [8.8, 13.5, 16.55, 19.4]) box(F, s - 0.14, s + 0.14, 3.7, 6.0, 0, 0.14, 'liso', 0xb9bab6);
  glass(F, 16.7, S1, 3.7, 6.0, 4, 0x4a5a5c, 0x6c7274);

  // long facade sign
  box(F, 6.1, 16.6, 5.8, 6.85, 0, 0.45, 'liso', PALE);
  text(F, 8.5, 15.0, 6.03, 6.62, 0.47, 'SOPAS O SOPITAS', 0x4a2a1c);
  logo(F, 7.3, 6.33, 0.42, 0.465, 0xefe27c);
  logo(F, 15.8, 6.33, 0.38, 0.465, 0xefe27c);

  // ---- terrace railings with outer brackets ----
  const rail = (f, s0, s1) => {
    for (const y of [6.88, 7.04, 7.2, 7.42]) box(f, s0, s1, y, y + (y > 7.3 ? 0.08 : 0.045), 0.38, 0.45, 'metal', RAIL);
    const n = Math.max(1, Math.round((s1 - s0) / 1.1));
    for (let i = 0; i <= n; i++) {
      const s = s0 + 0.04 + (s1 - s0 - 0.08) * i / n;
      box(f, s - 0.04, s + 0.04, 6.2, 7.46, 0.33, 0.47, 'metal', RAIL);
    }
  };
  rail(I, 0, I.L + 0.1);
  rail(C, -0.1, C.L + 0.17);
  rail(F, S0 - 0.17, 6.1);
  rail(F, 16.65, S1);
  baranda('der', c[1] + 0.1, 7, TOP, xr - 0.08, { alto: 0.9, color: RAIL, cada: 0.9 });

  // ---- third level: yellow sign volume, set back on the terrace ----
  const f2 = P(F, 3.2, -2, 0), g2 = P(F, 6.3, -2, 0);
  const K = [f2[0], f2[2]], N = [g2[0], g2[2]], M = [2.2, 14];
  const A1 = mk(M, K), A2 = mk(K, N);
  for (const f of [A1, A2]) {
    pane(f, 0, f.L, TOP, 9.5, 0, 'liso', DARK);
    glass(f, 0, f.L, TOP, 8.45, f === A1 ? 5 : 3, GLASS, 0x8d9193);
    box(f, 0, f.L, 8.4, 9.65, 0, 0.16, 'liso', YEL);
  }
  // close the mitre of the sign
  cuad(P(A1, A1.L, 0.16, 8.4), P(A2, 0, 0.16, 8.4), P(A2, 0, 0.16, 9.65), P(A1, A1.L, 0.16, 9.65), 'liso', YEL);
  text(A1, 1.7, A1.L - 0.1, 8.7, 9.3, 0.18, 'SOPAS O', 0x4a2a1c);
  logo(A1, 0.9, 9.0, 0.45, 0.175, 0xefe27c);
  text(A2, 0.12, A2.L - 0.12, 8.7, 9.3, 0.18, 'SOPITAS', 0x4a2a1c);
  pano('fondo', M[0], N[0], TOP, 9.5, 14, 'liso', 0xc9c6bc);
  pano('der', N[1], 14, TOP, 9.5, N[0], 'liso', 0xc9c6bc);
  cuad(v(M, 9.5), v(K, 9.5), v(N, 9.5), [N[0], 9.5, 14], 'metal', 0x777a7c);

  // small glazed box over the brown entrance volume
  caja(1.3, 3.3, TOP, 8.4, 14, 16.6, 'vidrio', 0x8b999c);
  caja(1.2, 3.4, 8.4, 8.55, 13.95, 16.7, 'metal', 0xb9bdbf);
  for (const z of [14, 15.3, 16.52]) caja(1.24, 1.34, TOP, 8.42, z, z + 0.1, 'metal', 0xb9bdbf);

  // ---- third level: dark steel louvred pavilion ----
  const p0 = 6.1, p1 = 16.6, db = -8, yF = 10.2, yB = 9.4;
  pane(F, p0, p1, TOP, yF, -0.1, 'vidrio', 0x39434a);
  for (const s of [p0, p1])
    cuad(P(F, s, db, TOP), P(F, s, -0.1, TOP), P(F, s, -0.1, yF), P(F, s, db, yB), 'vidrio', 0x39434a);
  cuad(P(F, p1, db, TOP), P(F, p0, db, TOP), P(F, p0, db, yB), P(F, p1, db, yB), 'metal', 0x5a5f64);
  // sloping roof with edge
  const e0 = p0 - 0.12, e1 = p1 + 0.12;
  cuad(P(F, e0, 0.3, yF + 0.13), P(F, e1, 0.3, yF + 0.13), P(F, e1, db - 0.1, yB + 0.1), P(F, e0, db - 0.1, yB + 0.1), 'metal', 0x62676b);
  cuad(P(F, e0, 0.3, yF), P(F, e1, 0.3, yF), P(F, e1, 0.3, yF + 0.13), P(F, e0, 0.3, yF + 0.13), 'metal', STEEL);
  for (const s of [e0, e1])
    cuad(P(F, s, db - 0.1, yB - 0.08), P(F, s, 0.3, yF - 0.03), P(F, s, 0.3, yF + 0.13), P(F, s, db - 0.1, yB + 0.1), 'metal', STEEL);
  // steel posts and beams on both ends
  for (const s of [p0, p1]) {
    for (let i = 0; i <= 5; i++) {
      const d = -0.1 - i * 1.55, yt = yF + (yB - yF) * (i * 1.55) / 7.9;
      box(F, s - 0.08, s + 0.08, TOP, yt, d - 0.14, d, 'metal', STEEL);
    }
    box(F, s - 0.07, s + 0.07, 8.3, 8.42, db, -0.1, 'metal', STEEL);
  }
  box(F, p0 - 0.1, p0 + 0.3, TOP, yF, -0.1, 0.3, 'metal', STEEL);
  box(F, p1 - 0.12, p1 + 0.08, TOP, yF, -0.1, 0.3, 'metal', STEEL);
  // lower horizontal grilles
  pane(F, p0 + 0.3, p1, 6.8, 7.75, 0.02, 'metal', 0x3c4044);
  for (let i = 0; i < 7; i++) box(F, p0 + 0.3, p1, 6.92 + i * 0.115, 6.98 + i * 0.115, 0.02, 0.12, 'metal', 0x8b9094);
  for (let i = 0; i <= 4; i++) {
    const s = p0 + 0.38 + (p1 - p0 - 0.5) * i / 4;
    box(F, s - 0.06, s + 0.06, 6.8, 7.75, 0, 0.16, 'metal', 0x6b7075);
  }
  box(F, p0, p1, 7.72, 7.84, -0.1, 0.2, 'metal', STEEL);
  // sawtooth louvres: 10 bays, 4 tilted panels each
  const bays = 10, q0 = p0 + 0.3, bw = (p1 - 0.1 - q0) / bays, rh = (yF - 7.84) / 4;
  for (let i = 0; i < bays; i++) {
    const s0 = q0 + i * bw, s1 = s0 + bw;
    for (let j = 0; j < 4; j++) {
      const y0 = 7.84 + j * rh, y1 = y0 + rh - 0.07;
      cuad(P(F, s0, 0.1, y0), P(F, s1 - 0.04, 0.56, y0), P(F, s1 - 0.04, 0.42, y1), P(F, s0, -0.03, y1),
           'metal', (i + j) % 2 ? 0x596068 : 0x4b5159);
      cuad(P(F, s0, 0.1, y0), P(F, s1 - 0.04, 0.56, y0), P(F, s1 - 0.04, 0.56, y0 + 0.05), P(F, s0, 0.1, y0 + 0.05),
           'metal', 0x8a9197);
    }
    cuad(P(F, s1 - 0.04, -0.1, 7.84), P(F, s1 - 0.04, 0.57, 7.84), P(F, s1 - 0.04, 0.43, yF), P(F, s1 - 0.04, -0.1, yF), 'metal', 0x34393e);
    cuad(P(F, s0, 0, yF), P(F, s1 - 0.04, 0.43, yF), P(F, s1 - 0.04, -0.1, yF + 0.02), P(F, s0, -0.1, yF + 0.02), 'metal', 0x62676b);
  }

  // ---- service volumes on the rear roof ----
  caja(11, 14.5, TOP, 8.9, 15, 18.4, 'liso', 0xc9c6bc);
  caja(10.9, 14.6, 8.9, 9.05, 14.9, 18.5, 'concreto', 0x8a8a84);
  caja(12.2, 13.1, TOP, 8.6, 14.93, 15.02, 'metal', 0x6a6e70);
  caja(6.2, 7.6, TOP, 7.6, 16, 17.2, 'metal', 0xa9adaf);
  caja(8.2, 9.6, TOP, 7.6, 16, 17.2, 'metal', 0xa9adaf);
}
