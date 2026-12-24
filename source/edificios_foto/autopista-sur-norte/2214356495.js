export const medidas = { ancho: 15.5, fondo: 16.8, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.2;
  const AZUL = 0x2c4a70, AMAR = 0xc2913a, BLANCO = 0xdad8d0, SUCIO = 0xc6c2b6;
  const NEGRO = 0x1b1e20, MARCO = 0xe2e0d8, TEJA = 0xa5623f, LAMINA = 0x67605a;
  // Oblique front line of the lot
  const zf = x => 0.1 + x * 0.0653;
  const F = (a0, a1, y0, y1, off, mat, col) => cuad(
    [a0, y0, zf(a0) - off], [a1, y0, zf(a1) - off],
    [a1, y1, zf(a1) - off], [a0, y1, zf(a0) - off], mat, col);
  const FP = (pts, off, col) => cuad(
    ...pts.map(p => [p[0], p[1], zf(p[0]) - off]), 'liso', col);

  // ---------- Main volumes ----------
  caja(0, W, 0, 3.3, 2.6, 14, 'liso', BLANCO);
  caja(4.9, W, 0, 3.3, 14, 16.75, 'liso', SUCIO);
  caja(0.03, W - 0.03, 0, 2.7, 1.2, 2.6, 'concreto', 0x77736b);
  techo(0.05, 5.4, 2.7, 13.95, 3.32, 'concreto', 0x77736c);
  techo(5.4, W - 0.05, 2.7, 4.98, 3.32, 'concreto', 0x89847a);
  techo(5.4, W - 0.05, 12, 16.7, 3.32, 'concreto', 0x77736c);

  // Oblique front wall and side closures
  F(0, 10.1, 0, 2.8, 0, 'liso', AZUL);
  F(10.1, 14.0, 0, 2.8, 0, 'liso', 0xa87c35);
  F(14.0, W, 0, 2.8, 0, 'liso', AZUL);
  F(0, 10.1, 0, 0.22, 0.02, 'concreto', 0x34414f);
  cuad([0, 0, zf(0)], [0, 0, 2.6], [0, 3.3, 2.6], [0, 2.8, zf(0)], 'liso', AZUL);
  cuad([W, 0, zf(W)], [W, 0, 2.6], [W, 3.35, 2.6], [W, 3.35, zf(W)], 'liso', BLANCO);

  // ---------- Ground floor grilles ----------
  const reja = (a0, a1, y0, y1, nx, ny) => {
    F(a0, a1, y0, y1, 0.03, 'vidrio', 0x20282c);
    const g = 0.08;
    F(a0 - g, a0, y0, y1 + g, 0.07, 'metal', MARCO);
    F(a1, a1 + g, y0, y1 + g, 0.07, 'metal', MARCO);
    F(a0, a1, y1, y1 + g, 0.07, 'metal', MARCO);
    F(a0 - g, a1 + g, y0 - g < 0 ? 0 : y0 - g, y0 + 0.02, 0.08, 'metal', MARCO);
    const dx = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    for (let i = 1; i < nx; i++) {
      const x = a0 + i * dx;
      F(x - 0.015, x + 0.015, y0, y1, 0.055, 'metal', MARCO);
    }
    // Staggered cross bars, as on the real grilles
    for (let i = 0; i < nx; i++) for (let j = 1; j < ny; j++) {
      const y = y0 + (j + (i % 2 ? 0.25 : -0.25)) * dy;
      F(a0 + i * dx, a0 + (i + 1) * dx, y - 0.015, y + 0.015, 0.058, 'metal', MARCO);
    }
  };
  reja(1.4, 3.2, 0.45, 2.4, 8, 4);
  reja(4.6, 6.6, 0.06, 2.4, 9, 5);
  F(5.56, 5.64, 0.06, 2.4, 0.075, 'metal', MARCO);
  reja(7.7, 9.6, 0.4, 2.4, 8, 4);
  reja(14.1, 14.98, 0.06, 2.45, 5, 6);

  // ---------- Yellow metal gates ----------
  const porton = (a0, a1) => {
    F(a0, a1, 0.05, 2.4, 0.03, 'metal', AMAR);
    F(a0, a0 + 0.07, 0, 2.45, 0.07, 'metal', 0x8e682b);
    F(a1 - 0.07, a1, 0, 2.45, 0.07, 'metal', 0x8e682b);
    F(a0, a1, 2.38, 2.46, 0.07, 'metal', 0x8e682b);
    for (let i = 1; i < 12; i++) {
      F(a0 + 0.07, a1 - 0.07, 0.05 + i * 0.195, 0.07 + i * 0.195, 0.036, 'metal', 0x9c7330);
    }
  };
  porton(10.2, 12.05);
  porton(12.1, 13.95);
  F(13.0, 13.04, 0.05, 2.4, 0.04, 'metal', 0x7a5a26);

  // Graffiti: blue hand on the left gate
  const HZ = 0x2f63a3, CL = 0xb9c4cc;
  FP([[10.42, 1.15], [10.85, 0.65], [11.4, 0.65], [11.75, 1.2]], 0.045, CL);
  FP([[10.48, 1.17], [10.88, 0.71], [11.37, 0.71], [11.68, 1.2]], 0.05, HZ);
  FP([[10.48, 1.17], [11.68, 1.2], [11.5, 1.5], [10.65, 1.45]], 0.05, HZ);
  FP([[10.62, 1.4], [10.88, 1.4], [10.72, 2.05], [10.5, 2.0]], 0.05, HZ);
  FP([[11.0, 1.4], [11.25, 1.4], [11.3, 2.1], [11.08, 2.1]], 0.05, HZ);
  FP([[11.35, 1.4], [11.55, 1.4], [11.85, 1.85], [11.68, 1.95]], 0.05, HZ);
  FP([[10.75, 1.12], [11.35, 1.2], [11.35, 1.25], [10.75, 1.17]], 0.055, NEGRO);
  // Graffiti: grey bubble letters and black tag on the right gate
  for (let i = 0; i < 4; i++) {
    const x = 12.2 + i * 0.42, h = i % 2 ? 1.95 : 1.8;
    FP([[x, 0.85], [x + 0.4, 0.8], [x + 0.44, h - 0.1], [x + 0.04, h]], 0.045, 0x2b2f38);
    FP([[x + 0.04, 0.9], [x + 0.36, 0.86], [x + 0.39, h - 0.15], [x + 0.08, h - 0.06]], 0.05, i === 3 ? 0x6e93b8 : 0xa9b0b4);
    FP([[x + 0.18, 1.15], [x + 0.23, 1.15], [x + 0.25, 1.55], [x + 0.2, 1.55]], 0.055, 0x2b2f38);
  }
  for (let i = 0; i < 7; i++) {
    const x = 12.25 + i * 0.23;
    FP([[x, 0.3], [x + 0.05, 0.3], [x + 0.12, 0.65], [x + 0.07, 0.65]], 0.045, NEGRO);
    FP([[x + 0.07, 0.62], [x + 0.12, 0.65], [x + 0.2, 0.42], [x + 0.15, 0.4]], 0.045, NEGRO);
  }
  // Pale tags on the blue piers
  for (const c of [0.65, 3.85, 7.1]) {
    for (let i = 0; i < 4; i++) {
      const y = 0.75 + i * 0.35, s = i % 2 ? 0.16 : -0.16;
      FP([[c - s, y], [c - s + 0.04, y], [c + s + 0.04, y + 0.32], [c + s, y + 0.32]], 0.03, 0x8fa9c2);
    }
  }

  // ---------- Lean-to roof over the shopfront ----------
  const ze = x => zf(x) - 0.4, YE = 2.68, YT = 3.32, ZT = 2.7;
  const falda = (a0, a1, d, col) => cuad(
    [a0, YE + d, ze(a0)], [a1, YE + d, ze(a1)],
    [a1, YT + d, ZT], [a0, YT + d, ZT], 'concreto', col);
  falda(0, W, 0, LAMINA);
  for (let i = 0; i < 50; i++) {
    const x = 0.05 + i * 0.304;
    falda(x, x + 0.14, 0.03, i % 7 === 3 ? 0x8b8178 : 0x7a7169);
  }
  // Eave board, soffit, gutter
  F(0, W, YE - 0.12, YE + 0.03, 0.4, 'liso', 0x4b4038);
  cuad([0, YE - 0.1, ze(0)], [W, YE - 0.1, ze(W)], [W, YE - 0.1, zf(W)], [0, YE - 0.1, zf(0)], 'liso', 0x5b5047);
  F(10.0, W, YE - 0.12, YE - 0.05, 0.42, 'metal', 0xd2d0c8);
  // Downpipes
  caja(9.92, 10.02, 0, 2.62, zf(9.92) - 0.1, zf(9.92) + 0.05, 'metal', 0xd2d0c8);
  caja(15.08, 15.16, 0, 2.62, zf(15.08) - 0.08, zf(15.08) + 0.05, 'metal', 0x6b7c8c);

  // ---------- Set-back upper storey ----------
  const U0 = 5.4, UZ0 = 5, UZ1 = 12, UM = 8.5, YA = 5.45, YC = 6.5;
  caja(U0, W, 3.3, YA, UZ0, UZ1, 'liso', SUCIO);
  ventana('frente', 6.0, 7.6, 4.05, 5.15, UZ0, {vidrio: 0x2a3338, marco: 0x2b2b2b, nx: 6, ny: 1});
  ventana('frente', 8.3, 9.9, 4.05, 5.15, UZ0, {vidrio: 0x2a3338, marco: 0x2b2b2b, nx: 6, ny: 1});
  ventana('frente', 10.5, 11.3, 3.34, 5.15, UZ0, {vidrio: 0x2a3338, marco: 0x4a4a48, nx: 2, ny: 3});
  ventana('frente', 12.7, 14.6, 4.05, 5.2, UZ0, {vidrio: 0x2a3338, marco: 0x2b2b2b, nx: 8, ny: 2});
  // Iron figure on the white wall
  const fig = (a, b, c, d) => cuad([a, b, 4.96], [a + 0.07, b, 4.96], [c + 0.07, d, 4.96], [c, d, 4.96], 'metal', NEGRO);
  fig(11.7, 4.75, 11.95, 4.5); fig(11.95, 4.5, 12.25, 4.4); fig(12.25, 4.4, 12.35, 4.15);
  pano('frente', 11.62, 11.78, 4.75, 4.92, 4.96, 'metal', NEGRO);

  // Gables
  cuad([W, YA, UZ0], [W, YA, UM], [W, YC - 0.03, UM], [W, YA, UZ0 + 0.01], 'liso', SUCIO);
  cuad([W, YA, UM], [W, YA, UZ1], [W, YA, UZ1 - 0.01], [W, YC - 0.03, UM], 'liso', SUCIO);
  cuad([U0, YA, UZ0], [U0, YA, UM], [U0, YC - 0.03, UM], [U0, YA, UZ0 + 0.01], 'liso', SUCIO);
  cuad([U0, YA, UM], [U0, YA, UZ1], [U0, YA, UZ1 - 0.01], [U0, YC - 0.03, UM], 'liso', SUCIO);

  // Clay tile roof, two slopes
  const R0 = U0 - 0.2, R1 = 15.28, YB = 5.32;
  inclinado(R0, R1, YB, 4.55, YC, UM, 'ladrillo', 0x7f4830);
  inclinado(R0, R1, YC, UM, YB, 12.45, 'ladrillo', 0x7f4830);
  const nt = 40, dt = (R1 - R0) / nt;
  for (let i = 0; i < nt; i++) {
    const x = R0 + i * dt, col = i % 5 === 2 ? 0xb87a55 : (i % 3 ? TEJA : 0x96583a);
    inclinado(x, x + dt * 0.6, YB + 0.05, 4.55, YC + 0.05, UM, 'liso', col);
    pano('frente', x, x + dt * 0.6, YB - 0.03, YB + 0.05, 4.55, 'liso', col);
    inclinado(x, x + dt * 0.6, YC + 0.05, UM, YB + 0.05, 12.45, 'liso', col);
  }
  caja(R0, R1, YC - 0.05, YC + 0.1, UM - 0.12, UM + 0.12, 'liso', 0x9a5a3c);
  caja(U0, W, YB - 0.05, YB + 0.05, 4.62, 5.0, 'liso', 0x5a4636);

  // Terrace railing behind the lean-to
  baranda('frente', U0, 15.1, 3.32, 2.78, {alto: 0.9, color: 0x3a3634, cada: 0.18});
  baranda('izq', 2.78, 5.0, 3.32, U0, {alto: 0.9, color: 0x3a3634, cada: 0.2});

  // ---------- Right side: painted wall and green sign ----------
  caja(15.12, 15.24, 3.28, 4.5, 1.15, 4.75, 'liso', 0x17261f);
  const S = 15.255, VERDE = 0x1c3529;
  aviso('der', 1.2, 4.7, 4.28, 4.46, S, 'CENTRO DE SERVICIO AUTOMOTRIZ', {fondo: VERDE, tinta: 0xc9c98a});
  aviso('der', 1.2, 4.7, 3.88, 4.28, S, 'CSA ALCIRAUTOS', {fondo: VERDE, tinta: 0x7fb4d6});
  aviso('der', 1.2, 4.7, 3.7, 3.88, S, 'COMPRAS, VENTAS, PERMUTAS DE VEHICULOS', {fondo: VERDE, tinta: 0xd6cf5a});
  aviso('der', 1.2, 4.7, 3.52, 3.7, S, 'EN CONSIGNACION, LE PRESTAMOS SOBRE SU VEHICULO', {fondo: VERDE, tinta: 0xd6cf5a});
  aviso('der', 1.2, 4.7, 3.34, 3.52, S, 'AUTOPISTA NORTE', {fondo: VERDE, tinta: 0xd6cf5a});

  const M = (pts, col, d = 0.02) => cuad(...pts.map(p => [W + d, p[1], p[0]]), 'liso', col);
  const trazo = (z0, y0, z1, y1, g, col) => M([[z0, y0], [z0 + g, y0], [z1 + g, y1], [z1, y1]], col);
  const TINTA = 0x26332d;
  // Bamboo
  const canas = [[1.75, 1.95, 2.75], [1.95, 2.1, 2.45], [2.1, 2.45, 2.9], [1.65, 1.6, 2.2]];
  for (const [b, t, h] of canas) {
    trazo(b, 0.6, t, h, 0.045, TINTA);
    for (let k = 1; k < 6; k++) {
      const u = k / 6, z = b + (t - b) * u, y = 0.6 + (h - 0.6) * u, s = k % 2 ? 1 : -1;
      M([[z, y], [z + s * 0.14, y + 0.14], [z + s * 0.32, y + 0.12], [z + s * 0.15, y + 0.05]], 0x3b5142);
    }
  }
  // Rocks and water
  M([[1.4, 0.3], [2.6, 0.2], [2.4, 0.5], [1.6, 0.6]], NEGRO);
  M([[1.6, 0.55], [2.3, 0.5], [2.1, 0.8], [1.75, 0.85]], 0x24303a, 0.024);
  M([[2.2, 0.4], [3.1, 0.35], [2.9, 0.5], [2.4, 0.62]], NEGRO, 0.024);
  // Mountain outline
  const mt = [[2.6, 1.2], [2.95, 1.55], [3.2, 1.3], [3.6, 1.75], [3.95, 1.35], [4.3, 1.6], [4.8, 1.2]];
  for (let i = 0; i < mt.length - 1; i++) {
    const a = mt[i], b = mt[i + 1];
    M([[a[0], a[1]], [b[0], b[1]], [b[0], b[1] + 0.035], [a[0], a[1] + 0.035]], 0x5a5f5c);
  }
  // Red sun with white streaks
  const sz = 4.2, sy = 2.45, r = 0.34;
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 8, b = a + Math.PI / 8;
    M([[sz - r * Math.cos(a), sy + r * Math.sin(a)], [sz + r * Math.cos(a), sy + r * Math.sin(a)],
       [sz + r * Math.cos(b), sy + r * Math.sin(b)], [sz - r * Math.cos(b), sy + r * Math.sin(b)]], 0xb8393a);
  }
  for (let i = 0; i < 3; i++) {
    const y = sy - 0.16 + i * 0.14;
    M([[sz - 0.1, y], [sz + 0.28, y + 0.03], [sz + 0.28, y + 0.05], [sz - 0.1, y + 0.025]], BLANCO, 0.026);
  }

  // Lamp and mast at the front right corner of the terrace
  caja(14.85, 14.92, 3.3, 5.3, 2.85, 2.92, 'metal', 0x4a4743);
  cuad([14.86, 5.22, 2.88], [14.86, 5.3, 2.88], [15.2, 5.75, 2.3], [15.2, 5.67, 2.3], 'metal', 0x4a4743);
  caja(15.06, 15.26, 5.64, 5.76, 1.8, 2.35, 'metal', 0x55524d);
  caja(13.6, 13.64, 3.3, 6.1, 3.3, 3.34, 'metal', 0x5a5650);

  // ---------- Back and hidden sides ----------
  rejilla(5.4, 14.8, 0.9, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.75, {vidrio: 0x34414a, marco: 0xc9c7bf, nx: 2, ny: 1, saliente: 0.04});
  }, {margenX: 0.45, margenY: 0.1});
  ventana('fondo', 1.5, 3.2, 1.0, 2.3, 14, {vidrio: 0x34414a, marco: 0xc9c7bf, nx: 2, ny: 1, saliente: 0.04});
  rejilla(5.8, 14.8, 4.0, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, UZ1, {vidrio: 0x34414a, marco: 0xc9c7bf, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0.05});
  ventana('izq', 7.6, 9.2, 4.1, 5.1, U0, {vidrio: 0x34414a, marco: 0xc9c7bf, nx: 2, ny: 1});
}
