export const medidas = { ancho: 13.4, fondo: 23.7, alto: 21.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xb9ad98, CREMA2 = 0xcabfaa, LAD = 0xa4553a, NEGRO = 0x1d1c1d;
  const VID = 0x46525a, MARCO = 0x2a2826, BLANCO = 0xdedbd3, GRIS = 0x8f8b84;
  const X = 13.4, ZB = 23.5;

  // box with a visible underside
  const losa = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  // ---------- Main volumes ----------
  caja(0, X, 0, 5.7, 2.6, ZB, 'concreto', CREMA);
  losa(0, X, 5.6, 14.6, 2.0, ZB, 'concreto', CREMA);
  // central recessed brick wall
  pano('frente', 3.8, 9.2, 5.6, 14.6, 1.98, 'ladrillo', LAD);
  caja(3.8, 9.2, 14.6, 14.85, 1.95, 2.3, 'concreto', CREMA2);

  // ---------- Projecting slabs / balcony bands ----------
  const bandas = [[5.75, 6.5], [8.4, 9.25], [11.2, 12.05], [13.8, 14.6]];
  for (const [a, b] of bandas) {
    losa(0, 5.2, a, b, 0, 2.05, 'concreto', CREMA2);
    losa(8.4, X, a, b, 0.1, 2.05, 'concreto', CREMA2);
    pano('frente', 0, 5.2, a, a + 0.08, -0.01, 'liso', 0x8d8371);
    pano('frente', 8.4, X, a, a + 0.08, 0.09, 'liso', 0x8d8371);
  }

  // ---------- Upper floors ----------
  const pisos = [[6.5, 8.4], [9.25, 11.2], [12.05, 13.8]];
  pisos.forEach(([a, b], i) => {
    // left bay
    if (i < 2) {
      caja(0, 3.8, a, b, 0.6, 2.05, 'concreto', CREMA);
      ventana('frente', 0.25, 3.75, a + 0.03, b - 0.03, 0.6, {vidrio: i ? 0xb9bcb9 : 0x8d8a83, marco: MARCO, nx: 4, ny: 1});
      ventana('der', 0.68, 1.9, a + 0.03, b - 0.03, 3.8, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
      // pale curtains with folds, seen just behind the glazing
      for (let k = 0; k < 9; k++) {
        const x = 0.95 + k * 0.23;
        pano('frente', x, x + 0.05, a + 0.12, b - 0.12, 0.575, 'liso', i ? 0xd3d2cc : 0xaaa59b);
      }
    } else {
      // open balcony on the third residential level
      caja(0, 0.2, a, b, 0.3, 2.05, 'concreto', CREMA);
      ventana('frente', 0.3, 3.7, a + 0.03, b - 0.05, 2.0, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
      baranda('frente', 0.05, 5.15, a, 0.1, {alto: 0.8, color: 0x77746f, cada: 0.3});
      baranda('der', 0.1, 1.95, a, 5.12, {alto: 0.8, color: 0x77746f, cada: 0.3});
    }
    // right bay
    caja(9.2, X, a, b, 0.7, 2.05, 'concreto', CREMA);
    ventana('frente', 9.25, 12.3, a + 0.03, b - 0.03, 0.7, {vidrio: 0x37424a, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 12.3, 13.15, a + 0.03, b - 0.03, 0.7, {vidrio: 0x37424a, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 0.78, 1.9, a + 0.03, b - 0.03, 9.2, {vidrio: 0x37424a, marco: MARCO});
    pano('frente', 9.3, 13.1, a + 0.32, a + 0.37, 0.62, 'metal', MARCO);

    // small windows between concrete fins on the brick
    const w0 = 4.6, w1 = 8.2, y0 = b - 0.72, y1 = b - 0.12, n = 7, s = (w1 - w0) / n;
    losa(w0 - 0.06, w1 + 0.06, y0 - 0.1, y0, 1.72, 2.02, 'concreto', 0x8b7f70);
    for (let k = 0; k <= n; k++) {
      const x = w0 + k * s;
      losa(x - 0.06, x + 0.06, y0, y1, 1.75, 2.02, 'concreto', 0x9a8d7c);
      if (k < n) ventana('frente', x + 0.06, x + s - 0.06, y0, y1, 1.97, {vidrio: 0x2b3135, marco: MARCO, grosor: 0.04, saliente: 0.03});
    }
  });

  // ---------- Stair to the raised shop (left) ----------
  const N = 16, zi = -1.4, zf = 1.8, H = 3.2;
  for (let k = 0; k < N; k++) {
    const z0 = zi + k * (zf - zi) / N;
    const z1 = zi + (k + 1) * (zf - zi) / N;
    caja(0.2, 2.7, 0, (k + 1) * H / N, z0, z1 + 0.01, 'concreto', k % 2 ? 0xb5afa4 : 0xbdb7ac);
  }
  caja(0, 2.95, 0, H, zf, 2.65, 'concreto', 0xb5afa4);
  const murete = (x0, x1) => {
    const a = 0.75, t = H + 0.85;
    for (const x of [x0, x1]) {
      cuad([x, 0, zi], [x, 0, zf], [x, t, zf], [x, a, zi], 'ladrillo', 0x8a4a38);
    }
    cuad([x0, 0, zi], [x1, 0, zi], [x1, a, zi], [x0, a, zi], 'concreto', CREMA2);
    cuad([x0, 0, zf], [x1, 0, zf], [x1, t, zf], [x0, t, zf], 'concreto', CREMA2);
    inclinado(x0, x1, a, zi, t, zf, 'concreto', 0xd6cfc0);
    // pale coping on both sides
    for (const x of [x0 - (x0 > 0 ? 0.01 : 0), x1 + 0.01]) {
      cuad([x, a - 0.22, zi], [x, t - 0.22, zf], [x, t, zf], [x, a, zi], 'concreto', 0xd6cfc0);
    }
  };
  murete(0, 0.2);
  murete(2.7, 2.95);

  // ---------- Claro shop, raised level ----------
  pano('frente', 0, 6.85, 3.2, 5.6, 2.58, 'liso', BLANCO);
  ventana('frente', 0.25, 0.95, 3.25, 5.4, 2.57, {vidrio: 0x6d7879, marco: BLANCO, nx: 2, ny: 4});
  ventana('frente', 1.05, 2.45, 3.25, 5.4, 2.57, {vidrio: 0x7d8686, marco: BLANCO, nx: 1, ny: 1});
  pano('frente', 1.25, 2.25, 3.6, 4.9, 2.49, 'liso', 0xc8322f);
  pano('frente', 1.4, 2.1, 3.8, 4.4, 2.48, 'liso', 0xe9ded8);
  ventana('frente', 2.6, 3.5, 3.25, 5.4, 2.57, {vidrio: 0x3f484b, marco: 0x8c2a28, nx: 1, ny: 1});
  ventana('frente', 3.65, 6.7, 3.25, 5.4, 2.57, {vidrio: 0x6d7879, marco: BLANCO, nx: 4, ny: 2});
  pano('frente', 4.4, 5.1, 3.9, 4.9, 2.49, 'liso', 0xc8322f);
  caja(0, 5.15, 5.72, 6.38, -0.12, 0.02, 'liso', 0xb9242b);
  aviso('frente', 0.05, 1.7, 5.75, 6.35, -0.14, 'Claro', {fondo: 0xb9242b, tinta: 0xffffff});
  aviso('frente', 3.3, 5.1, 5.8, 6.3, -0.14, 'Centro de Ventas', {fondo: 0xb9242b, tinta: 0xffffff});

  // ---------- Drugstore, street level ----------
  losa(2.95, 6.9, 2.65, 3.25, 0.5, 2.65, 'concreto', 0x9b9488);
  caja(3.1, 6.85, 2.65, 3.7, 0.36, 0.52, 'liso', 0x23877f);
  aviso('frente', 3.12, 4.55, 2.68, 3.67, 0.34, 'Cafam', {fondo: 0x1c5fae, tinta: 0xffffff});
  aviso('frente', 4.55, 6.83, 2.68, 3.67, 0.34, 'Droguería', {fondo: 0x23877f, tinta: 0xc9f0e6});
  ventana('frente', 3.05, 6.65, 0.1, 2.6, 2.6, {vidrio: 0x46606a, marco: 0x6d7778, nx: 6, ny: 3});
  caja(6.68, 6.9, 0, 2.7, 0.6, 2.65, 'concreto', 0xa39b8e);

  // ---------- Bar with black awning ----------
  losa(6.9, 13.0, 2.65, 5.76, 0.4, 2.65, 'liso', NEGRO);
  pano('frente', 6.9, 13.0, 2.65, 3.05, 0.38, 'liso', 0x563029);
  rejilla(7.0, 12.9, 3.2, 4.5, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0.4, {vidrio: 0x23292d, marco: 0x111111, nx: 2, ny: 1});
  }, {margenX: 0.05, margenY: 0.02});
  for (let k = 0; k < 3; k++) {
    const x = 7.6 + k * 1.8;
    aviso('frente', x, x + 1.2, 3.5, 3.9, 0.31, 'Classic', {fondo: 0x151515, tinta: 0xe8e4da});
  }
  const ay0 = 4.55, az0 = -0.9, ay1 = 5.74, az1 = 0.42;
  cuad([6.9, ay0, az0], [13.1, ay0, az0], [13.1, ay1, az1], [6.9, ay1, az1], 'liso', 0x252426);
  cuad([6.9, ay0 - 0.25, az0], [13.1, ay0 - 0.25, az0], [13.1, ay0, az0], [6.9, ay0, az0], 'liso', 0x171618);
  for (const x of [6.9, 13.1]) {
    cuad([x, ay0 - 0.25, az0], [x, ay0 - 0.25, az1], [x, ay1, az1], [x, ay0, az0], 'liso', 0x1b1a1c);
  }
  for (let k = 1; k < 8; k++) {
    const x = 6.9 + k * 0.775;
    cuad([x - 0.02, ay0 + 0.02, az0], [x + 0.02, ay0 + 0.02, az0], [x + 0.02, ay1 + 0.02, az1], [x - 0.02, ay1 + 0.02, az1], 'liso', 0x3b393b);
  }

  // street level under the bar: display, door and garage gate
  ventana('frente', 7.0, 8.4, 0.15, 2.55, 2.6, {vidrio: 0x9fb0a8, marco: 0xb7b7b0, nx: 2, ny: 1});
  caja(8.45, 8.65, 0, 2.7, 0.8, 2.65, 'concreto', 0xa39b8e);
  pano('frente', 8.65, 10.1, 0, 2.6, 2.57, 'liso', 0x171719);
  pano('frente', 8.85, 9.9, 0, 2.25, 2.55, 'metal', 0x29292c);
  caja(10.1, 10.3, 0, 2.7, 0.8, 2.65, 'concreto', 0x8f877b);
  pano('frente', 10.3, 12.95, 0, 2.65, 2.57, 'liso', 0x141416);
  for (let k = 0; k <= 16; k++) {
    const x = 10.35 + k * 0.155;
    caja(x, x + 0.045, 0, 2.6, 2.5, 2.58, 'metal', 0x303033);
  }
  for (const y of [0.1, 1.25, 2.45]) caja(10.3, 12.95, y, y + 0.08, 2.47, 2.58, 'metal', 0x303033);
  aviso('frente', 11.3, 11.8, 1.75, 2.2, 2.44, 'P', {fondo: 0xd9d5cc, tinta: 0xb02522});
  // right pier
  caja(12.95, X, 0, 5.76, 0.3, 2.65, 'concreto', 0x9d9080);

  // ---------- Setback top floor ----------
  techo(0, X, 2, ZB, 14.62, 'concreto', GRIS);
  caja(0, X, 14.6, 17.1, 3.6, 19.5, 'concreto', CREMA2);
  caja(0, X, 17.1, 17.35, 3.3, 19.6, 'concreto', 0xd0c8b8);
  cuad([0, 17.1, 3.3], [X, 17.1, 3.3], [X, 17.1, 3.6], [0, 17.1, 3.6], 'concreto', CREMA);
  techo(0.2, X - 0.2, 3.5, 19.4, 17.37, 'concreto', 0x85817a);
  ventana('frente', 0.4, 4.6, 14.75, 16.8, 3.6, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  pano('frente', 5.0, 8.6, 14.6, 17.1, 3.58, 'ladrillo', LAD);
  ventana('frente', 5.6, 8.0, 15.9, 16.7, 3.57, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 9.0, 13.0, 14.75, 16.8, 3.6, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  baranda('frente', 0.05, 5.15, 14.6, 0.1, {alto: 0.8, color: 0x77746f, cada: 0.3});
  baranda('frente', 8.45, 13.35, 14.6, 0.2, {alto: 0.8, color: 0x77746f, cada: 0.3});

  // roof service volume
  caja(8.4, 13.2, 17.3, 19.2, 6.5, 12.5, 'concreto', 0xaaa294);
  caja(8.3, 13.3, 19.2, 19.4, 6.4, 12.6, 'concreto', 0xc4bcad);
  ventana('frente', 8.8, 12.8, 17.6, 19.0, 6.5, {vidrio: 0x7d8d94, marco: BLANCO, nx: 4, ny: 1});
  ventana('der', 7.2, 9.4, 17.7, 18.9, 13.2, {vidrio: 0x7d8d94, marco: BLANCO, nx: 2, ny: 1});
  // antennas
  const ant = [[8.8, 7.0, 21.0], [9.6, 7.6, 20.7], [10.4, 7.0, 21.4], [11.1, 7.8, 21.1], [12.7, 7.0, 21.2], [12.7, 11.8, 21.0]];
  ant.forEach(([x, z, y], i) => {
    caja(x - 0.04, x + 0.04, 19.4, y - 0.1, z - 0.04, z + 0.04, 'metal', 0xb8babb);
    const w = i % 2 ? 0.1 : 0.17;
    losa(x - w, x + w, y - 1.35, y, z - 0.14, z - 0.03, 'liso', 0xe4e4e0);
  });
  caja(2.5, 5.0, 17.3, 18.5, 12, 14.5, 'concreto', 0x9c968b);

  // ---------- Party walls ----------
  for (const [cara, p] of [['izq', -0.0], ['der', X]]) {
    for (const [a] of bandas) {
      const q = cara === 'izq' ? p - 0.01 : p - 0.0;
      if (cara === 'izq') pano(cara, 2.1, ZB, a, a + 0.3, Math.max(q, -0.01), 'concreto', 0xa1978a);
    }
    for (let k = 0; k < 3; k++) {
      ventana(cara, 5.2 + k * 4.6, 6.6 + k * 4.6, 15.3, 16.5, p, {vidrio: VID, marco: MARCO, saliente: 0.02, nx: 2, ny: 1});
    }
  }

  // ---------- Back ----------
  for (const [a, b] of [[0.3, 2.6], [3.2, 5.6], ...pisos]) {
    rejilla(0.5, 12.9, a, b, 4, 1, (x0, x1, y0, y1) => {
      ventana('fondo', x0, x1, y0 + 0.45, y1 - 0.1, ZB, {vidrio: VID, marco: 0x6b6862, nx: 3, ny: 1});
    }, {margenX: 0.45, margenY: 0});
  }
  for (const [a] of bandas) pano('fondo', 0, X, a, a + 0.35, ZB + 0.02, 'concreto', CREMA2);
  rejilla(0.5, 12.9, 15.0, 16.8, 4, 1, (x0, x1, y0, y1) => {
    ventana('fondo', x0, x1, y0, y1, 19.5, {vidrio: VID, marco: 0x6b6862, nx: 3, ny: 1});
  }, {margenX: 0.45, margenY: 0});
  baranda('fondo', 0.05, 13.35, 14.6, ZB - 0.1, {alto: 0.95, color: 0x77746f, cada: 0.4});
}
