export const medidas = { ancho: 50.3, fondo: 126.8, alto: 44.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The lot is rotated about 5 degrees: local axes u (along facade), v (depth)
  const C = 0.9959, S = 0.0902;
  const P = (u, y, v) => [21.6 + u * C - v * S, y, u * S + v * C];

  const BR = 0x80644f, BR2 = 0x8a6d57, SP = 0x67503f, BASE = 0xc0ad8c;
  const GL = 0x6d8790, GL2 = 0xa6c0ca, GD = 0x2f3b40, FR = 0x2e2b29, RAIL = 0x9db9c4;
  const N = 14, H = 2.75, Y0 = 3.0, TOP = 42.2;

  // Each face maps (a along, y, d outward) to world
  const fr = (a, y, d) => P(a, y, 0.7 - d);
  const lf = (a, y, d) => P(-d, y, a);
  const rt = (a, y, d) => P(28.4 + d, y, a);
  const rt2 = (a, y, d) => P(21.5 + d, y, a);
  const bw = (a, y, d) => P(a, y, 25.1 + d);
  const bk = (a, y, d) => P(a, y, 35.5 + d);

  const q = (f, a0, a1, y0, y1, d, m, c) =>
    cuad(f(a0, y0, d), f(a1, y0, d), f(a1, y1, d), f(a0, y1, d), m, c);
  const side = (f, a, y0, y1, d0, d1, m, c) =>
    cuad(f(a, y0, d0), f(a, y0, d1), f(a, y1, d1), f(a, y1, d0), m, c);
  const hor = (f, a0, a1, d0, d1, y, m, c) =>
    cuad(f(a0, y, d1), f(a1, y, d1), f(a1, y, d0), f(a0, y, d0), m, c);
  const box = (f, a0, a1, y0, y1, d0, d1, m, c, under) => {
    q(f, a0, a1, y0, y1, d1, m, c);
    side(f, a0, y0, y1, d0, d1, m, c);
    side(f, a1, y0, y1, d0, d1, m, c);
    hor(f, a0, a1, d0, d1, y1, m, c);
    if (under) hor(f, a0, a1, d0, d1, y0, m, c);
  };
  const T = (u0, u1, v0, v1, y, m, c) =>
    cuad(P(u0, y, v0), P(u1, y, v0), P(u1, y, v1), P(u0, y, v1), m, c);

  // Tall window: large pane above, fixed pane below
  const tall = (f, a0, a1, y, d) => {
    q(f, a0, a1, y + 0.2, y + 2.5, d + 0.05, 'metal', FR);
    q(f, a0 + 0.07, a1 - 0.07, y + 0.95, y + 2.43, d + 0.1, 'vidrio', GL);
    q(f, a0 + 0.07, a1 - 0.07, y + 0.27, y + 0.88, d + 0.1, 'vidrio', 0x7d969e);
  };
  const small = (f, a0, a1, y, d) => {
    const m = (a0 + a1) / 2;
    q(f, a0, a1, y + 1.2, y + 2.5, d + 0.05, 'metal', FR);
    q(f, a0 + 0.06, m - 0.03, y + 1.26, y + 2.44, d + 0.1, 'vidrio', GL2);
    q(f, m + 0.03, a1 - 0.06, y + 1.26, y + 2.44, d + 0.1, 'vidrio', 0x8fabb6);
  };
  // Full-height recessed balcony column
  const balconies = (f, a0, a1, o0, o1, db, d) => {
    box(f, a0, o0, Y0, 42.9, db, d, 'ladrillo', BR2, true);
    box(f, o1, a1, Y0, 42.9, db, d, 'ladrillo', BR2, true);
    const last = Y0 + (N - 1) * H + 2.15;
    box(f, o0, o1, last, 42.9, db, d, 'ladrillo', BR2, true);
    q(f, a0, a1, Y0, 42.9, db, 'liso', 0x4b3f36);
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H, yb = Math.max(Y0, y - 0.6), yt = y + 0.3;
      box(f, o0 - 0.25, o1, yb, yt, db, d + 0.1, 'ladrillo', BR, true);
      const n = 4, w = (o1 - o0) / n;
      for (let k = 0; k < n; k++) {
        q(f, o0 + k * w + 0.06, o0 + (k + 1) * w - 0.06, yt, y + 2.1, db + 0.06, 'vidrio', GD);
        q(f, o0 + k * w + 0.04, o0 + (k + 1) * w - 0.04, yt, yt + 0.72, d + 0.02, 'vidrio', RAIL);
      }
      q(f, o0, o1, yt + 0.72, yt + 0.78, d + 0.03, 'metal', 0x4a4a48);
      for (let k = 1; k < n; k++)
        q(f, o0 + k * w - 0.04, o0 + k * w + 0.04, yt, yt + 0.72, d + 0.03, 'metal', 0x4a4a48);
    }
  };

  // ---------- FINISHED FRONT TOWER ----------
  // Concrete base
  q(fr, 0.5, 28.4, 0, Y0, -0.3, 'concreto', BASE);
  q(lf, 1.0, 35.5, 0, Y0, -0.5, 'concreto', BASE);
  q(rt, 1.0, 25.1, 0, Y0, 0, 'concreto', BASE);
  q(bw, 21.5, 28.4, 0, Y0, 0, 'concreto', BASE);
  q(rt2, 25.1, 35.5, 0, Y0, 0, 'concreto', BASE);
  q(bk, 0.5, 21.5, 0, Y0, 0, 'concreto', BASE);
  // Walls behind the piers
  q(fr, 0.5, 12.6, Y0, TOP, -0.3, 'liso', SP);
  q(fr, 21.8, 28.4, Y0, TOP, -0.3, 'liso', SP);
  q(lf, 1.0, 35.5, Y0, TOP, -0.5, 'liso', SP);
  q(rt, 1.0, 25.1, Y0, TOP, 0, 'liso', SP);
  q(bw, 21.5, 28.4, Y0, TOP, 0, 'ladrillo', BR);
  q(rt2, 25.1, 35.5, Y0, TOP, 0, 'ladrillo', BR);
  q(bk, 0.5, 21.5, Y0, TOP, 0, 'ladrillo', BR);
  // Roof
  T(0.5, 28.4, 1.8, 25.1, 41.7, 'concreto', 0x8c8981);
  T(0.5, 21.5, 25.1, 35.5, 41.7, 'concreto', 0x8c8981);
  T(0.5, 12.6, 1.0, 1.8, 41.7, 'concreto', 0x8c8981);
  T(21.8, 28.4, 1.0, 1.8, 41.7, 'concreto', 0x8c8981);
  // Lift and stair housing
  const mr = (a, y, d) => P(a, y, 15 - d);
  box(mr, 9, 17, 41.7, 44.6, -7, 0, 'ladrillo', BR);
  q(mr, 9, 17, 41.7, 44.6, -7, 'ladrillo', BR);

  // Front piers
  box(fr, 0, 6.2, Y0, 42.6, -0.3, 0, 'ladrillo', BR, true);
  box(fr, 9.7, 11.3, Y0, 42.4, -0.3, 0, 'ladrillo', BR, true);
  box(fr, 25.1, 28.7, Y0, 42.3, -0.3, 0, 'ladrillo', BR, true);
  // Front central balconies
  balconies(fr, 12.6, 21.8, 13.0, 20.3, -1.1, 0.55);

  // Left piers and fins
  box(lf, 0.7, 1.3, Y0, 42.6, -0.5, 0, 'ladrillo', BR2, true);
  box(lf, 3.8, 5.6, Y0, 42.6, -0.5, 0, 'ladrillo', BR2, true);
  box(lf, 6.6, 8.4, Y0, 42.4, -0.5, 0, 'ladrillo', BR2, true);
  box(lf, 26.6, 28.4, Y0, 42.4, -0.5, 0, 'ladrillo', BR2, true);
  box(lf, 31.2, 35.5, Y0, 42.4, -0.5, 0, 'ladrillo', BR2, true);
  balconies(lf, 11.5, 24, 13.2, 22.7, -0.52, 1.1);

  // Right piers
  [[0.7, 5], [8.2, 10.3], [11.7, 14], [17.2, 25.1]].forEach(r =>
    box(rt, r[0], r[1], Y0, 42.3, 0, 0.3, 'ladrillo', BR, true));

  // Windows on every storey
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    tall(fr, 6.3, 7.9, y, -0.3);
    tall(fr, 8.0, 9.6, y, -0.3);
    small(fr, 11.4, 12.45, y, -0.3);
    tall(fr, 22.1, 23.7, y, -0.3);
    small(fr, 23.95, 25.0, y, -0.3);

    tall(lf, 1.4, 3.7, y, -0.5);
    small(lf, 5.65, 6.55, y, -0.5);
    tall(lf, 8.6, 11.2, y, -0.5);
    tall(lf, 24.2, 26.5, y, -0.5);
    tall(lf, 28.6, 31.0, y, -0.5);

    tall(rt, 5.1, 6.6, y, 0);
    tall(rt, 6.7, 8.1, y, 0);
    small(rt, 10.45, 11.55, y, 0);
    tall(rt, 14.1, 15.6, y, 0);
    tall(rt, 15.7, 17.1, y, 0);

    tall(bw, 23.6, 25.6, y, 0);
    tall(rt2, 28, 30, y, 0);
    small(rt2, 31.8, 32.9, y, 0);

    tall(bk, 3, 4.6, y, 0);
    tall(bk, 4.7, 6.3, y, 0);
    small(bk, 8.4, 9.5, y, 0);
    small(bk, 12.5, 13.6, y, 0);
    tall(bk, 15.7, 17.3, y, 0);
    tall(bk, 17.4, 19, y, 0);
  }

  // Ground floor: ventilation slots and glazed entrance
  [[1.2, 3.4], [4, 6.2], [13.4, 15.6], [16.2, 18.4], [19, 21.2], [22.4, 24.4], [25.4, 27.6]].forEach(r => {
    q(fr, r[0], r[1], 0.7, 1.7, -0.25, 'metal', FR);
    q(fr, r[0] + 0.08, r[1] - 0.08, 0.78, 1.62, -0.2, 'vidrio', GD);
  });
  q(fr, 7.4, 11.8, 0, 2.6, -0.25, 'metal', FR);
  for (let k = 0; k < 4; k++)
    q(fr, 7.5 + k * 1.07, 8.48 + k * 1.07, 0.08, 2.5, -0.2, 'vidrio', GL);
  box(fr, 7.1, 12.1, 2.7, 2.95, -0.3, 0.45, 'concreto', 0xb5a68b, true);
  for (let k = 0; k < 9; k++) {
    const a = 2 + k * 3.7;
    q(lf, a, a + 2.3, 0.7, 1.7, -0.45, 'metal', FR);
    q(lf, a + 0.08, a + 2.22, 0.78, 1.62, -0.4, 'vidrio', GD);
  }

  // ---------- LOW LINK BETWEEN TOWERS ----------
  const lk = (a, y, d) => P(a, y, 35.5 + d);
  box(lk, 0.5, 21.4, 0, 3, 0, 12.7, 'concreto', 0xa99b84);

  // ---------- REAR TOWER, UNDER CONSTRUCTION ----------
  const U0 = -12.9, U1 = 21.4, V0 = 47, V1 = 90;
  const CO = 0x9c907d, PI = 0x927e67, DK = 0x2d2926;
  const f2 = (a, y, d) => P(a, y, V0 - d);
  const l2 = (a, y, d) => P(U0 - d, y, a);
  const r2 = (a, y, d) => P(U1 + d, y, a);
  const b2 = (a, y, d) => P(a, y, V1 + d);
  // Dark recessed interior
  q(f2, U0 + 1.3, U1 - 1.3, 0, 41.3, -1.3, 'liso', DK);
  q(b2, U0 + 1.3, U1 - 1.3, 0, 41.3, -1.3, 'liso', DK);
  q(l2, V0 + 1.3, V1 - 1.3, 0, 41.3, -1.3, 'liso', DK);
  q(r2, V0 + 1.3, V1 - 1.3, 0, 41.3, -1.3, 'liso', DK);
  // Floor slabs
  for (let i = 0; i <= N; i++) {
    const y = Y0 + i * H, yb = y - 0.32;
    q(f2, U0, U1, yb, y, -0.12, 'concreto', CO);
    q(b2, U0, U1, yb, y, -0.12, 'concreto', CO);
    q(l2, V0, V1, yb, y, -0.12, 'concreto', CO);
    q(r2, V0, V1, yb, y, -0.12, 'concreto', CO);
    T(U0 + 0.12, U1 - 0.12, V0 + 0.12, V1 - 0.12, y, 'concreto', CO);
    T(U0 + 0.12, U1 - 0.12, V0 + 0.12, V1 - 0.12, yb, 'concreto', 0x82786a);
  }
  // Clad piers on the lower storeys, bare columns on the top four
  const yp = Y0 + 10 * H, yt2 = Y0 + N * H;
  const piers = (f, list) => list.forEach(r => {
    box(f, r[0], r[1], 0, yp, -1.3, 0, 'ladrillo', PI);
    const m = (r[0] + r[1]) / 2;
    box(f, m - 0.25, m + 0.25, yp, yt2, -1.3, -0.15, 'concreto', CO);
  });
  const fp = [[-12.9, -11.3], [-9.2, -7.6], [-6.3, -4.7], [-2.6, -1], [1.2, 5.6], [7.4, 9], [10.8, 12.4], [14.4, 16], [18, 21.4]];
  const sp = [[47, 49.2], [51.2, 52.8], [54.4, 56], [58.4, 65], [66.8, 68.2], [70, 71.6], [73.8, 80], [81.8, 83.4], [85.4, 90]];
  piers(f2, fp);
  piers(b2, fp);
  piers(l2, sp);
  piers(r2, sp);
  // Work platform below the open storeys
  box(f2, U0 - 0.3, U1, yp, yp + 0.9, -0.2, 0.5, 'metal', 0x5f7f8c, true);
  box(l2, V0, V1 - 0.5, yp, yp + 0.9, -0.2, 0.3, 'metal', 0x5f7f8c, true);
  // Blue protective sheeting
  q(f2, -5.5, 1.5, yp + 4.2, yt2, 0.02, 'liso', 0x2a5d93);
  q(f2, -4, 1.5, yp + 2.6, yp + 4.2, 0.02, 'liso', 0x2c7f86);
  for (let k = 0; k < 8; k++) {
    const a = U0 + k * 4.25, b = a + 4.25, dy = k % 2 ? 0.45 : 0;
    cuad(f2(a, 6.2 - dy, 0.02), f2(b, 5.75 + dy, 0.02), f2(b, 5.2 + dy, 0.9), f2(a, 5.65 - dy, 0.9), 'liso', 0x2b6f9e);
  }
  // Starter columns on the unfinished roof
  for (let k = 0; k < 6; k++) {
    const a = -12.4 + k * 6.4;
    box(f2, a, a + 0.3, yt2, yt2 + 1.3, -1, -0.7, 'concreto', CO);
  }

  // ---------- LOW REAR VOLUME ----------
  const lb = (a, y, d) => P(a, y, 90 + d);
  box(lb, 0.4, 21.4, 0, 4, 0, 25.5, 'concreto', 0xa99b84);
  for (let k = 0; k < 5; k++) {
    const a = 1.6 + k * 4;
    q(lb, a, a + 2.8, 1, 3, 25.55, 'metal', FR);
    q(lb, a + 0.1, a + 2.7, 1.1, 2.9, 25.6, 'vidrio', GL);
  }
}
