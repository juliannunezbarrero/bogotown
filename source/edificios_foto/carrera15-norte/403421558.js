export const medidas = { ancho: 20.4, fondo: 24.7, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, HOLE = 0x3b3f42, CON = 0xa39c90, SOF = 0xd3c9b8, DARK = 0x35332f, FR = 0x2f2e2c;
  const X0 = 0.1, X1 = 20.3, Z1 = 24.6, YS = 5.0, YT = 11.4;
  const flat = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- lower volumes (double-height, set back under the overhang) ----------
  caja(1.3, 3.8, 0, 5.05, 7.2, Z1, 'concreto', CON);
  caja(3.8, X1, 0, 2.85, 3.5, Z1, 'concreto', CON);
  caja(3.8, X1, 2.85, 5.05, 5.0, Z1, 'concreto', 0x6b655d);
  caja(19.95, X1, 0, 5.05, 0.7, 5.0, 'concreto', CON);

  // ---------- upper white box ----------
  caja(0.4, X1, YS, 11.0, 0.35, Z1, 'liso', W);
  flat(X0, X1, 0, Z1, YS, SOF);
  const bands = [[YS, 6.4], [7.8, 8.95], [10.1, YT]];
  for (const [b0, b1] of bands) {
    caja(X0, X1, b0, b1, 0, 0.35, 'liso', W);
    caja(X0, 0.4, b0, b1, 0.35, Z1, 'liso', W);
    if (b0 > YS) {
      flat(X0, X1, 0, 0.35, b0, 0xc9cacc);
      flat(X0, 0.4, 0.35, Z1, b0, 0xc9cacc);
    }
  }
  const gaps = [[6.4, 7.8], [8.95, 10.1]];
  const wins = [[1.5, 6.9, 4], [7.4, 11.9, 4], [12.4, 17.4, 4], [17.8, 19.5, 2]];
  const GL = 0x46525a, GD = 0x3a4247, GC = 0xaeab98;
  gaps.forEach(([g0, g1], f) => {
    // front piers
    caja(X0, 1.5, g0, g1, 0, 0.35, 'liso', W);
    caja(6.9, 7.4, g0, g1, 0, 0.35, 'liso', W);
    caja(11.9, 12.4, g0, g1, 0, 0.35, 'liso', W);
    caja(17.4, 17.8, g0, g1, 0, 0.35, 'liso', W);
    caja(19.5, X1, g0, g1, 0, 0.35, 'liso', W);
    wins.forEach(([a, b, n]) =>
      ventana('frente', a, b, g0, g1, 0.35, { vidrio: GL, marco: FR, nx: n, ny: 1 }));
    // left ribbon
    caja(X0, 0.4, g0, g1, 0.35, 2.5, 'liso', W);
    caja(X0, 0.4, g0, g1, 23.6, Z1, 'liso', W);
    const n = 6, s = (23.6 - 2.5) / n;
    for (let i = 0; i < n; i++) {
      const cur = f === 0 ? (i === 0 || i === 1 || i === 3) : (i === 4);
      ventana('izq', 2.5 + i * s, 2.5 + (i + 1) * s, g0, g1, 0.4,
        { vidrio: cur ? GC : GD, marco: FR, nx: 3, ny: 1 });
    }
    // back windows
    for (let i = 0; i < 5; i++)
      ventana('fondo', 1.6 + i * 3.7, 4.1 + i * 3.7, g0, g1, Z1 - 0.0,
        { vidrio: GD, marco: FR, nx: 3, ny: 1, saliente: 0.05 });
  });

  // ---------- perforated leaf / branch pattern ----------
  const h = (i, j, k) => {
    const v = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const perf = (cara, a0, a1, y0, y1, seed) => {
    const nx = Math.max(1, Math.round((a1 - a0) / 0.52));
    const ny = Math.max(1, Math.round((y1 - y0) / 0.4));
    const da = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    const P = (i, j) => [
      a0 + i * da + (i > 0 && i < nx ? (h(i, j, seed) - 0.5) * 0.75 * da : 0),
      y0 + j * dy + (j > 0 && j < ny ? (h(i, j, seed + 9) - 0.5) * 0.7 * dy : 0)
    ];
    const put = (pts, k) => {
      let ca = 0, cy = 0;
      for (const p of pts) { ca += p[0] / pts.length; cy += p[1] / pts.length; }
      const q = pts.map(p => {
        const a = ca + (p[0] - ca) * k, y = cy + (p[1] - cy) * k;
        return cara === 'frente' ? [a, y, -0.02] : [X0 - 0.02, y, a];
      });
      if (q.length === 3)
        q.push([0, 1, 2].map(c => (q[2][c] + q[0][c]) / 2));
      cuad(q[0], q[1], q[2], q[3], 'liso', HOLE);
    };
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const r = h(i, j, seed + 21);
      if (r < 0.12) continue;
      const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1);
      if (r < 0.36) { put([a, b, c], 0.7); put([a, c, d], 0.7); }
      else if (r < 0.6) { put([a, b, d], 0.7); put([b, c, d], 0.7); }
      else put([a, b, c, d], 0.76);
    }
  };
  perf('frente', 0.5, 19.9, 5.12, 6.3, 1);
  perf('frente', 0.5, 19.9, 7.9, 8.85, 2);
  perf('frente', 0.5, 19.9, 10.2, 11.28, 3);
  perf('frente', 0.55, 1.42, 6.3, 7.9, 4);
  perf('frente', 0.55, 1.42, 8.85, 10.2, 5);
  perf('izq', 0.5, 24.2, 5.12, 6.3, 6);
  perf('izq', 0.5, 24.2, 7.9, 8.85, 7);
  perf('izq', 0.5, 24.2, 10.2, 11.28, 8);
  perf('izq', 0.6, 2.4, 6.3, 7.9, 10);
  perf('izq', 0.6, 2.4, 8.85, 10.2, 11);

  // ---------- roof ----------
  techo(0.4, X1, 0.35, Z1, 11.02, 'concreto', 0x8d8a84);
  caja(X1 - 0.2, X1, 11.0, YT, 0.35, Z1, 'liso', W);
  caja(0.4, X1 - 0.2, 11.0, YT, Z1 - 0.2, Z1, 'liso', W);
  const rx0 = 1.6, rx1 = 18.8, rz0 = 5, rzm = 12.5, rz1 = 20, ry = 11.0, rp = 12.65;
  cuad([rx0, ry, rz0], [rx1, ry, rz0], [rx1, rp, rzm], [rx0, rp, rzm], 'metal', 0xb4b5b3);
  cuad([rx0, rp, rzm], [rx1, rp, rzm], [rx1, ry, rz1], [rx0, ry, rz1], 'metal', 0xa8a9a7);
  for (const x of [rx0, rx1])
    cuad([x, ry, rz0], [x, rp, rzm], [x, ry, rz1], [x, ry, rzm], 'liso', 0xd6d3ca);

  // ---------- columns ----------
  for (const x of [1.6, 6.3, 8.65, 13.35, 18.05])
    caja(x - 0.22, x + 0.22, 0, YS, 0.7, 1.4, 'concreto', 0xb0a99c);
  for (const z of [7.2, 12.8, 18.4, 23.9])
    caja(0.9, 1.3, 0, YS, z, z + 0.6, 'concreto', 0xb0a99c);
  // yellow vertical sign on the last free column
  caja(17.9, 18.2, 1.7, 3.5, 0.62, 0.7, 'liso', 0xe0a020);

  // ---------- open stair at the left corner ----------
  const N = 14, rise = 2.85 / N, zs = 2.4, run = 0.3;
  for (let i = 0; i < N; i++)
    caja(1.45, 3.8, 0, rise * (i + 1), zs + i * run, zs + (i + 1) * run, 'concreto', i % 2 ? 0xa9a59c : 0xb3afa6);
  caja(1.3, 3.8, 0, 2.85, 6.6, 7.2, 'concreto', CON);
  for (const x of [1.3, 1.45])
    cuad([x, 0, zs], [x, 0, 6.6], [x, 3.1, 6.6], [x, 0.4, zs], 'concreto', CON);
  cuad([1.3, 0.4, zs], [1.45, 0.4, zs], [1.45, 3.1, 6.6], [1.3, 3.1, 6.6], 'concreto', 0xb5afa3);
  cuad([1.3, 0, zs], [1.45, 0, zs], [1.45, 0.4, zs], [1.3, 0.4, zs], 'concreto', CON);
  for (const x of [1.38, 3.72]) {
    for (let i = 0; i <= 4; i++) {
      const z = zs + 0.05 + i * 1.02, y = 0.4 + (z - zs) * 2.7 / 4.2;
      caja(x - 0.02, x + 0.02, y - 0.45, y + 0.65, z - 0.02, z + 0.02, 'metal', DARK);
    }
    for (const o of [0.3, 0.62])
      cuad([x, 0.4 + o, zs], [x, 3.1 + o, 6.6], [x, 3.16 + o, 6.6], [x, 0.46 + o, zs], 'metal', DARK);
  }
  baranda('izq', 6.6, 7.2, 2.85, 1.34, { alto: 0.95, color: DARK, cada: 0.2 });
  ventana('frente', 1.7, 3.5, 2.87, 4.9, 7.2, { vidrio: 0x2f3638, marco: DARK, nx: 2, ny: 1 });

  // ---------- mezzanine: dark glazing behind a walkway ----------
  for (let i = 0; i < 7; i++) {
    const a = 3.9 + i * 2.29;
    ventana('frente', a, a + 2.24, 2.95, 4.85, 5.0, { vidrio: 0x2d3436, marco: 0x4a443c, nx: 2, ny: 1 });
  }
  baranda('frente', 3.85, 19.95, 2.85, 3.56, { alto: 0.95, color: DARK, cada: 0.22 });
  baranda('izq', 3.56, 5.0, 2.85, 3.85, { alto: 0.95, color: DARK, cada: 0.22 });
  aviso('frente', 6.5, 7.6, 4.4, 4.8, 4.9, 'Rua', { fondo: 0xe08a1e, tinta: 0x2a1a10 });
  caja(6.5, 7.6, 4.4, 4.8, 4.92, 5.0, 'liso', 0xe08a1e);

  // ---------- shopfronts ----------
  const p = 3.5;
  const signBox = (a, b, y0, y1, d, col) => {
    caja(a, b, y0, y1, p - d, p, 'liso', col);
    flat(a, b, p - d, p, y0, col);
  };
  // 1. Henry's
  signBox(3.85, 7.05, 2.1, 2.95, 0.6, 0xe4e4e2);
  aviso('frente', 3.95, 5.45, 2.18, 2.88, p - 0.62, "Henry's", { fondo: 0xe4e4e2, tinta: 0x1c1c1c });
  aviso('frente', 5.5, 7.0, 2.3, 2.8, p - 0.62, 'Productos Centroamericanos', { fondo: 0xe4e4e2, tinta: 0x2b3566 });
  aviso('frente', 4.2, 6.1, 1.82, 2.08, p - 0.03, 'HORMIGAS', { fondo: 0x2a1c4c, tinta: 0xa98be8 });
  ventana('frente', 4.0, 6.2, 0.1, 1.82, p, { vidrio: 0x2f8f3c, marco: 0x3a3a3a, nx: 2, ny: 1 });
  pano('frente', 4.1, 6.1, 0.16, 0.5, p - 0.07, 'liso', 0xb9694a);
  ventana('frente', 6.3, 7.0, 0.02, 2.08, p, { vidrio: 0x7fb3b5, marco: 0x4f9599 });
  // 2. Centro Copias Color
  signBox(7.12, 9.15, 2.3, 2.9, 0.2, 0xdedbd2);
  aviso('frente', 7.15, 9.12, 2.33, 2.87, p - 0.22, 'CENTRO COPIAS COLOR', { fondo: 0xdedbd2, tinta: 0xb5272b });
  aviso('frente', 7.15, 8.4, 1.95, 2.27, p - 0.03, 'FOTOCOPIAS', { fondo: 0x3a1712, tinta: 0xf2c52c });
  ventana('frente', 7.15, 8.35, 0.1, 1.93, p, { vidrio: 0x4a3432, marco: 0x5c2420, nx: 2, ny: 2 });
  ventana('frente', 8.42, 9.1, 0.02, 2.25, p, { vidrio: 0x2f3334, marco: 0x77716a });
  // 3. orange café
  caja(9.2, 11.55, 0, 2.85, p - 0.08, p, 'liso', 0xc98548);
  signBox(9.2, 11.55, 2.25, 2.85, 0.2, 0xd08a4a);
  ventana('frente', 9.4, 10.3, 0.02, 2.2, p - 0.08, { vidrio: 0x30302e, marco: 0x8a5226 });
  ventana('frente', 10.4, 11.4, 0.4, 2.2, p - 0.08, { vidrio: 0x9db0a6, marco: 0x8a5226 });
  // 4. pink shop with lattice grille
  signBox(11.6, 13.45, 2.25, 2.85, 0.2, 0xd99aa4);
  ventana('frente', 11.7, 13.35, 0.05, 2.22, p, { vidrio: 0x8b6a72, marco: 0xe3d3d3, nx: 2 });
  for (let i = 0; i < 6; i++) {
    const a = 11.75 + i * 0.2, z = p - 0.07;
    cuad([a, 0.1, z], [a + 0.035, 0.1, z], [a + 0.555, 2.18, z], [a + 0.52, 2.18, z], 'metal', 0xeadfe0);
    cuad([a + 0.52, 0.1, z], [a + 0.555, 0.1, z], [a + 0.035, 2.18, z], [a, 2.18, z], 'metal', 0xeadfe0);
  }
  // 5. Abrisham
  signBox(13.5, 15.65, 2.2, 2.85, 0.25, 0x1f2c66);
  aviso('frente', 13.55, 15.6, 2.24, 2.81, p - 0.27, 'Abrisham', { fondo: 0x1f2c66, tinta: 0xf2f2f2 });
  ventana('frente', 13.6, 14.8, 0.4, 2.15, p, { vidrio: 0x9aa9a6, marco: 0xe0ddd5, nx: 2 });
  ventana('frente', 14.87, 15.55, 0.02, 2.15, p, { vidrio: 0x4b5557, marco: 0xe0ddd5 });
  // 6. bright blue shop
  signBox(15.7, 17.75, 2.2, 2.85, 0.25, 0x1f4fb8);
  pano('frente', 15.9, 16.5, 2.35, 2.7, p - 0.27, 'liso', 0xf0f3f8);
  ventana('frente', 15.8, 16.9, 0.3, 2.15, p, { vidrio: 0x8fa3ad, marco: 0xd7d9da, nx: 2 });
  ventana('frente', 16.97, 17.65, 0.02, 2.15, p, { vidrio: 0x3f494d, marco: 0xd7d9da });
  // 7. yellow shop
  signBox(17.8, 19.9, 2.2, 2.85, 0.25, 0xe2c12f);
  pano('frente', 18.0, 19.7, 2.42, 2.62, p - 0.27, 'liso', 0x3a3520);
  ventana('frente', 17.9, 19.0, 0.02, 2.15, p, { vidrio: 0x3a3a34, marco: 0x8d8468, nx: 2 });
  ventana('frente', 19.07, 19.85, 0.3, 2.15, p, { vidrio: 0x6f6a55, marco: 0x8d8468 });

  // ---------- left side, ground floor ----------
  [[8.1, 12.5], [13.7, 18.1], [19.3, 23.6]].forEach(([a, b], k) => {
    ventana('izq', a, b, 0.1, 2.35, 1.3, { vidrio: k === 1 ? 0x59605c : 0x39413f, marco: DARK, nx: 4, ny: k < 2 ? 2 : 1 });
    caja(1.05, 1.3, 2.4, 2.95, a, b, 'liso', k === 0 ? 0x2b2b2b : k === 1 ? 0x7a2a26 : 0x4c4a46);
    ventana('izq', a, b, 3.1, 4.7, 1.3, { vidrio: 0x2f3739, marco: DARK, nx: 4, ny: 1 });
  });

  // ---------- back, ground floor ----------
  for (let i = 0; i < 5; i++)
    ventana('fondo', 2.0 + i * 3.6, 4.0 + i * 3.6, 3.1, 4.5, Z1, { vidrio: GD, marco: FR, nx: 2, saliente: 0.05 });
  pano('fondo', 9.0, 11.4, 0, 2.4, Z1 + 0.03, 'metal', 0x6d7072);
  pano('fondo', 3.0, 4.0, 0, 2.2, Z1 + 0.03, 'metal', 0x55585a);
}
