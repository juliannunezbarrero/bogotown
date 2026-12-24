export const medidas = { ancho: 51.9, fondo: 80.0, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x94664c, BRICK2 = 0x7d5444, WOOD = 0xa8743f, WOODD = 0x6b4128, DARK = 0x2c2623;
  const GLASS = 0x4b5a62, STONE = 0x8d857a, TRIM = 0x3a2a22;
  const TEJAS = [0xa35f48, 0x96543f, 0xab6a50, 0x8d4f3d];

  // ---- local frames: s runs along a facade, t goes inwards ----
  const mk = (ox, oz, ux, uz) => {
    const l = Math.sqrt(ux * ux + uz * uz), a = ux / l, b = uz / l;
    return (s, y, t) => [ox + a * s - b * t, y, oz + b * s + a * t];
  };
  const F = mk(19.4, 0, 26, 12.3);      // oblique street front, behind the hedge
  const E = mk(8.5, 21, 9.6, -4.5);     // entrance facade
  const W = mk(0, 0, 1, 0);             // axis-aligned

  const mix = (p, q, f) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f];

  const bx = (R, s0, s1, y0, y1, t0, t1, m, c) => {
    cuad(R(s0, y0, t0), R(s1, y0, t0), R(s1, y1, t0), R(s0, y1, t0), m, c);
    cuad(R(s1, y0, t0), R(s1, y0, t1), R(s1, y1, t1), R(s1, y1, t0), m, c);
    cuad(R(s1, y0, t1), R(s0, y0, t1), R(s0, y1, t1), R(s1, y1, t1), m, c);
    cuad(R(s0, y0, t1), R(s0, y0, t0), R(s0, y1, t0), R(s0, y1, t1), m, c);
    cuad(R(s0, y1, t0), R(s1, y1, t0), R(s1, y1, t1), R(s0, y1, t1), m, c);
  };

  // stepped clay-tile slope: e0,e1 eave edge; r0,r1 ridge edge
  const tejado = (e0, e1, r0, r1, rows, cols) => {
    cuad(e0, e1, r1, r0, 'liso', 0x7c4535);
    for (let i = 0; i < rows; i++) {
      const a0 = mix(e0, r0, i / rows), a1 = mix(e1, r1, i / rows);
      const b0 = mix(e0, r0, (i + 1) / rows), b1 = mix(e1, r1, (i + 1) / rows);
      a0[1] += 0.06; a1[1] += 0.06; b0[1] += 0.01; b1[1] += 0.01;
      for (let j = 0; j < cols; j++) {
        cuad(mix(a0, a1, j / cols), mix(a0, a1, (j + 1) / cols),
          mix(b0, b1, (j + 1) / cols), mix(b0, b1, j / cols),
          'liso', TEJAS[(i * 3 + j * 5 + ((i * j) % 3)) % 4]);
      }
    }
  };

  // gabled house; ax 's' = ridge along s, 't' = ridge along t
  const casa = (R, s0, s1, t0, t1, e, r, ax, rows, cols) => {
    bx(R, s0, s1, 0, e, t0, t1, 'ladrillo', BRICK);
    const q = ax === 's' ? (a, y, b) => R(a, y, b) : (a, y, b) => R(b, y, a);
    const a0 = ax === 's' ? s0 : t0, a1 = ax === 's' ? s1 : t1;
    const b0 = ax === 's' ? t0 : s0, b1 = ax === 's' ? t1 : s1;
    const m = (b0 + b1) / 2, k = (r - e) / (m - b0), ov = 0.38, og = 0.14, ye = e - k * ov;
    [a0, a1].forEach((a) => {
      cuad(q(a, e, m), q(a, e, b1), q(a, r, m), q(a, e, b0), 'ladrillo', BRICK);
    });
    tejado(q(a0 - og, ye, b0 - ov), q(a1 + og, ye, b0 - ov), q(a0 - og, r, m), q(a1 + og, r, m), rows, cols);
    tejado(q(a0 - og, ye, b1 + ov), q(a1 + og, ye, b1 + ov), q(a0 - og, r, m), q(a1 + og, r, m), rows, cols);
    // barge boards and eave gutters
    [a0 - og, a1 + og].forEach((a) => {
      [b0 - ov, b1 + ov].forEach((b) => {
        cuad(q(a, ye - 0.22, b), q(a, r - 0.26, m), q(a, r + 0.03, m), q(a, ye + 0.05, b), 'liso', TRIM);
      });
    });
    [b0 - ov, b1 + ov].forEach((b) => {
      cuad(q(a0 - og, ye - 0.14, b), q(a1 + og, ye - 0.14, b), q(a1 + og, ye + 0.05, b), q(a0 - og, ye + 0.05, b), 'metal', DARK);
    });
  };

  // cross gable facing the street with timber infill and dark frame
  const frontis = (R, a, b, tf, tw, e, pk, e0, k, ov, wood) => {
    const m = (a + b) / 2, to = tf - ov, sl = (pk - e) / (m - a), o = 0.25;
    bx(R, a, b, 0, e, tf, tw + 0.3, 'ladrillo', BRICK);
    cuad(R(m, e, tf), R(b, e, tf), R(m, pk, tf), R(a, e, tf), 'liso', wood);
    for (let s = a + 0.35; s < b - 0.2; s += 0.35) {
      const h = pk - Math.abs(s - m) * sl - 0.05;
      cuad(R(s, e, tf - 0.02), R(s + 0.04, e, tf - 0.02), R(s + 0.04, h, tf - 0.02), R(s, h, tf - 0.02), 'liso', WOODD);
    }
    const tv = (y) => tw + (y - e0) / k;
    const ya = e - sl * o;
    [[a - o, 1], [b + o, -1]].forEach(([x]) => {
      tejado(R(x, ya, to), R(x, ya, Math.max(tv(ya), to + 0.1)), R(m, pk, to), R(m, pk, tv(pk)), 7, 1);
      cuad(R(x, ya - 0.3, to - 0.02), R(m, pk - 0.36, to - 0.02), R(m, pk + 0.05, to - 0.02), R(x, ya + 0.06, to - 0.02), 'liso', DARK);
      cuad(R(x, ya - 0.3, to), R(x, ya - 0.3, tf + 0.1), R(x, ya + 0.05, tf + 0.1), R(x, ya + 0.05, to), 'liso', DARK);
    });
    cuad(R(a, e - 0.12, tf - 0.04), R(b, e - 0.12, tf - 0.04), R(b, e + 0.12, tf - 0.04), R(a, e + 0.12, tf - 0.04), 'liso', DARK);
  };

  // oblique glass window; side f / b / l / r of a frame
  const win = (R, side, a0, a1, y0, y1, p, nx) => {
    const q = (a, y, o) => side === 'f' ? R(a, y, p - o) : side === 'b' ? R(a, y, p + o)
      : side === 'l' ? R(p - o, y, a) : R(p + o, y, a);
    const r = (c0, c1, d0, d1, o, m, c) => cuad(q(c0, d0, o), q(c1, d0, o), q(c1, d1, o), q(c0, d1, o), m, c);
    r(a0 - 0.08, a1 + 0.08, y0 - 0.08, y1 + 0.08, 0.03, 'liso', TRIM);
    r(a0, a1, y0, y1, 0.06, 'vidrio', GLASS);
    for (let i = 1; i < nx; i++) {
      const c = a0 + (a1 - a0) * i / nx;
      r(c - 0.03, c + 0.03, y0, y1, 0.09, 'liso', TRIM);
    }
    cuad(q(a0 - 0.12, y0 - 0.08, 0), q(a1 + 0.12, y0 - 0.08, 0), q(a1 + 0.12, y0 - 0.08, 0.14), q(a0 - 0.12, y0 - 0.08, 0.14), 'ladrillo', BRICK2);
  };

  // ================= FRONT HOUSE (behind the hedge) =================
  casa(F, 7, 18, 3, 12.4, 3.0, 5.4, 's', 11, 7);
  casa(F, 18, 28.4, 3, 12.4, 3.35, 5.8, 's', 11, 7);
  casa(F, 28.4, 32.8, 8.5, 12.4, 2.9, 4.5, 's', 6, 3);
  frontis(F, 11, 15.4, 2.6, 3, 3.0, 5.3, 3.0, 2.4 / 4.7, 0.35, WOODD);
  frontis(F, 23.6, 28.0, 2.6, 3, 3.35, 5.7, 3.35, 2.45 / 4.7, 0.35, 0x7d4e30);
  win(F, 'f', 7.6, 10.4, 0.5, 2.4, 3, 3);
  win(F, 'f', 11.6, 14.8, 0.3, 2.5, 2.6, 4);
  win(F, 'f', 15.9, 17.6, 0.6, 2.4, 3, 2);
  win(F, 'f', 18.6, 20.6, 0.6, 2.5, 3, 2);
  win(F, 'f', 21.1, 23.1, 0.6, 2.5, 3, 2);
  win(F, 'f', 24.2, 27.4, 0.3, 2.6, 2.6, 4);
  win(F, 'r', 4.4, 7.4, 0.7, 2.5, 28.4, 3);
  win(F, 'r', 9.4, 11.4, 0.9, 2.3, 32.8, 2);
  win(F, 'f', 29.4, 31.4, 0.9, 2.3, 8.5, 2);
  for (let i = 0; i < 4; i++) win(F, 'b', 19 + i * 3.3, 20.8 + i * 3.3, 0.9, 2.3, 12.4, 2);

  // brick chimney with cap
  bx(F, 8.7, 9.8, 2.5, 6.9, 4.6, 5.6, 'ladrillo', 0x8a5a45);
  bx(F, 8.58, 9.92, 6.62, 6.9, 4.48, 5.72, 'ladrillo', BRICK2);
  bx(F, 8.8, 9.7, 6.9, 7.15, 4.7, 5.5, 'liso', DARK);
  bx(F, 8.55, 9.95, 7.15, 7.27, 4.45, 5.75, 'liso', 0x4a3a32);

  // black water tank on the ridge
  bx(F, 18.9, 20.1, 5.2, 5.82, 7.1, 8.3, 'ladrillo', BRICK2);
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
    const p = (g, r, y) => F(19.5 + Math.cos(g) * r, y, 7.7 + Math.sin(g) * r);
    cuad(p(a, 0.5, 5.8), p(b, 0.5, 5.8), p(b, 0.6, 6.5), p(a, 0.6, 6.5), 'liso', 0x1d1e20);
    cuad(p(a, 0.6, 6.5), p(b, 0.6, 6.5), p(b, 0.15, 6.68), p(a, 0.15, 6.68), 'liso', 0x292a2c);
  }

  // ================= GARAGE VOLUME =================
  const g = [[3.8, 9.4], [10, 9.4], [10, 15.2], [5.95, 15.2]];
  for (let i = 0; i < 4; i++) {
    const a = g[i], b = g[(i + 1) % 4];
    cuad(F(a[0], 0, a[1]), F(b[0], 0, b[1]), F(b[0], 3.1, b[1]), F(a[0], 3.1, a[1]), 'ladrillo', BRICK2);
    cuad(F(a[0], 2.92, a[1] - 0.03), F(b[0], 2.92, b[1] - 0.03), F(b[0], 3.12, b[1] - 0.03), F(a[0], 3.12, a[1] - 0.03), 'liso', 0xa39c90);
  }
  cuad(F(3.8, 3.1, 9.4), F(10, 3.1, 9.4), F(10, 3.1, 15.2), F(5.95, 3.1, 15.2), 'concreto', STONE);
  const g1 = F(5.95, 0, 15.2), g0 = F(3.8, 0, 9.4);
  const G = mk(g1[0], g1[2], g0[0] - g1[0], g0[2] - g1[2]);
  const gq = (a0, a1, y0, y1, o, c) => cuad(G(a0, y0, -o), G(a1, y0, -o), G(a1, y1, -o), G(a0, y1, -o), 'liso', c);
  gq(0.75, 5.05, 0, 2.62, 0.03, TRIM);
  gq(0.85, 4.95, 0.05, 2.52, 0.05, WOOD);
  for (let i = 1; i < 6; i++) gq(0.85 + i * 0.683 - 0.02, 0.85 + i * 0.683 + 0.02, 0.05, 2.52, 0.07, WOODD);
  for (let i = 1; i < 4; i++) gq(0.85, 4.95, 0.05 + i * 0.617 - 0.015, 0.05 + i * 0.617 + 0.015, 0.07, WOODD);
  // barred window beside the garage
  win(F, 'f', 4.7, 6.2, 1.1, 2.2, 9.4, 1);
  for (let i = 0; i <= 6; i++) {
    const s = 4.7 + i * 0.25;
    cuad(F(s - 0.02, 1.05, 9.28), F(s + 0.02, 1.05, 9.28), F(s + 0.02, 2.25, 9.28), F(s - 0.02, 2.25, 9.28), 'metal', 0x5a3325);
  }

  // ================= ENTRANCE WING =================
  casa(E, 0.5, 10.6, 0.8, 8, 3.8, 6.8, 's', 13, 7);
  bx(E, 0.5, 3.7, 0, 3.62, 0.45, 0.9, 'ladrillo', BRICK);
  frontis(E, 5.75, 10.35, 0.3, 0.8, 3.8, 5.9, 3.8, 3.0 / 3.6, 0.2, WOOD);
  // timber upper band with window
  const ep = (a0, a1, y0, y1, t, m, c) => cuad(E(a0, y0, t), E(a1, y0, t), E(a1, y1, t), E(a0, y1, t), m, c);
  ep(5.75, 10.35, 2.7, 3.7, 0.27, 'liso', WOOD);
  for (let i = 0; i < 19; i++) ep(5.8 + i * 0.245, 5.83 + i * 0.245, 2.7, 3.7, 0.255, 'liso', 0x80552c);
  ep(5.75, 10.35, 2.62, 2.72, 0.24, 'liso', TRIM);
  win(E, 'f', 7.4, 8.7, 2.85, 3.62, 0.25, 2);
  // recessed timber door with side lights and transom
  ep(3.7, 5.75, 0.45, 3.6, 0.77, 'liso', TRIM);
  ep(3.85, 4.2, 0.5, 2.6, 0.73, 'vidrio', GLASS);
  ep(5.25, 5.6, 0.5, 2.6, 0.73, 'vidrio', GLASS);
  ep(3.85, 5.6, 2.75, 3.25, 0.73, 'vidrio', GLASS);
  ep(4.28, 5.17, 0.45, 2.6, 0.72, 'liso', 0x7a4d2c);
  for (let i = 1; i < 6; i++) ep(4.28 + i * 0.148 - 0.012, 4.28 + i * 0.148 + 0.012, 0.5, 2.55, 0.7, 'liso', 0x3f2818);
  ep(4.28, 5.17, 1.45, 1.53, 0.69, 'liso', 0x3f2818);
  ep(5.02, 5.08, 1.2, 1.42, 0.66, 'metal', 0xb0a080);
  // entrance steps
  bx(E, 3.0, 5.75, 0, 0.45, 0.1, 0.85, 'ladrillo', 0x6e4238);
  bx(E, 2.8, 5.75, 0, 0.3, -0.2, 0.3, 'ladrillo', 0x754739);
  bx(E, 2.6, 5.75, 0, 0.15, -0.5, 0.1, 'ladrillo', 0x6e4238);
  // planter with flowering climbers against the wall
  bx(E, 0.5, 2.75, 0, 0.65, 0.05, 0.46, 'ladrillo', BRICK2);
  const FL = [0x3f5a2c, 0xa8328c, 0x4d6a30, 0xc8503a, 0x36502a, 0xb03a98];
  for (let i = 0; i < 7; i++) {
    const h = 1.1 + ((i * 5) % 4) * 0.25;
    bx(E, 0.55 + i * 0.31, 0.86 + i * 0.31, 0.62, h, 0.12, 0.46, 'liso', FL[(i * 2) % 6 === 2 ? 2 : (i % 2 ? 4 : 0)]);
    bx(E, 0.6 + i * 0.31, 0.8 + i * 0.31, h - 0.3, h + 0.1, 0.08, 0.46, 'liso', FL[i < 4 ? 1 : 3]);
  }
  win(E, 'l', 2.6, 4.2, 1.0, 2.4, 0.5, 2);
  win(E, 'l', 5.2, 6.8, 1.0, 2.4, 0.5, 2);

  // ================= LINK between front house and spine =================
  caja(19.8, 28.4, 0, 3.0, 17.5, 26.3, 'ladrillo', BRICK);
  techo(19.8, 28.4, 17.5, 26.3, 3.02, 'concreto', STONE);
  ventana('der', 20.2, 22.4, 0.7, 2.4, 28.4, { vidrio: GLASS, marco: TRIM, nx: 2 });
  ventana('der', 23.4, 25.6, 0.7, 2.4, 28.4, { vidrio: GLASS, marco: TRIM, nx: 2 });

  // ================= LONG SPINE =================
  casa(W, 8.2, 25.9, 26.3, 46, 3.5, 7.0, 't', 14, 5);
  casa(W, 5.8, 23.8, 46, 65.5, 3.7, 7.4, 't', 14, 5);
  casa(W, 4.7, 11.8, 65.5, 73, 3.2, 5.6, 't', 8, 3);
  const op = { vidrio: GLASS, marco: TRIM, nx: 2 };
  for (let i = 0; i < 4; i++) ventana('izq', 30 + i * 4, 32 + i * 4, 0.9, 2.5, 8.2, op);
  for (let i = 0; i < 5; i++) ventana('izq', 47.4 + i * 3.7, 49.4 + i * 3.7, 0.9, 2.6, 5.8, op);
  for (let i = 0; i < 2; i++) ventana('izq', 66.6 + i * 3.3, 68.4 + i * 3.3, 0.9, 2.4, 4.7, op);
  for (let i = 0; i < 2; i++) ventana('der', 39.5 + i * 3.2, 41.5 + i * 3.2, 0.9, 2.5, 25.9, op);
  for (let i = 0; i < 2; i++) ventana('fondo', 5.7 + i * 3, 7.6 + i * 3, 0.9, 2.4, 73, op);
  for (let i = 0; i < 3; i++) ventana('fondo', 13 + i * 3.6, 15 + i * 3.6, 0.9, 2.6, 65.5, op);
  ventana('fondo', 13.8, 15.8, 4.3, 5.6, 65.5, op);
  caja(15.4, 16.5, 4, 8.0, 36, 37, 'ladrillo', 0x8a5a45);
  caja(15.28, 16.62, 7.7, 7.9, 35.88, 37.12, 'ladrillo', BRICK2);

  // ================= SECOND WING =================
  casa(F, 18.5, 39.6, 24.8, 31.9, 3.4, 6.0, 's', 9, 7);
  bx(F, 36, 41, 0, 2.9, 31.8, 34, 'ladrillo', BRICK2);
  for (let i = 0; i < 4; i++) win(F, 'f', 25.2 + i * 3.6, 27.2 + i * 3.6, 0.8, 2.5, 24.8, 2);
  for (let i = 0; i < 2; i++) win(F, 'b', 29 + i * 3.2, 31 + i * 3.2, 0.8, 2.4, 31.9, 2);
  win(F, 'r', 25.8, 27.8, 0.8, 2.5, 39.6, 2);
  win(F, 'r', 28.8, 30.8, 0.8, 2.5, 39.6, 2);
  win(F, 'r', 27.6, 29.1, 3.6, 4.7, 39.6, 2);

  // ================= THIRD WING (two storeys) =================
  casa(F, 24.5, 44.8, 44.7, 57.1, 5.0, 8.15, 's', 13, 7);
  for (let j = 0; j < 2; j++) {
    const y = 0.8 + j * 2.4;
    for (let i = 0; i < 4; i++) win(F, 'f', 30 + i * 3.7, 32 + i * 3.7, y, y + 1.45, 44.7, 2);
    for (let i = 0; i < 3; i++) win(F, 'b', 34.4 + i * 3.5, 36.4 + i * 3.5, y, y + 1.45, 57.1, 2);
    for (let i = 0; i < 3; i++) win(F, 'r', 46 + i * 3.6, 48 + i * 3.6, y, y + 1.45, 44.8, 2);
  }

  // ================= PERIMETER HEDGE on its low brick wall =================
  const ho = [[7, 7], [4.8, 4.8], [2.9, 1.7], [4, 0.2], [27.3, 0.2], [29.2, 1.5], [32.8, 8.3]];
  const hi = [[7.5, 6], [5.6, 3.9], [4.1, 2], [4.6, 1.3], [26.8, 1.3], [28.2, 2.1], [31.7, 8.3]];
  const HC = [0x4a4429, 0x564a2d, 0x3e3f25, 0x5c4a30, 0x47482a];
  const yb = 0.6, yh = 3.1;
  for (let i = 0; i < 6; i++) {
    const a = ho[i], b = ho[i + 1], c = hi[i], d = hi[i + 1];
    cuad(F(a[0], 0, a[1]), F(b[0], 0, b[1]), F(b[0], yb, b[1]), F(a[0], yb, a[1]), 'ladrillo', 0x6f4a3e);
    cuad(F(c[0], 0, c[1]), F(d[0], 0, d[1]), F(d[0], yh, d[1]), F(c[0], yh, c[1]), 'concreto', HC[2]);
    const len = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]));
    const n = Math.max(2, Math.round(len / 0.8));
    for (let k = 0; k < n; k++) {
      const p0 = F(a[0], 0, a[1]), p1 = F(b[0], 0, b[1]), q0 = F(c[0], 0, c[1]), q1 = F(d[0], 0, d[1]);
      const u = mix(p0, p1, k / n), v = mix(p0, p1, (k + 1) / n);
      const w = mix(q0, q1, k / n), z = mix(q0, q1, (k + 1) / n);
      for (let j = 0; j < 4; j++) {
        const y0 = yb + (yh - yb) * j / 4, y1 = yb + (yh - yb) * (j + 1) / 4;
        cuad([u[0], y0, u[2]], [v[0], y0, v[2]], [v[0], y1, v[2]], [u[0], y1, u[2]],
          'concreto', j === 3 && k % 3 !== 1 ? 0x6e5733 : HC[(k * 3 + j * 7 + i + ((k * j) % 4)) % 5]);
      }
      cuad([u[0], yh, u[2]], [v[0], yh, v[2]], [z[0], yh, z[2]], [w[0], yh, w[2]],
        'concreto', k % 2 ? 0x75603a : 0x675a34);
    }
  }
  [[ho[0], hi[0]], [ho[6], hi[6]]].forEach(([a, b]) => {
    cuad(F(a[0], 0, a[1]), F(b[0], 0, b[1]), F(b[0], yh, b[1]), F(a[0], yh, a[1]), 'concreto', HC[0]);
  });
}
