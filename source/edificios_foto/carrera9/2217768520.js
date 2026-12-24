export const medidas = { ancho: 11.5, fondo: 40.8, alto: 22.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3704b, BR2 = 0x8a5a3c, GR = 0xa6a8ad, GR2 = 0x8c8e94, BAL = 0xc3c5ca;
  const NEG = 0x2b2b2e, VID = 0x74828c, MAR = 0xc4c8ca, MET = 0xb4b8bb, ROOF = 0x85827c;
  const PB = 3.0, HP = 2.65, N = 6, R = PB + N * HP, T = R + 0.8;
  const XI = 0.3, XD = 11.2, XB = 6.8, ZC = 7.86, ZM = 23.8, ZF = 40.4, D = 1.7;
  const ux = 0.8834, uz = 0.4686;
  // Oblique street front: s along the facade, d inward from the lot line
  const P = (s, d) => [ux * s - uz * d, uz * s + ux * d];
  const v = (q, y) => [q[0], y, q[1]];

  function prisma(pts, y0, y1, mat, col){
    for (let i = 0; i < 4; i++){
      const a = pts[i], b = pts[(i + 1) % 4];
      cuad(v(a, y0), v(b, y0), v(b, y1), v(a, y1), mat, col);
    }
    cuad(v(pts[0], y1), v(pts[1], y1), v(pts[2], y1), v(pts[3], y1), mat, col);
    cuad(v(pts[0], y0), v(pts[1], y0), v(pts[2], y0), v(pts[3], y0), mat, col);
  }
  const obox = (s0, s1, d0, d1, y0, y1, mat, col) =>
    prisma([P(s0, d0), P(s1, d0), P(s1, d1), P(s0, d1)], y0, y1, mat, col);
  function opano(s0, s1, y0, y1, d, mat, col){
    const a = P(s0, d), b = P(s1, d);
    cuad(v(a, y0), v(b, y0), v(b, y1), v(a, y1), mat, col);
  }
  function oventana(s0, s1, y0, y1, d, nx, marco, ny){
    const g = 0.06;
    opano(s0, s1, y0, y1, d - 0.02, 'metal', marco);
    const w = (s1 - s0 - g) / nx, h = (y1 - y0 - g) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++){
      opano(s0 + g + i * w, s0 + (i + 1) * w, y0 + g + j * h, y0 + (j + 1) * h, d - 0.045, 'vidrio', VID);
    }
  }
  function obaranda(s0, s1, y, d, alto, n){
    for (let k = 1; k <= 3; k++) opano(s0, s1, y + alto * k / 3 - 0.04, y + alto * k / 3, d, 'metal', MET);
    for (let k = 0; k <= n; k++){
      const s = s0 + (s1 - s0 - 0.04) * k / n;
      opano(s, s + 0.04, y, y + alto, d, 'metal', MET);
    }
  }

  // ---------- Main volumes ----------
  caja(XI, XD, 0, R, ZC, ZM, 'ladrillo', BR);
  caja(XI, XB, 0, R, ZM, ZF, 'ladrillo', BR);
  const c0 = [XI, 3.6], c1 = P(2.4, 0.35), cm = [1.125, 2.521];
  prisma([[XI, 7.9], c0, cm, [XD, 7.865]], 0, R, 'ladrillo', BR);
  techo(XI, XD, ZC, ZM, R + 0.02, 'concreto', ROOF);
  techo(XI, XB, ZM, ZF, R + 0.02, 'concreto', ROOF);

  // Parapets
  caja(XI, XI + 0.2, R, T, 3.6, ZF, 'ladrillo', BR);
  caja(XD - 0.2, XD, R, T, ZC, ZM, 'liso', GR);
  caja(XB, XD, R, T, ZM - 0.2, ZM, 'ladrillo', BR);
  caja(XB - 0.2, XB, R, T, ZM - 0.2, ZF, 'ladrillo', BR);
  caja(XI, XB, R, T, ZF - 0.2, ZF, 'ladrillo', BR);

  // ---------- Street front ----------
  // Left chamfered pier, overhanging the ground floor
  prisma([c0, c1, P(4.0, 0.35), P(4.0, D)], PB, T, 'ladrillo', BR);
  opano(2.4, 4.0, PB, PB + 0.35, 0.335, 'ladrillo', BR2);
  // Recessed strip, grey blade, middle pier, slit
  obox(4.0, 4.7, 1.0, D, PB, T, 'ladrillo', BR);
  obox(4.7, 4.95, 0.35, D, PB + HP + 0.2, T, 'liso', BAL);
  obox(4.7, 4.95, 0.7, D, PB, PB + HP + 0.2, 'ladrillo', BR);
  obox(8.2, 9.0, 0.6, D, PB, T, 'ladrillo', BR);
  obox(9.0, 9.6, 1.2, D, PB, T, 'ladrillo', BR);
  // Right pier
  const e0 = [XD, 6.336], e1 = [XD, 7.865];
  prisma([P(9.6, D), P(9.6, 0.35), e0, e1], PB, T, 'ladrillo', BR);
  prisma([P(10.7, D), P(10.7, 0.35), e0, e1], 0, PB, 'ladrillo', BR);
  opano(8.2, 9.0, PB, PB + 0.35, 0.585, 'ladrillo', BR2);
  opano(9.6, 12.84, PB, PB + 0.35, 0.335, 'ladrillo', BR2);

  // Curved balconies (six storeys and the roof terrace)
  const S0 = 4.95, S1 = 8.2, NS = 8;
  const arco = k => {
    const t = k / NS;
    return P(S0 + (S1 - S0) * t, 0.9 - 0.83 * Math.sin(Math.PI * t));
  };
  const tras = k => P(S0 + (S1 - S0) * k / NS, D);
  for (let i = 0; i <= N; i++){
    const f = PB + i * HP, b = f - 0.2, t = f + 0.5;
    for (let k = 0; k < NS; k++){
      const a = arco(k), c = arco(k + 1), ta = tras(k), tc = tras(k + 1);
      cuad(v(a, b), v(c, b), v(c, t), v(a, t), 'liso', BAL);
      cuad(v(a, b), v(c, b), v(tc, b), v(ta, b), 'liso', GR);
      cuad(v(a, f + 0.03), v(c, f + 0.03), v(tc, f + 0.03), v(ta, f + 0.03), 'concreto', GR2);
      for (let r = 1; r <= 4; r++){
        const y = t + r * 0.15;
        cuad(v(a, y - 0.035), v(c, y - 0.035), v(c, y), v(a, y), 'metal', MET);
      }
    }
    for (let k = 0; k <= NS; k++){
      const a = arco(k);
      cuad([a[0] - 0.02, t, a[1] - 0.01], [a[0] + 0.02, t, a[1] + 0.01],
           [a[0] + 0.02, t + 0.6, a[1] + 0.01], [a[0] - 0.02, t + 0.6, a[1] - 0.01], 'metal', MET);
    }
    cuad(v(arco(0), b), v(tras(0), b), v(tras(0), t), v(arco(0), t), 'liso', BAL);
    cuad(v(arco(NS), b), v(tras(NS), b), v(tras(NS), t), v(arco(NS), t), 'liso', BAL);
    if (i < N){
      oventana(5.15, 8.0, f + 0.05, f + 2.3, D, 3, MAR, 1);
      oventana(4.08, 4.64, f + 0.15, f + 2.25, 1.0, 1, MAR, 2);
      obaranda(4.0, 4.7, f + 0.1, 0.93, 0.9, 3);
      oventana(9.06, 9.54, f + 0.15, f + 2.25, 1.2, 1, MAR, 2);
      obaranda(9.0, 9.6, f + 0.1, 1.12, 0.9, 3);
    }
  }
  obaranda(9.65, 12.7, T, 0.5, 0.5, 6);
  obaranda(2.5, 3.95, T, 0.5, 0.5, 3);

  // Round windows on the chamfered corner
  const ox = c0[0] + (c1[0] - c0[0]) * 0.45, oz = c0[1] + (c1[1] - c0[1]) * 0.45;
  const oct = (cy, r, off, mat, col) => {
    const q = [];
    for (let k = 0; k < 8; k++){
      const a = Math.PI / 8 + k * Math.PI / 4, h = Math.cos(a) * r;
      q.push([ox + 0.607 * h - 0.794 * off, cy + Math.sin(a) * r, oz - 0.794 * h - 0.607 * off]);
    }
    cuad(q[0], q[1], q[2], q[3], mat, col);
    cuad(q[0], q[3], q[4], q[7], mat, col);
    cuad(q[4], q[5], q[6], q[7], mat, col);
  };
  for (let i = 0; i < N; i++){
    const y = PB + i * HP + 1.6;
    oct(y, 0.45, 0.02, 'ladrillo', BR2);
    oct(y, 0.35, 0.04, 'metal', 0x55504c);
    oct(y, 0.29, 0.06, 'vidrio', VID);
  }

  // Recessed ground floor: garage door, grille window, entrance
  opano(4.4, 7.5, 0, 2.65, D - 0.02, 'metal', 0x3c444c);
  for (let k = 0; k < 12; k++) opano(4.5, 7.4, 0.12 + k * 0.21, 0.24 + k * 0.21, D - 0.05, 'metal', 0x65717d);
  opano(5.92, 5.98, 0, 2.65, D - 0.07, 'metal', 0x2f363c);
  oventana(7.9, 8.6, 0.9, 2.5, D, 2, MAR, 3);
  oventana(9.2, 10.4, 0.05, 2.4, D, 2, NEG, 1);
  oventana(2.6, 3.8, 1.0, 2.3, D, 2, MAR, 1);

  // ---------- Left side ----------
  const vent = [[4.0, 6.6, 3], [8.2, 10.4, 2], [23.0, 24.8, 2], [29.4, 31.0, 2], [35.6, 37.2, 2], [38.2, 39.8, 2]];
  const balc = [[10.8, 13.0], [17.6, 20.0], [26.0, 28.2], [32.2, 34.4]];
  const osc = [[14.0, 14.7], [15.9, 16.6], [20.8, 21.5]];
  for (let i = 0; i < N; i++){
    const f = PB + i * HP;
    for (const [a, b, n] of vent){
      caja(0.2, XI, f - 0.1, f + 0.95, a, b, 'liso', GR);
      pano('izq', a, b, f + 0.42, f + 0.45, 0.19, 'liso', GR2);
      ventana('izq', a, b, f + 0.95, f + 2.55, XI, {vidrio: VID, marco: MAR, nx: n, ny: 2});
    }
    for (const [a, b] of balc){
      ventana('izq', a + 0.08, b - 0.08, f + 0.1, f + 2.4, XI, {vidrio: 0x59656d, marco: MAR, nx: 2});
      caja(0.05, XI, f - 0.15, f + 0.75, a, b, 'liso', GR);
      baranda('izq', a, b, f + 0.75, 0.1, {alto: 0.35, color: MET, cada: 0.7});
    }
    for (const [a, b] of osc){
      pano('izq', a, b, f - 0.1, f + 1.1, XI - 0.03, 'liso', NEG);
      ventana('izq', a, b, f + 1.1, f + 2.55, XI, {vidrio: VID, marco: MAR});
    }
  }
  for (const [a, b, n] of vent) ventana('izq', a, b, 1.0, 2.5, XI, {vidrio: VID, marco: MAR, nx: n});
  for (const [a, b] of balc) ventana('izq', a, b, 0.2, 2.5, XI, {vidrio: VID, marco: MAR, nx: 2});
  baranda('izq', 3.8, 15.9, T, 0.4, {alto: 0.5, color: MET, cada: 1.2});

  // ---------- Right side: grey party wall ----------
  pano('der', 6.35, ZM, 1.1, T, XD + 0.01, 'liso', GR);
  pano('der', 6.35, ZM, 0, 1.1, XD + 0.01, 'liso', 0x34363a);
  for (let y = 1.98; y < T - 0.3; y += 0.88) pano('der', 6.35, ZM, y, y + 0.03, XD + 0.02, 'liso', GR2);
  for (let i = 0; i < N; i++){
    const f = PB + i * HP;
    for (const z of [11.6, 18.6])
      ventana('der', z, z + 0.7, f + 0.8, f + 2.3, XD + 0.02, {vidrio: VID, marco: MAR, nx: 1, ny: 2});
  }

  // Rear wing side, inner return and back facade
  for (let i = 0; i < N; i++){
    const f = PB + i * HP;
    for (const z of [25.4, 29.4, 33.4, 37.2]){
      ventana('der', z, z + 1.8, f + 0.95, f + 2.45, XB, {vidrio: VID, marco: MAR, nx: 2});
      pano('der', z, z + 1.8, f, f + 0.95, XB + 0.02, 'liso', GR);
    }
    ventana('fondo', 7.8, 10.2, f + 0.95, f + 2.45, ZM, {vidrio: VID, marco: MAR, nx: 3});
    for (const x of [1.0, 4.1]){
      ventana('fondo', x, x + 2.0, f + 0.95, f + 2.45, ZF, {vidrio: VID, marco: MAR, nx: 2});
      pano('fondo', x, x + 2.0, f, f + 0.95, ZF + 0.02, 'liso', GR);
    }
  }
  ventana('fondo', 8.4, 9.6, 0.05, 2.3, ZM, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 2.8, 4.2, 0.05, 2.3, ZF, {vidrio: VID, marco: MAR, nx: 2});

  // ---------- Roof: penthouse with slanted glass canopy ----------
  const Z0 = 16.2, Z1 = 40.1, XG = 3.5, YB = 20.9, YA = 21.85;
  caja(XG, 6.5, R, 21.9, Z0, Z1, 'ladrillo', BR);
  techo(XG, 6.5, Z0, Z1, 21.92, 'concreto', ROOF);
  cuad([0.32, YB, Z0], [0.32, YB, Z1], [XG, YA, Z1], [XG, YA, Z0], 'vidrio', 0xa9b8b8);
  pano('izq', Z0, Z1, T, YB, 0.4, 'vidrio', 0x8b9ba0);
  for (const z of [Z0, Z1])
    cuad([0.4, R, z], [XG, R, z], [XG, YA, z], [0.4, YB, z], 'vidrio', 0x8b9ba0);
  caja(0.31, 0.43, YB - 0.1, YB + 0.03, Z0, Z1, 'metal', MET);
  caja(0.31, 0.43, T, T + 0.08, Z0, Z1, 'metal', MET);
  for (let k = 0; k <= 12; k++){
    const z = Z0 + (Z1 - Z0 - 0.07) * k / 12;
    caja(0.33, 0.41, T, YB, z, z + 0.07, 'metal', MET);
    cuad([0.32, YB + 0.04, z], [0.32, YB + 0.04, z + 0.07],
         [XG, YA + 0.04, z + 0.07], [XG, YA + 0.04, z], 'metal', MET);
  }
  // Stair and lift head
  caja(5.2, 8.8, R, 21.4, 12.2, 16.2, 'ladrillo', BR);
  techo(5.2, 8.8, 12.2, 16.2, 21.42, 'concreto', ROOF);
  ventana('frente', 6.4, 7.4, R + 0.05, R + 2.1, 12.2, {vidrio: VID, marco: MAR});
}
