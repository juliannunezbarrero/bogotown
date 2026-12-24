export const medidas = { ancho: 9.0, fondo: 23.3, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const blanco = 0xe6e5e0, crema = 0xd6d3ca, negro = 0x23262a, ladr = 0x8f5a42;
  const gris = 0x8b8a86, piedra = 0x8d7462;
  const W = 8.9;

  // ---------- Massing (follows the outline, with side patio) ----------
  caja(0, W, 0, 2.95, 1.2, 12.4, 'liso', crema);
  caja(0, W, 2.95, 5.9, 0.1, 12.4, 'liso', blanco);
  caja(0, 4.0, 0, 5.9, 12.4, 17.3, 'liso', crema);
  caja(0, 8.98, 0, 5.9, 17.3, 23.15, 'liso', crema);

  // ---------- Roof and parapets ----------
  techo(0.15, W - 0.15, 0.3, 12.25, 5.93, 'concreto', gris);
  techo(0.15, 3.85, 12.25, 17.45, 5.93, 'concreto', gris);
  techo(0.15, 8.83, 17.45, 23.0, 5.93, 'concreto', gris);
  caja(0, 0.15, 5.9, 6.2, 0.1, 23.15, 'liso', crema);
  caja(W - 0.15, W, 5.9, 6.2, 0.1, 12.4, 'liso', crema);
  caja(4.0, W - 0.15, 5.9, 6.2, 12.25, 12.4, 'liso', crema);
  caja(3.85, 4.0, 5.9, 6.2, 12.25, 17.45, 'liso', crema);
  caja(4.0, 8.83, 5.9, 6.2, 17.3, 17.45, 'liso', crema);
  caja(8.83, 8.98, 5.9, 6.2, 17.3, 23.15, 'liso', crema);
  caja(0.15, 8.83, 5.9, 6.2, 23.0, 23.15, 'liso', crema);
  // brick volume visible above the roof
  caja(3.9, 5.3, 5.9, 7.0, 7.5, 9.2, 'ladrillo', ladr);
  caja(3.8, 5.4, 7.0, 7.1, 7.4, 9.3, 'concreto', gris);

  // ---------- Upper floor of the main facade ----------
  caja(0, W, 2.85, 3.12, -0.32, 0.3, 'liso', blanco);
  caja(0, W, 5.88, 6.2, -0.3, 0.3, 'liso', blanco);
  caja(0, W, 6.2, 6.25, -0.34, 0.32, 'concreto', 0xb9b7b0);
  caja(0, 0.14, 3.12, 5.88, -0.3, 0.1, 'liso', blanco);

  const vidrios = [0x69705a, 0x939c9c, 0x8b9696, 0x8d989d, 0x858f90, 0x4a4f59];
  const paso = 1.44;
  for (let i = 0; i < 6; i++) {
    const a = 0.24 + i * paso, b = a + 1.14;
    const y0 = 3.3, y1 = 5.72;
    // projecting white surround
    caja(a, a + 0.11, y0, y1, -0.25, 0.1, 'liso', blanco);
    caja(b - 0.11, b, y0, y1, -0.25, 0.1, 'liso', blanco);
    caja(a + 0.11, b - 0.11, y0, y0 + 0.09, -0.25, 0.1, 'liso', blanco);
    caja(a + 0.11, b - 0.11, y1 - 0.09, y1, -0.25, 0.1, 'liso', blanco);
    // dark-framed glass with high transom
    ventana('frente', a + 0.11, b - 0.11, y0 + 0.09, y1 - 0.09, 0.1,
      {vidrio: vidrios[i], marco: negro, grosor: 0.06, saliente: 0.05});
    caja(a + 0.15, b - 0.15, 5.19, 5.25, 0.03, 0.1, 'metal', negro);
    // brick strip between surrounds
    if (i < 5) pano('frente', b + 0.02, b + 0.28, 3.12, 5.88, 0.085, 'ladrillo', ladr);
  }
  // joint / downpipe with the neighbour
  caja(8.78, 8.88, 3.12, 5.88, -0.2, 0.1, 'liso', 0xcfcec9);
  // floodlights under the cornice
  caja(4.2, 4.42, 5.78, 5.88, -0.29, -0.12, 'metal', negro);
  caja(7.0, 7.25, 5.76, 5.88, -0.29, -0.12, 'metal', negro);

  // ---------- Ground floor ----------
  techo(0, W, 0.1, 1.2, 0.03, 'concreto', 0x55575a);
  // left white side wall
  caja(0, 0.45, 0, 2.95, 0.1, 1.2, 'liso', blanco);

  // dark slatted garage door
  caja(0.45, 4.2, 0, 2.85, 1.0, 1.2, 'metal', 0x1d2023);
  for (let i = 0; i < 25; i++) {
    const x = 0.49 + i * 0.15;
    caja(x, x + 0.07, 0.06, 2.75, 0.94, 1.0, 'metal', 0x30343a);
  }
  caja(0.45, 4.2, 2.72, 2.85, 0.9, 1.0, 'metal', negro);
  caja(2.27, 2.35, 0, 2.72, 0.91, 1.0, 'metal', 0x15171a);

  // stone-clad projecting volume
  const sx0 = 4.2, sx1 = 6.25, sz = 0.3;
  caja(sx0, sx1, 0, 2.85, sz, 1.2, 'concreto', piedra);
  const tonos = [0xa58a74, 0x79604f, 0xb39c86, 0x8a6a58, 0x6b5a50, 0x9c8878, 0xa87d64];
  const filas = 14, alto = 2.85 / filas;
  for (let j = 0; j < filas; j++) {
    const des = (j % 2) * 0.12;
    for (let i = 0; i < 8; i++) {
      const u = sx0 + 0.02 + i * 0.25 + des;
      const v = Math.min(u + 0.21 + ((i + j) % 3) * 0.01, sx1 - 0.01);
      if (v - u > 0.04) {
        pano('frente', u, v, j * alto + 0.015, (j + 1) * alto - 0.015, sz - 0.012,
          'concreto', tonos[(i * 3 + j * 5 + (i * j) % 4) % 7]);
      }
    }
    for (let i = 0; i < 4; i++) {
      const u = sz + 0.01 + i * 0.22 + des * 0.5;
      const v = Math.min(u + 0.19, 1.19);
      pano('der', u, v, j * alto + 0.015, (j + 1) * alto - 0.015, sx1 + 0.012,
        'concreto', tonos[(i * 5 + j * 3 + 2) % 7]);
    }
  }
  // tall narrow window in the stone
  ventana('frente', 4.95, 5.37, 0.85, 2.65, sz - 0.02,
    {vidrio: 0x2c343b, marco: negro, grosor: 0.06, saliente: 0.05});

  // recessed dark entrance door
  caja(6.35, 7.75, 0, 2.7, 1.1, 1.2, 'metal', negro);
  for (let i = 0; i < 8; i++) {
    const x = 6.44 + i * 0.16;
    caja(x, x + 0.06, 0.1, 2.6, 1.05, 1.1, 'metal', 0x363a40);
  }
  caja(7.55, 7.6, 1.0, 1.35, 1.0, 1.1, 'metal', 0xb8babc);

  // white pillar and glazed bay on the right
  caja(7.8, 8.1, 0, 2.85, 0.15, 1.2, 'liso', blanco);
  ventana('frente', 8.12, 8.88, 0.05, 2.75, 1.2,
    {vidrio: 0xaab4b5, marco: 0xd9dad8, grosor: 0.06, saliente: 0.05, nx: 1, ny: 2});

  // soffit and lamps
  caja(0, W, 2.8, 2.86, 0.1, 1.2, 'liso', crema);
  caja(6.75, 7.0, 2.73, 2.81, 0.45, 0.7, 'metal', negro);
  caja(8.4, 8.65, 2.73, 2.81, 0.45, 0.7, 'metal', negro);

  // ---------- Patio facades ----------
  for (let k = 0; k < 2; k++) {
    const y = k * 2.95;
    rejilla(4.3, 8.7, y + 0.95, y + 2.4, 2, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 12.4, {vidrio: 0x66747b, marco: blanco, nx: 2});
      ventana('frente', a0, a1, y0, y1, 17.3, {vidrio: 0x66747b, marco: blanco, nx: 2});
    }, {margenX: 0.3, margenY: 0});
    ventana('der', 13.4, 16.3, y + 0.95, y + 2.4, 4.0,
      {vidrio: 0x66747b, marco: blanco, nx: 3});
  }

  // ---------- Back facade ----------
  rejilla(0.3, 8.7, 3.85, 5.35, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.15, {vidrio: 0x66747b, marco: blanco, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 0.7, 3.2, 0.9, 2.4, 23.15, {vidrio: 0x66747b, marco: blanco, nx: 3});
  ventana('fondo', 5.8, 8.3, 0.9, 2.4, 23.15, {vidrio: 0x66747b, marco: blanco, nx: 3});
  caja(4.0, 4.95, 0, 2.2, 23.1, 23.2, 'metal', 0x4b4f53);
  pano('fondo', 0, 8.98, 2.88, 3.02, 23.165, 'concreto', 0xb5b2a9);
}
