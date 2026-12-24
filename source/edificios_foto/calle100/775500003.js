export const medidas = { ancho: 26.8, fondo: 24.5, alto: 40.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xcfcecb, W2 = 0xc2c1be, SOF = 0xaaa9a6, ROOF = 0x85847f;
  const FR = 0x3b3733, GL = [0x46545e, 0x5b6870, 0x3a464f, 0x6d777c];
  const M = 'concreto';
  const G = 3.4, FH = 2.75, SILL = 4.9, WH = 1.4;
  const H = 40.1, HB = 37.4, P = 0.6;
  const T = H - P, TB = HB - P;
  const F = 0.35, B = 24.1;
  const glass = (i, k) => GL[(i * 3 + k * 5 + ((i * k) % 3)) % 4];

  // vertical wall between two plan points
  const wall = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  // horizontal triangle (as a quad with a midpoint)
  const tri = (a, b, c, y, col) =>
    cuad([a[0], y, a[1]], [(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2], [b[0], y, b[1]], [c[0], y, c[1]], M, col);
  const parapet = (pts, y0, y1) => {
    for (let i = 0; i < pts.length; i++) wall(pts[i], pts[(i + 1) % pts.length], y0, y1, M, W);
  };

  // faceted (triangular) bay window on any wall A->Q, outside on the left of travel
  const bay = (A, Q, s0, s1, y0, y1, d, col) => {
    const dx = Q[0] - A[0], dz = Q[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const at = (s, n) => [A[0] + ux * s + nx * n, A[1] + uz * s + nz * n];
    const m = (s0 + s1) / 2;
    const a = at(s0, 0), b = at(s1, 0), c = at(m, d);
    const e = 0.02, t = 0.08;
    wall(a, c, y0, y1, 'vidrio', col);
    wall(c, b, y0, y1, 'vidrio', col);
    tri(a, b, c, y0, W2);
    tri(a, b, c, y1, W);
    const a2 = at(s0, e), b2 = at(s1, e), c2 = at(m, d + e);
    wall(a2, c2, y0, y0 + t, 'metal', FR);
    wall(c2, b2, y0, y0 + t, 'metal', FR);
    wall(a2, c2, y1 - t, y1, 'metal', FR);
    wall(c2, b2, y1 - t, y1, 'metal', FR);
    const k = d / (m - s0), q = 0.09;
    wall(a2, at(s0 + q, k * q + e), y0, y1, 'metal', FR);
    wall(at(s1 - q, k * q + e), b2, y0, y1, 'metal', FR);
    wall(at(m - 0.06, d - k * 0.06 + e), c2, y0, y1, 'metal', FR);
    wall(c2, at(m + 0.06, d - k * 0.06 + e), y0, y1, 'metal', FR);
  };

  // ---------- FRONT BLOCK (ground floor + 13 storeys) ----------
  caja(0.6, 26.6, G, T, 1.5, 10.9, M, W);
  caja(3.6, 23.4, G, T, F, 1.5, M, W);
  caja(0.6, 26.6, 0, G, 2.4, 10.9, M, W);
  caja(0.6, 3.6, 0, G, 1.5, 2.4, M, W);
  caja(23.4, 26.6, 0, G, 1.5, 2.4, M, W);
  // oblique front corners
  const L0 = [0.6, 1.5], L1 = [3.6, F], R0 = [23.4, F], R1 = [26.6, 1.5];
  wall(L0, L1, 0, T, M, W);
  wall(R0, R1, 0, T, M, W);
  wall(L1, [3.6, 1.5], 0, G, M, W2);
  wall(R0, [23.4, 1.5], 0, G, M, W2);
  tri(L0, [3.6, 1.5], L1, T, ROOF);
  tri([23.4, 1.5], R1, R0, T, ROOF);
  // soffit over the recessed ground floor
  cuad([3.6, G - 0.01, F], [23.4, G - 0.01, F], [23.4, G - 0.01, 2.4], [3.6, G - 0.01, 2.4], M, SOF);
  // roof and parapet
  techo(0.7, 26.5, 1.6, 10.8, T + 0.02, M, ROOF);
  techo(3.7, 23.3, F + 0.1, 1.6, T + 0.02, M, ROOF);
  parapet([L0, L1, R0, R1, [26.6, 10.9], [0.6, 10.9]], T, H);

  // ---------- WAIST ----------
  caja(7.2, 19.7, 0, TB - 0.3, 10.9, 16.9, M, W2);
  techo(7.4, 19.5, 11, 16.8, TB - 0.28, M, ROOF);
  parapet([[7.2, 10.9], [19.7, 10.9], [19.7, 16.9], [7.2, 16.9]], TB - 0.3, HB - 0.3);
  caja(10.6, 16.4, TB - 0.3, 39.4, 11.8, 16.2, M, W2);
  techo(10.7, 16.3, 11.9, 16.1, 39.42, M, ROOF);

  // ---------- BACK BLOCK (ground floor + 12 storeys) ----------
  caja(3.8, 23.6, 0, TB, 16.9, B, M, W);
  const bz = 16.6;
  // triangular flanks with oblique side walls
  wall([23.6, bz], [26.7, bz], 0, TB, M, W);
  wall([26.7, bz], [23.6, B], 0, TB, M, W);
  wall([23.6, bz], [23.6, 16.9], 0, TB, M, W2);
  tri([23.6, bz], [23.6, B], [26.7, bz], TB, ROOF);
  wall([0.2, bz], [3.8, bz], 0, TB, M, W);
  wall([3.8, B], [0.2, bz], 0, TB, M, W);
  wall([3.8, bz], [3.8, 16.9], 0, TB, M, W2);
  tri([3.8, bz], [3.8, B], [0.2, bz], TB, ROOF);
  techo(3.9, 23.5, 17, B - 0.1, TB + 0.02, M, ROOF);
  parapet([[0.2, bz], [3.8, bz], [3.8, 16.9], [23.6, 16.9], [23.6, bz], [26.7, bz], [23.6, B], [3.8, B]], TB, HB);
  // dish / equipment on the back left corner
  caja(4.1, 4.9, TB, HB + 0.6, 23.0, 23.8, 'metal', 0x4a4a4a);

  // ---------- WINDOWS, FRONT BLOCK ----------
  for (let i = 0; i < 13; i++) {
    const y0 = SILL + i * FH, y1 = y0 + WH;
    // corner bays
    bay(L0, L1, 0.6, 2.6, y0, y1, 0.35, glass(i, 1));
    bay(R0, R1, 0.75, 2.75, y0, y1, 0.35, glass(i, 2));
    // single bays on the main face
    bay(L1, R0, 0.9, 2.9, y0, y1, 0.33, glass(i, 3));
    bay(L1, R0, 16.9, 18.9, y0, y1, 0.33, glass(i, 4));
    // two long ribbons
    ventana('frente', 8.0, 13.25, y0, y1, F, {vidrio: glass(i, 5), marco: FR, nx: 4, ny: 1});
    ventana('frente', 13.75, 19.0, y0, y1, F, {vidrio: glass(i, 6), marco: FR, nx: 4, ny: 1});
    caja(7.9, 19.1, y0 - 0.16, y0 - 0.02, F - 0.16, F, M, W);
  }

  // ---------- WINDOWS, WAIST AND BACK BLOCK ----------
  for (let i = 0; i < 12; i++) {
    const y0 = SILL + i * FH, y1 = y0 + WH;
    const o = k => ({vidrio: glass(i, k), marco: FR, nx: 2, ny: 1});
    ventana('der', 11.6, 13.6, y0 + 0.2, y1, 19.7, o(1));
    ventana('der', 14.2, 16.2, y0 + 0.2, y1, 19.7, o(2));
    ventana('izq', 11.6, 13.6, y0 + 0.2, y1, 7.2, o(3));
    ventana('izq', 14.2, 16.2, y0 + 0.2, y1, 7.2, o(4));
    // street-facing faces of the back block
    const w = k => ({vidrio: glass(i, k), marco: FR, nx: 3, ny: 1});
    ventana('frente', 20.2, 23.0, y0 + 0.2, y1, 16.9, w(5));
    ventana('frente', 4.2, 6.9, y0 + 0.2, y1, 16.9, w(6));
    ventana('frente', 24.7, 25.45, y0 + 0.3, y1 - 0.1, bz, {vidrio: glass(i, 7), marco: FR});
    ventana('frente', 1.6, 2.35, y0 + 0.3, y1 - 0.1, bz, {vidrio: glass(i, 8), marco: FR});
    // rear facade
    bay([23.6, B], [3.8, B], 0.15, 2.15, y0, y1, 0.36, glass(i, 2));
    bay([23.6, B], [3.8, B], 17.65, 19.65, y0, y1, 0.36, glass(i, 3));
    ventana('fondo', 7.6, 13.3, y0, y1, B, {vidrio: glass(i, 4), marco: FR, nx: 4, ny: 1});
    ventana('fondo', 14.1, 19.8, y0, y1, B, {vidrio: glass(i, 5), marco: FR, nx: 4, ny: 1});
  }

  // ---------- GROUND FLOOR ----------
  const D = 2.4;
  caja(3.6, 23.4, 0, 0.3, F, D, M, 0x9a8f84);
  // left shopfront with covered panes
  ventana('frente', 4.1, 7.1, 0.35, 3.1, D, {vidrio: 0x8f9999, marco: 0x55524e, nx: 3, ny: 1});
  ventana('frente', 7.3, 10.5, 0.35, 3.1, D, {vidrio: 0xa0a7a5, marco: 0x55524e, nx: 3, ny: 1});
  // central entrance
  pano('frente', 11.2, 15.2, 0.3, 3.1, D - 0.02, 'liso', 0x55483f);
  ventana('frente', 11.6, 13.1, 0.35, 2.9, D - 0.03, {vidrio: 0x34393b, marco: 0x3d2f27, nx: 2, ny: 1});
  ventana('frente', 13.3, 14.8, 0.35, 2.9, D - 0.03, {vidrio: 0x34393b, marco: 0x3d2f27, nx: 2, ny: 1});
  // right glazed doors
  ventana('frente', 16.4, 20.6, 0.35, 3.0, D, {vidrio: 0x3a4246, marco: 0x4a3429, nx: 5, ny: 2});
  // columns carrying the overhang
  caja(10.6, 11.0, 0.3, G, 0.6, 1.0, M, W);
  caja(15.6, 16.0, 0.3, G, 0.6, 1.0, M, W);
  // handrail at the edge of the entrance terrace
  baranda('frente', 17.2, 23.2, 0.3, 0.5, {alto: 0.9, color: 0xb9bbbb, cada: 1});
  // rear service openings
  ventana('fondo', 8.0, 12.0, 0.9, 2.7, B, {vidrio: 0x46545e, marco: FR, nx: 3, ny: 1});
  pano('fondo', 14.5, 17.0, 0, 2.6, B + 0.02, 'metal', 0x6a6c6c);
}
