export const medidas = { ancho: 47, fondo: 59, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8674f, BR2 = 0x8f5341, RED = 0x8b3d38, SOF = 0xa0452f, CON = 0x9c9080, STONE = 0xa39b8a;
  const GL = 0x7fa3a8, GD = 0x2c3638, DK = 0x2a211f, ROOF = 0x77716a, BEI = 0xcbbd9f;
  // Oblique facade frame: s along the facade, t inward
  const P = (s, t, y) => [4.9 + 0.9384 * s + 0.3454 * t, y, 13.4 - 0.3454 * s + 0.9384 * t];
  const W = (s0, s1, y0, y1, t, m, c) => cuad(P(s0, t, y0), P(s1, t, y0), P(s1, t, y1), P(s0, t, y1), m, c);
  const S = (s, t0, t1, y0, y1, m, c) => cuad(P(s, t0, y0), P(s, t1, y0), P(s, t1, y1), P(s, t0, y1), m, c);
  const H = (s0, s1, t0, t1, y, m, c) => cuad(P(s0, t0, y), P(s1, t0, y), P(s1, t1, y), P(s0, t1, y), m, c);
  const B = (s0, s1, y0, y1, t0, t1, m, c) => {
    W(s0, s1, y0, y1, t0, m, c);
    S(s0, t0, t1, y0, y1, m, c);
    S(s1, t0, t1, y0, y1, m, c);
    H(s0, s1, t0, t1, y1, m, c);
    H(s0, s1, t0, t1, y0, m, c);
  };
  const TB = 2.05, YR = 16.7, YP = 17.2, OV = 38.65;

  // Block lettering that follows the oblique facade
  const F = {
    A: ['010', '101', '111', '101', '101'], B: ['110', '101', '110', '101', '110'],
    C: ['111', '100', '100', '100', '111'], D: ['110', '101', '101', '101', '110'],
    E: ['111', '100', '110', '100', '111'], I: ['1', '1', '1', '1', '1'],
    L: ['100', '100', '100', '100', '111'], M: ['10001', '11011', '10101', '10001', '10001'],
    N: ['1001', '1101', '1011', '1001', '1001'], O: ['111', '101', '101', '101', '111'],
    P: ['111', '101', '111', '100', '100'], Q: ['111', '101', '101', '111', '001'],
    R: ['110', '101', '110', '101', '101'], S: ['111', '100', '111', '001', '111'],
    T: ['111', '010', '010', '010', '010'], U: ['101', '101', '101', '101', '111'],
    V: ['101', '101', '101', '101', '010']
  };
  const text = (str, s0, y0, h, t, col) => {
    const u = h / 5;
    let s = s0;
    for (const ch of str) {
      const g = F[ch];
      if (!g) { s += 2 * u; continue; }
      for (let r = 0; r < 5; r++) {
        let k = 0;
        while (k < g[r].length) {
          if (g[r][k] === '1') {
            let e = k;
            while (e < g[r].length && g[r][e] === '1') e++;
            W(s + k * u, s + e * u, y0 + (4 - r) * u, y0 + (5 - r) * u, t, 'liso', col);
            k = e;
          } else k++;
        }
      }
      s += (g[0].length + 1) * u;
    }
  };

  // ---------- MAIN BODY ----------
  const L0 = y => P(-5.8, TB, y);
  const E0 = y => [45.30, y, 0.71], E1 = y => [46.22, y, 5.6], K = y => [46.88, y, 9.1];
  const E2 = y => [46.88, y, 17], E3 = y => [46.88, y, 18], E4 = y => [46.88, y, 32.5];
  const BK = y => [34.9, y, 32.35], BL = y => [9.9, y, 36.2];
  const wall = (a, b, y0, ya, yb, m, c) => cuad(a(y0), b(y0), b(yb), a(ya), m, c);
  wall(L0, BL, 0, YP, YP, 'ladrillo', BR);
  wall(BL, BK, 0, YP, YP, 'ladrillo', BR);
  wall(BK, E4, 0, YP, YP, 'ladrillo', BR);
  cuad(BK(YR), BL(YR), L0(YR), E0(YR), 'concreto', ROOF);
  cuad(BK(YR), E0(YR), K(YR), E4(YR), 'concreto', ROOF);
  // Red blank party wall with its stepped gable outline
  wall(E0, E1, 0, 20.2, 22.5, 'liso', RED);
  wall(E1, K, 0, 22.5, 22.05, 'liso', RED);
  wall(K, E2, 0, 22.05, 21, 'liso', RED);
  wall(E2, E3, 0, 21, 22.2, 'liso', RED);
  wall(E3, E4, 0, 22.2, 20, 'liso', RED);

  // Remains of the demolished neighbour on the party wall
  const wx = z => (z < 9.1 ? 45.30 + 1.58 * (z - 0.71) / 8.39 : 46.88);
  const patch = (z0, z1, a0, a1, b0, b1, o, m, c) =>
    cuad([wx(z0) + o, a0, z0], [wx(z1) + o, a1, z1], [wx(z1) + o, b1, z1], [wx(z0) + o, b0, z0], m, c);
  patch(0.8, 5.6, 0, 0, 6.1, 6.1, 0.04, 'concreto', 0x3d3835);
  patch(5.6, 9.1, 0, 0, 6.1, 5.5, 0.04, 'ladrillo', 0xb07d62);
  patch(9.1, 14, 0, 0, 5.5, 4.7, 0.04, 'ladrillo', 0xb07d62);
  patch(5.6, 9.1, 3.3, 3.3, 4, 4, 0.07, 'concreto', 0x38332f);
  patch(9.1, 13.8, 3.3, 3.3, 4, 3.9, 0.07, 'concreto', 0x38332f);
  patch(0.8, 5.6, 5.95, 5.95, 6.15, 6.15, 0.07, 'concreto', 0x9a8c7c);
  patch(0.8, 1.1, 0, 0, 6, 6, 0.07, 'concreto', 0x85776a);
  patch(5.4, 5.7, 0, 0, 6, 6, 0.07, 'concreto', 0x85776a);
  patch(9.3, 13.4, 0, 0, 1.7, 1.5, 0.07, 'liso', 0xa79c96);

  // ---------- LEFT BLOCK: parking entrance and small windows ----------
  W(-5.8, -5.1, 0, 2.6, TB, 'ladrillo', BR);
  W(0.25, 1, 0, 2.6, TB, 'ladrillo', BR);
  W(-5.8, 0, 2.6, YP, TB, 'ladrillo', BR);
  W(0, 1, 2.6, 6.3, TB, 'ladrillo', BR);
  W(-5.1, 0.25, 0, 2.6, 7, 'liso', 0x1e1c1b);
  S(-5.1, TB, 7, 0, 2.6, 'liso', 0xc78a1e);
  S(-5.07, TB, 7, 0.9, 1.45, 'liso', 0x1c1b1b);
  S(0.25, TB, 7, 0, 2.6, 'liso', 0x3a302b);
  H(-5.1, 0.25, TB, 7, 2.6, 'concreto', 0x3a3734);
  B(-5.2, 0.3, 2.6, 3.5, 1.93, TB, 'liso', 0x1b2a78);
  text('SALIDA', -5.0, 3.12, 0.22, 1.9, 0xffffff);
  text('NO PASE', -5.0, 2.75, 0.22, 1.9, 0xffffff);
  text('ENTRADA', -1.95, 3.12, 0.22, 1.9, 0xffffff);
  text('PARQUEADERO', -3.3, 2.75, 0.22, 1.9, 0xffffff);
  W(-0.55, 0.2, 2.68, 3.42, 1.9, 'liso', 0xc23030);
  W(-0.46, 0.11, 2.77, 3.33, 1.88, 'liso', 0xf4f2ec);
  for (const sc of [-3.85, -1.45]) for (const yc of [5.3, 8.4, 12.4, 15.3]) {
    const o = 0.82, q = 0.6;
    B(sc - o, sc + o, yc + q, yc + o, 1.9, TB, 'concreto', STONE);
    B(sc - o, sc + o, yc - o, yc - q, 1.9, TB, 'concreto', STONE);
    B(sc - o, sc - q, yc - q, yc + q, 1.9, TB, 'concreto', STONE);
    B(sc + q, sc + o, yc - q, yc + q, 1.9, TB, 'concreto', STONE);
    W(sc - q, sc + q, yc - q, yc + q, 2.02, 'vidrio', 0x5c777c);
    W(sc - 0.3, sc - 0.23, yc - q, yc + q, 1.99, 'metal', DK);
    W(sc - q, sc + q, yc + q - 0.07, yc + q, 1.99, 'metal', DK);
  }

  // ---------- GROUND FLOOR AND MEZZANINE ----------
  W(1, 37, 3, 6.3, TB, 'concreto', CON);
  W(8.6, 37, 0, 3, TB, 'concreto', CON);
  W(37, OV, 0, 6.3, TB, 'ladrillo', BR2);
  W(OV, 42.3, 0, 20.2, TB, 'ladrillo', BR);
  // Recessed main entrance
  W(1, 8.6, 0, 3, 4.8, 'concreto', 0xa39783);
  S(1, TB, 4.8, 0, 3, 'ladrillo', BR2);
  cuad(P(8.6, TB, 0), P(6.6, 4.8, 0), P(6.6, 4.8, 3), P(8.6, TB, 3), 'concreto', CON);
  H(1, 8.6, TB, 4.8, 3, 'concreto', 0x6f675d);
  W(4, 6.5, 0, 2.7, 4.75, 'vidrio', GD);
  for (const s of [4, 4.8, 5.6, 6.42]) W(s, s + 0.08, 0, 2.7, 4.71, 'metal', DK);
  W(4, 6.5, 2.15, 2.23, 4.71, 'metal', DK);
  // Big round column
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, r = 0.75;
    const sa = 9.4 + r * Math.cos(a), ta = 2.05 + r * Math.sin(a);
    const sb = 9.4 + r * Math.cos(b), tb = 2.05 + r * Math.sin(b);
    cuad(P(sa, ta, 0), P(sb, tb, 0), P(sb, tb, 3), P(sa, ta, 3), 'concreto', CON);
  }
  H(8.65, 10.15, 1.3, TB, 3, 'concreto', CON);
  W(8.05, 8.5, 1.9, 2.5, 2.02, 'liso', 0x16233a);
  // Shopfronts
  const shop = (a, b, n, doors) => {
    W(a, b, 0.08, 2.98, 2.0, 'vidrio', doors ? 0x6b6152 : 0x4a5250);
    W(a, b, 2.62, 2.95, 1.97, 'metal', 0x26211e);
    W(a, b, 2.56, 2.62, 1.96, 'metal', 0x15110f);
    W(a, b, 2.12, 2.18, 1.96, 'metal', DK);
    W(a, b, 0, 0.1, 1.96, 'metal', DK);
    W(a, b, 2.94, 3.0, 1.96, 'metal', DK);
    for (let i = 0; i <= n; i++) {
      const s = a + (b - a - 0.07) * i / n;
      W(s, s + 0.07, 0, 3, 1.95, 'metal', DK);
    }
  };
  shop(10.3, 16.4, 5, false);
  shop(17.5, 23.9, 5, false);
  shop(25, 30.8, 5, true);
  shop(32, 36.95, 4, false);
  // White leaf-print glazing panel
  W(19.2, 23.6, 0.2, 2.1, 1.98, 'liso', 0xc9d2c4);
  for (let i = 0; i < 4; i++) {
    const s = 19.75 + i * 1.08;
    for (let j = 0; j < 2; j++) {
      const y = 0.75 + j * 0.85;
      cuad(P(s - 0.35, 1.96, y), P(s, 1.96, y - 0.38), P(s + 0.35, 1.96, y), P(s, 1.96, y + 0.38), 'liso', 0x3f6b48);
    }
  }
  // Mezzanine glazing
  const mezz = (a, b, n) => {
    W(a, b, 4.3, 6.0, 2.0, 'vidrio', 0x3b4848);
    for (const y of [4.27, 4.98, 5.94]) W(a, b, y, y + 0.09, 1.96, 'metal', DK);
    for (let i = 0; i <= n; i++) {
      const s = a + (b - a - 0.07) * i / n;
      W(s, s + 0.07, 4.27, 6.03, 1.95, 'metal', DK);
    }
  };
  mezz(1.05, 8.7, 6);
  mezz(10.1, 16.4, 5);
  mezz(17.5, 23.9, 5);
  mezz(25, 30.8, 5);
  mezz(32, 36.95, 4);
  W(35.9, 36.85, 4.4, 5.9, 1.93, 'liso', 0x2467a8);
  // Projecting concrete piers
  for (const c of [[16.45, 17.45], [23.95, 24.95], [30.85, 31.95]])
    B(c[0], c[1], 0, 6.3, 1.65, TB, 'concreto', 0xa09584);
  B(8.75, 10.05, 4.2, 6.3, 1.75, TB, 'concreto', CON);

  // ---------- SIGNS ----------
  B(1, 16.4, 3.0, 4.22, 1.6, TB, 'liso', 0xd9d9e0);
  B(16.4, 23.95, 3.0, 4.22, 1.6, TB, 'liso', 0xd9d9e0);
  cuad(P(1, 1.57, 3.0), P(7.6, 1.57, 3.0), P(6.4, 1.57, 4.22), P(1, 1.57, 4.22), 'liso', 0x1b2a78);
  // Colsubsidio arrow logo
  cuad(P(1.75, 1.54, 3.61), P(2.15, 1.54, 3.61), P(2.5, 1.54, 4.0), P(2.1, 1.54, 4.0), 'liso', 0xf2c21c);
  cuad(P(1.75, 1.54, 3.61), P(2.15, 1.54, 3.61), P(2.5, 1.54, 3.22), P(2.1, 1.54, 3.22), 'liso', 0xf2c21c);
  text('COLSUBSIDIO', 2.65, 3.4, 0.42, 1.54, 0xffffff);
  text('CENTRO MEDICO', 8.6, 3.36, 0.5, 1.57, 0x1c2350);
  text('CENTRO DE SERVICIOS', 16.7, 3.4, 0.42, 1.57, 0x1c2350);
  B(25, 30.8, 3.0, 4.22, 1.8, TB, 'liso', 0x1f5fb5);
  cuad(P(25, 1.77, 3.0), P(27, 1.77, 3.0), P(26.5, 1.77, 4.22), P(25, 1.77, 4.22), 'liso', 0xe9b52a);
  W(25.45, 26.15, 3.28, 3.95, 1.74, 'liso', 0x1f5fb5);
  text('M', 25.6, 3.45, 0.35, 1.71, 0xffffff);
  text('MERCADO', 27.2, 3.55, 0.45, 1.77, 0xffffff);
  text('COLSUBSIDIO', 28.1, 3.2, 0.2, 1.77, 0xf2c21c);

  // Brick planter at the right end
  B(37.1, 38.55, 0, 1, 0.7, TB, 'ladrillo', BR);
  B(38.55, 42.1, 0, 1, 1.6, TB, 'ladrillo', BR);
  H(37.2, 38.5, 0.8, TB, 1.03, 'liso', 0x4d5a35);
  H(38.5, 42.0, 1.68, TB, 1.03, 'liso', 0x4d5a35);

  // ---------- PROJECTING UPPER VOLUME ----------
  const T0 = 0.12;
  H(0, OV, T0, TB, 6.3, 'liso', SOF);
  H(0, OV, T0, TB, YR, 'concreto', ROOF);
  S(0, T0, TB, 6.3, YP, 'ladrillo', BR);
  for (const b of [[6.3, 8.1], [9.5, 11.3], [12.7, 14.5], [15.8, YP]]) {
    W(0, OV, b[0], b[1], T0, 'ladrillo', BR);
    S(OV, T0, TB, b[0], b[1], 'ladrillo', BR);
  }
  // Soldier course on the lower edge
  W(0, OV, 6.3, 6.55, T0 - 0.02, 'ladrillo', 0xb9775b);
  for (let i = 1; i < 9; i++) W(i * 4.3, i * 4.3 + 0.18, 6.29, 6.31, T0 - 0.02, 'liso', SOF);
  for (const r of [[8.1, 9.5], [11.3, 12.7], [14.5, 15.8]]) {
    const y0 = r[0], y1 = r[1];
    W(0, 0.3, y0, y1, T0, 'ladrillo', BR);
    S(0.3, T0, 0.3, y0, y1, 'ladrillo', BR2);
    W(0.3, OV - 0.1, y0, y1, 0.28, 'vidrio', GL);
    S(OV - 0.1, 0.28, TB, y0, y1, 'vidrio', GL);
    H(0.3, OV, T0, 0.3, y1, 'liso', 0x5b3a30);
    H(OV - 0.12, OV, T0, TB, y1, 'liso', 0x5b3a30);
    // Dark sill and head trims
    B(0, OV + 0.04, y0 - 0.1, y0, 0.04, 0.3, 'liso', 0x55362d);
    S(OV + 0.04, 0.04, TB, y0 - 0.1, y0, 'liso', 0x55362d);
    H(OV - 0.12, OV + 0.04, 0.04, TB, y0, 'liso', 0x55362d);
    W(0.3, OV, y1, y1 + 0.08, T0 - 0.03, 'liso', 0x55362d);
    W(0.3, OV - 0.1, y0, y0 + 0.06, 0.24, 'metal', DK);
    W(0.3, OV - 0.1, y1 - 0.06, y1, 0.24, 'metal', DK);
    // Rhythm: wide pane, wide pane, narrow opening pane
    const n = 13, per = (OV - 0.4) / n;
    for (let i = 0; i < n; i++) {
      const s = 0.3 + i * per;
      W(s, s + 0.06, y0, y1, 0.24, 'metal', DK);
      W(s + per * 0.44, s + per * 0.44 + 0.06, y0, y1, 0.24, 'metal', DK);
      W(s + per * 0.88, s + per * 0.88 + 0.06, y0, y1, 0.24, 'metal', DK);
    }
    B(OV - 0.17, OV - 0.07, y0, y1, 0.2, 0.3, 'metal', DK);
    S(OV - 0.07, 1.1, 1.17, y0, y1, 'metal', DK);
    S(OV - 0.07, 1.98, TB, y0, y1, 'metal', DK);
  }

  // ---------- PENTHOUSE AND PITCHED ROOFS ----------
  W(1, OV, YR, 19.75, 2.6, 'vidrio', 0x8fa9aa);
  for (let i = 0; i <= 24; i++) {
    const s = 1 + (OV - 1.08) * i / 24;
    W(s, s + 0.07, YR, 19.75, 2.56, 'metal', 0x4b4b4b);
  }
  const zig = [[1, 18.9], [7, 19.45], [13, 18.85], [19, 19.45], [25, 18.85], [31, 19.45], [OV, 18.9]];
  for (let i = 0; i < zig.length; i++) {
    const a = zig[i];
    const ps = Math.min(a[0], OV - 0.1);
    B(ps, ps + 0.09, YR, a[1], 0.55, 0.64, 'metal', 0x55504a);
    if (i === zig.length - 1) break;
    const b = zig[i + 1];
    cuad(P(a[0], 0.5, a[1]), P(b[0], 0.5, b[1]), P(b[0], 7, 22.5), P(a[0], 7, 22.5), 'liso', BEI);
    cuad(P(a[0], 0.48, a[1] - 0.08), P(b[0], 0.48, b[1] - 0.08), P(b[0], 0.48, b[1] + 0.1), P(a[0], 0.48, a[1] + 0.1), 'metal', 0x5a5450);
  }
  // Right end of the front slope, meeting the party wall
  cuad(P(OV, TB, 20.2), E0(20.2), E1(22.5), P(OV, 7, 22.5), 'liso', 0x8a6455);
  cuad(P(OV, TB, YR), P(OV, 7, YR), P(OV, 7, 22.5), P(OV, TB, 20.2), 'ladrillo', BR);
  // Left gable
  cuad(P(1, 2.6, YR), P(1, 7, YR), P(1, 7, 22.5), P(1, 2.6, 19.8), 'ladrillo', BR);
  cuad(P(1, 7, YR), P(1, 17.9, YR), P(1, 17.9, 21), P(1, 7, 22.5), 'ladrillo', BR);
  // Rear slope and its back wall
  cuad(P(1, 7, 22.5), E1(22.5), E2(21), P(1, 17.9, 21), 'liso', 0x8a6455);
  cuad(E1(22.5), K(22.05), E2(21), [46.55, 21.75, 11.3], 'liso', 0x8a6455);
  cuad(P(1, 17.9, YR), E2(YR), E2(21), P(1, 17.9, 21), 'ladrillo', BR);
  // Second, rear roof volume
  cuad(P(22, 18.84, YR), E3(YR), E3(22.2), P(22, 18.84, 22.2), 'ladrillo', BR);
  cuad(P(22, 18.84, YR), P(22, 26, YR), P(22, 26, 20), P(22, 18.84, 22.2), 'ladrillo', BR);
  cuad(P(22, 26, YR), E4(YR), E4(20), P(22, 26, 20), 'ladrillo', BR);
  cuad(P(22, 18.84, 22.2), E3(22.2), E4(20), P(22, 26, 20), 'liso', 0x8a6455);

  // ---------- BACK WING ----------
  caja(35.1, 46.88, 0, 13.4, 32.3, 58.8, 'ladrillo', BR);
  caja(35.1, 46.88, 13.4, 13.9, 58.6, 58.8, 'ladrillo', BR2);
  caja(35.1, 35.3, 13.4, 13.9, 32.5, 58.6, 'ladrillo', BR2);
  caja(46.68, 46.88, 13.4, 13.9, 32.5, 58.6, 'ladrillo', BR2);
  caja(39, 43, 13.4, 15.6, 42, 46, 'concreto', CON);
  for (let f = 0; f < 4; f++) {
    const y = 1.2 + f * 3.1;
    for (let i = 0; i < 4; i++) {
      const x = 36.1 + i * 2.75;
      ventana('fondo', x, x + 1.6, y, y + 1.4, 58.8, { vidrio: 0x5c777c, marco: DK, nx: 2 });
    }
    for (let i = 0; i < 6; i++) {
      const z = 35.5 + i * 3.8;
      ventana('izq', z, z + 1.7, y, y + 1.4, 35.1, { vidrio: 0x5c777c, marco: DK, nx: 2, saliente: 0.04 });
    }
  }

  // ---------- OBLIQUE BACK FACADE WINDOWS ----------
  const R = (k, o, y) => [9.9 + 25 * k + 0.152 * o, y, 36.2 - 3.85 * k + 0.988 * o];
  for (let f = 0; f < 5; f++) {
    const y = 1.3 + f * 3.15;
    for (let i = 0; i < 7; i++) {
      const k0 = 0.04 + i * 0.136, k1 = k0 + 0.09;
      const q = (a, b, c, d, o, m, col) => cuad(R(a, o, c), R(b, o, c), R(b, o, d), R(a, o, d), m, col);
      q(k0 - 0.004, k1 + 0.004, y - 0.1, y + 1.5, 0.03, 'metal', DK);
      q(k0, (k0 + k1) / 2 - 0.0015, y, y + 1.4, 0.06, 'vidrio', 0x5c777c);
      q((k0 + k1) / 2 + 0.0015, k1, y, y + 1.4, 0.06, 'vidrio', 0x5c777c);
    }
  }
}
