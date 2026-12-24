export const medidas = { ancho: 20.1, fondo: 37.6, alto: 19.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa66f55, BR2 = 0x98634b, BRD = 0x5f3d30, CO = 0x918873, CO2 = 0x7d7565;
  const BL = 0xe4e4df, GL = 0x56646c, GC = 0xb4b9b6, GD = 0x2a3034;
  const Y = [5.45, 8.0, 10.55, 13.1], H = 1.4;
  const SOF = 4.3, TB = 15.5, TP = 16.1, ZB = 0.8;

  // ---------- main volumes ----------
  caja(0.1, 20, 0, SOF, 2.6, 20.4, 'ladrillo', BR2);
  caja(0.1, 20, SOF, TB, ZB, 20.4, 'ladrillo', BR);
  cuad([0.1, SOF - 0.01, 0.3], [20, SOF - 0.01, 0.3], [20, SOF - 0.01, 2.6], [0.1, SOF - 0.01, 2.6], 'liso', 0xb8b4a8);
  techo(0.1, 20, ZB, 3.2, TB + 0.01, 'concreto', 0x8a8478);
  // set back top storey
  caja(0.1, 20, TB, 18.2, 3.2, 20.4, 'concreto', CO);
  // rear link, chamfered corners and back block
  caja(8.0, 12.6, 0, TB, 20.4, 28.3, 'ladrillo', BR2);
  cuad([3.9, 0, 20.4], [8.0, 0, 24.5], [8.0, TB, 24.5], [3.9, TB, 20.4], 'ladrillo', BR2);
  cuad([16.6, 0, 20.4], [12.6, 0, 24.3], [12.6, TB, 24.3], [16.6, TB, 20.4], 'ladrillo', BR2);
  cuad([3.9, TB, 20.4], [16.6, TB, 20.4], [12.6, TB, 24.3], [8.0, TB, 24.5], 'concreto', 0x7f7b73);
  caja(0.1, 19.9, 0, TB, 28.3, 37.3, 'ladrillo', BR);

  // ---------- diagonal security grille ----------
  function rombos(a0, a1, y0, y1, z) {
    const w = a1 - a0, h = y1 - y0, s = 0.27, t = 0.028;
    for (let c = s; c < w + h - 0.05; c += s) {
      const xa = Math.max(0, c - h), xb = Math.min(w, c);
      if (xb - xa < 0.08) continue;
      const ya = c - xa, yb = c - xb;
      cuad([a0 + xa, y0 + ya - t, z], [a0 + xb, y0 + yb - t, z], [a0 + xb, y0 + yb + t, z], [a0 + xa, y0 + ya + t, z], 'metal', BL);
      cuad([a1 - xa, y0 + ya - t, z], [a1 - xb, y0 + yb - t, z], [a1 - xb, y0 + yb + t, z], [a1 - xa, y0 + ya + t, z], 'metal', BL);
    }
  }

  // ---------- brick panels with one recessed window column ----------
  function panel(x0, x1, w0, w1, vid, lado) {
    const s0 = x0 + 0.65, s1 = x1 - 0.65;
    caja(x0, x1, SOF, TP, 0.45, ZB + 0.1, 'ladrillo', BR2);
    caja(s0, w0, SOF, TP, 0.25, 0.45, 'ladrillo', BR);
    caja(w1, s1, SOF, TP, 0.25, 0.45, 'ladrillo', BR);
    let y = SOF;
    for (let j = 0; j < 4; j++) {
      caja(w0, w1, y, Y[j], 0.25, 0.45, 'ladrillo', BR);
      techo(w0, w1, 0.25, 0.45, Y[j] + 0.01, 'concreto', CO2);
      y = Y[j] + H;
      cuad([w0, y, 0.25], [w1, y, 0.25], [w1, y, 0.45], [w0, y, 0.45], 'ladrillo', BR2);
      const reja = j === 0;
      ventana('frente', w0, w1, Y[j], Y[j] + H, 0.45, { vidrio: vid[j], marco: BL, grosor: 0.06, nx: reja && lado === 0 ? 8 : 2, ny: 1 });
      if (reja && lado === 1) rombos(w0 + 0.05, w1 - 0.05, Y[0] + 0.05, Y[0] + H - 0.05, 0.4);
    }
    caja(w0, w1, y, TP, 0.25, 0.45, 'ladrillo', BR);
    caja(x0, x1, TP, TP + 0.07, 0.25, ZB + 0.1, 'concreto', CO2);
  }
  panel(3.0, 7.8, 5.0, 6.3, [GL, GC, GL, GL], 0);
  panel(12.6, 17.3, 14.1, 15.4, [GC, GL, GC, GL], 1);

  // ---------- end piers, down to the ground ----------
  caja(0.1, 0.9, 0, 17.3, 0.25, 3.2, 'ladrillo', BR);
  caja(0.9, 1.5, 0, 16.6, 0.45, 3.2, 'ladrillo', BR2);
  caja(19.4, 20, 0, 17.3, 0.25, 3.2, 'ladrillo', BR);
  caja(18.8, 19.4, 0, 16.6, 0.45, 3.2, 'ladrillo', BR2);
  for (let y = 1.9; y < 16.9; y += 0.3) {
    pano('frente', 0.78, 0.9, y, y + 0.13, 0.24, 'ladrillo', BRD);
    pano('frente', 19.4, 19.52, y, y + 0.13, 0.24, 'ladrillo', BRD);
  }
  // downpipes
  caja(0.2, 0.31, 1, 17.3, 0.2, 0.27, 'metal', 0xb9bcbc);
  caja(19.8, 19.91, 1, 17.3, 0.2, 0.27, 'metal', 0xb9bcbc);

  // ---------- recessed concrete bays ----------
  const bays = [
    [1.5, 3.0, [[1.55, 2.95]], [[GL, GC, GL, GL]]],
    [7.8, 12.6, [[7.88, 10.0], [10.4, 12.52]], [[GC, GL, GL, GL], [GL, GL, GC, GL]]],
    [17.3, 18.8, [[17.35, 18.75]], [[GL, GL, GC, GL]]]
  ];
  bays.forEach(function (b, k) {
    caja(b[0], b[1], 5.35, TB, 0.72, ZB + 0.1, 'concreto', CO);
    // continuous brick band above the shops
    caja(b[0], b[1], SOF, 5.35, 0.5, ZB + 0.1, 'ladrillo', BR);
    b[2].forEach(function (w, i) {
      for (let j = 0; j < 4; j++) {
        const barras = j === 0 && k === 0;
        const persiana = j === 0 && k === 1 && i === 0;
        ventana('frente', w[0], w[1], Y[j], Y[j] + H, 0.72, {
          vidrio: b[3][i][j], marco: BL, grosor: 0.06,
          nx: barras ? 8 : (k === 1 ? 3 : 2), ny: persiana ? 7 : 1
        });
        if (j === 0 && (k === 2 || (k === 1 && i === 1))) rombos(w[0] + 0.05, w[1] - 0.05, Y[0] + 0.05, Y[0] + H - 0.05, 0.67);
        caja(w[0], w[1], Y[j] - 0.09, Y[j], 0.62, 0.74, 'concreto', CO2);
      }
    });
    caja(b[0], b[1], 14.95, 15.1, 0.62, 0.74, 'concreto', CO2);
    caja(b[0], b[1], TB, TB + 0.1, 0.65, 0.95, 'concreto', CO2);
    baranda('frente', b[0], b[1], TB + 0.1, 0.8, { alto: 0.7, color: 0xc9cbc8, cada: 0.35 });
  });
  caja(10.05, 10.35, 5.35, TB, 0.62, 0.74, 'concreto', CO);
  caja(10.15, 10.25, SOF, 16.2, 0.45, 0.63, 'metal', 0xdcdcd8);

  // ---------- top storey front ----------
  [[3.1, 4.6], [7.0, 8.0], [12.4, 13.7], [16.4, 17.4]].forEach(function (q) {
    caja(q[0], q[1], TB, 18.0, 3.0, 3.25, 'ladrillo', BR2);
  });
  [[1.6, 3.0], [4.7, 6.9], [8.1, 10.0], [10.4, 12.3], [13.8, 16.3], [17.5, 18.7]].forEach(function (q) {
    ventana('frente', q[0], q[1], 15.75, 17.6, 3.2, { vidrio: GL, marco: BL, nx: 3 });
  });
  caja(0.1, 20, 18.2, 18.4, 3.05, 3.35, 'concreto', CO2);
  caja(0.1, 0.3, 18.2, 18.4, 3.35, 20.4, 'concreto', CO2);
  caja(19.8, 20, 18.2, 18.4, 3.35, 20.4, 'concreto', CO2);
  caja(0.3, 19.8, 18.2, 18.4, 20.2, 20.4, 'concreto', CO2);
  techo(0.3, 19.8, 3.35, 20.2, 18.22, 'concreto', 0x77746d);
  // stair and tank housing, skylights
  caja(8.4, 12.0, 18.2, 19.7, 11, 15, 'concreto', CO);
  caja(8.3, 12.1, 19.7, 19.8, 10.9, 15.1, 'concreto', CO2);
  pano('fondo', 9.6, 10.5, 18.25, 19.6, 15.02, 'metal', 0x5b5f60);
  [[3.5, 8], [15, 8], [3.5, 15], [15, 15]].forEach(function (q) {
    caja(q[0], q[0] + 1.6, 18.2, 18.5, q[1], q[1] + 1.6, 'metal', 0x9a9d9c);
    techo(q[0] + 0.1, q[0] + 1.5, q[1] + 0.1, q[1] + 1.5, 18.51, 'vidrio', 0x6d7f88);
  });

  // ---------- raised ground floor platform ----------
  caja(1.5, 18.8, 0, 1.0, 0.25, 2.6, 'concreto', 0x9a6a58);
  function jardinera(x0, x1) {
    caja(x0, x1, 0, 0.85, -1.3, 0.25, 'concreto', 0xa3a097);
    caja(x0, x1, 0.85, 1.6, -1.3, -1.1, 'ladrillo', BR);
    caja(x0, x0 + 0.2, 0.85, 1.6, -1.1, 0.25, 'ladrillo', BR);
    caja(x1 - 0.2, x1, 0.85, 1.6, -1.1, 0.25, 'ladrillo', BR);
    caja(x0 + 0.2, x1 - 0.2, 0.85, 1.72, -1.1, -0.25, 'liso', 0x5e7038);
    for (let x = x0 + 0.5; x + 0.8 < x1; x += 1.9) pano('frente', x, x + 0.8, 0.3, 0.6, -1.31, 'liso', 0x35363a);
  }
  jardinera(0.1, 8.1);
  jardinera(10.8, 13.6);
  jardinera(15.85, 20);
  [[8.1, 10.8], [13.6, 15.85]].forEach(function (e) {
    for (let i = 0; i < 5; i++) {
      caja(e[0], e[1], i * 0.2, (i + 1) * 0.2, -1.25 + i * 0.3, 0.25, 'concreto', i % 2 ? 0x8a6054 : 0x7d574c);
    }
  });
  // columns
  [6.1, 10.45, 16.05].forEach(function (x) {
    caja(x, x + 0.32, 1.0, SOF, 0.6, 1.0, 'liso', 0xdedcd4);
  });
  caja(10.47, 10.75, 1.9, 3.7, 0.55, 0.61, 'liso', 0xe6cf2c);

  // ---------- shopfronts ----------
  const ZL = 2.6;
  // left shop
  ventana('frente', 1.6, 3.5, 1.05, 3.4, ZL, { vidrio: GD, marco: 0xb9bcbc, nx: 2 });
  caja(1.55, 3.6, 3.45, 4.15, 2.45, ZL, 'liso', 0x23356e);
  ventana('frente', 3.7, 6.0, 1.05, 3.4, ZL, { vidrio: GD, marco: 0xb9bcbc, nx: 3 });
  caja(3.65, 6.05, 3.45, 4.15, 2.45, ZL, 'liso', 0x9c2f2b);
  // green sign shop
  ventana('frente', 6.45, 8.4, 1.05, 3.4, ZL, { vidrio: GD, marco: 0xd5d5d0, nx: 2 });
  caja(6.4, 8.45, 3.45, 4.15, 2.45, ZL, 'liso', 0x2c6b45);
  // white roller shutters
  [[8.55, 10.4], [10.8, 12.6]].forEach(function (s) {
    caja(s[0], s[1], 1.0, 4.0, 2.5, ZL, 'metal', 0xe8e8e4);
    for (let y = 1.25; y < 3.95; y += 0.25) pano('frente', s[0] + 0.05, s[1] - 0.05, y, y + 0.03, 2.49, 'liso', 0xb9bab7);
    for (let i = 0; i < 3; i++) pano('frente', s[0] + 0.35, s[0] + 1.05, 2.75 + i * 0.25, 2.85 + i * 0.25, 2.48, 'liso', 0x3a3a3a);
  });
  // open grocery
  pano('frente', 12.8, 15.95, 1.0, 3.5, ZL - 0.02, 'liso', 0x25211d);
  caja(12.75, 16.0, 3.5, 4.15, 2.4, ZL, 'liso', 0x2f7a3c);
  pano('frente', 12.85, 15.9, 3.52, 3.68, 2.39, 'liso', 0xe3b52c);
  const fr = [0xd98a2b, 0x6f9a3a, 0xb8382c, 0xe0c23c, 0x4f7d35, 0xc96a2a];
  for (let i = 0; i < 6; i++) {
    const x = 12.85 + i * 0.5;
    if (i === 3) continue;
    caja(x, x + 0.45, 1.0, 1.75, 2.0, ZL, 'liso', 0x6b4a30);
    caja(x + 0.03, x + 0.42, 1.75, 1.92, 2.05, ZL, 'liso', fr[i]);
    pano('frente', x, x + 0.45, 2.3, 3.0, ZL - 0.04, 'liso', fr[(i + 2) % 6]);
  }
  // hairdresser
  ventana('frente', 16.45, 17.6, 1.05, 3.4, ZL, { vidrio: GD, marco: 0x4a4038 });
  ventana('frente', 17.65, 18.7, 1.05, 3.4, ZL, { vidrio: GD, marco: 0x4a4038, nx: 2 });
  caja(16.4, 18.75, 3.45, 4.15, 2.45, ZL, 'liso', 0x23302d);
  aviso('frente', 16.5, 18.65, 3.5, 4.1, 2.44, 'Peluquería', { fondo: 0x23302d, tinta: 0xcfe0d6 });

  // ---------- courtyard and rear windows ----------
  const YT = [1.2].concat(Y);
  YT.forEach(function (y, j) {
    const v = j % 2 ? GL : GC;
    ventana('fondo', 1.0, 3.0, y, y + H, 20.4, { vidrio: v, marco: BL, nx: 2 });
    ventana('fondo', 17.3, 19.2, y, y + H, 20.4, { vidrio: v, marco: BL, nx: 2 });
    ventana('izq', 25.4, 27.2, y, y + H, 8.0, { vidrio: GL, marco: BL, nx: 2 });
    ventana('der', 25.4, 27.2, y, y + H, 12.6, { vidrio: GL, marco: BL, nx: 2 });
    [[1.5, 3.0], [5.0, 6.5], [14.0, 15.5], [17.2, 18.7]].forEach(function (w) {
      ventana('frente', w[0], w[1], y, y + H, 28.3, { vidrio: v, marco: BL, nx: 2 });
    });
    [[1.5, 3.0], [5.0, 6.3], [7.9, 10.0], [10.4, 12.5], [14.1, 15.4], [17.2, 18.7]].forEach(function (w, i) {
      ventana('fondo', w[0], w[1], y, y + H, 37.3, { vidrio: (i + j) % 3 ? GL : GC, marco: BL, nx: 2 });
    });
  });
  ventana('fondo', 1.0, 3.6, 15.9, 17.5, 20.4, { vidrio: GL, marco: BL, nx: 3 });
  ventana('fondo', 5.0, 8.0, 15.9, 17.5, 20.4, { vidrio: GL, marco: BL, nx: 3 });
  ventana('fondo', 12.4, 15.4, 15.9, 17.5, 20.4, { vidrio: GL, marco: BL, nx: 3 });
  ventana('fondo', 16.6, 19.2, 15.9, 17.5, 20.4, { vidrio: GL, marco: BL, nx: 3 });

  // back block roof and parapets
  techo(0.3, 19.7, 28.5, 37.1, TB + 0.02, 'concreto', 0x77746d);
  caja(0.1, 19.9, TB, TP, 28.3, 28.5, 'ladrillo', BR2);
  caja(0.1, 19.9, TB, TP, 37.1, 37.3, 'ladrillo', BR2);
  caja(0.1, 0.3, TB, TP, 28.5, 37.1, 'ladrillo', BR2);
  caja(19.7, 19.9, TB, TP, 28.5, 37.1, 'ladrillo', BR2);
  caja(8.6, 11.8, TB, 17.6, 30.5, 33.5, 'concreto', CO);
}
