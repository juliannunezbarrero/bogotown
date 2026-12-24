export const medidas = { ancho: 34.4, fondo: 53.7, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe8e8e5, JUNTA = 0xc6c7c5, MARCO = 0x2e2c2a, SOFITO = 0xbfc0be;
  const VID = [0x5a5148, 0x6d6358, 0x4a4642, 0x8a7d6c, 0x3f4448];

  // ---------- outline: oblique front, concave curve, side with a step, back ----------
  const C = [[20.7, -2.8], [17.3, 5.4], [17.5, 13.6], [21.5, 21.6], [27.3, 26.5], [34.4, 28.8], [42.1, 28.5]];
  const V = [[0, 0]];
  const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  for (let k = 1; k <= 4; k++) for (let j = 0; j < 4; j++) {
    const t = j / 4;
    V.push([0, 1].map(e => cr(C[k - 1][e], C[k][e], C[k + 1][e], C[k + 2][e], t)));
  }
  V.push([34.4, 28.8], [34.1, 37.4], [33.4, 37.38], [33.0, 48.18], [26.1, 46], [25.8, 53.7], [0, 53.7]);
  const N = V.length; // 24 edges: 0 front, 1-16 curve, 17-19 side, 20-22 back, 23 left

  const normal = i => {
    const a = V[i], b = V[(i + 1) % N], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
    return [-dz / l, dx / l];
  };
  const anillo = f => V.map((p, i) => {
    const e = (i + N - 1) % N, a = normal(e), b = normal(i), d1 = f(e), d2 = f(i);
    const det = a[0] * b[1] - a[1] * b[0];
    if (Math.abs(det) < 1e-4) return [p[0] + a[0] * d1, p[1] + a[1] * d1];
    return [p[0] + (d1 * b[1] - d2 * a[1]) / det, p[1] + (a[0] * d2 - b[0] * d1) / det];
  });
  const seg = (R, i) => {
    const A = R[i], B = R[(i + 1) % N], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L;
    const pt = (s, o) => [A[0] + ux * s + uz * o, A[1] + uz * s - ux * o];
    const q = (s0, s1, y0, y1, o, m, c) => {
      const a = pt(s0, o), b = pt(s1, o);
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    };
    return { L, ux, uz, pt, q };
  };
  const horizontal = (R1, R2, i, y, m, c) => {
    const j = (i + 1) % N;
    cuad([R1[i][0], y, R1[i][1]], [R1[j][0], y, R1[j][1]], [R2[j][0], y, R2[j][1]], [R2[i][0], y, R2[i][1]], m, c);
  };
  // sign that follows an oblique wall, one lettered panel per character
  const letrero = (g, s0, s1, y0, y1, o, texto, fondo, tinta) => {
    g.q(s0, s1, y0, y1, o, 'liso', fondo);
    const m = Math.min(0.15, (s1 - s0) * 0.05), w = (s1 - s0 - 2 * m) / texto.length;
    const h = (y1 - y0) * 0.08;
    for (let k = 0; k < texto.length; k++) {
      if (texto[k] === ' ') continue;
      const a = g.pt(s0 + m + k * w, o), b = g.pt(s0 + m + (k + 1) * w, o);
      if (Math.abs(g.ux) >= Math.abs(g.uz))
        aviso('frente', Math.min(a[0], b[0]), Math.max(a[0], b[0]), y0 + h, y1 - h, Math.min(a[1], b[1]) - 0.02, texto[k], { fondo, tinta });
      else
        aviso('der', Math.min(a[1], b[1]), Math.max(a[1], b[1]), y0 + h, y1 - h, Math.max(a[0], b[0]) + 0.02, texto[k], { fondo, tinta });
    }
  };
  const vidriera = (g, y0, y1, paso, semilla, s0, s1, col) => {
    const n = Math.max(1, Math.round((s1 - s0) / paso)), w = (s1 - s0) / n;
    for (let j = 0; j < n; j++) {
      g.q(s0 + j * w, s0 + (j + 1) * w, y0, y1, 0, 'vidrio', col || VID[(semilla + j * 3 + (j >> 1)) % 5]);
      g.q(s0 + j * w, s0 + j * w + 0.07, y0, y1, 0.04, 'metal', MARCO);
    }
    g.q(s0, s1, y0, y0 + 0.07, 0.05, 'metal', MARCO);
    g.q(s0, s1, y1 - 0.07, y1, 0.05, 'metal', MARCO);
  };

  const RB = anillo(() => 0.1);                       // white bands
  const RV = anillo(e => e === 23 ? 0.1 : 0.45);      // recessed office windows
  const RI = anillo(() => 0.35);                      // inside of parapet
  const RL = anillo(e => e < 20 ? 0.3 : 0.1);         // terrace slab edge
  const RS = anillo(e => e === 0 ? 0.8 : e < 17 ? 1.8 : e < 20 ? 0.5 : 0.1); // shopfronts
  const RC = anillo(() => 0.65);                      // columns

  // ---------- solid cores ----------
  caja(0.5, 14.5, 0, 19.6, 6, 53.2, 'liso', 0x6a645d);
  caja(14.5, 25.3, 0, 19.6, 31.5, 45.5, 'liso', 0x6a645d);
  caja(25.3, 32.2, 0, 19.6, 31.5, 45.5, 'liso', 0x6a645d);

  // ---------- office storeys ----------
  const Y0 = 5.9, P = 3.2, HB = 1.65, TOP = Y0 + 4 * P + HB;
  for (let k = 0; k < 5; k++) {
    const b = Y0 + k * P, t = b + HB;
    for (let i = 0; i < 23; i++) {
      const g = seg(RB, i);
      g.q(0, g.L, b, t, 0, 'liso', BLANCO);
      const nj = Math.max(1, Math.round(g.L / 3));
      for (let j = 0; j < nj; j++) {
        const s = Math.max(0.02, j * g.L / nj);
        if (i < 20) g.q(s, s + 0.025, b, t, 0.012, 'liso', JUNTA);
      }
      if (k > 0) horizontal(RB, RV, i, b, 'liso', SOFITO);
      else if (i < 20) horizontal(RB, RS, i, b, 'liso', SOFITO);
      if (k < 4) {
        horizontal(RB, RV, i, t, 'liso', BLANCO);
        const h = seg(RV, i);
        vidriera(h, t, b + P, i < 20 ? 1.15 : 2.1, i * 7 + k * 5, 0, h.L);
      }
    }
  }

  // ---------- blank party wall on the left ----------
  {
    const g = seg(RB, 23);
    g.q(0, g.L, 0, TOP, 0, 'concreto', 0xd2d0ca);
  }

  // ---------- parapet and roof ----------
  const YR = 19.75;
  for (let i = 0; i < N; i++) {
    horizontal(RB, RI, i, TOP, 'liso', BLANCO);
    const g = seg(RI, i);
    g.q(0, g.L, YR, TOP, 0, 'liso', 0xd5d5d2);
  }
  const plano = (a, b, c, d) => cuad([a[0], YR, a[1]], [b[0], YR, b[1]], [c[0], YR, c[1]], [d[0], YR, d[1]], 'concreto', 0x9b9a95);
  const xi = RI[0][0];
  for (let i = 0; i < 17; i++) plano([xi, RI[i][1]], RI[i], RI[i + 1], [xi, RI[i + 1][1]]);
  const xm = RI[21][0], zc = RI[17][1], zm = RI[21][1], zp = RI[18][1];
  plano([xi, zc], [xm, zc], [xm, zm], [xi, zm]);
  plano([xm, zc], RI[17], RI[18], [xm, zp]);
  plano([xm, zp], RI[19], RI[20], [xm, zm]);
  plano([xi, zm], RI[21], RI[22], RI[23]);
  // machine room and stair head
  caja(12, 16.6, 19.6, 22.4, 27, 32, 'liso', 0xd9d9d5);
  caja(11.8, 16.8, 22.4, 22.6, 26.8, 32.2, 'liso', 0xb9b9b5);
  ventana('frente', 13, 15.4, 20.9, 21.8, 27, { vidrio: 0x4a4642, marco: MARCO, nx: 3 });
  ventana('der', 28, 31, 20.9, 21.8, 16.6, { vidrio: 0x4a4642, marco: MARCO, nx: 3 });
  caja(19.5, 22.3, 19.6, 21.8, 31, 34, 'liso', 0xcfcfcb);
  caja(5, 8, 19.6, 21.3, 38, 42, 'liso', 0xcfcfcb);

  // ---------- two shop levels: semi-basement and raised terrace ----------
  const L0 = 2.6, L1 = 3.3;
  for (let i = 0; i < 20; i++) {
    const g = seg(RS, i), f = seg(RL, i);
    // lower shops
    g.q(0, g.L, 0, 0.25, 0.06, 'concreto', 0x8c8780);
    vidriera(g, 0.25, L0, 1.5, i * 3 + 2, 0, g.L, i % 3 === 1 ? 0x39403f : 0);
    // slab edge
    f.q(0, f.L, L0, L1, 0, 'liso', BLANCO);
    horizontal(RL, RS, i, L0, 'liso', SOFITO);
    horizontal(RL, RS, i, L1, 'concreto', 0xa79b92);
    // upper shops
    if (i > 0) {
      vidriera(g, L1, 5.3, 1.4, i * 5 + 1, 0, g.L, (i >= 2 && i <= 4) ? 0x2c2a29 : 0);
      const cab = i >= 13 ? 0x1f4c96 : (i === 5 || i === 6) ? 0xa3262b : (i >= 9 && i < 13) ? 0x33506e : 0x5b514a;
      g.q(0, g.L, 5.3, Y0, 0.06, 'liso', cab);
    }
    // terrace railing
    if (i < 17) {
      [3.65, 3.95, 4.25].forEach((y, r) => f.q(0, f.L, y, y + (r === 2 ? 0.06 : 0.03), -0.06, 'metal', 0xb9bcbd));
      const n = Math.max(1, Math.round(f.L / 1.1));
      for (let j = 0; j < n; j++) f.q(j * f.L / n, j * f.L / n + 0.05, L1, 4.3, -0.05, 'metal', 0xb9bcbd);
    }
  }

  // columns
  [1, 5, 9, 13, 17].forEach(i => {
    const p = RC[i];
    caja(p[0] - 0.2, p[0] + 0.2, 0, Y0 + 0.05, p[1] - 0.2, p[1] + 0.2, 'liso', 0xdededa);
  });

  // front wing, upper shops
  {
    const g = seg(RS, 0), L = g.L;
    g.q(0, 5.3, L1, Y0, 0.05, 'liso', 0x5fae3a);
    g.q(0.3, 5.0, 3.6, 5.7, 0.08, 'liso', 0x7cc63f);
    g.q(1.8, 3.0, 3.6, 5.0, 0.1, 'liso', 0xe9d9c4);
    g.q(3.2, 4.8, 4.3, 4.6, 0.1, 'liso', 0xf4f6ee);
    g.q(3.2, 4.4, 3.9, 4.1, 0.1, 'liso', 0xf4f6ee);
    g.q(5.3, 5.8, L1, Y0, 0.1, 'liso', 0xdededa);
    g.q(5.8, 15.0, 5.1, Y0, 0.05, 'liso', 0x474b4a);
    letrero(g, 7.6, 10.8, 5.2, 5.8, 0.1, 'Cruz Verde', 0x474b4a, 0xf2f4f0);
    g.q(11.35, 11.55, 5.15, 5.85, 0.12, 'liso', 0x3fae49);
    g.q(11.1, 11.8, 5.4, 5.6, 0.13, 'liso', 0x3fae49);
    g.q(5.8, 11.2, L1, 5.1, 0.05, 'liso', 0xd5dcc0);
    g.q(6.1, 7.2, 3.5, 4.9, 0.08, 'liso', 0xd9a98a);
    letrero(g, 7.6, 10.6, 4.25, 4.85, 0.09, '+dermo', 0xd5dcc0, 0x5b9a34);
    letrero(g, 7.6, 10.9, 3.6, 4.15, 0.09, 'cosmetica', 0xd5dcc0, 0x6fa84a);
    g.q(11.2, 11.5, L1, 5.1, 0.1, 'liso', 0x2f3432);
    g.q(11.5, 15.0, L1, 5.1, 0.05, 'liso', 0x9a4fb0);
    g.q(11.7, 12.5, 3.5, 4.9, 0.08, 'liso', 0xc98a6c);
    letrero(g, 12.6, 14.9, 3.8, 4.6, 0.09, '+belleza', 0x9a4fb0, 0x1d1420);
    vidriera(g, L1, 5.3, 1.2, 4, 15.0, L);
    g.q(15.0, L, 5.3, Y0, 0.06, 'liso', 0x3a3432);
    g.q(15.3, 16.6, 5.4, 5.8, 0.09, 'liso', 0xe0b53a);
    // lower shop piers
    [0, 3.9, 7.8, 11.4, 15.0].forEach(s => g.q(s, s + 0.4, 0, L0, 0.09, 'liso', 0xd4d2cc));
    g.q(8.4, 11.2, 0.25, L0, 0.07, 'liso', 0x3b2f29);
    g.q(9.0, 10.6, 0.25, 2.3, 0.1, 'vidrio', 0x4d4a44);

    const f = seg(RL, 0);
    letrero(f, 0.8, 3.6, 2.7, 3.2, 0.03, 'RESTAURANTE', 0x25304f, 0xf0e9dc);
    letrero(f, 4.4, 7.6, 2.7, 3.2, 0.03, 'OPTICA', 0x2459a6, 0xffffff);
    letrero(f, 8.4, 10.8, 2.7, 3.2, 0.03, 'COLLEGE', 0x191919, 0xf5f5f5);
    f.q(12.6, 16.4, 2.7, 3.2, 0.03, 'liso', 0xd9c04a);
    f.q(13.0, 16.0, 2.85, 3.05, 0.05, 'liso', 0x4a3a24);
  }

  // signs along the curved terrace edge
  const curvos = [
    [6, 'POLYCHROMIA', 0x2c55a0, 0xffffff],
    [7, 'CAFE', 0x2a2417, 0xe9b92e],
    [9, 'evision', 0xc62f33, 0xffffff],
    [10, 'DIRECTOO', 0x20343c, 0xe8f2f2],
    [12, 'OPTIMA', 0xdedbd0, 0x6b6a45],
    [13, 'SONRISA', 0xc9473f, 0xffffff],
    [14, '3Dent', 0x1f7f63, 0xffffff],
    [15, 'RADIOLOGIA', 0x1f7f63, 0xffffff]
  ];
  curvos.forEach(([i, t, a, b]) => {
    const f = seg(RL, i);
    letrero(f, 0.1, f.L - 0.1, 2.68, 3.22, 0.03, t, a, b);
  });

  // main entrance on the curve: metal door frames
  [2, 3, 4].forEach(i => {
    const g = seg(RS, i), c = g.L / 2;
    g.q(c - 0.75, c - 0.67, L1, 5.3, 0.09, 'metal', 0xb5b7b8);
    g.q(c + 0.67, c + 0.75, L1, 5.3, 0.09, 'metal', 0xb5b7b8);
    g.q(c - 0.75, c + 0.75, 5.2, 5.3, 0.09, 'metal', 0xb5b7b8);
  });

  // ---------- back, lower levels ----------
  for (let i = 20; i < 23; i++) {
    const g = seg(RB, i);
    g.q(0, g.L, 0, Y0, 0, 'concreto', 0xcfcdc7);
  }
  for (let k = 0; k < 6; k++) {
    const a = 1.8 + k * 4;
    ventana('fondo', a, a + 2.4, 3.9, 5.3, 53.6, { vidrio: 0x4a4642, marco: MARCO, nx: 2 });
    if (k !== 2) ventana('fondo', a, a + 2.4, 1.0, 2.4, 53.6, { vidrio: 0x3f4448, marco: MARCO, nx: 2 });
  }
  pano('fondo', 9.6, 12.6, 0, 2.6, 53.63, 'metal', 0x6d6f70);
}
