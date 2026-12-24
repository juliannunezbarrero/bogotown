export const medidas = { ancho: 9.1, fondo: 23.5, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeeeeec, W2 = 0xdcdcd8, R1 = 0x6b6964, R2 = 0x504e4a, N = 0x232528, V = 0x45525c, M = 0xd9d9d6;
  const zf = 4.7, zr = 12.5, zb = 20.5, ye = 5.1, yr = 7.1;

  // ---------- Main two-storey volume, with a recessed carport on the right ----------
  caja(0.1, 6.1, 0, 2.55, zf, zb, 'liso', W);
  caja(6.1, 8.9, 0, 2.55, 5.9, zb, 'liso', W2);
  caja(8.9, 9.1, 0, 2.55, zf, zb, 'liso', W);
  caja(0.1, 9.1, 2.55, ye, zf, zb, 'liso', W);
  cuad([6.1, 2.55, zf], [8.9, 2.55, zf], [8.9, 2.55, 5.9], [6.1, 2.55, 5.9], 'liso', W2);

  // Gable ends
  for (const x of [0.1, 9.1]) {
    cuad([x, ye, zf], [x, ye, zr], [x, yr - 0.06, zr], [x, ye, zf], 'liso', W);
    cuad([x, ye, zr], [x, ye, zb], [x, yr - 0.06, zr], [x, ye, zr], 'liso', W);
  }

  // Corrugated roofing: folded strips between two depths
  function teja(x0, x1, ya, za, yb, zbb, n) {
    const d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, m = a + d / 2, b = a + d, h = 0.06;
      cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zbb], [a, yb, zbb], 'concreto', R1);
      cuad([m, ya + h, za], [b, ya, za], [b, yb, zbb], [m, yb + h, zbb], 'concreto', R2);
    }
  }
  teja(0.05, 9.1, ye, 4.45, yr, zr, 40);
  teja(0.05, 9.1, ye, zb, yr, zr, 40);
  // Ridge cap, eave soffit and gutter
  caja(0.05, 9.1, yr - 0.08, yr + 0.09, zr - 0.15, zr + 0.15, 'concreto', R2);
  caja(0.1, 9.1, ye - 0.14, ye, 4.45, zf, 'liso', W2);

  // ---------- Single-storey front volume ----------
  caja(0.1, 4.7, 0, 2.65, 0.1, zf, 'liso', W);
  teja(0.1, 4.75, 2.68, 0.0, 3.65, zf, 20);
  caja(0.1, 4.7, 2.5, 2.68, 0.0, 0.1, 'liso', 0x55534f);
  for (const x of [0.1, 4.7]) {
    cuad([x, 2.65, 0.1], [x, 2.65, zf], [x, 3.63, zf], [x, 2.65, 0.1], 'liso', W);
  }
  // Brick chimney
  caja(0.3, 0.95, 2.6, 4.2, 3.1, 3.75, 'ladrillo', 0x7c5048);
  caja(0.24, 1.01, 4.2, 4.32, 3.04, 3.81, 'concreto', 0x6a5a54);

  // ---------- Upper floor openings ----------
  ventana('frente', 0.9, 2.35, 3.88, 4.8, zf, {vidrio: V, marco: M, nx: 3});
  ventana('frente', 2.95, 3.45, 4.2, 4.75, zf, {vidrio: V, marco: M});
  ventana('frente', 4.85, 7.3, 3.7, 4.8, zf, {vidrio: V, marco: M, nx: 4});
  caja(4.8, 7.35, 3.6, 3.7, zf - 0.1, zf, 'liso', W2);
  aviso('frente', 5.6, 6.75, 3.82, 4.62, zf - 0.08, 'SE VENDE', {fondo: 0xf2efe9, tinta: 0xb3261e});

  // ---------- Ground floor, front volume ----------
  ventana('frente', 0.5, 2.3, 0.9, 2.15, 0.1, {vidrio: V, marco: M, nx: 3});
  pano('frente', 2.85, 3.75, 0, 2.15, 0.07, 'liso', 0x4b3a30);
  ventana('frente', 3.95, 4.45, 0.9, 2.15, 0.1, {vidrio: V, marco: M});
  ventana('der', 1.4, 3.2, 0.95, 2.1, 4.7, {vidrio: V, marco: M, nx: 3});

  // Black street fence with louvred panels
  caja(0.1, 4.75, 0, 0.15, -0.22, 0.1, 'concreto', 0x8f8c86);
  for (const x of [0.1, 1.6, 3.15, 4.65]) {
    caja(x, x + 0.09, 0.1, 2.35, -0.2, -0.11, 'metal', N);
  }
  for (let i = 0; i < 11; i++) {
    const y = 0.25 + i * 0.18;
    caja(0.1, 1.65, y, y + 0.09, -0.18, -0.13, 'metal', N);
    caja(3.2, 4.7, y, y + 0.09, -0.18, -0.13, 'metal', N);
  }
  baranda('frente', 1.65, 3.2, 0.15, -0.15, {alto: 2.1, color: N, cada: 0.13});
  caja(0.1, 4.74, 2.25, 2.33, -0.2, -0.11, 'metal', N);
  for (let i = 0; i < 24; i++) {
    const x = 0.14 + i * 0.195;
    caja(x, x + 0.025, 2.3, 2.6, -0.17, -0.145, 'metal', N);
  }

  // ---------- Setback ground floor: entrance and dark garage ----------
  pano('frente', 5.0, 5.85, 0, 2.15, zf - 0.03, 'liso', 0x4b3a30);
  pano('frente', 6.1, 8.9, 0, 2.55, 5.87, 'metal', 0x303235);
  for (let i = 0; i < 9; i++) {
    const y = 0.2 + i * 0.26;
    caja(6.15, 8.85, y, y + 0.05, 5.82, 5.9, 'metal', 0x1c1d20);
  }
  caja(6.0, 9.0, 2.45, 2.6, zf - 0.08, zf + 0.04, 'metal', N);
  // Downpipe on the right edge
  caja(8.97, 9.06, 0, ye - 0.05, zf - 0.09, zf, 'metal', 0xc9c9c5);

  // ---------- Rear single-storey annex ----------
  caja(5.8, 9.1, 0, 2.7, zb, 23.5, 'liso', W2);
  teja(5.8, 9.1, 3.2, zb, 2.72, 23.5, 14);
  for (const x of [5.8, 9.1]) {
    cuad([x, 2.7, zb], [x, 2.7, 23.5], [x, 3.18, zb], [x, 2.7, zb], 'liso', W2);
  }

  // ---------- Rear openings; the sides are blank party walls ----------
  ventana('fondo', 0.9, 2.6, 3.6, 4.7, zb, {vidrio: V, marco: M, nx: 3});
  ventana('fondo', 3.6, 5.0, 3.6, 4.7, zb, {vidrio: V, marco: M, nx: 2});
  ventana('fondo', 6.4, 8.4, 3.7, 4.7, zb, {vidrio: V, marco: M, nx: 3});
  ventana('fondo', 0.8, 3.0, 0.5, 2.2, zb, {vidrio: V, marco: M, nx: 3});
  pano('fondo', 3.9, 4.8, 0, 2.15, zb + 0.03, 'liso', 0x4b3a30);
  ventana('fondo', 6.6, 8.2, 1.0, 2.1, 23.43, {vidrio: V, marco: M, nx: 2, saliente: 0.07});
}
