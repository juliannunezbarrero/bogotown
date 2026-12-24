export const medidas = { ancho: 18.1, fondo: 32.3, alto: 21.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa5623f, B = 0xaa6844, D = 0x8a4d33, T = 0x8f8478, M = 0x2e2a28, G = 0x33302e;
  const V = [0xb4bcba, 0x9aa6a6, 0xc2c8c4, 0x59636a, 0xa8b2ae, 0x7f8b8e, 0xb9c0bb];
  const NF = 5, PASO = 2.75, S0 = 4.2, HV = 1.75, Y0 = 2.7, YT = 17.9, YP = 18.3;
  const sill = f => S0 + f * PASO;

  // Vertical prism over a convex outline with an even number of [x, z] points
  function prisma(pts, y0, y1, col, colTop) {
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'ladrillo', col);
    }
    for (let i = 1; i + 2 < n; i += 2) {
      const q = [pts[0], pts[i], pts[i + 1], pts[i + 2]];
      cuad(...q.map(p => [p[0], y1, p[1]]), colTop === undefined ? 'ladrillo' : 'concreto', colTop === undefined ? col : colTop);
      cuad(...q.map(p => [p[0], y0, p[1]]), 'liso', D);
    }
  }

  // ---------- GROUND FLOOR (recessed) ----------
  caja(1.5, 13.6, 0, Y0, 1.8, 17.7, 'ladrillo', 0x7d4a35);
  caja(1.2, 14.8, 0, Y0, 17.7, 31.8, 'ladrillo', 0x8f5238);
  caja(14.8, 17.6, 0, Y0, 18.3, 31.8, 'ladrillo', 0x8f5238);
  caja(13.6, 14.8, 0, Y0, 7.2, 17.7, 'ladrillo', L);
  caja(0.9, 1.5, 0, Y0, 0.9, 1.9, 'ladrillo', L);
  caja(13.4, 14.1, 0, Y0, 0.9, 1.9, 'ladrillo', L);
  caja(13.5, 14.1, 0, Y0, 5.6, 6.3, 'ladrillo', L);
  for (let k = 0; k < 5; k++) caja(0.9, 1.5, 0, Y0, 6 + k * 5.6, 6.6 + k * 5.6, 'ladrillo', L);
  // brick planters under the overhang
  caja(1.5, 6.4, 0, 0.8, 0.9, 1.8, 'ladrillo', D);
  caja(9.2, 12.6, 0, 0.8, 0.9, 1.8, 'ladrillo', D);
  // entrance and dark openings
  ventana('frente', 6.7, 8.9, 0, 2.4, 1.8, { vidrio: 0x39444a, marco: M, nx: 3 });
  ventana('frente', 2.0, 6.0, 1.0, 2.4, 1.8, { vidrio: 0x3b4548, marco: M, nx: 4 });
  ventana('frente', 9.5, 12.3, 1.0, 2.4, 1.8, { vidrio: 0x3b4548, marco: M, nx: 3 });
  // garage gate on the right side
  pano('der', 2.1, 5.5, 0, 2.5, 13.63, 'metal', 0x2a2725);
  for (let k = 0; k < 9; k++) caja(13.6, 13.7, 0, 2.5, 2.15 + k * 0.4, 2.21 + k * 0.4, 'metal', 0x4a4643);
  ventana('der', 9, 11, 1.0, 2.2, 14.8, { vidrio: 0x4a5558, marco: M, nx: 2 });

  // ---------- MAIN VOLUMES ----------
  prisma([[0.7, 1.1], [1.1, 0.7], [13.8, 0.7], [14.2, 1.1], [14.2, 3], [0.7, 3]], Y0, YT, L, T);
  caja(0.7, 12.6, Y0, YT, 3, 6, 'ladrillo', L);
  techo(0.95, 12.6, 3, 6, YT + 0.01, 'concreto', T);
  prisma([[0.7, 6], [14.2, 6], [14.8, 6.7], [14.8, 17.7], [7, 17.7], [0.7, 17.7]], Y0, YT, L, T);
  caja(0.7, 14.8, Y0, YT, 17.7, 32.1, 'ladrillo', L);
  techo(0.95, 14.8, 17.7, 31.85, YT + 0.01, 'concreto', T);
  prisma([[14.8, 17.9], [17.2, 17.9], [18, 18.7], [18, 31.3], [17.2, 32.1], [14.8, 32.1]], Y0, YT, L, T);

  // parapets
  caja(1.1, 13.8, YT, YP, 0.7, 0.95, 'ladrillo', B);
  caja(0.7, 0.95, YT, YP, 1.1, 32.1, 'ladrillo', B);
  caja(13.95, 14.2, YT, YP, 1.1, 6, 'ladrillo', B);
  caja(14.55, 14.8, YT, YP, 6.7, 17.9, 'ladrillo', B);
  caja(14.8, 17.2, YT, YP, 17.9, 18.15, 'ladrillo', B);
  caja(17.75, 18, YT, YP, 18.7, 31.3, 'ladrillo', B);
  caja(0.95, 17.2, YT, YP, 31.85, 32.1, 'ladrillo', B);
  cuad([0.7, YT, 1.1], [1.1, YT, 0.7], [1.1, YP, 0.7], [0.7, YP, 1.1], 'ladrillo', B);
  cuad([13.8, YT, 0.7], [14.2, YT, 1.1], [14.2, YP, 1.1], [13.8, YP, 0.7], 'ladrillo', B);
  cuad([14.2, YT, 6], [14.8, YT, 6.7], [14.8, YP, 6.7], [14.2, YP, 6], 'ladrillo', B);
  cuad([17.2, YT, 17.9], [18, YT, 18.7], [18, YP, 18.7], [17.2, YP, 17.9], 'ladrillo', B);
  cuad([18, YT, 31.3], [17.2, YT, 32.1], [17.2, YP, 32.1], [18, YP, 31.3], 'ladrillo', B);

  // vertical brick ribs on the corner piers
  for (const x of [1.1, 13.73]) caja(x, x + 0.08, Y0, YP, 0.62, 0.7, 'ladrillo', D);
  for (const z of [1.15, 1.35, 1.55]) {
    caja(0.62, 0.7, Y0, YP, z, z + 0.09, 'ladrillo', D);
    caja(14.2, 14.28, Y0, YP, z, z + 0.09, 'ladrillo', D);
  }

  // ---------- FRONT BAY ----------
  function bandaFrente(y0, y1) {
    prisma([[1.3, 0.7], [1.9, 0], [13.1, 0], [13.7, 0.7]], y0, y1, B);
    prisma([[1.25, 0.7], [1.88, -0.04], [13.12, -0.04], [13.75, 0.7]], y0 - 0.02, y0 + 0.24, D);
  }
  bandaFrente(Y0, S0);
  for (let f = 0; f < NF; f++) {
    const s = sill(f), t = s + HV;
    bandaFrente(t, f === NF - 1 ? YP : s + PASO);
    caja(1.9, 13.1, s, t, 0.12, 0.7, 'ladrillo', L);
    ventana('frente', 1.95, 4.4, s + 0.02, t - 0.03, 0.12, { vidrio: V[(f * 2) % 7], marco: M });
    ventana('frente', 6.0, 6.45, s + 0.02, t - 0.03, 0.12, { vidrio: 0x5d686c, marco: M });
    ventana('frente', 6.45, 8.8, s + 0.02, t - 0.03, 0.12, { vidrio: V[(f * 3 + 1) % 7], marco: M });
    ventana('frente', 10.3, 13.05, s + 0.02, t - 0.03, 0.12, { vidrio: V[(f * 2 + 2) % 7], marco: M });
    // glazed returns of the bay
    pano('der', 0.18, 0.66, s + 0.05, t - 0.05, 13.12, 'vidrio', 0x5d686c);
    pano('izq', 0.18, 0.66, s + 0.05, t - 0.05, 1.88, 'vidrio', 0x5d686c);
    // small windows on the recessed piers
    ventana('frente', 13.17, 13.68, s + 0.6, s + 1.45, 0.7, { vidrio: 0x4d585c, marco: M, grosor: 0.05 });
    ventana('frente', 1.24, 1.8, s + 0.6, s + 1.45, 0.7, { vidrio: 0x4d585c, marco: M, grosor: 0.05 });
  }
  aviso('frente', 6.5, 9.0, 3.05, 3.4, -0.05, 'CALLE 94 Nº 15-56', { fondo: 0xa5623f, tinta: 0x1d1715 });

  // ---------- LEFT SIDE: two projecting bays ----------
  function bahiaIzq(a, b, vs) {
    const banda = (y0, y1) => {
      prisma([[0.7, a - 0.6], [0.06, a], [0.06, b], [0.7, b + 0.6]], y0, y1, B);
      prisma([[0.7, a - 0.65], [0.02, a - 0.02], [0.02, b + 0.02], [0.7, b + 0.65]], y0 - 0.02, y0 + 0.24, D);
    };
    banda(Y0, S0);
    for (let f = 0; f < NF; f++) {
      const s = sill(f), t = s + HV;
      banda(t, f === NF - 1 ? YP : s + PASO);
      caja(0.18, 0.7, s, t, a, b, 'ladrillo', L);
      vs.forEach((v, i) => ventana('izq', v[0], v[1], s + 0.02, t - 0.03, 0.18,
        { vidrio: V[(f * 3 + i * 2) % 7], marco: M, nx: v[1] - v[0] > 2.6 ? 2 : 1 }));
      pano('frente', 0.22, 0.66, s + 0.05, t - 0.05, a - 0.02, 'vidrio', 0x5d686c);
      pano('fondo', 0.22, 0.66, s + 0.05, t - 0.05, b + 0.02, 'vidrio', 0x5d686c);
    }
  }
  bahiaIzq(5.2, 14.0, [[5.25, 8.2], [10.6, 13.95]]);
  bahiaIzq(18.6, 28.4, [[18.65, 21.6], [22.8, 24.6], [25.6, 28.35]]);
  for (let f = 0; f < NF; f++) {
    const s = sill(f);
    for (const z of [3.5, 15.6, 30.2])
      ventana('izq', z, z + 0.7, s + 0.5, s + 1.45, 0.7, { vidrio: 0x4d585c, marco: M, grosor: 0.05 });
  }

  // ---------- RIGHT SIDE: recessed balconies, ribbon windows ----------
  let yb = Y0;
  for (let f = 0; f < NF; f++) {
    const s = sill(f);
    caja(12.6, 14.2, yb, s - 0.2, 3, 6, 'ladrillo', L);
    yb = s + HV;
    ventana('der', 3.15, 5.85, s - 0.2, yb - 0.05, 12.6, { vidrio: 0x6b777a, marco: M, nx: 3 });
    baranda('der', 3.02, 5.98, s - 0.2, 14.12, { alto: 0.85, color: G, cada: 0.2 });
    ventana('der', 8.4, 15.4, s + 0.55, s + 1.6, 14.8, { vidrio: V[(f + 3) % 7], marco: M, nx: 6 });
  }
  caja(12.6, 14.2, yb, YT, 3, 6, 'ladrillo', L);
  techo(12.6, 13.95, 3, 6, YT + 0.01, 'concreto', T);

  // rear wing, stepping out to the right
  for (let f = 0; f < NF; f++) {
    const s = sill(f), t = s + HV;
    ventana('frente', 15.2, 17.1, s, t, 17.9, { vidrio: V[(f * 2 + 1) % 7], marco: M, nx: 2 });
    cuad([17.24, s, 17.91], [18.0, s, 18.67], [18.0, t, 18.67], [17.24, t, 17.91], 'vidrio', 0x7f8b8e);
    cuad([17.24, s, 17.9], [18.0, s, 18.66], [18.0, t, 18.66], [17.24, t, 17.9], 'vidrio', 0x7f8b8e);
    ventana('der', 18.8, 21.4, s, t, 18, { vidrio: V[(f + 2) % 7], marco: M, nx: 2 });
    ventana('der', 23.2, 25.6, s, t, 18, { vidrio: V[(f + 5) % 7], marco: M, nx: 2 });
    ventana('der', 27.6, 30.6, s, t, 18, { vidrio: V[(f * 3 + 4) % 7], marco: M, nx: 2 });
  }

  // ---------- BACK ----------
  rejilla(1.4, 17.0, Y0, Y0 + NF * PASO, 4, NF, (a0, a1, y0, y1, i, j) => {
    const s = sill(j);
    ventana('fondo', a0 + 0.6, a1 - 0.6, s, s + 1.6, 32.1, { vidrio: V[(i * 2 + j * 3) % 7], marco: M, nx: 2 });
  });
  ventana('fondo', 3, 7, 0.6, 2.3, 31.8, { vidrio: 0x4a5558, marco: M, nx: 4 });
  pano('fondo', 10, 12, 0, 2.3, 31.83, 'metal', G);

  // ---------- STEPPED PENTHOUSE ----------
  const H1 = 20.1, H2 = 20.9, H3 = 20.5;
  prisma([[2.2, 4.2], [3.4, 3], [9.4, 3], [9.4, 16.2], [3.4, 16.2], [2.2, 15]], YT, H1, L, T);
  prisma([[9.3, 3.2], [10.4, 2], [12.9, 2], [14.1, 3.2], [14.1, 14], [9.3, 14]], YT, H2, L, T);
  prisma([[1.5, 17], [2.5, 16], [15.4, 18.2], [16.6, 19.4], [16.6, 30], [1.5, 30]], YT, H3, L, T);
  caja(9.3, 13.6, YT, H3 - 0.2, 14, 17.5, 'ladrillo', L);
  techo(9.3, 13.6, 14, 17.5, H3 - 0.19, 'concreto', T);
  // cornices
  caja(3.4, 9.4, H1 - 0.3, H1 + 0.08, 2.92, 3.15, 'ladrillo', B);
  caja(10.4, 12.9, H2 - 0.35, H2 + 0.08, 1.92, 2.15, 'ladrillo', B);
  // low planter steps on the front terrace
  caja(3.2, 5.6, YT, 18.75, 1.6, 3.05, 'ladrillo', D);
  caja(6.4, 9.6, YT, 18.95, 1.9, 3.05, 'ladrillo', D);

  // penthouse windows
  ventana('frente', 3.7, 5.6, 18.75, 19.7, 3, { vidrio: 0x7f8b8e, marco: M, nx: 2 });
  ventana('frente', 6.6, 8.9, 18.95, 19.75, 3, { vidrio: 0x7f8b8e, marco: M, nx: 2 });
  ventana('frente', 10.7, 11.5, 18.9, 20.3, 2, { vidrio: 0xa8b2ae, marco: M });
  ventana('frente', 12.0, 12.75, 18.9, 20.3, 2, { vidrio: 0x59636a, marco: M });
  function chaflan(x0, z0, x1, z1, y0, y1, nx, nz) {
    const o = (x, z, d, y) => [x + nx * d, y, z + nz * d];
    cuad(o(x0, z0, 0.02, y0), o(x1, z1, 0.02, y0), o(x1, z1, 0.02, y1), o(x0, z0, 0.02, y1), 'metal', M);
    const ax = x0 + (x1 - x0) * 0.07, az = z0 + (z1 - z0) * 0.07;
    const bx = x1 - (x1 - x0) * 0.07, bz = z1 - (z1 - z0) * 0.07;
    cuad(o(ax, az, 0.04, y0 + 0.08), o(bx, bz, 0.04, y0 + 0.08), o(bx, bz, 0.04, y1 - 0.08), o(ax, az, 0.04, y1 - 0.08), 'vidrio', 0xa8b2ae);
  }
  chaflan(13.0, 2.1, 14.0, 3.1, 18.6, 20.35, 0.707, -0.707);
  chaflan(9.45, 3.04, 10.3, 2.11, 18.95, 20.3, -0.707, -0.707);
  chaflan(2.35, 4.05, 3.25, 3.15, 18.4, 19.7, -0.707, -0.707);
  ventana('der', 3.5, 7.4, 18.45, 20.35, 14.1, { vidrio: 0xb4bcba, marco: M, nx: 3 });
  ventana('der', 9, 12.5, 18.7, 20.2, 14.1, { vidrio: 0x7f8b8e, marco: M, nx: 3 });
  ventana('izq', 5, 8.4, 18.4, 19.75, 2.2, { vidrio: 0x9aa6a6, marco: M, nx: 2 });
  ventana('izq', 10.2, 14, 18.4, 19.75, 2.2, { vidrio: 0xb4bcba, marco: M, nx: 2 });
  ventana('izq', 18, 21, 18.5, 20.1, 1.5, { vidrio: 0x9aa6a6, marco: M, nx: 2 });
  ventana('izq', 23, 27.5, 18.5, 20.1, 1.5, { vidrio: 0x7f8b8e, marco: M, nx: 3 });
  ventana('der', 20.2, 23.6, 18.5, 20.1, 16.6, { vidrio: 0xb4bcba, marco: M, nx: 2 });
  ventana('der', 25.2, 28.8, 18.5, 20.1, 16.6, { vidrio: 0x9aa6a6, marco: M, nx: 2 });
  ventana('fondo', 3, 7.5, 18.4, 20.1, 30, { vidrio: 0x9aa6a6, marco: M, nx: 3 });
  ventana('fondo', 10, 14.5, 18.4, 20.1, 30, { vidrio: 0x7f8b8e, marco: M, nx: 3 });

  // chimney, lift core and flue
  caja(11.8, 13.0, H2, 21.6, 7.6, 8.8, 'ladrillo', D);
  caja(11.65, 13.15, 21.6, 21.8, 7.45, 8.95, 'concreto', 0x6f5a4c);
  caja(6.5, 10.5, H3 - 0.1, 21.7, 20.5, 25, 'ladrillo', L);
  techo(6.5, 10.5, 20.5, 25, 21.71, 'concreto', T);
  caja(13.5, 13.75, H2, 21.7, 11, 11.25, 'metal', 0x3a3a3c);
}
