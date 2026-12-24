export const medidas = { ancho: 31.1, fondo: 49.5, alto: 17 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x94705a, BRICK2 = 0x86634f, DARK = 0x25231f, LEDGE = 0xb3a48f;
  const TILE = 0xa67a68, TILE2 = 0x946959, CURT = 0xb4bcbc, GLASS = 0x46525a;
  const EAVE = 12, RIDGE = 15.4;

  // Point on the oblique front line: t metres along it, d metres behind it
  const F = (t, d) => [0.988 * t + 0.152 * d, 3.4 - 0.152 * t + 0.988 * d];

  // Footprint, following the C-shaped lot
  const G = [
    F(0.5, 1.9), F(1.4, 0.6), F(2.9, 0.6), F(3.5, 1.2), F(7.3, 1.2), F(7.6, 1.9),
    F(11.5, 1.9), F(12.4, 0.9), F(14.3, 0.9), F(15.0, 1.5), F(15.2, 0.5), F(17.1, 0.45),
    F(19.0, 2.2), [19.75, 4.3], [18.9, 5.4], [20.9, 13.6], [23.2, 15.4], [30.3, 22.1],
    [30.5, 27.0], [23.8, 33.8], [19.8, 48.5], [7.2, 45.4], [0.9, 47.0], [3.9, 35.6],
    [2.0, 29.9], [19.4, 33.7], [19.5, 16.1], [1.9, 20.5]
  ];
  const N = G.length;
  const E = [];
  for (let i = 0; i < N; i++) {
    const a = G[i], b = G[(i + 1) % N];
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    E.push({ a, dx, dz, L, nx: dz / L, nz: -dx / L });
  }
  const P = (i, f, d, y) => {
    const e = E[i];
    return [e.a[0] + e.dx * f + e.nx * d, y, e.a[1] + e.dz * f + e.nz * d];
  };
  const flat = (i, f0, f1, y0, y1, d, mat, col) =>
    cuad(P(i, f0, d, y0), P(i, f1, d, y0), P(i, f1, d, y1), P(i, f0, d, y1), mat, col);
  const obox = (i, f0, f1, y0, y1, d, mat, col) => {
    flat(i, f0, f1, y0, y1, d, mat, col);
    cuad(P(i, f0, 0, y1), P(i, f1, 0, y1), P(i, f1, d, y1), P(i, f0, d, y1), mat, col);
    cuad(P(i, f0, 0, y0), P(i, f1, 0, y0), P(i, f1, d, y0), P(i, f0, d, y0), mat, col);
    cuad(P(i, f0, 0, y0), P(i, f0, d, y0), P(i, f0, d, y1), P(i, f0, 0, y1), mat, col);
    cuad(P(i, f1, 0, y0), P(i, f1, d, y0), P(i, f1, d, y1), P(i, f1, 0, y1), mat, col);
  };
  const tri = (a, b, c, mat, col) => {
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    cuad(m, b, c, a, mat, col);
  };
  // Window on any oblique wall; "rich" adds projecting lintel and sill
  const win = (i, f0, f1, y0, y1, col, n, rich) => {
    const L = E[i].L, m = Math.min(0.1 / L, (f1 - f0) * 0.2);
    flat(i, f0, f1, y0, y1, 0.03, 'metal', DARK);
    flat(i, f0 + m, f1 - m, y0 + 0.1, y1 - 0.1, 0.06, 'vidrio', col);
    for (let k = 1; k < n; k++) {
      const c = f0 + (f1 - f0) * k / n, w = 0.03 / L;
      flat(i, c - w, c + w, y0 + 0.1, y1 - 0.1, 0.09, 'metal', DARK);
    }
    if (rich) {
      obox(i, f0, f1, y1, y1 + 0.1, 0.17, 'concreto', LEDGE);
      obox(i, f0, f1, y0 - 0.09, y0, 0.14, 'metal', DARK);
    } else {
      flat(i, f0, f1, y1, y1 + 0.1, 0.04, 'concreto', LEDGE);
    }
  };

  // Walls
  for (let i = 0; i < N; i++) flat(i, 0, 1, 0, EAVE, 0, 'ladrillo', BRICK);

  // Eaves: dark soffit and fascia
  const O = [];
  for (let i = 0; i < N; i++) {
    const p = E[(i + N - 1) % N], q = E[i];
    const k = 0.3 / Math.max(0.5, 1 + p.nx * q.nx + p.nz * q.nz);
    O.push([G[i][0] + (p.nx + q.nx) * k, G[i][1] + (p.nz + q.nz) * k]);
  }
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, a = O[i], b = O[j];
    cuad([a[0], EAVE - 0.2, a[1]], [b[0], EAVE - 0.2, b[1]], [b[0], EAVE + 0.08, b[1]], [a[0], EAVE + 0.08, a[1]], 'metal', DARK);
    cuad([G[i][0], EAVE - 0.2, G[i][1]], [G[j][0], EAVE - 0.2, G[j][1]], [b[0], EAVE - 0.2, b[1]], [a[0], EAVE - 0.2, a[1]], 'liso', DARK);
  }

  // Faceted clay tile roofs, drawn in courses up to each wing's ridge
  const lerp = (a, b, s) => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s];
  const eaveP = i => [O[i][0], EAVE + 0.08, O[i][1]];
  const slope = (a, b, rb, ra) => {
    const same = Math.abs(ra[0] - rb[0]) + Math.abs(ra[2] - rb[2]) < 0.05;
    const n = 8;
    for (let k = 0; k < n; k++) {
      const s = k / n, t = (k + 1) / n, col = k % 2 ? TILE2 : TILE;
      const a0 = lerp(a, ra, s), b0 = lerp(b, rb, s);
      if (k === n - 1 && same) tri(a0, b0, ra, 'concreto', col);
      else cuad(a0, b0, lerp(b, rb, t), lerp(a, ra, t), 'concreto', col);
    }
  };
  const wing = (edges, r0, r1) => {
    const dx = r1[0] - r0[0], dz = r1[1] - r0[1], l2 = dx * dx + dz * dz;
    const pr = i => {
      let t = ((O[i][0] - r0[0]) * dx + (O[i][1] - r0[1]) * dz) / l2;
      if (t < 0.04) t = 0;
      if (t > 0.96) t = 1;
      return [r0[0] + dx * t, RIDGE, r0[1] + dz * t];
    };
    for (const i of edges) {
      const j = (i + 1) % N;
      slope(eaveP(i), eaveP(j), pr(j), pr(i));
    }
  };
  wing([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 26, 27], [6, 11.5], [15, 9.3]);
  wing([15, 16, 17, 18, 25], [23.8, 20.5], [24, 28]);
  wing([19, 20, 21, 22, 23, 24], [18, 40.5], [6.5, 38]);
  // Roof links between wings, meeting in valleys
  const link = (r0, r1, i, j) => {
    const a = [r0[0], RIDGE, r0[1]], b = [r1[0], RIDGE, r1[1]];
    tri(a, b, eaveP(i), 'concreto', TILE);
    tri(a, b, eaveP(j), 'concreto', TILE);
  };
  link([15, 9.3], [23.8, 20.5], 15, 26);
  link([24, 28], [18, 40.5], 19, 25);

  // Window rows, one per storey
  const rows = [[1.3, 2.85], [4.2, 5.8], [7.1, 8.8], [10.05, 11.65]];
  for (let r = 0; r < 4; r++) {
    const y0 = rows[r][0], y1 = rows[r][1];
    // Left end bay
    win(0, 0.12, 1, y0, y1, GLASS, 1, true);
    win(1, 0, 1, y0, y1, CURT, 2, true);
    win(2, 0, 0.85, y0, y1, GLASS, 1, true);
    // Central bay
    win(6, 0.25, 1, y0, y1, GLASS, 1, true);
    win(7, 0, 1, y0, y1, CURT, 2, true);
    win(8, 0, 0.8, y0, y1, GLASS, 1, true);
    // Large corner bay
    win(10, 0.76, 1, y0, y1, GLASS, 1, true);
    win(11, 0, 1, y0, y1, r === 1 ? 0xb8aa8c : CURT, 3, true);
    win(12, 0, 0.5, y0, y1, r === 1 ? 0x8d6a42 : GLASS, 1, true);
  }
  // Wall between the left and central bays
  win(3, 0.35, 0.8, 1.5, 2.85, GLASS, 2, true);
  win(5, 0.06, 0.42, 9.4, 11.65, GLASS, 2, true);
  win(5, 0.06, 0.42, 7.1, 8.6, GLASS, 2, true);
  win(5, 0.06, 0.42, 4.2, 5.6, CURT, 2, true);
  win(5, 0.06, 0.42, 1.3, 2.85, GLASS, 2, true);
  win(5, 0.62, 0.74, 10.1, 11.65, GLASS, 1, true);
  win(5, 0.55, 0.88, 7.8, 8.6, GLASS, 2, true);
  win(5, 0.62, 0.8, 4.6, 5.7, GLASS, 1, true);

  // Recessed right side: top loggia, small and tall windows
  win(14, 0.03, 0.78, 9.85, 11.7, 0x20282c, 4, false);
  obox(14, 0.01, 0.8, 8.95, 9.8, 0.55, 'ladrillo', BRICK2);
  obox(14, 0.01, 0.8, 8.83, 8.95, 0.62, 'concreto', LEDGE);
  win(14, 0.17, 0.26, 7.3, 8.3, GLASS, 2, true);
  win(14, 0.56, 0.72, 6.75, 8.4, CURT, 2, true);
  win(14, 0.17, 0.26, 4.6, 5.3, GLASS, 1, true);
  win(14, 0.84, 0.96, 4.0, 5.5, GLASS, 2, true);
  win(14, 0.84, 0.96, 6.8, 8.4, GLASS, 2, true);

  // Low entrance volume with red tiled hip roof
  obox(14, 0.14, 0.78, 0, 3.5, 1.45, 'ladrillo', BRICK);
  flat(14, 0.38, 0.54, 0, 2.5, 1.48, 'liso', 0x3b291f);
  flat(14, 0.2, 0.32, 1.0, 2.4, 1.48, 'vidrio', GLASS);
  flat(14, 0.6, 0.72, 1.0, 2.4, 1.48, 'vidrio', GLASS);
  obox(14, 0.12, 0.8, 3.4, 3.55, 1.65, 'metal', DARK);
  const RED = 0x9a4f3f;
  cuad(P(14, 0.12, 1.65, 3.56), P(14, 0.8, 1.65, 3.56), P(14, 0.58, 0.02, 5.1), P(14, 0.34, 0.02, 5.1), 'concreto', RED);
  tri(P(14, 0.12, 0, 3.56), P(14, 0.12, 1.65, 3.56), P(14, 0.34, 0.02, 5.1), 'concreto', RED);
  tri(P(14, 0.8, 1.65, 3.56), P(14, 0.8, 0, 3.56), P(14, 0.58, 0.02, 5.1), 'concreto', RED);

  // Diagonal right wing: wide openings with brick parapets
  for (let r = 0; r < 4; r++) {
    const y0 = rows[r][0], y1 = rows[r][1];
    win(16, 0.08, 0.46, y0, y1, 0x2c363b, 3, false);
    win(16, 0.56, 0.92, y0, y1, GLASS, 3, false);
    if (r > 0) {
      obox(16, 0.06, 0.48, y0 - 0.95, y0 - 0.05, 0.35, 'ladrillo', BRICK2);
      obox(16, 0.06, 0.48, y0 - 1.07, y0 - 0.95, 0.38, 'concreto', LEDGE);
    }
  }

  // Remaining sides, back and courtyard
  const others = [[17, 2], [18, 3], [19, 4], [20, 4], [21, 2], [22, 3], [23, 2], [24, 5], [25, 5], [26, 5], [27, 4]];
  for (const [i, n] of others) {
    const half = Math.min(0.9 / E[i].L, 0.36 / n);
    for (let r = 0; r < 4; r++) {
      for (let k = 0; k < n; k++) {
        const c = (k + 0.5) / n;
        win(i, c - half, c + half, rows[r][0], rows[r][1], (k + r) % 3 === 0 ? CURT : GLASS, 2, false);
      }
    }
  }

  // Black downpipes
  obox(5, 0.94, 0.965, 0, EAVE - 0.15, 0.1, 'metal', DARK);
  obox(3, 0.96, 0.985, 0, EAVE - 0.15, 0.1, 'metal', DARK);
  obox(14, 0.005, 0.017, 0, EAVE - 0.15, 0.1, 'metal', DARK);
  obox(16, 0.505, 0.517, 0, EAVE - 0.15, 0.1, 'metal', DARK);

  // Brick chimneys with dark pots
  const chimney = (x, z, w, y0, y1, pots) => {
    const h = w / 2;
    caja(x - h, x + h, y0, y1 - 0.35, z - h, z + h, 'ladrillo', BRICK);
    caja(x - h * 0.78, x + h * 0.78, y1 - 0.35, y1, z - h * 0.78, z + h * 0.78, 'ladrillo', BRICK2);
    for (let k = 0; k < pots; k++) {
      const px = x + (k - (pots - 1) / 2) * 0.4;
      caja(px - 0.12, px + 0.12, y1, y1 + 0.35, z - 0.12, z + 0.12, 'metal', DARK);
      caja(px - 0.18, px + 0.18, y1 + 0.35, y1 + 0.43, z - 0.18, z + 0.18, 'metal', DARK);
    }
  };
  const c1 = F(15.7, 1.25);
  chimney(c1[0], c1[1], 0.95, 11, 15.4, 1);
  chimney(17.4, 7.2, 1.0, 12.5, 16.3, 1);
  chimney(22.2, 14.2, 1.1, 0, 16.4, 1);
  chimney(28.9, 22.0, 0.9, 11, 15.8, 1);
  chimney(25.3, 29.2, 1.2, 12.5, 16.5, 2);
  chimney(3.6, 9.5, 0.9, 12, 15.4, 1);
  chimney(9.5, 40.5, 1.0, 12.5, 16.3, 2);

  // Dormer on the right wing roof
  caja(24.6, 27.2, 13, 14.7, 22.6, 26, 'liso', 0x3a332d);
  ventana('der', 22.75, 25.85, 13.85, 14.6, 27.2, { vidrio: GLASS, marco: DARK, nx: 4 });
  cuad([27.5, 14.7, 22.35], [27.5, 14.7, 26.25], [23.9, 15.42, 26.25], [23.9, 15.42, 22.35], 'concreto', TILE);
}
