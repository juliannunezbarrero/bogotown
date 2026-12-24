export const medidas = { ancho: 6.2, fondo: 11.5, alto: 7.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.2, B = 11.1, E = 5.2, R = 6.9, M = B / 2;
  const muro = 0xddd9ce, zocalo = 0x8b857b, teja = 0xa3573c, tejaOsc = 0x874630;
  const blanco = 0xf0eee8, vidrio = 0x35434a, reja = 0xe4e2dc, madera = 0x6b4630;

  // Main two-storey volume
  caja(0, W, 0, E, 0, B, 'liso', muro);

  // Plinth and slab band
  caja(0, 0.3, 0, 0.45, -0.05, 0, 'concreto', zocalo);
  caja(3.0, 3.3, 0, 0.45, -0.05, 0, 'concreto', zocalo);
  caja(4.3, W, 0, 0.45, -0.05, 0, 'concreto', zocalo);
  caja(0, W, 2.55, 2.72, -0.1, 0, 'liso', blanco);

  // Gable walls
  for (const x of [0.01, W - 0.01]) {
    cuad([x, E, 0], [x, R, M], [x, E, B], [x, E, M], 'liso', muro);
  }

  // Eaves
  caja(0, W, 5.0, 5.14, -0.45, 0, 'liso', blanco);
  caja(0, W, 5.0, 5.14, B, 11.5, 'liso', blanco);

  // Clay tile roof, ridge parallel to the street
  const s = (R - E) / M;
  const yf = E - 0.45 * s + 0.08, yb = E - 0.4 * s + 0.08, yr = R + 0.08;
  cuad([0, yf, -0.45], [W, yf, -0.45], [W, yr, M], [0, yr, M], 'liso', teja);
  cuad([0, yr, M], [W, yr, M], [W, yb, 11.5], [0, yb, 11.5], 'liso', teja);
  // Tile channels
  const n = 24;
  for (let i = 0; i < n; i++) {
    const a = (i + 0.3) * W / n, b = a + 0.1, d = 0.025;
    cuad([a, yf + d, -0.45], [b, yf + d, -0.45], [b, yr + d, M], [a, yr + d, M], 'liso', tejaOsc);
    cuad([a, yr + d, M], [b, yr + d, M], [b, yb + d, 11.5], [a, yb + d, 11.5], 'liso', tejaOsc);
  }
  caja(0, W, R, 7.1, M - 0.13, M + 0.13, 'liso', tejaOsc);
  // Roof edge trims
  for (const x of [0, W]) {
    cuad([x, yf - 0.14, -0.45], [x, yf, -0.45], [x, yr, M], [x, yr - 0.14, M], 'liso', blanco);
    cuad([x, yr - 0.14, M], [x, yr, M], [x, yb, 11.5], [x, yb - 0.14, 11.5], 'liso', blanco);
  }

  // Ground floor: garage door
  caja(0.3, 3.0, 0, 2.4, -0.04, 0, 'metal', blanco);
  for (let i = 0; i < 9; i++) {
    const x = 0.42 + i * 0.29;
    caja(x, x + 0.14, 0.12, 1.8, -0.07, -0.04, 'metal', 0xd2d0ca);
  }
  rejilla(0.4, 2.9, 1.9, 2.3, 4, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.05, 'vidrio', vidrio);
  }, { margenX: 0.05, margenY: 0.02 });

  // Entrance door
  caja(3.3, 4.3, 0, 2.4, -0.05, 0, 'liso', blanco);
  caja(3.39, 4.21, 0.05, 2.05, -0.08, -0.05, 'liso', madera);
  pano('frente', 3.39, 4.21, 2.1, 2.34, -0.06, 'vidrio', vidrio);
  caja(4.07, 4.12, 0.95, 1.15, -0.12, -0.08, 'metal', 0xb8b4a8);

  // Windows with white security grilles
  const ventanaReja = (a0, a1, y0, y1, nx) => {
    ventana('frente', a0, a1, y0, y1, 0, { vidrio: vidrio, marco: blanco, nx: nx, ny: 1 });
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, -0.15, 0, 'concreto', blanco);
    caja(a0, a1, y1 - 0.04, y1, -0.13, 0, 'metal', reja);
    caja(a0, a1, (y0 + y1) / 2 - 0.015, (y0 + y1) / 2 + 0.015, -0.13, -0.1, 'metal', reja);
    const c = Math.round((a1 - a0) / 0.17);
    for (let i = 0; i <= c; i++) {
      const x = a0 + (a1 - a0 - 0.025) * i / c;
      caja(x, x + 0.025, y0, y1, -0.13, -0.105, 'metal', reja);
    }
  };
  ventanaReja(4.6, 5.9, 0.95, 2.25, 2);
  ventanaReja(0.6, 2.6, 3.3, 4.6, 3);
  ventanaReja(3.7, 5.6, 3.3, 4.6, 3);

  // Rear facade
  ventana('fondo', 0.6, 2.4, 3.3, 4.5, B, { vidrio: vidrio, marco: blanco, nx: 2 });
  ventana('fondo', 3.8, 5.6, 3.3, 4.5, B, { vidrio: vidrio, marco: blanco, nx: 2 });
  ventana('fondo', 0.6, 2.6, 0.9, 2.2, B, { vidrio: vidrio, marco: blanco, nx: 2 });
  caja(4.0, 4.9, 0, 2.1, B, B + 0.05, 'metal', blanco);
  // Side facades remain blank party walls
}
