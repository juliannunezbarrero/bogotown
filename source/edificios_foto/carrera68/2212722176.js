export const medidas = { ancho: 42.2, fondo: 218.9, alto: 16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BE = 0xd6c7a6, BE2 = 0xb5a587, JO = 0x8a7c64, CO = 0xa9a696, CO2 = 0x8b887b;
  const VI = 0x39444c, MA = 0x5b6163, FA = 0xa7b6b0, TE = 0x8f918c, BL = 0xd9dad5;

  // Outline of the long nave (its sides are slightly skewed)
  const XL = z => 0.3 + 0.02573 * (z - 7.1);
  const XR = z => z <= 55 ? 37.45 + 0.0025 * (z - 16) : 37.55 + 0.01877 * (z - 55);

  const muro = (p, q, y0, y1, mat, col) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  const plano = (p, y, mat, col) =>
    cuad([p[0][0], y, p[0][1]], [p[1][0], y, p[1][1]], [p[2][0], y, p[2][1]], [p[3][0], y, p[3][1]], mat, col);
  const prisma = (p, y0, y1, mat, col, colTecho) => {
    for (let i = 0; i < 4; i++) muro(p[i], p[(i + 1) % 4], y0, y1, mat, col);
    plano(p, y1, mat, colTecho);
    if (y0 > 0) plano(p, y0, mat, col);
  };
  // Oblique strip glazing with mullions; o = outward normal
  const vidriera = (p, q, y0, y1, nx, ny, o, marco) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const at = (t, d) => [p[0] + dx * t + o[0] * d, p[1] + dz * t + o[1] * d];
    muro(at(0, 0.04), at(1, 0.04), y0, y1, 'vidrio', VI);
    const w = 0.08 / L;
    for (let i = 0; i <= nx; i++) {
      const t = (i / nx) * (1 - w);
      muro(at(t, 0.08), at(t + w, 0.08), y0, y1, 'metal', marco);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0 - 0.06) * j / ny;
      muro(at(0, 0.08), at(1, 0.08), y, y + 0.06, 'metal', marco);
    }
  };

  // ---------- LONG NAVE: core, stone side volumes, overhanging roof ----------
  prisma([[XL(16.3) + 1.8, 16.3], [35.65, 16.3], [35.65, 55], [XL(55) + 1.8, 55]], 0, 11.9, 'concreto', CO2, TE);
  prisma([[XL(55) + 1.8, 55], [XR(55.01) - 1.8, 55], [XR(186.5) - 1.8, 186.5], [XL(186.5) + 1.8, 186.5]], 0, 11.9, 'concreto', CO2, TE);
  prisma([[XL(20) + 0.25, 20], [37.2, 20], [37.2, 55], [XL(55) + 0.25, 55]], 0, 9.2, 'concreto', BE, TE);
  prisma([[33, 18.2], [37.2, 18.2], [37.2, 20], [33, 20]], 0, 9.2, 'concreto', BE, TE);
  prisma([[XL(55) + 0.25, 55], [XR(55.01) - 0.25, 55], [XR(186.8) - 0.25, 186.8], [XL(186.8) + 0.25, 186.8]], 0, 9.2, 'concreto', BE, TE);
  prisma([[XL(16), 16], [XR(16), 16], [XR(55), 55], [XL(55), 55]], 11.9, 12.5, 'concreto', CO, TE);
  prisma([[XL(55), 55], [XR(55), 55], [XR(187), 187], [XL(187), 187]], 11.9, 12.5, 'concreto', CO, TE);

  // Rooftop skylights
  for (let i = 0; i < 9; i++) {
    const z = 30 + i * 17;
    caja(14, 27, 12.5, 13.1, z, z + 3, 'metal', 0xb4b9b7);
    techo(14.3, 26.7, z + 0.3, z + 2.7, 13.13, 'vidrio', VI);
  }

  // ---------- FRONT: concrete corner wall ----------
  caja(31.5, 37.45, 0, 12.5, 16, 16.65, 'concreto', CO);
  for (let y = 1.2; y < 12.2; y += 1.2) pano('frente', 31.5, 37.45, y, y + 0.035, 15.98, 'concreto', CO2);
  pano('frente', 34.4, 34.43, 0, 12.5, 15.98, 'concreto', CO2);
  pano('frente', 36.3, 37.0, 3.2, 3.5, 15.96, 'liso', 0x2f6b57);

  // Clerestory above the stone volume, with greenish metal fascia
  pano('frente', 4.2, 31.5, 11.85, 12.5, 15.97, 'metal', FA);
  rejilla(4.3, 31.4, 10.05, 11.85, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 16.3, {vidrio: VI, marco: MA, nx: 3, ny: 4});
  }, {margenX: 0.15, margenY: 0});
  for (let i = 1; i < 5; i++) {
    const x = 4.3 + 27.1 * i / 5;
    caja(x - 0.13, x + 0.13, 10, 11.9, 16.1, 16.3, 'metal', BL);
  }

  // ---------- FRONT: oblique stone volume ----------
  const O = [9.05, 0.37], U = [0.8741, 0.4856], N = [0.4856, -0.8741], LF = 25.7;
  const F = (s, d) => [O[0] + U[0] * s + N[0] * d, O[1] + U[1] * s + N[1] * d];
  const J = F(LF, 0), E1 = [4.0, 8.2];
  const R0 = 10.3, R1 = 22.2, Y0 = 6.95, Y1 = 7.95, H = 10;
  muro(F(0, 0), J, 0, Y0, 'concreto', BE);
  muro(F(0, 0), J, Y1, H, 'concreto', BE);
  muro(F(0, 0), F(R0, 0), Y0, Y1, 'concreto', BE);
  muro(F(R1, 0), J, Y0, Y1, 'concreto', BE);
  muro(J, [J[0], 16.3], 0, H, 'concreto', BE);

  // Recessed ribbon window
  const RD = -0.7;
  plano([F(R0, 0), F(R1, 0), F(R1, RD), F(R0, RD)], Y0, 'concreto', BE2);
  plano([F(R0, 0), F(R1, 0), F(R1, RD), F(R0, RD)], Y1, 'concreto', BE2);
  muro(F(R0, 0), F(R0, RD), Y0, Y1, 'concreto', BE2);
  muro(F(R1, 0), F(R1, RD), Y0, Y1, 'concreto', BE2);
  vidriera(F(R0, RD), F(R1, RD), Y0, Y1, 12, 2, N, MA);
  // Column inside the ribbon
  prisma([F(17.0, -0.15), F(17.4, -0.15), F(17.4, -0.55), F(17.0, -0.55)], Y0, Y1, 'concreto', BE, BE);

  // Stone courses and main joints
  for (let i = 1; i < 20; i++) {
    const y = i * 0.5;
    if (y > 6.9 && y < 8) continue;
    const fuerte = i === 6 || i === 10 || i === 16;
    muro(F(0, 0.025), F(LF, 0.025), y, y + (fuerte ? 0.06 : 0.018), 'liso', fuerte ? JO : 0xc2b291);
  }
  for (const s of [7.3, 17.2]) {
    if (s < R0) muro(F(s, 0.035), F(s + 0.05, 0.035), 0, H, 'liso', JO);
    else {
      muro(F(s, 0.035), F(s + 0.05, 0.035), 0, Y0, 'liso', JO);
      muro(F(s, 0.035), F(s + 0.05, 0.035), Y1, H, 'liso', JO);
    }
  }
  for (const y of [3, 5, 8]) pano('der', J[1], 16, y, y + 0.06, J[0] + 0.025, 'liso', JO);

  // Roof and soffit of the wedge
  const q1 = [F(0, 0), J, [J[0], 16.3], [O[0], 16.3]];
  const q2 = [F(0, 0), [O[0], 16.3], [4.0, 16.3], E1];
  plano(q1, H, 'concreto', TE);
  plano(q2, H, 'concreto', TE);
  plano(q1, 8.9, 'concreto', BE2);
  plano(q2, 8.9, 'concreto', BE2);

  // ---------- CORNER ENTRANCE between stone volume and tower ----------
  const V = [-0.542, 0.8404], M = [-0.8404, -0.542];
  const I0 = F(2.2, 0), I1 = [4.2, 11.93];
  const E = (t, k) => [O[0] + V[0] * t + U[0] * k, O[1] + V[1] * t + U[1] * k];
  muro(F(0, 0), E1, 8.9, H, 'concreto', BE);
  prisma([E(0, 0), E(0, 2.2), E(0.6, 2.2), E(0.6, 0)], 0, 8.95, 'concreto', BE, BE);
  muro(I0, I1, 0, 8.9, 'concreto', CO);
  // Intermediate slab / balcony
  const balcon = [F(0, 0), I0, I1, E1];
  plano(balcon, 4.4, 'concreto', CO2);
  plano(balcon, 5.0, 'concreto', CO);
  muro(F(0, 0), E1, 4.4, 5.0, 'concreto', CO);
  const D = t => [I0[0] + (I1[0] - I0[0]) * t, I0[1] + (I1[1] - I0[1]) * t];
  vidriera(D(0.08), D(0.96), 5.1, 8.7, 7, 3, M, MA);
  vidriera(D(0.1), D(0.4), 0.05, 3.4, 4, 2, M, MA);
  vidriera(D(0.5), D(0.8), 0.05, 3.4, 4, 2, M, MA);

  // ---------- TOWER ----------
  caja(0.4, 4.0, 0, 16, 7.2, 11, 'concreto', CO);
  caja(0.75, 4.2, 0, 12.5, 10.9, 20.1, 'concreto', CO);
  for (let y = 2; y < 15.5; y += 2) {
    pano('frente', 0.4, 4.0, y, y + 0.03, 7.18, 'concreto', CO2);
    pano('izq', 7.2, 11, y, y + 0.03, 0.38, 'concreto', CO2);
    if (y > 10) pano('der', 7.2, 11, y, y + 0.03, 4.02, 'concreto', CO2);
  }
  // Emblem: dark panel, concrete wedge and light-blue disc
  pano('frente', 0.4, 4.0, 13.2, 16, 7.16, 'liso', 0x2b2d30);
  cuad([0.9, 13.2, 7.13], [3.1, 13.2, 7.13], [2.1, 15.0, 7.13], [1.9, 15.0, 7.13], 'concreto', CO);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = a + Math.PI / 8, c = a + Math.PI / 4, r = 0.62, cx = 2.0, cy = 15.25;
    cuad([cx, cy, 7.1], [cx + r * Math.cos(a), cy + r * Math.sin(a), 7.1],
      [cx + r * Math.cos(b), cy + r * Math.sin(b), 7.1],
      [cx + r * Math.cos(c), cy + r * Math.sin(c), 7.1], 'liso', 0x62b9cc);
  }

  // ---------- RIGHT SIDE, front part ----------
  ventana('der', 16.75, 18.1, 0.6, 11.7, 35.65, {vidrio: VI, marco: MA, nx: 1, ny: 9});
  rejilla(18.4, 54.8, 9.25, 11.8, 7, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 35.65, {vidrio: VI, marco: MA, nx: 4, ny: 3});
  }, {margenX: 0.1, margenY: 0});
  for (let z = 19.5; z < 55; z += 6) caja(36.6, 36.9, 9.2, 11.9, z, z + 0.3, 'concreto', CO);
  for (const y of [3, 5, 7]) {
    pano('der', 18.2, 37.2, y, y + 0.06, 37.225, 'liso', JO);
    pano('frente', 35.7, 37.2, y, y + 0.06, 18.175, 'liso', JO);
  }
  pano('der', 18.2, 36, 0, 0.6, 37.23, 'concreto', CO);
  pano('der', 18.9, 19.5, 3.3, 3.6, 37.25, 'liso', 0x2f6b57);

  // ---------- SIDE ENTRANCE PORTAL ----------
  caja(35.7, 40.9, 0, 10, 37.2, 54.5, 'concreto', CO);
  caja(37.1, 40.9, 9.1, 10, 36, 37.2, 'concreto', CO);
  caja(40.4, 40.9, 0, 9.1, 36, 37.2, 'concreto', CO);
  caja(37.1, 37.6, 0, 9.1, 36, 37.2, 'concreto', BE);
  ventana('frente', 37.7, 40.3, 6.7, 9.0, 37.2, {vidrio: VI, marco: BL, nx: 2, ny: 4});
  pano('frente', 37.6, 40.4, 5.1, 6.6, 37.15, 'liso', BL);
  ventana('frente', 37.7, 40.3, 2.6, 5.0, 37.2, {vidrio: VI, marco: BL, nx: 2, ny: 4});
  ventana('frente', 37.7, 38.95, 0.05, 2.5, 37.2, {vidrio: VI, marco: BL, nx: 1, ny: 3});
  ventana('frente', 39.05, 40.3, 0.05, 2.5, 37.2, {vidrio: VI, marco: BL, nx: 1, ny: 3});
  rejilla(39, 54, 0, 10, 3, 1, (a0, a1) => {
    ventana('der', a0, a1, 6.7, 8.2, 40.9, {vidrio: VI, marco: MA, nx: 3, ny: 1});
    ventana('der', a0, a1, 2.4, 3.9, 40.9, {vidrio: VI, marco: MA, nx: 3, ny: 1});
  }, {margenX: 0.4, margenY: 0});

  // ---------- LONG SIDES ----------
  const der = [1, 0], izq = [-1, 0];
  const RW = z => XR(z) - 0.25, LW = z => XL(z) + 0.25;
  const NB = 22, PB = 131.4 / NB;
  for (let i = 0; i < NB; i++) {
    const a = 55.2 + i * PB, b = a + PB, m = 0.12;
    vidriera([XR(a + m) - 1.8, a + m], [XR(b - m) - 1.8, b - m], 9.25, 11.8, 4, 3, der, MA);
    vidriera([RW(a), a], [RW(b), b], 5.2, 6.4, 4, 1, der, MA);
    vidriera([RW(a + 0.5), a + 0.5], [RW(b - 0.5), b - 0.5], 0.6, 2.6, 3, 2, der, MA);
    caja(RW(a) - 0.75, RW(a) - 0.45, 9.2, 11.9, a, a + 0.3, 'concreto', CO);
  }
  const NL = 28, PL = 165.8 / NL;
  for (let i = 0; i < NL; i++) {
    const a = 20.5 + i * PL, b = a + PL, m = 0.12;
    vidriera([XL(a + m) + 1.8, a + m], [XL(b - m) + 1.8, b - m], 9.25, 11.8, 4, 3, izq, MA);
    if (i > 2) {
      vidriera([LW(a), a], [LW(b), b], 5.2, 6.4, 4, 1, izq, MA);
      vidriera([LW(a + 0.5), a + 0.5], [LW(b - 0.5), b - 0.5], 0.6, 2.6, 3, 2, izq, MA);
    }
    caja(LW(a) + 0.45, LW(a) + 0.75, 9.2, 11.9, a, a + 0.3, 'concreto', CO);
  }
  for (const y of [3.4, 7.8]) {
    muro([RW(55.1) + 0.03, 55.1], [RW(186.7) + 0.03, 186.7], y, y + 0.06, 'liso', JO);
    muro([LW(20.1) - 0.03, 20.1], [LW(186.7) - 0.03, 186.7], y, y + 0.06, 'liso', JO);
  }

  // ---------- BACK ----------
  rejilla(7, 38, 9.3, 11.8, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 186.5, {vidrio: VI, marco: MA, nx: 4, ny: 3});
  }, {margenX: 0.12, margenY: 0});
  rejilla(21.5, 39, 0, 9, 4, 1, (a0, a1) => {
    ventana('fondo', a0, a1, 5.2, 6.4, 186.8, {vidrio: VI, marco: MA, nx: 3, ny: 1});
    ventana('fondo', a0, a1, 0.8, 2.6, 186.8, {vidrio: VI, marco: MA, nx: 3, ny: 1});
  }, {margenX: 0.4, margenY: 0});
  caja(10.4, 20, 0, 8, 186.5, 215, 'concreto', CO);
  caja(10.4, 20, 8, 8.4, 214.7, 215, 'concreto', CO);
  caja(10.4, 10.7, 8, 8.4, 186.8, 214.7, 'concreto', CO);
  caja(19.7, 20, 8, 8.4, 186.8, 214.7, 'concreto', CO);
  rejilla(188.5, 214, 0, 8, 5, 1, (a0, a1) => {
    for (const y of [1, 5]) {
      ventana('izq', a0, a1, y, y + 1.6, 10.4, {vidrio: VI, marco: MA, nx: 3, ny: 1});
      ventana('der', a0, a1, y, y + 1.6, 20, {vidrio: VI, marco: MA, nx: 3, ny: 1});
    }
  }, {margenX: 0.6, margenY: 0});
  ventana('fondo', 11.4, 19, 5, 6.6, 215, {vidrio: VI, marco: MA, nx: 5, ny: 1});
  ventana('fondo', 13.5, 17, 0.05, 2.8, 215, {vidrio: VI, marco: MA, nx: 3, ny: 2});
}
