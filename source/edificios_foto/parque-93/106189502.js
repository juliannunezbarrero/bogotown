export const medidas = { ancho: 30.4, fondo: 33.2, alto: 22.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0714f, BR2 = 0x9a5f42, ST = 0xc6bba8, ST2 = 0xaaa193;
  const FR = 0xcdd1d2, GL = 0x7b8f9d, GD = 0x2c3336, DK = 0x2b2826, RAIL = 0x8d9498, RF = 0x8b8680;
  const H = 2.75, F0 = 3.0, N = 6, TOP = 20.6, ROOF = 20.1;
  const op = { vidrio: GL, marco: FR };
  const mx = (x) => 25 - x; // mirrors the left wing onto the right wing

  // ---------- main volumes ----------
  caja(2.2, 9, 0, F0, 0.3, 24, 'ladrillo', BR);
  caja(15.5, 22.8, 0, F0, 0.3, 24, 'ladrillo', BR);
  caja(9, 15.5, 0, F0, 1.9, 24, 'ladrillo', BR);
  caja(2, 9, F0, ROOF, 0, 24, 'ladrillo', BR);
  caja(15.5, 23, F0, ROOF, 0, 24, 'ladrillo', BR);
  caja(9, 15.5, F0, ROOF, 2.2, 24, 'ladrillo', BR);
  // rear side projections
  caja(0.6, 2, F0, ROOF, 12, 24, 'ladrillo', BR);
  caja(23, 24.4, F0, ROOF, 12, 24, 'ladrillo', BR);
  // low garage / podium bodies
  caja(0.05, 2.2, 0, F0, 5, 33.1, 'ladrillo', BR);
  caja(22.8, 30.35, 0, F0, 5, 33.05, 'ladrillo', BR);
  caja(2.2, 22.8, 0, F0, 24, 33.05, 'ladrillo', BR);
  techo(2.2, 22.8, 24.02, 33, F0 + 0.02, 'concreto', RF);
  techo(24.45, 30.3, 5.1, 33, F0 + 0.02, 'concreto', RF);
  caja(23, 30.35, F0, F0 + 0.3, 5, 5.2, 'ladrillo', BR2);
  caja(30.15, 30.35, F0, F0 + 0.3, 5.2, 33.05, 'ladrillo', BR2);
  // stepped piers beside the curved bay
  caja(9, 9.35, 0, 19.5, 0.9, 2.2, 'ladrillo', BR);
  caja(15.15, 15.5, 0, 19.5, 0.9, 2.2, 'ladrillo', BR);
  // straight brick crown over the bay
  caja(9, 15.5, 19.5, ROOF, 0, 2.2, 'ladrillo', BR);

  // ---------- roof and parapets ----------
  techo(2.2, 22.8, 0.2, 23.8, ROOF + 0.02, 'concreto', RF);
  caja(2, 23, ROOF, TOP, 0, 0.25, 'ladrillo', BR);
  caja(2, 23, TOP - 0.12, TOP, -0.08, 0, 'ladrillo', BR2);
  caja(2, 23, 19.62, 19.8, -0.08, 0, 'ladrillo', BR2);
  caja(0.6, 24.4, ROOF, TOP, 23.75, 24, 'ladrillo', BR);
  caja(2, 2.25, ROOF, TOP, 0.25, 12, 'ladrillo', BR);
  caja(22.75, 23, ROOF, TOP, 0.25, 12, 'ladrillo', BR);
  caja(0.6, 0.85, ROOF, TOP, 12, 23.75, 'ladrillo', BR);
  caja(24.15, 24.4, ROOF, TOP, 12, 23.75, 'ladrillo', BR);
  caja(0.85, 2.25, ROOF, TOP, 12, 12.25, 'ladrillo', BR);
  caja(22.75, 24.15, ROOF, TOP, 12, 12.25, 'ladrillo', BR);
  baranda('frente', 11, 22.5, TOP, 0.13, { alto: 0.6, color: FR, vidrio: 0xb9cbd2 });
  const chim = [[8.3, 9.1, 2.5, 4], [12, 12.5, 4, 5], [15.3, 16.1, 2.5, 4], [3.2, 4, 7, 8.6], [21, 21.8, 7, 8.6]];
  for (const c of chim) {
    caja(c[0], c[1], ROOF, 22, c[2], c[3], 'ladrillo', BR);
    caja(c[0] - 0.08, c[1] + 0.08, 22, 22.15, c[2] - 0.08, c[3] + 0.08, 'concreto', ST2);
  }
  caja(10, 15, ROOF, 22.3, 11, 16, 'ladrillo', BR);
  caja(9.9, 15.1, 22.3, 22.4, 10.9, 16.1, 'concreto', RF);

  // ---------- helpers ----------
  const wall = (a, b, y0, y1, m, c) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  const rail = (a, b, y, h) => {
    for (let i = 1; i <= 5; i++) {
      const yy = y + h * i / 5, t = i === 5 ? 0.06 : 0.03;
      wall(a, b, yy - t, yy, 'metal', RAIL);
    }
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const n = Math.max(1, Math.round(L / 1.1)), w = 0.04 / L;
    for (let i = 0; i <= n; i++) {
      const t0 = Math.min(i / n, 1 - w), t1 = t0 + w;
      wall([a[0] + dx * t0, a[1] + dz * t0], [a[0] + dx * t1, a[1] + dz * t1], y, y + h, 'metal', RAIL);
    }
  };

  // ---------- six upper floors: brick wings ----------
  for (let k = 0; k < N; k++) {
    const F = F0 + H * k, w0 = F + 1.1, w1 = F + 2.65;
    const cuts = [2.08, 4.75, 5.05, 5.35, 8.0, 8.3];
    for (let i = 0; i < 5; i++) {
      const g = { vidrio: i === 1 || i === 2 ? 0x596c78 : GL, marco: FR, grosor: 0.06, nx: i === 0 || i === 3 ? 2 : 1 };
      ventana('frente', cuts[i], cuts[i + 1], w0, w1, 0, g);
      ventana('frente', mx(cuts[i + 1]), mx(cuts[i]), w0, w1, 0, g);
    }
    // projecting soldier courses above and below the windows
    for (const s of [[2, 8.6], [16.4, 23]]) {
      caja(s[0], s[1], w0 - 0.22, w0 - 0.03, -0.08, 0, 'ladrillo', BR2);
      caja(s[0], s[1], F, F + 0.2, -0.08, 0, 'ladrillo', BR2);
    }
    // both side facades
    for (const s of [0, 1]) {
      const cara = s ? 'der' : 'izq';
      const X = (x) => s ? mx(x) : x;
      const p = X(2), q = X(0.6);
      ventana(cara, 0.08, 1.7, w0, w1, p, op);
      ventana(cara, 2.3, 5.6, F + 0.2, F + 2.5, p, { vidrio: 0x566872, marco: FR, nx: 3 });
      ventana(cara, 6.8, 8.7, w0, w1, p, { vidrio: GL, marco: FR, nx: 2 });
      ventana(cara, 9.4, 11.3, w0, w1, p, { vidrio: GL, marco: FR, nx: 2 });
      ventana(cara, 12.1, 15, w0, w1, q, { vidrio: GL, marco: FR, nx: 3 });
      ventana(cara, 16.4, 19, w0, w1, q, { vidrio: GL, marco: FR, nx: 2 });
      ventana(cara, 20.4, 23, w0, w1, q, { vidrio: GL, marco: FR, nx: 2 });
      ventana('frente', s ? 23.2 : 0.7, s ? 24.3 : 1.8, w0, w1, 12, op);
      pano(cara, 6, 11.95, w0 - 0.22, w0 - 0.03, p + (s ? 0.02 : -0.02), 'ladrillo', BR2);
      pano(cara, 12, 24, w0 - 0.22, w0 - 0.03, q + (s ? 0.02 : -0.02), 'ladrillo', BR2);
      // angled corner balcony in pale stone
      const A = [X(2), 1.95], B = [X(0.2), 2.7], C = [X(0.2), 5.9], D = [X(2), 5.9];
      wall(A, B, F, F + 0.75, 'concreto', ST);
      wall(B, C, F, F + 0.75, 'concreto', ST);
      wall(C, D, F, F + 0.75, 'concreto', ST);
      for (const y of [F, F + 0.15])
        cuad([A[0], y, A[1]], [B[0], y, B[1]], [C[0], y, C[1]], [D[0], y, D[1]], 'concreto', ST2);
      rail(A, B, F + 0.75, 0.6);
      rail(B, C, F + 0.75, 0.6);
      rail(C, D, F + 0.75, 0.6);
    }
    // back facade
    rejilla(1.2, 23.8, w0, w1, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 24, { vidrio: GL, marco: FR, nx: 2 });
    }, { margenX: 0.7, margenY: 0 });
  }

  // ---------- curved central bay: balconies alternate with glazed floors ----------
  const S = 10, xa = 9.35, xb = 15.15;
  const pt = (i, d) => {
    const t = i / S, u = 2 * t - 1;
    return [xa + (xb - xa) * t, 1.6 - 1.1 * (1 - u * u) - (d || 0)];
  };
  for (let k = 0; k < N; k++) {
    const F = F0 + H * k, open = k % 2 === 0, yb = F + 1.05;
    for (let i = 0; i < S; i++) {
      const a = pt(i), b = pt(i + 1);
      wall(a, b, F, yb, 'concreto', ST);
      const yt = open ? F + 0.15 : yb;
      for (const y of [F, yt])
        cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, 2.2], [a[0], y, 2.2], 'concreto', ST2);
      if (open) {
        for (let r = 1; r <= 5; r++) {
          const y = yb + 0.12 * r;
          wall(a, b, y - (r === 5 ? 0.06 : 0.03), y, 'metal', RAIL);
        }
      } else {
        const c = pt(i, 0.03), d = pt(i + 1, 0.03);
        wall(a, b, yb, F + H, 'vidrio', GL);
        wall(c, d, yb, yb + 0.07, 'metal', FR);
        wall(c, d, F + H - 0.08, F + H, 'metal', FR);
      }
    }
    for (let i = 0; i <= S; i++) {
      const c = pt(i, 0.03), thick = !open && (i === 3 || i === 7);
      const w = thick ? 0.09 : 0.025;
      wall([c[0] - w, c[1]], [c[0] + w, c[1]], yb, open ? yb + 0.6 : F + H, 'metal', open ? RAIL : FR);
    }
    if (open) {
      const g = { vidrio: 0x46545b, marco: FR };
      ventana('frente', 9.55, 11.5, F + 0.2, F + 2.35, 2.2, { vidrio: 0x46545b, marco: FR, nx: 2 });
      ventana('frente', 11.85, 13.75, F + 0.2, F + 2.35, 2.2, g);
      ventana('frente', 13.95, 15, F + 0.2, F + 2.35, 2.2, g);
    } else {
      // casements standing open
      for (const i of [3, 7]) {
        const c = pt(i, 0.03), e = [c[0] + 0.16, c[1] - 0.42];
        const y0 = yb + 0.12, y1 = F + H - 0.12;
        wall(c, e, y0, y1, 'vidrio', GL);
        wall(c, e, y0, y0 + 0.05, 'metal', FR);
        wall(c, e, y1 - 0.05, y1, 'metal', FR);
        wall([e[0] - 0.02, e[1]], [e[0] + 0.03, e[1]], y0, y1, 'metal', FR);
      }
    }
  }

  // ---------- ground floor, main facade ----------
  for (const s of [[2.2, 9, 2.4, 8.5], [15.5, 22.8, 16.1, 22.6]]) {
    ventana('frente', s[2], s[3], 2.35, 2.95, 0.3, { vidrio: GD, marco: 0xa9a59c, grosor: 0.05, nx: 6 });
    caja(s[0], s[1], 2.13, 2.32, 0.23, 0.3, 'ladrillo', BR2);
    pano('frente', s[0], s[1], 1.3, 1.5, 0.28, 'ladrillo', BR2);
    pano('frente', s[0], s[1], 0.35, 0.6, 0.28, 'ladrillo', BR2);
    pano('frente', s[0], s[1], 0, 0.15, 0.28, 'liso', DK);
  }
  ventana('izq', 0.5, 4.6, 2.35, 2.95, 2.2, { vidrio: GD, marco: 0xa9a59c, nx: 4 });
  ventana('der', 0.5, 4.6, 2.35, 2.95, 22.8, { vidrio: GD, marco: 0xa9a59c, nx: 4 });
  // lobby glazing and entrance
  ventana('frente', 9.38, 13, 0.65, 2.98, 1.9, { vidrio: GD, marco: 0xaab0b2, grosor: 0.05, nx: 5, ny: 3 });
  ventana('frente', 13, 14.4, 2.35, 2.98, 1.9, { vidrio: GD, marco: 0xaab0b2, grosor: 0.05, nx: 2 });
  ventana('frente', 13, 14.4, 0.32, 2.35, 1.9, { vidrio: 0x1f2527, marco: FR, nx: 2 });
  ventana('frente', 14.42, 15.13, 0.65, 2.98, 1.9, { vidrio: GD, marco: 0xaab0b2, grosor: 0.05, ny: 3 });
  caja(13.6, 13.64, 0.95, 1.65, 1.8, 1.9, 'metal', FR);
  caja(13.76, 13.8, 0.95, 1.65, 1.8, 1.9, 'metal', FR);
  caja(12.7, 15.1, 0, 0.16, 0.7, 1.9, 'liso', 0x4a4c50);
  caja(12.9, 14.5, 0.16, 0.32, 1.1, 1.9, 'liso', 0x3a3c40);
  aviso('frente', 10.6, 12.75, 0.32, 0.58, 1.87, 'NOGAL DEL MUSEO', { fondo: BR, tinta: 0xd5d5d2 });
  aviso('frente', 15.65, 16.75, 1.75, 2.08, 0.27, '93-51', { fondo: BR, tinta: 0xdededb });

  // ---------- garages ----------
  const porton = (a0, a1, col) => {
    caja(a0 - 0.06, a1 + 0.06, 0, 2.5, 4.96, 5, 'liso', DK);
    for (let i = 0; i < 7; i++)
      caja(a0, a1, 0.06 + i * 0.345, 0.06 + i * 0.345 + 0.31, 4.91, 4.96, 'metal', col);
  };
  porton(0.18, 2.05, 0xdfe2e6);
  porton(25.2, 29.2, 0x9ba1ad);
  pano('frente', 23, 30.3, 2.6, 2.8, 4.98, 'ladrillo', BR2);

  // ---------- low side and rear walls ----------
  for (let i = 0; i < 5; i++) {
    const z = 7 + i * 5;
    ventana('izq', z, z + 2.6, 2.1, 2.7, 0.05, { vidrio: GD, marco: 0xa9a59c, nx: 3 });
  }
  pano('izq', 5, 33.1, 1.85, 2.03, 0.03, 'ladrillo', BR2);
  for (let i = 0; i < 5; i++)
    ventana('fondo', 3 + i * 5, 5.4 + i * 5, 1.2, 2.4, 33.05, { vidrio: GL, marco: FR, nx: 2 });
}
