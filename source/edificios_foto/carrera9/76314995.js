export const medidas = { ancho: 50.8, fondo: 24.9, alto: 25.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa3644c, LAD2 = 0xb47a63, LADO = 0x8f5643, MARCO = 0x2e2a28, PALIDO = 0xb9b4a9, REJA = 0x24262a;
  const VID = [0x5d6872, 0x6f767b, 0x4d5864, 0x7d7a73, 0x59626b];
  const Y0 = 3.1, PASO = 2.75, BANDA = 1.2, N = 7;
  const YT = Y0 + N * PASO, H = 23.3, YR = 22.5, D = 0.35;

  // point on the oblique left wall: s along it, r metres inwards
  const L = (s, r) => [1.9 + 0.4217 * s + 0.9067 * r, 7.4 + 0.9067 * s - 0.4217 * r];

  const pts = [
    [0.1, 0.4], [13.9, 0.4], [26.5, 0.4], [26.5, 1.3], [28.9, 0.4], [38.4, 0.4],
    [50.1, 0.4], [50.1, 9.2], [46, 9.2], [46, 8.25], [44.8, 8.75], [44.6, 9.9],
    [11.9, 24.65], [11.5, 23.7], [10, 24.35],
    L(7.2, 0.15), L(7.2, 0.6), L(3.8, 0.6), L(3.8, 0.9), L(0.3, 0.9),
    [1.2, 6.9], [1.2, 3.95], [0.1, 3.95]
  ];
  const n = pts.length;
  const seg = pts.map((a, i) => {
    const b = pts[(i + 1) % n];
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    return { a, l, u: [dx / l, dz / l], m: [-dz / l, dx / l] };
  });
  const V = (i, d) => {
    i = (i + n) % n;
    const p = seg[(i + n - 1) % n].m, q = seg[i].m;
    const f = d / (1 + p[0] * q[0] + p[1] * q[1]);
    return [pts[i][0] + (p[0] + q[0]) * f, pts[i][1] + (p[1] + q[1]) * f];
  };
  const P = (i, s, d) => {
    const g = seg[i];
    if (s <= 0.001) return V(i, d);
    if (s >= g.l - 0.001) return V(i + 1, d);
    return [g.a[0] + g.u[0] * s + g.m[0] * d, g.a[1] + g.u[1] * s + g.m[1] * d];
  };
  const muro = (p, q, y0, y1, mat, col) => {
    const ex = Math.abs(p[0] - q[0]) < 1e-6, ez = Math.abs(p[1] - q[1]) < 1e-6;
    if (ez && q[0] > p[0]) pano('frente', p[0], q[0], y0, y1, p[1], mat, col);
    else if (ez) pano('fondo', q[0], p[0], y0, y1, p[1], mat, col);
    else if (ex && q[1] > p[1]) pano('der', p[1], q[1], y0, y1, p[0], mat, col);
    else if (ex) pano('izq', q[1], p[1], y0, y1, p[0], mat, col);
    else cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  };
  const losa = (p, q, r, t, ya, yb, mat, col) =>
    cuad([p[0], ya, p[1]], [q[0], ya, q[1]], [r[0], yb, r[1]], [t[0], yb, t[1]], mat, col);

  // wall strip with recessed windows; each window: [s0, s1, thin mullions, pale posts]
  const franja = (i, wins, yA, yB, e, k) => {
    const len = seg[i].l;
    let c = 0;
    wins.forEach((w, j) => {
      const s0 = w[0], s1 = Math.min(w[1], len), e1 = e + D, ef = e1 - 0.05;
      if (s0 - c > 0.01) muro(P(i, c, e), P(i, s0, e), yA, yB, 'ladrillo', LAD);
      c = s1;
      const o0 = P(i, s0, e), o1 = P(i, s1, e), g0 = P(i, s0, e1), g1 = P(i, s1, e1);
      muro(g0, g1, yA, yB, 'vidrio', VID[(i * 3 + k * 2 + j) % 5]);
      losa(o0, o1, g1, g0, yA, yA + 0.08, 'ladrillo', LAD2);
      losa(o0, o1, g1, g0, yB, yB, 'ladrillo', LADO);
      if (s0 > 0.01) muro(o0, g0, yA, yB, 'ladrillo', LADO);
      if (s1 < len - 0.01) muro(g1, o1, yA, yB, 'ladrillo', LADO);
      const f0 = P(i, s0, ef), f1 = P(i, s1, ef);
      muro(f0, f1, yA + 0.05, yA + 0.14, 'metal', MARCO);
      muro(f0, f1, yB - 0.08, yB, 'metal', MARCO);
      (w[2] || []).forEach(m => muro(P(i, m - 0.04, ef), P(i, m + 0.04, ef), yA + 0.05, yB, 'metal', MARCO));
      (w[3] || []).forEach(m => muro(P(i, m - 0.09, ef), P(i, m + 0.09, ef), yA + 0.05, yB, 'concreto', PALIDO));
    });
    if (len - c > 0.01) muro(P(i, c, e), P(i, len, e), yA, yB, 'ladrillo', LAD);
  };

  // upper storeys, by wall segment
  const alto = {
    0: [[0, 13.3, [3.5, 6.3, 9.0, 11.6], [3.7, 9.2]]],
    1: [[0.5, 9.2, [2.6, 4.9, 7.1], [2.8, 7.3]], [10.4, 11.1, []]],
    3: [[0.5, 9, [2.5]]],
    4: [[0, 4.8, [2.3, 2.75], [2.52]], [5.9, 6.4, []], [7.0, 9.0, [7.25]]],
    5: [[0.6, 99, [2.7, 5.25, 6.5, 6.75, 9.2], [2.92, 5.45]]],
    6: [[0, 7.4, [0.06, 2.5, 4.95]]],
    7: [[0.8, 3.3, [2.05]]],
    11: [[1.2, 8, [3.4, 5.7]], [9.2, 9.9], [11.5, 18.5, [13.8, 16.1]], [19.6, 20.3],
      [21.8, 27.5, [23.7, 25.6]], [28.4, 29.1], [30.3, 34.8, [32.5]]],
    14: [[0.8, 10.9, [2.8, 4.2, 6.2, 7.6, 9.4], [4.4, 7.8]]],
    16: [[0.3, 3.1, [1.7]]],
    18: [[0.3, 3.2, [1.75]]],
    20: [[1.25, 2.6]],
    22: [[0.35, 99, [1.4, 2.4]]]
  };
  const bajo = {
    0: [[1.2, 2.9], [4.7, 8.5, [6.0, 7.2]], [9.5, 12.8, [11.1]]],
    1: [[1.2, 4.6, [2.9]], [5.8, 9.2, [7.5]], [10.3, 11.2]],
    4: [[0.8, 4.4, [2.6]], [5.4, 8.9, [6.4, 7.6]]],
    5: [[1.4, 3.0, [2.2]], [4.0, 6.0, [5.0]], [7.2, 10.2, [8.2, 9.2]]],
    6: [[1.4, 4, [2.7]], [5, 7.2, [6.1]]],
    11: [[2, 7, [4.5]], [12, 18, [14, 16]], [22, 27, [24.5]], [30.5, 34, [32.2]]],
    14: [[1.2, 4.6, [2.9]], [5.8, 10.4, [7.3, 8.8]]],
    16: [[0.6, 2.8, [1.7]]],
    18: [[0.6, 2.9, [1.75]]],
    22: [[0.6, 2.6, [1.6]]]
  };

  // inner core
  caja(2.5, 48.9, 0, 22.4, 2.6, 6.1, 'ladrillo', LADO);

  // ground floor, set back under the first brick band
  const E = 0.7;
  for (let i = 0; i < n; i++) {
    muro(V(i, E), V(i + 1, E), 0, 1.5, 'ladrillo', LAD);
    franja(i, bajo[i] || [], 1.5, Y0, E, 0);
    losa(V(i, 0), V(i + 1, 0), V(i + 1, E), V(i, E), Y0, Y0, 'concreto', 0x8a7468);
  }
  // corner brick pillar
  caja(3.2, 4.4, 0, Y0, 0.6, 1.8, 'ladrillo', LAD);
  // glazed entrance on the side street
  muro(P(16, 0.9, E - 0.04), P(16, 2.5, E - 0.04), 0, 1.5, 'vidrio', 0x3e464d);
  muro(P(16, 1.66, E - 0.06), P(16, 1.74, E - 0.06), 0, 1.5, 'metal', MARCO);

  // seven storeys: brick band plus recessed ribbon glazing
  for (let k = 0; k < N; k++) {
    const yb = Y0 + k * PASO;
    for (let i = 0; i < n; i++) {
      const a = V(i, 0), b = V(i + 1, 0);
      muro(a, b, yb, yb + BANDA - 0.2, 'ladrillo', LAD);
      muro(a, b, yb + BANDA - 0.2, yb + BANDA, 'ladrillo', LAD2);
      franja(i, alto[i] || [], yb + BANDA, yb + PASO, 0, k);
    }
  }

  // parapet
  for (let i = 0; i < n; i++) {
    const a = V(i, 0), b = V(i + 1, 0), c = V(i + 1, 0.3), d = V(i, 0.3);
    muro(a, b, YT, H, 'ladrillo', LAD);
    losa(a, b, c, d, H, H, 'ladrillo', LAD2);
    muro(d, c, YR, H, 'ladrillo', LADO);
  }

  // projecting vertical brick piers
  [13.4, 26, 38].forEach(x => caja(x, x + 1, 0, H + 0.35, 0, 2.2, 'ladrillo', LAD));
  caja(1.15, 2.3, 0, H + 0.3, 5.9, 6.88, 'ladrillo', LAD);

  // roof
  const GR = 0x8b857c;
  const tq = (a, b, c, d) => losa(a, b, c, d, YR, YR, 'concreto', GR);
  techo(0.1, 26.5, 0.4, 3.95, YR, 'concreto', GR);
  techo(28.9, 50.1, 0.4, 3.95, YR, 'concreto', GR);
  tq([26.5, 1.3], [28.9, 0.4], [28.9, 3.95], [26.5, 3.95]);
  techo(1.2, 50.1, 3.95, 6.9, YR, 'concreto', GR);
  techo(2.9, 50.1, 6.9, 7.25, YR, 'concreto', GR);
  techo(46, 50.1, 7.25, 9.2, YR, 'concreto', GR);
  techo(44.6, 46, 7.25, 8.25, YR, 'concreto', GR);
  tq(L(0.3, 0.9), [44.8, 7.25], [44.6, 9.9], [11.9, 24.65]);
  tq(L(0.3, 0.9), L(7.2, 0.9), [10.6, 24.05], [11.5, 23.7]);
  tq(L(7.2, 0.15), [10, 24.35], [11.5, 23.7], L(7.2, 1.6));
  tq(L(3.8, 0.6), L(7.2, 0.6), L(7.2, 1.2), L(3.8, 1.2));

  // rooftop railings
  const op = { alto: 0.95, color: REJA, cada: 0.5 };
  baranda('frente', 0.3, 13.4, H, 0.55, op);
  baranda('frente', 14.4, 26, H, 0.55, op);
  baranda('frente', 28.95, 38, H, 0.55, op);
  baranda('frente', 39, 49.9, H, 0.55, op);
  baranda('der', 0.6, 9, H, 49.95, op);
  baranda('izq', 0.6, 3.8, H, 0.25, op);
  [3, 11, 14, 16, 18].forEach(i => {
    const len = seg[i].l, r = 0.15;
    const a = P(i, 0.1, r), b = P(i, len - 0.1, r);
    muro(a, b, H + 0.88, H + 0.95, 'metal', REJA);
    muro(a, b, H + 0.1, H + 0.15, 'metal', REJA);
    const m = Math.max(2, Math.round(len / 0.75));
    for (let j = 0; j <= m; j++) {
      const s = 0.12 + (len - 0.3) * j / m;
      muro(P(i, s, r), P(i, s + 0.05, r), H, H + 0.95, 'metal', REJA);
    }
  });

  // rooftop rooms
  caja(3, 10, YR, 25.4, 2.6, 7, 'ladrillo', LADO);
  caja(2.8, 10.2, 25.4, 25.6, 2.4, 7.15, 'concreto', 0x6d655f);
  ventana('frente', 3.5, 9.5, 23.5, 25.1, 2.6, { vidrio: 0x5d6872, marco: MARCO, nx: 4 });
  ventana('izq', 3.1, 6.5, 23.5, 25.1, 3, { vidrio: 0x5d6872, marco: MARCO, nx: 3 });
  caja(21, 26, YR, 25.2, 6, 11, 'ladrillo', LADO);
  caja(20.85, 26.15, 25.2, 25.35, 5.85, 11.15, 'concreto', 0x7a726a);
  caja(35, 38, YR, 24.7, 5, 8.5, 'ladrillo', LADO);
  caja(34.85, 38.15, 24.7, 24.85, 4.85, 8.65, 'concreto', 0x7a726a);
}
