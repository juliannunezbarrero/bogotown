export const medidas = { ancho: 29.0, fondo: 36.1, alto: 11.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xe8dfcf, CREMA = 0xe2d4b6, MADERA = 0x55382a, OSCURO = 0x3a2820;
  const TEJAS = [0xb86f50, 0xa85d42, 0xc27e5e, 0xb0664a, 0x9c563f];
  const VID = 0x2c3338;
  const R = x => 7.8 - 0.38 * Math.abs(x - 20);
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const up = (p, d) => [p[0], p[1] + d, p[2]];

  // Clay tile slope: low edge A-B, high edge C-D (C above A), n ridged courses
  function teja(A, B, C, D, n, h) {
    cuad(up(A, -0.05), up(B, -0.05), up(D, -0.05), up(C, -0.05), 'liso', MADERA);
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n, tm = (i + 0.5) / n;
      const a = mix(A, B, t0), b = mix(A, B, t1), m = up(mix(A, B, tm), h);
      const c = mix(C, D, t0), d = mix(C, D, t1), k = up(mix(C, D, tm), h);
      const col = TEJAS[(i * 3 + (i % 4)) % 5];
      cuad(a, m, k, c, 'liso', col);
      cuad(m, b, d, k, 'liso', TEJAS[(i * 3 + 1 + (i % 4)) % 5]);
    }
    cuad(up(A, -0.06), up(B, -0.06), up(B, 0.03), up(A, 0.03), 'liso', 0x8d4d38);
  }

  function columna(x, z, y1) {
    const r = 0.17, n = 8;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const xa = x + r * Math.cos(a), za = z + r * Math.sin(a);
      const xb = x + r * Math.cos(b), zb = z + r * Math.sin(b);
      cuad([xa, 0, za], [xb, 0, zb], [xb, y1, zb], [xa, y1, za], 'liso', CREMA);
    }
    caja(x - 0.24, x + 0.24, 0, 0.2, z - 0.24, z + 0.24, 'concreto', 0xcbbb9b);
    caja(x - 0.25, x + 0.25, y1 - 0.22, y1, z - 0.25, z + 0.25, 'liso', 0xd8c7a3);
  }

  // Disc sector on a front-facing plane
  function disco(cx, cy, r, z, a0, a1, n, mat, col) {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n, m = (a + b) / 2;
      cuad([cx, cy, z], [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
        [cx + r * Math.cos(m), cy + r * Math.sin(m), z],
        [cx + r * Math.cos(b), cy + r * Math.sin(b), z], mat, col);
    }
  }

  // ===== NAVE =====
  caja(13.05, 27.1, 0, 5.1, 4.9, 32, 'concreto', MURO);
  caja(13.05, 18.4, 0, 5.1, 3.8, 4.9, 'concreto', MURO);
  caja(21.6, 23.9, 0, 5.1, 3.8, 4.9, 'concreto', MURO);
  // front gable: projecting sides, recessed centre
  cuad([13.05, 5.05, 3.8], [18.4, 5.05, 3.8], [18.4, R(18.4) - 0.04, 3.8], [13.05, R(13.05) - 0.04, 3.8], 'concreto', MURO);
  cuad([21.6, 5.05, 3.8], [23.9, 5.05, 3.8], [23.9, R(23.9) - 0.04, 3.8], [21.6, R(21.6) - 0.04, 3.8], 'concreto', MURO);
  pano('der', 3.8, 4.9, 5.05, R(18.4) - 0.04, 18.4, 'concreto', MURO);
  pano('izq', 3.8, 4.9, 5.05, R(21.6) - 0.04, 21.6, 'concreto', MURO);
  pano('frente', 18.4, 21.6, 0, 5.1, 4.88, 'concreto', CREMA);
  cuad([18.4, 5.05, 4.88], [20, 5.05, 4.88], [20, R(20) - 0.04, 4.88], [18.4, R(18.4) - 0.04, 4.88], 'concreto', CREMA);
  cuad([20, 5.05, 4.88], [21.6, 5.05, 4.88], [21.6, R(21.6) - 0.04, 4.88], [20, R(20) - 0.04, 4.88], 'concreto', CREMA);
  // back gable and gable end behind the tower
  cuad([13.05, 5.05, 32], [20, 5.05, 32], [20, R(20) - 0.04, 32], [13.05, R(13.05) - 0.04, 32], 'concreto', MURO);
  cuad([20, 5.05, 32], [27.1, 5.05, 32], [27.1, R(27.1) - 0.04, 32], [20, R(20) - 0.04, 32], 'concreto', MURO);
  cuad([23.8, 5.05, 6.4], [27.1, 5.05, 6.4], [27.1, R(27.1) - 0.04, 6.4], [23.8, R(23.8) - 0.04, 6.4], 'concreto', MURO);

  // main roof
  teja([12.75, R(12.75), 3.3], [12.75, R(12.75), 32.4], [20, 7.8, 3.3], [20, 7.8, 32.4], 72, 0.09);
  teja([23.85, R(23.85), 3.3], [23.85, R(23.85), 6.3], [20, 7.8, 3.3], [20, 7.8, 6.3], 8, 0.09);
  teja([27.4, R(27.4), 6.3], [27.4, R(27.4), 32.4], [20, 7.8, 6.3], [20, 7.8, 32.4], 64, 0.09);
  caja(19.86, 20.14, 7.72, 7.94, 3.28, 32.42, 'liso', 0xa85d42);
  // verge boards
  for (const z of [3.29, 32.41]) {
    const xr = z < 10 ? 23.85 : 27.4;
    cuad([12.75, R(12.75) - 0.14, z], [20, 7.66, z], [20, 7.88, z], [12.75, R(12.75) + 0.08, z], 'liso', 0x9c563f);
    cuad([20, 7.66, z], [xr, R(xr) - 0.14, z], [xr, R(xr) + 0.08, z], [20, 7.88, z], 'liso', 0x9c563f);
  }
  // purlin ends under the front verge
  for (let i = 0; i < 18; i++) {
    const x = 13.2 + i * 0.62;
    if (x > 23.7) break;
    const zf = (x > 18.35 && x < 21.6) ? 4.9 : 3.85;
    caja(x - 0.05, x + 0.05, R(x) - 0.24, R(x) - 0.05, 3.34, zf, 'liso', 0x7a4431);
  }
  // rafter ends on side eaves
  for (let z = 4.2; z < 32; z += 0.9) {
    caja(12.8, 13.1, 4.9, 5.05, z, z + 0.1, 'liso', MADERA);
    if (z > 7) caja(27.05, 27.36, 4.86, 5.0, z, z + 0.1, 'liso', MADERA);
  }

  // rose window with lattice
  disco(20, 5.78, 0.68, 4.85, 0, Math.PI * 2, 14, 'liso', 0x8b7452);
  disco(20, 5.78, 0.59, 4.82, 0, Math.PI * 2, 14, 'vidrio', 0x4a4438);
  for (let i = -2; i <= 2; i++) {
    const o = i * 0.2, l = Math.sqrt(0.6 * 0.6 - o * o);
    caja(20 + o - 0.018, 20 + o + 0.018, 5.78 - l, 5.78 + l, 4.78, 4.84, 'liso', 0xa58c62);
    caja(20 - l, 20 + l, 5.78 + o - 0.018, 5.78 + o + 0.018, 4.78, 4.84, 'liso', 0xa58c62);
  }

  // arched timber entrance
  pano('frente', 18.6, 21.4, 0, 1.8, 4.84, 'liso', MADERA);
  disco(20, 1.8, 1.4, 4.84, 0, Math.PI, 12, 'liso', MADERA);
  disco(20, 1.8, 1.17, 4.8, 0, Math.PI, 12, 'vidrio', VID);
  ventana('frente', 18.83, 21.17, 0.05, 1.8, 4.82, { vidrio: VID, marco: OSCURO, nx: 4, ny: 1 });
  // open door leaves
  caja(18.42, 18.5, 0, 2.6, 3.85, 4.86, 'liso', 0x4b2f22);
  caja(21.5, 21.58, 0, 2.6, 3.85, 4.86, 'liso', 0x4b2f22);
  // glazed notice boards under the porch
  ventana('frente', 15.7, 17.1, 0.95, 2.35, 3.8, { vidrio: 0x59605c, marco: 0x6b4630, grosor: 0.1, nx: 2, ny: 1 });
  ventana('frente', 22.2, 23.4, 0.95, 2.35, 3.8, { vidrio: 0x59605c, marco: 0x6b4630, grosor: 0.1, nx: 2, ny: 1 });

  // ===== PORCH =====
  teja([13.9, 3.1, 0.3], [24.5, 3.1, 0.3], [13.9, 4.5, 3.8], [24.5, 4.5, 3.8], 42, 0.1);
  teja([18.4, 4.5, 3.8], [21.6, 4.5, 3.8], [18.4, 4.94, 4.9], [21.6, 4.94, 4.9], 13, 0.1);
  caja(14.0, 24.4, 2.82, 3.08, 0.62, 0.86, 'liso', OSCURO);
  for (let i = 0; i <= 17; i++) {
    const x = 14.05 + i * 0.6;
    cuad([x, 2.95, 0.36], [x, 4.33, 3.8], [x, 4.47, 3.8], [x, 3.09, 0.36], 'liso', MADERA);
  }
  for (const x of [13.98, 24.42]) {
    cuad([x, 2.9, 0.33], [x, 4.3, 3.8], [x, 4.52, 3.8], [x, 3.12, 0.33], 'liso', MADERA);
    caja(x - 0.05, x + 0.05, 2.82, 3.02, 0.62, 3.82, 'liso', MADERA);
  }
  for (const x of [14.4, 17.75, 22.05, 24.1]) columna(x, 0.75, 2.84);

  // ===== BELL TOWER =====
  caja(24.0, 26.5, 0, 9.0, 3.85, 6.55, 'concreto', MURO);
  const b = [[23.8, 3.78], [26.95, 3.78], [26.95, 7.0], [23.8, 7.0]];
  const t = [[23.97, 3.78], [26.53, 3.78], [26.53, 6.6], [23.97, 6.6]];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    cuad([b[i][0], 0, b[i][1]], [b[j][0], 0, b[j][1]], [t[j][0], 9.0, t[j][1]], [t[i][0], 9.0, t[i][1]], 'concreto', MURO);
  }
  caja(23.88, 26.62, 8.95, 9.12, 3.7, 6.7, 'concreto', 0xd8cdb9);
  aviso('frente', 22.1, 26.4, 4.98, 5.4, 3.74, 'PARROQUIA SANTO DOMINGO SAVIO', { fondo: MURO, tinta: 0x80613a });

  // belfry: four piers and an arch on each side
  const bx0 = 24.25, bx1 = 26.25, bz0 = 4.15, bz1 = 6.15, g = 0.42, ys = 9.75, yt = 10.75;
  for (const x of [bx0, bx1 - g]) for (const z of [bz0, bz1 - g])
    caja(x, x + g, 9.1, yt, z, z + g, 'concreto', MURO);
  function arco(P) {
    const r = 1 - g, n = 8, w = 0.32;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (1 - i / n), c = Math.PI * (1 - (i + 1) / n);
      const u0 = 1 + r * Math.cos(a), u1 = 1 + r * Math.cos(c);
      const v0 = ys + r * Math.sin(a), v1 = ys + r * Math.sin(c);
      cuad(P(u0, v0, 0), P(u1, v1, 0), P(u1, yt, 0), P(u0, yt, 0), 'concreto', MURO);
      cuad(P(u0, v0, w), P(u1, v1, w), P(u1, yt, w), P(u0, yt, w), 'concreto', MURO);
      cuad(P(u0, v0, 0), P(u1, v1, 0), P(u1, v1, w), P(u0, v0, w), 'concreto', CREMA);
    }
  }
  arco((u, v, d) => [bx0 + u, v, bz0 + d]);
  arco((u, v, d) => [bx0 + u, v, bz1 - d]);
  arco((u, v, d) => [bx0 + d, v, bz0 + u]);
  arco((u, v, d) => [bx1 - d, v, bz0 + u]);
  // bell on its beam
  caja(24.5, 26.0, 9.98, 10.08, 5.1, 5.2, 'liso', OSCURO);
  caja(25.19, 25.31, 9.8, 10.0, 5.09, 5.21, 'metal', 0x6d5a35);
  caja(25.1, 25.4, 9.55, 9.82, 5.0, 5.3, 'metal', 0x8a6f3c);
  caja(25.03, 25.47, 9.45, 9.57, 4.93, 5.37, 'metal', 0x8a6f3c);
  // belfry roof
  techo(bx0, bx1, bz0, bz1, yt, 'liso', MADERA);
  for (const z of [bz0, bz1])
    cuad([bx0, yt - 0.02, z], [bx1, yt - 0.02, z], [25.25, 11.2, z], [25.25, 11.2, z + (z === bz0 ? 0.01 : -0.01)], 'concreto', MURO);
  teja([23.95, 10.68, 3.85], [23.95, 10.68, 6.45], [25.25, 11.24, 3.85], [25.25, 11.24, 6.45], 9, 0.08);
  teja([26.55, 10.68, 3.85], [26.55, 10.68, 6.45], [25.25, 11.24, 3.85], [25.25, 11.24, 6.45], 9, 0.08);
  caja(25.14, 25.36, 11.16, 11.36, 3.83, 6.47, 'liso', 0xa85d42);
  for (let i = 0; i < 4; i++) {
    const d = 0.25 + i * 0.29, y = 10.68 + d * 0.43;
    for (const x of [23.95 + d, 26.55 - d]) caja(x - 0.04, x + 0.04, y - 0.16, y - 0.03, 3.9, 4.2, 'liso', MADERA);
  }
  // floodlights on the ridge
  caja(25.22, 25.28, 11.3, 11.75, 4.4, 4.46, 'metal', 0x4a4a4a);
  caja(24.98, 25.52, 11.62, 11.68, 4.4, 4.46, 'metal', 0x4a4a4a);
  caja(24.9, 25.14, 11.64, 11.84, 4.3, 4.5, 'metal', 0x3c3c3c);
  caja(25.36, 25.6, 11.64, 11.84, 4.3, 4.5, 'metal', 0x3c3c3c);

  // ===== SIDE WALLS =====
  for (let z = 6; z < 22; z += 4) {
    caja(12.78, 13.1, 0, 4.85, z - 0.2, z + 0.2, 'concreto', MURO);
    if (z < 20) ventana('izq', z + 1.3, z + 2.7, 2.5, 4.2, 13.05, { vidrio: 0x46525a, marco: 0x6b4630, nx: 2, ny: 2 });
  }
  for (let z = 8; z < 32; z += 4) {
    caja(27.05, 27.42, 0, 4.4, z - 0.22, z + 0.22, 'concreto', MURO);
    ventana('der', z + 1.5, z + 2.4, 1.1, 3.3, 27.1, { vidrio: 0x3c454a, marco: 0x5b3c2b, nx: 1, ny: 3 });
  }

  // ===== LOW LEFT WING =====
  caja(1.5, 9.8, 0, 3.0, 19.75, 22.2, 'concreto', MURO);
  caja(9.6, 13.1, 0, 3.0, 22.7, 32, 'concreto', MURO);
  cuad([9.8, 0, 19.75], [12.6, 0, 22.72], [12.6, 3, 22.72], [9.8, 3, 19.75], 'concreto', MURO);
  cuad([9.8, 3, 19.75], [11.2, 3, 21.235], [12.6, 3, 22.72], [9.75, 3, 22.72], 'liso', 0xb0664a);
  teja([1.45, 3.0, 19.55], [9.8, 3.0, 19.55], [1.45, 3.3, 20.3], [9.8, 3.3, 20.3], 30, 0.07);
  inclinado(1.5, 9.8, 3.3, 20.3, 3.02, 21.0, 'liso', 0xa85d42);
  teja([9.8, 3.02, 22.6], [12.95, 3.02, 22.6], [9.8, 3.9, 27], [12.95, 3.9, 27], 11, 0.08);
  teja([9.8, 3.02, 32.0], [12.95, 3.02, 32.0], [9.8, 3.9, 27], [12.95, 3.9, 27], 11, 0.08);
  // louvred garage gate with a glazed door
  pano('frente', 4.6, 9.3, 0, 2.35, 19.72, 'metal', 0xa99b7d);
  for (let i = 0; i <= 26; i++) {
    const x = 4.6 + i * 0.18;
    if (x > 6.75 && x < 7.65) continue;
    caja(x - 0.03, x + 0.03, 0, 2.35, 19.65, 19.76, 'metal', 0xc3b598);
  }
  caja(4.5, 9.4, 2.33, 2.43, 19.63, 19.77, 'metal', 0x9a8c6e);
  ventana('frente', 6.8, 7.6, 0.05, 2.25, 19.71, { vidrio: 0x5b666a, marco: 0x8d8064, nx: 1, ny: 2 });
  ventana('frente', 2.2, 3.7, 1.0, 2.2, 19.75, { vidrio: 0x46525a, marco: 0x6b4630, nx: 3, ny: 1 });

  // gabled house behind the gate
  caja(1.8, 9.65, 0, 3.7, 22.1, 32.1, 'concreto', MURO);
  const H = x => 5.3 - 0.4 * Math.abs(x - 5.7);
  for (const z of [22.1, 32.1]) {
    cuad([1.8, 3.65, z], [5.7, 3.65, z], [5.7, 5.26, z], [1.8, H(1.8) - 0.03, z], 'concreto', MURO);
    cuad([5.7, 3.65, z], [9.65, 3.65, z], [9.65, H(9.65) - 0.03, z], [5.7, 5.26, z], 'concreto', MURO);
  }
  teja([1.5, H(1.5), 21.7], [1.5, H(1.5), 32.25], [5.7, 5.3, 21.7], [5.7, 5.3, 32.25], 26, 0.08);
  teja([9.95, H(9.95), 21.7], [9.95, H(9.95), 32.25], [5.7, 5.3, 21.7], [5.7, 5.3, 32.25], 26, 0.08);
  caja(5.58, 5.82, 5.22, 5.42, 21.68, 32.27, 'liso', 0xa85d42);
  cuad([1.5, H(1.5) - 0.15, 21.69], [5.7, 5.15, 21.69], [5.7, 5.36, 21.69], [1.5, H(1.5) + 0.06, 21.69], 'liso', MADERA);
  cuad([5.7, 5.15, 21.69], [9.95, H(9.95) - 0.15, 21.69], [9.95, H(9.95) + 0.06, 21.69], [5.7, 5.36, 21.69], 'liso', MADERA);
  for (const z of [24, 27.2]) ventana('izq', z, z + 1.4, 1.1, 2.4, 1.8, { vidrio: 0x46525a, marco: 0x6b4630, nx: 2, ny: 1 });

  // ===== REAR ANNEXES =====
  caja(1.4, 6.3, 0, 2.9, 32, 35.4, 'concreto', MURO);
  teja([1.35, 2.93, 35.55], [6.35, 2.93, 35.55], [1.35, 3.6, 32.1], [6.35, 3.6, 32.1], 18, 0.08);
  for (const x of [1.4, 6.3])
    cuad([x, 2.88, 32.1], [x, 2.88, 35.4], [x, 2.92, 35.4], [x, 3.56, 32.1], 'concreto', MURO);
  ventana('fondo', 2.8, 4.6, 1.1, 2.2, 35.4, { vidrio: 0x46525a, marco: 0x6b4630, nx: 3, ny: 1 });

  caja(14, 22, 0, 3.0, 31.9, 34.6, 'concreto', MURO);
  teja([13.9, 3.03, 34.85], [22.1, 3.03, 34.85], [13.9, 3.9, 32], [22.1, 3.9, 32], 28, 0.08);
  for (const x of [14, 22])
    cuad([x, 2.98, 32], [x, 2.98, 34.6], [x, 3.06, 34.6], [x, 3.86, 32], 'concreto', MURO);
  rejilla(14.4, 21.6, 1.1, 2.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 34.6, { vidrio: 0x46525a, marco: 0x6b4630, nx: 2, ny: 1 });
  }, { margenX: 0.3, margenY: 0 });
}
