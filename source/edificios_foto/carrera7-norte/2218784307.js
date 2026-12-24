export const medidas = { ancho: 28.7, fondo: 32.9, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb8725c, BR2 = 0xa2604c, CO = 0xa69b83, CO2 = 0x8f8672, MA = 0x3a2f29, RO = 0x85807a;
  const GL = [0xcfd4d4, 0x7f93a3, 0xdadcda, 0x5d6b78, 0xb9c2c6];
  const T = 14.6, AT = 17.0;
  const Y0 = k => 1.1 + 2.75 * k, Y1 = k => 2.7 + 2.75 * k;

  // ---------- helpers ----------
  // front window: transom + opening light + brick soldier course
  const win = (a0, a1, k, p, tipo, tono) => {
    const y0 = Y0(k), y1 = Y1(k), w = a1 - a0;
    ventana('frente', a0, a1, y0, y1, p, {vidrio: GL[tono % 5], marco: MA, grosor: 0.06, saliente: 0.06});
    if (tipo === 'ancha') {
      for (const f of [0.14, 0.87]) caja(a0 + w * f - 0.03, a0 + w * f + 0.03, y0, y1, p - 0.05, p + 0.02, 'metal', MA);
      caja(a0, a0 + w * 0.14, y0 + 0.4, y0 + 0.45, p - 0.05, p + 0.02, 'metal', MA);
      caja(a0 + w * 0.87, a1, y0 + 0.4, y0 + 0.45, p - 0.05, p + 0.02, 'metal', MA);
    } else if (tipo === 'lado') {
      caja(a0 + w * 0.76, a0 + w * 0.76 + 0.06, y0, y1, p - 0.05, p + 0.02, 'metal', MA);
      caja(a0 + w * 0.76, a1, y1 - 0.42, y1 - 0.37, p - 0.05, p + 0.02, 'metal', MA);
    } else {
      caja(a0, a1, y1 - 0.4, y1 - 0.34, p - 0.05, p + 0.02, 'metal', MA);
      caja(a0 + w * 0.5 - 0.025, a0 + w * 0.5 + 0.025, y1 - 0.37, y1, p - 0.05, p + 0.02, 'metal', MA);
    }
    pano('frente', a0 - 0.1, a1 + 0.1, y1 + 0.01, y1 + 0.23, p - 0.012, 'ladrillo', BR2);
  };
  const reja = (a0, a1, y0, y1, p, color, paso) => {
    const nx = Math.round((a1 - a0) / paso), ny = Math.round((y1 - y0) / paso);
    for (let i = 1; i < nx; i++) {
      const x = a0 + (a1 - a0) * i / nx;
      pano('frente', x - 0.013, x + 0.013, y0, y1, p - 0.07, 'liso', color);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      pano('frente', a0, a1, y - 0.013, y + 0.013, p - 0.07, 'liso', color);
    }
  };
  const panel = (a0, a1, y0, y1, p) => pano('frente', a0, a1, y0, y1, p - 0.02, 'concreto', CO);
  // concrete spandrel between floor k and k+1
  const entre = (a0, a1, k, p) => panel(a0, a1, Y1(k) + 0.02, Y0(k + 1) - 0.02, p);
  // glazed roof terrace
  const terraza = (x0, x1, z0, z1) => {
    const ya = 15.75, yb = 16.7, V = 0x71808a, n = Math.max(2, Math.round((x1 - x0) / 1.1));
    pano('frente', x0, x1, T, ya, z0, 'vidrio', V);
    inclinado(x0, x1, ya, z0, yb, z1, 'vidrio', 0x8b979c);
    for (const x of [x0, x1]) cuad([x, T, z0], [x, T, z1], [x, yb, z1], [x, ya, z0], 'vidrio', V);
    caja(x0, x1, ya - 0.04, ya + 0.04, z0 - 0.04, z0 + 0.04, 'metal', MA);
    caja(x0, x1, T, T + 0.08, z0 - 0.04, z0 + 0.04, 'metal', MA);
    for (let i = 0; i <= n; i++) {
      const x = Math.min(x1 - 0.03, Math.max(x0 + 0.03, x0 + (x1 - x0) * i / n));
      caja(x - 0.03, x + 0.03, T, ya, z0 - 0.04, z0 + 0.03, 'metal', MA);
      cuad([x - 0.03, ya + 0.02, z0], [x + 0.03, ya + 0.02, z0], [x + 0.03, yb + 0.02, z1], [x - 0.03, yb + 0.02, z1], 'metal', MA);
    }
  };
  // triangular brick balcony in the inner corner of each step
  const balcon = (xa, za, xb, zb, y0, y1) => {
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'ladrillo', BR);
    cuad([xa, y0, za], [xb, y0, zb], [xb, y0, (za + zb) / 2], [xb, y0, za], 'liso', 0xd8d4ca);
    cuad([xa, y1, za], [xb, y1, zb], [xb, y1, (za + zb) / 2], [xb, y1, za], 'concreto', CO2);
  };
  const chimenea = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', BR);
    const c = (x0 + x1) / 2, d = (z0 + z1) / 2;
    pano('frente', c - 0.2, c + 0.2, y1 - 0.85, y1 - 0.45, z0 - 0.015, 'liso', 0xd6d2c8);
    pano('frente', c - 0.12, c + 0.12, y1 - 0.77, y1 - 0.53, z0 - 0.03, 'liso', 0x1c1a19);
    pano('izq', d - 0.2, d + 0.2, y1 - 0.85, y1 - 0.45, x0 - 0.015, 'liso', 0xd6d2c8);
    pano('izq', d - 0.12, d + 0.12, y1 - 0.77, y1 - 0.53, x0 - 0.03, 'liso', 0x1c1a19);
    pano('der', d - 0.2, d + 0.2, y1 - 0.85, y1 - 0.45, x1 + 0.015, 'liso', 0xd6d2c8);
    pano('der', d - 0.12, d + 0.12, y1 - 0.77, y1 - 0.53, x1 + 0.03, 'liso', 0x1c1a19);
  };

  // ---------- massing ----------
  caja(17.6, 23.6, 0, 2.85, 0.3, 9.4, 'ladrillo', BR);      // right wing, recessed ground floor
  caja(23.6, 28.5, 0, 2.85, 0, 9.4, 'ladrillo', BR);
  caja(17.6, 28.5, 2.85, T, 0, 9.4, 'ladrillo', BR);
  caja(8.1, 17.6, 0, T, 3.5, 22.8, 'ladrillo', BR);         // middle
  caja(17.6, 24.6, 0, T, 9.4, 22.8, 'ladrillo', BR);
  caja(0.1, 8.1, 0, T, 6.7, 15, 'ladrillo', BR);            // left wing
  caja(3.5, 8.1, 0, T, 15, 22.8, 'ladrillo', BR);
  cuad([0.1, 0, 15], [3.5, 0, 23.2], [3.5, T, 23.2], [0.1, T, 15], 'ladrillo', BR);
  cuad([0.1, T, 15], [3.5, T, 15], [3.5, T, 19.1], [3.5, T, 23.2], 'concreto', RO);
  caja(3.5, 28.6, 0, T, 22.8, 31.9, 'ladrillo', BR);        // rear body
  caja(0.05, 3.5, 0, T, 23.4, 31.9, 'ladrillo', BR);

  // roof decks
  const R = T + 0.02;
  techo(17.7, 28.4, 0.1, 9.4, R, 'concreto', RO);
  techo(8.2, 17.6, 3.6, 22.8, R, 'concreto', RO);
  techo(17.6, 24.5, 9.4, 22.8, R, 'concreto', RO);
  techo(0.2, 8.1, 6.8, 15, R, 'concreto', RO);
  techo(3.6, 8.1, 15, 22.8, R, 'concreto', RO);
  techo(3.6, 28.5, 22.8, 31.8, R, 'concreto', RO);
  techo(0.15, 3.5, 23.5, 31.8, R, 'concreto', RO);

  // set-back penthouse floor
  const aticos = [[18.0, 27.9, 2.6, 9.0], [8.5, 17.3, 5.9, 22.4], [17.3, 24.2, 9.0, 22.4], [0.5, 8.5, 9.0, 14.7], [2.5, 26.5, 23.6, 29.8]];
  for (const [a, b, c, d] of aticos) {
    caja(a, b, T, AT - 0.35, c, d, 'ladrillo', BR);
    caja(a - 0.05, b + 0.05, AT - 0.35, AT, c - 0.05, d + 0.05, 'concreto', CO);
    techo(a + 0.1, b - 0.1, c + 0.1, d - 0.1, AT + 0.015, 'concreto', RO);
  }

  // ---------- RIGHT WING (z = 0) ----------
  for (let k = 0; k < 5; k++) {
    const p = k === 0 ? 0.3 : 0;
    win(18.3, 21.4, k, p, 'ancha', [3, 1, 2, 4, 0][k]);
    win(22.0, 23.4, k, p, 'n', [3, 2, 0, 3, 4][k]);
    win(26.55, 28.1, k, 0, 'n', [3, 1, 0, 1, 2][k]);
    ventana('izq', 1.3, 2.5, Y0(k), Y1(k), 17.6, {vidrio: GL[(k + 3) % 5], marco: MA, nx: 2});
  }
  entre(18.3, 21.4, 2, 0);
  panel(18.3, 21.4, 13.74, T, 0);
  panel(26.55, 28.1, 13.74, T, 0);
  reja(18.3, 21.4, Y0(0), Y1(0), 0.3, 0xd9d9d2, 0.27);
  reja(22.0, 23.4, Y0(0), Y1(0), 0.3, 0xd9d9d2, 0.27);
  reja(26.55, 28.1, Y0(0), Y1(0), 0, 0xd9d9d2, 0.27);
  reja(18.3, 21.4, Y0(1), Y1(1), 0, 0x4a3a2c, 0.32);
  // stone plinth
  caja(17.65, 23.6, 0, 0.5, 0.2, 0.35, 'concreto', CO);
  caja(23.6, 28.45, 0, 0.5, -0.1, 0.05, 'concreto', CO);
  // top: glazed terrace, brick dormer, right-hand terrace
  terraza(17.85, 24.65, 0.2, 2.6);
  caja(24.7, 26.6, T, 17.1, 0, 2.7, 'ladrillo', BR);
  ventana('frente', 25.0, 26.3, 14.75, 16.45, 0, {vidrio: GL[0], marco: MA, nx: 2});
  baranda('frente', 25.0, 26.3, 14.75, -0.08, {alto: 0.6, color: MA, cada: 0.16});
  caja(26.6, 27.2, T, 16.4, 0.5, 2.7, 'ladrillo', BR);
  baranda('frente', 26.6, 28.4, T, 0.1, {alto: 0.7, color: MA, cada: 0.3});
  ventana('frente', 27.25, 27.85, 14.7, 16.4, 2.6, {vidrio: GL[3], marco: MA});
  chimenea(17.65, 18.9, 2.7, 4.3, T, 18.2);
  // drainpipe
  caja(28.3, 28.4, 0, T, -0.09, 0.02, 'metal', 0xa8705c);

  // ---------- MIDDLE (z = 3.5) ----------
  const M = 3.5;
  for (let k = 0; k < 5; k++) {
    if (k > 0) win(9.0, 10.4, k, M, 'n', [0, 3, 2, 0, 2][k]);
    win(13.6, 14.8, k, M, 'n', [0, 3, 2, 0, 2][k]);
    win(15.5, 17.3, k, M, 'lado', [0, 3, 4, 1, 2][k]);
    ventana('izq', 4.4, 5.6, Y0(k), Y1(k), 8.1, {vidrio: GL[(k + 1) % 5], marco: MA, nx: 2});
  }
  entre(15.5, 17.3, 2, M);
  panel(15.5, 17.3, 13.74, T, M);
  panel(9.0, 10.4, 13.74, T, M);
  reja(13.6, 14.8, Y0(0), Y1(0), M, 0xc9c9c2, 0.28);
  reja(15.5, 17.3, Y0(0), Y1(0), M, 0xc9c9c2, 0.28);
  balcon(15.3, 3.5, 17.6, 2.05, 11.0, 12.05);
  balcon(15.3, 3.5, 17.6, 2.05, 2.78, 3.8);
  caja(13.3, 17.6, 0, 0.5, 3.4, 3.55, 'concreto', CO);
  // dark lobby window beside the entrance
  ventana('frente', 8.5, 10.4, 0.7, 2.7, M, {vidrio: 0x2f363b, marco: MA, nx: 3});
  pano('frente', 8.4, 10.5, 2.72, 2.95, M - 0.012, 'ladrillo', BR2);

  // entrance portal, stepped concrete
  const P = 2.6;
  caja(10.7, 11.2, 0, 2.75, P, 3.55, 'concreto', CO);
  caja(12.8, 13.3, 0, 2.75, P, 3.55, 'concreto', CO);
  caja(10.7, 13.3, 2.75, 3.95, P, 3.55, 'concreto', CO);
  caja(11.05, 12.95, 3.95, 4.4, P, 3.55, 'concreto', CO);
  aviso('frente', 11.2, 12.8, 3.35, 3.8, P - 0.02, 'ALTAMISA', {fondo: CO, tinta: 0x3a3128});
  aviso('frente', 11.6, 12.4, 3.03, 3.33, P - 0.02, '140-71', {fondo: CO, tinta: 0x3a3128});
  // red panelled doors
  const RJ = 0xa8321f;
  caja(11.2, 12.8, 0, 2.75, 3.42, 3.52, 'liso', RJ);
  rejilla(11.75, 12.7, 0.3, 2.55, 4, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 3.405, 'vidrio', 0x4a3a36);
  }, {margenX: 0.04, margenY: 0.05});
  pano('frente', 11.22, 11.65, 0.1, 2.65, 3.405, 'vidrio', 0x2d3032);
  caja(12.2, 12.25, 0, 2.7, 3.37, 3.44, 'liso', 0x7a2216);

  // top
  terraza(8.3, 12.35, 3.7, 5.9);
  chimenea(12.4, 13.7, 3.5, 5.0, T, 18.0);
  chimenea(12.7, 14.0, 5.3, 6.8, T, 18.4);
  terraza(13.85, 17.5, 3.7, 5.9);
  chimenea(8.15, 9.4, 6.1, 7.7, T, 18.4);
  caja(13.05, 13.12, 4.4, T, 3.44, 3.52, 'metal', 0x9c5f4c);

  // ---------- LEFT WING (z = 6.7) ----------
  const L = 6.7;
  for (let k = 0; k < 5; k++) {
    win(0.75, 2.65, k, L, k === 0 ? 'n' : 'lado', [3, 1, 1, 2, 4][k]);
    win(4.75, 5.85, k, L, 'n', [0, 2, 0, 2, 0][k]);
    win(6.2, 7.85, k, L, 'lado', [3, 1, 0, 4, 3][k]);
  }
  for (const k of [2, 3]) entre(0.75, 2.65, k, L);
  panel(0.75, 2.65, 13.74, T, L);
  entre(6.2, 7.85, 2, L);
  panel(6.2, 7.85, 13.74, T, L);
  reja(0.75, 2.65, Y0(0), Y1(0), L, 0xc9c9c2, 0.27);
  reja(4.75, 5.85, Y0(0), Y1(0), L, 0xc9c9c2, 0.27);
  reja(6.2, 7.85, Y0(0), Y1(0), L, 0xc9c9c2, 0.27);
  balcon(5.95, 6.7, 8.1, 4.1, 11.0, 12.05);
  balcon(5.95, 6.7, 8.1, 4.1, 2.78, 3.8);
  caja(0.2, 8.1, 0, 0.5, 6.6, 6.75, 'concreto', CO);
  caja(0.3, 0.41, 0, T, 6.6, 6.72, 'metal', 0x5f6a5c);
  // top
  terraza(0.3, 2.85, 6.9, 9.0);
  caja(2.9, 4.4, T, 17.1, 6.7, 9.1, 'ladrillo', BR);
  ventana('frente', 3.1, 4.2, 14.75, 16.45, L, {vidrio: GL[0], marco: MA, nx: 2});
  baranda('frente', 3.1, 4.2, 14.75, L - 0.08, {alto: 0.6, color: MA, cada: 0.16});
  terraza(4.45, 8.05, 6.9, 9.0);

  // ---------- inferred sides and rear ----------
  for (let k = 0; k < 5; k++) {
    const y0 = Y0(k), y1 = Y1(k);
    // light court on the right
    for (const z of [11, 14.6, 18.2]) ventana('der', z, z + 1.8, y0, y1, 24.6, {vidrio: GL[(k + Math.floor(z)) % 5], marco: MA, nx: 2});
    // rear facade
    const cols = [[1.0, 2.8], [4.6, 7.4], [8.8, 10.2], [12.0, 14.8], [16.4, 17.8], [19.4, 22.2], [24.8, 27.2]];
    cols.forEach(([a, b], i) => {
      ventana('fondo', a, b, y0, y1, 31.9, {vidrio: GL[(k * 2 + i) % 5], marco: MA, nx: b - a > 2 ? 3 : 2});
      if (k === 2 && b - a > 2) pano('fondo', a, b, y1 + 0.02, Y0(3) - 0.02, 31.92, 'concreto', CO);
    });
  }
  for (const [a, b] of [[4, 8], [10.5, 14.5], [17, 21]]) ventana('fondo', a, b, 14.9, 16.4, 29.8, {vidrio: GL[1], marco: MA, nx: 4});
  baranda('fondo', 0.2, 28.4, T, 31.75, {alto: 0.9, color: MA, cada: 0.5});
  chimenea(9.5, 10.9, 25, 26.4, AT - 0.1, 18.3);
  chimenea(20.5, 21.9, 25, 26.4, AT - 0.1, 18.3);
  // stair and lift housing
  caja(14.5, 18.5, AT - 0.1, 18.3, 13, 17, 'ladrillo', BR);
  techo(14.6, 18.4, 13.1, 16.9, 18.32, 'concreto', RO);
}
