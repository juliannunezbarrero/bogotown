export const medidas = { ancho: 71.1, fondo: 55.8, alto: 50.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GL = 0x6a9aa8, GLD = 0x1f3a42, GLB = 0x2c4a50, MU = 0x35535c;
  const CO = 0xbcbcbb, CL = 0xc9c9c8, CS = 0x9c9c9b, ST = 0x827d79, DK = 0x2a2d2f, RF = 0x8b8a86;
  const Y0 = 7.6, Y1 = 46.6, ROWS = 22, RH = (Y1 - Y0) / ROWS;

  // ---------- Base of the tower (set back below the curtain wall) ----------
  caja(5.2, 60.8, 0, Y0, 4, 26, 'concreto', CO);
  caja(1.1, 42, 0, Y0, 1.9, 4, 'concreto', CO);
  caja(45.2, 60.8, 0, Y0, 1.9, 4, 'concreto', CO);
  cuad([1.1, 0, 4], [5.2, 0, 26], [5.2, Y0, 26], [1.1, Y0, 4], 'concreto', CS);

  // ---------- Tower: main glass volume, dark slit, left glass volume ----------
  caja(21.6, 60.8, Y0, Y1, 0.1, 26, 'vidrio', GL);
  caja(20, 21.6, Y0 - 0.1, Y1, 1.9, 26, 'vidrio', GLD);
  caja(9.3, 20, Y0, Y1, 1.25, 26, 'vidrio', GL);
  pano('frente', 0.5, 9.3, Y0, Y1, 1.25, 'vidrio', GL);
  cuad([0.5, Y0, 1.25], [5.2, Y0, 26], [5.2, Y1, 26], [0.5, Y1, 1.25], 'concreto', CS);
  cuad([5.2, Y0, 26], [9.3, Y0, 26], [9.3, Y1, 26], [5.2, Y1, 26], 'concreto', CS);
  cuad([0.5, Y0, 1.25], [9.3, Y0, 1.25], [9.3, Y0, 26], [5.2, Y0, 26], 'liso', DK);
  cuad([0.5, Y1, 1.25], [9.3, Y1, 1.25], [9.3, Y1, 26], [5.2, Y1, 26], 'concreto', RF);
  techo(9.3, 60.8, 2, 26, Y1 + 0.02, 'concreto', RF);

  // Dark soffits
  caja(21.6, 60.8, Y0 - 0.12, Y0 + 0.05, 0.08, 2, 'liso', DK);
  caja(0.75, 20, Y0 - 0.12, Y0 + 0.05, 1.23, 2, 'liso', DK);

  // Curtain wall grid on the front
  const reticula = (a, b, z, n) => {
    for (let i = 0; i <= n; i++) {
      const x = a + 0.03 + (b - a - 0.06) * i / n;
      caja(x - 0.03, x + 0.03, Y0, Y1, z - 0.05, z + 0.02, 'metal', MU);
    }
    for (let j = 0; j <= ROWS; j++) {
      const y = Y0 + RH * j, h = j % 2 === 0 ? 0.045 : 0.025;
      caja(a, b, y - h, y + h, z - 0.05, z + 0.02, 'metal', MU);
    }
  };
  reticula(21.6, 60.8, 0.1, 28);
  reticula(0.5, 20, 1.25, 14);
  for (let j = 1; j < 11; j++) {
    const y = Y0 + 2 * RH * j;
    caja(20, 21.6, y - 0.04, y + 0.04, 1.86, 1.95, 'metal', MU);
  }

  // ---------- Right side of the tower ----------
  // dark return, concrete pier, glass grid, pale cornice
  pano('der', 0.1, 1.6, Y0, Y1, 60.82, 'vidrio', GLD);
  caja(60.2, 61.1, 20.2, Y1 + 0.6, 1.6, 4.2, 'concreto', CL);
  for (let j = 0; j < 8; j++) {
    const y = 20.3 + 2 * RH * j;
    if (y < Y1) caja(61.05, 61.12, y, y + 0.05, 1.6, 4.2, 'liso', CS);
  }
  for (let i = 0; i <= 15; i++) {
    const z = 4.25 + 21.65 * i / 15;
    caja(60.75, 60.86, 20.3, Y1, z - 0.03, z + 0.03, 'metal', MU);
  }
  for (let j = 8; j < ROWS; j++) {
    const y = Y0 + RH * j;
    caja(60.75, 60.86, y - 0.03, y + 0.03, 4.2, 26, 'metal', MU);
  }
  caja(60.2, 61.05, Y1 - 0.9, Y1 + 0.6, 4.2, 26, 'concreto', CL);

  // ---------- Left oblique side: ribbon windows ----------
  const obl = (t, y) => [0.5 + 4.7 * t - 0.05, y, 1.25 + 24.75 * t + 0.01];
  for (let f = 0; f < 11; f++) {
    const y = Y0 + 2 * RH * f + 1.1;
    for (let k = 0; k < 6; k++) {
      const t0 = 0.05 + k * 0.152, t1 = t0 + 0.135;
      cuad(obl(t0, y), obl(t1, y), obl(t1, y + 1.8), obl(t0, y + 1.8), 'vidrio', GLB);
    }
  }

  // ---------- Back of the tower ----------
  pano('fondo', 9.3, 60.8, Y0, Y1, 26.03, 'concreto', CS);
  for (let f = 0; f < 11; f++) {
    const y = Y0 + 2 * RH * f + 1.1;
    for (let k = 0; k < 9; k++) {
      const x = 7 + k * 5.9;
      ventana('fondo', x, x + 5.2, y, y + 1.8, 26.04, {vidrio: GLB, marco: MU, nx: 3});
    }
  }

  // ---------- Tower top ----------
  caja(21.6, 60.8, Y1, Y1 + 0.3, 0.06, 0.5, 'metal', 0x9aa5a8);
  caja(0.75, 20, Y1, Y1 + 0.3, 1.2, 1.65, 'metal', 0x9aa5a8);
  caja(20, 21.6, Y1, Y1 + 0.3, 1.88, 2.3, 'metal', DK);
  caja(5.3, 60.8, Y1, Y1 + 0.6, 25.7, 26, 'concreto', CL);
  cuad([0.55, Y1, 1.3], [5.25, Y1, 26], [5.25, Y1 + 0.5, 26], [0.55, Y1 + 0.5, 1.3], 'concreto', CL);
  caja(30, 45, Y1, 49.6, 11, 20, 'concreto', CS);
  caja(29.8, 45.2, 49.6, 49.8, 10.8, 20.2, 'concreto', CL);
  caja(33, 36, 49.8, 50.2, 13, 16, 'metal', 0x777b7d);
  for (let k = 0; k < 3; k++) caja(49 + k * 3, 51 + k * 3, Y1, Y1 + 1.8, 14, 17, 'metal', 0x9a9d9e);
  caja(58.6, 59.4, Y1, Y1 + 2.7, 8, 8.8, 'metal', 0x85888a);
  caja(58.7, 59.3, Y1, Y1 + 2.5, 11, 11.6, 'metal', 0x85888a);
  // Green rooftop sign (lettering only partly legible in the photos)
  aviso('frente', 2, 18.5, 45, 46.5, 1.15, 'Seguros Bolívar', {fondo: 0x7fa3ab, tinta: 0x17573a});

  // ---------- Tower ground floors ----------
  // Upper ribbon windows under the overhang
  ventana('frente', 7.5, 38, 5.5, 7.3, 1.9, {vidrio: GLB, marco: DK, nx: 20});
  ventana('frente', 46.8, 60.7, 5.5, 7.3, 1.9, {vidrio: GLB, marco: DK, nx: 9});
  ventana('frente', 1.8, 4.2, 5.5, 7.2, 1.9, {vidrio: GLB, marco: DK, nx: 2});
  // Grey stone plinths and piers
  const piedra = (a, b, h) => caja(a, b, 0, h, 1.8, 2, 'liso', ST);
  piedra(1.1, 6.5, 2.9);
  piedra(38, 42, 3.4);
  piedra(45.2, 48.5, 3.6);
  piedra(54.6, 60.8, 3.6);
  // Left shopfronts
  const locales = [[7, 12.4], [13.2, 18.6], [19.4, 24.8], [25.6, 31], [31.8, 37.4]];
  for (let i = 0; i < locales.length; i++) {
    const a = locales[i][0], b = locales[i][1];
    ventana('frente', a, b, 0.5, 3.3, 1.9, {vidrio: GLB, marco: DK, nx: 4, ny: 2});
    caja(a, b, 0, 0.5, 1.82, 2, 'liso', ST);
    caja(b, b + 0.8, 0, 3.4, 1.8, 2, 'liso', ST);
  }
  aviso('frente', 13.4, 18.4, 3.6, 4.4, 1.87, 'Bancolombia', {fondo: 0xc4c4c3, tinta: 0x3a3a3a});
  aviso('frente', 19.6, 24.6, 3.6, 4.4, 1.87, 'Bancolombia', {fondo: 0xc4c4c3, tinta: 0x3a3a3a});
  aviso('frente', 26, 35, 3.5, 4.5, 1.87, 'Banco de Occidente', {fondo: 0xd4d5d5, tinta: 0x2a3b55});
  // Tall recessed entrance
  ventana('frente', 42.1, 45.1, 0, 7.4, 3.98, {vidrio: GLD, marco: DK, nx: 3, ny: 4});
  caja(42, 45.2, 3.5, 3.8, 2.6, 4, 'metal', DK);
  caja(43.3, 43.8, 0, Y0, 2.3, 2.8, 'liso', DK);
  // Right shopfront
  ventana('frente', 48.6, 54.5, 0.1, 3.5, 1.9, {vidrio: GLD, marco: DK, nx: 4, ny: 2});
  caja(45.2, 60.8, 5.2, 5.35, 1.8, 2, 'concreto', CL);
  aviso('frente', 55.6, 57, 1.6, 3, 1.77, 'P', {fondo: 0xe6e6e6, tinta: 0x23438a});

  // ---------- Low concrete block on the right ----------
  caja(60.8, 69.3, 0, 20.3, 3.4, 26.7, 'concreto', CS);
  caja(67.7, 69.3, 0, 20.3, 1.9, 3.4, 'concreto', CO);
  caja(60.8, 67.7, 18.1, 20.3, 1.9, 3.4, 'concreto', CO);
  // Three solid balconies with recessed glazing
  const antep = [[7.4, 9.7], [11.1, 13.2], [14.7, 16.7]];
  const vanos = [[9.7, 11.1], [13.2, 14.7], [16.7, 18.1]];
  for (let i = 0; i < 3; i++) {
    const a = antep[i], v = vanos[i];
    caja(60.8, 68.1, a[0], a[1], 1.1, 3.4, 'concreto', CL);
    caja(60.8, 68.1, a[0] - 0.08, a[0] + 0.02, 1.15, 3.4, 'liso', DK);
    caja(60.8, 68.13, a[1] - 0.12, a[1] + 0.03, 1.06, 1.4, 'concreto', CO);
    ventana('frente', 60.9, 67.6, v[0], v[1], 3.38, {vidrio: GL, marco: DK, nx: 5});
  }
  // Ribbon window, sign band and bank branch
  caja(60.8, 67.7, 5.4, 7.35, 2.3, 3.4, 'vidrio', GLB);
  for (let i = 1; i < 5; i++) {
    const x = 60.8 + 6.9 * i / 5;
    caja(x - 0.03, x + 0.03, 5.4, 7.35, 2.25, 2.35, 'metal', DK);
  }
  caja(60.8, 67.7, 3.8, 5.4, 1.9, 3.4, 'concreto', CO);
  aviso('frente', 62.6, 66.6, 4.15, 4.95, 1.87, 'Bancolombia', {fondo: 0xc4c4c3, tinta: 0x2b2b2b});
  ventana('frente', 60.9, 67.6, 0.05, 3.8, 3.36, {vidrio: GLB, marco: DK, nx: 6, ny: 2});
  caja(67.65, 69.32, 0, 3.6, 1.82, 3.4, 'liso', ST);
  // Blank side wall: panel joints
  for (let j = 1; j < 6; j++) {
    const y = 3.6 * j - 0.1;
    caja(69.25, 69.33, y, y + 0.07, 1.95, 26.7, 'liso', 0x7d7d7c);
  }
  for (let k = 1; k < 4; k++) {
    const z = 1.9 + 6.2 * k;
    caja(69.25, 69.32, 0, 20.3, z, z + 0.05, 'liso', 0x868685);
  }
  // Block roof and parapet
  techo(61.1, 69, 4.2, 26.4, 20.33, 'concreto', RF);
  caja(69, 69.3, 20.3, 20.7, 1.9, 26.7, 'concreto', CO);
  caja(61.1, 69, 20.3, 20.7, 1.9, 2.2, 'concreto', CO);
  caja(60.8, 69, 20.3, 20.7, 26.4, 26.7, 'concreto', CO);
  caja(65, 67, 20.3, 21.8, 14, 16.5, 'metal', 0x8b8e90);
  // Back of the block
  for (let f = 0; f < 3; f++)
    ventana('fondo', 62, 68, 9 + 3.6 * f, 10.8 + 3.6 * f, 26.7, {vidrio: GLB, marco: DK, nx: 4});

  // ---------- Low rear volume (inferred) ----------
  caja(11, 69.2, 0, 7.5, 26, 27, 'concreto', CS);
  caja(11, 70.7, 0, 7.5, 27, 52.2, 'concreto', CS);
  caja(14.4, 68.6, 0, 7.5, 52.2, 54.8, 'concreto', CS);
  cuad([5.3, 0, 26], [11, 0, 52.1], [11, 7.5, 52.1], [5.3, 7.5, 26], 'concreto', CS);
  cuad([5.3, 7.5, 26], [11, 7.5, 26], [11, 7.5, 52.1], [8.2, 7.5, 39.2], 'concreto', RF);
  techo(11, 70.7, 27, 52.2, 7.53, 'concreto', RF);
  caja(70.4, 70.7, 7.5, 8.2, 27, 52.2, 'concreto', CO);
  caja(14.4, 68.6, 7.5, 8.2, 54.5, 54.8, 'concreto', CO);
  rejilla(16, 67, 4.4, 6.4, 10, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 54.8, {vidrio: GLB, marco: DK, nx: 3});
  }, {margenX: 0.5, margenY: 0.1});
  for (let k = 0; k < 5; k++)
    ventana('der', 29 + k * 4.6, 32.2 + k * 4.6, 4.4, 6.3, 70.7, {vidrio: GLB, marco: DK, nx: 2});
  caja(36, 42, 0, 3.6, 54.75, 54.88, 'metal', 0x6d7173);
}
