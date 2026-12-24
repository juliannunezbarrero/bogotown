export const medidas = { ancho: 28.2, fondo: 26.4, alto: 25.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9603f, LAD2 = 0xa35a3b, CON = 0x77736b, MAR = 0x453c35;
  const VID = 0x5f6c74, CLA = 0xc6cac7, OSC = 0x2c3034, REJ = 0x35322f, TEJ = 0x8d8a83;
  const Y0 = 6.0, H = 2.8, YP = 3.6;

  // --- helpers for oblique walls: A, B are [x, z]; s along the wall, o outwards ---
  const largo = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const pt = (A, B, s, o, y) => {
    const L = largo(A, B), ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L;
    return [A[0] + ux * s + uz * o, y, A[1] + uz * s - ux * o];
  };
  const placa = (A, B, s0, s1, y0, y1, o, mat, col) => {
    if (s1 - s0 < 0.01 || y1 - y0 < 0.01) return;
    cuad(pt(A, B, s0, o, y0), pt(A, B, s1, o, y0), pt(A, B, s1, o, y1), pt(A, B, s0, o, y1), mat, col);
  };
  const muro = (A, B, s0, s1, y0, y1) => placa(A, B, s0, s1, y0, y1, 0, 'ladrillo', LAD);
  const losa = (A, B, s0, s1, y0, y1, fuera, dentro, col) => {
    placa(A, B, s0, s1, y0, y1, fuera, 'concreto', col);
    for (const y of [y0, y1])
      cuad(pt(A, B, s0, fuera, y), pt(A, B, s1, fuera, y), pt(A, B, s1, -dentro, y), pt(A, B, s0, -dentro, y), 'concreto', col);
    for (const s of [s0, s1])
      cuad(pt(A, B, s, fuera, y0), pt(A, B, s, -dentro, y0), pt(A, B, s, -dentro, y1), pt(A, B, s, fuera, y1), 'concreto', col);
  };
  // one storey of wall with a recessed opening; tl / tr = corner tangent when the glass turns the corner
  const vano = (A, B, s0, s1, ya, yb, w0, w1, d, tl, tr, col, mulls) => {
    const L = largo(A, B);
    muro(A, B, 0, L, ya, w0);
    muro(A, B, 0, L, w1, yb);
    muro(A, B, 0, s0, w0, w1);
    muro(A, B, s1, L, w0, w1);
    const g0 = s0 + d * tl, g1 = s1 - d * tr;
    placa(A, B, g0, g1, w0, w1, -d, 'vidrio', col);
    if (!tl) cuad(pt(A, B, s0, 0, w0), pt(A, B, s0, -d, w0), pt(A, B, s0, -d, w1), pt(A, B, s0, 0, w1), 'ladrillo', LAD2);
    if (!tr) cuad(pt(A, B, s1, 0, w0), pt(A, B, s1, -d, w0), pt(A, B, s1, -d, w1), pt(A, B, s1, 0, w1), 'ladrillo', LAD2);
    const e0 = tl ? s0 - 0.1 * tl : s0 - 0.1, e1 = tr ? s1 + 0.1 * tr : s1 + 0.1;
    losa(A, B, e0, e1, w0 - 0.15, w0, 0.1, d, CON);
    losa(A, B, e0, e1, w1, w1 + 0.15, 0.1, d, CON);
    for (const m of mulls) {
      const c = g0 + 0.04 + (g1 - g0 - 0.08) * m;
      placa(A, B, c - 0.04, c + 0.04, w0, w1, -d + 0.03, 'metal', MAR);
    }
  };

  // --- street plinth following the lot line ---
  const P = [[0.05, 0.05], [6.3, 1.55], [8, 4.55], [12.6, 4.36], [16, 8.36], [18.9, 7.96], [19.4, 11.05], [22.8, 10.96], [28, 18.98]];
  for (let i = 0; i < P.length - 1; i++) {
    const A = P[i], B = P[i + 1], L = largo(A, B);
    placa(A, B, 0, L, 0, YP, 0, 'ladrillo', LAD2);
    const zb = i === 7 ? 19.15 : 20;
    cuad([A[0], YP, A[1]], [B[0], YP, B[1]], [B[0], YP, zb], [A[0], YP, zb], 'concreto', TEJ);
    losa(A, B, 0, L, YP, YP + 0.14, 0.08, 0.3, CON);
    // fence
    const n = Math.max(2, Math.round(L / 0.36));
    for (let k = 0; k <= n; k++) {
      const s = 0.03 + (L - 0.06) * k / n;
      placa(A, B, s - 0.015, s + 0.015, YP + 0.12, YP + 1.15, -0.1, 'metal', REJ);
    }
    placa(A, B, 0, L, YP + 0.3, YP + 0.34, -0.1, 'metal', REJ);
    placa(A, B, 0, L, YP + 0.95, YP + 0.99, -0.1, 'metal', REJ);
  }
  cuad([0.05, 0, 0.05], [0.05, 0, 1], [0.05, YP, 1], [0.05, YP, 0.05], 'ladrillo', LAD2);
  cuad([28, 0, 18.98], [28, 0, 19.2], [28, YP, 19.2], [28, YP, 18.98], 'ladrillo', LAD2);
  // slit windows
  const ranura = (A, B, s) => {
    placa(A, B, s, s + 0.26, 1.5, 2.55, 0.02, 'vidrio', OSC);
    losa(A, B, s - 0.08, s + 0.34, 1.36, 1.5, 0.12, 0, 0xa8a49a);
  };
  for (const s of [1.7, 2.4, 3.1, 4.8, 5.5]) ranura(P[0], P[1], s);
  for (const s of [1.2, 1.9, 3.3, 4.0]) ranura(P[3], P[4], s);
  aviso('frente', 8.7, 12.0, 2.45, 3.1, 4.33, 'HORIZONTES', { fondo: LAD2, tinta: 0x2e2622 });
  // entrances from the street
  placa(P[6], P[7], 0.35, 3.0, 0, 2.5, 0.02, 'metal', 0x4a4540);
  for (let i = 0; i < 5; i++) placa(P[6], P[7], 0.35, 3.0, 0.4 + i * 0.45, 0.43 + i * 0.45, 0.035, 'metal', 0x2f2b28);
  losa(P[6], P[7], 0.2, 3.15, 2.5, 2.72, 0.35, 0, CON);
  placa(P[7], P[8], 1.0, 3.0, 0, 2.4, 0.02, 'vidrio', 0x4a565c);
  placa(P[7], P[8], 1.96, 2.04, 0, 2.4, 0.04, 'metal', MAR);
  losa(P[7], P[8], 0.8, 3.2, 2.4, 2.6, 0.5, 0, CON);

  // --- stepped bays: a-b front, b-c chamfered return ---
  const bays = [
    { a: [0.1, 0.62],  b: [6.2, 2.1],   c: [8, 4.9],     n: 4, w: 1.25, m0: 0.35, zb: 26.15, zc: 26.15 },
    { a: [8, 5.1],     b: [11.8, 4.95], c: [12.6, 6.0],  n: 5, w: 1.0,  m0: 0.3,  zb: 21.05, zc: 25.75, terraza: true },
    { a: [12.6, 6.5],  b: [14.9, 7.5],  c: [15.8, 8.8],  n: 5, w: 1.1,  m0: 0.2,  zb: 25.75, zc: 25.75 },
    { a: [15.8, 9.2],  b: [18.5, 8.7],  c: [19.4, 11.2], n: 6, w: 1.2,  m0: 0.2,  zb: 25.75, zc: 25.75 },
    { a: [19.4, 11.5], b: [22.2, 11.4], c: [22.8, 12.5], n: 6, w: 0.95, m0: 0.2,  zb: 25.75, zc: 25.75 },
    { a: [22.8, 13.2], b: [24.5, 14.0], c: [25, 14.8],   n: 5, w: 0.7,  m0: 0.15, zb: 25.75, zc: 25.75, entrada: true }
  ];
  const patrones = [[0, 0.12, 0.24, 1], [0, 0.72, 0.86, 1], [0, 0.3, 0.42, 0.75, 1], [0, 0.14, 0.86, 1]];
  const lado = (x, z0, z1, h) => cuad([x, 0, z0], [x, 0, z1], [x, h, z1], [x, h, z0], 'ladrillo', LAD);

  bays.forEach((q, i) => {
    const { a, b, c } = q;
    const L = largo(a, b), M = largo(b, c);
    const top = Y0 + H * q.n, h = top + 0.5;
    const cosT = ((b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1])) / (L * M);
    const t = Math.tan(Math.acos(cosT) / 2);
    // garden level
    vano(a, b, q.m0 + 0.2, L - 0.4, YP, Y0, YP + 0.2, 5.5, 0.22, 0, 0, i % 2 ? CLA : VID, [0, 0.33, 0.66, 1]);
    muro(b, c, 0, M, YP, Y0);
    for (let k = 0; k < q.n; k++) {
      const y = Y0 + H * k, col = (i * 2 + k * 2 + (k > 2 ? 1 : 0)) % 3 === 1 ? CLA : VID;
      if (q.terraza && k === q.n - 1) {
        // open terrace under the top beam
        vano(a, b, 0.3, L - 0.25, y, y + H, y + 0.9, y + 2.3, 1.2, 0, 0, OSC, [0, 0.5, 1]);
        placa(a, b, 0.3, L - 0.25, y + 1.95, y + 2.3, -0.1, 'liso', 0x5c332a);
        muro(b, c, 0, M, y, y + H);
      } else if (k === 0) {
        // lowest row: plain opening with a corbel at the upper right corner
        const s1 = L - 0.3, dark = q.entrada;
        vano(a, b, q.m0, s1, y, y + H, y + (dark ? 0.3 : 0.7), y + 2.4, dark ? 0.5 : 0.22, 0, 0, dark ? OSC : VID, [0, 0.16, 0.84, 1]);
        cuad(pt(a, b, s1 - 0.4, 0.03, y + 2.4), pt(a, b, s1 + 0.1, 0.03, y + 2.4), pt(a, b, s1 + 0.1, 0.03, y + 1.85), pt(a, b, s1 - 0.08, 0.03, y + 2.0), 'concreto', 0x9a958a);
        muro(b, c, 0, M, y, y + H);
      } else {
        const ms = patrones[(i + k) % 4];
        vano(a, b, q.m0, L, y, y + H, y + 0.7, y + 2.4, 0.22, 0, t, col, ms);
        vano(b, c, 0, q.w, y, y + H, y + 0.7, y + 2.4, 0.22, t, 0, col, [0, 0.55, 1]);
      }
    }
    // parapet band and coping
    muro(a, b, 0, L, top, h);
    muro(b, c, 0, M, top, h);
    losa(a, b, 0, L + 0.08 * t, h, h + 0.14, 0.08, 0.3, CON);
    losa(b, c, -0.08 * t, M, h, h + 0.14, 0.08, 0.3, CON);
    // sides, back, roof
    lado(a[0], a[1], q.zb, h);
    lado(b[0], q.zb, q.zc, h);
    lado(c[0], c[1], q.zc, h);
    pano('fondo', a[0], b[0], 0, h, q.zb, 'ladrillo', LAD);
    pano('fondo', b[0], c[0], 0, h, q.zc, 'ladrillo', LAD);
    cuad([a[0], h, a[1]], [b[0], h, b[1]], [b[0], h, q.zb], [a[0], h, q.zb], 'concreto', TEJ);
    cuad([b[0], h, b[1]], [c[0], h, c[1]], [c[0], h, q.zc], [b[0], h, q.zc], 'concreto', TEJ);
    // solid core
    caja(a[0] + 0.1, c[0] - 0.1, 0, h - 0.2, Math.max(a[1], c[1]) + 0.6, q.zb - 0.2, 'ladrillo', LAD);
  });

  // --- last oblique facet on the right: windows, then blank brick ---
  {
    const A = [25, 14.8], B = [28, 19.12], L = largo(A, B), h = Y0 + H * 5 + 0.5;
    muro(A, B, 0, L, YP, Y0 + H);
    for (let k = 1; k < 5; k++) {
      const y = Y0 + H * k;
      vano(A, B, 0.4, 3.1, y, y + H, y + 0.7, y + 2.4, 0.2, 0, 0, k === 2 ? VID : CLA, [0, 0.2, 1]);
    }
    muro(A, B, 0, L, h - 0.5, h);
    losa(A, B, 0, L, h, h + 0.14, 0.08, 0.3, CON);
    lado(28, 19.12, 19.2, h);
    cuad([25, 0, 19.35], [28, 0, 19.2], [28, h, 19.2], [25, h, 19.35], 'ladrillo', LAD);
    cuad([25, h, 14.8], [28, h, 19.12], [28, h, 19.2], [25, h, 19.35], 'concreto', TEJ);
  }

  // --- left side facade ---
  for (let k = 0; k < 4; k++) {
    const y = Y0 + H * k;
    for (const [z0, z1] of [[2.6, 4.4], [7.5, 9.8], [13, 14.4], [18, 20.6], [23, 24.6]])
      ventana('izq', z0, z1, y + 0.8, y + 2.35, 0.1, { vidrio: VID, marco: MAR, nx: 2 });
    caja(0.02, 0.12, y + 2.45, y + 2.6, 1.2, 26.1, 'concreto', CON);
  }
  // --- back facades ---
  rejilla(0.4, 7.7, Y0, Y0 + 4 * H, 2, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.8, y0 + 2.35, 26.15, { vidrio: VID, marco: MAR, nx: 3 });
  }, { margenX: 0.5, margenY: 0 });
  rejilla(12.8, 24.8, Y0, Y0 + 5 * H, 4, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.8, y0 + 2.35, 25.75, { vidrio: VID, marco: MAR, nx: 2 });
  }, { margenX: 0.45, margenY: 0 });
  for (let k = 0; k < 5; k++) {
    const y = Y0 + H * k;
    ventana('fondo', 8.7, 11.2, y + 0.8, y + 2.2, 21.05, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('der', 21, 23.8, y + 0.8, y + 2.35, 25, { vidrio: VID, marco: MAR, nx: 2 });
  }

  // --- roof: chimneys, stair and lift housing, terrace railings ---
  caja(6.8, 7.6, 17.6, 19.3, 5.6, 6.4, 'ladrillo', LAD2);
  caja(6.72, 7.68, 19.3, 19.45, 5.52, 6.48, 'concreto', CON);
  caja(14.8, 15.4, 20.4, 22.0, 10, 10.6, 'concreto', 0xb9b6ae);
  caja(17, 21, 23.2, 25.25, 16, 20.5, 'ladrillo', LAD2);
  caja(16.9, 21.1, 25.25, 25.4, 15.9, 20.6, 'concreto', CON);
  caja(2.5, 5.5, 17.6, 19.6, 15, 19, 'ladrillo', LAD2);
  caja(2.4, 5.6, 19.6, 19.75, 14.9, 19.1, 'concreto', CON);
  baranda('frente', 8.2, 12.4, 20.5, 6.5, { alto: 1.0, color: 0x8f9694, vidrio: 0x9fb4b4 });
  baranda('frente', 12.7, 15.6, 20.5, 9.0, { alto: 1.0, color: 0x8f9694, vidrio: 0x9fb4b4 });
  baranda('frente', 16, 19.2, 23.3, 11.6, { alto: 1.0, color: 0x8f9694, vidrio: 0x9fb4b4 });
}
