export const medidas = { ancho: 26.6, fondo: 44.2, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xd9dad8, J = 0xb9bbba, G = 0x35434a, GD = 0x222c32;
  const M = 0x4a4f52, B = 0x2f62a8, DK = 0x3a3d3f, C = 0xa3a19a;
  const R = 26.5, D = 20, F = 7.7, T = 10.5;

  // ---- Base terrace and steps ----
  caja(0, R, 0, 0.5, 0.3, D, 'concreto', C);
  caja(3.8, 10, 0, 0.25, -0.1, 0.3, 'concreto', C);
  caja(17, 23, 0, 0.25, -0.1, 0.3, 'concreto', C);

  // ---- Main showroom core (recessed behind the fascia) ----
  caja(0.3, 25.9, 0.5, F, 2.6, 19.7, 'liso', 0x5b6163);
  caja(0.3, 12.3, 0.5, F, 2.0, 2.6, 'liso', 0x5b6163);
  caja(0, 0.3, 0, F, 0.6, D, 'liso', W);
  caja(0.3, R, 0, F, 19.7, D, 'liso', W2);

  // ---- White piers ----
  caja(0, 0.95, 0, F, 0.6, 2.1, 'liso', W);
  caja(12.3, 14.6, 0, F, 0.15, 2.7, 'liso', W);
  caja(25.7, R, 0, F, 0.05, 0.95, 'liso', W);
  caja(25.7, R, 0, F, 19.0, D, 'liso', W);

  // ---- Upper white band: slab, soffit and parapets ----
  caja(0.3, 26.2, F, 9.8, 0.9, 19.7, 'liso', W2);
  cuad([0, F, 0.5], [12.3, F, 0.5], [12.3, F, D], [0, F, D], 'liso', W2);
  cuad([12.3, F, 0], [R, F, 0], [R, F, D], [12.3, F, D], 'liso', W2);
  caja(0, 12.3, F, T, 0.5, 0.9, 'liso', W);
  caja(12.3, R, F, T, 0, 0.9, 'liso', W);
  caja(0, 0.3, F, T, 0.9, D, 'liso', W);
  caja(26.2, R, F, T, 0.9, D, 'liso', W);
  caja(0.3, 26.2, F, T, 19.7, D, 'liso', W);

  // Panel joints of the fascia
  for (const x of [3.1, 6.2, 9.3]) pano('frente', x, x + 0.03, F, T, 0.485, 'liso', J);
  for (const x of [15.8, 19.4, 23]) pano('frente', x, x + 0.03, F, T, -0.015, 'liso', J);
  pano('frente', 0, 12.3, 9.75, 9.78, 0.485, 'liso', J);
  pano('frente', 12.3, R, 9.75, 9.78, -0.015, 'liso', J);
  for (const z of [4, 8, 12, 16]) pano('der', z, z + 0.03, F, T, R + 0.015, 'liso', J);
  for (const z of [4, 8, 12, 16]) pano('izq', z, z + 0.03, F, T, -0.015, 'liso', J);

  // ---- Low metal roof behind the parapet ----
  inclinado(3, 24, 9.8, 1.6, 10.9, 9.5, 'metal', 0x6f7375);
  inclinado(3, 24, 10.9, 9.5, 9.8, 18.5, 'metal', 0x666a6c);
  for (const x of [3, 24])
    cuad([x, 9.8, 1.6], [x, 9.8, 9.5], [x, 9.8, 18.5], [x, 10.9, 9.5], 'metal', 0x5c6062);

  // ---- Signs ----
  aviso('frente', 1.5, 6.3, 9.15, 10.1, 0.46, 'MADIAUTOS', {fondo: W, tinta: 0x4b4d50});
  aviso('frente', 3.4, 6.3, 8.2, 9.12, 0.46, 'Usados', {fondo: W, tinta: 0x2f86cf});
  aviso('der', 1.2, 10.8, 9.05, 10.2, R + 0.04, 'MADIAUTOS', {fondo: W, tinta: 0x4b4d50});
  aviso('der', 5.4, 10.8, 7.85, 9.02, R + 0.04, 'Usados', {fondo: W, tinta: 0x2f86cf});

  // ---- Front, left bay: two storeys of dark glass ----
  ventana('frente', 0.95, 12.3, 4.45, F, 2.0, {vidrio: G, marco: M, nx: 5, ny: 1});
  ventana('frente', 0.95, 4.8, 0.5, 4.3, 2.0, {vidrio: GD, marco: M, nx: 2, ny: 1});
  ventana('frente', 9.1, 12.3, 0.5, 4.3, 2.0, {vidrio: GD, marco: M, nx: 2, ny: 1});
  caja(0.95, 12.3, 4.28, 4.47, 1.88, 2.0, 'metal', M);

  // White entrance portal with blue reveals
  caja(4.8, 5.7, 0.5, 4.35, 1.0, 2.0, 'liso', W);
  caja(8.4, 9.1, 0.5, 4.35, 1.0, 2.0, 'liso', W);
  caja(5.7, 8.4, 3.3, 4.35, 1.0, 2.0, 'liso', W);
  cuad([5.7, 3.3, 1.0], [8.4, 3.3, 1.0], [8.4, 3.3, 2.0], [5.7, 3.3, 2.0], 'liso', W2);
  caja(5.7, 5.85, 0.5, 3.3, 1.05, 2.0, 'liso', B);
  caja(8.25, 8.4, 0.5, 3.3, 1.05, 2.0, 'liso', B);
  ventana('frente', 5.85, 8.25, 0.5, 3.3, 1.8, {vidrio: GD, marco: DK, nx: 2, ny: 1});
  caja(5.85, 8.25, 0.5, 3.3, 1.82, 2.0, 'liso', DK);
  caja(6.75, 7.35, 3.72, 3.98, 0.95, 1.0, 'metal', 0x8b9094);

  // ---- Front, right bay: tall glass showroom ----
  ventana('frente', 14.6, 25.9, 4.4, F, 2.6, {vidrio: 0x4a5a61, marco: 0x73797b, nx: 6, ny: 2});
  ventana('frente', 14.6, 18, 0.5, 4.2, 2.6, {vidrio: G, marco: 0x73797b, nx: 2, ny: 1});
  ventana('frente', 22.8, 25.9, 0.5, 4.2, 2.6, {vidrio: G, marco: 0x73797b, nx: 2, ny: 1});
  ventana('frente', 18, 22.8, 3.2, 4.2, 2.6, {vidrio: G, marco: 0x73797b, nx: 2, ny: 1});
  ventana('frente', 18, 22.8, 0.5, 3.2, 2.6, {vidrio: GD, marco: 0xc9cccc, nx: 4, ny: 1, grosor: 0.1});
  caja(14.6, 25.9, 4.18, 4.42, 2.46, 2.6, 'metal', 0x8a8f90);

  // Terrace railings
  baranda('frente', 0.95, 3.8, 0.5, 0.5, {alto: 0.9, color: 0x2c2e30, cada: 0.4});
  baranda('frente', 14.6, 17, 0.5, 0.5, {alto: 0.9, color: 0x2c2e30, cada: 0.4});
  baranda('frente', 23, 25.7, 0.5, 0.5, {alto: 0.9, color: 0x2c2e30, cada: 0.4});

  // ---- Right side: glass / blue panel / glass ----
  ventana('der', 2.6, 8, 0.5, 4.2, 25.9, {vidrio: G, marco: 0x73797b, nx: 4, ny: 1});
  ventana('der', 2.6, 8, 4.4, F, 25.9, {vidrio: 0x4a5a61, marco: 0x73797b, nx: 4, ny: 2});
  caja(25.9, 26.35, 0.5, F, 8, 10.8, 'liso', B);
  ventana('der', 10.8, 19, 0.5, 4.2, 25.9, {vidrio: G, marco: 0x73797b, nx: 5, ny: 1});
  ventana('der', 10.8, 19, 4.4, F, 25.9, {vidrio: 0x4a5a61, marco: 0x73797b, nx: 5, ny: 3});
  caja(25.9, 26.05, 4.18, 4.42, 2.6, 8, 'metal', 0x8a8f90);
  caja(25.9, 26.05, 4.18, 4.42, 10.8, 19, 'metal', 0x8a8f90);

  // ---- Back of the showroom ----
  rejilla(1.5, 17, 4.6, 7.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: G, marco: M, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0.4});
  caja(6, 9.5, 0, 3.2, D, D + 0.08, 'metal', 0x8d9294);

  // ---- Glazed link with descending roof ----
  const lx = 19.5, lr = 26, z0 = D, z1 = 29;
  caja(lx, lr, 0, 4.4, z0, z1, 'liso', 0x55595b);
  inclinado(lx - 0.1, lr + 0.1, 6.6, z0, 4.6, z1, 'metal', DK);
  for (const x of [lx, lr])
    cuad([x, 4.4, z0], [x, 4.4, z1], [x, 4.6, z1], [x, 6.6, z0], 'vidrio', G);
  ventana('der', z0 + 0.2, z1, 0.4, 2.3, lr, {vidrio: GD, marco: DK, nx: 6, ny: 1});
  ventana('der', z0 + 0.2, z1, 2.5, 4.4, lr, {vidrio: G, marco: DK, nx: 6, ny: 2});
  for (let i = 0; i < 6; i++) {
    const z = z0 + 0.2 + i * 1.5;
    caja(lr, lr + 0.08, 4.35, 6.6 - (z + 0.08 - z0) * 2 / 9, z, z + 0.08, 'metal', DK);
  }

  // ---- Rear white annex ----
  const ax = 17.6, bz = 44.1, H = 7.2;
  caja(ax, R - 0.1, 0, H - 0.4, z1, bz, 'liso', W);
  caja(ax, R - 0.1, H - 0.4, H, z1, z1 + 0.25, 'liso', W);
  caja(ax, R - 0.1, H - 0.4, H, bz - 0.25, bz, 'liso', W);
  caja(ax, ax + 0.25, H - 0.4, H, z1 + 0.25, bz - 0.25, 'liso', W);
  caja(R - 0.35, R - 0.1, H - 0.4, H, z1 + 0.25, bz - 0.25, 'liso', W);
  techo(ax + 0.25, R - 0.35, z1 + 0.25, bz - 0.25, H - 0.38, 'concreto', 0x8f8f8b);

  // Window with a rounded upper corner
  const px = R - 0.06, n = 8;
  for (let i = 0; i < n; i++) {
    const t0 = (i / n) * Math.PI / 2, t1 = ((i + 1) / n) * Math.PI / 2;
    const za = 32.6 - 2.8 * Math.cos(t0), zb = 32.6 - 2.8 * Math.cos(t1);
    const ya = 3.6 + 2.4 * Math.sin(t0), yb = 3.6 + 2.4 * Math.sin(t1);
    cuad([px, 0.5, za], [px, 0.5, zb], [px, yb, zb], [px, ya, za], 'vidrio', G);
    const zc = 32.6 - 3.1 * Math.cos(t0), zd = 32.6 - 3.1 * Math.cos(t1);
    const yc = 3.6 + 2.7 * Math.sin(t0), yd = 3.6 + 2.7 * Math.sin(t1);
    cuad([px + 0.03, ya, za], [px + 0.03, yb, zb], [px + 0.03, yd, zd], [px + 0.03, yc, zc], 'liso', J);
  }
  caja(R - 0.1, R, 0.5, 6.3, 32.55, 32.75, 'liso', W2);
  caja(R - 0.1, R, 3.3, 3.42, 29.8, 32.6, 'metal', M);

  // Ground floor shopfronts of the annex
  rejilla(33.6, 43.8, 0.3, 3.3, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('der', a0, a1, y0, y1, R - 0.1, {vidrio: i % 2 ? 0x4a3030 : GD, marco: DK, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0.1});
  pano('der', 33.4, 43.9, 3.75, 3.82, R - 0.08, 'liso', J);
  rejilla(18.2, 26, 3.8, 6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, bz, {vidrio: G, marco: M, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0.3});

  // Rooftop equipment
  caja(20, 22, H - 0.4, H + 0.6, 37, 39, 'metal', 0xa5a9aa);
}
