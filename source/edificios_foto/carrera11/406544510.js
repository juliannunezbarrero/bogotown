export const medidas = { ancho: 36.9, fondo: 17.8, alto: 24.6 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb9805c, BR2 = 0xa06a4a, PALE = 0xc7ab95, ROOF = 0x8d8279;
  const GL = 0x4d5b60, GT = 0x8fa3a6, FR = 0x33302d, INK = 0x2b2624;
  const R = 22.25, H = 22.9, HW = 23.4, B = 6.6;
  const fl = k => k === 1 ? 0 : 3 + (k - 2) * 2.75;

  // ---------- plan of the zigzag front ----------
  const A1 = [0.1, 4.5], A2 = [1.8, 1.2], A3 = [4.4, 3], A4 = [6.6, 0], A5 = [12.4, 4.5];
  const T = [15, 3.3], B0 = [18.6, 5], C = [19, 0.6], B1 = [21.12, 2.1], B2 = [26.9, 6.2];
  const P = [33, 0.2], M1 = [31.32, 1.85], U1 = [30.04, 3.12], S = [36.8, 4];

  // ---------- helpers for oblique walls ----------
  const len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  const pt = (p, q, s, y, o) => {
    const L = len(p, q), dx = (q[0] - p[0]) / L, dz = (q[1] - p[1]) / L;
    return [p[0] + dx * s + dz * o, y, p[1] + dz * s - dx * o];
  };
  const rect = (p, q, s0, s1, y0, y1, o, mat, col) =>
    cuad(pt(p, q, s0, y0, o), pt(p, q, s1, y0, o), pt(p, q, s1, y1, o), pt(p, q, s0, y1, o), mat, col);
  const hueco = (p, q, h, col) => {
    const [s0, s1, y0, y1] = h, d = -(h[4] || 0.25);
    const rev = (sa, ya, sb, yb) =>
      cuad(pt(p, q, sa, ya, 0), pt(p, q, sb, yb, 0), pt(p, q, sb, yb, d), pt(p, q, sa, ya, d), 'ladrillo', BR2);
    rev(s0, y0, s0, y1); rev(s1, y0, s1, y1); rev(s0, y0, s1, y0); rev(s0, y1, s1, y1);
    rect(p, q, s0, s1, y0, y1, d, 'vidrio', col || GL);
    const o = d + 0.04, g = 0.07;
    rect(p, q, s0, s1, y0, y0 + g, o, 'metal', FR);
    rect(p, q, s0, s1, y1 - g, y1, o, 'metal', FR);
    const n = Math.max(1, Math.round((s1 - s0) / 1.1));
    for (let i = 0; i <= n; i++) {
      const c = s0 + g / 2 + (s1 - s0 - g) * i / n;
      rect(p, q, c - g / 2, c + g / 2, y0, y1, o, 'metal', FR);
    }
    if (y0 > 1) rect(p, q, s0 - 0.08, s1 + 0.08, y0 - 0.13, y0, 0.03, 'ladrillo', BR2);
  };
  // wall with real openings cut in it
  const muro = (p, q, y0, y1, holes, col) => {
    const L = len(p, q), ys = [y0, y1];
    holes.forEach(h => ys.push(h[2], h[3]));
    ys.sort((a, b) => a - b);
    for (let i = 0; i < ys.length - 1; i++) {
      const a = ys[i], b = ys[i + 1];
      if (b - a < 0.001) continue;
      const m = (a + b) / 2;
      const hs = holes.filter(h => h[2] < m && h[3] > m).sort((u, v) => u[0] - v[0]);
      let s = 0;
      hs.forEach(h => {
        if (h[0] - s > 0.001) rect(p, q, s, h[0], a, b, 0, 'ladrillo', col || BR);
        s = h[1];
      });
      if (L - s > 0.001) rect(p, q, s, L, a, b, 0, 'ladrillo', col || BR);
    }
    holes.forEach(h => hueco(p, q, h));
  };
  const win = (k, s0, s1) => [s0, s1, fl(k) + 0.9, fl(k) + 2.2];

  // ---------- stroke lettering for signs on oblique walls ----------
  const F = {
    A: '0004 0424 2420 0222', C: '2404 0400 0020', D: '0004 0414 1423 2321 2110 1000',
    E: '0004 0424 0222 0020', F: '0004 0424 0222', H: '0004 2024 0222', I: '1014',
    L: '0400 0020', M: '0004 0412 1224 2420', N: '0004 0420 2024', O: '0004 0424 2420 2000',
    P: '0004 0424 2422 2202', R: '0004 0424 2422 2202 1220', S: '2404 0402 0222 2220 2000',
    T: '0424 1410', U: '0400 0020 2024', V: '0410 1024', Y: '0412 2412 1210',
    '7': '0424 2410', '2': '0424 2422 2202 0200 0020', '0': '0004 0424 2420 2000', '-': '0222'
  };
  const texto = (p, q, s0, y0, adv, alto, t, str) => {
    const w = adv * 0.66;
    for (let i = 0; i < str.length; i++) {
      const g = F[str[i]];
      if (!g) continue;
      g.split(' ').forEach(e => {
        const xa = s0 + i * adv + (+e[0]) * w / 2, ya = y0 + (+e[1]) * alto / 4;
        const xb = s0 + i * adv + (+e[2]) * w / 2, yb = y0 + (+e[3]) * alto / 4;
        const l = Math.hypot(xb - xa, yb - ya), ux = (xb - xa) / l * t / 2, uy = (yb - ya) / l * t / 2;
        cuad(pt(p, q, xa - ux - uy, ya - uy + ux, 0.03), pt(p, q, xb + ux - uy, yb + uy + ux, 0.03),
             pt(p, q, xb + ux + uy, yb + uy - ux, 0.03), pt(p, q, xa - ux + uy, ya - uy - ux, 0.03), 'liso', INK);
      });
    }
  };
  const losa = (a, b, c, d, y, mat, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);

  // ---------- main solids behind the front ----------
  caja(0.1, 12.4, 0, R, 4.5, 11, 'ladrillo', BR);
  caja(12.4, 31, 0, R, 6.2, 11, 'ladrillo', BR);
  caja(7, 31, 0, R, 11, 17.7, 'ladrillo', BR);
  caja(31, 36.8, 0, R, 6.2, 12, 'ladrillo', BR);
  techo(0.3, 12.4, 4.5, 10.8, R + 0.02, 'concreto', ROOF);
  techo(12.4, 30.8, 6.2, 11, R + 0.02, 'concreto', ROOF);
  techo(7.2, 30.8, 10.8, 17.5, R + 0.02, 'concreto', ROOF);
  techo(30.8, 36.6, 6.2, 11.8, R + 0.02, 'concreto', ROOF);

  // ---------- left wing (overhangs the recessed ground floor) ----------
  [[3, 'liso', 0xb59a83], [R + 0.02, 'concreto', ROOF]].forEach(([y, m, c]) => {
    losa(A1, A2, A3, [4.4, 4.5], y, m, c);
    losa(A3, A4, [6.6, 4.5], [4.4, 4.5], y, m, c);
    losa(A4, [9.5, 2.25], A5, [6.6, 4.5], y, m, c);
  });
  muro(A1, A2, 3, H, [], PALE);
  const colA = [];
  for (let k = 2; k <= 8; k++) colA.push(win(k, 1.0, 2.2));
  muro(A2, A3, 3, H, colA);
  muro(A3, A4, 3, H, []);
  muro(A4, A5, 3, H, [
    win(2, 0.5, 2.9), win(2, 4.0, 6.3),
    win(3, 0.8, 2.2), win(3, 5.6, 6.7),
    win(4, 0.8, 2.2), win(4, 5.6, 6.7),
    win(5, 0.8, 2.2), win(5, 5.6, 6.7),
    win(6, 0.8, 3.4), win(6, 4.1, 6.7),
    win(7, 0.8, 2.1), win(7, 5.6, 6.7),
    [0.8, 6.8, 20.4, 22.1]
  ]);
  // recessed ground floor
  caja(1.2, 4.0, 0, 3, 3.0, 4.5, 'ladrillo', BR);
  ventana('frente', 2.2, 3.7, 0.05, 2.5, 3.0, { vidrio: GL, marco: FR, nx: 2 });
  ventana('frente', 4.5, 5.4, 0.05, 2.5, 4.5, { vidrio: GL, marco: FR });
  ventana('frente', 8.0, 12.0, 0.05, 2.5, 4.5, { vidrio: GL, marco: FR, nx: 4 });
  aviso('frente', 5.7, 7.7, 1.9, 2.4, 4.47, 'Aula Elite', { fondo: BR, tinta: INK });
  aviso('frente', 9.2, 10.8, 2.58, 2.88, 4.47, '77-20', { fondo: BR, tinta: INK });

  // ---------- brick base under the glass tower ----------
  muro(A5, C, 0, B, [[2.0, 3.1, 4.0, 6.5], [3.1, 3.9, 5.3, 6.5]]);
  losa(A5, C, B1, [18.6, 6.2], B, 'ladrillo', BR2);
  texto(A5, C, 1.5, 2.8, 0.2, 0.26, 0.04, '77-20');

  // ---------- glass stair tower ----------
  const TT = 23.2;
  [[A5, T], [T, B0]].forEach(([p, q]) => {
    const L = len(p, q), n = Math.round(L / 0.72);
    rect(p, q, 0, L, B, TT, 0, 'vidrio', GT);
    for (let i = 0; i <= n; i++) {
      const c = 0.04 + (L - 0.08) * i / n;
      rect(p, q, c - 0.04, c + 0.04, B, TT, 0.05, 'metal', 0x59605f);
    }
    for (let k = 3; k <= 8; k++) rect(p, q, 0, L, fl(k) - 0.12, fl(k) + 0.12, 0.04, 'metal', 0x737b79);
    rect(p, q, 0, L, B, B + 0.15, 0.05, 'metal', FR);
    rect(p, q, 0, L, TT - 0.15, TT, 0.05, 'metal', 0x59605f);
  });
  losa(A5, T, [15, 6.2], [12.4, 6.2], TT, 'vidrio', GT);
  losa(T, B0, [18.6, 6.2], [15, 6.2], TT, 'vidrio', GT);
  [[A5, [12.4, 6.2]], [[12.4, 6.2], [18.6, 6.2]], [[18.6, 6.2], B0]].forEach(([p, q]) =>
    rect(p, q, 0, len(p, q), R, TT, 0, 'metal', 0x737b79));

  // ---------- short wall with the round window ----------
  muro(B0, B1, B, H, []);
  const disco = (r, o, mat, col) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (i + 0.001) / n, b = Math.PI * (i + 0.999) / n;
      const xa = 2.1 - r * Math.cos(a), xb = 2.1 - r * Math.cos(b), ha = r * Math.sin(a), hb = r * Math.sin(b);
      cuad(pt(B0, B1, xa, 20.7 - ha, o), pt(B0, B1, xb, 20.7 - hb, o), pt(B0, B1, xb, 20.7 + hb, o), pt(B0, B1, xa, 20.7 + ha, o), mat, col);
    }
  };
  disco(0.85, 0.03, 'ladrillo', BR2);
  disco(0.62, 0.06, 'vidrio', GL);

  // ---------- hotel facade ----------
  muro(C, B1, 0, B, [[0.35, 2.4, 0.4, 2.5]]);
  const a0 = 4.6, a1 = 6.4, ac = 5.5, ar = 0.9, ay = 7.3;
  muro(B1, B2, 0, H, [
    [0.3, 2.7, 0.4, 2.5],
    win(2, 0.6, 3.0), win(3, 0.8, 2.1), win(4, 0.8, 2.1), win(5, 0.8, 2.1),
    win(4, 5.2, 6.3), win(5, 5.2, 6.3),
    win(6, 0.7, 3.3), win(6, 4.1, 6.4),
    win(7, 0.8, 2.0), win(7, 5.2, 6.3),
    [0.6, 6.5, 20.4, 22.1],
    [a0, a1, 0, 8.2]
  ]);
  // arch: spandrels, brick ring and frame
  for (let i = 0; i < 12; i++) {
    const t0 = Math.PI * i / 12, t1 = Math.PI * (i + 1) / 12;
    const p0 = [ac - ar * Math.cos(t0), ay + ar * Math.sin(t0)], p1 = [ac - ar * Math.cos(t1), ay + ar * Math.sin(t1)];
    cuad(pt(B1, B2, p0[0], p0[1], 0), pt(B1, B2, p1[0], p1[1], 0), pt(B1, B2, p1[0], 8.21, 0), pt(B1, B2, p0[0], 8.21, 0), 'ladrillo', BR);
    cuad(pt(B1, B2, p0[0], p0[1], 0), pt(B1, B2, p1[0], p1[1], 0), pt(B1, B2, p1[0], p1[1], -0.25), pt(B1, B2, p0[0], p0[1], -0.25), 'ladrillo', BR2);
    const e = 1.22;
    const q0 = [ac - ar * e * Math.cos(t0), ay + ar * e * Math.sin(t0)], q1 = [ac - ar * e * Math.cos(t1), ay + ar * e * Math.sin(t1)];
    cuad(pt(B1, B2, p0[0], p0[1], 0.05), pt(B1, B2, p1[0], p1[1], 0.05), pt(B1, B2, q1[0], q1[1], 0.05), pt(B1, B2, q0[0], q0[1], 0.05), 'ladrillo', BR2);
  }
  rect(B1, B2, a0 - 0.2, a0, 0, ay, 0.05, 'ladrillo', BR2);
  rect(B1, B2, a1, a1 + 0.2, 0, ay, 0.05, 'ladrillo', BR2);
  rect(B1, B2, 4.15, 6.95, 8.75, 8.9, 0.06, 'ladrillo', BR2);
  rect(B1, B2, 4.15, 4.27, 0, 8.75, 0.06, 'ladrillo', BR2);
  [2.7, 5.6].forEach(y => rect(B1, B2, a0, a1, y, y + 0.35, -0.18, 'concreto', 0xa9a196));
  // Cartel de la oficina sobre el paño oblicuo de la entrada.
  rect(C, B2, 0.27, 7.33, 2.78, 4.18, 0.065, 'liso', BR);

  // roofs of the centre
  losa(B0, B1, [21.12, 6.2], [18.6, 6.2], R + 0.02, 'concreto', ROOF);
  losa(B1, [24.01, 4.15], B2, [21.12, 6.2], R + 0.02, 'concreto', ROOF);

  // ---------- right wing, stepped in three tiers ----------
  const Y1 = 11.25, Y2 = 16.75, SB = [36.8, 6.2];
  muro(B2, P, 0, Y1, [[1.0, 4.4, 0.2, 2.5], win(2, 0.6, 4.8), win(3, 0.6, 5.0), win(4, 0.6, 5.0)]);
  muro(P, S, 0, Y1 + 0.8, []);
  muro(M1, P, Y1, Y1 + 0.8, []);
  losa(B2, P, S, SB, Y1, 'ladrillo', BR2);

  muro(B2, M1, Y1, Y2, [win(5, 0.6, 4.9), win(6, 0.6, 4.9)]);
  muro(M1, S, Y1, Y2 + 0.8, [[0.6, 4.2, 12.1, 13.6, 0.9], [0.6, 4.2, 14.7, 16.2, 0.9]]);
  muro(U1, M1, Y2, Y2 + 0.8, []);
  losa(B2, M1, S, SB, Y2, 'ladrillo', BR2);

  muro(B2, U1, Y2, HW, [win(7, 0.6, 3.8), win(8, 0.6, 3.8)]);
  muro(U1, S, Y2, HW, [[0.5, 5.8, 17.65, 18.95], [0.4, 6.2, 20.0, 22.0]]);
  losa(B2, U1, S, SB, R + 0.02, 'concreto', ROOF);
  // brick toothed seams on the corners
  for (let i = 0; i < 26; i++) rect(P, S, 0.02, 0.16, 0.3 + i * 0.43, 0.5 + i * 0.43, 0.03, 'ladrillo', BR2);
  for (let i = 0; i < 12; i++) rect(M1, S, 0.02, 0.16, 11.5 + i * 0.45, 11.7 + i * 0.45, 0.03, 'ladrillo', BR2);

  // ---------- right side (side street) ----------
  rect(S, SB, 0, 2.2, 0, HW, 0, 'ladrillo', BR);
  for (let k = 1; k <= 8; k++)
    ventana('der', 7.6, 9.1, fl(k) + 0.85, fl(k) + 2.2, 36.8, { vidrio: GL, marco: FR, nx: 2 });

  // ---------- back and left side (inferred) ----------
  for (let k = 1; k <= 8; k++) {
    const y0 = fl(k) + 0.9, y1 = fl(k) + 2.2, o = { vidrio: GL, marco: FR, nx: 2 };
    for (let i = 0; i < 6; i++) ventana('fondo', 8.2 + i * 3.9, 10.2 + i * 3.9, y0, y1, 17.7, o);
    ventana('fondo', 2.6, 4.4, y0, y1, 11, o);
    ventana('fondo', 33.0, 34.8, y0, y1, 12, o);
    ventana('izq', 7.2, 8.4, y0, y1, 0.1, o);
  }

  // ---------- parapets and roof ----------
  caja(0.1, 0.3, R, H, 4.5, 11, 'ladrillo', BR);
  caja(0.3, 7.2, R, H, 10.8, 11, 'ladrillo', BR);
  caja(7, 7.2, R, H, 11, 17.7, 'ladrillo', BR);
  caja(7.2, 31, R, H, 17.5, 17.7, 'ladrillo', BR);
  caja(30.8, 31, R, H, 12, 17.5, 'ladrillo', BR);
  caja(30.8, 36.8, R, HW, 11.8, 12, 'ladrillo', BR);
  caja(36.6, 36.8, R, HW, 6.2, 11.8, 'ladrillo', BR);
  caja(14, 20, R, 24.6, 9.5, 14, 'ladrillo', BR);
  techo(14.1, 19.9, 9.6, 13.9, 24.6, 'concreto', ROOF);
  caja(24, 27, R, 23.6, 11, 14, 'concreto', 0x9a9188);
}
