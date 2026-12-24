export const medidas = { ancho: 13.0, fondo: 56.8, alto: 15.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdc3a6, CREMA2 = 0xc2b799, VERDE = 0x76b04a, VERDE2 = 0x5d9440;
  const MARCO = 0x2e2723, VID = 0x2c343a, CORT = 0x98a1a6, PERS = 0x6e5c49;
  const TEJA = 0x8c9092, BORDE = 0x8a7e66, REPISA = 0x4a3a31;
  const M = 'concreto';
  const filas = [3.5, 6.1, 8.7];
  const HV = 1.3;

  // triangle expressed as a flat quad
  const tri = (a, b, c, col) =>
    cuad(a, b, c, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], M, col);

  // sloped roof slab (slope along x) with visible edges
  const alero = (xa, ya, xb, yb, za, zb, zf) => {
    const t = 0.14;
    cuad([xa, ya + t, za], [xb, yb + t, zb], [xb, yb + t, zf], [xa, ya + t, zf], 'metal', TEJA);
    cuad([xa, ya, za], [xb, yb, zb], [xb, yb + t, zb], [xa, ya + t, za], 'liso', BORDE);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb + t, zf], [xa, ya + t, zf], 'liso', BORDE);
    cuad([xa, ya, za], [xa, ya, zf], [xa, ya + t, zf], [xa, ya + t, za], 'liso', BORDE);
    cuad([xb, yb, zb], [xb, yb, zf], [xb, yb + t, zf], [xb, yb + t, zb], 'liso', BORDE);
    cuad([xa, ya, za], [xb, yb, zb], [xb, yb, zf], [xa, ya, zf], 'liso', BORDE);
  };

  // ---------- FRONT BLOCK: gabled volume ----------
  caja(5.8, 10.9, 0, 10.6, 4.0, 11.7, M, CREMA);
  caja(2.1, 5.8, 0, 10.9, 5.0, 10.2, M, CREMA);
  tri([5.8, 10.6, 4.0], [10.9, 10.6, 4.0], [5.8, 12.2, 4.0], CREMA);
  tri([5.8, 10.6, 11.7], [10.9, 10.6, 11.7], [5.8, 12.2, 11.7], CREMA);
  cuad([5.8, 10.6, 10.2], [5.8, 10.6, 11.7], [5.8, 12.2, 11.7], [5.8, 12.2, 10.2], M, CREMA);
  // oblique left half of the facade
  cuad([2.1, 0, 5.0], [5.8, 0, 4.0], [5.8, 12.2, 4.0], [2.1, 10.9, 5.0], M, CREMA);
  alero(5.8, 12.2, 10.98, 10.58, 3.92, 3.92, 11.7);
  alero(2.02, 10.88, 5.8, 12.2, 4.95, 3.92, 10.2);
  // vertical joint below the ridge
  caja(5.78, 5.82, 2.8, 12.1, 3.97, 4.02, 'liso', 0xb0a78d);
  // antenna
  caja(5.3, 5.34, 11.9, 13.4, 6.5, 6.54, 'metal', 0x444444);

  // lower side strip, set back
  caja(0.9, 2.1, 0, 9.6, 7.1, 10.2, M, CREMA);
  tri([0.9, 9.6, 7.1], [2.1, 9.6, 7.1], [2.1, 10.2, 7.1], CREMA);
  alero(0.82, 9.58, 2.1, 10.2, 7.02, 7.02, 10.2);

  // corner windows at the left end of the facade
  const obl = (x, d) => 5.0 - (x - 2.1) / 3.7 - d;
  const bandaObl = (xa, xb, y0, y1, d, mat, col) =>
    cuad([xa, y0, obl(xa, d)], [xb, y0, obl(xb, d)], [xb, y1, obl(xb, d)], [xa, y1, obl(xa, d)], mat, col);
  filas.forEach((y, i) => {
    bandaObl(2.1, 3.2, y, y + HV, 0.02, 'liso', MARCO);
    bandaObl(2.19, 3.11, y + 0.08, y + HV - 0.08, 0.035, 'vidrio', i === 1 ? VID : CORT);
    // sill
    bandaObl(2.02, 3.28, y - 0.09, y, 0.07, 'liso', REPISA);
    cuad([2.02, y, obl(2.02, 0.07)], [3.28, y, obl(3.28, 0.07)], [3.28, y, obl(3.28, 0)], [2.02, y, obl(2.02, 0)], 'liso', REPISA);
    ventana('izq', 5.05, 6.95, y, y + HV, 2.1, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    caja(2.0, 2.1, y - 0.09, y, 5.03, 7.05, 'liso', REPISA);
  });

  // green bay windows on the main facade
  const vidBahia = [VID, PERS, CORT];
  const verdes = [[2.6, 3.5], [4.8, 6.1], [7.4, 8.7]];
  verdes.forEach(v => caja(6.1, 8.5, v[0], v[1], 3.48, 4.0, M, VERDE));
  filas.forEach((y, i) => {
    caja(6.25, 8.35, y, y + HV, 3.62, 4.0, 'liso', MARCO);
    ventana('frente', 6.27, 8.33, y + 0.03, y + HV - 0.02, 3.62, {vidrio: vidBahia[i], marco: MARCO, nx: i === 0 ? 3 : 2, ny: 1});
    pano('izq', 3.68, 3.95, y + 0.08, y + HV - 0.08, 6.24, 'vidrio', vidBahia[i]);
    pano('der', 3.68, 3.95, y + 0.08, y + HV - 0.08, 8.36, 'vidrio', vidBahia[i]);
    caja(6.05, 8.55, y - 0.07, y, 3.42, 4.0, 'liso', REPISA);
  });
  caja(6.0, 8.6, 10.0, 10.17, 3.38, 4.0, 'liso', VERDE2);

  // ---------- ENTRANCE CANOPY AND GATEHOUSE ----------
  const P = [[6.0, 0.15], [12.75, 1.05], [10.95, 3.7], [6.0, 4.0]];
  [2.3, 2.72].forEach(y =>
    cuad([P[0][0], y, P[0][1]], [P[1][0], y, P[1][1]], [P[2][0], y, P[2][1]], [P[3][0], y, P[3][1]], 'liso', y > 2.5 ? VERDE2 : 0xd8d3c4));
  for (let i = 0; i < 4; i++) {
    const a = P[i], b = P[(i + 1) % 4];
    cuad([a[0], 2.3, a[1]], [b[0], 2.3, b[1]], [b[0], 2.72, b[1]], [a[0], 2.72, a[1]], 'liso', VERDE);
  }
  cuad([6.0, 2.64, 0.12], [12.78, 2.64, 1.02], [12.78, 2.76, 1.02], [6.0, 2.76, 0.12], 'liso', 0xa9cf8b);
  bandaObl(3.3, 5.8, 2.3, 2.72, 0.04, 'liso', VERDE);
  caja(6.15, 6.4, 0, 2.3, 0.4, 0.65, M, 0xd8d3c4);
  caja(9.3, 9.55, 0, 2.3, 0.8, 1.05, M, 0xd8d3c4);
  caja(12.0, 12.25, 0, 2.3, 1.15, 1.4, M, 0xd8d3c4);
  caja(8.0, 10.6, 0, 2.3, 2.3, 4.0, M, CREMA2);
  ventana('frente', 8.2, 9.4, 1.0, 2.1, 2.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 9.6, 10.4, 0.05, 2.15, 2.3, {vidrio: VID, marco: MARCO});
  ventana('izq', 2.6, 3.7, 1.0, 2.1, 8.0, {vidrio: VID, marco: MARCO});
  ventana('frente', 6.4, 7.7, 0.9, 2.1, 4.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- RIGHT SIDE, CREAM STRETCH ----------
  filas.forEach(y => {
    // shallow balconies with cream parapets
    caja(10.9, 11.12, y - 0.95, y, 5.5, 7.4, M, CREMA2);
    caja(10.9, 11.15, y, y + 0.06, 5.45, 7.45, 'liso', REPISA);
    ventana('der', 5.6, 7.3, y + 0.06, y + HV, 10.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('der', 8.9, 10.4, y, y + HV, 10.9, {vidrio: CORT, marco: MARCO, nx: 2, ny: 1});
    caja(10.9, 11.0, y - 0.07, y, 8.85, 10.45, 'liso', REPISA);
  });
  ventana('der', 5.6, 7.3, 0.9, 2.1, 10.9, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 8.9, 10.0, 0.05, 2.15, 10.9, {vidrio: VID, marco: MARCO});

  // ---------- TALL CREAM VOLUME, SINGLE-PITCH ROOF ----------
  const alta = (x0, x1, z0, z1) => {
    caja(x0, x1, 0, 12.2, z0, z1, M, CREMA2);
    [z0, z1].forEach(z => tri([x1, 12.2, z], [x0, 12.2, z], [x0, 15.2, z], CREMA2));
    cuad([x0, 12.2, z0], [x0, 12.2, z1], [x0, 15.2, z1], [x0, 15.2, z0], M, CREMA2);
    alero(x0 - 0.08, 15.24, x1, 12.2, z0 - 0.08, z0 - 0.08, z1 + 0.08);
    // wide horizontal windows on the left side
    [3.5, 6.1, 8.7, 11.2].forEach((y, i) => {
      ventana('izq', z0 + 1.0, z1 - 0.7, y, y + 1.25, x0, {vidrio: i % 2 ? VID : 0x3a4146, marco: MARCO, nx: 4, ny: 1});
      caja(x0 - 0.08, x0, y - 0.08, y, z0 + 0.95, z1 - 0.65, 'liso', REPISA);
    });
    ventana('izq', z1 - 1.7, z1 - 0.8, 12.9, 14.3, x0, {vidrio: VID, marco: MARCO});
    ventana('izq', z0 + 1.0, z0 + 2.2, 0.05, 2.2, x0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', z0 + 3.2, z1 - 0.7, 1.0, 2.1, x0, {vidrio: VID, marco: MARCO, nx: 3});
  };
  alta(0.2, 6.4, 10.2, 17.2);
  // small windows on its front-facing wall
  [6.1, 8.7].forEach(y => ventana('frente', 0.25, 0.86, y, y + 1.1, 10.2, {vidrio: VID, marco: MARCO}));

  // ---------- GREEN VOLUMES BEHIND ----------
  caja(6.4, 11.7, 0, 12.0, 11.7, 24.4, M, VERDE);
  caja(6.4, 11.76, 12.0, 12.14, 11.64, 24.4, 'liso', BORDE);
  caja(0.25, 6.4, 0, 13.1, 17.2, 24.4, M, VERDE);
  caja(0.19, 6.46, 13.1, 13.24, 17.28, 24.46, 'liso', BORDE);
  caja(9.6, 11.4, 12.0, 13.8, 17.0, 19.0, M, VERDE);
  caja(9.55, 11.45, 13.8, 13.92, 16.95, 19.05, 'liso', BORDE);
  // projecting bays on the right side
  [12.4, 18.6].forEach(z => {
    filas.forEach(y => {
      caja(11.7, 12.05, y - 1.2, y, z, z + 3.4, M, VERDE);
      caja(11.7, 11.95, y, y + 1.4, z + 0.1, z + 3.3, 'liso', MARCO);
      ventana('der', z + 0.12, z + 3.28, y + 0.03, y + 1.38, 11.95, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
      pano('frente', 11.73, 11.92, y + 0.08, y + 1.3, z + 0.09, 'vidrio', VID);
    });
    caja(11.7, 12.05, 10.1, 10.25, z, z + 3.4, 'liso', VERDE2);
  });
  filas.forEach(y => {
    ventana('der', 16.4, 17.7, y, y + HV, 11.7, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 22.6, 23.9, y, y + HV, 11.7, {vidrio: CORT, marco: MARCO, nx: 2});
  });
  [12.6, 16.2, 20.0].forEach(z =>
    ventana('der', z, z + 2.4, 0.9, 2.1, 11.7, {vidrio: VID, marco: MARCO, nx: 3}));
  // left green side
  [3.5, 6.1, 8.7, 11.1].forEach((y, i) => {
    ventana('izq', 17.9, 20.2, y, y + (i === 3 ? 1.6 : HV), 0.25, {vidrio: VID, marco: MARCO, nx: 2, ny: i === 3 ? 2 : 1});
    ventana('izq', 21.3, 23.6, y, y + (i === 3 ? 1.6 : HV), 0.25, {vidrio: CORT, marco: MARCO, nx: 2, ny: 1});
  });
  ventana('izq', 18.2, 20.0, 1.0, 2.1, 0.25, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 21.5, 23.3, 1.0, 2.1, 0.25, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- LINK ----------
  caja(1.2, 10.4, 0, 9.9, 24.4, 27.0, M, CREMA2);
  filas.slice(0, 2).forEach(y => {
    ventana('der', 25.0, 26.4, y, y + HV, 10.4, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 25.0, 26.4, y, y + HV, 1.2, {vidrio: VID, marco: MARCO, nx: 2});
  });

  // ---------- REAR BLOCK (inferred, same language) ----------
  caja(0.6, 11.1, 0, 10.6, 27.0, 54.7, M, CREMA);
  [27.0, 54.7].forEach(z => tri([0.6, 10.6, z], [11.1, 10.6, z], [5.8, 12.2, z], CREMA));
  alero(5.8, 12.2, 11.16, 10.58, 26.94, 26.94, 54.78);
  alero(0.54, 10.58, 5.8, 12.2, 26.94, 26.94, 54.78);
  alta(0.52, 6.2, 37.0, 44.0);

  [29.0, 38.5, 48.0].forEach(z => {
    filas.forEach((y, i) => {
      caja(11.1, 11.36, y - 1.3, y, z, z + 3.0, M, VERDE);
      caja(11.1, 11.28, y, y + HV, z + 0.1, z + 2.9, 'liso', MARCO);
      ventana('der', z + 0.12, z + 2.88, y + 0.02, y + HV - 0.02, 11.28, {vidrio: vidBahia[i], marco: MARCO, nx: 3, ny: 1});
    });
    caja(11.1, 11.36, 10.0, 10.15, z, z + 3.0, 'liso', VERDE2);
  });
  [33.4, 35.8, 43.0, 45.4, 52.4].forEach((z, k) => {
    filas.forEach((y, i) =>
      ventana('der', z, z + 1.4, y, y + HV, 11.1, {vidrio: (k + i) % 3 ? VID : CORT, marco: MARCO, nx: 2}));
    ventana('der', z, z + 1.4, 1.0, 2.1, 11.1, {vidrio: VID, marco: MARCO, nx: 2});
  });
  [28.2, 31.2, 34.2, 45.2, 48.4, 51.6].forEach((z, k) => {
    filas.forEach((y, i) =>
      ventana('izq', z, z + 1.8, y, y + HV, 0.6, {vidrio: (k + i) % 3 ? VID : CORT, marco: MARCO, nx: 2}));
    ventana('izq', z, z + 1.8, 1.0, 2.1, 0.6, {vidrio: VID, marco: MARCO, nx: 2});
  });

  // back facade
  filas.forEach((y, i) => {
    ventana('fondo', 1.6, 3.0, y, y + HV, 54.7, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 8.8, 10.2, y, y + HV, 54.7, {vidrio: CORT, marco: MARCO, nx: 2});
    caja(4.6, 7.0, y - 1.3, y, 54.7, 55.2, M, VERDE);
    caja(4.75, 6.85, y, y + HV, 54.7, 55.08, 'liso', MARCO);
    ventana('fondo', 4.77, 6.83, y + 0.02, y + HV - 0.02, 55.08, {vidrio: vidBahia[i], marco: MARCO, nx: 2});
  });
  caja(4.5, 7.1, 10.0, 10.17, 54.7, 55.28, 'liso', VERDE2);
  ventana('fondo', 5.2, 6.4, 0.05, 2.1, 54.7, {vidrio: VID, marco: MARCO, nx: 2});
}
