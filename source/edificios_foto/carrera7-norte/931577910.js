export const medidas = { ancho: 54.4, fondo: 44.5, alto: 29 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5a288, BR2 = 0xa8967d, DK = 0x34383b, LED = 0x4a4a48, GR = 0x6d6f71, SOF = 0x55534f, ROOF = 0x8d8a84;
  const GL = [0x5d7c92, 0x6b8ba1, 0x557188, 0x7896a8, 0x628299];
  const X0 = 3, N = 38, B = 1.35, X1 = X0 + N * B;
  const S0 = 5.8, Y0 = 6.9, H = 3.7, YT = 25.4, YP = 27.6, YR = 26.4, YC = 7.9;
  // curved front and oblique right side
  const f = x => 2.3 - 0.0813 * x + 0.000919 * x * x;
  const g = z => z < 18.9 ? 54.4 - (z - 0.6) * 0.082 : 52.9 + (z - 18.9) * 0.031;
  const r = z => g(z) - 0.1;
  const xb = i => X0 + i * B;
  const tint = (i, k) => GL[(i * 7 + k * 5 + ((i * i) % 3)) % 5];
  const W = (a, b, y0, y1, m, c) => cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  const flat = (a, b, c, d, y, m, col) => cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], m, col);
  // projecting bar along a wall segment a-b, outward normal n
  const bar = (a, b, n, o, y0, y1, m, c) => {
    const p = [a[0] + n[0] * o, a[1] + n[1] * o], q = [b[0] + n[0] * o, b[1] + n[1] * o];
    W(p, q, y0, y1, m, c);
    flat(p, q, b, a, y1, m, c);
    flat(p, q, b, a, y0, m, c);
  };
  const F = [0, -1], R = [1, 0];

  // ---------- MASSING ----------
  caja(3, 52.2, S0, 21.7, 5.2, 17, 'ladrillo', BR2);
  caja(5.4, 52.2, S0, 21.7, 17, 28.4, 'ladrillo', BR2);
  caja(3, 47, 21.7, YR, 5.2, 17, 'ladrillo', BR2);
  caja(5.4, 47, 21.7, YR, 17, 28.4, 'ladrillo', BR2);
  caja(52.2, 53.5, S0, 21.7, 5.2, 10, 'ladrillo', BR);
  caja(47, 53.5, 21.7, YR, 5.2, 10, 'ladrillo', BR);
  for (let i = 0; i < N; i += 2) {
    const a = xb(i), b = xb(i + 2);
    caja(a, Math.min(b, 53.9), S0, YR, Math.max(f(a), f(b)) + 0.05, 5.2, 'liso', 0x4d5a63);
  }
  // rear wing
  caja(5.4, 37.5, 0, 21.7, 28.4, 44.4, 'ladrillo', BR2);
  // ground floor
  caja(0.35, 6.5, 0, S0, 5, 17, 'ladrillo', BR2);
  caja(6.5, 16, 0, S0, 3, 28.4, 'liso', 0x4b4b49);
  caja(16, 22, 0, S0, 9, 28.4, 'liso', 0x4b4b49);
  caja(22, 49, 0, S0, 3, 28.4, 'liso', 0x4b4b49);
  caja(49, 51.6, 0, S0, 3, 20.2, 'liso', 0x4b4b49);
  // left pier and recessed strip
  caja(0.35, 3, S0, 21.6, 5, 17, 'ladrillo', BR2);
  caja(0.3, 1.6, 0, 22, 4.2, 17, 'ladrillo', BR);
  caja(1.6, 3, S0, Y0, 4.6, 5, 'ladrillo', BR);
  for (let k = 0; k < 4; k++) {
    const y = Y0 + k * H;
    pano('frente', 1.6, 3, y, y + H - 0.3, 4.96, 'vidrio', 0x3f5260);
    caja(1.6, 3, y + H - 0.3, y + H, 4.75, 5, 'metal', LED);
    caja(1.6, 3, y + 1, y + 1.06, 4.9, 5, 'metal', DK);
  }

  // ---------- CURVED FRONT ----------
  for (let i = 0; i < N; i++) {
    const a = [xb(i), f(xb(i))], b = [xb(i + 1), f(xb(i + 1))], corner = i >= N - 3;
    for (let k = 0; k < 5; k++) {
      const y = Y0 + k * H;
      W(a, b, corner && k === 0 ? YC : y, y + H, 'vidrio', tint(i, k));
    }
    if (corner) W([a[0], a[1] - 0.05], [b[0], b[1] - 0.05], Y0, YC, 'ladrillo', BR);
  }
  for (let i = 0; i <= N; i++) {
    const x = xb(i);
    caja(x - 0.03, x + 0.03, i > N - 3 ? YC : Y0, YT, f(x) - 0.06, f(x) + 0.12, 'metal', DK);
  }
  for (let i = 0; i < N; i += 2) {
    const a = [xb(i), f(xb(i))], b = [xb(i + 2), f(xb(i + 2))];
    bar(a, b, F, 0.05, S0, Y0, 'ladrillo', BR);
    for (let k = 0; k < 5; k++) {
      const y = Y0 + k * H;
      bar(a, b, F, 0.1, y + 1.02, y + 1.09, 'metal', DK);
      bar(a, b, F, 0.1, y + 1.4, y + 1.47, 'metal', DK);
    }
    // parapet
    const p = [a[0], a[1] - 0.05], q = [b[0], b[1] - 0.05], p2 = [a[0], a[1] + 0.4], q2 = [b[0], b[1] + 0.4];
    W(p, q, YT, YP, 'ladrillo', BR);
    W(p2, q2, YR, YP, 'ladrillo', BR2);
    flat(p, q, q2, p2, YP, 'concreto', BR);
    flat(p, q, b, a, YT, 'ladrillo', BR2);
    // soffit
    const zr = i + 2 >= N ? [r(3), 3] : [b[0], 3];
    flat([a[0], a[1] - 0.05], [b[0], b[1] - 0.05], zr, [a[0], 3], S0, 'liso', SOF);
  }
  // ledges: the two lower ones stop before the corner
  for (let k = 1; k < 5; k++) {
    const y = Y0 + k * H, end = k <= 2 ? N - 3 : N;
    for (let i = 0; i < end; i += 2) {
      const j = Math.min(i + 2, end);
      bar([xb(i), f(xb(i))], [xb(j), f(xb(j))], F, 0.38, y - 0.15, y + 0.15, 'metal', LED);
    }
    const xe = xb(end);
    pano('der', f(xe) - 0.38, f(xe) + 0.02, y - 0.15, y + 0.15, xe, 'metal', LED);
    if (k <= 2) {
      const a = [xe, f(xe)], b = [X1, f(X1)];
      bar(a, b, F, 0.09, y - 0.35, y - 0.28, 'metal', DK);
      bar(a, b, F, 0.09, y + 0.28, y + 0.35, 'metal', DK);
    }
  }
  // tilted open vents
  [[4, 2], [8, 1], [11, 3], [13, 0], [17, 1], [20, 2], [24, 0], [30, 0], [32, 0], [31, 4], [22, 3], [6, 0]].forEach(([i, k]) => {
    const a = xb(i) + 0.05, b = xb(i + 1) - 0.05, y = Y0 + k * H;
    cuad([a, y + 1.4, f(a) - 0.1], [b, y + 1.4, f(b) - 0.1], [b, y + 1.05, f(b) - 0.38], [a, y + 1.05, f(a) - 0.38], 'metal', 0x2a3137);
  });

  // ---------- LEFT RETURN ----------
  pano('izq', 2.02, 5.2, S0, Y0, 2.97, 'ladrillo', BR);
  pano('izq', 4.7, 5.2, Y0, YT, 2.97, 'ladrillo', BR);
  pano('izq', 2.02, 5.2, YT, YP, 2.97, 'ladrillo', BR);
  for (let k = 0; k < 5; k++) {
    const y = Y0 + k * H;
    ventana('izq', 2.1, 4.7, y, y + H, 2.98, { vidrio: 0x5d7c92, marco: DK, nx: 2, ny: 1 });
    caja(2.9, 3, y + 1.02, y + 1.09, 2.1, 4.7, 'metal', DK);
    caja(2.9, 3, y + 1.4, y + 1.47, 2.1, 4.7, 'metal', DK);
    if (k > 0) caja(2.65, 3.02, y - 0.15, y + 0.15, 1.7, 4.7, 'metal', LED);
  }
  ventana('izq', 11, 12.6, 23, 24.6, 3, { vidrio: 0x5d7c92, marco: DK });

  // ---------- RIGHT SIDE: GLASS CORNER ----------
  const Z0 = 0.62, Z1 = 7.25, dz = (Z1 - Z0) / 5;
  const A = [r(Z0), Z0], C = [r(Z1), Z1];
  bar(A, C, R, 0.06, S0, YC, 'ladrillo', BR);
  for (let i = 0; i < 5; i++) {
    const a = Z0 + i * dz, b = a + dz;
    for (let k = 0; k < 5; k++) {
      const y = Y0 + k * H;
      W([r(a), a], [r(b), b], k === 0 ? YC : y, y + H, 'vidrio', tint(i + 3, k + 1));
    }
    caja(r(a) - 0.12, r(a) + 0.05, YC, YT, a - 0.03, a + 0.03, 'metal', DK);
  }
  for (let k = 0; k < 5; k++) {
    const y = Y0 + k * H;
    bar(A, C, R, 0.08, y + 1.02, y + 1.09, 'metal', DK);
    bar(A, C, R, 0.08, y + 1.4, y + 1.47, 'metal', DK);
    if (k > 2) bar([A[0], A[1] - 0.38], C, R, 0.25, y - 0.15, y + 0.15, 'metal', LED);
    else if (k > 0) {
      bar(A, C, R, 0.07, y - 0.35, y - 0.28, 'metal', DK);
      bar(A, C, R, 0.07, y + 0.28, y + 0.35, 'metal', DK);
    }
  }
  [[1, 2, 0], [0, 1, 1], [2, 1, 1], [4, 1, 1], [0, 0, 1]].forEach(([i, k]) => {
    const a = Z0 + i * dz + 0.05, b = a + dz - 0.1, y = Y0 + k * H;
    cuad([r(a) + 0.08, y + 1.4, a], [r(b) + 0.08, y + 1.4, b], [r(b) + 0.3, y + 1.08, b], [r(a) + 0.3, y + 1.08, a], 'metal', 0x2a3137);
  });
  // stone pilaster
  const P0 = [g(Z1) + 0.0, Z1], P1 = [g(10), 10];
  W(P0, P1, S0, YP, 'ladrillo', BR);
  W([C[0] - 0.1, Z1], P0, S0, YP, 'ladrillo', BR2);
  W([52.2, 10], P1, S0, YP, 'ladrillo', BR2);
  // corner parapet
  W([g(Z0) - 0.04, Z0 - 0.07], P0, YT, YP, 'ladrillo', BR);
  W([g(Z0) - 0.5, 1], [g(10) - 0.45, 10], YR, YP, 'ladrillo', BR2);
  flat([g(Z0) - 0.04, Z0 - 0.07], P1, [g(10) - 0.45, 10], [g(Z0) - 0.5, 1], YP, 'concreto', BR);
  flat([g(Z0) - 0.04, Z0 - 0.07], P0, [C[0] - 0.1, Z1], [A[0] - 0.1, Z0], YT, 'ladrillo', BR2);

  // ---------- RIGHT SIDE: RECESSED GLASS ----------
  const RZ0 = 10, RZ1 = 19.8, rb = (RZ1 - RZ0) / 8;
  caja(52.1, 52.75, 5.5, 7.1, RZ0, RZ1, 'metal', GR);
  for (let k = 0; k < 4; k++) {
    const y = k === 0 ? 7.1 : Y0 + k * H, yb = Y0 + k * H;
    for (let i = 0; i < 8; i++) pano('der', RZ0 + i * rb, RZ0 + (i + 1) * rb, y, yb + H, 52.3, 'vidrio', tint(i + 1, k + 2));
    caja(52.2, 52.4, yb + 1.02, yb + 1.09, RZ0, RZ1, 'metal', DK);
    caja(52.2, 52.4, yb + 1.4, yb + 1.47, RZ0, RZ1, 'metal', DK);
    caja(52.2, 52.6, yb + H - 0.18, yb + H + 0.06, RZ0, RZ1, 'metal', LED);
  }
  for (let i = 0; i <= 8; i++) caja(52.2, 52.37, 7.1, 21.7, RZ0 + i * rb - 0.03, RZ0 + i * rb + 0.03, 'metal', DK);
  cuad([52.4, 12.25, 14], [52.4, 12.25, 15.1], [52.65, 11.95, 15.1], [52.65, 11.95, 14], 'metal', 0x2a3137);
  // terrace with pergola
  techo(47, 52.2, 10, 28.4, 21.73, 'concreto', 0x9a958c);
  baranda('der', RZ0, RZ1, 21.7, 52.35, { alto: 1.3, color: DK, vidrio: 0x7f9bab });
  for (let i = 0; i < 6; i++) ventana('der', 10.2 + i * 2.9, 13 + i * 2.9, 21.8, 25.1, 47, { vidrio: 0x4f6675, marco: DK, nx: 2 });
  const beam = [[g(10) - 0.05, 10], [52.75, 18.9], [52.95, 28.4]];
  for (let i = 0; i < 2; i++) {
    const a = beam[i], b = beam[i + 1], a2 = [a[0] - 0.55, a[1]], b2 = [b[0] - 0.55, b[1]];
    W(a, b, YT, 27.3, 'ladrillo', BR);
    W(a2, b2, YT, 27.3, 'ladrillo', BR2);
    flat(a, b, b2, a2, 27.3, 'concreto', BR);
    flat(a, b, b2, a2, YT, 'ladrillo', BR2);
  }
  for (let i = 0; i < 24; i++) {
    const z = 10.5 + i * 0.74;
    caja(47, 52.5, 25.4, 25.75, z, z + 0.14, 'concreto', 0x8f8272);
    pano('frente', 47, 52.5, 25.15, 25.4, z, 'concreto', 0x7d7265);
  }
  caja(47, 52.6, YT, 27.3, 28.1, 28.4, 'ladrillo', BR);
  caja(52, 52.35, 21.7, YT, 16.2, 16.55, 'concreto', BR);
  // stone panel with slots
  caja(52.1, 52.75, 5.6, 22.8, 19.8, 26, 'ladrillo', BR);
  for (let k = 0; k < 4; k++) {
    const y = Y0 + k * H + 1.5;
    pano('der', 19.8, 24.2, y, y + 0.5, 52.77, 'vidrio', 0x27323a);
    caja(52.7, 52.86, y + 0.5, y + 0.58, 19.8, 24.2, 'metal', DK);
    ventana('der', 26.05, 26.95, Y0 + k * H + 0.4, Y0 + k * H + 3.3, 52.22, { vidrio: 0x3f5260, marco: DK, ny: 2 });
  }
  caja(51.8, 52.95, 5.6, YT, 27, 28.4, 'ladrillo', BR);
  caja(52.1, 52.7, 5.6, 6.6, 26, 27, 'ladrillo', BR);
  aviso('der', 18.4, 26.6, 25.75, 26.95, 52.97, 'FLORMORADO', { fondo: BR, tinta: 0x4a4038 });
  // building-shaped logo beside the name
  [[16.7, 1.2], [17.2, 1.7], [17.7, 1.4]].forEach(([z, h]) => caja(52.7, 53.02, 25.7, 25.7 + h, z, z + 0.3, 'metal', 0x6b4a3c));

  // ---------- SOFFITS ----------
  flat([1.6, 3], [6.5, 3], [6.5, 5], [1.6, 5], S0, 'liso', SOF);
  flat([16, 3], [22, 3], [22, 9], [16, 9], S0, 'liso', SOF);
  flat([51.6, 3], [r(3), 3], [r(10), 10], [51.6, 10], S0, 'liso', SOF);
  flat([49, 10], [52.7, 10], [52.7, 28.4], [49, 28.4], S0 - 0.02, 'liso', SOF);

  // ---------- GROUND FLOOR, FRONT ----------
  const shop = (cara, a0, a1, p, n) => {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const a = a0 + i * w, b = a + w;
      ventana(cara, a, b, 0.25, 3.3, p, { vidrio: i % 2 ? 0x36444a : 0x2e3a40, marco: DK });
      ventana(cara, a, b, 3.3, 5.75, p, { vidrio: i % 3 ? 0x4a5b62 : 0x55676e, marco: DK, ny: 2 });
    }
  };
  // garage
  pano('frente', 1.6, 4.5, 0, 3.6, 4.97, 'liso', 0x3a3836);
  pano('frente', 1.6, 4.5, 3.6, S0, 4.96, 'metal', 0x85827c);
  for (let i = 0; i < 7; i++) caja(1.6, 4.5, 3.6 + i * 0.3, 3.65 + i * 0.3, 4.9, 5, 'metal', 0x6d6a65);
  caja(4.5, 6.5, 0, S0, 2.6, 5, 'ladrillo', BR);
  aviso('frente', 0.45, 1.4, 1.9, 4.5, 4.15, 'CITY PARKING', { fondo: 0x1f78c0, tinta: 0xffffff });
  aviso('frente', 0.45, 1.4, 4.6, 5.5, 4.15, 'P 24', { fondo: 0x1f5fae, tinta: 0xffffff });
  // Movistar / T4
  shop('frente', 6.5, 16, 3, 5);
  caja(6.6, 10, 3.35, 4.25, 2.8, 3, 'liso', 0x2a9bd6);
  aviso('frente', 6.6, 10, 3.35, 4.25, 2.78, 'movistar', { fondo: 0x2a9bd6, tinta: 0xffffff });
  pano('frente', 6.6, 7.5, 3.35, 4.25, 2.76, 'liso', 0x74b52c);
  aviso('frente', 6.7, 7.4, 3.45, 4.15, 2.74, 'M', { fondo: 0x74b52c, tinta: 0xffffff });
  aviso('frente', 10.1, 11.5, 3.35, 4.2, 2.88, 'T4.', { fondo: 0x2f8d88, tinta: 0xffffff });
  aviso('der', 3.3, 4.3, 3.3, 4.9, 16.12, 'T4', { fondo: 0x2f8d88, tinta: 0xffffff });
  // plaza entrance
  shop('der', 4.4, 9, 16, 2);
  ventana('der', 3, 4.4, 0.25, 3.2, 16, { vidrio: 0x36444a, marco: DK });
  shop('izq', 3, 9, 22, 3);
  pano('frente', 16, 22, 3.3, S0, 8.95, 'liso', 0x6b4632);
  for (let i = 0; i < 4; i++) ventana('frente', 16 + i * 1.5, 17.5 + i * 1.5, 0.05, 3.3, 9, { vidrio: 0x2e3a40, marco: 0x7a5a40 });
  const oct = [];
  for (let i = 0; i < 8; i++) oct.push([19 + 1.05 * Math.cos((i + 0.5) * Math.PI / 4), 4.55 + 1.05 * Math.sin((i + 0.5) * Math.PI / 4), 8.88]);
  cuad(oct[0], oct[1], oct[2], oct[3], 'liso', 0x6a1f2b);
  cuad(oct[0], oct[3], oct[4], oct[7], 'liso', 0x6a1f2b);
  cuad(oct[4], oct[5], oct[6], oct[7], 'liso', 0x6a1f2b);
  aviso('frente', 18.15, 19.85, 4.2, 4.9, 8.85, 'FLORMORADO PLAZA', { fondo: 0x6a1f2b, tinta: 0xf0e6dc });
  // Bacu, Farmatodo, Cafe Quindio
  shop('frente', 22, 51.6, 3, 13);
  caja(23.4, 26, 3.3, 4.2, 2.8, 3, 'liso', 0x2c4a3a);
  aviso('frente', 23.4, 26, 3.3, 4.2, 2.78, 'BA CU.', { fondo: 0x2c4a3a, tinta: 0xffffff });
  caja(31, 38.4, 3.3, 4.3, 2.7, 3, 'liso', 0x2b2f86);
  aviso('frente', 31, 36.2, 3.3, 4.3, 2.68, 'FARMATODO', { fondo: 0x2b2f86, tinta: 0xffffff });
  aviso('frente', 36.2, 38.4, 3.3, 4.3, 2.68, '24 horas', { fondo: 0x2b2f86, tinta: 0xe0404a });
  aviso('frente', 35.6, 38.2, 0.4, 2.1, 2.88, 'NIVEA', { fondo: 0xb9d3e6, tinta: 0x1b3f8f });
  aviso('frente', 43.6, 47.6, 3.45, 4.45, 2.88, 'Café Quindío', { fondo: 0x39444a, tinta: 0xf2f2f2 });
  // hexagonal sign
  const hx = (s, z, c) => {
    const q = [[-1, 0.5], [0, 0.95], [1, 0.5], [1, -0.5], [0, -0.95], [-1, -0.5]].map(e => [50.5 + e[0] * s, 4.3 + e[1] * s, z]);
    cuad(q[0], q[1], q[2], q[3], 'liso', c);
    cuad(q[0], q[3], q[4], q[5], 'liso', c);
  };
  caja(50.1, 50.9, 4, 4.6, 2.82, 3, 'metal', DK);
  hx(1.05, 2.81, 0xd8d8d4);
  hx(0.98, 2.79, 0x17191a);
  aviso('frente', 49.8, 51.2, 3.95, 4.65, 2.77, 'Café Quindío', { fondo: 0x17191a, tinta: 0xffffff });

  // ---------- GROUND FLOOR, RIGHT ----------
  shop('der', 3, 11, 51.6, 4);
  caja(51.5, 52.6, 0, S0, 11, 12.5, 'metal', GR);
  ventana('der', 12.5, 16.3, 0.25, 4, 51.6, { vidrio: 0x2e3a40, marco: DK, nx: 2 });
  ventana('der', 12.5, 16.3, 4, 5.6, 51.6, { vidrio: 0x4a5b62, marco: DK, nx: 2 });
  // lily graphic
  [[12.8, 0.5, 13.6, 2.3], [14.3, 1.2, 15.9, 2.6], [14, 1, 14.5, 3], [14.2, 0.8, 15.7, 0.7]].forEach(([a, b, c, d], i) => {
    const mz = (a + c) / 2, my = (b + d) / 2;
    cuad([51.69, b, a], [51.69, my - 0.25, mz + 0.22], [51.69, d, c], [51.69, my + 0.25, mz - 0.22], 'liso', i % 2 ? 0xf0e4ea : 0xd98fae);
  });
  caja(51.5, 51.9, 0, 5.6, 16.3, 20.2, 'metal', 0x3c3f42);
  for (let i = 1; i < 6; i++) caja(51.9, 51.95, 0.1, 5.5, 16.3 + i * 0.65 - 0.03, 16.3 + i * 0.65 + 0.03, 'metal', 0x55595c);
  for (let i = 1; i < 6; i++) caja(51.9, 51.94, i * 0.92, i * 0.92 + 0.05, 16.3, 20.2, 'metal', 0x55595c);
  caja(49, 50.6, 0, S0 - 0.05, 20.2, 24.6, 'liso', 0x2e3032);
  shop('der', 20.3, 24.6, 50.6, 3);
  caja(50.6, 50.95, 3.5, 4.3, 20.5, 24.2, 'metal', 0x1d1f20);
  aviso('der', 20.5, 24.2, 3.5, 4.3, 50.97, 'HOME', { fondo: 0x1d1f20, tinta: 0xffffff });
  ventana('der', 24.8, 28.2, 0.25, 5.5, 49, { vidrio: 0x36444a, marco: DK, nx: 2, ny: 2 });
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4;
    W([52.1 + 0.42 * Math.cos(a), 26.6 + 0.42 * Math.sin(a)], [52.1 + 0.42 * Math.cos(b), 26.6 + 0.42 * Math.sin(b)], 0, S0, 'concreto', 0x7c7e80);
  }

  // ---------- BACK AND HIDDEN SIDES ----------
  const wo = { vidrio: 0x5d7c92, marco: DK, nx: 2 };
  rejilla(38.3, 51.6, Y0, 21.7, 5, 4, (a0, a1, y0, y1) => ventana('fondo', a0, a1, y0, y1, 28.4, wo), { margenX: 0.25, margenY: 0.8 });
  rejilla(6.5, 36.5, 3.2, 21.7, 10, 5, (a0, a1, y0, y1) => ventana('fondo', a0, a1, y0, y1, 44.4, wo), { margenX: 0.3, margenY: 0.8 });
  rejilla(29.4, 43.6, 3.2, 21.7, 5, 5, (a0, a1, y0, y1) => ventana('der', a0, a1, y0, y1, 37.5, wo), { margenX: 0.3, margenY: 0.8 });
  rejilla(19, 43.5, Y0, 21.7, 6, 4, (a0, a1, y0, y1) => ventana('izq', a0, a1, y0, y1, 5.4, wo), { margenX: 1.1, margenY: 0.9 });
  rejilla(6.5, 46.5, 21.9, 25.6, 13, 1, (a0, a1, y0, y1) => ventana('fondo', a0, a1, y0, y1, 28.4, wo), { margenX: 0.3, margenY: 0.6 });
  // rear wall under the upper block
  pano('fondo', 37.6, 49, 0, S0, 28.42, 'ladrillo', BR2);

  // ---------- ROOF ----------
  techo(3.3, 47, 5.2, 17, YR + 0.03, 'concreto', ROOF);
  techo(5.7, 47, 17, 28.1, YR + 0.03, 'concreto', ROOF);
  techo(47, 53.1, 5.2, 9.7, YR + 0.03, 'concreto', ROOF);
  caja(3, 3.3, YR, YP, 2.4, 17, 'ladrillo', BR);
  caja(3, 5.7, YR, YP, 16.7, 17, 'ladrillo', BR);
  caja(5.4, 5.7, YR, YP, 17, 28.4, 'ladrillo', BR);
  caja(5.7, 47, YR, YP, 28.1, 28.4, 'ladrillo', BR);
  caja(46.7, 47, YR, 27.3, 10, 28.1, 'ladrillo', BR);
  caja(47, 53.4, YR, YP, 9.7, 10, 'ladrillo', BR);
  caja(20, 29, YR, 29, 14, 21, 'concreto', 0xa29a8d);
  ventana('frente', 23, 24.2, YR + 0.1, 28.5, 14, { vidrio: 0x4a5257, marco: DK });
  for (let i = 0; i < 4; i++) {
    caja(32 + i * 3, 34 + i * 3, YR, 27.8, 17, 19.5, 'metal', 0x9da1a3);
    techo(32.3 + i * 3, 33.7 + i * 3, 17.4, 19.1, 27.83, 'metal', 0x53585b);
  }
  caja(10, 15, YR, 27.5, 18, 21, 'metal', 0x9da1a3);
  // rear wing roof
  techo(5.7, 37.2, 28.4, 44.1, 21.74, 'concreto', ROOF);
  caja(5.4, 5.7, 21.7, 22.7, 28.4, 44.4, 'ladrillo', BR);
  caja(37.2, 37.5, 21.7, 22.7, 28.4, 44.4, 'ladrillo', BR);
  caja(5.7, 37.2, 21.7, 22.7, 44.1, 44.4, 'ladrillo', BR);
  caja(14, 18, 21.7, 23.4, 34, 38, 'metal', 0x9da1a3);

  // ---------- WEWORK SIGN ----------
  caja(4.6, 10.6, 25.65, 27.35, f(10.6) - 0.12, 2.3, 'ladrillo', BR);
  aviso('frente', 4.6, 10.6, 25.65, 27.35, f(10.6) - 0.15, 'wework', { fondo: BR, tinta: 0x3a3a3a });
}
