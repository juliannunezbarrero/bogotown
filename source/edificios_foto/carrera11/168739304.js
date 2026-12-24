export const medidas = { ancho: 59.4, fondo: 114.5, alto: 29.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5f48, BR2 = 0x84503e, WH = 0xe2ddd2, RF = 0x8f4a4a, RF2 = 0x7d3f40;
  const GL = 0x39434c, ST = 0x8b867c, TJ = 0xa5654a, IR = 0x26231f, RED = 0xa62f26, DK = 0x2b2826;
  const CX = 8.5;

  // ---------- helpers ----------
  const off = (c, p, o) => (c === 'frente' || c === 'izq') ? p - o : p + o;
  const P = (c, a, y, p) => (c === 'frente' || c === 'fondo') ? [a, y, p] : [p, y, a];
  const tri = (a, b, c, m, col) => {
    const k = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    cuad(k, b, c, a, m, col);
  };
  // box stuck on a wall plane, projecting d outwards
  const bx = (c, a0, a1, y0, y1, p, d, m, col) => {
    const q = off(c, p, d), lo = Math.min(p, q), hi = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, col);
    else caja(lo, hi, y0, y1, a0, a1, m, col);
  };
  // oblique beam from p to q, half-section vectors u and v
  const beam = (p, q, u, v, m, col) => {
    const s = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const k = (b, i) => [0, 1, 2].map(n => b[n] + u[n] * s[i][0] + v[n] * s[i][1]);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(k(p, i), k(p, j), k(q, j), k(q, i), m, col);
    }
    cuad(k(p, 0), k(p, 1), k(p, 2), k(p, 3), m, col);
    cuad(k(q, 0), k(q, 1), k(q, 2), k(q, 3), m, col);
  };
  // points of a pointed arch, from the springing to the apex
  const pts = (hw, ys, h, n) => {
    const R = (hw * hw + h * h) / (2 * hw), t = Math.asin(Math.min(1, h / R)), r = [];
    for (let i = 0; i <= n; i++) r.push([hw - R + R * Math.cos(t * i / n), ys + R * Math.sin(t * i / n)]);
    r[n] = [0, ys + h];
    return r;
  };
  const relleno = (c, m0, hw, y0, ys, h, p, o, mat, col) => {
    const q = off(c, p, o), n = 4, a = pts(hw, ys, h, n);
    if (ys > y0) pano(c, m0 - hw, m0 + hw, y0, ys, q, mat, col);
    for (let i = 0; i < n; i++) {
      const A = a[i], B = a[i + 1];
      if (i === n - 1) tri(P(c, m0 - A[0], A[1], q), P(c, m0 + A[0], A[1], q), P(c, m0, B[1], q), mat, col);
      else cuad(P(c, m0 - A[0], A[1], q), P(c, m0 + A[0], A[1], q), P(c, m0 + B[0], B[1], q), P(c, m0 - B[0], B[1], q), mat, col);
    }
  };
  const marco = (c, m0, hw, y0, ys, h, p, o, w, col) => {
    const q = off(c, p, o), n = 4, a = pts(hw, ys, h, n), b = pts(hw + w, ys, h + w * 1.4, n);
    for (const s of [-1, 1]) {
      if (ys > y0) cuad(P(c, m0 + s * hw, y0, q), P(c, m0 + s * (hw + w), y0, q), P(c, m0 + s * (hw + w), ys, q), P(c, m0 + s * hw, ys, q), 'liso', col);
      for (let i = 0; i < n; i++)
        cuad(P(c, m0 + s * a[i][0], a[i][1], q), P(c, m0 + s * b[i][0], b[i][1], q), P(c, m0 + s * b[i + 1][0], b[i + 1][1], q), P(c, m0 + s * a[i + 1][0], a[i + 1][1], q), 'liso', col);
    }
  };
  // two-light gothic window
  const lanceta = (c, m0, hw, y0, ys, h, p) => {
    relleno(c, m0, hw, y0, ys, h, p, 0.03, 'vidrio', GL);
    marco(c, m0, hw, y0, ys, h, p, 0.07, 0.13, WH);
    bx(c, m0 - 0.05, m0 + 0.05, y0, ys + h * 0.55, p, 0.07, 'liso', WH);
    for (const s of [-1, 1]) marco(c, m0 + s * hw / 2, hw / 2 - 0.09, ys, ys, h * 0.55, p, 0.06, 0.08, WH);
    bx(c, m0 - hw - 0.2, m0 + hw + 0.2, y0 - 0.15, y0, p, 0.16, 'concreto', WH);
  };
  const piramide = (x, z, r, y0, y1, m, col) => {
    const k = [[x - r, y0, z - r], [x + r, y0, z - r], [x + r, y0, z + r], [x - r, y0, z + r]];
    for (let i = 0; i < 4; i++) tri(k[i], k[(i + 1) % 4], [x, y1, z], m, col);
  };
  const pinaculo = (x, z, y0, r, h1, h2) => {
    caja(x - r, x + r, y0, y0 + h1, z - r, z + r, 'concreto', WH);
    caja(x - r - 0.06, x + r + 0.06, y0 + h1 - 0.12, y0 + h1, z - r - 0.06, z + r + 0.06, 'concreto', WH);
    piramide(x, z, r, y0 + h1, y0 + h1 + h2, 'concreto', WH);
    const yk = y0 + h1 + h2 * 0.72;
    caja(x - r * 0.6, x + r * 0.6, yk, yk + 0.13, z - r * 0.6, z + r * 0.6, 'concreto', WH);
  };
  const aguja = (x, z, r, y0, y1, col) => {
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * Math.PI / 4, b = (i + 1.5) * Math.PI / 4;
      tri([x + r * Math.cos(a), y0, z + r * Math.sin(a)], [x + r * Math.cos(b), y0, z + r * Math.sin(b)], [x, y1, z], 'liso', col);
    }
  };
  const hip = (x0, x1, z0, z1, y, h, col) => {
    const a = [x0, y, z0], b = [x1, y, z0], c = [x1, y, z1], d = [x0, y, z1];
    if (x1 - x0 > z1 - z0) {
      const m = (z0 + z1) / 2, r = (z1 - z0) / 2, e = [x0 + r, y + h, m], f = [x1 - r, y + h, m];
      cuad(a, b, f, e, 'liso', col); cuad(d, c, f, e, 'liso', col);
      tri(a, d, e, 'liso', col); tri(b, c, f, 'liso', col);
    } else {
      const m = (x0 + x1) / 2, r = (x1 - x0) / 2, e = [m, y + h, z0 + r], f = [m, y + h, z1 - r];
      cuad(a, d, f, e, 'liso', col); cuad(b, c, f, e, 'liso', col);
      tri(a, b, e, 'liso', col); tri(d, c, f, 'liso', col);
    }
  };

  // ---------- front transverse bay ----------
  const FZ = 2.2, BZ = 8.2, MZ = 5.2;
  caja(0.9, 16.1, 0, 12, FZ, BZ, 'ladrillo', BR);
  caja(0.75, 16.25, 0, 0.6, FZ - 0.12, BZ, 'concreto', ST);
  inclinado(0.8, 16.2, 12, FZ - 0.1, 14.6, MZ, 'liso', RF);
  inclinado(0.8, 16.2, 14.6, MZ, 12, BZ + 0.1, 'liso', RF);
  for (const s of [-1, 1]) {
    const x = s < 0 ? 0.9 : 16.1, c = s < 0 ? 'izq' : 'der', xo = x + s * 0.02;
    tri([x, 12, FZ], [x, 12, BZ], [x, 14.6, MZ], 'ladrillo', BR);
    beam([xo, 11.95, FZ - 0.05], [xo, 14.75, MZ], [0.17, 0, 0], [0, 0.17, 0], 'concreto', WH);
    beam([xo, 11.95, BZ + 0.05], [xo, 14.75, MZ], [0.17, 0, 0], [0, 0.17, 0], 'concreto', WH);
    pinaculo(xo, MZ, 14.6, 0.16, 0.25, 0.5);
    lanceta(c, MZ, 0.85, 8.7, 10.9, 1.6, x);
    lanceta(c, MZ, 0.8, 3.8, 6.2, 1.4, x);
    bx(c, FZ, BZ, 3.4, 3.6, x, 0.3, 'concreto', WH);
    bx(c, FZ + 0.6, BZ - 0.6, 8.35, 8.5, x, 0.14, 'concreto', WH);
    for (const z of [FZ, BZ - 0.5]) {
      bx(c, z, z + 0.5, 0, 3.5, x, 0.7, 'concreto', WH);
      bx(c, z, z + 0.5, 3.5, 8.2, x, 0.42, 'concreto', WH);
      bx(c, z, z + 0.5, 8.2, 12, x, 0.22, 'concreto', WH);
    }
  }

  // main facade, side bays
  for (const s of [-1, 1]) {
    const X = d => CX + s * d;
    const lo = (a, b) => Math.min(X(a), X(b)), hi = (a, b) => Math.max(X(a), X(b));
    caja(lo(7.25, 7.6), hi(7.25, 7.6), 0, 12, FZ - 0.15, FZ, 'concreto', WH);
    caja(lo(5.85, 6.05), hi(5.85, 6.05), 0, 8, FZ - 0.12, FZ, 'concreto', WH);
    marco('frente', X(6.65), 0.48, 0.6, 6.7, 0.95, FZ, 0.1, 0.12, WH);
    caja(lo(5.8, 7.7), hi(5.8, 7.7), 8.0, 8.2, FZ - 0.25, FZ, 'concreto', WH);
    lanceta('frente', X(4.45), 0.78, 3.9, 6.4, 1.6, FZ);
    caja(lo(3.0, 5.85), hi(3.0, 5.85), 3.35, 3.65, FZ - 0.4, FZ, 'concreto', WH);
    caja(lo(3.0, 5.85), hi(3.0, 5.85), 0.6, 1.0, FZ - 0.2, FZ, 'concreto', WH);
    caja(lo(3.0, 6.3), hi(3.0, 6.3), 8.55, 8.85, FZ - 0.28, FZ, 'concreto', WH);
    pano('frente', lo(3.1, 6.1), hi(3.1, 6.1), 8.85, 11.6, FZ - 0.05, 'liso', WH);
    for (let i = 0; i < 3; i++) relleno('frente', X(3.65 + i * 0.95), 0.36, 9.05, 10.5, 0.8, FZ, 0.08, 'ladrillo', BR);
    caja(lo(3.0, 7.7), hi(3.0, 7.7), 11.8, 12.05, FZ - 0.25, FZ, 'concreto', WH);
  }

  // ---------- central block and porch ----------
  const DZ = 1.3;
  caja(5.5, 11.5, 0, 12.4, DZ, 7.5, 'ladrillo', BR);
  caja(5.3, 11.7, 12.4, 12.75, DZ - 0.2, 7.7, 'concreto', ST);
  caja(5.45, 11.55, 8.75, 8.95, DZ - 0.18, 3, 'concreto', WH);
  pano('frente', 6.0, 11.0, 8.95, 11.5, DZ - 0.05, 'liso', WH);
  for (let i = 0; i < 5; i++) relleno('frente', 6.55 + i * 0.975, 0.37, 9.1, 10.4, 0.8, DZ, 0.08, 'ladrillo', BR);
  // piers with pinnacles beside the porch gable
  for (const s of [-1, 1]) {
    const x = CX + s * 2.75;
    caja(x - 0.42, x + 0.42, 6.6, 7.9, 0.5, DZ, 'ladrillo', BR);
    caja(x - 0.48, x + 0.48, 7.9, 8.1, 0.42, DZ, 'concreto', WH);
    pinaculo(x, 0.88, 8.1, 0.3, 0.9, 1.9);
    caja(x - 0.3, x + 0.3, 10.9, 11.5, DZ - 0.35, DZ, 'ladrillo', BR);
    caja(x - 0.4, x + 0.4, 11.5, 11.7, DZ - 0.45, DZ, 'concreto', WH);
  }
  // porch piers
  for (const s of [-1, 1]) {
    const a = CX + s * 1.8, b = CX + s * 3.2, x0 = Math.min(a, b), x1 = Math.max(a, b), xm = CX + s * 2.62;
    caja(x0, x1, 0, 6.4, 0.1, FZ, 'ladrillo', BR);
    caja(xm - 0.66, xm + 0.66, 0, 0.55, -0.05, FZ, 'concreto', WH);
    for (const e of [-0.52, 0.52]) caja(xm + e - 0.13, xm + e + 0.13, 0.5, 6.2, -0.03, 0.1, 'concreto', WH);
    caja(xm - 0.65, xm + 0.65, 5.75, 6.2, -0.03, 0.1, 'concreto', WH);
    marco('frente', xm, 0.27, 0.55, 5.0, 0.6, 0.1, 0.1, 0.14, WH);
    const co = s < 0 ? 'izq' : 'der';
    for (const z of [0.1, 1.75]) bx(co, z, z + 0.35, 0, 6.2, b, 0.1, 'concreto', WH);
    marco(co, 1.1, 0.5, 0.55, 5.0, 0.8, b, 0.06, 0.12, WH);
    caja(xm - 0.78, xm + 0.78, 6.4, 6.7, -0.18, FZ, 'concreto', WH);
  }
  const ar = pts(1.8, 4.2, 3.2, 8), yo = x => 9.2 - 1.55 * x;
  for (const s of [-1, 1]) for (let i = 0; i < 8; i++) {
    const [xa, ya] = ar[i], [xb, yb] = ar[i + 1];
    cuad([CX + s * xa, ya, 0.1], [CX + s * xb, yb, 0.1], [CX + s * xb, yo(xb), 0.1], [CX + s * xa, yo(xa), 0.1], 'ladrillo', BR);
    cuad([CX + s * xa, ya, 0.1], [CX + s * xb, yb, 0.1], [CX + s * xb, yb, DZ], [CX + s * xa, ya, DZ], 'ladrillo', BR2);
  }
  marco('frente', CX, 1.8, 4.2, 4.2, 3.2, 0.1, 0.05, 0.18, BR2);
  for (const s of [-1, 1]) {
    cuad([CX, 9.2, 0.1], [CX, 9.2, DZ], [CX + s * 1.9, yo(1.9), DZ], [CX + s * 1.9, yo(1.9), 0.1], 'concreto', WH);
    beam([CX + s * 2.0, yo(2.0) + 0.1, 0.08], [CX, 9.3, 0.08], [0, 0, 0.2], [0, 0.2, 0], 'concreto', WH);
  }
  // statue on the apex
  caja(CX - 0.3, CX + 0.3, 9.2, 9.6, -0.1, 0.5, 'concreto', WH);
  caja(CX - 0.21, CX + 0.21, 9.6, 10.75, 0.0, 0.4, 'concreto', WH);
  caja(CX - 0.29, CX + 0.29, 10.25, 10.65, 0.05, 0.35, 'concreto', WH);
  caja(CX - 0.12, CX + 0.12, 10.75, 11.05, 0.08, 0.32, 'concreto', WH);
  // door, lintel and rose window
  pano('frente', CX - 1.35, CX + 1.35, 0, 3.5, DZ - 0.05, 'liso', RED);
  bx('frente', CX - 0.025, CX + 0.025, 0, 3.5, DZ, 0.08, 'liso', 0x5e1a16);
  for (const s of [-1, 1]) {
    for (const y of [0.55, 1.75, 2.85]) {
      const a = CX + s * 1.3, b = CX + s * 0.4;
      bx('frente', Math.min(a, b), Math.max(a, b), y, y + 0.07, DZ, 0.08, 'metal', DK);
      bx('frente', CX + s * 0.6 - 0.04, CX + s * 0.6 + 0.04, y - 0.16, y + 0.23, DZ, 0.08, 'metal', DK);
    }
    bx('frente', CX + s * 1.55 - 0.17, CX + s * 1.55 + 0.17, 0, 3.6, DZ, 0.25, 'concreto', WH);
  }
  bx('frente', CX - 1.8, CX + 1.8, 3.6, 3.95, DZ, 0.35, 'concreto', WH);
  relleno('frente', CX, 1.6, 3.95, 4.5, 2.6, DZ, 0.03, 'vidrio', GL);
  marco('frente', CX, 1.6, 3.95, 4.5, 2.6, DZ, 0.1, 0.12, WH);
  const RY = 5.45, rz = DZ - 0.08;
  const anillo = (r0, r1, n) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const k = (r, t) => [CX + r * Math.cos(t), RY + r * Math.sin(t), rz];
      cuad(k(r0, a), k(r1, a), k(r1, b), k(r0, b), 'liso', WH);
    }
  };
  anillo(1.1, 1.22, 20); anillo(0.27, 0.38, 12); anillo(0.76, 0.82, 16);
  for (let i = 0; i < 12; i++) {
    const t = i * Math.PI / 6, c = Math.cos(t), s = Math.sin(t), w = 0.035;
    cuad([CX + 0.36 * c - w * s, RY + 0.36 * s + w * c, rz], [CX + 1.12 * c - w * s, RY + 1.12 * s + w * c, rz],
      [CX + 1.12 * c + w * s, RY + 1.12 * s - w * c, rz], [CX + 0.36 * c + w * s, RY + 0.36 * s - w * c, rz], 'liso', WH);
  }

  // ---------- tower ----------
  const TZ = 4.2, H = 2.6;
  caja(CX - H, CX + H, 12.75, 19.2, TZ - H, TZ + H, 'ladrillo', BR);
  caja(CX - H - 0.15, CX + H + 0.15, 12.75, 13.05, TZ - H - 0.15, TZ + H + 0.15, 'concreto', ST);
  const caras = [['frente', CX, TZ - H], ['fondo', CX, TZ + H], ['izq', TZ, CX - H], ['der', TZ, CX + H]];
  for (const [c, m, p] of caras) {
    bx(c, m - 0.95, m + 0.95, 13.05, 13.8, p, 0.1, 'concreto', WH);
    for (let i = 0; i < 4; i++) relleno(c, m - 0.66 + i * 0.44, 0.14, 13.2, 13.45, 0.22, p, 0.12, 'ladrillo', BR2);
    relleno(c, m, 0.9, 13.8, 17.2, 1.6, p, 0.03, 'liso', DK);
    relleno(c, m, 0.88, 17.2, 17.2, 1.55, p, 0.05, 'liso', WH);
    for (const s of [-1, 1]) relleno(c, m + s * 0.42, 0.3, 17.25, 17.3, 0.7, p, 0.07, 'ladrillo', BR);
    marco(c, m, 0.9, 13.8, 17.2, 1.6, p, 0.1, 0.13, BR2);
    for (let i = 0; i < 8; i++) bx(c, m - 0.88, m + 0.88, 14.05 + i * 0.41, 14.16 + i * 0.41, p, 0.14, 'liso', WH);
    for (const s of [-1, 1]) bx(c, m + s * 1.5 - 0.17, m + s * 1.5 + 0.17, 13.05, 18.9, p, 0.13, 'ladrillo', BR);
    // clock gable
    const A = P(c, m - 2.1, 19.7, p), B = P(c, m + 2.1, 19.7, p), T = P(c, m, 22.6, p), C = [CX, 22.6, TZ];
    tri(A, B, T, 'ladrillo', BR);
    tri(T, C, A, 'liso', RF); tri(T, C, B, 'liso', RF);
    const u = (c === 'frente' || c === 'fondo') ? [0, 0, 0.13] : [0.13, 0, 0];
    beam(A, P(c, m, 22.65, p), u, [0, 0.13, 0], 'concreto', WH);
    beam(B, P(c, m, 22.65, p), u, [0, 0.13, 0], 'concreto', WH);
    const disco = (r, o, col) => {
      const q = off(c, p, o), n = 16, k = i => P(c, m + r * Math.cos(i * 2 * Math.PI / n), 20.65 + r * Math.sin(i * 2 * Math.PI / n), q);
      for (let i = 0; i < n; i += 2) cuad(P(c, m, 20.65, q), k(i), k(i + 1), k(i + 2), 'liso', col);
    };
    disco(0.82, 0.04, WH); disco(0.69, 0.06, 0x3c3f42); disco(0.63, 0.08, 0xf0eee6);
    for (let i = 0; i < 12; i++) {
      const t = i * Math.PI / 6, a = m + 0.53 * Math.cos(t), y = 20.65 + 0.53 * Math.sin(t);
      pano(c, a - 0.035, a + 0.035, y - 0.05, y + 0.05, off(c, p, 0.1), 'liso', DK);
    }
    pano(c, m - 0.03, m + 0.03, 20.62, 21.1, off(c, p, 0.11), 'liso', DK);
    pano(c, m, m + 0.34, 20.62, 20.68, off(c, p, 0.11), 'liso', DK);
    const t = P(c, m, 0, p);
    pinaculo(t[0], t[2], 22.5, 0.12, 0.25, 0.65);
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x = CX + sx * H, z = TZ + sz * H;
    caja(x - 0.32, x + 0.32, 13.05, 13.5, z - 0.32, z + 0.32, 'concreto', WH);
    // octagonal corner column
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4, r = 0.25;
      cuad([x + r * Math.cos(a), 13.5, z + r * Math.sin(a)], [x + r * Math.cos(b), 13.5, z + r * Math.sin(b)],
        [x + r * Math.cos(b), 18.4, z + r * Math.sin(b)], [x + r * Math.cos(a), 18.4, z + r * Math.sin(a)], 'concreto', WH);
    }
    caja(x - 0.3, x + 0.3, 18.4, 18.8, z - 0.3, z + 0.3, 'concreto', WH);
    caja(x - 0.4, x + 0.4, 18.8, 19.2, z - 0.4, z + 0.4, 'concreto', WH);
    pinaculo(x, z, 19.7, 0.28, 1.2, 1.7);
    for (const [dx, dz] of [[-0.55, 0], [0, -0.55]]) pinaculo(x + dx * sx, z + dz * sz, 19.7, 0.13, 0.9, 0.8);
  }
  caja(CX - H - 0.3, CX + H + 0.3, 19.2, 19.45, TZ - H - 0.3, TZ + H + 0.3, 'concreto', WH);
  caja(CX - H - 0.45, CX + H + 0.45, 19.45, 19.7, TZ - H - 0.45, TZ + H + 0.45, 'concreto', WH);
  aguja(CX, TZ, 2.2, 19.7, 28.4, RF);
  caja(CX - 0.05, CX + 0.05, 28.0, 29.6, TZ - 0.05, TZ + 0.05, 'metal', DK);
  caja(CX - 0.35, CX + 0.35, 29.05, 29.15, TZ - 0.05, TZ + 0.05, 'metal', DK);
  caja(CX - 0.14, CX + 0.14, 28.3, 28.55, TZ - 0.14, TZ + 0.14, 'metal', DK);

  // ---------- nave ----------
  const NZ = 32.2, N0 = 1.2, N1 = 15.8, EV = 9.2, RG = 15.3, SL = (RG - EV) / (CX - N0);
  caja(N0, N1, 0, EV, BZ, NZ, 'ladrillo', BR);
  caja(N0 - 0.15, N1 + 0.15, 0, 0.6, BZ, NZ, 'concreto', ST);
  cuad([N0, EV, BZ - 2], [N0, EV, NZ], [CX, RG, NZ], [CX, RG, BZ - 2], 'liso', RF);
  cuad([N1 + 0.3, EV - 0.1, BZ], [N1 + 0.3, EV - 0.1, NZ], [CX, RG, NZ], [CX, RG, BZ], 'liso', RF);
  tri([N0, EV, NZ], [N1, EV, NZ], [CX, RG, NZ], 'ladrillo', BR);
  beam([CX, RG, BZ - 2], [CX, RG, NZ], [0.09, 0, 0], [0, 0.09, 0], 'liso', RF2);
  caja(N0 - 0.35, N0, 3.4, 3.62, BZ, NZ, 'concreto', WH);
  caja(N1, N1 + 0.3, 8.6, 9.1, BZ, NZ, 'concreto', WH);
  for (let i = 0; i < 5; i++) {
    const z0 = BZ + i * 4.8, z1 = z0 + 4.8, zc = z0 + 2.4, AP = 12.4, xg = N0 - 0.04;
    // left side: a gable over each bay
    tri([xg, 9.0, z0], [xg, 9.0, z1], [xg, AP, zc], 'ladrillo', BR);
    const xb = N0 + (AP - EV) / SL;
    tri([xg, AP, zc], [xb, AP, zc], [N0, EV, z0], 'liso', RF);
    tri([xg, AP, zc], [xb, AP, zc], [N0, EV, z1], 'liso', RF);
    beam([xg, 8.85, z0 + 0.1], [xg, AP + 0.1, zc], [0.16, 0, 0], [0, 0.18, 0], 'concreto', WH);
    beam([xg, 8.85, z1 - 0.1], [xg, AP + 0.1, zc], [0.16, 0, 0], [0, 0.18, 0], 'concreto', WH);
    bx('izq', zc - 0.07, zc + 0.07, 9.9, 10.9, xg, 0.05, 'liso', DK);
    bx('izq', zc - 0.35, zc + 0.35, 10.33, 10.47, xg, 0.05, 'liso', DK);
    lanceta('izq', zc, 0.98, 3.85, 6.7, 1.75, N0);
    // buttress at the far edge of the bay
    caja(0.35, N0, 0, 3.5, z1 - 0.28, z1 + 0.28, 'concreto', WH);
    cuad([0.35, 3.5, z1 - 0.28], [0.35, 3.5, z1 + 0.28], [0.75, 4.2, z1 + 0.28], [0.75, 4.2, z1 - 0.28], 'concreto', WH);
    caja(0.75, N0, 3.5, 8.9, z1 - 0.24, z1 + 0.24, 'concreto', WH);
    pinaculo(0.98, z1, 8.9, 0.24, 0.9, 1.6);
    if (i === 2) {
      pano('izq', zc - 0.75, zc + 0.75, 0, 2.9, N0 - 0.18, 'liso', RED);
      for (const s of [-1, 1]) caja(N0 - 0.3, N0, 0, 3.0, zc + s * 0.87 - 0.12, zc + s * 0.87 + 0.12, 'concreto', WH);
      caja(N0 - 0.3, N0, 2.9, 3.15, zc - 1, zc + 1, 'concreto', WH);
    } else {
      pano('izq', zc - 1.6, zc + 1.6, 0.9, 3.0, N0 - 0.03, 'ladrillo', BR2);
      pano('izq', zc - 1.0, zc + 0.9, 1.0, 1.9, N0 - 0.05, 'liso', i % 2 ? 0x7f8e98 : 0xa39a94);
    }
    // right side: straight eave and raking struts
    lanceta('der', zc, 0.9, 3.85, 6.4, 1.6, N1);
    for (const e of [-0.22, 0.22])
      beam([17.5, 0.0, z1 + e - 0.25], [16.0, 9.0, z1 + e - 0.25], [0.13, 0, 0], [0, 0, 0.08], 'concreto', WH);
    for (let k = 1; k < 6; k++) {
      const y = k * 1.5, x = 17.5 - y / 6;
      caja(x - 0.1, x + 0.1, y - 0.07, y + 0.07, z1 - 0.47, z1 - 0.03, 'concreto', WH);
    }
    caja(N1, 16.35, 8.9, 9.25, z1 - 0.6, z1 + 0.1, 'concreto', WH);
    if (i === 1 || i === 3) {
      const yd = 11.6, xd = CX + (RG - yd) / SL;
      caja(xd - 0.9, xd + 0.5, yd - 0.5, yd + 0.5, zc - 0.4, zc + 0.4, 'liso', RF2);
      pano('der', zc - 0.25, zc + 0.25, yd - 0.25, yd + 0.35, xd + 0.52, 'liso', DK);
      hip(xd - 1.0, xd + 0.65, zc - 0.55, zc + 0.55, yd + 0.5, 0.45, RF);
    }
  }
  // fleche
  caja(CX - 0.6, CX + 0.6, 14.7, 15.8, 29.4, 30.6, 'liso', RF2);
  for (const a of [-0.45, 0.45]) for (const b of [-0.45, 0.45])
    caja(CX + a - 0.08, CX + a + 0.08, 15.8, 16.7, 30 + b - 0.08, 30 + b + 0.08, 'liso', RF2);
  caja(CX - 0.65, CX + 0.65, 16.7, 16.85, 29.35, 30.65, 'liso', RF2);
  aguja(CX, 30, 0.62, 16.85, 21.2, RF);
  caja(CX - 0.04, CX + 0.04, 20.9, 22.0, 29.96, 30.04, 'metal', DK);
  caja(CX - 0.22, CX + 0.22, 21.6, 21.68, 29.96, 30.04, 'metal', DK);

  // polygonal apse
  const ap = [[2.2, NZ], [2.2, 34.6], [5.5, 38], [11.5, 38], [14.8, 34.6], [14.8, NZ]];
  for (let i = 0; i < 5; i++) {
    const a = ap[i], b = ap[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 8.7, b[1]], [a[0], 8.7, a[1]], 'ladrillo', BR);
    cuad([a[0], 8.7, a[1]], [b[0], 8.7, b[1]], [b[0], 9.1, b[1]], [a[0], 9.1, a[1]], 'concreto', WH);
    tri([a[0], 9.1, a[1]], [b[0], 9.1, b[1]], [CX, 14.9, NZ], 'liso', RF);
  }
  for (let i = 1; i < 5; i++) {
    const [x, z] = ap[i];
    caja(x - 0.28, x + 0.28, 0, 8.7, z - 0.28, z + 0.28, 'concreto', WH);
    pinaculo(x, z, 8.7, 0.22, 0.8, 1.3);
  }
  lanceta('izq', 33.4, 0.6, 4.2, 6.6, 1.2, 2.2);
  lanceta('fondo', CX, 0.9, 4.6, 6.6, 1.5, 38);

  // side chapel on the right flank
  caja(N1, 20, 0, 6.2, 26.5, 31.8, 'ladrillo', BR);
  caja(N1, 20.2, 6.2, 6.5, 26.3, 32, 'concreto', WH);
  hip(N1 - 0.5, 20.25, 26.25, 32.05, 6.5, 2.4, RF);
  lanceta('frente', 18.4, 0.6, 3.4, 4.5, 0.9, 26.5);
  lanceta('der', 29.1, 0.8, 3.2, 4.5, 1.1, 20);

  // ---------- low link with white balustrade ----------
  caja(1.4, 10, 0, 3.7, 37, 44, 'ladrillo', BR);
  caja(1.2, 10.1, 3.7, 3.95, 36.9, 44, 'concreto', WH);
  baranda('izq', 37, 44, 3.95, 1.35, { alto: 0.95, color: WH, cada: 0.35 });
  for (let i = 0; i < 4; i++) {
    const z = 37.2 + i * 2.15;
    caja(1.15, 1.45, 0, 3.7, z - 0.15, z + 0.15, 'concreto', WH);
    pinaculo(1.4, z, 3.95, 0.16, 0.95, 0.7);
    if (i < 3) ventana('izq', z + 0.6, z + 1.55, 1.2, 2.9, 1.4, { vidrio: GL, marco: WH, ny: 2 });
  }

  // ---------- two-storey convent and cloister wings ----------
  const PK = 0xb3917c;
  const ala = (x0, x1, z0, z1, h, r) => {
    caja(x0, x1, 0, h, z0, z1, 'liso', PK);
    caja(x0 - 0.1, x1 + 0.1, 0, 0.7, z0 - 0.1, z1 + 0.1, 'concreto', ST);
    caja(x0 - 0.5, x1 + 0.5, h, h + 0.15, z0 - 0.5, z1 + 0.5, 'liso', 0x6d4a38);
    hip(x0 - 0.55, x1 + 0.55, z0 - 0.55, z1 + 0.55, h + 0.15, r, TJ);
  };
  const fila = (c, a0, a1, p, n, pisos) => rejilla(a0, a1, 0, pisos * 3.15, n, pisos, (u, v, y0, y1, i, j) => {
    const m = (u + v) / 2;
    ventana(c, m - 0.5, m + 0.5, y0 + 1.1, y0 + 2.6, p, { vidrio: GL, marco: WH, grosor: 0.12, nx: 2, ny: 2 });
  }, { margenX: 0, margenY: 0 });
  // glazed cloister gallery (inferred: these fronts are hidden behind the street wall in the photos)
  const galeria = (a0, a1, p, n) => {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      ventana('frente', a0 + i * w + 0.18, a0 + (i + 1) * w - 0.18, 0.85, 4.7, p, { vidrio: GL, marco: WH, grosor: 0.1, nx: 3, ny: 3 });
  };
  ala(1.4, 10, 44, 70, 6.5, 2.0);
  caja(1.28, 1.4, 3.2, 3.4, 44, 70, 'concreto', WH);
  fila('izq', 44.4, 69.6, 1.4, 9, 2);
  fila('der', 44.4, 57, 10, 4, 2);
  fila('fondo', 1.8, 9.6, 70, 3, 2);
  ala(24, 50, 20, 29, 5.2, 1.9);
  galeria(24.3, 49.7, 20, 9);
  fila('fondo', 24.5, 41, 29, 5, 1);
  ala(42, 50, 29, 60, 5.2, 1.7);
  fila('izq', 30, 59, 42, 9, 1);
  fila('der', 30, 59, 50, 9, 1);
  ala(10, 50, 60, 68, 5.2, 1.7);
  galeria(10.6, 41.4, 60, 11);
  fila('fondo', 11, 49, 68, 11, 1);
  // solar panels and chimney on the front tiled roof
  const yr = z => 5.35 + (z - 19.45) * 1.9 / 5.05 + 0.06;
  inclinado(33, 37.5, yr(21.5), 21.5, yr(23.6), 23.6, 'vidrio', 0x26364a);
  caja(31.2, 32.4, 6.3, 7.7, 23.2, 24, 'ladrillo', BR);
  caja(31.05, 32.55, 7.7, 7.85, 23.05, 24.15, 'concreto', ST);

  // ---------- iron fences beside the porch ----------
  baranda('frente', 0.9, 5.2, 0, 0.35, { alto: 3.1, color: IR, cada: 0.17 });
  baranda('frente', 11.9, 19.4, 0, 0.35, { alto: 3.1, color: IR, cada: 0.17 });
  for (const x of [0.9, 2.7, 5.1, 11.95, 14.4, 16.9, 19.3]) caja(x - 0.05, x + 0.05, 0, 3.2, 0.3, 0.4, 'metal', IR);
  for (const y of [0.25, 1.6, 2.85]) {
    caja(0.9, 5.2, y, y + 0.05, 0.32, 0.38, 'metal', IR);
    caja(11.9, 19.4, y, y + 0.05, 0.32, 0.38, 'metal', IR);
  }

  // ---------- brick street wall with graffiti ----------
  const W0 = 19.4, W1 = 59.2, WZ = 0.25;
  caja(W0, W1, 0, 3.7, WZ, WZ + 0.35, 'ladrillo', 0xa0674c);
  caja(W0 - 0.05, W1, 3.7, 3.85, WZ - 0.1, WZ + 0.45, 'concreto', 0x6f6a61);
  caja(W0, W1, 0, 0.3, WZ - 0.06, WZ, 'concreto', ST);
  caja(58.85, W1, 0, 3.7, WZ + 0.35, 24, 'ladrillo', 0xa0674c);
  caja(58.8, W1, 3.7, 3.85, WZ + 0.35, 24, 'concreto', 0x6f6a61);
  const g = ['TC', 'SPRES', 'KADYE', 'YONDY', 'SER', 'PAK', 'DUO', 'RAP'];
  const low = [0xb9b4ae, 0xc0a5a3, 0xb7b0b8, 0x9fae9f, 0xa8a49c, 0x8d6a58, 0x9fb4ba, 0xaab0b4];
  const ac = [0x3c5468, 0x96323c, 0x7b6a92, 0x3e7d5e, 0x2c2c2e, 0x2c2c2e, 0x35587c, 0x3a3a40];
  const bw = (W1 - W0) / 8;
  for (let i = 0; i <= 8; i++) {
    const x = Math.min(W1 - 0.2, Math.max(W0 + 0.2, W0 + i * bw));
    caja(x - 0.2, x + 0.2, 0, 3.7, WZ - 0.08, WZ, i > 5 ? 'concreto' : 'ladrillo', i > 5 ? 0x9a9184 : 0xa0674c);
  }
  for (let i = 0; i < 8; i++) {
    const a = W0 + i * bw + 0.4, b = a + bw - 0.8, p = WZ - 0.02, q = WZ - 0.04;
    aviso('frente', a, b, 2.35, 3.5, p, g[i], { fondo: 0xc6c2bc, tinta: 0x242428 });
    pano('frente', a, b, 0.5, 2.25, p, 'ladrillo', low[i]);
    for (let k = 0; k < 4; k++) {
      const x = a + 0.15 + k * (b - a - 0.3) / 4, w = (b - a - 0.3) / 4;
      cuad([x, 0.7, q], [x + w * 0.3, 0.7, q], [x + w * 0.75, 2.05, q], [x + w * 0.5, 2.05, q], 'liso', ac[i]);
      cuad([x + w * 0.55, 0.7, q], [x + w * 0.8, 0.7, q], [x + w * 0.9, 1.4, q], [x + w * 0.7, 1.5, q], 'liso', ac[i]);
    }
  }
}
