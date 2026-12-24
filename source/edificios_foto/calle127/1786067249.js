export const medidas = { ancho: 35.2, fondo: 25, alto: 36.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xab6e52, LAD2 = 0x9c6148, OSC = 0x3b3835, GRIS = 0x77756f, TECHO = 0x8b8780, MARCO = 0x4a4038;
  const H = 2.85, B = 2.8, N = 11, TOP = B + N * H; // 34.15
  const vidrios = [0x74828b, 0xb9c1c3, 0x5b6870, 0xd3d6d3, 0x87949b, 0xa4afb3, 0x4d5960];
  const vid = (i, j) => vidrios[(i * 3 + j * 5 + ((i * j) % 4)) % 7];
  const piso = j => B + j * H;

  // closed vertical walls over a polygon footprint
  const muros = (pts, y0, y1, mat, col) => {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
  };
  const losa = (q, y, mat, col) =>
    cuad([q[0][0], y, q[0][1]], [q[1][0], y, q[1][1]], [q[2][0], y, q[2][1]], [q[3][0], y, q[3][1]], mat, col);

  // ---------- LOW WING (ground + 4 storeys) ----------
  const LW = 14.6;
  caja(0.1, 10, 0, LW, 1.8, 24.7, 'ladrillo', LAD);
  techo(0.35, 9.95, 2.05, 24.4, LW + 0.02, 'concreto', TECHO);
  caja(0.1, 10, LW, LW + 0.6, 1.8, 2.05, 'ladrillo', LAD);
  caja(0.1, 10, LW, LW + 0.6, 24.45, 24.7, 'ladrillo', LAD);
  caja(0.1, 0.35, LW, LW + 0.6, 2.05, 24.45, 'ladrillo', LAD);
  for (let j = 0; j < 4; j++) {
    const y = piso(j);
    [[0.9, 3.5], [5.0, 7.4], [8.1, 9.5]].forEach((w, i) => {
      ventana('frente', w[0], w[1], y + 0.95, y + 2.5, 1.8, { vidrio: vid(i, j), marco: MARCO, nx: i < 2 ? 2 : 1 });
    });
    ventana('fondo', 1.5, 4.0, y + 0.95, y + 2.5, 24.7, { vidrio: vid(j, 2), marco: MARCO, nx: 2 });
    ventana('fondo', 6.0, 8.5, y + 0.95, y + 2.5, 24.7, { vidrio: vid(j, 4), marco: MARCO, nx: 2 });
  }
  ventana('frente', 0.9, 3.5, 0.9, 2.3, 1.8, { vidrio: 0x5b6870, marco: MARCO, nx: 2 });
  ventana('frente', 5.0, 7.4, 0.9, 2.3, 1.8, { vidrio: 0x5b6870, marco: MARCO, nx: 2 });

  // ---------- LEFT TOWER ----------
  caja(10, 21, 0, TOP, 2.9, 24.7, 'ladrillo', LAD);
  caja(10, 11.6, 0, TOP, 1.7, 2.9, 'ladrillo', LAD);
  caja(14.3, 21, 0, TOP, 1.7, 2.9, 'ladrillo', LAD);
  caja(11.6, 14.3, 0, B - 0.35, 1.7, 2.9, 'ladrillo', LAD);
  ventana('frente', 11.9, 14.0, 0.8, 2.2, 1.7, { vidrio: 0x5b6870, marco: MARCO, nx: 2 });
  ventana('frente', 15.4, 19.5, 0.3, 2.2, 1.7, { vidrio: 0x4d5960, marco: MARCO, nx: 4 });
  for (let j = 0; j < N; j++) {
    const y = piso(j);
    const balcon = (j >= 5 && j <= 7) || j === 10;
    if (balcon) {
      caja(11.6, 14.3, y - 0.35, y + 0.6, 1.7, 2.9, 'ladrillo', LAD);
      ventana('frente', 11.75, 14.15, y + 0.65, y + 2.45, 2.9, { vidrio: 0x4d5960, marco: MARCO, nx: 2 });
      baranda('frente', 11.6, 14.3, y + 0.6, 1.78, { alto: 0.4, color: OSC, cada: 0.45 });
    } else {
      caja(11.6, 14.3, y - 0.35, y + 2.5, 1.7, 2.9, 'ladrillo', LAD);
      ventana('frente', 11.8, 14.1, y + 0.95, y + 2.45, 1.7, { vidrio: vid(2, j), marco: MARCO, nx: 2 });
    }
    // back
    [[11, 13.4], [14.4, 16.8], [17.8, 20.2]].forEach((w, i) => {
      ventana('fondo', w[0], w[1], y + 0.95, y + 2.45, 24.7, { vidrio: vid(i + 1, j), marco: MARCO, nx: 2 });
    });
    // left flank, free above the low wing
    if (y > LW - 0.5) {
      [4.2, 7.0, 11.5, 14.3, 19.5].forEach((z, i) => {
        ventana('izq', z, z + 1.1, y + 1.0, y + 2.4, 10, { vidrio: vid(i, j + 1), marco: MARCO });
      });
    }
  }
  caja(11.6, 14.3, piso(N - 1) + 2.5, TOP, 1.7, 2.9, 'ladrillo', LAD);
  techo(10.05, 20.95, 4.0, 24.65, TOP + 0.02, 'concreto', TECHO);
  caja(10, 10.25, TOP, TOP + 0.5, 4, 24.7, 'ladrillo', LAD);
  caja(20.75, 21, TOP, TOP + 0.5, 3.4, 24.7, 'ladrillo', LAD);
  caja(10.25, 20.75, TOP, TOP + 0.5, 24.45, 24.7, 'ladrillo', LAD);
  caja(10, 20.3, TOP, TOP + 0.22, 0.25, 4, 'metal', OSC);
  caja(20.2, 21, TOP, 36.7, 1.7, 3.4, 'ladrillo', LAD);

  // ---------- PROJECTING BAYS: brick bands and inset wraparound glass ----------
  const mirador = (a, b, c, d, k, partes) => {
    const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const gb = mix(mix(b, a, 0.12), c, 0.015), gc = mix(mix(c, d, 0.12), b, 0.015);
    const ga = mix(a, d, 0.015), gd = mix(d, a, 0.015);
    const lado = (p, q, y0, y1, mat, col) =>
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
    for (let j = 0; j <= N; j++) {
      const y = piso(j);
      const y0 = y - 0.35, y1 = j === N ? TOP : y + 0.95;
      const mat = j === N ? 'metal' : 'ladrillo', col = j === N ? OSC : LAD;
      lado(a, b, y0, y1, mat, col);
      lado(b, c, y0, y1, mat, col);
      lado(c, d, y0, y1, mat, col);
      losa([a, b, c, d], y0, 'liso', j === N ? OSC : LAD2);
      losa([a, b, c, d], y1, 'liso', j === N ? OSC : LAD2);
      if (j < N) {
        const v = vid(k, j), t1 = y + 2.5;
        lado(ga, gb, y1, t1, 'vidrio', v);
        lado(gb, gc, y1, t1, 'vidrio', v);
        lado(gc, gd, y1, t1, 'vidrio', v);
        partes.forEach(t => {
          const m = mix(gb, gc, t);
          caja(m[0] - 0.04, m[0] + 0.04, y1, t1, m[1] - 0.04, m[1] + 0.04, 'metal', MARCO);
        });
      }
    }
  };
  mirador([14.6, 1.72], [15.2, 0.35], [19.7, 0.35], [20.3, 1.72], 1, [0, 0.24, 1]);

  // ---------- RECESSED LINK BETWEEN TOWERS ----------
  caja(20.9, 24.2, 0, 33.4, 6.3, 24.6, 'ladrillo', LAD2);
  techo(21, 24.1, 6.35, 24.5, 33.42, 'concreto', TECHO);
  for (let j = 0; j < N; j++) {
    const y = piso(j);
    caja(21, 24.1, y - 0.3, y + 0.4, 6.13, 6.3, 'concreto', GRIS);
    ventana('frente', 21.12, 23.98, y + 0.45, y + 2.45, 6.3, { vidrio: 0x46525a, marco: OSC, nx: 2 });
    ventana('fondo', 21.7, 23.4, y + 1.0, y + 2.4, 24.6, { vidrio: 0x5b6870, marco: MARCO });
  }
  ventana('frente', 21.3, 23.8, 0, 2.35, 6.3, { vidrio: 0x46525a, marco: OSC, nx: 3 });

  // ---------- RIGHT TOWER ----------
  const C = [33.8, 3.7], D = [33.0, 4.6], E = [34.0, 5.4], F = [29.7, 24.7], G = [24.1, 24.7];
  muros([[24.1, 0.6], [28.3, 0.6], [28.3, 0.3], [32.5, 0.3], C, D, E, F, G], B, TOP, 'ladrillo', LAD);
  muros([[24.1, 1.6], [33.0, 1.6], C, D, E, F, G], 0, B, 'ladrillo', LAD2);
  // soffit over the arcade
  losa([[24.1, 0.6], [28.3, 0.6], [28.3, 1.6], [24.1, 1.6]], B, 'liso', OSC);
  losa([[28.3, 0.3], [32.5, 0.3], [33.0, 1.6], [28.3, 1.6]], B, 'liso', OSC);
  // roof, below the parapet
  const yr = TOP - 0.45;
  losa([[24.1, 0.6], [32.5, 0.6], C, [24.1, 3.7]], yr, 'concreto', TECHO);
  losa([[24.1, 3.7], C, D, [24.1, 4.6]], yr, 'concreto', TECHO);
  losa([[24.1, 4.6], D, E, [24.1, 5.4]], yr, 'concreto', TECHO);
  losa([[24.1, 5.4], E, F, G], yr, 'concreto', TECHO);
  // dark eave over columns 1-2, taller brick head over columns 3-4, chimney
  caja(24.1, 28.3, TOP, TOP + 0.22, 0.2, 4.6, 'metal', OSC);
  caja(28.3, 32.5, yr, TOP + 0.75, 0.3, 4.6, 'ladrillo', LAD);
  techo(28.35, 32.45, 0.35, 4.55, TOP + 0.77, 'concreto', TECHO);
  caja(31.5, 32.5, TOP + 0.7, 36.9, 0.3, 1.9, 'ladrillo', LAD);
  // lift and stair housing
  caja(18.5, 27, 33.3, 36.2, 10, 15.5, 'ladrillo', LAD2);
  techo(18.55, 26.95, 10.05, 15.45, 36.22, 'concreto', TECHO);

  // front windows: four columns with a narrow side sash
  const cols = [[24.45, 26.1, 0.6, 1], [26.5, 28.1, 0.6, 1], [28.6, 30.2, 0.3, 0], [30.65, 32.25, 0.3, 1]];
  for (let j = 0; j < N; j++) {
    const y = piso(j);
    cols.forEach((c, i) => {
      ventana('frente', c[0], c[1], y + 0.95, y + 2.45, c[2], { vidrio: vid(i, j + 2), marco: MARCO });
      const m = c[3] ? c[1] - 0.3 : c[0] + 0.3;
      caja(m - 0.03, m + 0.03, y + 0.98, y + 2.42, c[2] - 0.05, c[2] + 0.02, 'metal', MARCO);
    });
    ventana('fondo', 24.7, 26.7, y + 0.95, y + 2.45, 24.7, { vidrio: vid(j, 1), marco: MARCO, nx: 2 });
    ventana('fondo', 27.3, 29.3, y + 0.95, y + 2.45, 24.7, { vidrio: vid(j, 3), marco: MARCO, nx: 2 });
  }

  // oblique right flank: two stacks of bays
  const xs = z => 34.0 - (z - 5.4) * 4.3 / 19.3;
  mirador([xs(5.7), 5.7], [34.95, 6.3], [33.25, 13.6], [xs(14.2), 14.2], 3, [0, 0.33, 0.67, 1]);
  mirador([xs(16), 16], [32.55, 16.6], [31.05, 23.0], [xs(23.6), 23.6], 5, [0, 0.33, 0.67, 1]);

  // ---------- GROUND FLOOR ARCADE ----------
  const arco = (a0, a1, p) => {
    const n = 8, ys = 2.0, yc = 2.62;
    const alt = t => ys + (yc - ys) * Math.sqrt(Math.max(0, 1 - (2 * t - 1) * (2 * t - 1)));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const x0 = a0 + (a1 - a0) * t0, x1 = a0 + (a1 - a0) * t1;
      cuad([x0, alt(t0), p], [x1, alt(t1), p], [x1, B, p], [x0, B, p], 'ladrillo', LAD);
      cuad([x0, alt(t0), p], [x1, alt(t1), p], [x1, alt(t1), p + 0.45], [x0, alt(t0), p + 0.45], 'ladrillo', LAD2);
    }
    ventana('frente', a0 + 0.1, a1 - 0.1, 0.1, 2.5, 1.6, { vidrio: 0x36403f, marco: OSC, nx: 2 });
  };
  caja(24.1, 24.4, 0, B, 0.6, 1.1, 'ladrillo', LAD);
  arco(24.4, 26.4, 0.6);
  caja(26.4, 28.3, 0, B, 0.6, 1.6, 'ladrillo', LAD);
  ventana('frente', 26.7, 28.0, 0.05, 2.25, 0.6, { vidrio: 0x46525a, marco: OSC, nx: 2 });
  caja(28.3, 28.55, 0, B, 0.3, 1.6, 'ladrillo', LAD);
  arco(28.55, 30.2, 0.3);
  caja(30.2, 30.7, 0, B, 0.3, 0.8, 'ladrillo', LAD);
  arco(30.7, 32.2, 0.3);
  caja(32.2, 32.5, 0, B, 0.3, 0.8, 'ladrillo', LAD);
  cuad([32.5, 0, 0.3], [33.0, 0, 1.6], [33.0, B, 1.6], [32.5, B, 0.3], 'ladrillo', LAD);
}
