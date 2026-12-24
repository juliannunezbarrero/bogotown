export const medidas = { ancho: 34, fondo: 16.6, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb4b8bc, BLANCO = 0xd3d4d6, PIL = 0xc4bfc1, HORM = 0xa9aaa8, OSC = 0x34383b;
  const MARCO = 0x4a4742, CLARO = 0xe2e3e2, VID = 0x5d6b70, NEGRO = 0x1f2426, PERS = 0xaeb5b7;
  const TECHO = 0x85878a, VERDE = [0x3f6b2a, 0x558436, 0x2f5523, 0x6d9440];

  // box with a closed underside (for overhanging pieces)
  const vol = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };
  // hanging foliage rooted in the planters
  const hojas = (eje, a0, a1, y, p, n, alto, sale) => {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * (i + 0.5) / n;
      const h = alto * (0.55 + 0.45 * Math.abs(Math.sin(i * 2.3 + 1)));
      const s = sale * (0.3 + 0.7 * Math.abs(Math.sin(i * 1.7)));
      const d = 0.28 * Math.sin(i * 3.1), w = 0.2;
      const P = (aa, yy, o) => eje === 'x' ? [aa, yy, p - o] : [p + o, yy, aa];
      cuad(P(a - 0.05, y - 0.08, 0), P(a - w + d, y + h * 0.6, s * 0.6), P(a + d, y + h, s), P(a + w + d, y + h * 0.5, s * 0.7), 'liso', VERDE[i % 4]);
    }
  };

  // ---------- GROUND FLOOR ----------
  caja(0, 13.6, 0, 2.9, 0.3, 16.6, 'liso', PIL);
  caja(13.6, 15.7, 0, 2.9, 2.2, 16.6, 'liso', BLANCO);
  caja(15.7, 33.2, 0, 2.9, 0.3, 16.6, 'liso', PIL);
  // pilasters with panel joints
  const pilares = [[0, 0.9], [8.3, 9.4], [15.7, 16.1], [18.3, 19.4], [21.8, 22.2], [27.4, 28.2], [32.9, 33.2]];
  for (const [a, b] of pilares) {
    caja(a, b, 0, 2.9, 0, 0.3, 'liso', PIL);
    for (let k = 1; k < 5; k++) pano('frente', a, b, k * 0.55, k * 0.55 + 0.025, -0.006, 'liso', 0x8f8b8e);
  }
  // Servientrega
  ventana('frente', 0.95, 3.45, 0.1, 2.75, 0.3, {vidrio: 0x3c4648, marco: MARCO, nx: 2});
  for (let i = 0; i < 14; i++) pano('frente', 1.05 + i * 0.172, 1.08 + i * 0.172, 0.15, 2.0, 0.22, 'metal', 0xb5b5b0);
  caja(1.0, 3.4, 1.98, 2.04, 0.2, 0.3, 'metal', 0xb5b5b0);
  caja(1.0, 3.4, 0.1, 0.16, 0.2, 0.3, 'metal', 0xb5b5b0);
  aviso('frente', 1.75, 2.35, 2.1, 2.6, 0.2, 'efecty', {fondo: 0xf4b81c, tinta: 0x222222});
  ventana('frente', 3.5, 4.5, 0, 2.75, 0.3, {vidrio: NEGRO, marco: MARCO});
  // Envia
  pano('frente', 4.55, 5.95, 0.05, 2.8, 0.28, 'liso', 0xe6dfdd);
  aviso('frente', 4.8, 5.7, 1.9, 2.6, 0.26, 'e', {fondo: 0xe6dfdd, tinta: 0xc8232c});
  ventana('frente', 6.0, 8.25, 0.1, 2.75, 0.3, {vidrio: 0x8d7a7b, marco: MARCO, nx: 2});
  aviso('frente', 7.6, 8.1, 1.75, 2.45, 0.2, 'envia', {fondo: 0xb51f28, tinta: 0xffffff});
  // Drugstore
  ventana('frente', 9.45, 11.05, 0.1, 2.75, 0.3, {vidrio: 0x8b989a, marco: CLARO});
  aviso('frente', 9.75, 10.5, 0.4, 1.05, 0.2, 'Cruz Verde', {fondo: 0xe9e4e2, tinta: 0xc8232c});
  ventana('frente', 11.1, 12.1, 0, 2.75, 0.3, {vidrio: 0x4b4a4c, marco: CLARO});
  ventana('frente', 12.15, 13.5, 0.1, 2.75, 0.3, {vidrio: 0x5d686c, marco: CLARO, nx: 2});
  // Recessed residential entrance
  caja(13.5, 13.6, 0, 2.9, 0, 0.3, 'liso', PIL);
  pano('der', 0.3, 2.2, 0, 2.9, 13.61, 'liso', BLANCO);
  pano('izq', 0.3, 2.2, 0, 2.9, 15.69, 'liso', BLANCO);
  ventana('frente', 14.55, 15.6, 0, 2.5, 2.2, {vidrio: NEGRO, marco: MARCO});
  for (const mx of [13.95, 15.35]) {
    caja(mx - 0.22, mx + 0.22, 0, 0.5, 0.45, 0.89, 'liso', 0xcfc8bb);
    for (let k = 0; k < 4; k++) {
      const r = 0.27 - k * 0.06;
      caja(mx - r, mx + r, 0.5 + k * 0.32, 0.82 + k * 0.32, 0.67 - r, 0.67 + r, 'liso', VERDE[(k % 2) * 2]);
    }
  }
  // Football shirts window
  ventana('frente', 16.15, 18.25, 0.25, 2.75, 0.3, {vidrio: 0x9ba394, marco: CLARO, nx: 3, ny: 2});
  const cam = [0xe8c623, 0x20283c, 0xc92a33];
  const camiseta = (cx, cy, s, c, num) => {
    pano('frente', cx - 0.17 * s, cx + 0.17 * s, cy - 0.27 * s, cy + 0.25 * s, 0.225, 'liso', c);
    pano('frente', cx - 0.29 * s, cx + 0.29 * s, cy + 0.03 * s, cy + 0.22 * s, 0.228, 'liso', c);
    if (num) aviso('frente', cx - 0.12, cx + 0.12, cy - 0.17, cy + 0.12, 0.215, num, {fondo: c, tinta: c === 0xe8c623 ? 0x20283c : 0xf2e6b0});
  };
  const nums = ['10', '10', '9', '7', '7', '16'];
  rejilla(16.2, 18.2, 1.0, 2.7, 3, 2, (a0, a1, y0, y1, i, j) => camiseta((a0 + a1) / 2, (y0 + y1) / 2, 1, cam[i], nums[j * 3 + i]), {margenX: 0, margenY: 0});
  // T-Shirt Lab
  ventana('frente', 19.45, 21.75, 0.25, 2.75, 0.3, {vidrio: 0x4d5a5e, marco: CLARO});
  for (let i = 0; i < 4; i++) {
    pano('frente', 19.95 + i * 0.4, 20.29 + i * 0.4, 1.05, 1.42, 0.22, 'liso', 0xe4e6e4);
    pano('frente', 19.75 + i * 0.5, 20.0 + i * 0.5, 2.3, 2.6, 0.22, 'liso', 0x2f7fb8);
  }
  pano('frente', 19.95, 20.4, 1.45, 1.95, 0.22, 'liso', 0xe4e6e4);
  pano('frente', 19.85, 21.7, 0.92, 1.0, 0.22, 'liso', 0xb07a45);
  pano('frente', 19.85, 21.7, 0.4, 0.47, 0.22, 'liso', 0xb07a45);
  ventana('frente', 22.25, 23.25, 0, 2.75, 0.3, {vidrio: 0x3a332c, marco: CLARO});
  ventana('frente', 23.3, 27.35, 0.25, 2.75, 0.3, {vidrio: 0x5a6262, marco: CLARO, nx: 4});
  aviso('frente', 23.35, 24.0, 0.3, 2.65, 0.215, 'T-SHIRT LAB', {fondo: 0x5b2f86, tinta: 0xffffff});
  aviso('frente', 26.3, 27.3, 0.3, 2.7, 0.215, 'ESTAMPAMOS TUS IDEAS', {fondo: 0x1f2a63, tinta: 0xf0c33a});
  const cols = [0xc33a3f, 0xe5e5e0, 0x3f6f4a, 0x2f4d86, 0xd9a52b];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) camiseta(24.25 + i * 0.44, 1.35 + j * 0.8, 0.7, cols[(i + j * 2) % 5], null);
  // Corner cafe
  ventana('frente', 28.25, 32.85, 0.05, 2.8, 0.3, {vidrio: 0x2e3634, marco: NEGRO, nx: 4});
  aviso('frente', 28.6, 29.9, 2.05, 2.5, 0.2, 'CINNABON', {fondo: 0x1d3f77, tinta: 0xffffff});

  // ---------- FASCIA AND SIGNS ----------
  vol(0, 33.2, 2.9, 3.95, -0.15, 0.3, 'liso', BLANCO);
  cuad([13.6, 2.89, 0.3], [15.7, 2.89, 0.3], [15.7, 2.89, 2.2], [13.6, 2.89, 2.2], 'liso', BLANCO);
  caja(0, 33.2, 3.95, 4.02, -0.22, 0.1, 'liso', 0xbfc1c3);
  const letrero = (a, b, y0, y1, t, f, k, s) => {
    vol(a, b, y0, y1, -0.15 - s, -0.15, 'liso', f);
    aviso('frente', a + 0.03, b - 0.03, y0 + 0.03, y1 - 0.03, -0.165 - s, t, {fondo: f, tinta: k});
  };
  letrero(0.9, 4.8, 2.92, 3.8, 'servientrega', 0x2fa84a, 0xffffff, 0.1);
  letrero(5.35, 8.3, 2.95, 3.5, 'envia', 0xc8232c, 0xffffff, 0.12);
  letrero(9.5, 11.45, 3.0, 3.55, 'DROGUERIA', 0xeeeeec, 0xc8232c, 0.14);
  letrero(11.45, 12.75, 3.0, 3.55, 'DISNEY', 0x2a8064, 0xffffff, 0.14);
  letrero(20.5, 22.05, 3.4, 3.88, 'T-SHIRT', 0xd2312b, 0xf8d13c, 0.18);
  letrero(20.85, 21.85, 2.95, 3.4, 'lab', 0xf2c230, 0x27378c, 0.2);
  // spotlight on the fascia
  caja(15.45, 15.65, 3.3, 3.85, -0.4, -0.15, 'metal', OSC);

  // ---------- GLAZED MEZZANINE ----------
  caja(0, 33.2, 2.9, 5.85, 0.02, 16.6, 'liso', BLANCO);
  const mez = [
    [0.35, 2.85, VID, 1], [2.95, 5.25, VID, 1], [5.35, 6.15, VID, 1], [6.25, 7.85, 0x7d8a8d, 1], [7.95, 8.9, 0x7d8a8d, 1],
    [9.1, 10.95, PERS, 1], [11.0, 11.5, 0x59636a, 1], [11.6, 12.55, PERS, 1], [12.65, 14.25, PERS, 1], [14.3, 14.85, 0x59636a, 1], [14.9, 15.7, PERS, 1],
    [15.95, 16.95, PERS, 1], [17.0, 17.4, 0x59636a, 1], [17.45, 19.3, PERS, 1], [19.4, 21.65, PERS, 1],
    [21.95, 26.75, 0x4b5760, 2],
    [27.2, 29.35, 0x587056, 1], [29.45, 31.65, 0x587056, 1], [31.75, 33.1, 0x587056, 1]
  ];
  for (const [a, b, v, n] of mez) ventana('frente', a, b, 4.05, 5.75, 0.02, {vidrio: v, marco: MARCO, grosor: 0.06, nx: n});
  for (const c of [0.02, 8.93, 15.72, 21.7, 26.83]) caja(c, c + 0.26, 4.0, 5.85, -0.12, 0.02, 'liso', BLANCO);
  aviso('frente', 22.1, 24.7, 4.15, 5.7, -0.07, '¡PONTE CREATIVO Y ESTAMPALO!', {fondo: 0x272c50, tinta: 0xf3c9a0});
  aviso('frente', 24.7, 26.6, 4.15, 5.7, -0.07, 'ESCANEA AQUI', {fondo: 0x272c50, tinta: 0xffffff});
  pano('frente', 24.95, 25.8, 4.35, 5.2, -0.08, 'liso', 0xe8e8e8);
  rejilla(25.0, 25.75, 4.4, 5.15, 5, 5, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 5 + i * j) % 2 === 0) pano('frente', a0, a1, y0, y1, -0.09, 'liso', 0x272c50);
  }, {margenX: 0, margenY: 0});
  // sloping glass canopy up to the set-back walls
  inclinado(0, 33.2, 5.87, -0.4, 6.35, 1.2, 'vidrio', 0x596166);
  cuad([0, 5.85, -0.4], [33.2, 5.85, -0.4], [33.2, 5.85, 0.05], [0, 5.85, 0.05], 'metal', 0x6a6e70);
  caja(0, 33.2, 5.8, 5.89, -0.45, -0.38, 'metal', 0x54585b);
  for (let i = 0; i <= 28; i++) {
    const x = 0.02 + i * 1.183;
    cuad([x, 5.89, -0.4], [x + 0.05, 5.89, -0.4], [x + 0.05, 6.37, 1.2], [x, 6.37, 1.2], 'metal', 0x3f4447);
  }
  for (const x of [0, 33.2]) cuad([x, 5.85, -0.4], [x, 5.85, 1.2], [x, 6.35, 1.2], [x, 5.86, -0.4], 'metal', 0x54585b);

  // ---------- LEFT BLOCK ----------
  const T1 = 11.6;
  caja(0, 2.5, 5.85, T1, 1.2, 2.6, 'concreto', GRIS);
  caja(6.4, 9.6, 5.85, T1, 1.2, 2.6, 'concreto', GRIS);
  caja(0, 9.6, 5.85, T1, 2.6, 9.6, 'concreto', GRIS);
  caja(0.95, 9.6, 5.85, T1, 9.6, 16.6, 'concreto', GRIS);
  caja(2.5, 6.4, 5.85, 6.7, 1.2, 2.6, 'concreto', GRIS);
  vol(2.5, 6.4, 8.95, 9.3, 1.2, 2.6, 'concreto', HORM);
  for (const y of [6.45, 9.15]) {
    // balcony tray with solid parapet
    vol(2.3, 6.75, y, y + 0.18, -0.35, 1.2, 'concreto', HORM);
    caja(2.3, 6.75, y + 0.18, y + 1.05, -0.35, -0.2, 'concreto', HORM);
    caja(2.3, 2.45, y + 0.18, y + 1.05, -0.2, 1.2, 'concreto', HORM);
    caja(6.6, 6.75, y + 0.18, y + 1.05, -0.2, 1.2, 'concreto', HORM);
    baranda('frente', 2.35, 6.7, y + 1.05, -0.22, {alto: 0.5, vidrio: 0x9fb0b2, color: 0x8b9294});
    baranda('izq', -0.2, 1.15, y + 1.05, 2.38, {alto: 0.5, vidrio: 0x9fb0b2, color: 0x8b9294});
    baranda('der', -0.2, 1.15, y + 1.05, 6.67, {alto: 0.5, vidrio: 0x9fb0b2, color: 0x8b9294});
    vol(3.75, 4.05, y + 0.32, y + 0.42, -0.5, -0.35, 'concreto', 0x7d7e7c);
    caja(2.45, 6.6, y + 0.18, y + 0.98, -0.2, 0.1, 'liso', 0x4b4336);
    hojas('x', 2.6, 6.5, y + 1.0, -0.12, 20, 0.45, 0.2);
    ventana('frente', 2.55, 6.35, y + 0.3, y + 2.35, 2.6, {vidrio: 0x4d595d, marco: MARCO, nx: 4});
  }
  vol(2.3, 6.6, 11.3, 11.65, -0.35, 2.6, 'concreto', HORM);
  caja(0.3, 0.9, T1, 12.4, 3.2, 3.8, 'concreto', GRIS);
  // rear-left side balconies
  for (const y of [5.85, 8.6]) {
    vol(0, 0.95, y, y + 0.9, 10.2, 14.2, 'concreto', HORM);
    baranda('izq', 10.25, 14.15, y + 0.9, 0.06, {alto: 0.45, vidrio: 0x9fb0b2, color: 0x8b9294});
    ventana('izq', 10.3, 14.1, y + 0.95, y + 2.45, 0.95, {vidrio: VID, marco: MARCO, nx: 3});
  }
  vol(0, 0.95, 11.3, T1, 10.2, 14.2, 'concreto', HORM);
  caja(9.6, 9.75, 7.9, 8.05, 5.5, 5.65, 'metal', 0x9a9c9c);

  // ---------- RECESSED LINK BETWEEN BLOCKS ----------
  techo(9.6, 15.8, 1.2, 8.5, 5.88, 'concreto', TECHO);
  caja(9.6, 15.8, 5.85, 8.3, 8.5, 16.6, 'concreto', GRIS);
  ventana('frente', 9.9, 12.9, 6.2, 7.75, 8.5, {vidrio: VID, marco: CLARO, nx: 2});
  ventana('frente', 13.1, 15.5, 6.2, 7.75, 8.5, {vidrio: VID, marco: CLARO, nx: 2});
  vol(9.6, 15.8, 8.3, 8.45, 8.25, 16.6, 'concreto', HORM);
  caja(13.9, 15.1, 8.45, 9.3, 10, 11.2, 'liso', 0x3b3f42);

  // ---------- RIGHT BLOCK ----------
  const T2 = 11.7;
  caja(15.8, 22.9, 5.85, T2, 1.2, 2.5, 'concreto', GRIS);
  caja(25.0, 33.2, 5.85, T2, 1.2, 2.5, 'concreto', GRIS);
  caja(15.8, 33.2, 5.85, T2, 2.5, 9.2, 'concreto', GRIS);
  caja(15.8, 31.6, 5.85, T2, 9.2, 16.6, 'concreto', GRIS);
  caja(31.6, 33.2, 5.85, 8.75, 9.2, 16.6, 'concreto', GRIS);
  caja(31.6, 33.2, 8.75, T2, 16.2, 16.6, 'concreto', GRIS);
  // slot windows in projecting white frames
  for (const y of [7.25, 9.85]) {
    const a = 20.5, b = 21.12, h = y + 1.3;
    vol(a, b, y, y + 0.1, 0.88, 1.2, 'liso', CLARO);
    vol(a, b, h - 0.1, h, 0.88, 1.2, 'liso', CLARO);
    caja(a, a + 0.1, y + 0.1, h - 0.1, 0.88, 1.2, 'liso', CLARO);
    caja(b - 0.1, b, y + 0.1, h - 0.1, 0.88, 1.2, 'liso', CLARO);
    ventana('frente', a + 0.1, b - 0.1, y + 0.1, h - 0.1, 1.2, {vidrio: 0x3d3a3a, marco: MARCO, grosor: 0.04});
  }
  // vertical recess with planted balconies
  for (const y of [6.45, 9.1]) {
    vol(22.9, 25.0, y, y + 0.15, 0.3, 2.5, 'concreto', HORM);
    vol(22.9, 25.0, y, y + 1.05, 0.25, 0.75, 'concreto', HORM);
    caja(22.9, 23.02, y + 0.15, y + 1.05, 0.75, 1.2, 'concreto', HORM);
    caja(24.88, 25.0, y + 0.15, y + 1.05, 0.75, 1.2, 'concreto', HORM);
    vol(23.8, 24.1, y + 0.55, y + 0.65, 0.12, 0.25, 'concreto', 0x74756f);
    ventana('frente', 22.95, 24.95, y + 0.2, y + 2.3, 2.5, {vidrio: 0x414c4c, marco: MARCO, nx: 2});
    caja(22.98, 24.92, y + 1.05, y + 1.35, 0.35, 0.7, 'liso', VERDE[2]);
    hojas('x', 22.7, 25.2, y + 1.1, 0.5, 34, 0.95, 0.75);
    hojas('x', 22.8, 25.1, y + 1.1, 0.3, 14, 0.35, 0.6);
  }
  vol(22.8, 25.1, 11.45, 11.85, 0.85, 2.5, 'concreto', HORM);
  // stair tower on the roof
  caja(16.2, 19.4, T2, 12.75, 2.2, 6.2, 'concreto', GRIS);
  caja(18.95, 19.55, T2, 12.6, 2.05, 2.2, 'liso', CLARO);
  ventana('der', 2.5, 4.6, 11.8, 12.6, 19.4, {vidrio: 0x6b4a3a, marco: CLARO, nx: 2});
  // left flank of the right block
  ventana('izq', 2.6, 5.0, 6.5, 7.9, 15.8, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 2.6, 4.8, 9.1, 10.6, 15.8, {vidrio: 0x3c4649, marco: MARCO, nx: 2});
  ventana('izq', 7.0, 7.6, 9.9, 11.1, 15.8, {vidrio: 0x3d3a3a, marco: CLARO, grosor: 0.1, saliente: 0.25});

  // ---------- RIGHT SIDE FACADE ----------
  ventana('der', 1.7, 8.8, 8.95, 11.25, 33.2, {vidrio: 0x76878c, marco: MARCO, nx: 4});
  aviso('der', 1.9, 3.1, 9.0, 9.5, 33.28, 'SE ARRIENDA', {fondo: 0x2f9a4a, tinta: 0xffffff});
  ventana('der', 1.7, 15.8, 7.2, 8.45, 33.2, {vidrio: VID, marco: MARCO, nx: 8});
  // recessed upper terrace with pergola
  ventana('der', 9.6, 15.9, 8.85, 11.0, 31.6, {vidrio: VID, marco: MARCO, nx: 4});
  vol(32.9, 33.2, 11.2, T2, 9.2, 16.2, 'concreto', GRIS);
  for (let i = 0; i < 9; i++) vol(31.6, 32.9, 11.3, T2, 9.7 + i * 0.75, 9.85 + i * 0.75, 'concreto', HORM);
  baranda('der', 9.25, 16.15, 8.75, 33.12, {alto: 0.95, vidrio: 0x9fb0b2, color: 0x6d7476});
  // long planter
  vol(33.2, 33.8, 6.35, 7.3, 1.3, 16.2, 'concreto', HORM);
  caja(33.25, 33.72, 7.3, 7.6, 1.4, 16.1, 'liso', VERDE[2]);
  hojas('z', 1.5, 16.0, 7.35, 33.6, 80, 1.05, 0.35);
  hojas('z', 1.5, 16.0, 7.35, 33.72, 50, 0.45, 0.24);
  // mezzanine and ground floor on the side street
  for (let i = 0; i < 7; i++) {
    const z = 0.2 + i * 2.32;
    ventana('der', z, z + 2.2, 4.05, 5.75, 33.2, {vidrio: 0x587056, marco: MARCO});
    ventana('der', z, z + 2.2, 0.1, 2.75, 33.2, {vidrio: 0x2e3634, marco: NEGRO, nx: 2});
  }
  vol(33.2, 33.5, 5.85, 6.0, -0.4, 16.6, 'metal', 0x54585b);
  pano('der', 0, 16.6, 2.9, 3.95, 33.21, 'liso', BLANCO);
  // cafe canopy wrapping the corner
  vol(28.3, 33.95, 2.95, 3.07, -1.4, -0.15, 'metal', NEGRO);
  vol(33.2, 33.95, 2.95, 3.07, -0.15, 16.4, 'metal', NEGRO);
  inclinado(28.3, 33.9, 3.09, -1.4, 3.5, -0.16, 'vidrio', 0x3a4144);
  for (let i = 0; i < 7; i++) {
    const x = 28.35 + i * 0.9;
    cuad([x, 3.1, -1.4], [x + 0.05, 3.1, -1.4], [x + 0.05, 3.52, -0.16], [x, 3.52, -0.16], 'metal', NEGRO);
  }
  for (let i = 0; i < 6; i++) pano('frente', 28.35 + i * 0.93, 29.28 + i * 0.93, 2.72, 2.96, -1.38, 'liso', i % 2 ? 0xb9ab95 : 0x8f8471);
  for (const z of [-1.35, 4, 8, 12, 16.2]) caja(33.82, 33.9, 0, 2.95, z, z + 0.08, 'metal', NEGRO);
  caja(28.35, 28.43, 0, 2.95, -1.35, -1.27, 'metal', NEGRO);
  caja(33.86, 33.93, 3.07, 3.7, 0.8, 8.2, 'metal', 0x2a2f31);
  aviso('der', 0.85, 8.15, 3.1, 3.68, 33.945, 'AVOCALIA', {fondo: 0x2a2f31, tinta: 0xffffff});

  // ---------- LEFT SIDE / BACK ----------
  ventana('izq', 0.4, 3.4, 4.05, 5.6, 0, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0});
  const trasera = (a, b, y0, y1, n) => rejilla(a, b, y0, y1, n, 1, (a0, a1, b0, b1) =>
    ventana('fondo', a0, a1, b0, b1, 16.6, {vidrio: VID, marco: CLARO, nx: 2, saliente: 0}), {margenX: 0.5, margenY: 0});
  trasera(0.95, 9.6, 6.9, 8.3, 3);
  trasera(0.95, 9.6, 9.6, 11.0, 3);
  trasera(9.6, 15.8, 6.4, 7.7, 2);
  trasera(15.8, 33.2, 6.9, 8.3, 6);
  trasera(15.8, 31.6, 9.6, 11.0, 5);
  trasera(0, 33.2, 4.2, 5.5, 11);
  for (const x of [4, 14.2, 25]) pano('fondo', x, x + 1.1, 0, 2.2, 16.595, 'metal', 0x6b6f72);

  // ---------- ROOFS ----------
  techo(0.25, 9.35, 2.7, 9.5, T1 + 0.02, 'concreto', TECHO);
  techo(1.2, 9.35, 9.5, 16.35, T1 + 0.02, 'concreto', TECHO);
  techo(16.05, 32.9, 2.6, 9.1, T2 + 0.02, 'concreto', TECHO);
  techo(16.05, 31.4, 9.1, 16.35, T2 + 0.02, 'concreto', TECHO);
  const borde = (x0, x1, z0, z1, y) => caja(x0, x1, y, y + 0.14, z0, z1, 'concreto', HORM);
  borde(0, 2.3, 1.2, 1.4, T1); borde(6.6, 9.6, 1.2, 1.4, T1);
  borde(9.4, 9.6, 1.4, 16.6, T1); borde(0, 0.2, 1.4, 9.6, T1); borde(0.95, 9.4, 16.4, 16.6, T1);
  borde(15.8, 22.8, 1.2, 1.4, T2); borde(25.1, 33.2, 1.2, 1.4, T2);
  borde(15.8, 16.0, 1.4, 16.6, T2); borde(33.0, 33.2, 1.4, 9.2, T2); borde(16.0, 33.2, 16.4, 16.6, T2);
  caja(27, 28.4, T2, 12.3, 10, 11.4, 'metal', 0x9a9ea0);
  caja(5, 6.2, T1, 12.2, 11, 12.2, 'metal', 0x9a9ea0);
}
