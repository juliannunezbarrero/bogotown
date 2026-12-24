export const medidas = { ancho: 19, fondo: 28, alto: 21.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xc6c5c1, JUNTA = 0x96958f, NEGRO = 0x211e1e, LAMA = 0x332d2c;
  const BLANCO = 0xd6d7d5, VID = 0x6f8290, ROJO = 0x7c1420, ROJO2 = 0xa81f30;
  const MADERA = 0xa4532b, VERDE = 0x3f5a2a, TECHO = 0x8b8b88;
  const Y0 = 3.95, H = 3.1, YT = Y0 + 5 * H, YP = YT + 0.5; // 5 floors above the ground floor

  // ---------- MASSING ----------
  caja(4, 15, 0, 3.3, 0.8, 14.5, 'concreto', PIEDRA);
  caja(4, 15, 3.3, YT, 0.4, 14.5, 'concreto', PIEDRA);
  caja(2.6, 16.2, 0, 21.5, 14.5, 26, 'concreto', PIEDRA);
  caja(4, 15, 0, 19.9, 26, 27.9, 'concreto', PIEDRA);
  caja(0.12, 4, 0, 3.9, 0.8, 26, 'concreto', PIEDRA);
  caja(15, 19, 0, 3.9, 0.8, 26, 'concreto', PIEDRA);

  // Projecting frame around the main facade
  caja(4, 4.6, 3.3, YP, 0, 0.4, 'concreto', PIEDRA);
  caja(14.4, 15, 3.3, YP, 0, 0.4, 'concreto', PIEDRA);
  caja(4.6, 14.4, 3.3, Y0, 0, 0.4, 'concreto', PIEDRA);
  caja(4.6, 14.4, YT, YP, 0, 0.4, 'concreto', PIEDRA);
  cuad([4, 3.3, 0], [15, 3.3, 0], [15, 3.3, 0.8], [4, 3.3, 0.8], 'concreto', 0xa9a8a4);
  cuad([4.6, YT, 0], [14.4, YT, 0], [14.4, YT, 0.4], [4.6, YT, 0.4], 'liso', 0x8d8c89);

  // ---------- MAIN FACADE, UPPER FLOORS ----------
  const X = f => 4.6 + 9.8 * f;
  const lamas = (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.3, 0.4, 'liso', NEGRO);
    const n = 20, d = (y1 - y0) / n;
    for (let k = 0; k < n; k++) {
      const z = 0.15 + 0.035 * ((k * 7) % 3);
      caja(a0 + 0.03 * (k % 2), a1 - 0.03 * ((k + 1) % 2), y0 + k * d + 0.02, y0 + k * d + d * 0.66, z, 0.3, 'liso', k % 3 ? LAMA : 0x292424);
    }
  };
  // s = louvres, v = window, c = window with thick central mullion, r = window with red top pane
  const filas = [
    [['v', 0, .108, 1], ['s', .108, .352], ['c', .352, .648, 2, 2], ['s', .648, .9], ['r', .9, 1]],
    [['v', 0, .217, 2], ['s', .217, .467], ['c', .455, .64, 1, 2], ['s', .64, .885], ['r', .885, 1]],
    [['s', 0, .27], ['c', .27, .75, 2, 3], ['s', .75, 1]],
    [['s', 0, .32], ['c', .32, .64, 2, 2], ['s', .64, .855], ['r', .855, 1]],
    [['s', 0, .3], ['c', .3, .64, 2, 2], ['s', .64, .865], ['r', .865, 1]]
  ];
  filas.forEach((fila, i) => {
    const y0 = Y0 + i * H + 0.08, y1 = Y0 + (i + 1) * H - 0.08;
    fila.forEach(c => {
      const a = X(c[1]), b = X(c[2]);
      if (c[0] === 's') lamas(a, b, y0, y1);
      else if (c[0] === 'v') ventana('frente', a, b, y0, y1, 0.4, {vidrio: VID, marco: BLANCO, nx: c[3], ny: 3});
      else if (c[0] === 'c') {
        const m = X(.5);
        ventana('frente', a, m, y0, y1, 0.4, {vidrio: VID, marco: BLANCO, nx: c[3], ny: 3});
        ventana('frente', m, b, y0, y1, 0.4, {vidrio: VID, marco: BLANCO, nx: c[4], ny: 3});
        caja(m - 0.08, m + 0.08, y0, y1, 0.24, 0.4, 'metal', 0xdfe0de);
      } else {
        const yr = y1 - (y1 - y0) / 3;
        ventana('frente', a, b, y0, yr, 0.4, {vidrio: VID, marco: BLANCO, nx: 2, ny: 2});
        ventana('frente', a, b, yr, y1, 0.4, {vidrio: ROJO2, marco: BLANCO});
      }
    });
  });
  for (let i = 0; i <= 5; i++) {
    const y = Y0 + i * H;
    caja(4.6, 14.4, i === 0 ? y : y - 0.08, i === 5 ? y : y + 0.08, 0.13, 0.4, 'metal', 0x2b2828);
  }

  // ---------- STONE CLADDING JOINTS ----------
  const juntas = (cara, a0, a1, p, y0, y1, huecos) => {
    for (let y = y0 + 0.62; y < y1 - 0.1; y += 0.62) {
      let c = a0;
      huecos.filter(h => y > h[2] - 0.08 && y < h[3] + 0.08).sort((m, n) => m[0] - n[0]).forEach(h => {
        if (h[0] - 0.08 > c) pano(cara, c, h[0] - 0.08, y, y + 0.025, p, 'liso', JUNTA);
        c = Math.max(c, h[1] + 0.08);
      });
      if (a1 > c) pano(cara, c, a1, y, y + 0.025, p, 'liso', JUNTA);
    }
  };
  juntas('frente', 4, 4.6, -0.01, 3.3, YP, []);
  juntas('frente', 14.4, 15, -0.01, 3.3, YP, []);

  // ---------- SIDE FACADES ----------
  const hi = [], hd = [], hir = [], hdr = [];
  const op = {vidrio: 0x5f717e, marco: BLANCO};
  for (let i = 0; i < 5; i++) {
    const b = Y0 + i * H, y0 = b + 1.5, y1 = b + 2.55;
    // left: five-pane ribbon plus small window
    ventana('izq', 2.5, 7.5, y0, y1, 4, {...op, nx: 5});
    ventana('izq', 10, 11.6, y0, y1, 4, {...op, nx: 2});
    hi.push([2.5, 7.5, y0, y1], [10, 11.6, y0, y1]);
    // left, rear volume
    ventana('izq', 18.4, 23.6, y0, y1, 2.6, {...op, nx: 5});
    hir.push([18.4, 23.6, y0, y1]);
    // right
    if (i === 0) {
      ventana('der', 1.8, 3, 3.95, 6.3, 15, {...op, ny: 2});
      hd.push([1.8, 3, 3.95, 6.3]);
    }
    ventana('der', 3.6, 8.8, y0, y1, 15, {...op, nx: 5});
    ventana('der', 10.8, 13.2, y0, y1, 15, {...op, nx: 3});
    hd.push([3.6, 8.8, y0, y1], [10.8, 13.2, y0, y1]);
    ventana('der', 17.6, 19.8, y0, y1, 16.2, {...op, nx: 2});
    ventana('der', 22, 24, y0, y1, 16.2, {...op, nx: 2});
    hdr.push([17.6, 19.8, y0, y1], [22, 24, y0, y1]);
    // back
    rejilla(4.6, 14.4, b + 1, b + 2.55, 3, 1, (a0, a1, c0, c1) => {
      ventana('fondo', a0, a1, c0, c1, 27.9, {...op, nx: 3});
    }, {margenX: 0.4, margenY: 0});
  }
  juntas('izq', 0.02, 13.5, 3.99, 3.9, YP, hi);
  juntas('der', 0.02, 14.5, 15.01, 3.9, YP, hd);
  juntas('izq', 17.3, 26, 2.59, 3.9, 21.9, hir);
  juntas('der', 14.5, 26, 16.21, 3.9, 21.9, hdr);
  juntas('frente', 2.6, 4, 14.49, 3.9, 21.9, []);
  juntas('frente', 15, 16.2, 14.49, 3.9, 21.9, []);
  // open awning sashes
  [[1, 3.5], [2, 3.5], [2, 5.5], [3, 6.5]].forEach(q => {
    const y0 = Y0 + q[0] * H + 1.56, y1 = y0 + 0.92, z = q[1];
    cuad([3.93, y1, z + 0.05], [3.93, y1, z + 0.95], [3.6, y0, z + 0.95], [3.6, y0, z + 0.05], 'vidrio', 0x8c9ca6);
    cuad([15.07, y1, z + 1.3], [15.07, y1, z + 2.2], [15.4, y0, z + 2.2], [15.4, y0, z + 1.3], 'vidrio', 0x8c9ca6);
  });
  // dark shadow joint and louvred vertical strip of the rear volume
  caja(3.96, 4, 3.9, YT, 13.55, 14.5, 'liso', 0x3a3a3b);
  caja(2.54, 2.6, 3.9, 21.5, 15.5, 17.2, 'liso', NEGRO);
  for (let y = 4; y < 21.3; y += 0.3) caja(2.44, 2.54, y, y + 0.17, 15.5, 17.2, 'liso', LAMA);

  // ---------- GROUND FLOOR ----------
  // red glazed office front
  ventana('frente', 5.7, 9.7, 0.05, 3.25, 0.8, {vidrio: ROJO, marco: BLANCO, nx: 2, ny: 4});
  aviso('frente', 8.3, 9.45, 2.06, 2.36, 0.735, '93-40', {fondo: ROJO, tinta: 0xe8e8e8});
  aviso('frente', 8.3, 9.45, 1.86, 2.05, 0.735, 'OFICINAS', {fondo: ROJO, tinta: 0xe8e8e8});
  // timber garage gates
  const porton = (a0, a1) => {
    pano('frente', a0, a1, 0, 3.28, 0.79, 'liso', 0x1c1817);
    const n = 17, d = 3.2 / n;
    for (let k = 0; k < n; k++)
      caja(a0 + 0.06, a1 - 0.06, 0.06 + k * d, 0.06 + k * d + d * 0.7, 0.7, 0.8, 'liso', k % 3 === 1 ? 0x94482a : MADERA);
    caja(a0, a0 + 0.08, 0, 3.28, 0.66, 0.8, 'metal', 0x2a2a2c);
    caja(a1 - 0.08, a1, 0, 3.28, 0.66, 0.8, 'metal', 0x2a2a2c);
  };
  porton(9.8, 13.7);
  porton(14.85, 18.45);
  juntas('frente', 4, 5.65, 0.79, 0, 3.3, []);
  juntas('frente', 13.72, 14.83, 0.79, 0, 3.3, []);
  juntas('frente', 18.47, 19, 0.79, 0, 3.9, []);
  juntas('frente', 0.12, 1.15, 0.79, 0, 3.9, []);

  // main entrance, left wing
  ventana('frente', 1.2, 3.6, 2.5, 3.2, 0.8, {vidrio: ROJO, marco: BLANCO});
  ventana('frente', 1.2, 2.2, 0.05, 2.5, 0.8, {vidrio: ROJO, marco: BLANCO, ny: 3});
  ventana('frente', 2.2, 3.6, 0.02, 2.5, 0.8, {vidrio: 0x4a5557, marco: BLANCO, nx: 2});
  caja(2.82, 2.86, 0.9, 1.5, 0.68, 0.8, 'metal', 0xd0d0d0);
  caja(1.0, 3.95, 3.36, 3.42, 0.1, 0.8, 'vidrio', 0x9fb0ae);
  [1.1, 2.0, 2.9, 3.8].forEach(x => caja(x, x + 0.05, 3.28, 3.37, 0.1, 0.8, 'metal', 0xb0b2b2));

  // left terrace: parapet, planting, railing
  caja(0.12, 4, 3.9, 4.6, 0.8, 1.0, 'concreto', PIEDRA);
  pano('frente', 0.12, 4, 4.2, 4.225, 0.79, 'liso', JUNTA);
  techo(0.12, 4, 1, 14.5, 3.92, 'concreto', TECHO);
  caja(0.5, 4, 3.9, 4.95, 1.0, 1.7, 'liso', VERDE);
  for (let k = 0; k < 8; k++)
    caja(0.5 + k * 0.43, 0.8 + k * 0.43, 4.9, 5.05 + 0.07 * ((k * 5) % 4), 1.1, 1.6, 'liso', k % 2 ? 0x4c6a32 : 0x38512a);
  baranda('frente', 0.5, 4, 4.6, 0.9, {alto: 0.4, color: 0xa8aaaa, cada: 0.8});

  // left boundary: rough stone base with green wall above
  caja(0.05, 0.12, 0, 3.1, 1.3, 26, 'ladrillo', 0x8d8579);
  caja(0.04, 0.4, 3.1, 5.7, 1.0, 26, 'liso', VERDE);
  for (let k = 0; k < 25; k++)
    for (let j = 0; j < 3; j++)
      caja(0.01, 0.04, 3.15 + j * 0.84, 3.8 + j * 0.84, 1.1 + k + 0.2 * (j % 2), 1.7 + k + 0.2 * (j % 2), 'liso', (k + j) % 2 ? 0x486332 : 0x37502a);
  // driveway notice boards
  [[2.6, 3.4], [3.7, 4.5], [4.8, 5.6]].forEach(q => {
    caja(0.02, 0.05, 0.9, 2.5, q[0], q[1], 'liso', 0xdfe2dc);
    caja(0.01, 0.02, 2.25, 2.5, q[0], q[1], 'liso', 0x6da544);
  });
  caja(0.02, 0.05, 2.65, 2.95, 1.6, 3.2, 'liso', 0x1c1c1c);
  aviso('izq', 1.65, 3.15, 2.68, 2.92, 0.01, 'COMPLETO', {fondo: 0x1c1c1c, tinta: 0xff3b30});

  // right terrace over the garage
  caja(15, 19, 3.9, 4.5, 0.8, 1.0, 'concreto', PIEDRA);
  caja(18.8, 19, 3.9, 4.5, 1.0, 26, 'concreto', PIEDRA);
  caja(18.75, 19, 4.5, 4.9, 0.8, 2.2, 'concreto', PIEDRA);
  caja(18.75, 19, 4.9, 5.3, 1.2, 2.2, 'concreto', PIEDRA);
  pano('frente', 15, 19, 3.86, 3.885, 0.79, 'liso', JUNTA);
  techo(15, 18.8, 1, 14.5, 3.92, 'concreto', TECHO);
  baranda('frente', 15, 18.75, 4.5, 0.9, {alto: 0.25, color: 0x9a9c9c, cada: 0.9});
  // wall lamp
  caja(15, 15.3, 6.7, 6.76, 1.4, 1.46, 'metal', 0x2a2a2a);
  caja(15.2, 15.4, 6.6, 6.76, 1.33, 1.53, 'metal', 0x2a2a2a);

  // ---------- ROOF ----------
  techo(4.2, 14.8, 0.4, 14.5, YT + 0.02, 'concreto', TECHO);
  caja(4, 4.2, YT, YP, 0.4, 14.5, 'concreto', PIEDRA);
  caja(14.8, 15, YT, YP, 0.4, 14.5, 'concreto', PIEDRA);
  techo(2.8, 16, 14.7, 25.8, 21.52, 'concreto', TECHO);
  caja(2.6, 2.8, 21.5, 21.9, 14.5, 26, 'concreto', PIEDRA);
  caja(16, 16.2, 21.5, 21.9, 14.5, 26, 'concreto', PIEDRA);
  caja(2.8, 16, 21.5, 21.9, 14.5, 14.7, 'concreto', PIEDRA);
  caja(2.8, 16, 21.5, 21.9, 25.8, 26, 'concreto', PIEDRA);
  techo(4.1, 14.9, 26, 27.8, 19.92, 'concreto', TECHO);
  // rooftop equipment and skylight
  caja(6, 7.4, YT, YT + 0.9, 9, 10.2, 'metal', 0xa9acac);
  caja(8, 9.4, YT, YT + 0.9, 9, 10.2, 'metal', 0xa9acac);
  caja(11.4, 13, YT, YT + 0.7, 5.5, 7.1, 'metal', 0x9da0a0);
  caja(8.4, 10.8, YT, YT + 0.3, 11.8, 13.4, 'vidrio', 0x7f929c);
}
