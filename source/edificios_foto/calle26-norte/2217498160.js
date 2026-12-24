export const medidas = { ancho: 15.8, fondo: 51.3, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe2e4e4, W2 = 0xd3d5d4, G = 0xaaa9a4, T = 0x6b4a3c, R = 0x85857f;
  const K = 0x1b1c1f, V = 0x37434a, M = 0x202326;
  const op = (nx, ny) => ({ vidrio: V, marco: M, grosor: 0.07, saliente: 0.05, nx, ny });

  // parapet coping plus roof surface on top of a box
  function remate(x0, x1, y, z0, z1, h){
    const t = 0.18;
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.02, 'concreto', R);
    caja(x0, x1, y, y + h, z0, z0 + t, 'concreto', G);
    caja(x0, x1, y, y + h, z1 - t, z1, 'concreto', G);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'concreto', G);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'concreto', G);
  }

  // ---------- FRONT: low left volume ----------
  caja(1.15, 5.2, 0, 5.0, 1.3, 10.9, 'liso', W);
  remate(1.15, 5.2, 5.0, 1.3, 10.9, 0.3);
  ventana('frente', 2.35, 4.6, 2.0, 4.0, 1.3, op(4, 3));
  caja(2.25, 4.7, 1.88, 1.98, 1.2, 1.3, 'concreto', G);
  // side windows of the low volume
  [[2.3, 3.7], [4.9, 6.3], [7.5, 8.9]].forEach(w => {
    ventana('izq', w[0], w[1], 1.5, 3.9, 1.15, op(2, 3));
    caja(1.05, 1.15, 1.38, 1.48, w[0] - 0.1, w[1] + 0.1, 'concreto', G);
  });

  // ---------- FRONT: tall blind stair volume ----------
  caja(5.2, 7.9, 0, 9.65, 1.3, 5.2, 'liso', W);
  caja(7.9, 8.2, 0, 9.6, 1.13, 5.2, 'liso', W2);
  caja(8.2, 9.95, 0, 9.75, 0.95, 5.2, 'liso', W);
  caja(5.2, 7.9, 9.65, 9.77, 1.3, 5.2, 'concreto', G);
  caja(8.2, 9.95, 9.75, 9.9, 0.95, 5.2, 'concreto', G);
  ventana('frente', 7.15, 7.8, 3.0, 3.65, 1.3, op(2, 1));

  // ---------- FRONT: right block, two floors over an open ground floor ----------
  caja(9.95, 15.6, 3.1, 9.15, 1.55, 14, 'liso', W);
  remate(9.95, 15.6, 9.15, 1.55, 14, 0.15);
  ventana('frente', 10.1, 14.1, 6.75, 8.55, 1.55, op(0, 0));
  // uneven mullions of the large window
  [11.15, 12.2, 13.0, 13.65].forEach(x => caja(x - 0.03, x + 0.03, 6.8, 8.5, 1.48, 1.55, 'metal', M));
  caja(10.15, 14.05, 7.12, 7.18, 1.48, 1.55, 'metal', M);
  ventana('frente', 10.35, 13.8, 4.5, 5.5, 1.55, op(6, 1));
  caja(10.25, 13.9, 4.4, 4.48, 1.47, 1.55, 'concreto', G);
  // recessed ground floor
  caja(9.95, 12.9, 0, 3.1, 3.6, 14, 'liso', W2);
  ventana('frente', 10.1, 10.75, 0.15, 2.75, 3.6, op(1, 2));
  ventana('frente', 10.85, 12.1, 0.05, 2.75, 3.6, op(2, 2));
  rejilla(4.5, 13.5, 0.9, 2.7, 3, 1, (a, b, c, d) => ventana('der', a, b, c, d, 12.9, op(3, 1)), { margenX: 0.35, margenY: 0 });
  // pilotis
  [1.9, 5.8, 9.7, 13.5].forEach(z => {
    caja(15.05, 15.35, 0, 3.1, z, z + 0.3, 'liso', W);
    if (z < 3) caja(14.35, 14.65, 0, 3.1, z + 0.5, z + 0.8, 'liso', W);
  });
  // right side strips
  rejilla(2.6, 13.4, 4.5, 5.5, 3, 1, (a, b, c, d) => ventana('der', a, b, c, d, 15.6, op(4, 1)), { margenX: 0.3, margenY: 0 });
  rejilla(2.6, 13.4, 6.9, 8.4, 3, 1, (a, b, c, d) => ventana('der', a, b, c, d, 15.6, op(4, 1)), { margenX: 0.3, margenY: 0 });

  // ---------- Set-back second storey with tiled roof ----------
  caja(3.6, 9.95, 0, 7.2, 5.2, 14, 'liso', W);
  const x0 = 3.15, x1 = 9.95, ye = 7.15, yr = 8.7;
  cuad([x0, ye, 4.9], [x1, yr, 4.9], [x1, yr, 14], [x0, ye, 14], 'ladrillo', T);
  cuad([x0, ye - 0.14, 4.9], [x0, ye, 4.9], [x0, ye, 14], [x0, ye - 0.14, 14], 'liso', 0x3a302b);
  cuad([x0, ye - 0.14, 4.9], [3.62, ye - 0.14, 4.9], [3.62, ye - 0.14, 14], [x0, ye - 0.14, 14], 'liso', 0x4a3c34);
  cuad([x0, ye - 0.14, 4.9], [5.2, ye - 0.14, 4.9], [5.2, 7.617, 4.9], [x0, ye, 4.9], 'liso', W2);
  cuad([3.6, 7.0, 5.2], [5.2, 7.0, 5.2], [5.2, 7.6, 5.2], [3.6, 7.24, 5.2], 'liso', W);
  // tile ribs
  for (let i = 1; i < 18; i++){
    const z = 4.9 + i * 0.5;
    cuad([x0, ye + 0.03, z], [x1, yr + 0.03, z], [x1, yr + 0.03, z + 0.1], [x0, ye + 0.03, z + 0.1], 'liso', 0x55392e);
  }
  [[5.8, 7.4], [8.3, 9.9], [11.2, 12.8]].forEach(w => ventana('izq', w[0], w[1], 5.45, 6.75, 3.6, op(3, 2)));

  // ---------- Higher block behind the tiled roof ----------
  caja(2.6, 9.7, 0, 8.75, 14, 21.4, 'liso', W);
  remate(2.6, 9.7, 8.75, 14, 21.4, 0.25);
  rejilla(14.5, 21, 5.4, 7.0, 3, 1, (a, b, c, d) => ventana('izq', a, b, c, d, 2.6, op(2, 2)), { margenX: 0.35, margenY: 0 });
  ventana('fondo', 4.0, 6.0, 5.2, 6.7, 21.4, op(3, 2));
  ventana('fondo', 7.0, 9.0, 5.2, 6.7, 21.4, op(3, 2));

  // Right part of the middle wing, two storeys
  caja(9.7, 15.6, 0, 6.5, 14, 21.4, 'liso', W);
  remate(9.7, 15.6, 6.5, 14, 21.4, 0.25);
  rejilla(14.3, 21.1, 0.9, 6.9, 2, 2, (a, b, c, d) => ventana('der', a, b, c, c + 1.5, 15.6, op(4, 1)), { margenX: 0.3, margenY: 0 });
  rejilla(10, 15.3, 0.9, 6.9, 2, 2, (a, b, c, d) => ventana('fondo', a, b, c, c + 1.5, 21.4, op(3, 1)), { margenX: 0.3, margenY: 0 });

  // ---------- Low left service wing ----------
  caja(0.2, 3.6, 0, 3.75, 10.9, 21.4, 'liso', W2);
  remate(0.2, 3.6, 3.75, 10.9, 21.4, 0.25);
  rejilla(11.4, 21, 1.4, 3.0, 4, 1, (a, b, c, d) => ventana('izq', a, b, c, d, 0.2, op(2, 2)), { margenX: 0.45, margenY: 0 });

  // ---------- Connecting wing beside the courtyard ----------
  caja(0.2, 9.6, 0, 6.3, 21.4, 29.6, 'liso', W);
  remate(0.2, 9.6, 6.3, 21.4, 29.6, 0.25);
  rejilla(21.8, 29.3, 1.0, 6.9, 3, 2, (a, b, c, d) => {
    ventana('izq', a, b, c, c + 1.5, 0.2, op(3, 2));
    ventana('der', a, b, c, c + 1.5, 9.6, op(3, 2));
  }, { margenX: 0.3, margenY: 0 });

  // ---------- Rear block ----------
  caja(1.3, 15.6, 0, 6.6, 29.6, 49.5, 'liso', W);
  remate(1.3, 15.6, 6.6, 29.6, 49.5, 0.25);
  caja(0.2, 1.3, 0, 3.6, 29.6, 40.4, 'liso', W2);
  techo(0.2, 1.3, 29.6, 40.4, 3.62, 'concreto', R);
  rejilla(30, 49.1, 0.95, 7.15, 5, 2, (a, b, c, d) => ventana('der', a, b, c, c + 1.5, 15.6, op(4, 1)), { margenX: 0.35, margenY: 0 });
  rejilla(30, 49.1, 4.2, 5.7, 5, 1, (a, b, c, d) => ventana('izq', a, b, c, d, 1.3, op(4, 1)), { margenX: 0.35, margenY: 0 });
  rejilla(41, 49, 1.1, 2.6, 2, 1, (a, b, c, d) => ventana('izq', a, b, c, d, 1.3, op(4, 1)), { margenX: 0.35, margenY: 0 });
  rejilla(1.7, 15.2, 0.95, 7.15, 4, 2, (a, b, c, d) => ventana('fondo', a, b, c, c + 1.5, 49.5, op(3, 1)), { margenX: 0.35, margenY: 0 });
  rejilla(10, 15.3, 0.95, 7.15, 2, 2, (a, b, c, d) => ventana('frente', a, b, c, c + 1.5, 29.6, op(3, 1)), { margenX: 0.3, margenY: 0 });

  // ---------- Painted murals ----------
  function trazo(xa, ya, xb, yb, w, p, col){
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, p], [xb + nx, yb + ny, p], [xb - nx, yb - ny, p], [xa - nx, ya - ny, p], 'liso', col);
  }
  function linea(pts, w, p, col){
    for (let i = 0; i + 1 < pts.length; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, p, col);
  }
  // geometric totem on the projecting pier
  const q = 0.93, L = 8.65, D = 9.8, C = 9.225;
  linea([[L, 7.45], [D, 7.45], [C, 6.75], [L, 7.45]], 0.13, q, K);
  linea([[C, 7.4], [C, 6.1]], 0.12, q, K);
  linea([[C, 6.75], [L, 6.55], [L, 5.95]], 0.12, q, K);
  linea([[C, 6.6], [D, 6.1], [C, 5.95]], 0.12, q, K);
  [5.85, 4.65].forEach(y => {
    linea([[L, y], [D, y - 1.1], [D, y], [L, y - 1.1], [L, y]], 0.13, q, K);
    linea([[L + 0.2, y - 0.38], [L + 0.4, y - 0.55], [L + 0.2, y - 0.72]], 0.08, q, K);
    linea([[D - 0.2, y - 0.38], [D - 0.4, y - 0.55], [D - 0.2, y - 0.72]], 0.08, q, K);
  });
  for (let i = 0; i < 5; i++){
    const y = 3.4 - i * 0.32;
    linea([[L, y - 0.3], [C, y], [D, y - 0.3]], 0.13, q, K);
  }
  linea([[C, 3.4], [C, 1.6]], 0.1, q, K);

  // bubble-letter graffiti on the left wall
  const g = 1.28;
  for (let i = 0; i < 4; i++){
    const a = 4.75 + i * 0.57, y = 3.65 + (i % 2) * 0.08;
    linea([[a, y + 0.2], [a + 0.12, y + 1.2], [a + 0.42, y + 1.28], [a + 0.54, y + 0.95], [a + 0.4, y + 0.65], [a + 0.56, y + 0.3], [a + 0.38, y], [a, y + 0.2]], 0.07, g, K);
    trazo(a + 0.2, y + 0.9, a + 0.36, y + 0.9, 0.07, g, 0x47685c);
    trazo(a + 0.2, y + 0.35, a + 0.36, y + 0.35, 0.07, g, 0x47685c);
  }
  for (let i = 0; i < 4; i++){
    const a = 5.0 + i * 0.52;
    linea([[a, 2.3], [a + 0.1, 3.3], [a + 0.4, 3.35], [a + 0.25, 2.8], [a + 0.48, 2.4], [a, 2.3]], 0.07, g, K);
  }
  linea([[7.2, 4.0], [7.35, 4.7], [7.45, 4.2], [7.75, 4.85], [7.65, 4.1], [7.3, 3.8]], 0.05, g, K);
  linea([[1.5, 2.9], [1.75, 3.6], [1.95, 4.3], [1.9, 3.5], [1.6, 3.1]], 0.05, g, K);
}
