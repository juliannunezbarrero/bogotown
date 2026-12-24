export const medidas = { ancho: 72.6, fondo: 22.4, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe3e5e5, LAD = 0x5a5860, LAD_BAJO = 0x57494a, MARCO = 0x26282b;
  const VID = [0x77705f, 0x5a5f62, 0x6d6a62, 0x4b555d, 0x7a7568, 0x59605f, 0x687078];
  const Y1 = 3.7, H = 2.65, N = 7, YT = Y1 + N * H, YP = YT + 0.95, BANDA = 1.25;

  // Upper-floor outline. Each entry: start point of an edge + type of that edge
  // b = brick band + windows, w = white band + windows, s = white with narrow strip, p = blank white
  const P = [
    [1.0, 15.8, 'b'], [1.25, 12.0, 'p'], [1.33, 10.5, 'b'],
    [1.7, 4.6, 'b'], [4.0, 4.6, 'w'], [4.0, 3.4, 'w'],
    [5.9, 3.4, 'p'], [6.1, 3.4, 'w'], [6.75, 3.4, 'p'],
    [7.0, 3.4, 'w'], [7.0, 1.85, 'w'],
    [9.3, 1.85, 'b'], [10.8, 0.35, 'b'], [14.9, 0.35, 'p'],
    [14.9, 0.55, 'p'], [17.0, 0.55, 'p'], [17.0, 0.8, 'b'], [21.5, 0.8, 'b'],
    [22.7, 1.8, 'p'], [23.9, 1.8, 'p'], [23.9, 1.2, 'w'], [26.5, 1.2, 'w'],
    [27.3, 2.4, 'b'], [30.2, 2.4, 'b'],
    [30.2, 4.3, 'w'], [32.6, 4.3, 'w'],
    [32.6, 6.3, 'b'], [34.8, 6.3, 'b'],
    [34.8, 8.3, 'w'], [37.0, 8.3, 'w'],
    [37.0, 10.0, 'b'], [40.5, 10.0, 'b'],
    [40.5, 12.6, 's'], [44.0, 12.6, 'b'],
    [44.0, 11.9, 'b'], [49.0, 11.9, 'b'],
    [49.0, 12.6, 'w'], [54.2, 12.6, 'b'],
    [54.2, 9.4, 'b'], [55.8, 9.4, 'w'],
    [55.8, 6.5, 'w'], [57.4, 6.5, 'w'],
    [57.4, 3.5, 'b'], [58.9, 1.0, 'b'], [62.4, 1.0, 'p'],
    [64.6, 1.0, 'b'], [68.2, 1.0, 'b'], [70.2, 3.9, 'w'],
    // right side and back
    [72.3, 6.4, 'w'], [71.49, 10.0, 'p'], [71.04, 12.0, 'b'], [69.91, 17.0, 'w'],
    [68.9, 21.5, 'b'], [63.0, 20.82, 'p'], [61.0, 20.58, 'b'],
    [55.1, 19.9, 'w'], [48.0, 20.11, 'p'], [46.0, 20.17, 'b'],
    [38.0, 20.40, 'p'], [36.0, 20.46, 'b'], [30.0, 20.64, 'w'],
    [24.5, 20.8, 'b'], [18.0, 20.74, 'p'], [16.0, 20.72, 'b'],
    [9.05, 20.65, 'w']
  ];
  const n = P.length;

  const normal = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return [dz / L, -dx / L, L];
  };
  // mitred inset of the outline, so recessed glass closes at the corners
  const meter = (d) => P.map((p, i) => {
    const a = normal(P[(i + n - 1) % n], p), b = normal(p, P[(i + 1) % n]);
    const k = d / (1 + a[0] * b[0] + a[1] * b[1]);
    return [p[0] - (a[0] + b[0]) * k, p[1] - (a[1] + b[1]) * k];
  });
  const G = meter(0.12), S = meter(-0.03);

  const muro = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  const repisa = (a, b, c, d, y, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'liso', col);

  // horizontal slab following the outline, cut in strips along x
  const xs = P.map(p => p[0]).sort((a, b) => a - b).filter((x, i, l) => i === 0 || x - l[i - 1] > 0.001);
  const zEn = (xa, xb, signo) => {
    for (let i = 0; i < n; i++) {
      const a = P[i], b = P[(i + 1) % n], dx = b[0] - a[0];
      if (dx * signo <= 0.001) continue;
      if (Math.min(a[0], b[0]) <= xa + 0.0005 && Math.max(a[0], b[0]) >= xb - 0.0005) {
        const f = x => a[1] + (b[1] - a[1]) * (x - a[0]) / dx;
        return [f(xa), f(xb)];
      }
    }
    return null;
  };
  const losa = (y, mat, col) => {
    for (let i = 0; i < xs.length - 1; i++) {
      const xa = xs[i], xb = xs[i + 1], f = zEn(xa, xb, 1), t = zEn(xa, xb, -1);
      if (f && t) cuad([xa, y, f[0]], [xb, y, f[1]], [xb, y, t[1]], [xa, y, t[0]], mat, col);
    }
  };
  losa(Y1, 'liso', 0xc9ccc8);
  losa(YT + 0.3, 'concreto', 0x8d8b86);

  // upper floors
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = P[i], b = P[j], t = a[2];
    const ga = G[i], gb = G[j], sa = S[i], sb = S[j];
    const nn = normal(a, b), L = nn[2];
    if (t === 'p') {
      muro(a, b, Y1, YP, 'liso', BLANCO);
      muro(a, ga, Y1, YP, 'liso', BLANCO);
      muro(b, gb, Y1, YP, 'liso', BLANCO);
      continue;
    }
    const ladr = t === 'b', alta = t === 's' ? 1.95 : BANDA;
    const principal = Math.abs(a[1] - b[1]) < 0.001 && b[0] - a[0] > 3.3 && a[1] < 1.5;
    const partes = Math.max(1, Math.round(L / 1.35));
    if (!principal) {
      muro(ga, gb, Y1, YT, 'vidrio', VID[i % VID.length]);
      // continuous mullions, hidden behind the projecting bands
      for (let m = 0; m <= partes; m++) {
        const c = Math.min(L - 0.16, Math.max(0.16, L * m / partes));
        const u = (c - 0.04) / L, v = (c + 0.04) / L;
        const q = f => [a[0] + (b[0] - a[0]) * f - nn[0] * 0.07, a[1] + (b[1] - a[1]) * f - nn[1] * 0.07];
        muro(q(u), q(v), Y1, YT, 'liso', MARCO);
      }
    }
    for (let k = 0; k < N; k++) {
      const y = Y1 + k * H;
      const col = ladr ? (k === 0 ? LAD_BAJO : LAD) : BLANCO;
      muro(a, b, y, y + alta, ladr ? 'ladrillo' : 'liso', col);
      muro(sa, sb, y + alta - 0.09, y + alta, 'liso', MARCO);
      repisa(sa, sb, gb, ga, y + alta, MARCO);
      repisa(a, b, gb, ga, y + H, MARCO);
      if (principal) {
        ventana('frente', ga[0], gb[0], y + alta, y + H, ga[1],
          { vidrio: VID[(k * 3 + i) % VID.length], marco: MARCO, nx: 3, ny: 1, saliente: 0.05 });
      }
    }
    muro(a, b, YT, YP, 'liso', BLANCO);
  }

  // ground floor: [x, z, material (1 = brick), window bottom, window top, divisions]
  const B = [
    [1.0, 15.8, 1, 1.9, 3.4, 5], [1.7, 4.6, 1, 1.9, 3.5, 2], [4.0, 4.6, 0], [4.0, 3.4, 0, 1.9, 3.5, 3],
    [7.0, 3.4, 0], [7.0, 1.85, 0], [10.1, 1.85, 1], [10.1, 1.2, 1, 1.95, 3.6, 4],
    [15.0, 1.2, 0, 3.15, 3.55, 2], [17.2, 1.2, 0, 1.9, 3.6, 4], [21.9, 1.2, 0],
    [21.9, 1.9, 0, 1.9, 3.6, 4], [26.8, 1.9, 1], [26.8, 2.5, 1, 1.9, 3.4, 3],
    [30.2, 2.5, 1], [30.2, 4.3, 0, 1.6, 3.4, 2], [32.6, 4.3, 1], [32.6, 6.3, 1],
    [34.8, 6.3, 0], [34.8, 8.3, 0, 1.2, 3.4, 2], [37.0, 8.3, 1], [37.0, 10.0, 1, 1.1, 3.4, 3],
    [40.5, 10.0, 0], [40.5, 12.6, 0, 0.1, 2.95, 9], [54.2, 12.6, 1], [54.2, 9.4, 1],
    [55.8, 9.4, 0], [55.8, 6.5, 0, 1.5, 3.4, 1], [57.4, 6.5, 0], [57.4, 3.5, 1],
    [58.9, 3.5, 1], [58.9, 2.0, 1, 1.9, 3.5, 3], [62.4, 2.0, 0, 3.1, 3.5, 2],
    [64.6, 2.0, 0, 1.9, 3.5, 3], [68.2, 2.0, 0, 1.9, 3.5, 2], [70.2, 3.95, 0],
    [72.3, 6.4, 0], [71.04, 12.0, 1, 1.9, 3.3, 3], [68.9, 21.5, 0, 1.9, 3.3, 5],
    [55.1, 19.9, 0], [46.0, 20.17, 1, 1.9, 3.3, 5], [36.0, 20.46, 0],
    [24.5, 20.8, 1, 1.9, 3.3, 5], [9.05, 20.65, 0]
  ];
  for (let i = 0; i < B.length; i++) {
    const a = B[i], b = B[(i + 1) % B.length], nn = normal(a, b), L = nn[2];
    muro(a, b, 0, Y1, a[2] ? 'ladrillo' : 'liso', a[2] ? LAD_BAJO : BLANCO);
    if (a.length < 5) continue;
    const y0 = a[3], y1 = a[4], nx = a[5];
    if (Math.abs(a[1] - b[1]) < 0.001 && b[0] > a[0]) {
      ventana('frente', a[0] + 0.15, b[0] - 0.15, y0, y1, a[1],
        { vidrio: VID[i % VID.length], marco: MARCO, nx: nx, ny: 1 });
    } else {
      const q = (d, o) => [a[0] + (b[0] - a[0]) * d / L + nn[0] * o, a[1] + (b[1] - a[1]) * d / L + nn[1] * o];
      muro(q(0.25, 0.02), q(L - 0.25, 0.02), y0 - 0.08, y1 + 0.08, 'liso', MARCO);
      const w = (L - 0.5) / nx;
      for (let m = 0; m < nx; m++) {
        muro(q(0.25 + m * w + 0.05, 0.045), q(0.25 + (m + 1) * w - 0.05, 0.045), y0, y1, 'vidrio', VID[(i + m) % VID.length]);
      }
    }
  }
  // brick base and basement vents
  pano('frente', 13.0, 14.9, 0.7, 1.05, 1.17, 'liso', 0x17181a);
  pano('frente', 1.9, 3.6, 0.6, 0.85, 4.57, 'liso', 0x17181a);
  // wall lamp below the bay
  caja(15.05, 15.25, 3.4, 3.62, 1.02, 1.22, 'metal', 0x202224);

  // first-floor terrace in the recessed centre
  caja(41.5, 54.0, 3.1, 4.75, 10.95, 11.2, 'ladrillo', LAD);
  caja(41.5, 41.75, 3.1, 4.75, 11.2, 12.7, 'ladrillo', LAD);
  caja(53.75, 54.0, 3.1, 4.75, 11.2, 12.7, 'ladrillo', LAD);
  caja(41.5, 54.0, 3.1, 3.72, 11.2, 12.7, 'liso', 0x3a3b3d);
  caja(41.45, 54.05, 4.75, 4.83, 10.91, 11.24, 'liso', MARCO);
  // terrace planting
  caja(41.8, 53.7, 3.72, 4.98, 11.2, 11.5, 'liso', 0x3d5232);
  rejilla(41.9, 53.6, 4.98, 5.2, 9, 1, (a0, a1, y0, y1, i) => {
    caja(a0, a1, 4.9, 5.08 + (i % 3) * 0.11, 11.2, 11.48, 'liso', i % 2 ? 0x486039 : 0x364a2d);
  }, { margenX: 0.1, margenY: 0 });
  // green awning
  inclinado(49.3, 53.6, 5.75, 11.15, 6.3, 12.6, 'liso', 0x24543f);
  pano('frente', 49.3, 53.6, 5.5, 5.75, 11.15, 'liso', 0x24543f);
  caja(49.35, 49.42, 4.7, 5.75, 11.15, 11.22, 'metal', MARCO);
  caja(53.48, 53.55, 4.7, 5.75, 11.15, 11.22, 'metal', MARCO);
  // terrace supports and white ground-floor planter
  for (const x of [41.5, 45.6, 49.7, 53.7]) caja(x, x + 0.3, 0, 3.1, 11.35, 11.65, 'liso', 0x3a3b3d);
  caja(41.5, 46.5, 0, 1.05, 10.95, 11.35, 'liso', BLANCO);
  caja(49.2, 54.0, 0, 1.05, 10.95, 11.35, 'liso', BLANCO);
  caja(41.6, 46.4, 1.05, 1.5, 11.05, 11.3, 'liso', 0x5c7044);
  caja(49.3, 53.9, 1.05, 1.5, 11.05, 11.3, 'liso', 0x5c7044);

  // roof: stair / lift housings and tanks
  const R = YT + 0.25;
  caja(14, 20, R, 25.4, 9, 14, 'liso', 0xd6d8d7);
  techo(13.9, 20.1, 8.9, 14.1, 25.45, 'concreto', 0x908e89);
  ventana('frente', 15, 17, 23.7, 24.8, 9, { vidrio: 0x59605f, marco: MARCO, nx: 2 });
  caja(42.5, 48.5, R, 25.4, 14.2, 18, 'ladrillo', LAD);
  techo(42.4, 48.6, 14.1, 18.1, 25.45, 'concreto', 0x908e89);
  caja(60.5, 66.5, R, 25.4, 9, 14, 'liso', 0xd6d8d7);
  techo(60.4, 66.6, 8.9, 14.1, 25.45, 'concreto', 0x908e89);
  ventana('frente', 62, 64, 23.7, 24.8, 9, { vidrio: 0x59605f, marco: MARCO, nx: 2 });
  caja(24, 26.4, R, 24.1, 12, 14.4, 'concreto', 0xa3a19b);
  caja(55, 57, R, 24.0, 14, 16, 'concreto', 0xa3a19b);
}
