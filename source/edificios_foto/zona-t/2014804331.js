export const medidas = { ancho: 95.6, fondo: 59.8, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xc4ae8a, PIEDRA2 = 0xb39c78, NEGRA = 0x34373c, BLANCO = 0xd9dadb, GRIS = 0xb4b6b6;
  const VID = 0x55636b, VIDC = 0x8fa3a3, MARCO = 0xc3c7c9, OSC = 0x1d1f22, VERDE = 0x4d6b2c, LADR = 0xb0694a;
  const s = (cara) => (cara === 'frente' || cara === 'izq') ? -1 : 1;

  // box with a visible underside
  const vuelo = (x0, x1, y0, y1, z0, z1, mat, col, bajo) => {
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    const y = y0 - 0.01;
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', bajo === undefined ? col : bajo);
  };
  // glazing strip with a lighter transom row
  const vitral = (cara, a0, a1, y0, y1, p, n, corte) => {
    ventana(cara, a0, a1, y0, corte, p, { vidrio: VID, marco: MARCO, nx: n, ny: 1 });
    ventana(cara, a0, a1, corte, y1, p, { vidrio: VIDC, marco: MARCO, nx: n, ny: 1 });
  };
  // irregular stone slabs
  const losas = (cara, a0, a1, y0, y1, p, nx, ny, cols) => {
    rejilla(a0, a1, y0, y1, nx, ny, (b0, b1, c0, c1, i, j) => {
      const k = (i * 7 + j * 5 + i * j * 3) % 6;
      if (k < cols.length) pano(cara, b0, b1, c0, c1, p + s(cara) * 0.015, 'liso', cols[k]);
    }, { margenX: 0.015, margenY: 0.015 });
  };
  const TN = [0x2b2e33, 0x3f4349, 0x393c42], TP = [0xb89d74, 0xcdb996, 0xbda681];
  const louver = (cara, a0, a1, y0, y1, p, n) => {
    pano(cara, a0, a1, y0, y1, p + s(cara) * 0.02, 'liso', 0x4a4b4b);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) pano(cara, a0, a1, y0 + i * h, y0 + (i + 0.55) * h, p + s(cara) * 0.05, 'metal', 0xb9bab6);
  };
  const disco = (cx, cy, r, z, mat, col) => {
    const q = [];
    for (let i = 0; i < 8; i++) {
      const t = Math.PI * (i + 0.5) / 4;
      q.push([cx + r * Math.cos(t), cy + r * Math.sin(t), z]);
    }
    cuad(q[0], q[1], q[2], q[3], mat, col);
    cuad(q[0], q[3], q[4], q[7], mat, col);
    cuad(q[4], q[5], q[6], q[7], mat, col);
  };
  const logo = (cx, cy, paso, z) => {
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
      const d = Math.abs(i) + Math.abs(j);
      if (d <= 2) disco(cx + i * paso, cy + j * paso, paso * 0.46, z, 'liso', d === 0 ? 0xe4e6e6 : ((i + j) % 2 ? 0x8f9496 : 0xb0b4b5));
    }
  };

  // ───────── MAIN MASSES ─────────
  caja(24.4, 80.9, 0, 11, 3, 32.2, 'concreto', PIEDRA);
  caja(16.15, 24.4, 0, 11, 5.7, 32.2, 'concreto', PIEDRA);
  caja(0.2, 95.5, 0, 12.4, 32.1, 52.8, 'concreto', PIEDRA);
  caja(80.9, 95.5, 0, 12.4, 26.95, 32.1, 'concreto', PIEDRA);
  caja(0.2, 53.8, 0, 12.4, 52.8, 57.2, 'concreto', PIEDRA);

  // ───────── FRONT: far-left recessed bay ─────────
  pano('frente', 17.2, 23.4, 0, 3.6, 5.66, 'liso', OSC);
  aviso('frente', 17.2, 23.4, 3.7, 4.4, 5.62, 'PARQUEADERO', { fondo: 0x222222, tinta: 0xf2d13a });
  vitral('frente', 17.2, 23.4, 7.4, 10, 5.7, 4, 9.3);

  // ───────── FRONT: left stone block ─────────
  caja(24.4, 25.2, 0, 6.5, 0.4, 3, 'concreto', PIEDRA);
  vuelo(25.2, 28.3, 4.1, 6.5, 0.6, 3, 'concreto', PIEDRA);
  pano('frente', 25.2, 28.3, 0, 4.1, 2.95, 'liso', 0x3a3430);
  aviso('frente', 25.3, 28.2, 4.3, 6.2, 0.54, 'EL RETIRO', { fondo: 0xd8437a, tinta: 0xffe45c });
  caja(28.3, 37, 0, 2.6, 0.8, 3, 'concreto', PIEDRA2);
  losas('frente', 28.3, 37, 0, 2.6, 0.8, 10, 5, TP);
  vuelo(28.3, 37, 2.6, 6.5, 0.35, 3, 'liso', NEGRA);
  caja(28.3, 37, 2.5, 2.95, 0.1, 0.8, 'liso', BLANCO);
  ventana('frente', 28.6, 36.7, 3, 5.8, 0.35, { vidrio: VID, marco: MARCO, nx: 6 });
  aviso('frente', 32.8, 35.2, 3.15, 5.65, 0.25, 'Renta Premium', { fondo: 0xb8323a, tinta: 0xffffff });
  louver('frente', 28.3, 37, 5.95, 6.4, 0.35, 4);
  caja(37, 38.5, 0, 6.5, 0.3, 3, 'concreto', PIEDRA);
  losas('frente', 37, 38.5, 0, 6.5, 0.3, 2, 11, TP);
  vuelo(24.4, 38.5, 6.5, 11, 0.12, 3, 'concreto', PIEDRA);
  losas('frente', 24.4, 38.5, 6.5, 7.5, 0.12, 14, 2, TP);
  losas('frente', 24.4, 38.5, 10.1, 11, 0.12, 14, 2, TP);
  ventana('frente', 26, 36.6, 7.6, 10, 0.12, { vidrio: VID, marco: MARCO, nx: 8 });
  aviso('frente', 28.8, 30, 7.75, 9.85, 0.02, 'ESTAMOS CONTIGO', { fondo: 0xe8e8e6, tinta: 0x444444 });
  pano('frente', 32.7, 36.5, 7.75, 9.85, 0.02, 'liso', 0x27567c);

  // ───────── FRONT: dark slate wall with sign ─────────
  caja(38.5, 45.5, 0, 10.4, 0.7, 3, 'liso', NEGRA);
  losas('frente', 38.5, 45.5, 0, 10.4, 0.7, 9, 20, TN);
  logo(42, 8.4, 0.52, 0.62);
  aviso('frente', 39.6, 44.4, 5.85, 6.9, 0.64, 'el retiro', { fondo: 0x34373c, tinta: 0xe6e8e8 });
  aviso('frente', 39.7, 44.3, 5.2, 5.75, 0.64, 'shopping center', { fondo: 0x34373c, tinta: 0xd0d3d3 });
  pano('frente', 39.8, 44.2, 5.1, 5.13, 0.63, 'metal', 0xc8caca);
  caja(39.6, 43.6, 0.7, 4.3, 0.45, 0.7, 'liso', 0x55702f);
  rejilla(39.65, 43.55, 0.75, 4.25, 11, 10, (a, b, c, d, i, j) => {
    const k = (i * 5 + j * 3 + i * j) % 4;
    if (k) pano('frente', a, b, c, d, 0.43, 'liso', [0, 0x7d963f, 0x3d5424, 0x93a050][k]);
  });
  caja(38.5, 45.5, 0, 0.6, 0.1, 0.7, 'liso', OSC);
  for (let i = 0; i < 3; i++) caja(39.9 + i * 1.5, 40.5 + i * 1.5, 4.7, 4.8, 0.15, 0.7, 'metal', 0x333333);

  // ───────── FRONT: glazed shops ─────────
  caja(45.5, 57, 0, 2.6, 0.5, 3, 'concreto', PIEDRA2);
  losas('frente', 45.5, 57, 0, 2.6, 0.5, 13, 5, TP);
  caja(45.5, 57, 2.6, 10.4, 0.9, 3, 'liso', GRIS);
  vitral('frente', 45.6, 56.9, 2.7, 6.2, 0.9, 6, 5.3);
  pano('frente', 45.8, 49.2, 2.85, 5.2, 0.8, 'liso', 0x8f9a9c);
  aviso('frente', 45.8, 49.2, 2.9, 3.3, 0.78, 'RENATA LOZANO', { fondo: 0x59666a, tinta: 0xffffff });
  pano('frente', 51.4, 55, 2.85, 5.2, 0.8, 'liso', 0xb99a45);
  vuelo(45.5, 57, 6.2, 7.3, 0.6, 0.9, 'liso', BLANCO);
  for (let i = 1; i < 9; i++) pano('frente', 45.5 + i * 1.278, 45.53 + i * 1.278, 6.2, 7.3, 0.585, 'liso', 0x8d8f90);
  vitral('frente', 45.6, 56.9, 7.35, 10.35, 0.9, 6, 9.5);
  aviso('frente', 49.6, 51.1, 8, 8.8, 0.8, 'M. LAFELO', { fondo: 0x9aa2a2, tinta: 0xffffff });
  caja(57, 58.5, 0, 10.4, 0.3, 3, 'concreto', PIEDRA);
  losas('frente', 57, 58.5, 0, 10.4, 0.3, 2, 18, TP);

  // ───────── FRONT: stair entrance ─────────
  for (let i = 0; i < 9; i++) caja(58.5, 67, i * 0.17, (i + 1) * 0.17, 0.35 + i * 0.2, 3, 'concreto', i % 2 ? 0xb5a387 : 0xa8967a);
  ventana('frente', 61.6, 66.8, 1.55, 4.1, 3, { vidrio: 0x3a4448, marco: MARCO, nx: 5 });
  aviso('frente', 61.4, 66, 4.15, 5.05, 2.85, 'ENMEDIO DE TU DÍA', { fondo: 0x2450b4, tinta: 0xffffff });
  cuad([58.5, 0.1, 0.4], [61.4, 1.5, 2.9], [61.4, 5.3, 2.9], [58.5, 5.3, 0.4], 'liso', 0xd98a2b);
  cuad([59, 0.4, 0.79], [60.3, 1, 1.91], [60.2, 3.4, 1.82], [59.2, 3.8, 0.96], 'liso', 0x241f1e);
  cuad([59.9, 4.9, 1.56], [61.2, 4.9, 2.68], [60.7, 3.4, 2.25], [60.5, 3.4, 2.08], 'liso', 0xd8d8d8);
  for (const x of [61.4, 64.6]) {
    for (let k = 0; k < 4; k++) caja(x, x + 0.05, 0, 1.15 + k * 0.42, 0.45 + k * 0.55, 0.5 + k * 0.55, 'metal', 0xa9adad);
    cuad([x, 1.1, 0.45], [x + 0.06, 1.1, 0.45], [x + 0.06, 2.45, 2.15], [x, 2.45, 2.15], 'metal', 0xa9adad);
  }
  vuelo(58.5, 67, 5.3, 6.5, 0.8, 3, 'liso', BLANCO, 0xcfcac0);
  caja(58.5, 67, 6.5, 10.4, 1.4, 3, 'liso', GRIS);
  vitral('frente', 58.6, 66.9, 6.55, 10.3, 1.4, 5, 9.3);

  // ───────── FRONT: loading garage ─────────
  caja(67, 68.5, 0, 4.3, 0.2, 3, 'concreto', PIEDRA);
  caja(72.1, 75.1, 0, 4.3, 0.35, 3, 'liso', NEGRA);
  caja(79, 80.9, 0, 4.3, 0.2, 3, 'concreto', PIEDRA);
  losas('frente', 67, 68.5, 0, 4.3, 0.2, 2, 8, TP);
  losas('frente', 79, 80.9, 0, 4.3, 0.2, 2, 8, TP);
  losas('frente', 72.1, 75.1, 0, 4.3, 0.35, 6, 9, TN);
  pano('frente', 73.35, 73.85, 2.4, 4.3, 0.31, 'liso', 0x17181a);
  ventana('frente', 73.35, 73.85, 1.3, 2.4, 0.35, { vidrio: VID, marco: MARCO });
  pano('frente', 73.35, 73.85, 0.6, 1.3, 0.3, 'metal', 0xa5a8a8);
  for (const d of [[68.5, 72.1], [75.1, 79]]) {
    pano('frente', d[0], d[1], 0, 4.3, 2.96, 'liso', 0x2b2c2c);
    pano('frente', d[0], d[1], 0, 1.4, 2.94, 'liso', 0x494a49);
    caja(d[0], d[0] + 0.12, 0, 4.3, 0.15, 0.5, 'metal', 0x8d9191);
    caja(d[1] - 0.12, d[1], 0, 4.3, 0.15, 0.5, 'metal', 0x8d9191);
    caja(d[0] - 0.12, d[0], 0, 1.3, 0.05, 0.36, 'liso', 0xd9a52a);
    caja(d[1], d[1] + 0.12, 0, 1.3, 0.05, 0.36, 'liso', 0xd9a52a);
  }
  vuelo(67, 80.9, 4.3, 10.4, 0.2, 3, 'concreto', PIEDRA, 0x77736b);
  losas('frente', 67, 80.9, 4.3, 5.4, 0.2, 14, 2, TP);
  losas('frente', 67, 78.6, 6.15, 6.65, 0.2, 12, 1, TP);
  aviso('frente', 68.7, 70.3, 3.95, 4.3, 0.12, 'Entrada', { fondo: 0xe4e2da, tinta: 0x333333 });
  aviso('frente', 70.4, 71.95, 3.95, 4.3, 0.12, 'Descargue', { fondo: 0xe4e2da, tinta: 0x333333 });
  aviso('frente', 75.3, 77, 3.95, 4.3, 0.12, 'No pase', { fondo: 0xe4e2da, tinta: 0xa02020 });
  aviso('frente', 77.2, 78.9, 3.95, 4.3, 0.12, 'Salida', { fondo: 0xe4e2da, tinta: 0x333333 });
  louver('frente', 68.4, 78.6, 5.5, 6.05, 0.2, 5);
  vitral('frente', 67.3, 78.2, 6.7, 10.2, 0.2, 7, 9);
  for (const i of [1, 3, 5]) ventana('frente', 67.4 + i * 1.557, 68.8 + i * 1.557, 6.78, 7.15, 0.12, { vidrio: VID, marco: 0xe0e2e2 });
  louver('frente', 79.2, 79.7, 6.7, 10.3, 0.2, 22);
  caja(80.9, 81.6, 0, 11, 0.2, 2.2, 'concreto', PIEDRA);
  vuelo(80.5, 81.6, 3.4, 10.4, -1.2, 0.2, 'liso', BLANCO);
  pano('frente', 80.5, 81.6, 6.9, 6.94, -1.215, 'liso', 0x86898a);
  louver('frente', 79.2, 80.8, 0.2, 1, 0.2, 5);

  // long white canopy
  vuelo(36.5, 81.6, 10.4, 11.2, -1.2, 3, 'liso', GRIS, 0xd6d2c9);
  for (let x = 37.7; x < 81.5; x += 1.25) pano('frente', x, x + 0.03, 10.4, 11.2, -1.215, 'liso', 0x7d8082);

  // ───────── FRONT: upper storeys ─────────
  caja(24.6, 58, 11, 14, 3.4, 30, 'concreto', PIEDRA);
  ventana('frente', 25.8, 37, 11.3, 13.3, 3.4, { vidrio: VID, marco: MARCO, nx: 8 });
  caja(38.5, 45.5, 11, 13.6, 2.9, 3.4, 'liso', NEGRA);
  ventana('frente', 46, 57.5, 11.4, 13.3, 3.4, { vidrio: VID, marco: MARCO, nx: 8 });
  for (const x of [24.6, 29.2, 33.8, 38.3, 45.5, 57.2]) caja(x, x + 0.8, 11, 13.5, 0.7, 3.4, 'concreto', PIEDRA);
  caja(24.6, 58, 13.5, 13.95, 0.3, 0.65, 'liso', BLANCO);
  for (let i = 0; i < 38; i++) caja(24.6 + i * 0.89, 24.78 + i * 0.89, 13.5, 13.9, 0.65, 3.4, 'liso', 0xe2e0d8);
  caja(24.6, 58, 14, 17, 3.3, 24, 'liso', 0x7c8486);
  ventana('frente', 24.7, 57.9, 14.05, 16.9, 3.3, { vidrio: 0x5f7278, marco: 0x7f8789, nx: 24, ny: 1, grosor: 0.05 });
  ventana('izq', 4, 23.5, 14.1, 16.9, 24.6, { vidrio: 0x5f7278, marco: 0x7f8789, nx: 12 });
  ventana('der', 4, 23.5, 14.1, 16.9, 58, { vidrio: 0x5f7278, marco: 0x7f8789, nx: 12 });
  vuelo(24.5, 58.1, 17, 17.15, 2.2, 24.1, 'metal', 0x5b6063);
  for (let i = 0; i < 25; i++) caja(24.6 + i * 1.385, 24.68 + i * 1.385, 16.95, 17.3, 1.7, 3.3, 'metal', 0x4b4f52);
  caja(58, 61.5, 11, 14.3, 4.6, 14, 'concreto', PIEDRA);
  ventana('frente', 58.7, 60.9, 11.6, 13.3, 4.6, { vidrio: VID, marco: MARCO, nx: 2 });
  caja(61.5, 77, 11, 14.2, 6, 28, 'liso', 0x8b9190);
  ventana('frente', 61.6, 76.9, 11.05, 14.1, 6, { vidrio: 0x6d8584, marco: 0x9aa1a1, nx: 11 });
  inclinado(61.5, 77, 13.7, 4, 14.4, 6.1, 'vidrio', 0x4d595c);
  cuad([61.5, 13.68, 4], [77, 13.68, 4], [77, 14.18, 6], [61.5, 14.18, 6], 'liso', 0x596265);
  for (let i = 0; i < 12; i++) {
    const x = 61.5 + i * 1.4;
    cuad([x, 13.78, 3.9], [x + 0.08, 13.78, 3.9], [x + 0.08, 14.5, 6.1], [x, 14.5, 6.1], 'metal', 0x3e4244);
  }
  caja(61.5, 77, 13.62, 13.76, 3.9, 4.05, 'metal', 0x6a3f42);
  baranda('frente', 61.5, 77, 11.2, 2.6, { alto: 1, color: 0x9aa1a1, vidrio: 0x7e9694 });
  // stone tower
  caja(77, 80.9, 11, 18.3, 1.4, 21, 'concreto', PIEDRA);
  losas('frente', 77, 80.9, 11.2, 18.3, 1.4, 5, 12, TP);
  pano('frente', 77, 80.9, 14.5, 14.56, 1.36, 'liso', 0x80735d);
  louver('frente', 79, 79.7, 11.3, 14.2, 1.4, 16);
  louver('frente', 79, 79.7, 14.8, 18.1, 1.4, 18);
  caja(76.9, 80.9, 18.3, 18.5, 1.3, 21.1, 'liso', 0xa39880);

  // ───────── BACK STREET: Mango block (left end seen from that street) ─────────
  const m = (u) => 95.5 - u;
  const F = 'fondo';
  caja(83.7, 95.5, 0, 16.2, 40, 58.2, 'concreto', PIEDRA);
  vuelo(83.7, 95.5, 3.5, 16.2, 58.2, 59.2, 'concreto', PIEDRA, 0xd8d4cc);
  caja(83.6, 95.55, 16.2, 16.35, 39.9, 59.3, 'liso', 0xa39a86);
  caja(m(11.8), m(10.8), 0, 3.5, 58.2, 59.2, 'concreto', PIEDRA);
  caja(m(0.5), m(0), 0, 3.5, 58.2, 59.2, 'concreto', PIEDRA);
  losas(F, m(11.8), m(10.8), 0, 16.2, 59.2, 1, 24, TP);
  losas(F, m(10.8), m(0), 15.4, 16.2, 59.2, 9, 1, TP);
  caja(m(3.5), m(0.5), 0, 3.5, 58.2, 59.1, 'liso', OSC);
  caja(m(10.8), m(7.9), 0, 3.5, 58.2, 59.1, 'liso', OSC);
  ventana(F, m(3.35), m(0.6), 0.2, 3.35, 59.1, { vidrio: 0x9a9385, marco: OSC, grosor: 0.1 });
  ventana(F, m(10.7), m(8.05), 0.2, 3.35, 59.1, { vidrio: 0x9a9385, marco: OSC, grosor: 0.1 });
  pano(F, m(7.9), m(3.5), 0, 3.5, 58.22, 'liso', 0xd8cfc3);
  ventana(F, m(7.7), m(3.7), 0.05, 2.65, 58.23, { vidrio: 0x7e6c5b, marco: 0xe5e3de, nx: 3, grosor: 0.14 });
  // lower screen
  caja(m(10.8), m(0.5), 3.4, 8.1, 59.2, 59.32, 'liso', OSC);
  pano(F, m(3.95), m(0.7), 3.65, 7.95, 59.35, 'liso', 0xdedede);
  pano(F, m(0.7), m(0.64), 3.65, 7.95, 59.36, 'liso', 0xf6dfa0);
  const celosia = (a0, a1, y0, y1, p, nx, ny) => {
    pano(F, a0, a1, y0, y1, p, 'ladrillo', LADR);
    const w = (a1 - a0) / nx, h = (y1 - y0) / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const a = a0 + (i + (j % 2 ? 0.45 : 0.05)) * w;
      pano(F, a, a + w * 0.5, y0 + (j + 0.25) * h, y0 + (j + 0.8) * h, p + 0.015, 'liso', 0x3f2a22);
    }
  };
  celosia(m(10.65), m(4.15), 3.65, 7.95, 59.35, 21, 22);
  aviso(F, m(8.4), m(4.3), 3.75, 4.5, 59.42, 'MANGO', { fondo: 0x8a543d, tinta: 0xffffff });
  // upper projecting panel
  vuelo(m(11), m(0.2), 8.35, 12.3, 59.2, 59.55, 'liso', 0x2b2e33);
  celosia(m(7.45), m(0.4), 8.55, 12.1, 59.58, 23, 18);
  pano(F, m(10.85), m(7.65), 8.55, 12.1, 59.58, 'liso', 0xd6d7d6);
  caja(m(11), m(0.2), 8.1, 8.35, 59.2, 59.45, 'liso', 0xcfcabd);
  ventana(F, m(10.3), m(1.6), 12.6, 15.3, 59.2, { vidrio: 0x5b6974, marco: MARCO, nx: 4, ny: 3 });
  rejilla(m(10.3), m(1.6), 13.5, 14.1, 8, 1, (a, b, c, d, i) => {
    if (i % 3 !== 1) ventana(F, a, b, c, d, 59.24, { vidrio: 0x39434a, marco: 0xd5d8d8, grosor: 0.05 });
  });
  pano(F, m(6.9), m(6), 15.55, 15.95, 59.23, 'ladrillo', 0x7c4a38);
  baranda(F, 83.8, 95.4, 16.35, 59, { alto: 0.5, color: 0x8c9091, cada: 2 });

  // ───────── BACK STREET: parking wing, recessed ─────────
  vuelo(55.7, 83.6, 3.7, 8.3, 52.8, 54.5, 'liso', NEGRA);
  losas(F, 55.7, 83.6, 3.7, 8.3, 54.5, 28, 11, TN);
  logo(80.9, 6.2, 0.56, 54.58);
  aviso(F, 73.6, 78.8, 5.9, 7.2, 54.56, 'el retiro', { fondo: 0x34373c, tinta: 0xf0f1f1 });
  aviso(F, 73.6, 78.7, 5.2, 5.8, 54.56, 'shopping center', { fondo: 0x34373c, tinta: 0xdadcdc });
  pano(F, 73.6, 78.6, 5.05, 5.09, 54.56, 'metal', 0xd0d2d2);
  louver(F, 71.8, 82.8, 7.8, 8.05, 54.5, 3);
  caja(83, 83.65, 0, 8.3, 52.8, 54.7, 'concreto', PIEDRA);
  pano(F, 77, 83, 0, 3.7, 52.84, 'liso', 0x3b342e);
  aviso(F, 80.4, 82.8, 1.1, 3, 52.9, 'MANGO', { fondo: 0x2a2024, tinta: 0xd8c8c8 });
  aviso(F, 80.2, 82.9, 0.4, 0.9, 52.9, 'BIENVENIDO', { fondo: 0x24424d, tinta: 0xbfd6da });
  aviso(F, 80.9, 82.9, 3.35, 3.75, 54.6, 'Salida', { fondo: 0x1c1c1c, tinta: 0xffffff });
  aviso(F, 78.9, 80.8, 3.35, 3.75, 54.6, 'P Parqueadero', { fondo: 0x1c1c1c, tinta: 0xf2d13a });
  aviso(F, 77, 78.8, 3.35, 3.75, 54.6, 'Entrada', { fondo: 0x1c1c1c, tinta: 0xffffff });
  caja(76.9, 80, 1.75, 1.85, 54.2, 54.3, 'liso', 0xe0b030);
  caja(76.2, 77, 0, 3.7, 52.8, 54.5, 'concreto', PIEDRA);
  aviso(F, 76.25, 76.95, 1.3, 3.5, 54.54, 'P', { fondo: 0xdfe5e2, tinta: 0x3b7a55 });
  caja(69.6, 76.2, 0, 3.7, 52.8, 54.4, 'concreto', PIEDRA2);
  louver(F, 69.8, 76.1, 3.15, 3.6, 54.4, 4);
  aviso(F, 69.8, 76.1, 2.5, 3.05, 54.47, 'PRUNE', { fondo: 0x1b1b1c, tinta: 0xe8e8e8 });
  ventana(F, 69.8, 76.1, 0.1, 2.45, 54.4, { vidrio: 0x5a5f63, marco: 0xcfcfcf, nx: 3 });
  aviso(F, 74.15, 75.95, 0.25, 2.3, 54.5, 'SALE', { fondo: 0x59656e, tinta: 0xffffff });
  aviso(F, 72.05, 73.85, 0.25, 2.3, 54.5, 'UP TO 40% OFF', { fondo: 0xb5262e, tinta: 0xf5d5d0 });
  aviso(F, 69.95, 71.75, 0.25, 2.3, 54.5, 'SALE', { fondo: 0x394a66, tinta: 0xffffff });
  caja(65.6, 69.6, 0, 3.7, 52.8, 54.6, 'liso', 0x3f5a28);
  rejilla(65.6, 69.6, 0, 3.7, 10, 9, (a, b, c, d, i, j) => {
    const k = (i * 3 + j * 5 + i * j) % 4;
    if (k) pano(F, a, b, c, d, 54.62, 'liso', [0, 0x5f7d34, 0x2f4620, 0x74893f][k]);
  });
  caja(55.7, 65.6, 0, 3.7, 52.8, 54.3, 'liso', NEGRA);
  ventana(F, 56, 65.3, 0.2, 3.3, 54.3, { vidrio: 0x3a4347, marco: 0x55595b, nx: 6 });
  caja(62.2, 71, 4, 8, 54.5, 54.8, 'liso', 0x121318);
  aviso(F, 62.5, 70.7, 4.6, 7.4, 54.83, 'PAUSED MÁS', { fondo: 0x10121c, tinta: 0x3a62ff });
  aviso(F, 62.4, 70.8, 7.5, 7.85, 54.83, 'PEPSI PEPSI PEPSI', { fondo: 0x2038d0, tinta: 0xffffff });
  aviso(F, 62.4, 70.8, 4.1, 4.45, 54.83, 'PEPSI PEPSI PEPSI', { fondo: 0x2038d0, tinta: 0xffffff });
  // upper windows
  caja(55.7, 83.6, 8.3, 12.2, 52.8, 53.6, 'liso', 0x8a8c8b);
  for (const v of [[73, 82.2, 6], [64, 71.8, 5], [55.8, 62.8, 5]]) {
    ventana(F, v[0], v[1], 8.4, 9.75, 53.6, { vidrio: VID, marco: MARCO, nx: v[2] * 2 });
    ventana(F, v[0], v[1], 9.75, 10.9, 53.6, { vidrio: VIDC, marco: MARCO, nx: v[2] });
  }
  for (const x of [71.8, 62.8]) caja(x, x + 1.2, 8.3, 12.2, 53.4, 54.4, 'concreto', PIEDRA);
  caja(55.7, 83.6, 10.95, 11.25, 53.5, 53.9, 'concreto', PIEDRA);
  louver(F, 55.7, 83.6, 11.35, 12.1, 53.6, 6);
  vuelo(55.7, 83.6, 12.2, 13, 52.8, 55.9, 'liso', GRIS, 0x9c9f9e);
  for (let i = 0; i < 6; i++) vuelo(56.6 + i * 5, 57.2 + i * 5, 11.7, 12.2, 53.6, 55.7, 'liso', 0xc6c7c4);
  for (let x = 56.9; x < 83.5; x += 1.25) pano(F, x, x + 0.03, 12.2, 13, 55.92, 'liso', 0x7d8082);
  vuelo(82.4, 83.6, 8.9, 12.2, 52.8, 55.9, 'liso', BLANCO);

  // ───────── BACK STREET: great curtain wall ─────────
  vuelo(30, 53.8, 2.95, 12.3, 57.2, 58, 'liso', 0x9ea5a7);
  const bx = [30, 35.2, 40.4, 45.6, 50.8, 53.8];
  for (let i = 0; i < 5; i++) {
    ventana(F, bx[i] + 0.05, bx[i + 1] - 0.05, 4, 12.2, 58, { vidrio: i % 2 ? 0x66787e : 0x5d6e74, marco: MARCO, nx: i === 4 ? 2 : 3, ny: 7, grosor: 0.06 });
    caja(bx[i], bx[i] + 0.14, 3.9, 12.3, 58, 58.2, 'metal', 0xb5babc);
  }
  for (let j = 1; j < 7; j++) caja(30, 53.8, 4 + j * 1.171 - 0.04, 4 + j * 1.171 + 0.04, 58, 58.14, 'metal', 0xaeb3b5);
  ventana('der', 53, 57.9, 4, 12.2, 53.8, { vidrio: 0x5d6e74, marco: MARCO, nx: 3, ny: 7 });
  caja(30, 53.8, 2.95, 3.95, 58, 58.15, 'liso', BLANCO);
  // Pepsi banners
  for (const b of [[45.9, 50.5], [40.7, 45.3]]) {
    const c = (b[0] + b[1]) / 2;
    pano(F, b[0], b[1], 4.7, 10.4, 58.25, 'liso', 0x1f35b5);
    for (let k = 0; k < 5; k++) pano(F, b[0] + 0.25 + k * 0.32, b[1] - 0.25 - k * 0.32, 6.15 + k * 0.2, 10.2 - k * 0.24, 58.265 + k * 0.012, 'liso', k % 2 ? 0x1f35b5 : 0x141a45);
    pano(F, c - 0.62, c + 0.62, 6.9, 9.3, 58.34, 'liso', 0x101216);
    pano(F, c - 0.45, c + 0.45, 9.3, 9.5, 58.34, 'liso', 0xb8bcc0);
    disco(c, 8.1, 0.72, 58.355, 'liso', 0xf2f2f2);
    pano(F, c - 0.5, c + 0.5, 8.35, 8.65, 58.37, 'liso', 0xd62a35);
    pano(F, c - 0.5, c + 0.5, 7.55, 7.85, 58.37, 'liso', 0x2a57c8);
    aviso(F, c - 0.6, c + 0.6, 7.88, 8.32, 58.38, 'PEPSI', { fondo: 0xf2f2f2, tinta: 0x101216 });
    aviso(F, b[0] + 0.2, b[1] - 0.2, 5.45, 6.05, 58.29, 'BIENVENIDO', { fondo: 0x1f35b5, tinta: 0xffffff });
    aviso(F, b[0] + 0.2, b[1] - 0.2, 4.85, 5.42, 58.29, 'LO NUEVO', { fondo: 0x1f35b5, tinta: 0xffffff });
  }
  // slate wall beside the glass
  caja(26.5, 30, 0, 12.3, 57.2, 58.4, 'liso', NEGRA);
  losas(F, 26.5, 30, 3.9, 12.3, 58.4, 4, 18, TN);

  // ───────── BACK STREET: restaurant terraces ─────────
  ventana(F, 30.2, 53.6, 0.2, 2.9, 57.2, { vidrio: 0x353a3a, marco: 0x26282a, nx: 14 });
  ventana(F, 13.2, 26.3, 0.2, 2.9, 57.2, { vidrio: 0x353a3a, marco: 0x26282a, nx: 8 });
  inclinado(13.2, 53.7, 3.1, 59.55, 3.85, 58.1, 'liso', 0xc9cbca);
  cuad([13.2, 3.08, 59.55], [53.7, 3.08, 59.55], [53.7, 3.83, 58.1], [13.2, 3.83, 58.1], 'liso', 0x3a3b3c);
  for (let i = 0; i <= 27; i++) {
    const x = 13.2 + i * 1.497;
    cuad([x, 3.13, 59.56], [x + 0.07, 3.13, 59.56], [x + 0.07, 3.9, 58.1], [x, 3.9, 58.1], 'metal', 0x8f9494);
  }
  caja(13.2, 53.7, 2.7, 3.12, 59.5, 59.6, 'liso', 0x18191a);
  for (let i = 0; i < 9; i++) caja(13.2 + i * 5.05, 13.3 + i * 5.05, 0, 2.75, 59.5, 59.6, 'metal', 0x2a2b2c);
  const nombres = ['LE PAIN QUOTIDIEN', 'LE PAIN QUOTIDIEN', 'LE PAIN QUOTIDIEN', 'Philippe', 'Philippe', 'Philippe', 'LAVAZZA', 'LAVAZZA'];
  for (let i = 0; i < 8; i++) aviso(F, 14.3 + i * 5.05, 17.2 + i * 5.05, 2.74, 3.08, 59.62, nombres[i], { fondo: 0x18191a, tinta: 0xf0f0ee });
  caja(13.2, 53.7, 0, 0.3, 58.9, 59.6, 'liso', 0x1b1c1d);
  for (let i = 0; i < 27; i++) {
    const x = 13.25 + i * 1.497;
    caja(x, x + 1.42, 0.3, 0.95, 59, 59.58, 'concreto', 0x9b9d98);
    caja(x, x + 1.45, 0.95, 1.55 + (i * 7 % 4) * 0.09, 59.05, 59.5, 'liso', i % 3 ? VERDE : 0x5f7a35);
  }

  // ───────── BACK STREET: terrace with LED sign ─────────
  vuelo(13, 26.5, 3.85, 7.8, 57.2, 58.4, 'liso', 0x3b3d40);
  aviso(F, 15.6, 24.2, 4.3, 6.9, 58.5, 'Spotify  made in casa', { fondo: 0xd05fae, tinta: 0x1d2a18 });
  pano(F, 19.8, 24.2, 5.3, 6.9, 58.52, 'liso', 0xa8c838);
  aviso(F, 20, 24, 5.6, 6.6, 58.54, 'Spotify', { fondo: 0xa8c838, tinta: 0x1d2a18 });
  caja(13, 26.5, 7.2, 7.8, 58.4, 58.75, 'liso', BLANCO);
  baranda(F, 13, 26.5, 7.8, 58.55, { alto: 1, color: 0x8c9294, vidrio: 0x71868a });
  ventana(F, 13.3, 26.3, 7.85, 10.6, 57.2, { vidrio: 0x40494c, marco: 0x6a5145, nx: 8, ny: 2 });
  caja(13, 26.5, 10.9, 11.2, 58.9, 59.15, 'liso', BLANCO);
  for (let i = 0; i < 16; i++) caja(13.1 + i * 0.88, 13.24 + i * 0.88, 10.85, 11.2, 57.2, 58.9, 'liso', 0xe1dfd7);

  // ───────── BACK STREET: right-end stone block ─────────
  caja(0.2, 1.5, 0, 14, 57.2, 58.8, 'concreto', PIEDRA);
  caja(11.7, 13, 0, 14, 57.2, 58.8, 'concreto', PIEDRA);
  losas(F, 0.2, 1.5, 0, 14, 58.8, 2, 22, TP);
  losas(F, 11.7, 13, 3.8, 14, 58.8, 2, 16, TP);
  ventana(F, 1.6, 8.5, 0.1, 3.2, 57.2, { vidrio: 0x3c4649, marco: 0x55595b, nx: 5 });
  caja(8.7, 12.6, 0, 3.8, 57.2, 59.1, 'liso', 0x3a9a3c);
  pano(F, 9.4, 11.9, 0, 2.7, 59.12, 'vidrio', 0x3a4648);
  aviso(F, 9, 12.3, 2.85, 3.65, 59.14, 'La Riviera', { fondo: 0x3a9a3c, tinta: 0xffffff });
  vuelo(1.5, 11.7, 3.3, 7.3, 57.2, 58.6, 'concreto', PIEDRA);
  ventana(F, 1.8, 11.4, 3.9, 6.6, 58.6, { vidrio: 0x46545a, marco: 0x7f8587, nx: 6, ny: 2 });
  baranda(F, 1.5, 11.7, 7.3, 58.5, { alto: 1, color: 0x6d7274, vidrio: 0x71868a });
  ventana(F, 1.6, 11.6, 7.35, 10, 57.2, { vidrio: 0x3e484c, marco: 0x767b7d, nx: 6 });
  vuelo(1.5, 11.7, 10.2, 11, 57.2, 58.7, 'concreto', PIEDRA);
  for (let i = 0; i < 12; i++) caja(1.6 + i * 0.86, 1.74 + i * 0.86, 9.8, 10.1, 57.2, 59.4, 'liso', 0xe1dfd7);
  caja(1.5, 11.7, 9.8, 10.15, 59.3, 59.5, 'liso', BLANCO);
  ventana(F, 1.6, 11.6, 11, 12.3, 57.2, { vidrio: 0x353d40, marco: 0x767b7d, nx: 5 });
  caja(6.2, 7, 11, 13, 57.2, 58.6, 'concreto', PIEDRA);
  vuelo(1.5, 11.7, 13, 14, 57.2, 58.8, 'concreto', PIEDRA);
  caja(0.2, 13, 12.4, 14, 50, 57.2, 'concreto', PIEDRA);

  // canopy and parapet along the back street
  vuelo(13, 53.8, 12.3, 13.1, 57, 59.6, 'liso', GRIS, 0xc4c6c4);
  for (let x = 14.2; x < 53.7; x += 1.3) pano(F, x, x + 0.03, 12.3, 13.1, 59.62, 'liso', 0x7d8082);
  caja(13, 53.8, 12.4, 14.2, 56, 57.1, 'concreto', PIEDRA);
  for (const x of [18, 27, 36, 45, 52]) {
    caja(x, x + 0.08, 13.1, 14, 59.2, 59.28, 'metal', 0x777b7d);
    caja(x - 0.2, x + 0.28, 13.95, 14.1, 59.1, 59.55, 'metal', 0x9a9d9e);
  }
  caja(34, 48, 12.4, 16.6, 50, 56, 'liso', 0xd5d6d3);
  caja(13, 34, 12.4, 15.6, 46, 56, 'liso', 0x7f8889);
  ventana(F, 13.1, 33.9, 14.2, 15.5, 56, { vidrio: 0x74908c, marco: 0x5d6465, nx: 14 });
  vuelo(13, 34, 15.6, 15.75, 45.8, 56.8, 'metal', 0x565c5e);

  // ───────── SIDES ─────────
  for (let i = 0; i < 5; i++) {
    ventana('izq', 34 + i * 4.5, 36.4 + i * 4.5, 7.8, 9.8, 0.2, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 34 + i * 4.5, 36.4 + i * 4.5, 4, 6, 0.2, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  pano('der', 40.1, 59.1, 0, 16.1, 95.52, 'ladrillo', 0xa86a4e);
  pano('der', 27, 40, 0, 12.3, 95.52, 'ladrillo', 0xa86a4e);
  for (let j = 1; j < 4; j++) {
    pano('der', 3.2, 26.8, j * 3.4, j * 3.4 + 0.08, 80.92, 'liso', 0x9d8a6b);
    pano('izq', 5.8, 32, j * 3.2, j * 3.2 + 0.08, 16.13, 'liso', 0x9d8a6b);
  }

  // ───────── ROOF ─────────
  techo(0.4, 95.3, 32.3, 39.9, 12.43, 'concreto', 0x8f8f8a);
  techo(61.6, 76.9, 6.2, 27.9, 14.23, 'concreto', 0x93938e);
  techo(24.7, 57.9, 4, 24, 17.18, 'concreto', 0x8c8d8a);
  techo(83.9, 95.3, 40.2, 58.9, 16.38, 'concreto', 0x93938e);
  caja(38, 66, 12.4, 13.2, 33.5, 45, 'liso', 0xa9adad);
  inclinado(38, 66, 13.2, 33.5, 15, 39.25, 'vidrio', 0x7f969b);
  cuad([38, 15, 39.25], [66, 15, 39.25], [66, 13.2, 45], [38, 13.2, 45], 'vidrio', 0x7f969b);
  for (const x of [38, 66]) cuad([x, 13.2, 33.5], [x, 15, 39.2], [x, 15, 39.3], [x, 13.2, 45], 'liso', 0xa9adad);
  for (let i = 0; i < 4; i++) {
    caja(70 + i * 3, 72 + i * 3, 12.4, 13.9, 42, 45, 'metal', 0xa2a6a6);
    caja(5 + i * 5, 7.5 + i * 5, 12.4, 13.7, 36, 38.5, 'metal', 0x9a9e9e);
  }
  caja(86, 91, 16.3, 18, 44, 49, 'concreto', 0xb5a68c);
  caja(30, 35, 17.1, 18.4, 14, 19, 'metal', 0x9da1a1);
}
