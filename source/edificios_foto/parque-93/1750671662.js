export const medidas = { ancho: 19, fondo: 27.2, alto: 9.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xb9c0cc, W2 = 0xa9b1be, G = 0x8d959c, G2 = 0x7b848e;
  const BR = 0x75665a, BR2 = 0x5c5047, DK = 0x24211f, VD = 0x2b2a2c, VG = 0x4a5a58;
  const RF = 0x85898b, MT = 0x5a5f64;

  // ---------- GROUND FLOOR ----------
  caja(0.3, 15.2, 0, 3.3, 1.5, 26.9, 'liso', W);
  caja(15.2, 18.95, 0, 3.3, 2.7, 26.9, 'liso', W);
  caja(0.32, 15.2, 0, 0.18, 1.44, 1.5, 'liso', G);

  // low front-left volume: parapet of the terrace
  caja(0.3, 7.0, 3.3, 3.75, 1.5, 1.75, 'liso', W);
  caja(0.28, 7.0, 3.75, 3.81, 1.46, 1.8, 'liso', W2);
  techo(0.3, 7.0, 1.75, 7.0, 3.32, 'concreto', G);

  // long strip window of the low volume
  ventana('frente', 1.4, 6.5, 1.95, 2.85, 1.5, {vidrio: VG, marco: DK, grosor: 0.08, nx: 3, ny: 1});
  // ventilation grille
  caja(4.8, 5.9, 0.65, 1.5, 1.46, 1.5, 'metal', 0x8b929b);
  for (let i = 0; i < 7; i++) {
    caja(4.86, 5.84, 0.7 + i * 0.11, 0.75 + i * 0.11, 1.42, 1.46, 'metal', 0xb4bac2);
  }

  // recessed ground floor under the projecting volume
  ventana('frente', 7.6, 11.7, 1.95, 2.95, 1.5, {vidrio: VD, marco: DK, grosor: 0.08, nx: 3, ny: 1});
  ventana('frente', 12.5, 14.8, 0.18, 2.95, 1.5, {vidrio: VD, marco: DK, grosor: 0.09, nx: 2, ny: 1});

  // ---------- PROJECTING UPPER VOLUME ----------
  const ux0 = 7.0, ux1 = 15.2, wx0 = 7.45, wx1 = 12.0, wy0 = 4.25, wy1 = 6.05;
  caja(ux0, ux1, 3.3, 6.6, 0.75, 7.0, 'liso', W);
  caja(ux0, ux1, 3.2, wy0, 0.3, 0.75, 'liso', W);
  caja(ux0, ux1, wy1, 6.6, 0.3, 0.75, 'liso', W);
  caja(ux0, wx0, wy0, wy1, 0.3, 0.75, 'liso', W);
  caja(wx1, ux1, wy0, wy1, 0.3, 0.75, 'liso', W);
  // dark lining of the deep opening
  caja(wx0, wx1, wy0, wy0 + 0.05, 0.36, 0.75, 'liso', DK);
  caja(wx0, wx1, wy1 - 0.05, wy1, 0.36, 0.75, 'liso', DK);
  caja(wx0, wx0 + 0.05, wy0 + 0.05, wy1 - 0.05, 0.36, 0.75, 'liso', DK);
  caja(wx1 - 0.05, wx1, wy0 + 0.05, wy1 - 0.05, 0.36, 0.75, 'liso', DK);
  ventana('frente', wx0 + 0.05, wx1 - 0.05, wy0 + 0.05, wy1 - 0.05, 0.75, {vidrio: VD, marco: DK, grosor: 0.07, nx: 4, ny: 1});
  // panel joint where the facade folds
  caja(12.6, 12.64, 3.2, 6.6, 0.28, 0.3, 'liso', W2);

  // round emblem
  const disco = (cx, cy, r, z, col) => {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
    }
  };
  disco(14.1, 4.75, 0.55, 0.28, 0x1f1f20);
  disco(14.1, 4.75, 0.46, 0.265, 0xa8925c);
  disco(14.1, 4.75, 0.41, 0.25, 0x1f1f20);
  caja(13.85, 14.35, 4.71, 4.79, 0.23, 0.29, 'liso', 0xa8925c);
  caja(14.06, 14.14, 4.5, 5.0, 0.23, 0.29, 'liso', 0xa8925c);

  // roof of the front volume, with parapet
  techo(ux0, ux1, 0.3, 7.0, 6.62, 'concreto', G);
  caja(ux0, ux1, 6.6, 6.85, 0.3, 0.5, 'liso', W);
  caja(ux0, ux0 + 0.2, 6.6, 6.85, 0.5, 7.0, 'liso', W);
  // floodlight on the parapet
  caja(8.0, 8.5, 6.6, 6.72, 0.06, 0.32, 'metal', 0x6b6f72);

  // ---------- RIGHT SET-BACK BAY (ENTRANCE) ----------
  caja(15.2, 18.95, 3.0, 6.6, 2.05, 7.0, 'liso', W);
  caja(18.6, 18.95, 0, 3.0, 2.05, 2.7, 'liso', W);
  ventana('frente', 15.5, 18.6, 3.9, 6.1, 2.05, {vidrio: 0x5d594e, marco: DK, grosor: 0.1, nx: 2, ny: 1});
  caja(15.3, 18.8, 3.1, 3.7, 2.01, 2.05, 'liso', 0x33353a);
  ventana('frente', 15.4, 17.0, 0.05, 2.7, 2.7, {vidrio: VD, marco: DK, grosor: 0.09, nx: 2, ny: 1});
  ventana('frente', 17.15, 18.5, 1.9, 2.7, 2.7, {vidrio: VG, marco: DK, nx: 2, ny: 1});
  aviso('frente', 17.5, 18.1, 1.3, 1.6, 2.67, 'SALIDA', {fondo: 0x2c8a55, tinta: 0xffffff});
  techo(15.2, 18.95, 2.05, 7.0, 6.62, 'concreto', G);
  caja(15.2, 18.95, 6.6, 6.85, 2.05, 2.25, 'liso', W);
  caja(18.75, 18.95, 6.6, 6.85, 2.25, 26.7, 'liso', W);

  // white plant room on the roof
  caja(14.2, 17.4, 6.6, 7.9, 3.4, 6.2, 'liso', 0xc3c9d2);
  caja(14.12, 17.48, 7.9, 7.98, 3.32, 6.28, 'liso', W2);
  caja(15.0, 15.5, 7.1, 7.5, 3.36, 3.4, 'metal', 0x9299a1);
  caja(16.1, 16.6, 7.1, 7.5, 3.36, 3.4, 'metal', 0x9299a1);

  // ---------- SECOND FLOOR, SET BACK BEHIND THE TERRACE ----------
  caja(0.35, 18.95, 3.3, 6.6, 7.0, 26.7, 'concreto', 0xa1a8b0);
  ventana('frente', 1.0, 2.3, 3.6, 5.7, 7.0, {vidrio: VD, marco: 0x4a4440, grosor: 0.09});
  ventana('frente', 2.9, 4.2, 3.6, 5.7, 7.0, {vidrio: VD, marco: 0x4a4440, grosor: 0.09});
  // downpipe
  caja(6.5, 6.6, 3.3, 6.6, 6.9, 7.0, 'metal', 0x4c5054);
  techo(0.35, 18.95, 7.0, 26.7, 6.62, 'concreto', G);
  caja(0.35, 18.75, 6.6, 6.85, 26.5, 26.7, 'concreto', W2);
  caja(0.35, 0.55, 6.6, 6.85, 20.0, 26.5, 'concreto', W2);

  // ---------- THIRD FLOOR WITH SHED ROOF ----------
  caja(0.5, 16.0, 6.6, 8.6, 7.3, 15.5, 'liso', 0x99a3b1);
  ventana('frente', 0.9, 4.3, 7.15, 8.4, 7.3, {vidrio: 0x4b5357, marco: 0xc2c8cd, grosor: 0.06, nx: 4, ny: 1});
  ventana('frente', 4.7, 5.8, 6.65, 8.45, 7.3, {vidrio: 0xa9b5bf, marco: 0xd0d4d8, grosor: 0.08, nx: 1, ny: 2});
  ventana('frente', 6.6, 15.6, 7.75, 8.4, 7.3, {vidrio: 0x4b5357, marco: 0xc2c8cd, grosor: 0.06, nx: 8, ny: 1});
  ventana('izq', 7.7, 9.7, 7.15, 8.4, 0.5, {vidrio: 0x4b5357, marco: 0xc2c8cd, nx: 2, ny: 1});
  ventana('der', 8.2, 14.6, 7.3, 8.3, 16.0, {vidrio: 0x4b5357, marco: 0xc2c8cd, nx: 5, ny: 1});
  // corrugated roof, falling gently to the right
  const rx0 = 0.25, rx1 = 16.4, rz0 = 6.8, rz1 = 15.7, ya = 9.05, yb = 8.75;
  cuad([rx0, ya, rz0], [rx1, yb, rz0], [rx1, yb, rz1], [rx0, ya, rz1], 'metal', RF);
  cuad([rx0, 8.58, rz0], [rx1, 8.58, rz0], [rx1, 8.58, rz1], [rx0, 8.58, rz1], 'liso', 0x70767c);
  cuad([rx0, 8.58, rz0], [rx1, 8.58, rz0], [rx1, yb, rz0], [rx0, ya, rz0], 'metal', MT);
  cuad([rx0, 8.58, rz1], [rx1, 8.58, rz1], [rx1, yb, rz1], [rx0, ya, rz1], 'metal', MT);
  cuad([rx0, 8.58, rz0], [rx0, 8.58, rz1], [rx0, ya, rz1], [rx0, ya, rz0], 'metal', MT);
  cuad([rx1, 8.58, rz0], [rx1, 8.58, rz1], [rx1, yb, rz1], [rx1, yb, rz0], 'metal', MT);
  for (let i = 1; i < 27; i++) {
    const x = rx0 + i * 0.6;
    const y = ya + (yb - ya) * (x - rx0) / (rx1 - rx0);
    caja(x, x + 0.06, y - 0.03, y + 0.04, rz0, rz1, 'metal', 0x74797c);
  }

  // terrace railing over the front volume
  baranda('frente', 7.3, 14.0, 6.62, 1.0, {alto: 0.7, color: MT, cada: 0.6});

  // ---------- TALL REAR-LEFT BLOCK ----------
  caja(0.3, 6.2, 3.3, 9.8, 10.2, 20.0, 'concreto', 0x929a9f);
  caja(0.24, 6.26, 9.8, 9.9, 10.14, 20.06, 'concreto', G2);
  // weathering streaks and joints on the exposed side
  for (let i = 0; i < 9; i++) {
    const z = 10.8 + i * 1.03;
    const h = 1.1 + ((i * 7) % 5) * 0.45;
    pano('izq', z, z + 0.22, 9.8 - h, 9.8, 0.285, 'concreto', 0x7e878b);
  }
  caja(0.27, 0.3, 6.55, 6.62, 10.2, 20.0, 'concreto', G2);
  ventana('izq', 12.6, 14.2, 4.5, 6.9, 0.3, {vidrio: VD, marco: 0x3d3f42, grosor: 0.1, saliente: 0.1, nx: 2, ny: 1});
  ventana('izq', 17.0, 18.4, 4.5, 6.2, 0.3, {vidrio: VD, marco: 0x3d3f42, grosor: 0.1, nx: 2, ny: 1});
  ventana('fondo', 1.4, 5.0, 7.3, 8.7, 20.0, {vidrio: VG, marco: DK, nx: 3, ny: 1});

  // ---------- LEFT BOUNDARY WALL WITH TRELLIS ----------
  caja(0.08, 0.3, 0, 3.65, 1.75, 27.0, 'concreto', BR);
  caja(0.03, 0.34, 3.65, 3.73, 1.75, 27.0, 'concreto', BR2);
  caja(0.05, 0.3, 0, 3.75, 1.5, 1.75, 'liso', W);
  for (let i = 0; i <= 41; i++) {
    const z = 2.0 + i * 0.6;
    caja(0.05, 0.08, 0.3, 3.4, z, z + 0.035, 'metal', BR2);
  }
  for (let j = 0; j < 7; j++) {
    const y = 0.35 + j * 0.5;
    caja(0.03, 0.08, y, y + 0.035, 2.0, 26.7, 'metal', BR2);
  }
  // security camera at the front corner
  caja(0.1, 0.18, 3.7, 4.15, 2.3, 2.38, 'metal', 0xd8dadc);
  caja(0.04, 0.24, 4.1, 4.28, 2.05, 2.45, 'metal', 0xe4e6e8);

  // ---------- BACK ----------
  rejilla(1.2, 18.0, 3.8, 6.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.3, y1, 26.7, {vidrio: VG, marco: DK, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0});
  rejilla(1.2, 14.4, 0.9, 2.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26.9, {vidrio: VG, marco: DK, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0});
  ventana('fondo', 15.6, 17.4, 0.05, 2.5, 26.9, {vidrio: VD, marco: DK, nx: 2, ny: 1});

  // ---------- RIGHT PARTY WALL ----------
  caja(18.95, 18.98, 3.25, 3.35, 2.7, 26.7, 'liso', W2);

  // roof equipment
  caja(9.0, 11.0, 6.6, 7.5, 19.0, 20.6, 'metal', 0xa3a8ab);
  caja(13.0, 14.2, 6.6, 7.4, 21.0, 22.2, 'metal', 0x969c9f);
  caja(8.0, 9.6, 6.6, 6.95, 23.0, 24.6, 'vidrio', 0x93a7ad);
}
