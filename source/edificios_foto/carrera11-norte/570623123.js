export const medidas = { ancho: 33.1, fondo: 21.1, alto: 15.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeeeef0, W2 = 0xe2e3e6, SOF = 0xc9cacf, GR = 0x8f8f8f;
  const V = 0x4c4744, M = 0x3b302c, BR = 0x573a36, DK = 0x2a2828, LAD = 0x8a4f40;
  const op = { vidrio: V, marco: M };
  const soffit = (x0, x1, z0, z1, y) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', SOF);

  // ---------- Main volumes ----------
  const R = 13.1, T = 13.7;
  // street-level storey is set back, upper storeys come forward
  caja(5.5, 14.3, 0, 3.95, 1.3, 21, 'liso', W);
  caja(5.5, 14.3, 3.95, R, 0.5, 21, 'liso', W);
  caja(14.3, 14.95, 0, R, 0.95, 19.9, 'liso', W2);
  caja(14.95, 18.6, 0, 3.95, 1.3, 19.9, 'liso', W);
  caja(14.95, 18.6, 3.95, R, 0.5, 19.9, 'liso', W);
  caja(18.6, 24.8, 0, 3.95, 1.3, 20.8, 'liso', W);
  caja(18.6, 24.8, 3.95, R, 0.5, 20.8, 'liso', W);
  caja(24.8, 27.4, 0, R, 6.8, 20.8, 'liso', W);
  caja(27.4, 33, 0, 14.2, 6.8, 16.1, 'liso', W);
  // low side volume on the left
  caja(0.2, 5.5, 0, 2.9, 3.1, 20.9, 'liso', W);

  // ---------- Plinth and pillars ----------
  caja(5.5, 14.3, 0, 2.3, 0.15, 1.3, 'liso', W);
  caja(14.95, 25.6, 0, 2.3, 0.15, 1.3, 'liso', W);
  caja(24.8, 25.6, 0, 2.3, 1.3, 6.8, 'liso', W);
  pano('frente', 14.95, 25.6, 0, 0.14, 0.14, 'liso', DK);
  const pil = [[5.5, 6.3], [13.2, 14.3], [14.95, 15.85]];
  for (const [a, b] of pil) {
    caja(a, b, 2.3, 3.95, 0.15, 1.3, 'liso', W);
    caja(a, b, 3.95, 12.5, 0.15, 0.5, 'liso', W);
  }

  // ---------- Projecting horizontal bands ----------
  const bandas = [[3.95, 5.45], [6.9, 8.25], [9.7, 11.05]];
  bandas.forEach(([y0, y1], i) => {
    caja(6.42, 13.05, y0, y1, 0, 0.5, 'liso', W);
    caja(15.97, 25.1, y0, y1, 0, 0.5, 'liso', W);
    caja(24.8, 25.1, y0, y1, 0.5, 4.2, 'liso', W);
    const zb = i === 0 ? 1.3 : 0.5;
    soffit(6.3, 13.2, i === 0 ? 0.02 : 0, zb, y0 - 0.005);
    soffit(15.85, 25.1, i === 0 ? 0.02 : 0, zb, y0 - 0.005);
    soffit(24.8, 25.1, zb, 4.2, y0 - 0.005);
  });
  // top fascia
  caja(5.5, 14.3, 12.5, T, 0.15, 0.5, 'liso', W);
  caja(14.95, 25.1, 12.5, T, 0.15, 0.5, 'liso', W);
  soffit(6.3, 13.2, 0.15, 0.5, 12.495);
  soffit(15.85, 25.1, 0.15, 0.5, 12.495);

  // ---------- Main facade windows ----------
  const filas = [[5.45, 6.9], [8.25, 9.7], [11.05, 12.5]];
  filas.forEach(([y0, y1], i) => {
    // left module: long pane, brown panel, short pane
    ventana('frente', 6.32, 11.5, y0, y1, 0.5, { vidrio: V, marco: M, nx: 3 });
    caja(11.5, 11.85, y0, y1, 0.42, 0.5, 'liso', BR);
    ventana('frente', 11.85, 13.18, y0, y1, 0.5, op);
    // right module: continuous strip
    ventana('frente', 15.87, 20.0, y0, y1, 0.5, { vidrio: V, marco: M, nx: i === 0 ? 3 : 2 });
    caja(20.0, 20.16, y0, y1, 0.43, 0.5, 'liso', M);
    ventana('frente', 20.16, 24.6, y0, y1, 0.5, { vidrio: V, marco: M, nx: i === 0 ? 3 : 2 });
    // narrow windows in the vertical slot
    ventana('frente', 14.36, 14.9, y0 - 0.5, y1 - 0.25, 0.95, op);
  });
  // first level, recessed, with security grilles
  const reja = (a, b, n) =>
    ventana('frente', a, b, 2.32, 3.9, 1.3, { vidrio: 0x3b3836, marco: M, grosor: 0.04, nx: n, ny: 3 });
  reja(6.8, 11.4, 12);
  caja(11.4, 11.8, 2.3, 3.95, 1.2, 1.3, 'liso', BR);
  reja(11.8, 13.18, 4);
  reja(15.95, 19.5, 10);
  caja(19.5, 20.0, 2.3, 3.95, 1.2, 1.3, 'liso', BR);
  reja(20.0, 23.2, 9);

  // ---------- Fourth-floor overhanging terrace, right ----------
  caja(24.8, 27, 11.05, 11.3, 0.15, 6.8, 'liso', W);
  caja(24.8, 27, 11.3, 12.15, 0.15, 0.35, 'liso', W);
  caja(26.8, 27, 11.3, 12.15, 0.35, 6.8, 'liso', W);
  soffit(24.8, 27, 0.15, 6.8, 11.04);
  baranda('frente', 25.1, 27, 12.15, 0.25, { alto: 0.45, color: 0x444444, cada: 0.25 });
  ventana('der', 1.2, 5.8, 11.32, 12.95, 24.8, { vidrio: V, marco: M, nx: 4 });
  // side windows under the terrace
  for (const [y0, y1] of [[5.45, 6.9], [8.25, 9.7]]) {
    ventana('der', 0.6, 3.6, y0, y1, 24.8, { vidrio: V, marco: M, nx: 2 });
  }

  // ---------- Recessed right wing ----------
  caja(28.9, 29.8, 0, 14.2, 6.5, 6.8, 'liso', W);
  const alas = [[2.4, 3.95], [5.35, 6.85], [8.15, 9.65], [10.95, 12.45]];
  alas.forEach(([y0, y1], i) => {
    ventana('frente', 30.1, 32.3, y0, y1, 6.8,
      i === 0 ? { vidrio: 0x77777a, marco: 0xd8d8d8, grosor: 0.04, nx: 8, ny: 4 }
              : { vidrio: V, marco: M, nx: 2 });
    if (i > 0) ventana('frente', 28.2, 28.8, y0, y1, 6.8, op);
    // projecting sills between floors
    caja(29.95, 32.45, y0 - 0.95, y0 - 0.08, 6.65, 6.8, 'liso', W);
    // right side
    for (const z of [7.8, 10.6, 13.4]) {
      ventana('der', z, z + 1.8, y0, y1, 33, { vidrio: V, marco: M, nx: 2 });
    }
    // back of the wing
    ventana('fondo', 29.6, 31.8, y0, y1, 16.1, { vidrio: V, marco: M, nx: 2 });
  });
  // entrance: door and brick steps
  const N = 7;
  for (let i = 0; i < N; i++) {
    caja(25.6, 32.5, i * 0.2, (i + 1) * 0.2, 4.4 + i * 0.27, 6.8, 'ladrillo', i % 2 ? LAD : 0x96594a);
  }
  ventana('frente', 26.6, 28.6, 1.4, 3.75, 6.8, { vidrio: 0x2f2d2c, marco: M, nx: 2 });
  caja(26.2, 28.9, 3.95, 4.15, 5.9, 6.8, 'liso', W);
  soffit(26.2, 28.9, 5.9, 6.8, 3.94);
  baranda('der', 4.5, 6.1, 1.4, 32.4, { alto: 0.9, color: 0x555555, cada: 0.4 });

  // ---------- Low left volume: gate and white fence ----------
  pano('frente', 1.0, 3.6, 0, 2.15, 3.08, 'metal', 0x4a3a34);
  for (let i = 0; i < 9; i++) {
    const x = 1.1 + i * 0.29;
    caja(x, x + 0.05, 0, 2.15, 3.04, 3.1, 'metal', 0x352a26);
  }
  techo(0.35, 5.5, 3.3, 20.8, 2.91, 'concreto', GR);
  baranda('frente', 0.25, 5.5, 2.9, 3.2, { alto: 1.5, color: 0xf2f2f2, cada: 0.18 });
  baranda('izq', 3.2, 20.8, 2.9, 0.3, { alto: 1.5, color: 0xf2f2f2, cada: 0.4 });

  // ---------- Left side: mostly blank, small service windows ----------
  for (const [y0, y1] of filas) {
    ventana('izq', 9.2, 10.4, y0, y1, 5.5, op);
    ventana('izq', 14.6, 16.4, y0, y1, 5.5, { vidrio: V, marco: M, nx: 2 });
  }

  // ---------- Back facade ----------
  for (const [y0, y1] of [[2.4, 3.95], ...filas]) {
    ventana('fondo', 6.6, 9.4, y0, y1, 21, { vidrio: V, marco: M, nx: 3 });
    ventana('fondo', 10.8, 13.4, y0, y1, 21, { vidrio: V, marco: M, nx: 3 });
    ventana('fondo', 15.9, 17.4, y0, y1, 19.9, op);
    ventana('fondo', 19.6, 22.4, y0, y1, 20.8, { vidrio: V, marco: M, nx: 3 });
    ventana('fondo', 23.8, 26.4, y0, y1, 20.8, { vidrio: V, marco: M, nx: 3 });
    ventana('der', 17.4, 19.6, y0, y1, 27.4, { vidrio: V, marco: M, nx: 2 });
  }

  // ---------- Roofs and parapets ----------
  const q = 0.2;
  techo(5.7, 14.3, 0.5, 20.8, R + 0.01, 'concreto', GR);
  techo(14.3, 18.6, 1.15, 19.7, R + 0.01, 'concreto', GR);
  techo(18.6, 24.6, 0.5, 20.6, R + 0.01, 'concreto', GR);
  techo(24.6, 27.2, 7.0, 20.6, R + 0.01, 'concreto', GR);
  techo(27.6, 32.8, 7.0, 15.9, 14.21, 'concreto', GR);
  caja(5.5, 5.5 + q, R, T, 0.5, 21, 'liso', W);
  caja(5.7, 14.3, R, T, 20.8, 21, 'liso', W);
  caja(14.1, 14.3, R, T, 19.9, 20.8, 'liso', W);
  caja(14.3, 14.95, R, T, 0.95, 1.15, 'liso', W2);
  caja(14.3, 18.6, R, T, 19.7, 19.9, 'liso', W);
  caja(18.6, 27.4, R, T, 20.6, 20.8, 'liso', W);
  caja(24.6, 24.8, R, T, 0.5, 6.8, 'liso', W);
  caja(24.8, 27.4, R, T, 6.8, 7.0, 'liso', W);
  caja(27.2, 27.4, R, T, 16.1, 20.6, 'liso', W);
  caja(27.4, 33, 14.2, 14.8, 6.8, 7.0, 'liso', W);
  caja(28.9, 29.8, 14.2, 14.8, 6.5, 6.8, 'liso', W);
  caja(27.4, 33, 14.2, 14.8, 15.9, 16.1, 'liso', W);
  caja(27.4, 27.6, 14.2, 14.8, 7.0, 15.9, 'liso', W);
  caja(32.8, 33, 14.2, 14.8, 7.0, 15.9, 'liso', W);

  // white security spikes along the roof edge
  const esp = { alto: 0.45, color: 0xdedede, cada: 0.25 };
  baranda('frente', 5.6, 14.3, T, 0.32, esp);
  baranda('frente', 14.95, 25.0, T, 0.32, esp);
  baranda('izq', 0.4, 20.8, T, 5.6, { alto: 0.45, color: 0xdedede, cada: 0.5 });
  baranda('frente', 27.5, 32.9, 14.8, 6.9, esp);

  // rooftop chimney block at the left and stair / lift housing
  caja(5.75, 7.4, R, 15.75, 2.6, 4.2, 'liso', W);
  caja(5.7, 7.45, 15.75, 15.9, 2.55, 4.25, 'liso', W2);
  caja(14.6, 18.4, R, 15.5, 9, 13.5, 'liso', W);
  techo(14.7, 18.3, 9.1, 13.4, 15.51, 'concreto', GR);
  pano('izq', 10.4, 11.3, R, 15.1, 14.58, 'metal', 0x6a6a6a);
}
