export const medidas = { ancho: 56, fondo: 26.8, alto: 27.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb98f5e, DK = 0x26272c, JT = 0x3b3d44, GR = 0x7b7d81, CR = 0xcfc8ba;
  const GL = 0x7590a6, DG = 0x2b343b, FR = 0x131418, BG = 0xa9c0c8, RF = 0x8b8983;
  const F = k => 4 + (k - 1) * 2.9; // floor level of upper storey k (1..7), F(8) = roof
  const RT = 24.5, PT = 25.1;

  // Window with a narrow side sash (sash bars are flat strips, to stay cheap)
  function win(cara, a0, a1, y0, y1, p, lado) {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: GL, marco: FR, grosor: 0.08});
    const m = lado > 0 ? a1 - 0.5 : a0 + 0.5;
    const s0 = lado > 0 ? m : a0 + 0.05, s1 = lado > 0 ? a1 - 0.05 : m;
    const q = (cara === 'frente' || cara === 'izq') ? p - 0.05 : p + 0.05;
    pano(cara, m - 0.035, m + 0.035, y0 + 0.04, y1 - 0.04, q, 'metal', FR);
    pano(cara, s0, s1, y0 + 0.5, y0 + 0.56, q, 'metal', FR);
  }

  // ---------- MASSING ----------
  caja(5.2, 52.1, 0, RT, 2.8, 25.2, 'ladrillo', BR);
  caja(0.12, 5.2, 0, RT, 2.2, 19.8, 'ladrillo', BR);
  caja(52.1, 53.4, 0, RT, 2.2, 17.7, 'ladrillo', BR);
  caja(53.4, 55.85, 0, RT, 2.2, 7.4, 'ladrillo', BR);
  caja(53.4, 54.4, 0, RT, 9.4, 17.7, 'ladrillo', BR);
  caja(54.4, 55.85, 0, 4, 9.4, 17.7, 'ladrillo', BR);
  caja(54.4, 55.85, 4, RT, 9.4, 13.2, 'ladrillo', BR);
  caja(54.4, 55.85, 4, RT, 16, 17.7, 'ladrillo', BR);
  caja(54.4, 55.85, F(8) - 0.3, RT, 13.2, 16, 'ladrillo', BR);
  caja(5.2, 52.1, 0, 4, 25.2, 26.6, 'ladrillo', BR);

  // ground floor walls on the main street
  caja(5.2, 9.4, 0, 4, 2.2, 2.8, 'ladrillo', BR);
  caja(9.4, 23.4, 0, 3.9, 1.3, 2.8, 'ladrillo', BR);
  caja(32.4, 49.4, 0, 3.9, 1.3, 2.8, 'ladrillo', BR);
  caja(49.4, 52.1, 0, 4, 2.2, 2.8, 'ladrillo', BR);

  // ---------- DARK STONE BAYS ----------
  function joints(x0, x1, p, k0, k1) {
    for (let k = k0; k <= k1; k++) {
      for (const d of [0.02, 0.44, 2.46]) pano('frente', x0, x1, F(k) + d, F(k) + d + 0.025, p - 0.012, 'liso', JT);
    }
  }
  const TA = 22.4;
  // A and E, end bays with chamfered corners
  caja(1.4, 6.4, 3.55, TA, 0.85, 2.8, 'liso', DK);
  caja(49.4, 54.6, 3.95, TA, 0.85, 2.8, 'liso', DK);
  joints(1.4, 6.4, 0.85, 1, 6);
  joints(49.4, 54.6, 0.85, 1, 6);
  function chamfer(xo, xi, yb, s) {
    const a = [xo, 2.2], b = [xi, 0.85], mx = (xo + xi) / 2, mz = 1.525;
    cuad([a[0], yb, a[1]], [b[0], yb, b[1]], [b[0], TA, b[1]], [a[0], TA, a[1]], 'liso', DK);
    for (const y of [yb, TA]) cuad([xo, y, 2.2], [mx, y, mz], [xi, y, 0.85], [xi, y, 2.2], 'liso', DK);
    const P = (t, o) => [xo + (xi - xo) * t - s * 0.747 * o, 2.2 - 1.35 * t - 0.664 * o];
    const q = (t0, t1, y0, y1, o, mat, c) => {
      const u = P(t0, o), v = P(t1, o);
      cuad([u[0], y0, u[1]], [v[0], y0, v[1]], [v[0], y1, v[1]], [u[0], y1, u[1]], mat, c);
    };
    for (let k = 1; k <= 6; k++) {
      const y = F(k);
      q(0.12, 1, y + 1.5, y + 2.35, 0.02, 'metal', FR);
      q(0.17, 0.97, y + 1.57, y + 2.28, 0.04, 'vidrio', GL);
      for (const d of [0.02, 0.44, 2.46]) q(0, 1, y + d, y + d + 0.025, 0.012, 'liso', JT);
    }
  }
  chamfer(0.2, 1.4, 3.55, 1);
  chamfer(55.8, 54.6, 3.95, -1);
  for (let k = 1; k <= 6; k++) {
    const y = F(k);
    ventana('frente', 1.42, 2.35, y + 1.5, y + 2.35, 0.85, {vidrio: GL, marco: FR});
    win('frente', 3.3, 5.4, y + 0.5, y + 2.35, 0.85, -1);
    ventana('frente', 53.65, 54.58, y + 1.5, y + 2.35, 0.85, {vidrio: GL, marco: FR});
    win('frente', 50.5, 52.6, y + 0.5, y + 2.35, 0.85, -1);
  }
  // seventh floor, brick set back behind the end bays
  caja(5.2, 6.4, F(7), RT, 2.2, 2.8, 'ladrillo', BR);
  caja(49.4, 52.1, F(7), RT, 2.2, 2.8, 'ladrillo', BR);
  ventana('frente', 1.6, 5.2, F(7) + 0.3, F(7) + 2.35, 2.2, {vidrio: GL, marco: FR, nx: 3});
  ventana('frente', 50.4, 54.2, F(7) + 0.3, F(7) + 2.35, 2.2, {vidrio: GL, marco: FR, nx: 3});

  // B and D, full height single-window bays
  caja(9.4, 14.4, 3.55, PT + 0.2, 0.52, 2.8, 'liso', DK);
  caja(41.4, 46.4, 3.95, PT + 0.2, 0.57, 2.8, 'liso', DK);
  joints(9.4, 14.4, 0.52, 1, 7);
  joints(41.4, 46.4, 0.57, 1, 7);
  for (let k = 1; k <= 7; k++) {
    win('frente', 10.9, 13.1, F(k) + 0.5, F(k) + 2.35, 0.52, 1);
    win('frente', 42.8, 45, F(k) + 0.5, F(k) + 2.35, 0.57, -1);
  }

  // C, central entrance bay with a double-height portal
  caja(23.4, 32.4, 6.75, PT + 0.2, 0.25, 2.8, 'liso', DK);
  caja(23.4, 24.6, 0, 6.75, 0.25, 2.8, 'liso', DK);
  caja(31.3, 32.4, 0, 6.75, 0.25, 2.8, 'liso', DK);
  joints(23.4, 32.4, 0.25, 2, 7);
  for (let i = 1; i < 11; i++) {
    const y = i * 0.6;
    if (y > 3.5 && y < 4.3) continue;
    pano('frente', 23.4, 24.6, y, y + 0.025, 0.238, 'liso', JT);
    if (y < 1.9 || y > 2.6) pano('frente', 31.3, 32.4, y, y + 0.025, 0.238, 'liso', JT);
  }
  for (let k = 2; k <= 7; k++) {
    win('frente', 24.6, 26.8, F(k) + 0.5, F(k) + 2.35, 0.25, -1);
    win('frente', 29.1, 31.3, F(k) + 0.5, F(k) + 2.35, 0.25, 1);
  }
  // portal: slab, column, glazing, doors
  caja(23.4, 32.4, 3.6, 4.1, 0.2, 2.8, 'concreto', GR);
  caja(27.2, 28, 0, 6.75, 1.5, 2.8, 'liso', 0x3a2825);
  ventana('frente', 24.6, 27.2, 4.1, 6.75, 1.9, {vidrio: DG, marco: FR});
  ventana('frente', 28, 31.3, 4.1, 6.75, 1.9, {vidrio: DG, marco: FR, nx: 2});
  caja(24.6, 31.3, 4.1, 6.75, 1.92, 2.8, 'liso', DK);
  caja(24.6, 31.3, 0, 3.6, 2.12, 2.8, 'liso', DK);
  caja(23.4, 32.4, 0, 0.16, 0.22, 2.12, 'liso', 0x4a3833);
  ventana('frente', 24.6, 27.2, 0.16, 3.4, 2.1, {vidrio: DG, marco: FR, nx: 2});
  ventana('frente', 28, 31.3, 0.16, 2.95, 2.1, {vidrio: DG, marco: FR, nx: 4});
  ventana('frente', 28, 31.3, 2.95, 3.5, 2.1, {vidrio: DG, marco: FR});
  pano('frente', 24.75, 27.05, 1.35, 1.6, 2.02, 'liso', 0x8c9294);
  pano('frente', 28.15, 31.15, 1.35, 1.6, 2.02, 'liso', 0x8c9294);
  aviso('frente', 31.38, 32.32, 2.0, 2.45, 0.235, '9351', {fondo: DK, tinta: 0xf2f2f2});

  // ---------- BALCONIES ON THE MAIN FACADE ----------
  function wide(x0, x1, zf) {
    const c = (x0 + x1) / 2, c0 = c - 0.95, c1 = c + 0.95;
    pano('frente', x0, x1, 4, F(8), 2.77, 'liso', CR);
    for (let k = 1; k <= 7; k++) {
      const y = F(k);
      caja(x0, x1, y - 0.38, y + 0.1, zf, 2.8, 'concreto', GR);
      caja(x0, x1, y + 2.44, y + 2.53, zf + 0.12, 2.8, 'liso', CR);
      caja(c0, c1, y + 0.1, y + 2.44, 1.25, 2.8, 'liso', CR);
      ventana('frente', x0 + 0.1, c0 - 0.1, y + 0.1, y + 2.3, 2.75, {vidrio: DG, marco: FR, nx: 3});
      ventana('frente', c1 + 0.1, x1 - 0.1, y + 0.1, y + 2.3, 2.75, {vidrio: DG, marco: FR, nx: 3});
      baranda('frente', x0, x1, y + 0.1, zf + 0.06, {alto: 1.0, color: 0x9fa6a8, vidrio: BG});
    }
    caja(x0, x1, F(8) - 0.38, PT - 0.15, zf, 2.8, 'concreto', GR);
  }
  wide(14.4, 23.4, 0.6);
  wide(32.4, 41.4, 0.65);
  function narrow(x0, x1, zf) {
    pano('frente', x0, x1, 4, F(7), 2.77, 'liso', CR);
    for (let k = 1; k <= 7; k++) {
      const y = F(k);
      caja(x0, x1, y - 0.38, y + 0.1, zf, 2.8, 'concreto', GR);
      if (k < 7) caja(x0, x1, y + 2.44, y + 2.53, zf + 0.12, 2.8, 'liso', CR);
      ventana('frente', x0 + 0.15, x1 - 0.15, y + 0.1, y + 2.3, 2.75, {vidrio: DG, marco: FR, nx: 2});
      baranda('frente', x0, x1, y + 0.1, zf + 0.06, {alto: 1.0, color: 0x9fa6a8, vidrio: BG});
    }
  }
  narrow(6.4, 9.4, 1.0);
  narrow(46.4, 49.4, 1.0);
  // continuous granite band under the right-hand bays
  caja(41.4, 46.4, 3.6, 4.02, 0.56, 2.8, 'concreto', GR);
  caja(49.4, 54.6, 3.6, 3.97, 0.83, 2.8, 'concreto', GR);

  // ---------- GROUND FLOOR, MAIN STREET ----------
  function gate(cara, a0, a1, h, p) {
    pano(cara, a0, a1, 0, h, cara === 'frente' ? p - 0.02 : p - 0.015, 'metal', 0x0f1012);
    for (let y = 0.1; y < h - 0.1; y += 0.24) {
      if (cara === 'frente') caja(a0, a1, y, y + 0.13, p - 0.07, p, 'metal', 0x25221f);
      else pano(cara, a0, a1, y, y + 0.13, p - 0.04, 'metal', 0x25221f);
    }
  }
  gate('frente', 1.7, 5.9, 3.0, 2.2);
  gate('izq', 2.8, 7.2, 3.0, 0.12);
  ventana('frente', 11.8, 13.7, 0.65, 2.0, 1.3, {vidrio: DG, marco: FR});
  pano('frente', 13.7, 16, 0.75, 2.0, 1.28, 'concreto', 0x63666a);
  ventana('frente', 16, 18.9, 0.75, 2.0, 1.3, {vidrio: DG, marco: FR});
  for (let i = 0; i < 8; i++) pano('frente', 16.08, 18.82, 0.85 + i * 0.14, 0.89 + i * 0.14, 1.24, 'metal', 0x3a4046);
  aviso('frente', 19.9, 22.8, 2.05, 2.8, 1.28, 'AREA93', {fondo: BR, tinta: 0x15130f});
  ventana('frente', 33.4, 41.8, 0.5, 1.95, 1.3, {vidrio: DG, marco: FR, nx: 5});
  pano('frente', 33.55, 35, 0.95, 1.2, 1.22, 'liso', 0x8c9294);
  aviso('frente', 35.2, 36.4, 0.95, 1.3, 1.22, 'NOMAD', {fondo: 0x2b2f33, tinta: 0xe8e8e8});
  caja(41.2, 45.6, 3.35, 3.6, 0.75, 1.3, 'metal', 0x1c1c1f);

  // ---------- LEFT SIDE ----------
  for (let k = 1; k <= 7; k++) {
    const y = F(k);
    ventana('izq', 5.2, 9.8, y + 1.75, y + 2.25, 0.12, {vidrio: DG, marco: FR, nx: 3});
    win('izq', 13, 14.8, y + 0.6, y + 2.3, 0.12, 1);
    ventana('izq', 16.6, 17.6, y + 1.2, y + 2.3, 0.12, {vidrio: GL, marco: FR});
    win('izq', 21.6, 23.4, y + 0.6, y + 2.3, 5.2, 1);
  }

  // ---------- RIGHT SIDE (public street) ----------
  for (let k = 1; k <= 7; k++) {
    const y = F(k);
    ventana('der', 2.7, 4.7, y + 1.7, y + 2.25, 55.85, {vidrio: DG, marco: FR, nx: 2});
    win('der', 5.2, 6.9, y + 0.45, y + 2.35, 55.85, 1);
    ventana('der', 7.8, 9, y + 0.5, y + 2.35, 53.4, {vidrio: GL, marco: FR});
    win('der', 9.9, 11.5, y + 0.45, y + 2.35, 55.85, -1);
    ventana('der', 12.1, 12.8, y + 1.2, y + 2.35, 55.85, {vidrio: GL, marco: FR});
    // recessed balcony
    caja(54.4, 55.82, y - 0.25, y + 0.1, 13.2, 16, 'concreto', GR);
    ventana('der', 13.35, 15.85, y + 0.1, y + 2.35, 54.4, {vidrio: DG, marco: FR, nx: 2});
    baranda('der', 13.2, 16, y + 0.1, 55.76, {alto: 1.0, color: 0x9fa6a8, vidrio: BG});
    ventana('der', 16.4, 17.35, y + 0.7, y + 2.35, 55.85, {vidrio: GL, marco: FR});
    win('der', 18.9, 20.7, y + 0.45, y + 2.35, 52.1, 1);
    ventana('der', 22.3, 23.3, y + 1.1, y + 2.35, 52.1, {vidrio: GL, marco: FR});
  }
  // ground floor: white service louvres, service door, down pipes
  for (const z of [3, 5.1]) {
    pano('der', z, z + 1.9, 0.3, 1.5, 55.87, 'metal', 0x55585a);
    for (let i = 0; i < 8; i++) caja(55.85, 55.92, 0.33 + i * 0.145, 0.42 + i * 0.145, z, z + 1.9, 'metal', 0xd5d6d3);
  }
  caja(55.85, 55.91, 0, 2.3, 11, 12.2, 'metal', 0x2a2b2e);
  ventana('der', 13.6, 16.6, 1, 2.4, 55.85, {vidrio: DG, marco: FR, nx: 3});
  for (const z of [9.55, 11.75]) caja(55.85, 55.94, 0, F(2) + 0.3, z, z + 0.1, 'metal', 0x2d2b2a);

  // ---------- BACK (not seen from the street: plain windows) ----------
  const solid = [[5.2, 14], [17.5, 27], [30.5, 40], [43.5, 52.1]];
  const open = [[14, 17.5], [27, 30.5], [40, 43.5]];
  for (const s of solid) {
    caja(s[0], s[1], 4, RT, 25.2, 26.6, 'ladrillo', BR);
    for (let k = 1; k <= 7; k++) {
      const y = F(k);
      ventana('fondo', s[0] + 1, s[0] + 2.9, y + 0.45, y + 2.35, 26.6, {vidrio: GL, marco: FR});
      ventana('fondo', s[0] + 3.9, s[0] + 4.8, y + 1.2, y + 2.35, 26.6, {vidrio: GL, marco: FR});
      ventana('fondo', s[1] - 2.7, s[1] - 0.8, y + 0.45, y + 2.35, 26.6, {vidrio: GL, marco: FR});
    }
  }
  for (const s of open) {
    for (let k = 1; k <= 7; k++) {
      const y = F(k);
      caja(s[0], s[1], y - 0.25, y + 0.1, 25.2, 26.58, 'concreto', GR);
      ventana('fondo', s[0] + 0.2, s[1] - 0.2, y + 0.1, y + 2.35, 25.2, {vidrio: DG, marco: FR});
      baranda('fondo', s[0], s[1], y + 0.1, 26.5, {alto: 1.0, color: 0x9fa6a8, vidrio: BG});
    }
    caja(s[0], s[1], F(8) - 0.3, RT, 25.2, 26.6, 'ladrillo', BR);
  }
  for (let i = 0; i < 6; i++) ventana('fondo', 8 + i * 7.2, 10.4 + i * 7.2, 1.6, 2.6, 26.6, {vidrio: DG, marco: FR});

  // ---------- ROOF ----------
  techo(5.2, 52.1, 2.8, 26.6, RT + 0.02, 'concreto', RF);
  techo(0.12, 5.2, 2.2, 19.8, RT + 0.02, 'concreto', RF);
  techo(52.1, 53.4, 2.2, 17.7, RT + 0.02, 'concreto', RF);
  techo(53.4, 55.85, 2.2, 7.4, RT + 0.02, 'concreto', RF);
  techo(53.4, 55.85, 9.4, 17.7, RT + 0.02, 'concreto', RF);
  const par = (x0, x1, z0, z1) => caja(x0, x1, RT, PT, z0, z1, 'ladrillo', BR);
  par(0.12, 6.4, 2.2, 2.45);
  par(6.4, 49.4, 2.8, 3.05);
  par(49.4, 55.85, 2.2, 2.45);
  par(0.12, 0.37, 2.45, 19.8);
  par(0.37, 5.2, 19.55, 19.8);
  par(5.2, 5.45, 19.8, 26.6);
  par(5.45, 52.1, 26.35, 26.6);
  par(51.85, 52.1, 17.7, 26.35);
  par(52.1, 55.85, 17.45, 17.7);
  par(55.6, 55.85, 9.4, 17.45);
  par(53.4, 55.6, 9.4, 9.65);
  par(53.15, 53.4, 7.15, 9.65);
  par(53.4, 55.85, 7.15, 7.4);
  par(55.6, 55.85, 2.45, 7.15);
  // lift and stair cores, plant
  caja(25.5, 31.5, RT, 27.3, 10, 16, 'ladrillo', BR);
  caja(25.3, 31.7, 27.2, 27.4, 9.8, 16.2, 'concreto', GR);
  caja(40, 43.5, RT, 26.7, 12, 16, 'ladrillo', BR);
  caja(11, 13, RT, 25.7, 14, 16, 'metal', 0x9a9da0);
  caja(34.5, 36.5, RT, 25.8, 18, 20, 'metal', 0x9a9da0);
  // steel pergola on the roof terrace
  for (const x of [15.2, 19.2, 23.2]) for (const z of [3.1, 7.4]) caja(x, x + 0.12, RT, 27, z, z + 0.12, 'metal', 0x3a3d42);
  for (const z of [3.1, 7.4]) caja(15, 23.5, 27, 27.15, z, z + 0.12, 'metal', 0x3a3d42);
  for (let i = 0; i < 17; i++) caja(15.05 + i * 0.52, 15.13 + i * 0.52, 27.15, 27.27, 2.7, 7.8, 'metal', 0xc9cccd);
}
