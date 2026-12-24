export const medidas = { ancho: 20.1, fondo: 33.8, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x80523f, BR2 = 0x734838, WH = 0xe3e4e3, CO = 0xc9c7c0, MA = 0x6f6558, DK = 0x24211f;
  const GD = 0x3d474b, GM = 0x69716f, GB = 0xa39b8b, GL = 0xc3c5c0, GT = 0x85765f;
  const W = 20.1, ZC = 1.2, ZB = 22, ZF = 33.8, TOP = 13.75, PAR = 14.0;
  const sill = k => 1.55 + 2.6 * k;
  const head = k => 3.15 + 2.6 * k;

  // ---------- main volumes ----------
  caja(0, W, 3.15, TOP, ZC, ZB, 'concreto', CO);
  caja(0, 6.9, 0, 3.15, 1.6, ZB, 'concreto', CO);
  caja(6.9, 9.6, 0, 3.15, 3, ZB, 'concreto', CO);
  caja(9.6, W, 0, 3.15, ZC, ZB, 'concreto', CO);
  caja(4.5, 15.5, 0, TOP, ZB, ZF, 'concreto', CO);

  // ---------- brick piers ----------
  caja(0, 1.9, 0, 14.15, 0, 1.6, 'ladrillo', BR);
  caja(5.3, 6.9, 0, 14.2, 0, 1.6, 'ladrillo', BR);
  caja(13.2, 14.7, 0, 14.25, 0, 1.6, 'ladrillo', BR);
  caja(18.2, W, 0, 14.25, 0, 1.6, 'ladrillo', BR);
  // light rendered flank of the right pier
  pano('der', 0, 1.6, 0, 14.25, W, 'concreto', CO);
  // downpipe on the left edge
  caja(0, 0.1, 0, 13.9, -0.08, 0, 'metal', 0xa9adad);

  // ---------- faceted side bays ----------
  const bayL = [[1.9, 0.35], [3.7, 0.35], [4.3, 0.9], [5.3, 0.9]];
  const bayR = [[14.7, 0.9], [15.8, 0.9], [16.4, 0.35], [18.2, 0.35]];
  function band(pts, y0, y1) {
    for (let i = 0; i < 3; i++) {
      const a = pts[i], b = pts[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', WH);
      cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y1, ZC], [a[0], y1, ZC], 'liso', WH);
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y0, ZC], [a[0], y0, ZC], 'liso', 0xcfd0ce);
    }
  }
  function bayWindows(pts, y0, y1, cols, postIdx) {
    const o = 0.13;
    for (let i = 0; i < 3; i++) {
      const a = pts[i], b = pts[i + 1];
      if (a[1] === b[1]) {
        ventana('frente', a[0], b[0], y0, y1, a[1] + o, { vidrio: cols[i], marco: MA, grosor: 0.06, saliente: 0.05, nx: b[0] - a[0] > 1.5 ? 2 : 1, ny: 1 });
      } else {
        cuad([a[0], y0, a[1] + o], [b[0], y0, b[1] + o], [b[0], y1, b[1] + o], [a[0], y1, a[1] + o], 'vidrio', cols[i]);
        for (const r of [[y0, y0 + 0.07], [y1 - 0.07, y1]]) {
          cuad([a[0], r[0], a[1] + o - 0.03], [b[0], r[0], b[1] + o - 0.03], [b[0], r[1], b[1] + o - 0.03], [a[0], r[1], a[1] + o - 0.03], 'metal', MA);
        }
      }
    }
    for (let i = 1; i < 3; i++) {
      const p = pts[i], w = i === postIdx ? 0.08 : 0.04;
      caja(p[0] - w, p[0] + w, y0, y1, p[1] + 0.05, p[1] + 0.2, i === postIdx ? 'liso' : 'metal', i === postIdx ? WH : MA);
    }
  }
  const colL = [null, [GB, GB, GB], [GL, GL, GL], [GM, GB, GB], [GB, GB, GD]];
  const colR = [[GT, GB, GT], [GL, GL, GM], [GD, GD, GB], [GD, GD, GD], [GB, GB, GB]];
  for (let k = 0; k < 5; k++) {
    if (k > 0) bayWindows(bayL, sill(k), head(k), colL[k], 2);
    bayWindows(bayR, sill(k), head(k), colR[k], 1);
    if (k < 4) {
      band(bayL, k === 0 ? 2.9 : head(k), sill(k + 1));
      band(bayR, head(k), sill(k + 1));
    }
  }
  band(bayR, 0.3, sill(0));
  band(bayL, head(4), PAR);
  band(bayR, head(4), PAR);
  caja(14.7, 18.2, 0, 0.3, 0.98, ZC, 'liso', DK);

  // open casement leaves on the left bay
  for (const k of [1, 3]) {
    cuad([1.95, sill(k) + 0.1, 0.45], [1.8, sill(k) + 0.1, -0.1], [1.8, head(k) - 0.3, -0.1], [1.95, head(k) - 0.3, 0.45], 'vidrio', GL);
  }

  // ---------- centre bay: upper floors ----------
  const cen = [
    null,
    [[GT, GT, GT, GB], [GD, GL, GL, GD]],
    [[GM, GL, GD, GM], [GB, GT, GT, GB]],
    [[GB, GT, GT, GM], [GB, GD, GD, GB]],
    [[GB, GD, GD, GL], [GM, GB, GD, GM]]
  ];
  for (let k = 1; k < 5; k++) {
    const y0 = sill(k), y1 = head(k);
    const spans = [[6.9, 9.85], [10.2, 13.2]];
    for (let s = 0; s < 2; s++) {
      const a = spans[s][0], b = spans[s][1], n = 0.36, m = (a + b) / 2;
      const xs = [a, a + n, m, b - n, b];
      for (let i = 0; i < 4; i++) {
        ventana('frente', xs[i], xs[i + 1], y0, y1, ZC - 0.05, { vidrio: cen[k][s][i], marco: MA, grosor: 0.05, saliente: 0.06, nx: 1, ny: 1 });
      }
    }
    caja(9.85, 10.2, y0, y1, 0.85, ZC, 'liso', WH);
    if (k < 4) caja(6.9, 13.2, y1, sill(k + 1), 0.75, ZC, 'liso', WH);
  }
  caja(6.9, 13.2, head(4), PAR, 0.7, ZC, 'liso', WH);

  // ---------- brick canopy band with the building name ----------
  caja(6.9, 13.2, 3.15, 4.15, -0.3, ZC, 'ladrillo', BR2);
  caja(6.1, 6.9, 3.15, 4.15, -0.3, 0, 'ladrillo', BR2);
  caja(13.2, 13.8, 3.15, 4.15, -0.3, 0, 'ladrillo', BR2);
  caja(6.9, 13.2, 3.02, 3.15, -0.27, ZC, 'liso', WH);
  cuad([6.1, 3.02, -0.27], [13.8, 3.02, -0.27], [13.8, 3.02, ZC], [6.1, 3.02, ZC], 'liso', 0xd2d0ca);
  cuad([6.9, 3.13, ZC], [9.6, 3.13, ZC], [9.6, 3.13, 3], [6.9, 3.13, 3], 'liso', 0xd2d0ca);
  caja(6.1, 6.9, 3.02, 3.15, -0.27, 0, 'liso', WH);
  caja(13.2, 13.8, 3.02, 3.15, -0.27, 0, 'liso', WH);
  aviso('frente', 6.6, 8.9, 3.38, 3.95, -0.32, 'Scala II', { fondo: BR2, tinta: 0xf0eeea });
  aviso('frente', 5.35, 6.35, 2.2, 2.6, -0.02, '54-54', { fondo: BR, tinta: 0xe6e4df });
  // floodlight on pier 3
  caja(13.95, 14.3, 3.35, 3.5, -0.3, 0, 'metal', DK);

  // ---------- entrance: steps, landing, recess ----------
  caja(6.9, 13.2, 0, 0.9, 0, ZC, 'ladrillo', BR2);
  caja(6.9, 9.6, 0, 0.9, ZC, 3, 'ladrillo', BR2);
  for (let i = 0; i < 4; i++) {
    caja(6.5, 13.6, 0.18 * i, 0.18 * (i + 1), -1.2 + 0.3 * i, 0, 'ladrillo', i % 2 ? BR2 : BR);
  }
  techo(6.9, 9.6, 0, 3, 0.91, 'concreto', 0x9a8f86);
  pano('der', 1.6, 3, 0.9, 3.13, 6.91, 'ladrillo', BR);
  pano('izq', ZC, 3, 0.9, 3.13, 9.59, 'ladrillo', BR);
  ventana('frente', 6.95, 7.75, 0.91, 3.1, 2.98, { vidrio: GM, marco: 0x8d8f8d, nx: 1, ny: 1 });
  ventana('frente', 7.75, 9.55, 0.91, 3.1, 2.98, { vidrio: 0x7d8a8b, marco: 0x8d8f8d, nx: 2, ny: 1 });
  caja(9.6, 10.05, 0.9, 3.02, 0.55, ZC, 'ladrillo', BR);
  // lobby window with brick sill
  caja(10.05, 13.2, 0.9, 1.2, 0.7, ZC, 'ladrillo', BR);
  ventana('frente', 10.05, 13.2, 1.2, 3.02, ZC - 0.03, { vidrio: 0x2b3032, marco: 0x3a322c, grosor: 0.08, nx: 3, ny: 1 });
  // handrail beside the steps
  baranda('frente', 9.7, 10.05, 0.9, 0.3, { alto: 0.85, color: 0x9a9a98, cada: 0.17 });

  // ---------- garage ----------
  pano('frente', 1.9, 5.3, 0, 3.15, 1.58, 'metal', DK);
  for (let i = 0; i < 15; i++) {
    caja(1.95, 5.25, 0.08 + i * 0.19, 0.17 + i * 0.19, 1.52, 1.6, 'metal', 0x35302d);
  }
  for (const x of [1.9, 3.56, 5.18]) caja(x, x + 0.12, 0, 2.95, 1.46, 1.6, 'metal', DK);
  cuad([1.9, 2.95, 0.9], [5.3, 2.95, 0.9], [5.3, 2.95, 1.6], [1.9, 2.95, 1.6], 'liso', 0xcfd0ce);
  aviso('frente', 3.3, 3.85, 1.35, 1.6, 1.44, '54-54', { fondo: 0xd8c25a, tinta: 0x222222 });

  // ---------- roof ----------
  techo(0.15, W - 0.15, 1.6, ZB, TOP + 0.02, 'concreto', 0x9b9a95);
  techo(4.65, 15.35, ZB, ZF - 0.15, TOP + 0.02, 'concreto', 0x9b9a95);
  caja(0, 0.15, TOP, PAR, 1.6, ZB, 'liso', WH);
  caja(W - 0.15, W, TOP, PAR, 1.6, ZB, 'liso', WH);
  caja(0, 4.65, TOP, PAR, ZB - 0.15, ZB, 'liso', WH);
  caja(15.35, W, TOP, PAR, ZB - 0.15, ZB, 'liso', WH);
  caja(4.5, 4.65, TOP, PAR, ZB, ZF, 'liso', WH);
  caja(15.35, 15.5, TOP, PAR, ZB, ZF, 'liso', WH);
  caja(4.65, 15.35, TOP, PAR, ZF - 0.15, ZF, 'liso', WH);
  // chimneys
  for (const x of [7.0, 13.3]) {
    caja(x, x + 0.4, TOP, 14.9, 2.2, 2.6, 'metal', 0x3b3d40);
    caja(x - 0.06, x + 0.46, 14.9, 15.05, 2.14, 2.66, 'metal', 0x2c2e31);
  }
  // rooftop stair / skylight volume at the left
  caja(0.5, 3.6, TOP, 16.05, 6, 11, 'liso', 0xdcdcd8);
  caja(0.35, 3.75, 16.05, 16.2, 5.85, 11.15, 'liso', WH);
  ventana('frente', 0.8, 3.3, 15.0, 15.8, 6, { vidrio: GM, marco: 0x8d8f8d, nx: 3, ny: 1 });
  ventana('der', 6.6, 10.4, 15.0, 15.8, 3.6, { vidrio: GM, marco: 0x8d8f8d, nx: 3, ny: 1 });
  // lift housing
  caja(8.6, 11.4, TOP, 15.7, 13, 16.5, 'concreto', CO);

  // ---------- back and rear courtyards ----------
  for (let k = 0; k < 5; k++) {
    const y0 = sill(k), y1 = head(k);
    const c = k % 2 ? GM : GB;
    ventana('fondo', 5.3, 7.9, y0, y1, ZF, { vidrio: c, marco: MA, nx: 3, ny: 1 });
    ventana('fondo', 8.9, 11.1, y0 + 0.4, y1, ZF, { vidrio: GM, marco: MA, nx: 2, ny: 1 });
    ventana('fondo', 12.1, 14.7, y0, y1, ZF, { vidrio: GM, marco: MA, nx: 3, ny: 1 });
    ventana('fondo', 0.9, 3.6, y0, y1, ZB, { vidrio: GM, marco: MA, nx: 2, ny: 1 });
    ventana('fondo', 16.4, 19.2, y0, y1, ZB, { vidrio: c, marco: MA, nx: 2, ny: 1 });
    for (const z of [23.6, 27.2, 30.6]) {
      ventana('izq', z, z + 1.8, y0, y1, 4.5, { vidrio: GM, marco: MA, nx: 2, ny: 1 });
      ventana('der', z, z + 1.8, y0, y1, 15.5, { vidrio: c, marco: MA, nx: 2, ny: 1 });
    }
    // slab lines on the rear faces
    if (k < 4) caja(4.5, 15.5, y1 + 0.35, y1 + 0.6, ZF - 0.04, ZF, 'liso', WH);
  }
}
