export const medidas = { ancho: 18.0, fondo: 27.8, alto: 20.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa8694c, BD = 0x8a5039, BL = 0xb37456, DK = 0x2b2623, GL = 0x3b474d, GC = 0x9fb1ba;
  const CO = 0xa39c90, GREEN = 0x4d7a35;
  const X0 = 4.05, X1 = 17.8, F = 0.1, W = 0.1, WZ = 5.4, BK = 27.6;
  const Y1 = 4.4, FH = 2.72, N = 5, R = Y1 + FH * N, P = R + 0.85;

  // ---------- MASSING ----------
  // upper floors
  caja(X0, X1, Y1, R, F, 15.8, 'ladrillo', B);
  caja(X0, 15.9, Y1, R, 15.8, 19.3, 'ladrillo', B);
  caja(X0, X1, Y1, R, 19.3, BK, 'ladrillo', B);
  caja(W, X0, 0, R, WZ, BK, 'ladrillo', B);
  // ground floor, set back at the front
  caja(X0, X1, 0, Y1, 1.7, 15.8, 'ladrillo', B);
  caja(X0, 15.9, 0, Y1, 15.8, 19.3, 'ladrillo', B);
  caja(X0, X1, 0, Y1, 19.3, BK, 'ladrillo', B);

  // ---------- RAISED BASE, ENTRANCE STAIR, GARAGE ----------
  caja(X0, 5.2, 0, 1.5, F, 1.7, 'ladrillo', B);
  caja(7.0, 7.4, 0, 1.5, F, 1.7, 'ladrillo', B);
  caja(7.4, 9.6, 1.35, 1.5, F, 1.7, 'ladrillo', BD);
  caja(9.6, X1, 0, 1.5, F, 1.7, 'ladrillo', B);
  for (let i = 0; i < 8; i++) {
    const z = -0.9 + i * 0.28;
    caja(5.2, 7.0, i * 0.1875, (i + 1) * 0.1875, z, 1.7, 'concreto', i % 2 ? 0x8f887d : 0x989186);
  }
  // sloping brick cheek of the stair
  caja(7.0, 7.3, 0, 0.35, -1.1, F, 'ladrillo', B);
  cuad([7.0, 0.35, -1.1], [7.0, 0.35, F], [7.0, 1.5, F], [7.0, 0.4, -1.1], 'ladrillo', B);
  cuad([7.3, 0.35, -1.1], [7.3, 0.35, F], [7.3, 1.5, F], [7.3, 0.4, -1.1], 'ladrillo', B);
  inclinado(7.0, 7.3, 0.4, -1.1, 1.5, F, 'ladrillo', BL);
  // metal handrail
  caja(7.12, 7.17, 0.3, 1.3, -1.08, -1.03, 'metal', 0xc4c7c8);
  caja(7.12, 7.17, 0.8, 1.85, -0.5, -0.45, 'metal', 0xc4c7c8);
  caja(7.12, 7.17, 1.4, 2.4, 0.08, 0.13, 'metal', 0xc4c7c8);
  cuad([7.11, 1.22, -1.08], [7.11, 2.34, 0.13], [7.11, 2.42, 0.13], [7.11, 1.30, -1.08], 'metal', 0xc4c7c8);
  cuad([7.18, 1.22, -1.08], [7.18, 2.34, 0.13], [7.18, 2.42, 0.13], [7.18, 1.30, -1.08], 'metal', 0xc4c7c8);
  cuad([7.11, 1.30, -1.08], [7.18, 1.30, -1.08], [7.18, 2.42, 0.13], [7.11, 2.42, 0.13], 'metal', 0xd0d3d4);
  baranda('frente', 7.4, 9.6, 1.5, 0.15, {alto: 0.85, color: 0x5a534d, cada: 0.2});
  // garage gate with diagonal timber slats
  caja(7.4, 9.6, 0, 1.35, 1.0, 1.7, 'liso', 0x2c1c14);
  for (let s = -1.2; s < 2.1; s += 0.24) {
    const t0 = Math.max(0, -s), t1 = Math.min(1.35, 2.08 - s);
    if (t1 - t0 > 0.12) {
      cuad([7.4 + s + t0, t0, 0.97], [7.52 + s + t0, t0, 0.97],
           [7.52 + s + t1, t1, 0.97], [7.4 + s + t1, t1, 0.97], 'liso', 0x80573d);
    }
  }
  // planter in front of the right half
  caja(10.6, X1, 0, 1.05, -1.3, F, 'ladrillo', B);
  caja(10.55, X1, 1.05, 1.13, -1.35, F, 'ladrillo', BD);
  for (let i = 0; i < 12; i++) {
    const x = 10.75 + i * 0.575;
    caja(x, x + 0.57, 1.1, 1.4 + ((i * 7) % 5) * 0.05, -1.15 + (i % 3) * 0.06, -0.15, 'liso', i % 2 ? GREEN : 0x3e682d);
  }

  // ---------- GROUND FLOOR ----------
  caja(X0, 4.55, 1.5, Y1, F, 0.65, 'ladrillo', B);
  caja(9.6, 11.0, 1.5, Y1, F, 1.7, 'ladrillo', B);
  caja(11.0, X1, 1.5, Y1, 1.1, 1.7, 'ladrillo', B);
  caja(17.4, X1, 1.5, Y1, F, 1.1, 'ladrillo', B);
  ventana('frente', 4.6, 5.5, 1.55, 4.2, 1.7, {vidrio: GL, marco: DK});
  ventana('frente', 5.5, 6.9, 1.55, 4.2, 1.7, {vidrio: 0x30393c, marco: DK, nx: 2, grosor: 0.09});
  ventana('frente', 6.9, 9.55, 1.55, 4.2, 1.7, {vidrio: GL, marco: DK, nx: 2});
  caja(6.68, 6.73, 2.3, 3.1, 1.58, 1.7, 'metal', 0xc4c7c8);
  ventana('frente', 11.1, 17.3, 2.15, 4.15, 1.1, {vidrio: 0x2f393e, marco: DK, nx: 5});
  // shadowed soffit edge and soldier course
  caja(X0, X1, Y1, Y1 + 0.22, 0.05, F, 'ladrillo', BD);

  // ---------- WINDOW WITH BRICK SILL ----------
  function win(c, a0, a1, y0, y1, p, o) {
    ventana(c, a0, a1, y0, y1, p, o);
    const d = 0.07, s0 = y0 - 0.13;
    if (c === 'frente') caja(a0 - 0.06, a1 + 0.06, s0, y0, p - d, p, 'ladrillo', BD);
    else if (c === 'fondo') caja(a0 - 0.06, a1 + 0.06, s0, y0, p, p + d, 'ladrillo', BD);
    else if (c === 'izq') caja(p - d, p, s0, y0, a0 - 0.06, a1 + 0.06, 'ladrillo', BD);
    else caja(p, p + d, s0, y0, a0 - 0.06, a1 + 0.06, 'ladrillo', BD);
  }

  // ---------- UPPER FLOORS ----------
  for (let f = 0; f < N; f++) {
    const y = Y1 + f * FH, a = y + 0.78, b = y + 2.3;
    const light = f === 0 ? GC : GL;
    // main facade: corner window, slot, square window, right window
    win('frente', X0 + 0.05, 7.3, a, b, F, {vidrio: f === 0 ? 0x74817f : GL, marco: DK, nx: 3});
    win('izq', F + 0.05, 1.25, a, b, X0, {vidrio: GL, marco: DK});
    win('frente', 8.8, 9.48, a, b, F, {vidrio: f % 2 ? 0x66777d : GL, marco: DK});
    win('frente', 11.1, 13.05, a, b, F, {vidrio: f === 4 ? GC : light, marco: DK, nx: 2});
    win('frente', 15.75, 17.45, a, b, F, {vidrio: light, marco: DK, nx: 2});
    // left return and rear-left wing
    win('izq', 2.7, 4.2, a, b, X0, {vidrio: GL, marco: DK, nx: 2});
    win('frente', 1.3, 2.7, a, b, WZ, {vidrio: GL, marco: DK, nx: 2});
    [[6.6, 8.4], [10.0, 10.8], [12.6, 14.4], [16.2, 17.0], [18.8, 20.6], [23.4, 25.2]].forEach(function (w) {
      win('izq', w[0], w[1], a, b, W, {vidrio: GL, marco: DK, nx: w[1] - w[0] > 1 ? 2 : 1});
    });
    // rear facade
    [[1.4, 3.6], [5.6, 7.8], [9.3, 10.1], [11.4, 13.6], [15.0, 17.0]].forEach(function (w) {
      win('fondo', w[0], w[1], a, b, BK, {vidrio: GL, marco: DK, nx: w[1] - w[0] > 1 ? 2 : 1});
    });
    // light well on the right side
    win('der', 16.8, 18.3, a, b, 15.9, {vidrio: GL, marco: DK, nx: 2});
  }
  // rear and side ground-floor openings
  [[1.4, 3.6], [5.6, 7.8], [11.4, 13.6], [15.0, 17.0]].forEach(function (w) {
    win('fondo', w[0], w[1], 1.6, 3.6, BK, {vidrio: GL, marco: DK, nx: 2});
  });
  [[6.6, 8.4], [12.6, 14.4], [18.8, 20.6], [23.4, 25.2]].forEach(function (w) {
    win('izq', w[0], w[1], 2.1, 3.6, W, {vidrio: GL, marco: DK, nx: 2});
  });

  // vertical brick ribs right of the square windows
  for (let i = 0; i < 4; i++) {
    const x = 13.5 + i * 0.24;
    caja(x, x + 0.13, Y1 + 0.22, P, F - 0.13, F, 'ladrillo', i % 2 ? BL : B);
  }
  // corbelled brick ledge below the right bay
  caja(14.3, 16.6, 4.62, 4.75, -0.12, F, 'ladrillo', BD);
  caja(14.3, 16.6, 4.75, 4.88, -0.22, F, 'ladrillo', B);
  caja(14.3, 16.6, 4.88, 5.02, -0.32, F, 'ladrillo', BD);

  // ---------- ROOF AND PARAPETS ----------
  const T = 0.22;
  function wall(x0, x1, z0, z1) {
    caja(x0, x1, R, P, z0, z1, 'ladrillo', B);
    caja(x0, x1, P, P + 0.08, z0, z1, 'ladrillo', BD);
  }
  wall(X0, X1, F, F + T);
  wall(X0, X0 + T, F + T, WZ);
  wall(W, X0 + T, WZ, WZ + T);
  wall(W, W + T, WZ + T, BK - T);
  wall(W, X1, BK - T, BK);
  wall(X1 - T, X1, F + T, 15.8);
  wall(15.9 - T, X1 - T, 15.8 - T, 15.8);
  wall(15.9 - T, 15.9, 15.8, 19.3);
  wall(15.9 - T, X1 - T, 19.3, 19.3 + T);
  wall(X1 - T, X1, 19.3, BK - T);
  const RC = 0x8b8780;
  techo(X0 + T, X1 - T, F + T, 15.8 - T, R + 0.03, 'concreto', RC);
  techo(X0 + T, 15.9 - T, 15.8 - T, 19.3 + T, R + 0.03, 'concreto', RC);
  techo(X0 + T, X1 - T, 19.3 + T, BK - T, R + 0.03, 'concreto', RC);
  techo(W + T, X0 + T, WZ + T, BK - T, R + 0.03, 'concreto', RC);
  // stair and lift housing
  caja(8.0, 12.2, R, 20.5, 13.0, 18.2, 'ladrillo', B);
  caja(7.9, 12.3, 20.5, 20.7, 12.9, 18.3, 'concreto', CO);
  pano('frente', 8.6, 9.5, R + 0.05, R + 2.1, 12.98, 'metal', 0x5d5f60);
  ventana('frente', 10.4, 11.6, R + 1.2, R + 1.9, 13.0, {vidrio: GL, marco: DK, nx: 2});
  // chimneys / vents
  caja(5.2, 6.0, R, R + 1.5, 9.0, 9.8, 'ladrillo', BD);
  caja(14.2, 15.0, R, R + 1.5, 22.0, 22.8, 'ladrillo', BD);
}
