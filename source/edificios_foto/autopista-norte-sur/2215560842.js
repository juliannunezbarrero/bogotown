export const medidas = { ancho: 17.4, fondo: 32.8, alto: 13.6 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xc8bc9e, CREMA2 = 0xb9ac8e, LADO = 0xbdb39b, MARRON = 0x4b3c35, AMAR = 0xc8963a;
  const AZUL = 0x34597c, OSC = 0x1c232b, ORO = 0xb98a3c, BLANCO = 0xeeece4, NEGRO = 0x2a2422;
  const X0 = 1.7, X1 = 17.4, ZB = 31.9, F = 1.0;
  const lim = v => Math.max(X0, Math.min(X1, v));

  // ---------- helpers ----------
  const bx = (x0, x1, y0, y1, z0, z1, m, c) => { // box with underside
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };
  const cil = (cx, cz, r0, r1, y0, y1, n, m, c) => { // vertical cylinder / cone
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], m, c);
    }
  };
  const disco = (cx, cy, r, z0, z1, n, m, c) => { // drum facing the street (n even)
    const P = (i, z) => [cx + r * Math.cos(2 * Math.PI * i / n), cy + r * Math.sin(2 * Math.PI * i / n), z];
    for (let i = 0; i < n; i++) cuad(P(i, z0), P(i + 1, z0), P(i + 1, z1), P(i, z1), m, c);
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z0], P(i, z0), P(i + 1, z0), P(i + 2, z0), m, c);
  };
  const anillo = (cx, cy, r0, r1, a0, a1, z, n, c) => { // flat ring arc, degrees
    for (let i = 0; i < n; i++) {
      const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180, b = (a0 + (a1 - a0) * (i + 1) / n) * Math.PI / 180;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', c);
    }
  };
  const arco = (x0, x1, y, alza, g, z0, z1, n, c) => { // shallow curved moulding
    const f = t => y + alza * Math.sqrt(Math.max(0, 1 - Math.pow(2 * t - 1, 2) * 0.96));
    for (let i = 0; i < n; i++) {
      const t = i / n, u = (i + 1) / n, a = x0 + (x1 - x0) * t, b = x0 + (x1 - x0) * u, p = f(t), q = f(u);
      cuad([a, p, z0], [b, q, z0], [b, q + g, z0], [a, p + g, z0], 'liso', c);
      cuad([a, p + g, z0], [b, q + g, z0], [b, q + g, z1], [a, p + g, z1], 'liso', c);
      cuad([a, p, z0], [b, q, z0], [b, q, z1], [a, p, z1], 'liso', c);
    }
    cuad([x0, f(0), z0], [x0, f(0) + g, z0], [x0, f(0) + g, z1], [x0, f(0), z1], 'liso', c);
    cuad([x1, f(1), z0], [x1, f(1) + g, z0], [x1, f(1) + g, z1], [x1, f(1), z1], 'liso', c);
    return f;
  };

  // ---------- massing ----------
  caja(X0, X1, 0, 3.5, 1.9, ZB, 'concreto', LADO);              // ground floor, set back
  caja(4.4, X1, 3.5, 7.6, 1.5, ZB, 'concreto', LADO);           // second floor
  caja(X0, 4.4, 3.5, 7.6, 3.2, ZB, 'concreto', LADO);           // second floor behind balcony
  caja(X0, 4.4, 3.5, 4.4, 1.5, 3.2, 'liso', CREMA);             // balcony slab
  caja(X0, X1, 7.6, 11.3, 1.3, ZB, 'concreto', LADO);           // third floor
  caja(0.15, X0, 0, 6.8, 23.3, ZB, 'concreto', LADO);           // rear left annex
  caja(X0, X1, 3.5, 4.45, F, 1.5, 'liso', CREMA);               // band under the big arches
  cuad([X0, 3.5, F], [X1, 3.5, F], [X1, 3.5, 1.9], [X0, 3.5, 1.9], 'liso', CREMA2);
  cuad([X0, 7.58, F], [4.4, 7.58, F], [4.4, 7.58, 3.2], [X0, 7.58, 3.2], 'liso', CREMA2);
  caja(X0, 1.95, 4.4, 7.6, 1.01, 3.2, 'liso', CREMA);
  caja(17.0, X1, 4.45, 7.6, 1.01, 1.5, 'liso', CREMA);
  caja(17.0, X1, 0, 3.5, 1.01, 1.9, 'liso', CREMA);

  // ---------- roof ----------
  techo(X0 + 0.2, X1 - 0.2, 1.5, ZB - 0.2, 11.32, 'concreto', 0x8c8981);
  caja(X0, X0 + 0.22, 11.3, 11.7, 1.3, ZB, 'concreto', LADO);
  caja(X1 - 0.22, X1, 11.3, 11.7, 1.3, ZB, 'concreto', LADO);
  caja(X0 + 0.22, X1 - 0.22, 11.3, 11.7, ZB - 0.22, ZB, 'concreto', LADO);
  techo(X0, X0 + 0.24, 1.3, ZB, 11.72, 'liso', 0x6a625a);
  techo(X1 - 0.24, X1, 1.3, ZB, 11.72, 'liso', 0x6a625a);
  caja(3.2, 6.2, 11.3, 13.2, 19, 22.5, 'concreto', LADO);
  ventana('frente', 4.2, 5.1, 11.5, 12.9, 19, {vidrio: OSC, marco: 0x6b6b6b});
  caja(2.6, 4.2, 11.3, 12.2, 12, 13.4, 'metal', 0x85888a);

  // ---------- third floor facade skin with real openings ----------
  const paso = 4.8 / 7, ax = 2.0;
  const huecos = [
    [ax + 3 * paso, ax + 7 * paso, 9.12, 10.05],
    [7.76, 8.75, 8.43, 9.95], [9.4, 10.5, 8.43, 9.95],
    [11.9, 15.75, 8.75, 10.05]
  ];
  let cur = X0;
  for (const h of huecos) {
    caja(cur, h[0], 7.6, 11.3, F, 1.3, 'liso', CREMA);
    caja(h[0], h[1], 7.6, h[2], F, 1.3, 'liso', CREMA);
    bx(h[0], h[1], h[3], 11.3, F, 1.3, 'liso', CREMA);
    cur = h[1];
  }
  caja(cur, X1, 7.6, 11.3, F, 1.3, 'liso', CREMA);

  // ---------- scalloped crown ----------
  const nodos = [[X0, 11.9], [5.45, 12.65], [9.5, 13.55], [13.5, 12.7], [X1, 11.9]];
  const sag = [0.42, 0.5, 0.5, 0.42];
  const perfil = x => {
    for (let k = 0; k < 4; k++) {
      const A = nodos[k], B = nodos[k + 1];
      if (x <= B[0] + 1e-6) {
        const t = (x - A[0]) / (B[0] - A[0]);
        return A[1] + (B[1] - A[1]) * t - sag[k] * 4 * t * (1 - t);
      }
    }
    return 11.9;
  };
  const NS = 12;
  for (let k = 0; k < 4; k++) for (let i = 0; i < NS; i++) {
    const w = (nodos[k + 1][0] - nodos[k][0]) / NS;
    const a = nodos[k][0] + w * i, b = Math.min(X1, a + w), p = perfil(a), q = perfil(b);
    cuad([a, 11.3, F], [b, 11.3, F], [b, q, F], [a, p, F], 'liso', CREMA);
    cuad([a, 11.3, 1.3], [b, 11.3, 1.3], [b, q, 1.3], [a, p, 1.3], 'concreto', LADO);
    cuad([a, p - 0.13, 0.78], [b, q - 0.13, 0.78], [b, q, 0.78], [a, p, 0.78], 'liso', MARRON);
    cuad([a, p, 0.78], [b, q, 0.78], [b, q, 1.36], [a, p, 1.36], 'liso', MARRON);
    cuad([a, p - 0.13, 0.78], [b, q - 0.13, 0.78], [b, q - 0.13, F], [a, p - 0.13, F], 'liso', MARRON);
    cuad([a, p - 0.13, 1.36], [b, q - 0.13, 1.36], [b, q, 1.36], [a, p, 1.36], 'liso', MARRON);
  }
  for (const x of [X0, X1]) {
    cuad([x, 11.3, F], [x, 11.3, 1.3], [x, 11.9, 1.3], [x, 11.9, F], 'liso', CREMA);
    cuad([x, 11.77, 0.78], [x, 11.77, 1.36], [x, 11.9, 1.36], [x, 11.9, 0.78], 'liso', MARRON);
  }
  // pleated panel hanging below the crown
  const NP = 17, wp = 8.05 / NP;
  for (let i = 0; i < NP; i++) {
    const a = 5.45 + i * wp, b = a + wp, y0 = 11.48, p = perfil(a) - 0.1, q = perfil(b) - 0.1;
    cuad([a, y0 + 0.08, 0.98], [b, y0, 0.82], [b, q, 0.82], [a, p, 0.98], 'liso', CREMA);
    cuad([b, y0, 0.82], [b, y0, F], [b, q, F], [b, q, 0.82], 'liso', CREMA2);
    cuad([a, y0 + 0.08, F], [a, y0 + 0.08, 0.98], [b, y0, 0.82], [b, y0, F], 'liso', CREMA2);
  }

  // ---------- arcade of seven pointed hoods ----------
  for (let i = 3; i < 7; i++)
    ventana('frente', ax + i * paso + 0.06, ax + (i + 1) * paso - 0.06, 9.14, 10.03, 1.3, {vidrio: OSC, marco: 0x5a5048, grosor: 0.04});
  for (let i = 0; i <= 7; i++) {
    const x = ax + i * paso;
    bx(x - 0.08, x + 0.08, 9.1, 9.98, 0.74, F, 'liso', CREMA);
    bx(x - 0.13, x + 0.13, 9.95, 10.1, 0.66, F, 'liso', MARRON);
    bx(x - 0.07, x + 0.07, 8.7, 8.86, 0.72, F, 'liso', MARRON);
  }
  for (let i = 0; i < 7; i++) {
    const cx = ax + (i + 0.5) * paso, hw = paso / 2 - 0.01, N = 6, H = 0.76, yb = 10.08;
    const w = t => hw * (1 - Math.pow(t, 1.9)) + 0.004;
    for (let k = 0; k < N; k++) {
      const t = k / N, u = (k + 1) / N, y = yb + H * t, v = yb + H * u;
      const yi = yb + H * 0.74 * t, vi = yb + H * 0.74 * u;
      for (const s of [-1, 1]) {
        const a = cx + s * w(t), b = cx + s * w(u), c = cx + s * w(t) * 0.7, d = cx + s * w(u) * 0.7;
        cuad([a, y, 0.62], [b, v, 0.62], [d, vi, 0.62], [c, yi, 0.62], 'liso', MARRON);
        cuad([a, y, 0.62], [b, v, 0.62], [b, v, F], [a, y, F], 'liso', MARRON);
        cuad([c, yi, 0.62], [d, vi, 0.62], [d, vi, 0.84], [c, yi, 0.84], 'liso', MARRON);
      }
      cuad([cx - w(t) * 0.7, yi, 0.84], [cx + w(t) * 0.7, yi, 0.84], [cx + w(u) * 0.7, vi, 0.84], [cx - w(u) * 0.7, vi, 0.84], 'liso', 0x8d8069);
    }
    cuad([cx - hw, yb, 0.62], [cx + hw, yb, 0.62], [cx + hw, yb, F], [cx - hw, yb, F], 'liso', 0x7a6c5a);
  }
  bx(1.88, 6.92, 8.86, 9.1, 0.56, F, 'liso', MARRON);

  // ---------- central twin window ----------
  ventana('frente', 7.76, 8.75, 8.43, 9.95, 1.3, {vidrio: AZUL, marco: 0x3b3835, grosor: 0.06});
  ventana('frente', 9.4, 10.5, 8.43, 9.95, 1.3, {vidrio: AZUL, marco: 0x3b3835, grosor: 0.06});
  arco(7.2, 9.02, 10.0, 0.3, 0.17, 0.5, F, 10, MARRON);
  arco(9.12, 10.98, 10.0, 0.3, 0.17, 0.5, F, 10, MARRON);
  bx(7.25, 8.8, 8.2, 8.42, 0.62, F, 'liso', MARRON);
  bx(9.34, 10.9, 8.2, 8.42, 0.62, F, 'liso', MARRON);
  for (const x of [7.45, 8.45, 9.6, 10.6]) bx(x - 0.07, x + 0.07, 8.07, 8.2, 0.75, F, 'liso', MARRON);
  cil(9.07, 0.8, 0.2, 0.2, 7.98, 9.85, 12, 'liso', AMAR);
  bx(8.77, 9.37, 9.95, 10.14, 0.48, F, 'liso', MARRON);
  bx(8.84, 9.3, 9.8, 9.95, 0.56, F, 'liso', MARRON);
  bx(8.78, 9.36, 7.86, 8.0, 0.5, F, 'liso', MARRON);
  cil(9.07, 0.8, 0.12, 0.27, 7.66, 7.86, 12, 'liso', MARRON);
  bx(8.95, 9.19, 7.64, 7.86, 0.72, F, 'liso', MARRON);

  // ---------- right window with notched brown frame ----------
  ventana('frente', 11.9, 15.75, 8.75, 10.05, 1.3, {vidrio: AZUL, marco: 0x35302d, grosor: 0.06, nx: 2, ny: 1});
  {
    const oct = (a, b, c, d, k) => [[a + k, c], [b - k, c], [b, c + k], [b, d - k], [b - k, d], [a + k, d], [a, d - k], [a, c + k]];
    const O = oct(11.6, 16.05, 8.47, 10.33, 0.24), I = oct(11.9, 15.75, 8.75, 10.05, 0.14);
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8, z = 0.8;
      cuad([...O[i], z], [...O[j], z], [...I[j], z], [...I[i], z], 'liso', MARRON);
      cuad([...O[i], z], [...O[j], z], [...O[j], F], [...O[i], F], 'liso', MARRON);
      cuad([...I[i], z], [...I[j], z], [...I[j], 1.25], [...I[i], 1.25], 'liso', MARRON);
    }
    bx(12.0, 15.6, 8.37, 8.49, 0.8, F, 'liso', MARRON);
  }

  // ---------- second floor: great arches, recessed glazing ----------
  pano('frente', 4.45, 17.0, 4.45, 7.55, 1.48, 'vidrio', AZUL);
  for (const x of [5.9, 6.9, 7.8, 9.9, 10.9, 11.9, 13.5, 14.6, 15.7, 16.6])
    caja(x - 0.025, x + 0.025, 4.45, 7.5, 1.42, 1.48, 'metal', 0x2c3a48);
  caja(4.45, 17.0, 4.45, 4.52, 1.4, 1.48, 'metal', 0x2c3a48);
  const arcos = [ // xi, xf, centre, a, base, height
    [X0, 5.1, 2.9, 2.3, 5.9, 1.35],
    [5.1, 8.35, 5.8, 2.55, 3.8, 2.6],
    [8.95, 12.95, 12.2, 3.25, 3.8, 2.65],
    [12.95, X1, 15.7, 2.9, 5.9, 1.4]
  ];
  const YB = 4.45, G = 0.2, ZA = 0.8;
  for (const [xi, xf, c, a, b, h] of arcos) {
    const t0 = Math.acos(Math.max(-1, (xi - c) / a)), t1 = Math.acos(Math.min(1, (xf - c) / a)), N = 18;
    const P = i => {
      const t = t0 + (t1 - t0) * i / N, x = lim(c + a * Math.cos(t)), y = b + h * Math.sin(t);
      const nx = Math.cos(t) / a, ny = Math.sin(t) / h, l = Math.hypot(nx, ny);
      return [x, y, lim(x + G * nx / l), y + G * ny / l];
    };
    for (let i = 0; i < N; i++) {
      const p = P(i), q = P(i + 1), yp = Math.max(YB, p[1]), yq = Math.max(YB, q[1]);
      cuad([p[0], yp, F], [q[0], yq, F], [q[0], 7.6, F], [p[0], 7.6, F], 'liso', CREMA);
      cuad([p[0], yp, F], [q[0], yq, F], [q[0], yq, 1.5], [p[0], yp, 1.5], 'liso', CREMA2);
      cuad([p[0], p[1], ZA], [q[0], q[1], ZA], [q[2], q[3], ZA], [p[2], p[3], ZA], 'liso', MARRON);
      cuad([p[0], p[1], ZA], [q[0], q[1], ZA], [q[0], q[1], F + 0.02], [p[0], p[1], F + 0.02], 'liso', MARRON);
      cuad([p[2], p[3], ZA], [q[2], q[3], ZA], [q[2], q[3], F + 0.02], [p[2], p[3], F + 0.02], 'liso', MARRON);
    }
  }
  pano('frente', 8.35, 8.95, YB, 7.6, F, 'liso', CREMA);

  // drums at the springing of the arches
  for (const [x, y] of [[2.08, 6.8], [5.1, 6.02], [12.95, 6.02], [16.85, 6.8]]) {
    disco(x, y, 0.37, 0.45, 1.47, 16, 'liso', 0xd2c7ab);
    if (y < 6.5) {
      bx(x - 0.29, x + 0.29, y - 0.55, y - 0.2, 0.68, 1.47, 'liso', CREMA);
      bx(x - 0.2, x + 0.2, y - 0.75, y - 0.55, 0.85, 1.47, 'liso', CREMA2);
    }
  }

  // balcony at the left
  caja(X0, 2.6, 4.45, 5.15, F, 1.2, 'liso', CREMA);
  baranda('frente', 2.6, 4.5, 4.45, 1.1, {alto: 0.7, color: 0x25211f, cada: 0.13});
  ventana('frente', 2.3, 4.1, 4.45, 6.7, 3.2, {vidrio: OSC, marco: 0x4a4540, nx: 2, ny: 1});

  // ---------- lettering and logo ----------
  const zt = 0.98;
  anillo(5.5, 7.12, 0.38, 0.56, 50, 310, zt, 18, MARRON);
  anillo(5.5, 7.12, 0.17, 0.3, 45, 315, zt, 14, MARRON);
  anillo(5.5, 7.12, 0.4, 0.54, -44, 44, zt, 8, ORO);
  anillo(5.5, 7.12, 0.2, 0.28, -38, 38, zt, 6, ORO);
  aviso('frente', 7.8, 10.25, 6.96, 7.58, zt, 'PRATO', {fondo: CREMA, tinta: MARRON});
  aviso('frente', 6.4, 11.65, 6.5, 6.92, zt, 'EVENTOS Y CONVENCIONES', {fondo: CREMA, tinta: MARRON});
  aviso('frente', 7.35, 10.7, 6.17, 6.46, zt, 'WWW.PRATOEVENTOS.COM', {fondo: CREMA, tinta: NEGRO});
  aviso('frente', 8.1, 9.85, 5.84, 6.13, zt, '310 246 6271', {fondo: CREMA, tinta: NEGRO});
  caja(6.25, 7.6, 7.13, 7.17, 0.96, F, 'liso', ORO);
  caja(10.45, 11.95, 7.13, 7.17, 0.96, F, 'liso', ORO);
  caja(6.2, 6.32, 7.09, 7.21, 0.95, F, 'liso', ORO);
  caja(11.85, 12.0, 7.09, 7.21, 0.95, F, 'liso', ORO);

  // ---------- ground floor: columns, capitals, low arches ----------
  const W = 1.9, cols = [2.18, 5.6, 9.2, 12.8, 16.55];
  pano('frente', X0, 17.0, 0, 3.5, W - 0.01, 'liso', CREMA);
  for (const x of cols) {
    const a = r => lim(x - r), b = r => lim(x + r);
    bx(a(0.62), b(0.62), 3.32, 3.68, 0.3, 1.3, 'liso', MARRON);
    bx(a(0.5), b(0.5), 3.16, 3.32, 0.45, W, 'liso', CREMA);
    bx(a(0.4), b(0.4), 3.0, 3.16, 0.62, W, 'liso', CREMA2);
    bx(a(0.32), b(0.32), 2.82, 3.0, 0.78, 1.6, 'liso', MARRON);
    cil(x, 1.15, 0.27, 0.25, 0.2, 2.84, 14, 'liso', AMAR);
    caja(a(0.42), b(0.42), 0, 0.12, 0.73, 1.57, 'liso', MARRON);
    cil(x, 1.15, 0.38, 0.28, 0.12, 0.24, 14, 'liso', MARRON);
    cuad([a(0.38), 0.13, 0.8], [b(0.38), 0.13, 0.8], [b(0.38), 0.13, 1.5], [a(0.38), 0.13, 1.5], 'liso', MARRON);
    caja(a(0.3), b(0.3), 0, 3.0, 1.72, W, 'liso', CREMA); // pilaster behind
  }
  for (let i = 0; i < 4; i++) {
    const x0 = cols[i] + 0.38, x1 = cols[i + 1] - 0.38, N = 12;
    const f = arco(x0, x1, 3.0, 0.36, 0.14, 0.8, 1.02, N, MARRON);
    for (let k = 0; k < N; k++) {
      const t = k / N, u = (k + 1) / N, a = x0 + (x1 - x0) * t, b = x0 + (x1 - x0) * u;
      cuad([a, f(t), F], [b, f(u), F], [b, 3.5, F], [a, 3.5, F], 'liso', CREMA);
      cuad([a, f(t), F], [b, f(u), F], [b, f(u), W], [a, f(t), W], 'liso', CREMA2);
    }
  }
  // block joints and plinth of the recessed wall
  for (let y = 0.75; y < 2.9; y += 0.42)
    for (const [a, b] of [[2.5, 3.15], [5.92, 6.45], [8.6, 8.88], [9.52, 9.85], [12.28, 12.48], [13.12, 13.42], [15.92, 16.23]])
      pano('frente', a, b, y, y + 0.025, W - 0.02, 'liso', 0x9c9078);
  caja(9.5, 12.5, 0, 0.3, 1.82, W, 'liso', CREMA2);
  caja(13.1, 16.25, 0, 0.3, 1.82, W, 'liso', CREMA2);

  // barred dark windows
  for (const [a, b] of [[9.92, 12.22], [13.48, 15.86]]) {
    ventana('frente', a, b, 0.62, 2.95, W - 0.02, {vidrio: OSC, marco: 0x24211f, grosor: 0.07, nx: 9, ny: 7});
    caja(a - 0.08, b + 0.08, 0.52, 0.62, 1.76, W, 'liso', CREMA2);
  }

  // entrance
  caja(6.5, 8.55, 0, 2.62, 1.82, W, 'liso', 0x33261f);
  rejilla(6.58, 8.47, 0.08, 2.54, 4, 5, (a, b, c, d) => {
    caja(a, b, c, d, 1.79, 1.83, 'liso', 0x241a16);
  }, {margenX: 0.05, margenY: 0.05});
  caja(7.515, 7.535, 0.04, 2.58, 1.78, 1.83, 'liso', 0x120d0b);
  caja(7.4, 7.44, 1.0, 1.3, 1.74, 1.82, 'metal', 0xa08a5a);
  caja(7.61, 7.65, 1.0, 1.3, 1.74, 1.82, 'metal', 0xa08a5a);
  aviso('frente', 6.8, 7.35, 1.68, 1.86, 1.77, 'ABIERTO', {fondo: 0x18242c, tinta: 0xc8f0ff});
  arco(6.8, 8.25, 2.62, 0.42, 0.05, 1.82, W, 10, MARRON);
  aviso('frente', 7.1, 7.95, 2.7, 2.92, 1.86, '129 A - 34', {fondo: CREMA, tinta: NEGRO});
  caja(6.1, 6.25, 1.6, 1.8, 1.82, W, 'liso', NEGRO);

  // parking / logo panel
  caja(3.2, 5.25, 0.35, 3.02, 1.83, W, 'liso', BLANCO);
  const zs = 1.815, ROJO = 0x8c2f2a;
  pano('frente', 3.65, 4.75, 2.62, 2.69, zs, 'liso', ROJO);
  pano('frente', 3.65, 3.72, 2.62, 2.88, zs, 'liso', ROJO);
  pano('frente', 4.68, 4.75, 2.5, 2.69, zs, 'liso', ROJO);
  cuad([3.55, 2.84, zs], [3.82, 2.84, zs], [3.695, 2.97, zs], [3.675, 2.97, zs], 'liso', ROJO);
  aviso('frente', 3.3, 5.15, 2.17, 2.46, zs, 'PARQUEADERO', {fondo: BLANCO, tinta: NEGRO});
  aviso('frente', 4.12, 5.15, 1.78, 2.08, zs, 'PRATO', {fondo: BLANCO, tinta: ROJO});
  aviso('frente', 4.12, 5.15, 1.5, 1.73, zs, 'EVENTOS', {fondo: BLANCO, tinta: NEGRO});
  aviso('frente', 4.45, 4.75, 1.26, 1.47, zs, 'Y', {fondo: BLANCO, tinta: NEGRO});
  aviso('frente', 3.45, 5.15, 0.99, 1.22, zs, 'CONVENCIONES', {fondo: BLANCO, tinta: NEGRO});
  aviso('frente', 3.62, 5.18, 0.56, 0.88, zs, '3102466271', {fondo: BLANCO, tinta: NEGRO});
  anillo(3.75, 1.78, 0.18, 0.27, 45, 315, zs, 12, ROJO);
  anillo(3.75, 1.78, 0.07, 0.13, 45, 315, zs, 10, ROJO);
  anillo(3.75, 1.78, 0.2, 0.26, -38, 38, zs, 5, ORO);
  disco(3.44, 0.72, 0.13, zs, 1.83, 12, 'liso', 0x3a9a4a);

  // ---------- party walls: blank, with faint slab lines ----------
  for (const y of [7.6, 11.25]) {
    pano('der', 1.5, ZB, y - 0.03, y + 0.03, X1 - 0.001 + 0.001, 'concreto', 0xa39a86);
    pano('izq', 3.2, ZB, y - 0.03, y + 0.03, X0, 'concreto', 0xa39a86);
  }

  // ---------- back (inferred) ----------
  for (const y of [4.5, 8.4])
    rejilla(2.4, 16.8, y, y + 1.6, 5, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, ZB, {vidrio: 0x3a4c5c, marco: 0x5a5550, nx: 2, ny: 1});
    }, {margenX: 0.5, margenY: 0});
  ventana('fondo', 9.5, 12.5, 1.1, 2.6, ZB, {vidrio: 0x3a4c5c, marco: 0x5a5550, nx: 3, ny: 1});
  pano('fondo', 4.0, 5.2, 0, 2.3, ZB + 0.01, 'metal', 0x5b5651);
}
