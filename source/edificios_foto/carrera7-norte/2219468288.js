export const medidas = { ancho: 51.0, fondo: 38.8, alto: 23.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5633f, BR2 = 0x8c5136, MARCO = 0x2a2724, NEGRO = 0x24272a, GRIS = 0x8d8a84;
  const VID = [0x5f727c, 0xb4bfbe, 0x37444c, 0x8c9ba0, 0x4b5b64];
  const H = 21.9, S = 2.8, Y0 = 1.4, YT = Y0 + 6 * S; // YT = terrace level
  const fl = k => Y0 + S * k;

  // Oblique wall frame: u runs left to right seen from outside, d is outward
  const cara = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L;
    return { L, p: (u, y, d) => [ax + dx * u + dz * d, y, az + dz * u - dx * d] };
  };
  const quad = (f, u0, u1, y0, y1, d, m, c) =>
    cuad(f.p(u0, y0, d), f.p(u1, y0, d), f.p(u1, y1, d), f.p(u0, y1, d), m, c);
  const obox = (f, u0, u1, y0, y1, d0, d1, m, c, back) => {
    quad(f, u0, u1, y0, y1, d1, m, c);
    cuad(f.p(u0, y0, d0), f.p(u0, y0, d1), f.p(u0, y1, d1), f.p(u0, y1, d0), m, c);
    cuad(f.p(u1, y0, d1), f.p(u1, y0, d0), f.p(u1, y1, d0), f.p(u1, y1, d1), m, c);
    cuad(f.p(u0, y1, d1), f.p(u1, y1, d1), f.p(u1, y1, d0), f.p(u0, y1, d0), m, c);
    if (y0 > 0.01) cuad(f.p(u0, y0, d0), f.p(u1, y0, d0), f.p(u1, y0, d1), f.p(u0, y0, d1), m, c);
    if (back) cuad(f.p(u1, y0, d0), f.p(u0, y0, d0), f.p(u0, y1, d0), f.p(u1, y1, d0), m, c);
  };
  // Window: dark projecting frame with panes; cuts are fractions of the width
  const win = (f, u0, u1, y0, y1, d, cuts, seed) => {
    obox(f, u0, u1, y0, y1, d - 0.06, d + 0.06, 'metal', MARCO);
    const c = [0].concat(cuts, [1]), g = 0.05, w = u1 - u0;
    for (let i = 0; i < c.length - 1; i++) {
      quad(f, u0 + w * c[i] + g, u0 + w * c[i + 1] - g, y0 + g, y1 - g, d + 0.08,
        'vidrio', VID[(seed + (i === 1 ? 2 : 0)) % 5]);
    }
    obox(f, u0 - 0.06, u1 + 0.06, y0 - 0.12, y0, d - 0.03, d + 0.09, 'ladrillo', BR2);
  };
  const prisma = (pts, y0, y1, yr) => {
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'ladrillo', BR);
    }
    for (let i = 1; i < n - 1; i += 2) {
      const a = pts[0], b = pts[i], c = pts[i + 1], e = pts[Math.min(i + 2, n - 1)];
      cuad([a[0], yr, a[1]], [b[0], yr, b[1]], [c[0], yr, c[1]], [e[0], yr, e[1]], 'concreto', GRIS);
    }
  };

  // ---------- MASSING ----------
  prisma([[1.405, 29.2], [2.5, 16.95], [18.12, 1.71], [49.22, 4.8], [50.08, 29.2]], 0, H, H - 0.6);
  prisma([[2.5, 16.95], [2.8, 13.6], [16, 0.7], [18.9, 0.99]], 0, YT, YT);
  prisma([[2.4, 38.2], [3.2, 29.2], [11, 29.2], [11, 38.2]], 0, YT + 0.4, YT);
  prisma([[11, 38.2], [11, 29.2], [50.08, 29.2], [50.4, 38.2]], 0, H, H - 0.6);

  const FR = cara(16, 0.7, 49.2, 4.0);       // main street facade
  const CH = cara(2.8, 13.6, 16, 0.7);       // chamfered corner
  const IZ = cara(1.405, 29.2, 2.8, 13.6);   // left wing
  const IB = cara(2.4, 38.2, 3.2, 29.2);     // recessed rear of the left wing
  const DE = cara(49.22, 4.0, 50.4, 38.2);   // right side
  const AT = cara(2.5, 16.95, 18.12, 1.71);  // set-back top floor

  // ---------- MAIN FACADE ----------
  obox(FR, 0, 6.4, 0, H, -0.9, 0, 'ladrillo', BR, true);
  obox(FR, 13.6, 27.6, 0, H, -0.85, -0.15, 'ladrillo', BR);
  obox(FR, 22.2, 23.0, 0, H, -0.2, 0.03, 'ladrillo', BR);
  obox(FR, 27.6, 29.0, 0, H, -0.85, 0.03, 'ladrillo', BR);
  obox(FR, 29.0, FR.L, 0, H, -0.85, -0.3, 'ladrillo', BR);
  const cols = [
    [2.2, 5.6, 0, [0.28, 0.72]],
    [7.2, 9.2, -0.8, [0.65]],
    [10.6, 12.8, -0.8, [0.65]],
    [14.6, 17.4, -0.15, [0.3]],
    [18.8, 21.6, -0.15, [0.3]],
    [23.6, 26.9, -0.15, [0.5, 0.8]],
    [29.4, 32.8, -0.3, [0.2, 0.7]]
  ];
  for (let k = 0; k < 7; k++) {
    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      win(FR, c[0], c[1], fl(k) + 0.8, fl(k) + 2.45, c[2], c[3], i * 3 + k * 2 + (i * k) % 3);
    }
  }
  // semi-basement windows
  for (const i of [0, 3, 4, 5]) {
    const c = cols[i];
    win(FR, c[0] + 0.5, c[1] - 0.5, 0.4, 1.05, c[2], [0.5], 2);
  }
  // copings
  const cop = (f, a, b, d, y) => obox(f, a, b, y, y + 0.12, d - 0.3, d + 0.05, 'ladrillo', BR2, true);
  cop(FR, 0, 6.4, 0, H);
  cop(FR, 6.4, 13.6, -0.8, H);
  cop(FR, 13.6, 27.6, -0.15, H);
  cop(FR, 27.6, 29.0, 0.03, H);
  cop(FR, 29.0, FR.L, -0.3, H);

  // ---------- CHAMFERED CORNER ----------
  const W = CH.L;
  // dark glazed strips at both ends
  const strips = [[0.35, 3.75], [W - 3.75, W - 0.35]];
  for (let s = 0; s < 2; s++) {
    const a = strips[s][0], b = strips[s][1];
    obox(CH, a, b, Y0 - 0.2, YT, -0.05, 0.05, 'metal', NEGRO);
    for (let k = 0; k < 6; k++) {
      const y = fl(k), w = (b - a) / 3;
      for (let i = 0; i < 3; i++) {
        quad(CH, a + w * i + 0.05, a + w * (i + 1) - 0.05, y + 0.65, y + 2.6, 0.09,
          'vidrio', VID[(s * 2 + k + (i === 1 ? 2 : 0)) % 5]);
      }
      obox(CH, a, b, y + 0.52, y + 0.62, 0.03, 0.16, 'metal', 0x3c4043);
      if (s === 0) obox(CH, a, b, y - 0.12, y + 0.06, 0.03, 0.3, 'liso', 0x4a4542);
    }
  }
  // polygonal bay windows
  const bays = [3.9, W - 7.1];
  const YB = Y0 - 0.3, YC = YT + 0.45, DP = 1.1;
  for (let s = 0; s < 2; s++) {
    const a = bays[s];
    const pt = [[a, 0], [a + 0.85, DP], [a + 2.35, DP], [a + 3.2, 0]];
    for (let i = 0; i < 3; i++) {
      const p = pt[i], q = pt[i + 1];
      const A = CH.p(p[0], 0, p[1]), B = CH.p(q[0], 0, q[1]);
      const f = cara(A[0], A[2], B[0], B[2]);
      quad(f, 0, f.L, YB, YC, 0, 'ladrillo', BR);
      for (let k = 0; k < 6; k++) {
        const y = fl(k);
        quad(f, 0.02, f.L - 0.02, y + 0.75, y + 2.5, 0.03, 'metal', MARCO);
        quad(f, 0.08, f.L - 0.08, y + 0.82, y + 2.43, 0.06, 'vidrio', VID[(k * 2 + i + s) % 5]);
        obox(f, 0, f.L, y + 0.63, y + 0.75, -0.02, 0.06, 'ladrillo', BR2);
      }
    }
    for (const y of [YB, YC]) {
      cuad(CH.p(pt[0][0], y, 0), CH.p(pt[1][0], y, DP), CH.p(pt[2][0], y, DP), CH.p(pt[3][0], y, 0),
        'ladrillo', BR2);
    }
  }
  // small windows between the bays, with a slim central pier
  const m = W / 2;
  obox(CH, m - 0.28, m + 0.28, 0, YT + 0.4, -0.05, 0.12, 'ladrillo', BR);
  for (let k = 0; k < 6; k++) {
    win(CH, m - 1.75, m - 0.6, fl(k) + 1.0, fl(k) + 2.3, 0, [0.5], k + 2);
    win(CH, m + 0.6, m + 1.75, fl(k) + 1.0, fl(k) + 2.3, 0, [0.5], k * 2 + 2);
  }
  win(CH, m - 1.75, m - 0.6, 0.35, 1.0, 0, [0.5], 2);
  win(CH, m + 0.6, m + 1.75, 0.35, 1.0, 0, [0.5], 2);
  win(CH, 4.7, 6.3, 0.35, 0.95, 0, [0.5], 2);
  win(CH, W - 6.3, W - 4.7, 0.35, 0.95, 0, [0.5], 2);

  // terrace parapet and glass screens
  const TE = W - 3.8;
  obox(CH, 0, TE, YT, YT + 0.4, -0.25, 0, 'ladrillo', BR, true);
  const nP = 10;
  for (let i = 0; i <= nP; i++) {
    const u = 0.1 + (TE - 0.2) * i / nP;
    obox(CH, u - 0.04, u + 0.04, YT + 0.4, YT + 2.1, -0.17, -0.09, 'metal', 0x4b4f50, true);
    if (i < nP) {
      const u2 = 0.1 + (TE - 0.2) * (i + 1) / nP;
      quad(CH, u + 0.04, u2 - 0.04, YT + 0.4, YT + 2.0, -0.13, 'vidrio', i % 3 === 1 ? 0x9fb0b2 : 0x82969b);
    }
  }
  obox(CH, 0.06, TE, YT + 2.0, YT + 2.1, -0.17, -0.09, 'metal', 0x4b4f50, true);
  // full-height top room above the right glazed strip
  obox(CH, TE, W, YT, H, -2.3, 0, 'ladrillo', BR);
  win(CH, TE + 0.3, W - 0.3, YT + 0.4, YT + 2.6, 0, [0.33, 0.67], 1);
  cop(CH, TE, W, 0, H);
  // set-back top floor
  for (let i = 0; i < 4; i++) {
    const u = 1.6 + i * 4.0;
    win(AT, u, u + 2.9, YT + 0.15, YT + 2.45, 0, [0.33, 0.67], i + 1);
  }
  cop(AT, 0, AT.L, 0, H);

  // ---------- LEFT WING ----------
  const LI = IZ.L;
  obox(IZ, LI - 3.4, LI, YT, H, -0.5, 0, 'ladrillo', BR, true);
  obox(IZ, LI - 1.1, LI, 0, H + 1.0, -0.9, 0.2, 'ladrillo', BR, true);
  obox(IZ, 0, 1.3, 0, H + 1.0, -0.9, 0.2, 'ladrillo', BR, true);
  obox(IZ, 7.0, 7.6, 0, H, -0.05, 0.12, 'ladrillo', BR);
  for (let k = 0; k < 7; k++) {
    win(IZ, 2.6, 6.2, fl(k) + 0.8, fl(k) + 2.45, 0, [0.33, 0.67], k + 1);
    win(IZ, 8.8, 13.0, fl(k) + 0.8, fl(k) + 2.45, 0, [0.33, 0.67], k * 2);
  }
  cop(IZ, 1.3, LI - 1.1, 0, H);
  // ground-level glazed entrance
  obox(IZ, 9.2, 12.6, 0, 1.95, -0.05, 0.06, 'metal', MARCO);
  for (let i = 0; i < 3; i++) {
    quad(IZ, 9.28 + i * 1.1, 10.3 + i * 1.1, 0.06, 1.86, 0.09, 'vidrio', VID[i === 1 ? 2 : 0]);
  }
  obox(IZ, 9.0, 12.8, 1.95, 2.08, -0.05, 0.4, 'concreto', 0x9c958a);
  win(IZ, 3.0, 5.8, 0.35, 1.05, 0, [0.5], 2);

  // recessed lower rear piece
  for (let k = 0; k < 6; k++) {
    win(IB, 0.9, 3.9, fl(k) + 0.8, fl(k) + 2.45, 0, [0.5], k + 3);
    obox(IB, 5.2, 8.6, fl(k) - 0.1, fl(k) + 0.6, -0.05, 0.08, 'metal', NEGRO);
    win(IB, 5.2, 8.6, fl(k) + 0.72, fl(k) + 2.6, 0, [0.33, 0.67], k);
  }
  cop(IB, 0, IB.L, 0, YT + 0.4);
  for (let i = 0; i < 5; i++) {
    const u = 0.1 + i * 1.75;
    obox(IB, u, u + 0.06, YT + 0.5, YT + 1.5, -0.18, -0.12, 'metal', 0x4b4f50, true);
    quad(IB, u + 0.06, u + 1.7, YT + 0.5, YT + 1.4, -0.15, 'vidrio', 0x8fa2a6);
  }
  ventana('izq', 30.6, 33.4, YT + 0.2, YT + 2.45, 11, { vidrio: VID[0], marco: MARCO, nx: 3 });
  ventana('izq', 34.6, 37.2, YT + 0.2, YT + 2.45, 11, { vidrio: VID[3], marco: MARCO, nx: 2 });

  // ---------- RIGHT SIDE ----------
  for (let k = 0; k < 7; k++) {
    for (let i = 0; i < 5; i++) {
      const u = 3.0 + i * 6.4, w = i % 2 ? 1.5 : 3.0;
      win(DE, u, u + w, fl(k) + 0.8, fl(k) + 2.45, 0, i % 2 ? [0.5] : [0.33, 0.67], i * 2 + k);
    }
  }
  cop(DE, 0.8, DE.L, 0, H);

  // ---------- BACK ----------
  rejilla(3.2, 49.8, Y0, Y0 + 7 * S, 9, 7, (a0, a1, y0, y1, i, j) => {
    if (i < 2 && y0 > YT - 0.5) return;
    const c = (a0 + a1) / 2, w = i % 3 === 1 ? 0.8 : 1.55;
    if (c - w < 11.2 && c + w > 10.8) return;
    ventana('fondo', c - w, c + w, y0 + 0.8, y0 + 2.45, 38.2,
      { vidrio: VID[(i * 2 + j) % 5], marco: MARCO, nx: i % 3 === 1 ? 1 : 2 });
  }, { margenX: 0, margenY: 0 });
  caja(11, 50.38, H, H + 0.12, 37.9, 38.24, 'ladrillo', BR2);

  // ---------- ROOF ----------
  const R = H - 0.6;
  // chimneys seen above the parapet
  obox(FR, 0.1, 1.5, H, H + 0.95, -0.9, 0, 'ladrillo', BR, true);
  obox(FR, 27.6, 29.0, H, H + 0.95, -0.85, 0.03, 'ladrillo', BR, true);
  obox(DE, 20, 21.4, R, H + 0.95, -1.0, -0.05, 'ladrillo', BR, true);
  // lift and machine rooms, skylights
  caja(21, 27, R, H + 0.9, 17, 22, 'ladrillo', BR);
  techo(20.9, 27.1, 16.9, 22.1, H + 0.95, 'concreto', 0x99958d);
  caja(36, 40.5, R, H + 0.7, 20, 24, 'ladrillo', BR);
  caja(29.5, 33.5, R, R + 0.5, 11, 14, 'concreto', GRIS);
  techo(29.7, 33.3, 11.2, 13.8, R + 0.53, 'vidrio', 0x7f9298);
  caja(14, 17, R, R + 0.5, 20, 24, 'concreto', GRIS);
  techo(14.2, 16.8, 20.2, 23.8, R + 0.53, 'vidrio', 0x7f9298);
}
