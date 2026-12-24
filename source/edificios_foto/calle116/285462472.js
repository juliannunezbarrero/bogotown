export const medidas = { ancho: 72.0, fondo: 81.2, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb87553, BR2 = 0xa9684a, GR = 0x6b7069, GRO = 0x565b56, YE = 0xc79d48, BL = 0x2b509e;
  const MA = 0x3b3c3a, VI = 0x8d999e, RO = 0x7d7b76, OS = 0x3a2a24;
  const H = 17.4, HC = 17.7, FL = 2.65, N = 6;

  // ---------- helpers for oblique walls ----------
  // an edge runs left to right as seen from outside
  const edge = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L;
    return { ax, az, dx, dz, nx: dz, nz: -dx, L };
  };
  const P = (e, s, y, o) => [e.ax + e.dx * s + e.nx * o, y, e.az + e.dz * s + e.nz * o];
  const q = (e, s0, s1, y0, y1, o, m, c) =>
    cuad(P(e, s0, y0, o), P(e, s1, y0, o), P(e, s1, y1, o), P(e, s0, y1, o), m, c);
  const ob = (e, s0, s1, y0, y1, o0, o1, m, c, back) => {
    q(e, s0, s1, y0, y1, o1, m, c);
    cuad(P(e, s0, y0, o0), P(e, s0, y0, o1), P(e, s0, y1, o1), P(e, s0, y1, o0), m, c);
    cuad(P(e, s1, y0, o1), P(e, s1, y0, o0), P(e, s1, y1, o0), P(e, s1, y1, o1), m, c);
    cuad(P(e, s0, y1, o1), P(e, s1, y1, o1), P(e, s1, y1, o0), P(e, s0, y1, o0), m, c);
    cuad(P(e, s0, y0, o0), P(e, s1, y0, o0), P(e, s1, y0, o1), P(e, s0, y0, o1), m, c);
    if (back) q(e, s0, s1, y0, y1, o0, m, c);
  };
  // framed oblique window with n panes
  const win = (e, s0, s1, y0, y1, o, n, simple) => {
    if (simple) q(e, s0, s1, y0, y1, o + 0.03, 'metal', MA);
    else ob(e, s0, s1, y0, y1, o, o + 0.05, 'metal', MA);
    const g = 0.06, w = (s1 - s0 - g) / n;
    for (let i = 0; i < n; i++)
      q(e, s0 + g + i * w, s0 + (i + 1) * w, y0 + g, y1 - g, o + (simple ? 0.05 : 0.07), 'vidrio', VI);
  };
  const rails = (e, s0, s1, y, o) => {
    q(e, s0, s1, y + 0.72, y + 0.78, o + 0.1, 'metal', 0x2b2c2b);
    q(e, s0, s1, y + 0.4, y + 0.44, o + 0.1, 'metal', 0x2b2c2b);
  };

  // ---------- FRONT BLOCK (oblique) ----------
  const F = edge(2, 2.8, 9, 0.64);
  const R = edge(9, 0.64, 11.3, 13.1);

  q(F, 0, F.L, 0, H, 0, 'ladrillo', BR);
  // right wall with a real opening on the ground floor
  const h0 = 7.8, h1 = 9.6, hy0 = 1.7, hy1 = 3.6;
  q(R, 0, h0, 0, H, 0, 'ladrillo', BR);
  q(R, h1, R.L, 0, H, 0, 'ladrillo', BR);
  q(R, h0, h1, 0, hy0, 0, 'ladrillo', BR);
  q(R, h0, h1, hy1, H, 0, 'ladrillo', BR);
  q(R, h0, h1, hy0, hy1, -0.95, 'ladrillo', 0x7a4a36);
  cuad(P(R, h0, hy0, 0), P(R, h0, hy0, -0.95), P(R, h0, hy1, -0.95), P(R, h0, hy1, 0), 'ladrillo', BR2);
  cuad(P(R, h1, hy0, 0), P(R, h1, hy0, -0.95), P(R, h1, hy1, -0.95), P(R, h1, hy1, 0), 'ladrillo', BR2);
  cuad(P(R, h0, hy0, 0), P(R, h1, hy0, 0), P(R, h1, hy0, -0.95), P(R, h0, hy0, -0.95), 'concreto', GR);
  cuad(P(R, h0, hy1, 0), P(R, h1, hy1, 0), P(R, h1, hy1, -0.95), P(R, h0, hy1, -0.95), 'concreto', GRO);
  // left wall and roof
  pano('izq', 2.8, 8, 0, H, 2, 'ladrillo', BR);
  cuad([2, H, 2.8], [9, H, 0.64], [11.3, H, 13.1], [2, H, 13.1], 'concreto', RO);

  // grey base
  ob(F, 0, F.L, 0, 1.6, 0, 0.05, 'concreto', GR);
  ob(R, 0, 6.6, 0, 1.6, 0, 0.05, 'concreto', GR);
  // grey cornice
  ob(F, 0, F.L, 16.95, HC, -0.25, 0.06, 'concreto', GR, true);
  ob(R, 0, 9.2, 16.95, HC, -0.25, 0.06, 'concreto', GR, true);
  caja(1.95, 2.2, 16.95, HC, 2.85, 8, 'concreto', GR);

  // raised brick tower at the end of the block
  ob(R, 9.2, R.L, 17.0, 19.3, -3.6, 0.02, 'ladrillo', BR, true);
  ob(R, 9.15, R.L, 19.22, 19.38, -3.6, 0.05, 'concreto', GRO, true);

  // corner volume wrapping both faces
  const dot = F.nx * R.nx + F.nz * R.nz;
  const corner = (a, b, o, y0, y1, m, c) => {
    const k = o / (1 + dot);
    const C = y => [9 + (F.nx + R.nx) * k, y, 0.64 + (F.nz + R.nz) * k];
    const K = y => [9, y, 0.64];
    const A0 = y => P(F, F.L - a, y, 0), A = y => P(F, F.L - a, y, o);
    const B0 = y => P(R, b, y, 0), B = y => P(R, b, y, o);
    const w = (p, r) => cuad(p(y0), r(y0), r(y1), p(y1), m, c);
    w(A0, A); w(A, C); w(C, B); w(B, B0);
    for (const y of [y0, y1]) {
      cuad(A0(y), A(y), C(y), K(y), m, c);
      cuad(K(y), C(y), B(y), B0(y), m, c);
    }
  };
  corner(2.4, 2.6, 0.4, 1.5, HC, 'concreto', GR);
  for (let i = 0; i < N; i++) {
    if (i === 3) continue; // behind the yellow box
    const y0 = (i === 4 ? 12.95 : 1.75 + i * FL), y1 = 3.65 + i * FL;
    win(F, F.L - 2.32, F.L + 0.3, y0, y1, 0.4, 2);
    win(R, -0.3, 2.5, y0, y1, 0.4, 2);
    if (i !== 4) {
      rails(F, F.L - 2.32, F.L + 0.3, y0, 0.4);
      rails(R, -0.3, 2.5, y0, 0.4);
    }
  }
  // yellow corner box
  corner(3.0, 3.0, 0.92, 9.2, 12.9, 'liso', YE);
  win(F, F.L - 2.6, F.L - 0.7, 9.95, 11.85, 0.92, 2);
  win(R, 1.35, 2.9, 9.95, 11.85, 0.92, 2);
  rails(R, 1.35, 2.9, 9.95, 0.92);

  // front: column of windows, grey panels, vents, pipes
  for (let i = 0; i < N; i++) {
    const y = 2.2 + i * FL;
    win(F, 2.3, 4.25, y, y + 1.35, 0, 2);
    q(F, 2.3, 4.25, y - 0.7, y, 0.03, 'concreto', GR);
    q(F, 2.8, 3.05, y - 1.0, y - 0.76, 0.06, 'liso', 0x6b4030);
  }
  ob(F, 2.02, 2.09, 0, 16.6, 0, 0.08, 'metal', 0x8a5c48);
  ob(F, 2.16, 2.25, 0, 5.6, 0, 0.09, 'metal', 0x7c8488);

  // right face: second glazed bay
  ob(R, 4.0, 6.0, 1.0, HC, 0, 0.4, 'concreto', GR);
  for (let i = 0; i < N; i++) {
    const y0 = 1.75 + i * FL, y1 = y0 + 1.9;
    win(R, 4.08, 5.92, y0, y1, 0.4, 2);
    rails(R, 4.08, 5.92, y0, 0.4);
    // glazed return of the bay, facing the street
    cuad(P(R, 3.98, y0 + 0.05, 0.05), P(R, 3.98, y0 + 0.05, 0.37),
      P(R, 3.98, y1 - 0.05, 0.37), P(R, 3.98, y1 - 0.05, 0.05), 'vidrio', VI);
    if (i === 1 || i === 3) win(R, 6.0, 7.55, y0 + 0.45, y1, 0, 2);
  }
  // small windows, irregular as in the photos
  win(R, 7.9, 8.7, 15.1, 16.5, 0, 1);
  win(R, 6.7, 7.4, 12.85, 14.1, 0, 1);
  win(R, 8.3, 9.0, 12.9, 13.6, 0, 1);
  win(R, 8.8, 9.5, 10.3, 11.0, 0, 1);
  win(R, 8.4, 9.5, 7.7, 8.4, 0, 2);
  win(R, 8.8, 9.4, 4.7, 5.9, 0, 1);

  // left face of the front block: grey strip with windows
  pano('izq', 6.4, 7.8, 0, 16.95, 1.96, 'concreto', GR);
  for (let i = 0; i < N; i++)
    ventana('izq', 6.5, 7.7, 2.3 + i * FL, 3.4 + i * FL, 1.96, { vidrio: VI, marco: MA });

  // ---------- LONG WING ----------
  caja(0.15, 9, 0, H, 8, 15, 'ladrillo', BR);
  caja(0.15, 1.5, 0, H, 15, 17, 'ladrillo', BR);
  caja(9, 11.3, 0, H, 13.1, 15, 'ladrillo', BR);
  caja(1.5, 12.7, 0, H, 15, 67.3, 'ladrillo', BR);
  techo(1.6, 12.6, 15, 67.2, H + 0.02, 'concreto', RO);
  techo(0.4, 8.9, 8.3, 15, H + 0.02, 'concreto', RO);
  // brick parapet of the first left block
  caja(0.15, 0.4, H, HC, 8, 17, 'ladrillo', BR2);
  caja(0.4, 2.2, H, HC, 8, 8.25, 'ladrillo', BR2);

  // oblique link and projecting brick block on the right side
  cuad([11.3, 0, 13.1], [13.9, 0, 15], [13.9, H, 15], [11.3, H, 13.1], 'ladrillo', BR2);
  cuad([11.3, H, 13.1], [13.9, H, 15], [11.3, H, 15], [11.3, H, 14], 'concreto', RO);
  // windows of the oblique link, facing the street
  const K = edge(11.3, 13.1, 13.9, 15);
  for (let i = 0; i < N; i++)
    win(K, 0.35, 2.85, 2.2 + i * FL, 3.7 + i * FL, 0, 2);
  caja(12.7, 13.9, 0, H, 15, 20.5, 'ladrillo', BR);
  caja(13.65, 13.95, 16.95, HC, 15, 20.5, 'concreto', GR);
  caja(12.7, 13.65, 16.95, HC, 20.25, 20.5, 'concreto', GR);
  for (let i = 0; i < N; i++) {
    const y = 2.2 + i * FL;
    if (i > 0) ventana('der', 16.0, 17.2, y, y + 1.3, 13.9, { vidrio: VI, marco: MA, nx: 2 });
    if (i > 0) ventana('der', 18.6, 19.8, y, y + 1.3, 13.9, { vidrio: VI, marco: MA, nx: 2 });
  }
  ventana('der', 15.8, 20.0, 1.9, 3.4, 13.9, { vidrio: 0x4a5254, marco: MA, nx: 4 });

  // left side, first block: two columns of windows
  for (let i = 0; i < N; i++) {
    const y = 2.1 + i * FL;
    ventana('izq', 10.0, 11.4, y, y + 1.35, 0.15, { vidrio: VI, marco: MA, nx: 2 });
    ventana('izq', 13.4, 14.8, y, y + 1.35, 0.15, { vidrio: VI, marco: MA, nx: 2 });
  }

  // left side, following blocks separated by recessed grey stair strips
  const blocks = [[19.5, 31], [33.5, 45], [47.5, 58.5], [61, 67.3]];
  let prev = 17;
  blocks.forEach((b, k) => {
    const z0 = b[0], z1 = b[1];
    pano('izq', prev, z0, 0, H, 1.47, 'concreto', GR);
    caja(1.47, 1.75, H, HC, prev, z0, 'concreto', GR);
    for (let i = 0; i < N; i++)
      ventana('izq', prev + 0.4, z0 - 0.4, 1.4 + i * FL, 3.2 + i * FL, 1.47, { vidrio: VI, marco: MA });
    prev = z1;

    caja(0.6, 1.5, 0, 14.75, z0, z1, 'ladrillo', k % 2 ? BR2 : BR);
    caja(0.55, 1.5, 14.75, HC, z0, z1, 'concreto', GR);
    const long = z1 - z0 > 8;
    const bz0 = long ? z0 + 4.2 : z0 + 3.2, bz1 = bz0 + 2.8;
    caja(0.1, 0.6, 1.2, 16.95, bz0, bz1, 'concreto', GR);
    for (let i = 0; i < N; i++) {
      const y = 2.1 + i * FL, p = i === 5 ? 0.55 : 0.6;
      ventana('izq', z0 + 1.1, z0 + 2.6, y, y + 1.35, p, { vidrio: VI, marco: MA, nx: 2 });
      if (long) ventana('izq', z1 - 2.7, z1 - 1.2, y, y + 1.35, p, { vidrio: VI, marco: MA, nx: 2 });
      const yb = 1.75 + i * FL;
      ventana('izq', bz0 + 0.1, bz1 - 0.1, yb, yb + 1.9, 0.1, { vidrio: VI, marco: MA, saliente: 0.04, nx: 2 });
    }
    // coloured spandrels on the bays
    const col = k % 2 ? YE : BL;
    pano('izq', bz0, bz1, 6.3, 7.02, 0.07, 'liso', col);
    pano('izq', bz0, bz1, 11.6, 12.32, 0.07, 'liso', col);
  });

  // right side: repeating bays, coloured boxes and grey strips
  const D = 12.7, DB = 13.22;
  for (let k = 0; k < 4; k++) {
    const m = 21 + k * 11.5;
    const col = k % 2 ? BL : YE;
    caja(D - 0.25, D + 0.06, 16.95, HC, k === 0 ? 20.5 : m, m + 11.5, 'concreto', GR);
    pano('der', m, m + 10.3, 0, 1.6, D + 0.03, 'concreto', GR);
    // glazed bay
    caja(D, DB, 1.4, HC, m + 3, m + 6, 'concreto', GR);
    // coloured vertical box beside the bay
    const c0 = k % 2 ? 4.0 : 3.95, c1 = k % 2 ? 9.3 : 11.9;
    caja(D, DB + 0.12, c0, c1, m + 6, m + 8, 'liso', col);
    if (k % 2 === 0) caja(D, DB + 0.12, 14.5, 17.2, m + 6, m + 8, 'liso', BL);
    else caja(D, DB + 0.12, 11.9, 17.2, m + 6, m + 8, 'liso', YE);
    // recessed-looking grey stair strip
    pano('der', m + 10.3, m + 11.5, 0, 16.95, D + 0.03, 'concreto', GRO);
    for (let i = 0; i < N; i++) {
      const y = 2.2 + i * FL, yb = 1.75 + i * FL;
      ventana('der', m + 0.5, m + 2.3, y, y + 1.3, D, { vidrio: VI, marco: MA, nx: 2 });
      ventana('der', m + 3.1, m + 5.9, yb, yb + 1.9, DB, { vidrio: VI, marco: MA, nx: 2 });
      // glazed return of the bay, facing the street
      pano('frente', D + 0.05, DB - 0.04, yb + 0.05, yb + 1.85, m + 2.98, 'vidrio', VI);
      pano('der', m + 3.1, m + 5.9, yb + 0.72, yb + 0.78, DB + 0.1, 'metal', 0x2b2c2b);
      pano('der', m + 3.1, m + 5.9, yb + 0.4, yb + 0.44, DB + 0.1, 'metal', 0x2b2c2b);
      ventana('der', m + 8.7, m + 9.8, y, y + 1.3, D, { vidrio: VI, marco: MA });
      const mid = y + 0.65;
      const inBox = (mid > c0 && mid < c1) || (k % 2 === 0 ? mid > 14.5 : mid > 11.9);
      if (inBox) {
        pano('der', m + 6.5, m + 7.3, y, y + 1.3, DB + 0.14, 'metal', MA);
        pano('der', m + 6.57, m + 7.23, y + 0.07, y + 1.23, DB + 0.16, 'vidrio', VI);
      }
      pano('der', m + 10.55, m + 11.25, y + 0.2, y + 1.2, D + 0.05, 'vidrio', VI);
    }
    // stair and lift housings on the roof
    caja(5, 8.8, H, 19.0, m + 8, m + 11.3, 'ladrillo', BR2);
    caja(4.9, 8.9, 19.0, 19.15, m + 7.9, m + 11.4, 'concreto', GRO);
  }

  // ---------- BACK WING (follows the oblique outline) ----------
  caja(24.2, 47.5, 0, 17.2, 69.4, 79.3, 'ladrillo', BR);
  const pts = [[3.3, 67.5], [13.5, 67.3], [23.7, 69.1], [48.3, 65.2], [71.8, 75.3], [72.0, 77.7],
    [53.6, 78.2], [45.9, 80.2], [23.9, 79.6], [4.7, 81.0]];
  for (let k = 0; k < pts.length; k++) {
    const a = pts[k], b = pts[(k + 1) % pts.length];
    const e = edge(a[0], a[1], b[0], b[1]);
    q(e, 0, e.L, 0, 1.4, 0, 'concreto', GR);
    q(e, 0, e.L, 1.4, 16.95, 0, 'ladrillo', k % 2 ? BR : BR2);
    q(e, 0, e.L, 16.95, HC, 0, 'concreto', GR);
    if (k === 0 || k === 4) continue;             // joined to the long wing / blank end wall
    const front = k < 4;
    const n = Math.max(1, Math.floor(e.L / 3.5)), w = e.L / n;
    for (let j = 0; j < n; j++) {
      const c = (j + 0.5) * w;
      const bay = front && j % 3 === 1;
      if (bay) ob(e, c - 1.35, c + 1.35, 1.4, 17.3, 0, 0.35, 'concreto', GR);
      for (let i = 0; i < N; i++) {
        if (bay) win(e, c - 1.25, c + 1.25, 1.75 + i * FL, 3.65 + i * FL, 0.35, 2, true);
        else win(e, c - 0.75, c + 0.75, 2.2 + i * FL, 3.5 + i * FL, 0, front ? 2 : 1, true);
      }
      if (bay) q(e, c - 1.35, c + 1.35, 8.95, 9.65, 0.38, 'liso', k % 2 ? BL : YE);
    }
  }
  const r = (a, b, c, d) => cuad([a[0], H, a[1]], [b[0], H, b[1]], [c[0], H, c[1]], [d[0], H, d[1]], 'concreto', RO);
  r(pts[0], pts[1], pts[2], [13.5, 68.3]);
  r(pts[0], pts[2], pts[8], pts[9]);
  r(pts[2], pts[3], pts[7], pts[8]);
  r(pts[3], pts[4], pts[6], pts[7]);
  r(pts[4], pts[5], pts[6], [62.7, 76.75]);
  for (const x of [16, 33, 50]) {
    caja(x, x + 4, 17.1, 19.0, 72, 75.5, 'ladrillo', BR2);
    caja(x - 0.1, x + 4.1, 19.0, 19.15, 71.9, 75.6, 'concreto', GRO);
  }
}
