export const medidas = { ancho: 23.4, fondo: 14.1, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa5684c, WHITE = 0xe6e3da, WOOD = 0x4a2d23, TILE = 0xb8663f, RIB = 0x8f4a2f,
        RIDGE = 0xa0553a, BLACK = 0x26282b, IRON = 0x1c1d1f, GLASS = 0x3b454c, GREEN = 0x3f5a30;

  // ---------- main volumes ----------
  caja(0.4, 18.0, 0, 5.6, 4.6, 13.6, 'ladrillo', BRICK);
  caja(18.0, 22.6, 0, 4.9, 4.5, 13.6, 'ladrillo', 0xb06c4a);
  caja(12.6, 17.4, 0, 2.9, 3.2, 4.8, 'ladrillo', BRICK);
  caja(12.6, 17.4, 2.9, 5.6, 3.2, 4.8, 'liso', WHITE);

  // ---------- roof running along x, with tile ribs ----------
  function roofX(x0, x1, z0, z1, ye, yr) {
    const zm = (z0 + z1) / 2, e = 0.03;
    cuad([x0, ye, z0], [x1, ye, z0], [x1, yr, zm], [x0, yr, zm], 'ladrillo', TILE);
    cuad([x1, ye, z1], [x0, ye, z1], [x0, yr, zm], [x1, yr, zm], 'ladrillo', TILE);
    const n = Math.floor((x1 - x0) / 0.45);
    for (let i = 0; i < n; i++) {
      const x = x0 + 0.15 + i * (x1 - x0 - 0.3) / n;
      cuad([x, ye + e, z0], [x + 0.12, ye + e, z0], [x + 0.12, yr + e, zm], [x, yr + e, zm], 'liso', RIB);
      cuad([x + 0.12, ye + e, z1], [x, ye + e, z1], [x, yr + e, zm], [x + 0.12, yr + e, zm], 'liso', RIB);
    }
    caja(x0, x1, yr - 0.08, yr + 0.1, zm - 0.13, zm + 0.13, 'liso', RIDGE);
    caja(x0, x1, ye - 0.16, ye + 0.02, z0, z0 + 0.12, 'liso', WOOD);
    caja(x0, x1, ye - 0.16, ye + 0.02, z1 - 0.12, z1, 'liso', WOOD);
    // soffits closing the eaves
    caja(x0, x1, ye - 0.06, ye, z0 + 0.1, z0 + 0.5, 'liso', WOOD);
    caja(x0, x1, ye - 0.06, ye, z1 - 0.5, z1 - 0.1, 'liso', WOOD);
  }
  // end walls under a roof running along x
  function gableEnd(x, za, zb, yb, ys, yr, mat, col) {
    const zm = (za + zb) / 2;
    cuad([x, yb, za], [x, yb, zm], [x, yr, zm], [x, ys, za], mat, col);
    cuad([x, yb, zm], [x, yb, zb], [x, ys, zb], [x, yr, zm], mat, col);
  }
  roofX(0.15, 18.3, 4.2, 14.0, 5.4, 8.6);
  gableEnd(0.4, 4.6, 13.6, 5.6, 5.66, 8.58, 'liso', WHITE);
  gableEnd(18.0, 4.6, 13.6, 5.6, 5.66, 8.58, 'liso', WHITE);
  roofX(18.0, 22.9, 4.1, 14.0, 4.7, 7.2);
  gableEnd(22.6, 4.5, 13.6, 4.9, 4.9, 7.18, 'liso', WHITE);

  // ---------- projecting front gable ----------
  const GL = 12.2, GR = 17.8, GM = 15, GZ = 2.9, gy = 5.3, gr = 8.2;
  cuad([GL, gy, GZ], [GM, gr, GZ], [GM, gr, 8.5], [GL, gy, 4.2], 'ladrillo', TILE);
  cuad([GM, gr, GZ], [GR, gy, GZ], [GR, gy, 4.2], [GM, gr, 8.5], 'ladrillo', TILE);
  const mainZ = y => 4.2 + (y - 5.4) / 0.653;
  for (let i = 0; i < 11; i++) {
    const z = GZ + 0.2 + i * 0.45;
    // ribs start where the gable roof emerges from the main roof
    const yLow = Math.max(gy, 5.4 + (z + 0.12 - 4.2) * 0.653);
    if (yLow > gr - 0.15 || mainZ(gr) < z) continue;
    const d = (yLow - gy) / (gr - gy) * (GM - GL), e = 0.03;
    cuad([GL + d, yLow + e, z], [GM, gr + e, z], [GM, gr + e, z + 0.12], [GL + d, yLow + e, z + 0.12], 'liso', RIB);
    cuad([GR - d, yLow + e, z], [GM, gr + e, z], [GM, gr + e, z + 0.12], [GR - d, yLow + e, z + 0.12], 'liso', RIB);
  }
  caja(GM - 0.13, GM + 0.13, gr - 0.1, gr + 0.1, GZ, 8.5, 'liso', RIDGE);
  cuad([12.6, 5.6, 3.2], [GM, 5.6, 3.2], [GM, 8.18, 3.2], [12.6, 5.7, 3.2], 'liso', WHITE);
  cuad([GM, 5.6, 3.2], [17.4, 5.6, 3.2], [17.4, 5.7, 3.2], [GM, 8.18, 3.2], 'liso', WHITE);
  // barge boards
  cuad([GL, gy - 0.24, GZ], [GM, gr - 0.24, GZ], [GM, gr + 0.03, GZ], [GL, gy + 0.03, GZ], 'liso', WOOD);
  cuad([GM, gr - 0.24, GZ], [GR, gy - 0.24, GZ], [GR, gy + 0.03, GZ], [GM, gr + 0.03, GZ], 'liso', WOOD);
  // timber frame of the gable
  const wz = 3.12;
  caja(12.55, 17.45, 2.82, 3.04, wz - 0.04, 3.25, 'liso', WOOD);
  caja(12.6, 17.4, 5.45, 5.63, wz, 3.25, 'liso', WOOD);
  for (const x of [12.68, 13.75, 16.25, 17.32])
    caja(x - 0.08, x + 0.08, 3.0, 5.5, wz, 3.25, 'liso', WOOD);
  for (const x of [13.4, 14.2, 15, 15.8, 16.6]) {
    const top = 8.1 - Math.abs(x - GM) * 1.036 - 0.1;
    caja(x - 0.07, x + 0.07, 5.6, top, wz, 3.25, 'liso', WOOD);
  }
  caja(13.8, 16.2, 6.55, 6.69, wz, 3.25, 'liso', WOOD);
  // diagonal braces beside the window
  cuad([12.76, 3.05, 3.15], [12.94, 3.05, 3.15], [13.67, 5.45, 3.15], [13.49, 5.45, 3.15], 'liso', WOOD);
  cuad([17.24, 3.05, 3.15], [17.06, 3.05, 3.15], [16.33, 5.45, 3.15], [16.51, 5.45, 3.15], 'liso', WOOD);
  ventana('frente', 13.85, 16.15, 3.85, 5.35, 3.2, {vidrio: GLASS, marco: WOOD, grosor: 0.1, nx: 4, ny: 2});
  caja(13.75, 16.25, 3.68, 3.84, 3.05, 3.25, 'liso', WOOD);
  ventana('frente', 13.4, 16.6, 0.8, 2.4, 3.2, {vidrio: GLASS, marco: WOOD, grosor: 0.1, nx: 4, ny: 2});
  for (const c of ['izq', 'der']) {
    const p = c === 'izq' ? 12.6 : 17.4;
    pano(c, 3.2, 3.36, 2.9, 5.6, c === 'izq' ? p - 0.02 : p + 0.02, 'liso', WOOD);
  }

  // ---------- white chimney ----------
  caja(11.1, 12.15, 0, 8.55, 4.05, 5.0, 'liso', 0xdedbd2);
  caja(10.98, 12.27, 8.5, 8.68, 3.93, 5.12, 'concreto', 0xc9c5bb);
  caja(11.25, 11.55, 8.65, 9.0, 4.3, 4.75, 'ladrillo', 0x9a5a40);
  caja(11.7, 12.0, 8.65, 9.0, 4.3, 4.75, 'ladrillo', 0x9a5a40);

  // ---------- upper front windows, main body ----------
  for (const x of [1.3, 4.7, 8.1]) {
    caja(x - 0.4, x + 2.4, 3.65, 5.4, 4.54, 4.65, 'liso', WHITE);
    for (const t of [x - 0.4, x - 0.12, x + 2.0, x + 2.28])
      caja(t, t + 0.12, 3.65, 5.4, 4.48, 4.6, 'liso', WOOD);
    caja(x - 0.45, x + 2.45, 3.58, 3.74, 4.4, 4.62, 'liso', WOOD);
    ventana('frente', x, x + 2.0, 3.85, 5.2, 4.54, {vidrio: GLASS, marco: WOOD, grosor: 0.09, nx: 4, ny: 2});
  }
  // ground floor behind the terrace
  for (const x of [1.0, 3.7, 8.3])
    ventana('frente', x, x + 2.2, 0.75, 2.5, 4.6, {vidrio: GLASS, marco: WOOD, grosor: 0.09, nx: 3, ny: 2});
  caja(6.25, 7.95, 0, 2.6, 4.5, 4.65, 'liso', WOOD);
  ventana('frente', 6.4, 7.8, 0.2, 2.45, 4.5, {vidrio: GLASS, marco: 0x35201a, nx: 2, ny: 3});

  // ---------- right wing ----------
  ventana('frente', 18.9, 21.7, 3.0, 4.3, 4.5, {vidrio: GLASS, marco: WOOD, grosor: 0.1, nx: 4, ny: 2});
  caja(18.75, 21.85, 2.84, 2.99, 4.36, 4.55, 'liso', WOOD);
  ventana('frente', 20.2, 22.0, 0.85, 2.2, 4.5, {vidrio: GLASS, marco: WHITE, nx: 3, ny: 2});
  caja(18.6, 19.7, 0, 2.3, 4.42, 4.55, 'liso', WOOD);
  for (const z of [5.8, 8.3, 10.8]) {
    ventana('der', z, z + 1.5, 3.0, 4.3, 22.6, {vidrio: GLASS, marco: WOOD, nx: 2, ny: 2});
    ventana('der', z, z + 1.5, 0.9, 2.2, 22.6, {vidrio: GLASS, marco: WOOD, nx: 2, ny: 2});
  }
  // timbering on the right end gable
  caja(22.55, 22.67, 4.75, 4.93, 4.5, 13.6, 'liso', WOOD);
  for (let i = 0; i < 7; i++) {
    const z = 5.75 + i * 1.1;
    const top = 7.0 - Math.abs(z - 9.05) * 0.505;
    caja(22.55, 22.67, 4.9, top, z - 0.07, z + 0.07, 'liso', WOOD);
  }

  // ---------- left side: mostly closed, near the neighbour ----------
  caja(0.33, 0.45, 5.45, 5.63, 4.6, 13.6, 'liso', WOOD);
  for (let i = 0; i < 7; i++) {
    const z = 5.8 + i * 1.1;
    const top = 8.35 - Math.abs(z - 9.1) * 0.653;
    caja(0.33, 0.45, 5.6, top, z - 0.07, z + 0.07, 'liso', WOOD);
  }
  for (const z of [6.2, 10.4])
    ventana('izq', z, z + 1.3, 3.8, 5.0, 0.4, {vidrio: GLASS, marco: WOOD, nx: 2, ny: 2});

  // ---------- back ----------
  for (const x of [1.6, 4.9, 8.2, 11.5, 14.8]) {
    ventana('fondo', x, x + 1.8, 3.7, 5.0, 13.6, {vidrio: GLASS, marco: WOOD, nx: 3, ny: 2});
    if (x !== 8.2) ventana('fondo', x, x + 1.8, 0.9, 2.3, 13.6, {vidrio: GLASS, marco: WOOD, nx: 3, ny: 2});
  }
  caja(8.5, 9.6, 0, 2.3, 13.55, 13.68, 'liso', WOOD);
  ventana('fondo', 19.3, 21.3, 3.0, 4.2, 13.6, {vidrio: GLASS, marco: WOOD, nx: 3, ny: 2});
  ventana('fondo', 19.3, 21.3, 0.9, 2.2, 13.6, {vidrio: GLASS, marco: WOOD, nx: 3, ny: 2});
  caja(0.4, 18.0, 2.85, 3.0, 13.55, 13.66, 'concreto', 0xb9b1a3);

  // ---------- covered front terrace ----------
  caja(0.25, 18.15, 0, 0.1, 0.15, 4.7, 'ladrillo', 0x8d6250);
  const px = [0.35, 3.3, 6.2, 9.2, 12.2, 15.1, 18.05];
  const ph = [0.2, 0, 0.18, 0.02, 0.16, 0, 0.12];
  for (let i = 0; i < px.length; i++) {
    const h = ph[i];
    caja(px[i] - 0.05, px[i] + 0.05, 0, 2.72 + h, 0.3, 0.4, 'metal', IRON);
    if (i === px.length - 1) break;
    const a = px[i], b = px[i + 1], k = ph[i + 1];
    cuad([a, 2.72 + h, 0.3], [b, 2.72 + k, 0.3], [b, 3.35 + k, 4.6], [a, 3.35 + h, 4.6], 'liso', BLACK);
    cuad([a, 2.4 + h, 0.3], [b, 2.4 + k, 0.3], [b, 2.72 + k, 0.3], [a, 2.72 + h, 0.3], 'liso', 0x1f2123);
  }
  // awning side flaps
  cuad([0.35, 2.6, 0.3], [0.35, 3.2, 4.6], [0.35, 3.55, 4.6], [0.35, 2.92, 0.3], 'liso', BLACK);
  cuad([18.05, 2.5, 0.3], [18.05, 3.1, 4.6], [18.05, 3.47, 4.6], [18.05, 2.84, 0.3], 'liso', BLACK);

  // low wall, iron fence and planted screens
  const fence = [[0.3, 6.2], [7.9, 18.1]];
  for (const [a, b] of fence) {
    caja(a, b, 0, 0.4, 0.18, 0.42, 'ladrillo', 0x7d5040);
    baranda('frente', a, b, 0.4, 0.24, {alto: 1.6, color: IRON, cada: 0.2});
  }
  baranda('frente', 6.2, 7.9, 0.1, 0.24, {alto: 1.9, color: IRON, cada: 0.17});
  caja(7.84, 7.96, 0, 2.5, 0.28, 0.4, 'metal', IRON);
  caja(18.0, 18.15, 0, 0.4, 0.4, 4.5, 'ladrillo', 0x7d5040);
  baranda('der', 0.3, 4.5, 0.4, 18.08, {alto: 1.6, color: IRON, cada: 0.2});
  caja(0.28, 0.42, 0, 2.2, 0.4, 4.6, 'ladrillo', BRICK);
  const pl = [[0.6, 3.1], [3.5, 6.0], [8.1, 9.0], [9.4, 12.0], [12.4, 14.9], [15.3, 17.9]];
  for (let i = 0; i < pl.length; i++) {
    const [a, b] = pl[i];
    caja(a, b, 0, 0.55, 0.42, 0.8, 'liso', 0x3a2a22);
    caja(a + 0.05, b - 0.05, 0.5, i % 2 ? 1.45 : 1.7, 0.46, 0.76, 'liso', i % 2 ? GREEN : 0x4a6838);
  }
}
