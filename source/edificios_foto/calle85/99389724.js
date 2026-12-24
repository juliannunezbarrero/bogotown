export const medidas = { ancho: 12.8, fondo: 23.2, alto: 27.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb08c68, BR2 = 0x97744f, CO = 0x9c9b91, CO2 = 0x86857c;
  const MA = 0x2d2622, VI = 0x4b5661, VE = 0x3a3330;
  const TOP = 26.6, ROOF = 25.8, N = 8, PISO = 2.75, SILL = 4.1, HV = 1.65;

  // Footprint, walked left-to-right as seen from outside
  const P = [
    [0.2, 5.0], [6.4, 0.0], [12.7, 5.1], [12.7, 15.9], [7.5, 23.1], [0.8, 22.8],
    [0.7, 19.2], [0.1, 18.3], [2.1, 15.8], [0.4, 13.9], [1.6, 12.9], [0.4, 11.5]
  ];
  const cara = (i) => {
    const a = P[i], b = P[(i + 1) % P.length];
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return { x: a[0], z: a[1], dx: dx / L, dz: dz / L, nx: dz / L, nz: -dx / L, L: L };
  };
  // point on a face: s along it, y height, o outward offset
  const pt = (F, s, y, o) => [F.x + F.dx * s + F.nx * o, y, F.z + F.dz * s + F.nz * o];
  const Q = (F, s0, s1, y0, y1, o, m, c) =>
    cuad(pt(F, s0, y0, o), pt(F, s1, y0, o), pt(F, s1, y1, o), pt(F, s0, y1, o), m, c);
  const H = (F, s0, s1, o0, o1, y, m, c) =>
    cuad(pt(F, s0, y, o1), pt(F, s1, y, o1), pt(F, s1, y, o0), pt(F, s0, y, o0), m, c);
  const V = (F, s, o0, o1, y0, y1, m, c) =>
    cuad(pt(F, s, y0, o0), pt(F, s, y0, o1), pt(F, s, y1, o1), pt(F, s, y1, o0), m, c);
  const B = (F, s0, s1, y0, y1, o0, o1, m, c) => {
    Q(F, s0, s1, y0, y1, o1, m, c);
    Q(F, s0, s1, y0, y1, o0, m, c);
    V(F, s0, o0, o1, y0, y1, m, c);
    V(F, s1, o0, o1, y0, y1, m, c);
    H(F, s0, s1, o0, o1, y1, m, c);
    H(F, s0, s1, o0, o1, y0, m, c);
  };
  // glass with frame; div = mullion positions as fractions
  const W = (F, s0, s1, y0, y1, o, div, vid) => {
    const g = 0.07, f = o + 0.04;
    Q(F, s0, s1, y0, y1, o, 'vidrio', vid);
    Q(F, s0, s1, y0, y0 + g, f, 'metal', MA);
    Q(F, s0, s1, y1 - g, y1, f, 'metal', MA);
    Q(F, s0, s0 + g, y0, y1, f, 'metal', MA);
    Q(F, s1 - g, s1, y0, y1, f, 'metal', MA);
    for (const d of div) {
      const s = s0 + (s1 - s0) * d;
      B(F, s - 0.04, s + 0.04, y0, y1, o, o + 0.07, 'metal', MA);
    }
  };

  // Solid core
  caja(2.3, 12.4, 0, ROOF - 0.05, 5.7, 15.6, 'ladrillo', BR);

  // ---- Two oblique street facades: brick piers framing a recessed window bay ----
  const bahia = (F, a, b, div) => {
    Q(F, 0, a, 0, TOP, 0, 'ladrillo', BR);
    Q(F, b, F.L, 0, TOP, 0, 'ladrillo', BR);
    const cima = SILL + (N - 1) * PISO + HV;
    Q(F, a, b, cima, TOP, 0, 'ladrillo', BR);
    H(F, a, b, -0.35, 0, cima, 'ladrillo', BR2);
    V(F, a, -0.35, 0, 3.0, cima, 'ladrillo', BR2);
    V(F, b, -0.35, 0, 3.0, cima, 'ladrillo', BR2);
    for (let i = 0; i < N; i++) {
      const y = SILL + i * PISO;
      const y0 = i === 0 ? 3.0 : y - (PISO - HV);
      Q(F, a, b, y0, y, -0.06, 'concreto', CO);
      H(F, a, b, -0.35, -0.06, y0, 'concreto', CO2);
      H(F, a, b, -0.35, -0.06, y, 'concreto', CO2);
      B(F, a, b, y - 0.09, y, -0.06, 0.0, 'concreto', CO2);
      W(F, a, b, y, y + HV, -0.3, div, VI);
    }
  };
  const FI = cara(0), FD = cara(1);
  const ia = 0.55, ib = 3.8, da = 1.15, db = 6.95;
  bahia(FI, ia, ib, [0.16, 0.8]);
  bahia(FD, da, db, [0.42]);

  // Projecting brick fin at the left end
  B(FI, 0, 0.35, 0, TOP + 0.25, -0.2, 0.12, 'ladrillo', BR);

  // Left facade, ground floor
  Q(FI, ia, ib, 0, 0.9, 0, 'ladrillo', BR);
  H(FI, ia, ib, -0.35, 0, 0.9, 'concreto', CO2);
  V(FI, ia, -0.35, 0, 0.9, 3.0, 'ladrillo', BR2);
  V(FI, ib, -0.35, 0, 0.9, 3.0, 'ladrillo', BR2);
  W(FI, ia, ib, 0.9, 3.0, -0.3, [0.16, 0.8], VE);

  // Right facade, recessed entrance
  const R = -1.1, Y0 = 0.45;
  V(FD, da, R, 0, 0, 3.0, 'ladrillo', BR2);
  V(FD, db, R, 0, 0, 3.0, 'ladrillo', BR2);
  H(FD, da, db, R, 0, 3.0, 'liso', 0x5b534b);
  H(FD, da, db, R, 0, Y0, 'ladrillo', 0x8a5a45);
  Q(FD, da, db, 0, Y0, 0, 'ladrillo', 0x8a5a45);
  W(FD, da, db, Y0, 3.0, R, [0.36, 0.52, 0.68], VE);
  B(FD, da, db, 2.42, 2.52, R, R + 0.08, 'metal', MA);
  const c0 = da + (db - da) * 0.52;
  B(FD, c0 - 0.17, c0 - 0.13, 1.2, 1.9, R, R + 0.12, 'metal', 0xa08a5a);
  B(FD, c0 + 0.13, c0 + 0.17, 1.2, 1.9, R, R + 0.12, 'metal', 0xa08a5a);
  // Entrance steps
  B(FD, da - 0.1, db + 0.3, 0, 0.3, 0, 0.35, 'ladrillo', 0x8f5f49);
  B(FD, da - 0.1, db + 0.3, 0, 0.15, 0, 0.7, 'ladrillo', 0x8f5f49);
  // Wall lamp beside the entrance
  B(FD, 0.5, 0.65, 2.3, 2.65, 0, 0.14, 'metal', 0x25221f);
  // Paper notice behind the glass, third floor from the top
  const yl = SILL + 5 * PISO;
  Q(FD, da + 1.2, da + 2.2, yl + 0.55, yl + 1.25, -0.27, 'liso', 0xc9ccc8);

  // ---- Side, rear and light-well walls ----
  for (let i = 2; i < P.length; i++) {
    const F = cara(i);
    Q(F, 0, F.L, 0, TOP, 0, 'ladrillo', BR);
  }
  const DER = cara(2), DIAG = cara(3), FON = cara(4), IZT = cara(5), IZQ = cara(11);
  for (let i = 0; i <= N; i++) {
    const y = i === 0 ? 1.2 : SILL + (i - 1) * PISO;
    // right side: mostly blank brick, small windows toward the rear
    W(DER, 6.2, 7.4, y + 0.3, y + 1.5, 0.02, [0.5], VI);
    W(DER, 8.6, 9.3, y + 0.6, y + 1.5, 0.02, [], VI);
    // rear diagonal
    W(DIAG, 1.2, 3.8, y, y + 1.6, 0.02, [0.5], VI);
    W(DIAG, 5.0, 7.6, y, y + 1.6, 0.02, [0.5], VI);
    // back
    W(FON, 1.0, 5.6, y, y + 1.6, 0.02, [0.33, 0.67], VI);
    // left side
    W(IZT, 1.2, 2.4, y + 0.3, y + 1.5, 0.02, [0.5], VI);
    W(IZQ, 1.4, 2.6, y + 0.3, y + 1.5, 0.02, [0.5], VI);
  }

  // ---- Roof slab following the footprint ----
  const T = (a, b, c, d) => cuad(
    [d[0], ROOF, d[1]], [c[0], ROOF, c[1]], [b[0], ROOF, b[1]], [a[0], ROOF, a[1]],
    'concreto', 0x85817a);
  T([0.2, 5.0], [6.4, 0.0], [12.7, 5.1], [6.4, 5.05]);
  T([0.2, 5.0], [12.7, 5.1], [12.7, 11.5], [0.4, 11.5]);
  T([0.4, 11.5], [12.7, 11.5], [12.7, 12.9], [1.6, 12.9]);
  T([1.6, 12.9], [12.7, 12.9], [12.7, 13.9], [0.4, 13.9]);
  T([0.4, 13.9], [12.7, 13.9], [12.7, 15.9], [2.1, 15.8]);
  T([2.1, 15.8], [12.7, 15.9], [10.96, 18.3], [0.1, 18.3]);
  T([0.1, 18.3], [10.96, 18.3], [10.31, 19.2], [0.7, 19.2]);
  T([0.7, 19.2], [10.31, 19.2], [7.5, 23.1], [0.8, 22.8]);

  // Parapet thickness and coping
  for (let i = 0; i < P.length; i++) {
    const F = cara(i);
    Q(F, 0, F.L, ROOF, TOP, -0.25, 'ladrillo', BR2);
    H(F, 0, F.L, -0.25, 0, TOP, 'ladrillo', BR2);
  }

  // Rooftop planting visible above the right facade and side
  const verdes = [0x4c6135, 0x5a6f3d, 0x43572f];
  for (let k = 0; k < 11; k++) {
    const s = 1.0 + k * 0.58;
    B(FD, s, s + 0.58, ROOF, TOP + 0.14 + 0.1 * ((k * 3) % 4), -0.85, -0.27, 'liso', verdes[k % 3]);
  }
  for (let k = 0; k < 5; k++) {
    const s = 0.9 + k * 0.7;
    B(DER, s, s + 0.7, ROOF, TOP + 0.12 + 0.1 * ((k * 2) % 3), -0.85, -0.27, 'liso', verdes[(k + 1) % 3]);
  }

  // Lift and stair housing, set back from the street
  caja(4.6, 8.8, ROOF - 0.05, 27.8, 11.0, 15.2, 'ladrillo', BR);
  caja(4.5, 8.9, 27.78, 27.9, 10.9, 15.3, 'concreto', CO2);
  pano('frente', 5.2, 6.1, ROOF, 27.75, 10.97, 'metal', 0x4a4a48);
}
