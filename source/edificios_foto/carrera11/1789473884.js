export const medidas = { ancho: 32, fondo: 17.2, alto: 11 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8674f, BR2 = 0x8f5442, W = 0xe6e4dc, ROOF = 0x8a4f3c, BASE = 0x8b857b;
  const DOOR = 0x6a3428, GL = 0x59666c, PIPE = 0xd2cfc6;
  const X0 = 0.3, X1 = 31.7, ZF = 0.8, ZB = 11, E = 7.2, R = 10, ZR = 5.9;
  const k = (R - E) / (ZR - ZF);

  // main two-storey brick bar
  caja(X0, X1, 0, E, ZF, ZB, 'ladrillo', BR);
  caja(X0 - 0.06, X1 + 0.06, 0, 0.4, ZF - 0.06, ZB + 0.06, 'concreto', BASE);

  // main pitched roof, with small eaves front and back
  const o = 0.4, ye = E - o * k;
  inclinado(0, 32, ye, ZF - o, R, ZR, 'ladrillo', ROOF);
  inclinado(0, 32, ye, ZB + o, R, ZR, 'ladrillo', ROOF);
  caja(0, 32, R - 0.08, R + 0.1, ZR - 0.14, ZR + 0.14, 'ladrillo', BR2);
  caja(10.2, 21.8, ye - 0.14, ye + 0.02, ZF - o, ZF + 0.02, 'liso', W);
  caja(0, 32, ye - 0.14, ye + 0.02, ZB - 0.02, ZB + o, 'liso', W);

  // side gable ends
  for (const x of [X0, X1]) {
    cuad([x, E, ZF], [x, E, ZB], [x, R, ZR], [x, (E + R) / 2, (ZF + ZR) / 2], 'ladrillo', BR);
  }
  for (const x of [0.02, 31.98]) {
    cuad([x, ye - 0.2, ZF - o], [x, ye, ZF - o], [x, R, ZR], [x, R - 0.22, ZR], 'liso', W);
    cuad([x, ye - 0.2, ZB + o], [x, ye, ZB + o], [x, R, ZR], [x, R - 0.22, ZR], 'liso', W);
  }

  // front cross gables
  function hastial(a, b, yr) {
    const m = (a + b) / 2, zr = ZF + (yr - E) / k, f = -0.35;
    cuad([a, E, 0], [b, E, 0], [m, yr, 0], [(a + m) / 2, (E + yr) / 2, 0], 'ladrillo', BR);
    cuad([a, E, f], [a, E, ZF], [m, yr, zr], [m, yr, f], 'ladrillo', ROOF);
    cuad([b, E, f], [b, E, ZF], [m, yr, zr], [m, yr, f], 'ladrillo', ROOF);
    // white bargeboards
    cuad([a, E - 0.22, f], [a, E, f], [m, yr, f], [m, yr - 0.24, f], 'liso', W);
    cuad([b, E - 0.22, f], [b, E, f], [m, yr, f], [m, yr - 0.24, f], 'liso', W);
    caja(m - 0.1, m + 0.1, yr - 0.06, yr + 0.08, f, zr, 'ladrillo', BR2);
  }

  // left gabled bay
  caja(3, 10, 0, E, 0, ZF, 'ladrillo', BR);
  caja(2.95, 10.05, 0, 0.4, -0.06, ZF, 'concreto', BASE);
  hastial(3, 10, 9.5);
  caja(3, 10, 3.55, 3.72, -0.05, 0.02, 'ladrillo', BR2);

  // right gabled block, with recessed entrance and stair glazing
  caja(22, 23.4, 0, E, 0, ZF, 'ladrillo', BR);
  caja(28.6, X1, 0, E, 0, ZF, 'ladrillo', BR);
  caja(23.4, 28.6, 6.3, E, 0, ZF, 'ladrillo', BR);
  caja(21.95, 23.4, 0, 0.4, -0.06, 0.02, 'concreto', BASE);
  caja(28.6, X1 + 0.05, 0, 0.4, -0.06, 0.02, 'concreto', BASE);
  hastial(22, X1, 9.8);
  caja(23.4, 28.6, 6.2, 6.36, -0.05, ZF, 'liso', W);

  // framed window with sill and brick lintel
  function vent(c, a, b, y0, y1, p, nx, ny) {
    ventana(c, a, b, y0, y1, p, { vidrio: GL, marco: W, grosor: 0.1, saliente: 0.07, nx: nx, ny: ny });
    if (c === 'frente') {
      caja(a - 0.12, b + 0.12, y0 - 0.12, y0, p - 0.13, p + 0.02, 'concreto', W);
      caja(a - 0.12, b + 0.12, y1, y1 + 0.2, p - 0.04, p + 0.02, 'ladrillo', BR2);
    }
  }

  // entrance: door, red-brown panel and upper window
  caja(23.4, 28.6, 0, 0.3, -0.1, ZF, 'concreto', 0x9c978c);
  caja(23.5, 25.3, 0.3, 6.2, ZF - 0.08, ZF + 0.02, 'liso', DOOR);
  caja(23.85, 24.95, 0.3, 2.5, ZF - 0.15, ZF - 0.06, 'liso', 0x4b261e);
  ventana('frente', 24.05, 24.75, 1.45, 2.3, ZF - 0.15, { vidrio: GL, marco: W, nx: 2, ny: 2 });
  ventana('frente', 23.85, 24.95, 4.2, 5.8, ZF - 0.08, { vidrio: GL, marco: W, nx: 2, ny: 3 });
  caja(23.4, 25.4, 2.85, 3.02, -0.4, ZF, 'concreto', W);

  // tall white gridded stair window
  ventana('frente', 25.6, 28.3, 0.5, 6.1, ZF, { vidrio: GL, marco: W, grosor: 0.13, saliente: 0.12, nx: 4, ny: 8 });
  caja(25.36, 25.6, 0.3, 6.2, 0.35, ZF, 'liso', W);
  caja(28.3, 28.58, 0.3, 6.2, 0.35, ZF, 'liso', W);

  // right-hand windows
  vent('frente', 29.25, 31.05, 4.35, 6.4, 0, 4, 4);
  vent('frente', 29.25, 31.05, 1.1, 3.0, 0, 4, 4);

  // left bay windows and attic light
  for (const y of [[1.1, 3.0], [4.35, 6.4]]) {
    vent('frente', 3.9, 5.8, y[0], y[1], 0, 4, 4);
    vent('frente', 7.2, 9.1, y[0], y[1], 0, 4, 4);
    vent('frente', 0.9, 2.3, y[0], y[1], ZF, 3, 4);
    for (const x of [10.9, 13.7, 16.5, 19.3]) {
      vent('frente', x, x + 1.7, y[0], y[1], ZF, 3, 4);
    }
  }
  vent('frente', 6.0, 7.0, 7.45, 8.5, 0, 2, 3);
  vent('frente', 26.3, 27.4, 7.6, 8.75, 0, 2, 3);

  // string course on the main wall
  caja(10, 22, 3.55, 3.72, ZF - 0.05, ZF + 0.02, 'ladrillo', BR2);

  // downpipes
  for (const x of [10.35, 13.15, 21.6]) {
    caja(x - 0.06, x + 0.06, 0, ye, ZF - 0.13, ZF + 0.01, 'metal', PIPE);
  }

  // side facades
  for (const s of [['izq', X0], ['der', X1]]) {
    for (const y of [[1.1, 3.0], [4.35, 6.4]]) {
      for (const z of [2.3, 5.1, 7.9]) vent(s[0], z, z + 1.6, y[0], y[1], s[1], 3, 4);
    }
  }

  // single-storey rear wing
  caja(6, 16, 0, 3.4, ZB, 15, 'ladrillo', BR);
  caja(5.9, 16.1, 3.4, 3.65, ZB, 15.1, 'concreto', 0xaaa59b);
  for (const x of [7, 10.1, 13.2]) vent('fondo', x, x + 1.8, 1.1, 2.8, 15, 3, 3);

  // back facade
  for (const x of [1.5, 4, 7, 10, 13, 17, 20, 23, 26, 29]) {
    vent('fondo', x, x + 1.5, 4.35, 6.3, ZB, 3, 4);
    if (x < 4 || x > 16 && x !== 20) vent('fondo', x, x + 1.5, 1.1, 3.0, ZB, 3, 4);
  }
  caja(20.2, 21.3, 0, 2.4, ZB, ZB + 0.08, 'liso', DOOR);

  // brick chimneys
  for (const x of [12.2, 20.4]) {
    caja(x, x + 0.9, 8.6, 10.75, 6.3, 7.1, 'ladrillo', BR2);
    caja(x - 0.08, x + 0.98, 10.75, 10.95, 6.22, 7.18, 'concreto', BASE);
  }
}
