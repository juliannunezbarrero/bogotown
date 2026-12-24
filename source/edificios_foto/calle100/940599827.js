export const medidas = { ancho: 7.1, fondo: 15.3, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdad3, BLANCO2 = 0xcfcdc5, MARRON = 0x5b3d30, OSCURO = 0x3b2a23, PUERTA = 0x4a3229;
  const TEJA = [0xa5644a, 0x96573f, 0xb2735a, 0x8a5342, 0xa96c4e];
  const TEJA_CLARA = [0xb98461, 0xa8714f, 0xc49070, 0x9c6b4e, 0xb57a58];
  const TEJA_ROJA = [0xb8694f, 0xa95c45, 0xc27a60, 0xb06650, 0xbd7157];

  // Barrel tiles along a slope that rises towards the back
  function tejas(x0, x1, y0, z0, y1, z1, n, filas, h, cols) {
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', 0x5e3d30);
    const L = Math.sqrt((y1 - y0) * (y1 - y0) + (z1 - z0) * (z1 - z0));
    const ny = (z1 - z0) / L, nz = -(y1 - y0) / L;
    const w = (x1 - x0) / n;
    const px = [0.1, 0.32, 0.68, 0.9], ph = [0, 1, 1, 0];
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < filas; j++) {
        const t0 = j / filas, t1 = (j + 1) / filas;
        const c = cols[(i * 7 + j * 13 + i * j) % cols.length];
        const P = (k, t, e) => {
          const o = ph[k] * h + e;
          return [x0 + (i + px[k]) * w, y0 + (y1 - y0) * t + ny * o, z0 + (z1 - z0) * t + nz * o];
        };
        for (let k = 0; k < 3; k++) {
          cuad(P(k, t0, 0.025), P(k + 1, t0, 0.025), P(k + 1, t1, 0), P(k, t1, 0), 'liso', c);
        }
        if (j === 0) cuad(P(0, 0, 0), P(3, 0, 0), P(2, 0, 0.025), P(1, 0, 0.025), 'liso', 0x6b4435);
      }
    }
  }

  // ---------- Main two-storey volumes ----------
  caja(0, 7, 0, 5.2, 3.5, 10.1, 'concreto', BLANCO);
  caja(0, 3.8, 0, 5.2, 10.1, 13.1, 'concreto', BLANCO2);
  caja(0, 7, 0, 5.2, 13.1, 15.1, 'concreto', BLANCO2);

  // ---------- Main gable roof ----------
  tejas(0, 7, 5.1, 3.05, 6.6, 6.8, 30, 9, 0.06, TEJA);
  inclinado(0, 7, 5.2, 10.1, 6.6, 6.8, 'liso', 0x96573f);
  caja(0, 7, 6.54, 6.68, 6.7, 6.9, 'liso', 0xa5644a);
  for (const x of [0, 7]) {
    cuad([x, 5.2, 3.5], [x, 5.28, 3.5], [x, 6.6, 6.8], [x, 5.2, 10.1], 'concreto', BLANCO);
  }
  caja(0, 7, 5.0, 5.1, 3.1, 3.5, 'liso', OSCURO);
  caja(0, 7, 5.0, 5.12, 3.02, 3.12, 'metal', 0x4a3429);
  // Corrugated sheet patch near the ridge
  for (let i = 0; i < 8; i++) {
    const a = 4.55 + i * 0.17;
    inclinado(a, a + 0.17, 6.32, 5.9, 6.68, 6.8, 'liso', i % 2 ? 0x9a968a : 0x7f7b70);
  }
  // Rear roofs
  techo(0, 3.8, 10.1, 13.1, 5.21, 'concreto', 0x8d8880);
  inclinado(0, 7, 5.85, 13.1, 5.2, 15.1, 'liso', 0x96573f);
  pano('frente', 0, 7, 5.2, 5.85, 13.1, 'concreto', BLANCO2);
  for (const x of [0, 7]) {
    cuad([x, 5.2, 13.1], [x, 5.85, 13.1], [x, 5.2, 15.1], [x, 5.2, 14.1], 'concreto', BLANCO2);
  }

  // ---------- Chimneys ----------
  for (const x of [0.78, 6.33]) {
    caja(x, x + 0.6, 5.4, 6.98, 4.6, 5.2, 'concreto', 0xd3d0c8);
    caja(x - 0.03, x + 0.63, 5.6, 5.86, 4.55, 5.2, 'concreto', 0xb9b5ac);
    caja(x + 0.06, x + 0.54, 6.98, 7.06, 4.66, 5.14, 'liso', 0x3a332f);
    caja(x - 0.05, x + 0.65, 7.06, 7.12, 4.52, 5.28, 'liso', 0x8a5342);
    for (let k = 0; k < 4; k++) {
      caja(x - 0.03 + k * 0.17, x + 0.1 + k * 0.17, 7.12, 7.17, 4.5, 5.28, 'liso', TEJA[k]);
    }
  }
  // Antennas
  for (const [x, top] of [[2.15, 7.45], [5.55, 7.6]]) {
    caja(x, x + 0.03, 6.1, top, 5.9, 5.93, 'metal', 0x55565a);
    caja(x - 0.4, x + 0.43, top - 0.15, top - 0.125, 5.9, 5.925, 'metal', 0x55565a);
    for (let k = 0; k < 5; k++) {
      caja(x - 0.36 + k * 0.18, x - 0.34 + k * 0.18, top - 0.24, top - 0.05, 5.9, 5.92, 'metal', 0x55565a);
    }
  }

  // ---------- Upper floor, left bay ----------
  caja(0.68, 4.2, 2.5, 5.0, 3.25, 3.5, 'concreto', BLANCO);
  caja(0.72, 4.16, 3.54, 3.62, 3.17, 3.25, 'liso', MARRON);
  caja(0.72, 4.16, 4.9, 5.0, 3.17, 3.25, 'liso', MARRON);
  ventana('frente', 0.75, 1.2, 3.62, 4.9, 3.25, {vidrio: 0x4b4c4a, marco: MARRON, nx: 2, ny: 4, grosor: 0.05});
  ventana('frente', 1.2, 3.7, 3.62, 4.9, 3.25, {vidrio: 0x565753, marco: MARRON, nx: 3, ny: 1, grosor: 0.06});
  ventana('frente', 3.7, 4.13, 3.62, 4.9, 3.25, {vidrio: 0x4b4c4a, marco: MARRON, nx: 2, ny: 4, grosor: 0.05});
  // Brown panels under the window
  pano('frente', 0.72, 4.16, 2.88, 3.54, 3.24, 'liso', 0xe4e0d6);
  rejilla(0.75, 4.13, 2.92, 3.52, 6, 1, (a0, a1, y0, y1) => {
    caja(a0 + 0.07, a1 - 0.07, y0 + 0.08, y1 - 0.08, 3.2, 3.25, 'liso', 0x7a5140);
    caja(a0 + 0.13, a1 - 0.13, y0 + 0.02, y1 - 0.02, 3.2, 3.25, 'liso', 0x7a5140);
  }, {margenX: 0, margenY: 0});

  // ---------- Upper floor, right window ----------
  caja(4.4, 7, 4.9, 5.0, 3.42, 3.5, 'liso', MARRON);
  caja(4.4, 7, 3.55, 3.63, 3.4, 3.5, 'liso', MARRON);
  ventana('frente', 4.42, 4.86, 3.63, 4.9, 3.5, {vidrio: 0x4a4744, marco: MARRON, nx: 2, ny: 4, grosor: 0.06});
  ventana('frente', 4.86, 6.52, 3.63, 4.9, 3.5, {vidrio: 0xb4b8be, marco: MARRON, nx: 2, ny: 1, grosor: 0.06});
  ventana('frente', 6.52, 6.96, 3.63, 4.9, 3.5, {vidrio: 0x4a4744, marco: MARRON, nx: 2, ny: 4, grosor: 0.06});

  // Downpipe and floodlight
  caja(0.5, 0.58, 2.5, 5.02, 3.42, 3.5, 'metal', 0x4a3429);
  caja(0.2, 0.36, 4.78, 4.88, 3.36, 3.5, 'metal', 0x3a3a3a);

  // ---------- Garage, single storey ----------
  caja(0, 4.3, 0, 2.5, 0.68, 3.5, 'concreto', BLANCO);
  caja(0, 4.3, 2.32, 2.5, 0.5, 0.68, 'liso', OSCURO);
  caja(0, 0.1, 0, 2.32, 0.5, 0.68, 'concreto', BLANCO);
  caja(0.1, 4.25, 0.03, 2.32, 0.6, 0.68, 'liso', 0x674536);
  for (let i = 1; i < 24; i++) {
    const x = 0.1 + i * 4.15 / 24;
    pano('frente', x - 0.009, x + 0.009, 0.04, 2.3, 0.594, 'liso', 0x3d2820);
  }
  pano('frente', 0.1, 4.25, 0.98, 0.995, 0.592, 'liso', 0x4d3227);
  pano('frente', 1.42, 1.45, 0.04, 2.3, 0.59, 'liso', 0x2c1d17);
  caja(0.02, 0.08, 0.85, 1.15, 0.54, 0.6, 'metal', 0x2f2b29);
  caja(0.12, 0.2, 0.72, 1.05, 0.54, 0.6, 'metal', 0x2f2b29);
  caja(0.12, 0.19, 1.32, 1.39, 0.57, 0.6, 'metal', 0xb59a55);
  caja(0.45, 0.8, 0.87, 0.91, 0.57, 0.6, 'metal', 0x2f2b29);
  aviso('frente', 0.3, 0.72, 2.34, 2.47, 0.48, '68-04', {fondo: 0x25352e, tinta: 0xe8e8e0});
  techo(0, 4.3, 0.95, 3.5, 2.51, 'concreto', 0x8d8880);
  // Tile coping over the garage door
  caja(0, 4.2, 2.45, 2.55, 0.4, 1.2, 'liso', OSCURO);
  tejas(0, 4.2, 2.47, 0.12, 2.82, 0.85, 17, 2, 0.09, TEJA_ROJA);
  inclinado(0, 4.2, 2.82, 0.85, 2.5, 1.3, 'liso', 0xa95c45);
  for (let i = 0; i < 10; i++) {
    caja(i * 0.42, i * 0.42 + 0.41, 2.78, 2.92, 0.78, 0.96, 'liso', TEJA_ROJA[(i * 3) % 5]);
  }
  for (const x of [0, 4.2]) {
    cuad([x, 2.47, 0.12], [x, 2.82, 0.85], [x, 2.5, 1.3], [x, 2.47, 0.7], 'liso', 0x7d4a39);
  }

  // ---------- Entrance porch ----------
  caja(4.25, 4.95, 0, 2.5, 0.3, 3.5, 'concreto', BLANCO);
  caja(6.52, 7, 0, 2.5, 0.2, 3.5, 'concreto', BLANCO);
  caja(4.95, 6.52, 0, 2.5, 1.5, 3.5, 'concreto', BLANCO2);
  caja(4.95, 6.52, 0, 0.1, 0.35, 1.5, 'concreto', 0x5a4a42);
  // Wooden door
  caja(4.95, 5.84, 0.1, 2.38, 1.42, 1.5, 'liso', OSCURO);
  caja(5.01, 5.78, 0.12, 2.3, 1.38, 1.42, 'liso', PUERTA);
  for (let i = 1; i < 5; i++) {
    const x = 5.08 + i * 0.126;
    pano('frente', x - 0.007, x + 0.007, 0.3, 2.15, 1.374, 'liso', 0x2c1d17);
  }
  caja(5.08, 5.71, 0.22, 0.28, 1.35, 1.38, 'liso', 0x5a3e33);
  caja(5.08, 5.71, 2.15, 2.21, 1.35, 1.38, 'liso', 0x5a3e33);
  caja(5.67, 5.73, 1.05, 1.2, 1.33, 1.38, 'metal', 0xa08a55);
  caja(5.62, 5.71, 1.45, 1.6, 1.36, 1.38, 'liso', 0xd8d5cb);
  // Glazed side panel
  caja(5.84, 6.52, 0.1, 0.45, 1.42, 1.5, 'liso', MARRON);
  ventana('frente', 5.86, 6.5, 0.45, 2.38, 1.46, {vidrio: 0x8c9490, marco: MARRON, nx: 3, ny: 5, grosor: 0.06});
  // Porch lamp and narrow slot on the inner wall
  caja(5.72, 5.84, 2.08, 2.28, 1.26, 1.42, 'metal', 0x26221f);
  pano('izq', 0.75, 0.95, 1.5, 2.2, 6.515, 'liso', 0x2f2521);
  // Timber beam, joists and number
  caja(4.2, 7, 2.42, 2.58, 0.1, 0.32, 'liso', MARRON);
  caja(4.2, 7, 2.5, 2.6, 0.1, 3.5, 'liso', 0x6b4a3b);
  for (let i = 0; i < 5; i++) {
    caja(4.4 + i * 0.58, 4.52 + i * 0.58, 2.48, 2.58, -0.05, 0.12, 'liso', OSCURO);
  }
  aviso('frente', 5.72, 6.12, 2.43, 2.57, 0.08, '68A 60', {fondo: 0x25352e, tinta: 0xe8e8e0});
  // Large tiled porch roof
  tejas(4.2, 7, 2.6, -0.12, 3.42, 3.2, 12, 8, 0.1, TEJA_CLARA);
  pano('frente', 4.2, 7, 2.55, 2.62, -0.04, 'concreto', 0xb5aea2);
  caja(4.2, 7, 2.55, 2.61, -0.04, 0.15, 'concreto', 0xb5aea2);
  for (const x of [4.2, 7]) {
    cuad([x, 2.6, -0.1], [x, 3.42, 3.2], [x, 3.42, 3.5], [x, 2.6, 3.5], 'concreto', BLANCO);
  }
  techo(4.2, 7, 3.2, 3.5, 3.42, 'liso', 0x96573f);
  for (let i = 0; i < 7; i++) {
    caja(4.2 + i * 0.4, 4.59 + i * 0.4, 3.38, 3.52, 3.1, 3.3, 'liso', TEJA_CLARA[(i * 2) % 5]);
  }

  // ---------- Rear and patio ----------
  for (const y of [0.9, 3.5]) {
    ventana('fondo', 0.7, 2.6, y, y + 1.25, 15.1, {vidrio: 0x59605f, marco: MARRON, nx: 3, ny: 1});
    ventana('fondo', 4.3, 6.2, y, y + 1.25, 15.1, {vidrio: 0x59605f, marco: MARRON, nx: 3, ny: 1});
    ventana('fondo', 4.5, 6.3, y, y + 1.25, 10.1, {vidrio: 0x59605f, marco: MARRON, nx: 2, ny: 1});
    ventana('der', 11, 12.2, y, y + 1.25, 3.8, {vidrio: 0x59605f, marco: MARRON, nx: 2, ny: 1, saliente: 0.04});
  }
  caja(2.95, 3.8, 0, 2.1, 15.1, 15.15, 'liso', PUERTA);
}
