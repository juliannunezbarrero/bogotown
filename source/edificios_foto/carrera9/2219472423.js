export const medidas = { ancho: 18.2, fondo: 29.8, alto: 20.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb06a4a, BR2 = 0x94523a, DK = 0x6e3426, MET = 0x2b2623, COP = 0x8f5440;
  const GL = [0x5d6365, 0x7d7a70, 0x4a5053, 0x8b877b];
  const Y0 = 2.9, YT = 14.75, YR = 14.3;
  const L = Math.sqrt(18.2 * 18.2 + 7.6 * 7.6), UX = 18.2 / L, UZ = 7.6 / L;
  // point on the oblique main front: s along it, d outwards
  const F = (s, d) => [s * UX + d * UZ, s * UZ - d * UX];
  // wall frame between two plan points (outward side is on the street)
  const W = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / l, uz = dz / l;
    const f = (s, d, y) => [a[0] + s * ux + d * uz, y, a[1] + s * uz - d * ux];
    f.len = l;
    return f;
  };
  const prisma = (p, y0, y1, yc, col) => {
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'ladrillo', col);
    }
    if (p.length === 4) {
      cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], 'ladrillo', col);
      cuad([p[0][0], yc, p[0][1]], [p[1][0], yc, p[1][1]], [p[2][0], yc, p[2][1]], [p[3][0], yc, p[3][1]], 'concreto', 0x94796a);
    }
  };
  // oriented bar; m: 'h' horizontal, 'v' vertical, 'a' all faces
  const barra = (w, s0, s1, d0, d1, y0, y1, mat, col, m) => {
    cuad(w(s0, d1, y0), w(s1, d1, y0), w(s1, d1, y1), w(s0, d1, y1), mat, col);
    if (m !== 'v') {
      cuad(w(s0, d1, y1), w(s1, d1, y1), w(s1, d0, y1), w(s0, d0, y1), mat, col);
      cuad(w(s0, d0, y0), w(s1, d0, y0), w(s1, d1, y0), w(s0, d1, y0), mat, col);
    }
    if (m !== 'h') {
      cuad(w(s0, d0, y0), w(s0, d1, y0), w(s0, d1, y1), w(s0, d0, y1), mat, col);
      cuad(w(s1, d1, y0), w(s1, d0, y0), w(s1, d0, y1), w(s1, d1, y1), mat, col);
    }
  };
  // window on an oblique wall
  const vo = (w, s0, s1, d, y0, y1, mulls, vid, plain) => {
    const g = 0.06, e = d + 0.06;
    cuad(w(s0, d + 0.02, y0), w(s1, d + 0.02, y0), w(s1, d + 0.02, y1), w(s0, d + 0.02, y1), 'vidrio', vid);
    barra(w, s0, s1, d, e, y0, y0 + g, 'metal', MET, 'h');
    barra(w, s0, s1, d, e, y1 - g, y1, 'metal', MET, 'h');
    barra(w, s0, s0 + g, d, e, y0, y1, 'metal', MET, 'v');
    barra(w, s1 - g, s1, d, e, y0, y1, 'metal', MET, 'v');
    for (const m of mulls) {
      const c = s0 + (s1 - s0) * m;
      barra(w, c - 0.025, c + 0.025, d, e, y0, y1, 'metal', MET, 'v');
    }
    if (!plain) {
      barra(w, s0, s1, d, d + 0.08, y0 + 0.3, y0 + 0.34, 'metal', MET, 'h');
      cuad(w(s0 - 0.05, d + 0.012, y1), w(s1 + 0.05, d + 0.012, y1), w(s1 + 0.05, d + 0.012, y1 + 0.2), w(s0 - 0.05, d + 0.012, y1 + 0.2), 'ladrillo', BR2);
    }
    barra(w, s0 - 0.05, s1 + 0.05, d, d + 0.1, y0 - 0.13, y0, 'ladrillo', BR2, 'a');
  };
  // window on an axis-aligned side
  const vs = (cara, a0, a1, y0, y1, p, nx, vid) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: vid, marco: MET, grosor: 0.06, saliente: 0.04, nx: nx, ny: 1 });
    const o = cara === 'izq' ? -1 : 1;
    const lo = Math.min(p - o * 0.03, p + o * 0.05), hi = Math.max(p - o * 0.03, p + o * 0.05);
    const b = (ya, yb, mat, col) => {
      if (cara === 'fondo') caja(a0, a1, ya, yb, lo, hi, mat, col);
      else caja(lo, hi, ya, yb, a0, a1, mat, col);
    };
    b(y0 - 0.13, y0, 'ladrillo', BR2);
    b(y0 + 0.3, y0 + 0.34, 'metal', MET);
    pano(cara, a0, a1, y1, y1 + 0.2, p + o * 0.012, 'ladrillo', BR2);
  };

  // ---------- volumes ----------
  const onX = (x, d) => F((x - d * UZ) / UX, d);
  caja(1.6, 16, 0, 14.2, 9.5, 28, 'ladrillo', BR);
  const g0 = onX(1.2, -1.6), g1 = onX(16.4, -1.6);
  prisma([g0, g1, [16.4, 28.3], [1.2, 28.3]], 0, 2.95, 2.94, BR);
  prisma([onX(0.35, -0.5), onX(17.7, -0.5), [17.7, 29.05], [0.35, 29.05]], Y0, YT, YR, BR);

  // left corner bay
  const l0 = onX(0.05, -0.12), l1 = F(2.75, -0.12), l2 = F(3.3, -0.5), l3 = [0.35, 2.2], l4 = [0.05, 1.9];
  prisma([l0, l1, l2, l3, l4], 2.88, 14.84, 0, BR);
  for (const y of [2.88, 14.84]) {
    cuad([l0[0], y, l0[1]], [l1[0], y, l1[1]], [l2[0], y, l2[1]], [l4[0], y, l4[1]], 'ladrillo', COP);
    cuad([l4[0], y, l4[1]], [l2[0], y, l2[1]], [2, y, 2.2], [l3[0], y, l3[1]], 'ladrillo', COP);
  }
  // right corner bay
  const c1 = F(18.7, -0.12), c2 = [17.72, 7.9];
  prisma([F(17.2, -0.5), F(17.35, -0.12), c1, c2], 2.88, 14.84, 14.84, BR);
  // bays on the right side
  const bahias = [[9.9, 14.0], [17.8, 21.6]];
  for (const b of bahias)
    prisma([[17.7, b[0]], [17.98, b[0] + 0.25], [17.98, b[1] - 0.25], [17.7, b[1]]], 2.88, 14.84, 14.84, BR);

  const fr = W(F(0, -0.5), F(10, -0.5));
  // copings
  barra(fr, 0.62, 19.3, -0.25, 0.04, 14.7, 14.82, 'ladrillo', COP, 'a');
  caja(0.31, 0.6, 14.7, 14.82, 0.9, 29.05, 'ladrillo', COP);
  caja(17.45, 17.74, 14.7, 14.82, 8.0, 29.05, 'ladrillo', COP);
  caja(0.35, 17.7, 14.7, 14.82, 28.8, 29.09, 'ladrillo', COP);

  // front pilasters with toothed brick edges
  for (const p of [[8.54, 9.3], [11.25, 12.0], [13.8, 14.65]]) {
    barra(fr, p[0], p[1], -0.1, 0.18, 2.88, 14.9, 'ladrillo', BR, 'a');
    for (let k = 0; k < 39; k++) {
      const y = 3.05 + k * 0.3;
      for (const s of [p[0] + 0.02, p[1] - 0.13])
        cuad(fr(s, 0.19, y), fr(s + 0.11, 0.19, y), fr(s + 0.11, 0.19, y + 0.13), fr(s, 0.19, y + 0.13), 'ladrillo', DK);
    }
  }
  // right side pilasters
  for (const p of [[14.3, 17.4], [22.1, 23.0], [28.1, 29.0]]) {
    caja(17.6, 17.87, 2.88, 14.9, p[0], p[1], 'ladrillo', BR);
    for (let k = 0; k < 39; k++) {
      const y = 3.05 + k * 0.3;
      pano('der', p[0] + 0.03, p[0] + 0.15, y, y + 0.13, 17.88, 'ladrillo', DK);
      pano('der', p[1] - 0.15, p[1] - 0.03, y, y + 0.13, 17.88, 'ladrillo', DK);
    }
  }
  // left side and back pilasters
  for (const z of [8.0, 15.0, 22.0]) caja(0.15, 0.45, 2.88, 14.9, z, z + 0.85, 'ladrillo', BR);
  for (const x of [5.0, 8.8, 12.5]) caja(x, x + 0.7, 2.88, 14.9, 28.95, 29.17, 'ladrillo', BR);

  // ---------- windows, four upper storeys ----------
  const chL = W(l1, l2), chR = W(c1, c2);
  for (let f = 0; f < 4; f++) {
    const y0 = 3.95 + f * 2.7, y1 = y0 + 1.6;
    const g = i => GL[(f * 3 + i) % 4];
    vo(fr, 0.32, 2.72, 0.38, y0, y1, [0.72], g(1));
    vo(chL, 0.03, chL.len - 0.06, 0, y0, y1, [], g(1));
    vs('izq', 0.3, 1.8, y0, y1, 0.05, 1, g(1));
    vo(fr, 4.85, 6.2, 0, y0 + 0.75, y0 + 1.45, [0.3], GL[2]);
    vo(fr, 6.65, 8.35, 0, y0, y1, [0.15], g(0));
    vo(fr, 9.42, 11.12, 0, y0, y1, [0.17], g(3));
    vo(fr, 12.15, 13.68, 0, y0, y1, [0.82], g(1));
    vo(fr, 14.85, 17.1, 0, y0, y1, [0.12, 0.9], g(3));
    vo(fr, 17.42, 18.67, 0.38, y0, y1, [], g(2));
    vo(chR, 0.03, chR.len - 0.08, 0, y0, y1, [0.5], g(2));

    vs('der', 10.2, 13.7, y0, y1, 17.98, 3, g(0));
    vs('der', 18.1, 21.3, y0, y1, 17.98, 3, g(2));
    vs('der', 23.6, 27.4, y0, y1, 17.7, 3, g(1));

    const iz = [[3.4, 5.2], [6.2, 7.4], [9.6, 11.8], [12.8, 14.2], [16.6, 18.8], [19.8, 21.2], [23.6, 25.8], [26.7, 28.1]];
    iz.forEach((v, i) => vs('izq', v[0], v[1], y0, y1, 0.35, 2, g(i)));
    const fo = [[1.3, 4.3], [6.2, 8.3], [9.9, 12.0], [13.7, 16.7]];
    fo.forEach((v, i) => vs('fondo', v[0], v[1], y0, y1, 29.05, i % 3 === 0 ? 3 : 2, g(i)));
  }

  // ---------- recessed ground floor ----------
  const gr = W(F(0, -1.6), F(10, -1.6));
  for (const v of [[4.2, 5.6], [7.2, 8.5], [10.0, 11.4], [12.8, 14.2], [15.2, 16.6]])
    vo(gr, v[0], v[1], 0, 0.8, 2.5, [0.5], 0x33393a, true);
  for (const z of [5, 9.6, 14, 18.4, 23])
    ventana('izq', z, z + 1.8, 0.9, 2.5, 1.2, { vidrio: 0x33393a, marco: MET, nx: 2 });
  for (const x of [3, 7, 11])
    ventana('fondo', x, x + 2, 0.9, 2.5, 28.3, { vidrio: 0x33393a, marco: MET, nx: 2 });
  ventana('der', 10.2, 13.2, 0.8, 2.5, 16.4, { vidrio: 0x33393a, marco: MET, nx: 3 });
  // entrance under the overhang on the right side
  caja(16.3, 17.6, 0, 2.95, 14.4, 15.1, 'ladrillo', BR);
  caja(16.3, 17.6, 0, 2.95, 27.5, 28.25, 'ladrillo', BR);
  caja(16.3, 16.5, 0, 2.95, 17.3, 21.6, 'liso', 0xcbbfa6);
  ventana('der', 18.0, 20.9, 0.5, 2.45, 16.5, { vidrio: 0x2e3436, marco: MET, nx: 3 });
  caja(16.3, 17.6, 0, 0.15, 22.0, 25.4, 'concreto', 0xa59a8c);
  ventana('der', 22.4, 25.0, 0.15, 2.6, 16.4, { vidrio: 0x262b2d, marco: MET, nx: 4, ny: 1 });

  // ---------- roof ----------
  // tiled hipped roof set back from the parapets
  const TJ = 0xa8644a, q = [[4, 12], [14.9, 12], [14.9, 27], [4, 27]], r = [[8, 16], [11, 16], [11, 23], [8, 23]];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    cuad([q[i][0], YR, q[i][1]], [q[j][0], YR, q[j][1]], [r[j][0], 16.4, r[j][1]], [r[i][0], 16.4, r[i][1]], 'ladrillo', TJ);
  }
  techo(8, 11, 16, 23, 16.4, 'ladrillo', TJ);

  // glazed terrace enclosures with bevelled eaves
  const inv = (w, s0, s1, dF, dB, vid, met) => {
    const ya = 15.65, yb = 16.2, dm = dF - 0.55;
    cuad(w(s0, dF, YR), w(s1, dF, YR), w(s1, dF, ya), w(s0, dF, ya), 'vidrio', vid);
    cuad(w(s0, dF, ya), w(s1, dF, ya), w(s1, dm, yb), w(s0, dm, yb), 'vidrio', vid);
    cuad(w(s0, dm, yb), w(s1, dm, yb), w(s1, dB, yb), w(s0, dB, yb), 'vidrio', vid);
    cuad(w(s1, dB, YR), w(s0, dB, YR), w(s0, dB, yb), w(s1, dB, yb), 'vidrio', vid);
    for (const s of [s0, s1]) {
      cuad(w(s, dF, YR), w(s, dF, ya), w(s, dB, ya), w(s, dB, YR), 'vidrio', vid);
      cuad(w(s, dF, ya), w(s, dm, yb), w(s, dB, yb), w(s, dB, ya), 'vidrio', vid);
      barra(w, s - 0.03, s + 0.03, dB - 0.03, dB + 0.03, YR, yb, 'metal', met, 'v');
    }
    const n = Math.max(1, Math.round((s1 - s0) / 0.85));
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0) * i / n, a = s - 0.03, b = s + 0.03;
      barra(w, a, b, dF - 0.02, dF + 0.03, YR, ya, 'metal', met, 'v');
      cuad(w(a, dF + 0.03, ya), w(b, dF + 0.03, ya), w(b, dm, yb + 0.03), w(a, dm, yb + 0.03), 'metal', met);
      cuad(w(a, dm, yb + 0.03), w(b, dm, yb + 0.03), w(b, dB, yb + 0.03), w(a, dB, yb + 0.03), 'metal', met);
    }
    barra(w, s0, s1, dF - 0.02, dF + 0.04, ya - 0.03, ya + 0.03, 'metal', met, 'h');
    barra(w, s0, s1, dm - 0.03, dm + 0.03, yb - 0.02, yb + 0.04, 'metal', met, 'h');
  };
  const VG = 0x7fb5a0, VM = 0x2f6652;
  inv(fr, 1.8, 4.6, -0.4, -1.9, 0xc9a68a, 0x5a4a40);
  inv(fr, 5.7, 7.4, -0.5, -2.2, VG, VM);
  inv(fr, 9.8, 10.7, -0.5, -2.2, VG, VM);
  inv(fr, 11.5, 13.5, -0.5, -2.2, VG, VM);
  const dr = W([17.7, 0], [17.7, 10]);
  inv(dr, 14.8, 21.4, -0.35, -2.2, VG, VM);
  inv(dr, 22.3, 25.2, -0.35, -2.2, VG, VM);

  // brick chimney / stair head and rear step
  caja(15.7, 17.55, YR, 16.5, 12.8, 14.3, 'ladrillo', BR);
  caja(15.65, 17.6, 16.4, 16.55, 12.75, 14.35, 'ladrillo', COP);
  pano('der', 13.0, 14.1, 15.9, 16.3, 17.56, 'liso', 0x3a2a24);
  caja(15.8, 17.6, YR, 15.7, 27.2, 28.9, 'ladrillo', BR);

  // terrace railing around the right corner
  const reja = (w, s0, s1, d) => {
    const n = Math.max(1, Math.round((s1 - s0) / 0.14));
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0) * i / n, t = i % 12 === 0 ? 0.03 : 0.012;
      cuad(w(s - t, d, 14.78), w(s + t, d, 14.78), w(s + t, d, 16.1), w(s - t, d, 16.1), 'metal', MET);
    }
    for (const y of [15.0, 15.9])
      cuad(w(s0, d + 0.01, y), w(s1, d + 0.01, y), w(s1, d + 0.01, y + 0.05), w(s0, d + 0.01, y + 0.05), 'metal', MET);
  };
  reja(fr, 14.7, 18.9, -0.12);
  const e0 = F(18.9, -0.62), e1 = [17.57, 8.25];
  const esq = W(e0, e1);
  reja(esq, 0, esq.len, 0);
  baranda('der', 8.25, 12.8, 14.8, 17.57, { alto: 1.3, color: MET, cada: 0.14 });

  // telecom lattice mast
  const ax = 14.3, az = 10.2, h = 0.4, GA = 0x8d9294;
  for (const i of [-1, 1]) for (const j of [-1, 1])
    caja(ax + i * h - 0.04, ax + i * h + 0.04, YR, 18.9, az + j * h - 0.04, az + j * h + 0.04, 'metal', GA);
  for (let k = 0; k < 5; k++) {
    const a = YR + k * 0.9, b = a + 0.9, t = 0.05;
    for (const j of [-1, 1]) {
      const z = az + j * h, x = ax + j * h, m = k % 2 ? 1 : -1;
      cuad([ax - m * h, a, z], [ax - m * h, a + t, z], [ax + m * h, b, z], [ax + m * h, b - t, z], 'metal', GA);
      cuad([x, a, az - m * h], [x, a + t, az - m * h], [x, b, az + m * h], [x, b - t, az + m * h], 'metal', GA);
      caja(ax - h, ax + h, b - 0.05, b, z - 0.025, z + 0.025, 'metal', GA);
      caja(x - 0.025, x + 0.025, b - 0.05, b, az - h, az + h, 'metal', GA);
    }
  }
  for (const y of [17.7, 18.5]) {
    caja(ax - 1.1, ax + 1.1, y, y + 0.06, az - 0.43, az - 0.37, 'metal', GA);
    caja(ax - 1.1, ax + 1.1, y, y + 0.06, az + 0.37, az + 0.43, 'metal', GA);
    caja(ax - 0.43, ax - 0.37, y, y + 0.06, az - 1.1, az + 1.1, 'metal', GA);
    caja(ax + 0.37, ax + 0.43, y, y + 0.06, az - 1.1, az + 1.1, 'metal', GA);
  }
  const AN = 0xd3d6d6;
  for (const i of [-1, 1]) {
    caja(ax + i * 1.1 - 0.09, ax + i * 1.1 + 0.09, 17.5, 19.3, az + i * 0.4 - 0.13, az + i * 0.4 + 0.13, 'liso', AN);
    caja(ax + i * 0.4 - 0.13, ax + i * 0.4 + 0.13, 17.4, 19.1, az - i * 1.1 - 0.09, az - i * 1.1 + 0.09, 'liso', AN);
  }
  caja(ax + h - 0.02, ax + h + 0.02, 18.8, 20.5, az - h - 0.02, az - h + 0.02, 'metal', GA);
}
