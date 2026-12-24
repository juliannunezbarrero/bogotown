export const medidas = { ancho: 12, fondo: 20.2, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6dade, MURO = 0xccd2da, GRIS = 0x7d7f80, MARCO = 0x4b302d;
  const NEGRO = 0x1f1f24, CREMA = 0xd9d6cc, CORTINA = 0xc3c9cb, ALERO = 0x98a4af, REBORDE = 0xaab4bf;
  const F = 7.1;   // main house facade plane
  const R = 7.25;  // recessed plane of the upper windows

  // ---------- HOUSE MASSING ----------
  caja(0, 12, 0, 3.05, F, 16, 'concreto', BLANCO);
  caja(0, 12, 3.05, 6.1, R, 16, 'concreto', BLANCO);
  // front skin of the upper storey, leaving the window recesses open
  const vanos = [[0.95, 5.65], [5.87, 8.25], [8.47, 11.0]];
  const vy0 = 4.02, vy1 = 5.68;
  caja(0, 12, 3.05, vy0, F, R, 'concreto', BLANCO);
  caja(0, 12, vy1, 6.1, F, R, 'concreto', BLANCO);
  let previo = 0;
  for (const [a, b] of vanos) {
    caja(previo, a, vy0, vy1, F, R, 'concreto', BLANCO);
    previo = b;
  }
  caja(previo, 12, vy0, vy1, F, R, 'concreto', BLANCO);

  // ---------- UPPER WINDOWS ----------
  function persianas(a, b) {
    const n = 3, paso = (b - a) / n;
    pano('frente', a, b, vy0 + 0.05, 5.18, R - 0.01, 'liso', 0x2c2222);
    for (let i = 0; i < n; i++) {
      caja(a + i * paso + 0.02, a + (i + 1) * paso - 0.04, vy0 + 0.05, 5.18, R - 0.09, R, 'liso', 0x5b3833);
    }
  }
  function ventanal(a, b, hojas, lamas) {
    // narrow glass strip on top, cream beam, large panes with blinds
    ventana('frente', a + 0.03, b - 0.03, 5.38, vy1 - 0.02, R, {vidrio: 0x59636b, marco: MARCO, grosor: 0.06, nx: hojas * 2});
    caja(a + 0.03, b - 0.03, 5.18, 5.38, R - 0.11, R, 'liso', CREMA);
    for (const [c, d] of lamas) persianas(c, d);
    for (let i = 0; i < lamas.length - 1; i++) {
      ventana('frente', lamas[i][1], lamas[i + 1][0], vy0 + 0.05, 5.18, R, {vidrio: CORTINA, marco: MARCO, grosor: 0.06, nx: 2});
    }
    caja(a - 0.05, b + 0.05, vy0 - 0.07, vy0 + 0.03, F - 0.07, R, 'liso', REBORDE);
  }
  ventanal(0.95, 5.65, 2, [[0.98, 1.4], [3.1, 3.45], [5.2, 5.62]]);
  ventanal(5.87, 8.25, 1, [[5.9, 6.3], [7.8, 8.22]]);
  ventanal(8.47, 11.0, 1, [[8.5, 8.9], [10.53, 10.97]]);
  // horizontal blind lines in the middle window
  for (let i = 0; i < 6; i++) {
    pano('frente', 6.37, 7.73, 4.28 + i * 0.14, 4.295 + i * 0.14, R - 0.03, 'liso', 0x9ba2a5);
  }

  // ---------- RIBBED METAL FASCIA AND ROOF ----------
  caja(0, 12, 5.74, 6.13, 6.86, F, 'metal', ALERO);
  cuad([0, 5.74, 6.86], [12, 5.74, 6.86], [12, 5.74, F], [0, 5.74, F], 'liso', 0x838c94);
  for (let i = 0; i < 48; i++) {
    const x = 0.08 + i * 0.25;
    caja(x, x + 0.07, 5.74, 6.13, 6.83, 6.86, 'metal', 0x84909c);
  }
  caja(0, 12, 6.13, 6.2, 6.81, 7.3, 'liso', 0x686b6d);
  caja(0, 0.15, 6.1, 6.2, 7.3, 16, 'concreto', 0x9a9c9c);
  caja(11.85, 12, 6.1, 6.2, 7.3, 16, 'concreto', 0x9a9c9c);
  caja(0.15, 11.85, 6.1, 6.2, 15.85, 16, 'concreto', 0x9a9c9c);
  techo(0.15, 11.85, 7.3, 15.85, 6.12, 'concreto', 0x8f9192);

  // cylindrical water tank on its plinth
  caja(3.15, 4.35, 6.1, 6.45, 8.4, 9.6, 'concreto', 0x77746f);
  const tx = 3.7, tz = 9, tr = 0.45, N = 12;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const ax = tx + tr * Math.cos(a), az = tz + tr * Math.sin(a);
    const bx = tx + tr * Math.cos(b), bz = tz + tr * Math.sin(b);
    cuad([ax, 6.45, az], [bx, 6.45, bz], [bx, 7.35, bz], [ax, 7.35, az], 'concreto', 0x85857f);
    cuad([ax, 7.35, az], [bx, 7.35, bz], [tx, 7.38, tz], [tx, 7.38, tz], 'concreto', 0x6f706c);
  }
  // satellite dish
  caja(1.97, 2.03, 6.1, 6.75, 8.0, 8.06, 'metal', 0x55585b);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, r = 0.36;
    cuad([2, 6.72, 8.0], [2, 6.72, 8.0],
      [2 + r * Math.cos(a), 6.72 + r * 0.9 * Math.sin(a), 7.88 + 0.12 * Math.sin(a)],
      [2 + r * Math.cos(b), 6.72 + r * 0.9 * Math.sin(b), 7.88 + 0.12 * Math.sin(b)], 'liso', 0x4e5358);
  }
  // small chimney and vent pipe
  caja(10.0, 10.5, 6.1, 6.55, 8.2, 8.7, 'concreto', 0x6a6663);
  caja(9.93, 10.57, 6.55, 6.65, 8.13, 8.77, 'concreto', 0x4e4c4b);
  caja(7.2, 7.26, 6.1, 6.65, 8, 8.06, 'metal', 0x55585b);
  // downpipe
  caja(11.86, 11.94, 0, 5.74, F - 0.08, F, 'liso', 0xb9bec3);

  // ---------- GROUND FLOOR OF THE HOUSE ----------
  function rejaBlanca(a, b, y0, y1) {
    for (let x = a + 0.08; x < b - 0.04; x += 0.16) {
      caja(x, x + 0.025, y0, y1, F - 0.11, F - 0.08, 'metal', 0xe3e5e6);
    }
    for (const y of [y0, (y0 + y1) / 2, y1 - 0.03]) {
      caja(a, b, y, y + 0.03, F - 0.12, F, 'metal', 0xe3e5e6);
    }
  }
  ventana('frente', 0.7, 2.7, 0.95, 2.45, F, {vidrio: 0x4c565d, marco: MARCO, nx: 3});
  rejaBlanca(0.7, 2.7, 0.95, 2.45);
  caja(3.5, 4.6, 0, 2.35, F - 0.05, F, 'liso', MARCO);
  caja(3.6, 4.5, 0.05, 2.25, F - 0.08, F - 0.05, 'liso', 0x69443a);
  ventana('frente', 4.65, 5.1, 0.1, 2.35, F, {vidrio: 0x55616a, marco: MARCO, ny: 3});
  ventana('frente', 5.8, 7.8, 0.6, 2.45, F, {vidrio: 0x4c565d, marco: MARCO, nx: 3});
  rejaBlanca(5.8, 7.8, 0.6, 2.45);
  ventana('frente', 8.6, 11.2, 0.6, 2.45, F, {vidrio: 0x4c565d, marco: MARCO, nx: 4});
  rejaBlanca(8.6, 11.2, 0.6, 2.45);

  // ---------- STREET WALL ----------
  const H = 2.8, D = 2.45, T = 0.2;
  caja(0, 0.1, 0, D, 0, T, 'concreto', MURO);
  caja(2.15, 2.4, 0, D, 0, T, 'concreto', MURO);
  caja(3.5, 4.15, 0, D, 0, T, 'concreto', MURO);
  caja(4.15, 5.4, 0, 0.95, 0, T, 'concreto', MURO);
  caja(5.4, 6.25, 0, D, 0, T, 'concreto', MURO);
  caja(6.25, 7.55, 0, 0.95, 0, T, 'concreto', MURO);
  caja(7.55, 8, 0, D, 0, T, 'concreto', MURO);
  caja(0, 8, D, H, 0, T, 'concreto', MURO);
  cuad([0, D, 0], [8, D, 0], [8, D, T], [0, D, T], 'concreto', 0xaab1ba);
  caja(0, 8, H, H + 0.07, -0.05, T + 0.05, 'concreto', GRIS);
  // damp stains at the foot of the wall
  for (let i = 0; i < 15; i++) {
    const x = 3.5 + i * 0.3;
    pano('frente', x, x + 0.3, 0, 0.13 + 0.09 * ((i * 7) % 4) / 3, -0.008, 'concreto', 0x9a9d9f);
  }

  // dark steel bars in every opening
  function reja(a, b, y0, y1, paso, travesanos) {
    const n = Math.round((b - a) / paso);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.045) * i / n;
      caja(x, x + 0.045, y0, y1, 0.08, 0.12, 'metal', NEGRO);
    }
    for (const [y, h] of travesanos) caja(a, b, y, y + h, 0.07, 0.13, 'metal', NEGRO);
  }
  reja(0.1, 2.15, 0.04, D, 0.115, [[0.04, 0.09], [1.2, 0.1], [2.36, 0.09]]);
  reja(2.4, 3.5, 0.04, D, 0.11, [[0.04, 0.09], [1.2, 0.1], [2.36, 0.09]]);
  caja(2.4, 2.48, 0, D, 0.05, 0.15, 'metal', NEGRO);
  caja(3.42, 3.5, 0, D, 0.05, 0.15, 'metal', NEGRO);
  caja(2.48, 2.62, 1.05, 1.4, 0.05, 0.14, 'metal', NEGRO);
  for (const [a, b] of [[4.15, 5.4], [6.25, 7.55]]) {
    reja(a, b, 0.95, D, 0.125, [[1.33, 0.12], [1.95, 0.12]]);
    caja(a - 0.07, a, 0.88, D + 0.05, -0.035, 0, 'liso', REBORDE);
    caja(b, b + 0.07, 0.88, D + 0.05, -0.035, 0, 'liso', REBORDE);
    caja(a, b, D, D + 0.05, -0.035, 0, 'liso', REBORDE);
    caja(a - 0.07, b + 0.07, 0.88, 0.95, -0.05, 0, 'liso', REBORDE);
  }
  // pale trim around gate and door
  for (const x of [2.15, 2.34, 3.5]) caja(x, x + 0.06, 0, D, -0.03, 0, 'liso', REBORDE);
  caja(0, 3.56, D, D + 0.05, -0.03, 0, 'liso', REBORDE);
  aviso('frente', 2.83, 3.07, 2.58, 2.7, -0.015, '45-03', {fondo: 0x2f4a48, tinta: 0xe8ece8});

  // razor wire coil and its posts
  const cy = H + 0.07 + 0.17, rr = 0.18, seg = 10, vueltas = 30;
  let ant = null;
  for (let i = 0; i <= seg * vueltas; i++) {
    const t = i * 2 * Math.PI / seg;
    const p = [0.06 + 7.85 * i / (seg * vueltas), cy + rr * Math.sin(t), 0.1 + rr * 0.8 * Math.cos(t)];
    if (ant) cuad(ant, p, [p[0] + 0.018, p[1], p[2]], [ant[0] + 0.018, ant[1], ant[2]], 'metal', 0xa9adb0);
    ant = p;
  }
  for (const x of [0.05, 2.7, 5.3, 7.92]) {
    caja(x, x + 0.03, H, H + 0.48, 0.09, 0.12, 'metal', 0x55585b);
  }

  // ---------- FRONT YARD ----------
  caja(0, 4.2, 0, 0.05, T, F, 'concreto', 0x99958d);
  caja(4.2, 8, 0, 0.05, T, F, 'liso', 0x66724a);
  caja(5.3, 6.0, 0.05, 0.08, T, F, 'concreto', 0xa7a39b);
  caja(0, 0.15, 0, 2.7, T, F, 'concreto', MURO);
  caja(7.85, 8, 0, 2.3, T, F, 'concreto', MURO);
  caja(7.82, 8, 2.3, 2.36, T, F, 'concreto', GRIS);

  // white carport roof with an oblique right edge
  const yA = 2.9, yB = 3.3;
  cuad([0, yA, 0.22], [4.5, yA, 0.22], [7.3, yB, F], [0, yB, F], 'metal', 0xdfe3e6);
  cuad([4.5, yA, 0.22], [7.3, yB, F], [7.3, yB - 0.2, F], [4.5, yA - 0.15, 0.22], 'liso', 0x3b3a3d);
  cuad([0, yA, 0.22], [4.5, yA, 0.22], [4.5, yA - 0.15, 0.22], [0, yA - 0.15, 0.22], 'metal', 0xb8bdc1);
  // corrugation lines fanning along the sheets
  for (let i = 1; i < 24; i++) {
    const a = 4.5 * i / 24, b = 7.3 * i / 24;
    cuad([a, yA + 0.012, 0.22], [a + 0.025, yA + 0.012, 0.22], [b + 0.025, yB + 0.012, F], [b, yB + 0.012, F], 'metal', 0xb5bbc0);
  }
  // cross beams and posts carrying the carport
  for (const z of [2.4, 4.7]) {
    const k = (z - 0.22) / (F - 0.22), y = yA + (yB - yA) * k, xb = 4.5 + 2.8 * k;
    caja(0.1, xb - 0.05, y - 0.13, y - 0.01, z, z + 0.08, 'metal', 0x4a4a4d);
    caja(xb - 0.18, xb - 0.08, 0, y - 0.02, z, z + 0.1, 'metal', 0xd5d8da);
  }

  // ---------- BACK: LOW SERVICE WING, PATIO AND WINDOWS ----------
  caja(0, 5, 0, 2.8, 16, 19.8, 'concreto', 0xc9ccce);
  caja(0, 5, 2.8, 2.9, 16, 19.85, 'concreto', 0x909393);
  caja(5, 12, 0, 0.05, 16, 19.8, 'concreto', 0x99958d);
  caja(0, 12, 0, 2.6, 19.8, 19.98, 'concreto', 0xbfc2c3);
  caja(11.85, 12, 0, 2.6, 16, 19.8, 'concreto', 0xbfc2c3);
  ventana('fondo', 0.9, 3.3, 4.1, 5.5, 16, {vidrio: 0x66727a, marco: MARCO, nx: 3});
  ventana('fondo', 4.6, 5.6, 4.6, 5.5, 16, {vidrio: 0x8a969c, marco: MARCO, nx: 2});
  ventana('fondo', 7.0, 10.6, 4.1, 5.5, 16, {vidrio: 0x66727a, marco: MARCO, nx: 4});
  ventana('fondo', 8.6, 11.2, 0.9, 2.4, 16, {vidrio: 0x55616a, marco: MARCO, nx: 3});
  ventana('fondo', 6.0, 7.6, 0.08, 2.4, 16, {vidrio: 0x55616a, marco: MARCO, nx: 2});
  ventana('der', 17, 18.8, 1.0, 2.2, 5, {vidrio: 0x66727a, marco: MARCO, nx: 2});
}
