export const medidas = { ancho: 23.3, fondo: 73.9, alto: 13.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeceef2, MOL = 0xd9dce2, SOF = 0xe2e4e8, PIE = 0x8d806c, TEJA = 0x9c5a48, TEJAD = 0x6e4038;
  const DK = 0x24262a, GL = 0x39424a, PISO = 0xa8a29a;
  const E = 11.7, R = 13.6;
  const op = { vidrio: GL, marco: DK, grosor: 0.08, saliente: 0.06, nx: 2, ny: 4 };
  const opS = { vidrio: GL, marco: DK, grosor: 0.08, saliente: 0.06, nx: 2, ny: 3 };
  const Y1 = 2.8, Y2 = 5.15, Y3 = 7.75, Y4 = 10.1;

  // ---------- walls ----------
  function cuerpo(x0, x1, z0, z1) {
    caja(x0, x1, 0, E - 0.2, z0, z1, 'liso', W);
    caja(x0 - 0.07, x1 + 0.07, 0, 1.6, z0 - 0.07, z1 + 0.07, 'concreto', PIE);
    caja(x0 - 0.05, x1 + 0.05, 6.4, 6.52, z0 - 0.05, z1 + 0.05, 'liso', MOL);
    caja(x0 - 0.12, x1 + 0.12, 11.2, 11.36, z0 - 0.12, z1 + 0.12, 'liso', W);
    caja(x0 - 0.35, x1 + 0.35, 11.36, 11.5, z0 - 0.35, z1 + 0.35, 'liso', SOF);
  }
  cuerpo(2.5, 22.5, 0, 9.1);
  cuerpo(2.4, 20.8, 64.2, 72);

  caja(5.9, 18.2, 0, E - 0.2, 9, 64.3, 'liso', W);
  caja(5.83, 18.2, 0, 1.6, 9.1, 64.2, 'concreto', PIE);
  caja(5.85, 18.2, 6.4, 6.52, 9.1, 64.2, 'liso', MOL);
  caja(5.6, 18.2, 11.3, 11.5, 9.1, 64.2, 'liso', SOF);

  // ---------- eaves ----------
  function alero(x0, x1, z0, z1) {
    caja(x0 + 0.05, x1 - 0.05, 11.48, 11.63, z0 + 0.05, z1 - 0.05, 'liso', SOF);
    caja(x0, x1, 11.61, E, z0, z1, 'liso', TEJAD);
  }
  alero(1.7, 23.2, -0.85, 9.9);
  alero(5.3, 21.5, 9.85, 63.45);
  alero(1.7, 21.5, 63.4, 72.8);

  // ---------- hipped roofs ----------
  function cuatroAguas(x0, x1, z0, z1, xa, xb) {
    const m = (z0 + z1) / 2, d = 0.05;
    cuad([x0, E, z0], [x1, E, z0], [xb, R, m - d], [xa, R, m - d], 'liso', TEJA);
    cuad([x1, E, z1], [x0, E, z1], [xa, R, m + d], [xb, R, m + d], 'liso', TEJA);
    cuad([x0, E, z1], [x0, E, z0], [xa, R, m - d], [xa, R, m + d], 'liso', TEJA);
    cuad([x1, E, z0], [x1, E, z1], [xb, R, m + d], [xb, R, m - d], 'liso', TEJA);
    caja(xa - 0.05, xb + 0.05, R - 0.12, R + 0.06, m - 0.14, m + 0.14, 'liso', TEJAD);
  }
  cuatroAguas(1.7, 23.2, -0.85, 9.9, 7, 17.9);
  cuatroAguas(1.7, 21.5, 63.4, 72.8, 6.5, 16.7);
  const XR = 13.4;
  cuad([5.3, E, 9.9], [XR, R, 4.52], [XR, R, 68.1], [5.3, E, 63.4], 'liso', TEJA);
  cuad([21.5, E, 9.9], [XR, R, 4.52], [XR, R, 68.1], [21.5, E, 63.4], 'liso', TEJA);
  caja(XR - 0.14, XR + 0.14, R - 0.12, R + 0.06, 4.5, 68.1, 'liso', TEJAD);

  // ---------- main facade ----------
  function marcoPanel(a0, a1, y0, y1) {
    const g = 0.07, s = -0.035;
    caja(a0, a1, y0, y0 + g, s, 0.01, 'liso', MOL);
    caja(a0, a1, y1 - g, y1, s, 0.01, 'liso', MOL);
    caja(a0, a0 + g, y0 + g, y1 - g, s, 0.01, 'liso', MOL);
    caja(a1 - g, a1, y0 + g, y1 - g, s, 0.01, 'liso', MOL);
  }
  for (const [a, b] of [[3.1, 11.4], [12.2, 14.8], [15.3, 21.9]]) {
    marcoPanel(a, b, 6.95, 10.95);
    marcoPanel(a, b, 1.95, 5.85);
  }
  for (const [a, b] of [[4.2, 5.27], [6.38, 7.48], [8.69, 9.39], [10.03, 10.71],
    [12.75, 13.85], [15.8, 16.53], [17.15, 17.9], [19.65, 20.75]]) {
    ventana('frente', a, b, Y3, Y4, 0, op);
  }
  for (const [a, b] of [[4.14, 5.25], [6.3, 7.5], [19.75, 20.88]]) {
    ventana('frente', a, b, Y1, Y2, 0, op);
  }
  caja(11.75, 11.86, 0, 11.4, -0.13, 0.01, 'metal', 0xe3e5e8);

  // ---------- right side of front pavilion: arched openings ----------
  function tira(p, zc, r, y0, ys, color, mat) {
    const yb = ys - 0.3, n = 8;
    pano('der', zc - r, zc + r, y0, yb, p, mat, color);
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const za = zc + r * Math.cos(t0), zb = zc + r * Math.cos(t1);
      cuad([p, yb, za], [p, yb, zb], [p, ys + r * Math.sin(t1), zb], [p, ys + r * Math.sin(t0), za], mat, color);
    }
  }
  function arco(p, zc, r, y0, ytop, puerta) {
    const ys = ytop - r;
    tira(p + 0.02, zc, r + 0.09, y0 - 0.08, ys, DK, 'liso');
    tira(p + 0.045, zc, r, y0, ys, puerta ? 0x2b2f33 : GL, 'vidrio');
    caja(p, p + 0.08, y0, ytop, zc - 0.03, zc + 0.03, 'liso', DK);
    const n = puerta ? 4 : 3;
    for (let i = 1; i <= n; i++) {
      const y = y0 + (ys - y0) * i / n;
      caja(p, p + 0.075, y - 0.025, y + 0.025, zc - r, zc + r, 'liso', DK);
    }
    if (!puerta) caja(p - 0.02, p + 0.12, y0 - 0.18, y0 - 0.08, zc - r - 0.15, zc + r + 0.15, 'liso', MOL);
  }
  for (const z of [2.4, 4.9, 7.4]) arco(22.5, z, 0.52, 7.75, 10.25, false);
  arco(22.5, 2.4, 0.52, 2.8, 5.3, false);
  arco(22.5, 7.4, 0.52, 2.8, 5.3, false);
  arco(22.58, 4.9, 0.56, 0.7, 5.3, true);
  caja(22.5, 22.9, 0, 0.6, 3.9, 5.9, 'concreto', PISO);
  caja(22.9, 23.2, 0, 0.3, 3.9, 5.9, 'concreto', PISO);
  caja(22.49, 22.6, 0, 11.4, 0.3, 0.41, 'metal', 0xe3e5e8);

  // ---------- left side of front pavilion ----------
  for (const z of [2.6, 5.8]) {
    ventana('izq', z - 0.55, z + 0.55, Y3, Y4, 2.5, op);
    ventana('izq', z - 0.55, z + 0.55, Y1, Y2, 2.5, op);
  }
  caja(2.39, 2.51, 0, 11.4, 0.4, 0.51, 'metal', 0xb9bdc2);

  // rear faces of the front pavilion / front faces of the rear one
  ventana('fondo', 3.7, 4.8, Y3, Y4, 9.1, opS);
  ventana('fondo', 3.7, 4.8, Y1, Y2, 9.1, opS);
  ventana('frente', 3.6, 4.7, Y3, Y4, 64.2, opS);
  ventana('frente', 3.6, 4.7, Y1, Y2, 64.2, opS);

  // ---------- left side of long body ----------
  for (const z of [11.6, 14.6, 17.6, 20.6, 23.6, 48.6, 51.6, 54.6, 57.6, 60.6]) {
    ventana('izq', z - 0.55, z + 0.55, Y3, Y4, 5.9, opS);
    ventana('izq', z - 0.55, z + 0.55, Y1, Y2, 5.9, opS);
  }

  // ---------- angled left wing ----------
  const A = [6.0, 27.6], B = [0.6, 32.0], C = [0.6, 41.3], D = [6.0, 46.0];
  function muro(P, Q, nv) {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    let nx = dz / L, nz = -dx / L;
    // outward means away from the interior point (6, 36.7)
    if ((P[0] - 6) * nx + (P[1] - 36.7) * nz < 0) { nx = -nx; nz = -nz; }
    const q = (t0, t1, y0, y1, o, mat, col) => {
      const a = [P[0] + dx * t0 + nx * o, P[1] + dz * t0 + nz * o];
      const b = [P[0] + dx * t1 + nx * o, P[1] + dz * t1 + nz * o];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    };
    q(0, 1, 0, 11.55, 0, 'liso', W);
    q(0, 1, 0, 1.6, 0.05, 'concreto', PIE);
    q(0, 1, 6.4, 6.52, 0.04, 'liso', MOL);
    for (let i = 0; i < nv; i++) {
      const c = (i + 0.5) / nv, h = 0.55 / L, f = 0.08 / L;
      for (const [y0, y1] of [[Y1, Y2], [Y3, Y4]]) {
        q(c - h, c + h, y0, y1, 0.03, 'liso', DK);
        q(c - h + f, c - f / 2, y0 + 0.08, y1 - 0.08, 0.05, 'vidrio', GL);
        q(c + f / 2, c + h - f, y0 + 0.08, y1 - 0.08, 0.05, 'vidrio', GL);
      }
    }
  }
  muro(A, B, 2);
  muro(B, C, 3);
  muro(C, D, 2);
  const a1 = [5.3, 27.3], b1 = [0.05, 31.6], c1 = [0.05, 41.6], d1 = [5.3, 46.1];
  cuad([a1[0], 11.5, a1[1]], [b1[0], 11.5, b1[1]], [c1[0], 11.5, c1[1]], [d1[0], 11.5, d1[1]], 'liso', SOF);
  for (const [p, q] of [[a1, b1], [b1, c1], [c1, d1]]) {
    cuad([p[0], 11.5, p[1]], [q[0], 11.5, q[1]], [q[0], E, q[1]], [p[0], E, p[1]], 'liso', TEJAD);
  }
  const hx = 10.4, hy = E + (hx - 5.3) * (R - E) / (XR - 5.3);
  cuad([b1[0], E, b1[1]], [c1[0], E, c1[1]], [hx, hy, 36.7], [hx, hy, 36.5], 'liso', TEJA);
  cuad([a1[0], E, a1[1]], [b1[0], E, b1[1]], [hx, hy, 36.5],
    [(a1[0] + hx) / 2, (E + hy) / 2, (a1[1] + 36.5) / 2], 'liso', TEJA);
  cuad([d1[0], E, d1[1]], [c1[0], E, c1[1]], [hx, hy, 36.7],
    [(d1[0] + hx) / 2, (E + hy) / 2, (d1[1] + 36.7) / 2], 'liso', TEJA);

  // ---------- right side: two-storey colonnaded gallery ----------
  caja(18.1, 21.0, 0, 0.9, 9.05, 64.25, 'concreto', PIE);
  caja(18.1, 21.05, 0.9, 1.0, 9.05, 64.25, 'liso', PISO);
  caja(18.1, 20.95, 6.0, 6.5, 9.05, 64.25, 'liso', W);
  caja(20.9, 21.05, 6.38, 6.52, 9.1, 64.2, 'liso', MOL);
  caja(20.4, 20.9, 10.9, 11.5, 9.05, 64.25, 'liso', W);
  const N = 14, z0 = 9.1, paso = (64.2 - z0) / N;
  for (let i = 0; i < N; i++) {
    const z = z0 + i * paso, zc = z + paso / 2;
    if (i > 0) {
      caja(20.42, 20.88, 1.0, 6.0, z - 0.23, z + 0.23, 'liso', W);
      caja(20.42, 20.88, 6.5, 10.9, z - 0.23, z + 0.23, 'liso', W);
      caja(20.34, 20.96, 10.72, 10.9, z - 0.31, z + 0.31, 'liso', MOL);
      caja(20.34, 20.96, 5.82, 6.0, z - 0.31, z + 0.31, 'liso', MOL);
      caja(20.34, 20.96, 1.0, 1.25, z - 0.31, z + 0.31, 'liso', MOL);
    }
    const puerta = i % 3 === 1;
    ventana('der', zc - 0.6, zc + 0.6, puerta ? 1.02 : 2.3, 4.6, 18.2, opS);
    ventana('der', zc - 0.6, zc + 0.6, puerta ? 6.54 : 7.6, 9.9, 18.2, opS);
    baranda('der', z + (i > 0 ? 0.23 : 0), z + paso - (i < N - 1 ? 0.23 : 0), 6.5, 20.7,
      { alto: 1.0, color: 0xe6e8ea, cada: 0.35 });
  }

  // ---------- rear pavilion ----------
  for (const z of [66.4, 69.6]) {
    for (const [y0, y1] of [[Y1, Y2], [Y3, Y4]]) {
      ventana('izq', z - 0.55, z + 0.55, y0, y1, 2.4, opS);
    }
  }
  for (const z of [66, 68.1, 70.2]) {
    arco(20.8, z, 0.5, 7.75, 10.25, false);
    arco(20.8, z, 0.5, 2.8, 5.3, false);
  }
  for (const x of [4.2, 6.6, 9.0, 11.6, 14.2, 16.6, 19.0]) {
    ventana('fondo', x - 0.52, x + 0.52, Y3, Y4, 72, opS);
    if (x === 11.6) ventana('fondo', x - 0.8, x + 0.8, 1.65, 4.9, 72, opS);
    else ventana('fondo', x - 0.52, x + 0.52, Y1, Y2, 72, opS);
  }
}
