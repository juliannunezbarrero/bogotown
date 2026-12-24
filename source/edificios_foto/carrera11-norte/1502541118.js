export const medidas = { ancho: 72.8, fondo: 23.0, alto: 25.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd8d8d5, LAD = 0x6c6f7b, LADOSC = 0x4b4c54, MARCO = 0x1d1e20;
  const VID = [0x5d6468, 0x77746c, 0x4d555b, 0x858076];
  const H = 2.8, N = 8, YT = 22.2, YP = 23.4, YR = 22.4;

  // vertical strip on an oblique wall a->b (metres along it), pushed out by o
  const tira = (a, b, s0, s1, y0, y1, o, mat, col) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L, nx = uz * o, nz = -ux * o;
    const xa = a[0] + ux * s0 + nx, za = a[1] + uz * s0 + nz;
    const xb = a[0] + ux * s1 + nx, zb = a[1] + uz * s1 + nz;
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
  };
  const largo = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

  // window on an oblique wall; negative n = simple version without jambs
  const vent = (a, b, s0, s1, y0, y1, n, col) => {
    const m = Math.abs(n);
    tira(a, b, s0, s1, y0, y1, 0.04, 'vidrio', col);
    tira(a, b, s0, s1, y0 - 0.05, y0 + 0.05, 0.08, 'metal', MARCO);
    tira(a, b, s0, s1, y1 - 0.06, y1 + 0.06, 0.08, 'metal', MARCO);
    const i0 = n > 0 ? 0 : 1, i1 = n > 0 ? m : m - 1;
    for (let i = i0; i <= i1; i++) {
      const s = s0 + 0.04 + (s1 - s0 - 0.08) * i / m;
      tira(a, b, s - 0.04, s + 0.04, y0, y1, 0.07, 'metal', MARCO);
    }
  };

  // ---------- solid cores ----------
  caja(5, 14, 0, 22.3, 8, 18, 'liso', BLANCO);
  caja(14, 29, 0, 22.3, 3.5, 21, 'liso', BLANCO);
  caja(29, 64, 0, 22.3, 12, 19.9, 'liso', BLANCO);
  caja(60.5, 68.5, 0, 22.3, 4.5, 19.5, 'liso', BLANCO);

  // ---------- outline walls ----------
  // [a, b, type, windows [f0, f1, n], front?]
  const muros = [
    [[1.4, 16.2], [0.9, 9.2], 'W', [[0.1, 0.35, 2], [0.6, 0.9, 2]], 1],
    [[0.9, 9.2], [2.4, 7.0], 'B', [[0, 1, 2]], 1],
    [[2.4, 7.0], [4.0, 6.6], 'B', [[0, 1, 2]], 1],
    [[4.0, 6.6], [4.6, 7.0], 'B', [], 1],
    [[4.6, 7.0], [7.4, 3.7], 'W', [[0.18, 0.29, 1], [0.48, 1, 3]], 1],
    [[7.4, 3.7], [8.6, 4.1], 'W', [[0, 0.9, 1]], 1],
    [[8.6, 4.1], [11.2, 1.2], 'W', [[0.18, 0.29, 1], [0.48, 1, 3]], 1],
    [[11.2, 1.2], [12.3, 1.7], 'W', [[0, 0.9, 1]], 1],
    [[26.9, 3.2], [29.9, 2.6], 'W', [[0.35, 1, 2]], 1],
    [[29.9, 2.6], [30.9, 4.0], 'W', [[0, 0.7, 1]], 1],
    [[30.9, 4.0], [32.6, 5.9], 'W', [[0.4, 1, 2]], 1],
    [[32.6, 5.9], [32.7, 7.0], 'W', [[0, 0.8, 1]], 1],
    [[32.7, 7.0], [34.8, 9.0], 'W', [[0.35, 1, 3]], 1],
    [[34.8, 9.0], [36.5, 11.4], 'W', [[0, 0.6, 2]], 1],
    [[36.5, 11.4], [53.7, 11.4], 'B', [], 1],
    [[53.7, 11.4], [55.6, 8.0], 'W', [[0.45, 1, 2]], 1],
    [[55.6, 8.0], [56.4, 8.3], 'W', [[0, 0.85, 1]], 1],
    [[56.4, 8.3], [58.1, 3.6], 'W', [[0.18, 0.28, 1], [0.5, 1, 3]], 1],
    [[58.1, 3.6], [58.9, 3.9], 'W', [[0, 0.85, 1]], 1],
    [[69.4, 2.9], [69.45, 4.2], 'W', [], 1],
    [[69.45, 4.2], [71.0, 7.0], 'W', [[0.4, 1, 2]], 1],
    [[71.0, 7.0], [71.05, 8.0], 'W', [], 1],
    [[71.05, 8.0], [72.4, 11.2], 'W', [[0.4, 1, 2]], 1],
    [[72.4, 11.2], [71.5, 19.2], 'W', [[0.1, 0.35, 2], [0.6, 0.9, 2]], 1],
    [[71.5, 19.2], [64.4, 22.3], 'B', [[0.12, 0.44, -2], [0.56, 0.88, -2]], 0],
    [[64.4, 22.3], [42.3, 20.3], 'W', [[0.04, 0.16, -2], [0.24, 0.36, -2], [0.44, 0.56, -2], [0.64, 0.76, -2], [0.84, 0.96, -2]], 0],
    [[42.3, 20.3], [30.9, 22.7], 'B', [[0.06, 0.28, -2], [0.39, 0.61, -2], [0.72, 0.94, -2]], 0],
    [[30.9, 22.7], [9.4, 21.4], 'W', [[0.04, 0.16, -2], [0.24, 0.36, -2], [0.44, 0.56, -2], [0.64, 0.76, -2], [0.84, 0.96, -2]], 0],
    [[9.4, 21.4], [1.4, 16.2], 'B', [[0.12, 0.42, -2], [0.58, 0.88, -2]], 0]
  ];
  muros.forEach((m, k) => {
    const a = m[0], b = m[1], L = largo(a, b);
    if (m[2] === 'W') {
      tira(a, b, 0, L, 0, YP, 0, 'liso', BLANCO);
      tira(a, b, 0, L, 0, 0.8, 0.03, 'ladrillo', LADOSC);
    } else {
      tira(a, b, 0, L, 0, YT, 0, 'ladrillo', LAD);
      tira(a, b, 0, L, YT, YP, 0, 'liso', BLANCO);
    }
    m[3].forEach((w, j) => {
      const s0 = w[0] === 0 ? -0.03 : w[0] * L;
      const s1 = w[1] === 1 ? L + 0.03 : w[1] * L;
      for (let i = 0; i < N; i++) {
        vent(a, b, s0, s1, i * H + 1.0, i * H + 2.55, w[2], VID[(i * 3 + j + k) % 4]);
      }
    });
  });

  // ---------- recessed central facade ----------
  for (let i = 0; i < N; i++) {
    rejilla(36.8, 53.4, i * H + 1.0, i * H + 2.55, 5, 1, (a0, a1, y0, y1, c) => {
      if (c === 2) return;
      ventana('frente', a0, a1, y0, y1, 11.4, { vidrio: VID[(i + c) % 4], marco: MARCO, nx: 3 });
    }, { margenX: 0.15, margenY: 0 });
  }
  pano('frente', 43.4, 46.8, 2.7, YP, 11.34, 'liso', BLANCO);
  for (let i = 1; i < N; i++) {
    ventana('frente', 44.2, 46.0, i * H + 0.9, i * H + 2.5, 11.34, { vidrio: VID[i % 4], marco: MARCO, nx: 2 });
  }
  ventana('frente', 43.5, 46.7, 0.05, 2.5, 11.4, { vidrio: 0x4d555b, marco: MARCO, nx: 4 });

  // ---------- projecting brick bays with chamfered corners ----------
  // o: outer line, w: recessed glass line, g: set-back ground floor
  const mirador = (o, w, g, tono) => {
    const F0 = 0.4, F1 = 0.575;
    for (let e = 0; e < 3; e++) {
      const a = o[e], b = o[e + 1], c = w[e], d = w[e + 1];
      const L = largo(c, d), LG = largo(g[e], g[e + 1]);
      // glass behind the brick bands
      tira(c, d, 0, L, 2.6, YT, 0, 'vidrio', VID[(tono + e) % 4]);
      // ground floor
      tira(g[e], g[e + 1], 0, LG, 0, 2.6, 0, 'ladrillo', LADOSC);
      if (e === 1) {
        vent(g[1], g[2], 0.4, LG * F0 - 0.15, 1.0, 2.45, 5, VID[1]);
        vent(g[1], g[2], LG * F1 + 0.15, LG - 0.4, 1.0, 2.45, 5, VID[3]);
        tira(g[1], g[2], LG * F0, LG * F1, 0, 2.6, 0.06, 'liso', BLANCO);
      }
      // soffit over the set-back ground floor
      cuad([a[0], 2.6, a[1]], [b[0], 2.6, b[1]], [g[e + 1][0], 2.6, g[e + 1][1]], [g[e][0], 2.6, g[e][1]], 'liso', 0xb9bdb0);
      for (let i = 1; i < N; i++) {
        const y0 = i * H - 0.2, y1 = i * H + 0.98, yv = i * H + 2.6;
        const LO = largo(a, b);
        tira(a, b, 0, LO, y0, y1, 0, 'ladrillo', LAD);
        cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [d[0], y1, d[1]], [c[0], y1, c[1]], 'metal', MARCO);
        cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [d[0], y0, d[1]], [c[0], y0, c[1]], 'metal', MARCO);
        tira(a, b, 0, LO, y1 - 0.06, y1 + 0.03, 0.02, 'metal', MARCO);
        tira(c, d, 0, L, yv - 0.1, yv, 0.05, 'metal', MARCO);
        const fr = e === 1 ? [0.004, 0.1, 0.25, 0.37, 0.61, 0.75, 0.9, 0.996] : [0.04, 0.5, 0.97];
        fr.forEach(f => tira(c, d, f * L - 0.04, f * L + 0.04, y1, yv, 0.05, 'metal', MARCO));
      }
      // white parapet
      tira(a, b, 0, largo(a, b), YT, YP, 0, 'liso', BLANCO);
      cuad([a[0], YT, a[1]], [b[0], YT, b[1]], [d[0], YT, d[1]], [c[0], YT, c[1]], 'liso', BLANCO);
    }
    // white central pier
    const a = o[1], b = o[2], L = largo(a, b);
    tira(a, b, L * F0, L * F1, 2.6, YP, 0.08, 'liso', BLANCO);
    const ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L;
    [F0, F1].forEach(f => {
      const x = a[0] + ux * L * f, z = a[1] + uz * L * f;
      const xe = x + uz * 0.08, ze = z - ux * 0.08;
      const xi = x - uz * 0.3, zi = z + ux * 0.3;
      cuad([xe, 2.6, ze], [xi, 2.6, zi], [xi, YP, zi], [xe, YP, ze], 'liso', BLANCO);
    });
  };
  mirador(
    [[12.3, 1.7], [13.6, 0.5], [25.6, 1.75], [26.9, 3.2]],
    [[12.33, 1.75], [13.7, 0.74], [25.45, 1.97], [26.86, 3.24]],
    [[12.35, 1.78], [13.95, 1.15], [25.3, 2.4], [26.82, 3.28]], 0);
  mirador(
    [[58.9, 3.9], [60.2, 1.75], [68.3, 1.75], [69.4, 2.9]],
    [[58.94, 3.94], [60.32, 1.98], [68.18, 1.98], [69.36, 2.95]],
    [[58.97, 3.97], [60.55, 2.45], [67.95, 2.45], [69.33, 2.98]], 2);

  // ---------- roof, sliced along x ----------
  const frente = [[0.9, 9.2], [2.4, 7.0], [4.0, 6.6], [4.6, 7.0], [7.4, 3.7], [8.6, 4.1], [11.2, 1.2], [12.3, 1.7],
    [13.6, 0.5], [25.6, 1.75], [26.9, 3.2], [29.9, 2.6], [30.9, 4.0], [32.6, 5.9], [32.7, 7.0], [34.8, 9.0],
    [36.5, 11.4], [53.7, 11.4], [55.6, 8.0], [56.4, 8.3], [58.1, 3.6], [58.9, 3.9], [60.2, 1.75], [68.3, 1.75],
    [69.4, 2.9], [69.45, 4.2], [71.0, 7.0], [71.05, 8.0], [72.4, 11.2]];
  const atras = [[0.9, 9.25], [1.4, 16.2], [9.4, 21.4], [30.9, 22.7], [42.3, 20.3], [64.4, 22.3], [71.5, 19.2], [72.4, 11.25]];
  const zEn = (c, x) => {
    for (let i = 0; i < c.length - 1; i++) {
      if (x <= c[i + 1][0]) {
        const t = (x - c[i][0]) / (c[i + 1][0] - c[i][0]);
        return c[i][1] + (c[i + 1][1] - c[i][1]) * t;
      }
    }
    return c[c.length - 1][1];
  };
  const xs = frente.concat(atras.slice(1, -1)).map(p => p[0]).sort((p, q) => p - q);
  for (let i = 0; i < xs.length - 1; i++) {
    const x0 = xs[i], x1 = xs[i + 1];
    if (x1 - x0 < 0.001) continue;
    cuad([x0, YR, zEn(atras, x0)], [x1, YR, zEn(atras, x1)], [x1, YR, zEn(frente, x1)], [x0, YR, zEn(frente, x0)], 'concreto', 0x8f8d88);
  }

  // ---------- rooftop volumes ----------
  caja(17, 25, 22.2, 25.2, 9, 16, 'liso', BLANCO);
  caja(16.8, 25.2, 25.2, 25.4, 8.8, 16.2, 'concreto', 0xa5a49f);
  ventana('frente', 18, 24, 23.5, 24.8, 9, { vidrio: VID[0], marco: MARCO, nx: 5 });
  caja(42, 48, 22.2, 24.8, 13.5, 18, 'ladrillo', LAD);
  caja(61, 67, 22.2, 25.0, 9, 15, 'liso', BLANCO);
  ventana('frente', 62, 66, 23.5, 24.6, 9, { vidrio: VID[2], marco: MARCO, nx: 4 });
  ventana('der', 10, 14, 23.5, 24.6, 67, { vidrio: VID[1], marco: MARCO, nx: 4 });
}
