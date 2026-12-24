export const medidas = { ancho: 60.3, fondo: 28.3, alto: 35.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 0.75, G = 2.3, ZB = 24;
  const PIEDRA = 0xbdb9b3, CLARO = 0xdad8d4, JUNTA = 0x8d8984, CONC = 0x8f897e, GRIS = 0x85857f;
  const VID = 0x4f7d9c, VOSC = 0x2c4656, MARCO = 0x39424a, ALU = 0xc9ced1, NEGRO = 0x1d2226;
  const sill = k => 8.9 + 3.5 * k;
  const sg = c => (c === 'frente' || c === 'izq') ? -1 : 1;

  // box attached to a wall plane, projecting s metres outwards
  function bx(c, a0, a1, y0, y1, p, s, m, col){
    const q = p + sg(c) * s, lo = Math.min(p, q), hi = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, col);
    else caja(lo, hi, y0, y1, a0, a1, m, col);
  }
  // stone joints
  function juntas(c, a0, a1, y0, y1, p, nx, ny){
    const q = p + sg(c) * 0.015;
    for (let i = 1; i < nx; i++){
      const a = a0 + (a1 - a0) * i / nx;
      pano(c, a - 0.012, a + 0.012, y0, y1, q, 'liso', JUNTA);
    }
    for (let j = 1; j < ny; j++){
      const y = y0 + (y1 - y0) * j / ny;
      pano(c, a0, a1, y - 0.012, y + 0.012, q, 'liso', JUNTA);
    }
  }
  // horizontal curtain-wall strip of storey k, with the stone spandrel above it
  function banda(c, a0, a1, k, p, n, sinAntepecho){
    const s = sill(k), o = sg(c);
    pano(c, a0, a1, s, s + 2.4, p + o * 0.03, 'vidrio', VID);
    bx(c, a0, a1, s - 0.04, s + 0.05, p, 0.12, 'metal', MARCO);
    bx(c, a0, a1, s + 0.38, s + 0.44, p, 0.09, 'metal', MARCO);
    bx(c, a0, a1, s + 2.02, s + 2.09, p, 0.12, 'metal', MARCO);
    for (let i = 0; i <= n; i++){
      const a = Math.min(a1 - 0.06, Math.max(a0, a0 + (a1 - a0) * i / n - 0.03));
      bx(c, a, a + 0.06, s, s + 2.4, p, 0.08, 'metal', ALU);
    }
    if (!sinAntepecho){
      bx(c, a0, a1, s + 2.4, s + 2.78, p, 0.05, 'liso', CLARO);
      juntas(c, a0, a1, s + 2.78, s + 3.46, p, n, 1);
    }
  }

  // ---------- LOWER VOLUMES ----------
  caja(4.9, 54.5, 0, 7.5, 7, ZB, 'concreto', PIEDRA);
  caja(4.9, 26.7, 0, 7.5, G, 7, 'concreto', PIEDRA);
  caja(26.7, 34, 0, 7.5, 4, 7, 'concreto', PIEDRA);
  caja(34, 39.7, 0, 7.5, G, 7, 'concreto', PIEDRA);
  caja(39.7, 44.4, 3.9, 7.5, G, 7, 'concreto', PIEDRA);
  caja(44.4, 54.5, 0, 7.5, G, 7, 'concreto', PIEDRA);
  caja(0.3, 4.9, 0, 5.6, G, 27.5, 'concreto', PIEDRA);
  caja(54.5, 60, 0, 5.4, G, 27.5, 'concreto', PIEDRA);
  caja(4.9, 54.5, 0, 5.4, ZB, 27.5, 'concreto', CONC);
  techo(0.4, 4.6, 2.5, 27.3, 5.63, 'concreto', 0x77756f);
  techo(54.9, 59.8, 2.5, 27.3, 5.43, 'concreto', 0x77756f);

  // ---------- UPPER VOLUMES ----------
  caja(4.9, 54.5, 7.5, 12.4, F, ZB, 'concreto', PIEDRA);
  caja(4.9, 15.1, 12.4, 22.9, F, ZB, 'concreto', PIEDRA);
  caja(15.1, 25.6, 12.4, 33, F, ZB, 'concreto', PIEDRA);
  caja(25.6, 50.5, 12.4, 33, F + 3.4, ZB, 'concreto', PIEDRA);
  caja(45, 50.5, 12.4, 28.8, F, F + 3.4, 'concreto', PIEDRA);
  caja(25.6, 50.5, 28.8, 33, F, F + 3.4, 'concreto', PIEDRA);
  caja(50.5, 54.5, 12.4, 15.9, F, ZB, 'concreto', PIEDRA);
  caja(50.5, 54.5, 15.9, 33, F + 2.2, ZB, 'concreto', PIEDRA);
  // soffits
  cuad([4.9, 7.49, F], [54.5, 7.49, F], [54.5, 7.49, G], [4.9, 7.49, G], 'liso', 0xb4b2ad);
  cuad([26.7, 7.49, G], [34, 7.49, G], [34, 7.49, 4], [26.7, 7.49, 4], 'liso', 0xa5a39e);
  cuad([26.6, 28.79, F], [45, 28.79, F], [45, 28.79, F + 3.4], [26.6, 28.79, F + 3.4], 'liso', 0xc6c2ba);
  // white fascia and stone course under the first glass strip
  bx('frente', 4.9, 54.5, 7.5, 7.95, F, 0.1, 'liso', 0xe6e6e4);
  juntas('frente', 4.9, 54.5, 7.95, 8.84, F, 36, 1);
  bx('izq', F, F + 1.6, 7.5, 7.95, 4.9, 0.1, 'liso', 0xe6e6e4);
  bx('der', F, F + 3.4, 7.5, 7.95, 54.5, 0.1, 'liso', 0xe6e6e4);

  // ---------- GLASS STRIPS, MAIN FACADE ----------
  for (let k = 0; k <= 3; k++){
    banda('frente', 4.9, 15.1, k, F, 7);
    banda('izq', F, F + 1.6, k, 4.9, 1);
  }
  banda('frente', 15.8, 54.5, 0, F, 24);
  for (let k = 1; k <= 5; k++) banda('frente', 15.8, 25.6, k, F, 6);
  banda('frente', 15.8, 50.5, 6, F, 21, true);
  juntas('frente', 26.6, 50.5, 28.8, 29.85, F, 15, 1);
  bx('frente', 26.6, 50.5, 28.8, 29.15, F, 0.05, 'liso', CLARO);
  banda('frente', 50.5, 54.5, 1, F, 3);
  banda('der', F, F + 3.4, 0, 54.5, 2);
  banda('der', F, F + 3.4, 1, 54.5, 2);
  for (let k = 2; k <= 6; k++){
    banda('frente', 50.5, 54.5, k, F + 2.2, 3, k === 6);
    banda('der', F, F + 2.2, k, 50.5, 1, k === 6);
    banda('der', F + 2.2, F + 3.4, k, 54.5, 1, k === 6);
  }

  // curved facade behind the big frame, storeys 4 to 8
  const zc = x => x >= 45 ? F : F + 3.2 * Math.pow((45 - x) / 18.4, 2);
  const N = 15, X0 = 26.6, X1 = 50.5;
  const tira = (xa, xb, y0, y1, d, m, col) =>
    cuad([xa, y0, zc(xa) - d], [xb, y0, zc(xb) - d], [xb, y1, zc(xb) - d], [xa, y1, zc(xa) - d], m, col);
  for (let k = 1; k <= 5; k++){
    const s = sill(k);
    for (let i = 0; i < N; i++){
      const xa = X0 + (X1 - X0) * i / N, xb = X0 + (X1 - X0) * (i + 1) / N;
      tira(xa, xb, s, s + 2.4, 0.03, 'vidrio', VID);
      tira(xa, xb, s - 0.02, s + 0.08, 0.1, 'metal', MARCO);
      tira(xa, xb, s + 0.38, s + 0.44, 0.08, 'metal', MARCO);
      tira(xa, xb, s + 2.02, s + 2.1, 0.1, 'metal', MARCO);
      caja(xa, xa + 0.06, s, s + 2.4, zc(xa) - 0.09, zc(xa) + 0.05, 'metal', ALU);
      if (k < 5){
        tira(xa, xb, s + 2.4, s + 2.78, 0.06, 'liso', CLARO);
        tira(xa, xb, s + 2.78, s + 3.5, 0.03, 'concreto', PIEDRA);
        tira(xa, xa + 0.025, s + 2.78, s + 3.5, 0.045, 'liso', JUNTA);
      }
    }
  }
  // terraces
  baranda('frente', 26.6, 41, 12.4, F + 0.12, {alto: 0.9, color: 0x4a5054, cada: 0.6});
  baranda('frente', 50.5, 54.4, 15.9, F + 0.12, {alto: 0.9, color: 0x6a7074, cada: 0.6});
  baranda('der', F + 0.12, F + 2.2, 15.9, 54.4, {alto: 0.9, color: 0x6a7074, cada: 0.6});
  for (let i = 0; i < 3; i++) caja(27.4 + i * 3.6, 28.6 + i * 3.6, 12.4, 12.95, 1.0, 1.4, 'liso', 0x47603a);

  // ---------- VERTICAL PIERS ----------
  caja(15.1, 15.8, 3.4, 35, F - 0.35, F, 'concreto', GRIS);
  caja(15.1, 15.8, 3.4, 7.5, F, G, 'concreto', GRIS);
  cuad([15.1, 3.4, F - 0.35], [15.8, 3.4, F - 0.35], [15.8, 3.4, G], [15.1, 3.4, G], 'liso', 0x6b6b66);
  caja(25.6, 26.6, 11.6, 29.9, 0.35, F + 3.5, 'concreto', 0xc4c0b9);
  cuad([25.6, 11.6, 0.35], [26.6, 11.6, 0.35], [26.6, 11.6, F], [25.6, 11.6, F], 'liso', 0x6d6963);
  juntas('frente', 25.6, 26.6, 11.6, 29.9, 0.35, 1, 16);
  juntas('der', 0.35, F + 3, 12.4, 28.8, 26.6, 3, 14);
  // hanging corner column, left
  caja(4.9, 5.6, 3.4, 7.5, F + 0.3, G, 'concreto', GRIS);
  cuad([4.9, 3.4, F + 0.3], [5.6, 3.4, F + 0.3], [5.6, 3.4, G], [4.9, 3.4, G], 'liso', 0x6b6b66);
  // corner column, right
  caja(53.3, 54.5, 0, 4.7, G - 0.5, G, 'concreto', GRIS);
  caja(53.8, 54.5, 4.7, 7.5, G - 0.4, G, 'concreto', GRIS);

  // ---------- GROUND FLOOR AND MEZZANINE ----------
  const mezz = (a0, a1, n) => {
    ventana('frente', a0, a1, 4.9, 7.25, G, {vidrio: VOSC, marco: ALU, nx: n, ny: 1});
    bx('frente', a0, a1, 5.3, 5.37, G, 0.09, 'metal', ALU);
    bx('frente', a0, a1, 4.4, 4.9, G, 0.08, 'liso', 0xd6d5d2);
  };
  mezz(5.7, 15.1, 7);
  mezz(36.2, 53.7, 11);

  // left low wing
  ventana('frente', 0.6, 4.0, 0.9, 3.8, G, {vidrio: 0x35647c, marco: ALU, nx: 3, ny: 1});
  bx('frente', 0.6, 4.0, 1.4, 1.47, G, 0.09, 'metal', ALU);
  juntas('frente', 0.3, 4.9, 3.9, 5.6, G, 4, 2);
  bx('frente', 0.3, 4.9, 5.5, 5.75, G, 0.06, 'concreto', 0xa7a39c);

  // showroom
  ventana('frente', 6.6, 10.1, 0.8, 3.7, G, {vidrio: VOSC, marco: ALU, nx: 3, ny: 1});
  ventana('frente', 10.2, 11.3, 0.8, 3.7, G, {vidrio: VOSC, marco: ALU});
  bx('frente', 6.6, 11.3, 1.25, 1.33, G, 0.09, 'metal', ALU);
  ventana('frente', 11.4, 12.45, 0.5, 3.6, G, {vidrio: 0x2f7fc0, marco: 0xe4e8ea});
  ventana('frente', 12.45, 13.5, 0.5, 3.6, G, {vidrio: 0x2f7fc0, marco: 0xe4e8ea});
  bx('frente', 11.55, 12.3, 1.6, 3.35, G, 0.08, 'liso', 0x1d74c4);
  bx('frente', 12.6, 13.35, 1.6, 3.35, G, 0.08, 'liso', 0x1d74c4);
  aviso('frente', 11.55, 12.3, 2.8, 3.2, G - 0.1, 'DIRECTV', {fondo: 0x1d74c4, tinta: 0xffffff});
  aviso('frente', 12.6, 13.35, 2.8, 3.2, G - 0.1, 'INTERNET', {fondo: 0x1d74c4, tinta: 0xffffff});
  aviso('frente', 11.3, 13.7, 3.88, 4.25, G - 0.03, 'SALA DE VENTAS', {fondo: PIEDRA, tinta: 0xffffff});
  juntas('frente', 5.0, 6.5, 0.6, 4.4, G, 2, 4);
  juntas('frente', 13.6, 18.6, 0.6, 3.4, G, 4, 3);

  // hanging granite box and louvre
  caja(16.2, 18.7, 3.4, 8.75, F - 0.15, G, 'concreto', 0xc2beb8);
  cuad([16.2, 3.4, F - 0.15], [18.7, 3.4, F - 0.15], [18.7, 3.4, G], [16.2, 3.4, G], 'liso', 0x77736d);
  juntas('frente', 16.2, 18.7, 3.4, 8.75, F - 0.15, 2, 6);
  pano('frente', 15.8, 16.2, 3.6, 7.45, G - 0.03, 'metal', NEGRO);

  // KM2 entrance
  ventana('frente', 18.75, 25.8, 3.75, 7.35, G, {vidrio: VOSC, marco: ALU, nx: 5, ny: 3});
  ventana('frente', 18.75, 20.4, 0.5, 3.7, G, {vidrio: 0x31545c, marco: 0xe4e8ea, nx: 1, ny: 2, grosor: 0.1});
  ventana('frente', 20.4, 24.2, 0.5, 3.4, G, {vidrio: 0x31545c, marco: 0xe4e8ea, nx: 4, ny: 1});
  ventana('frente', 24.2, 25.8, 0.5, 3.7, G, {vidrio: 0x31545c, marco: 0xe4e8ea, nx: 1, ny: 2, grosor: 0.1});
  bx('frente', 20.4, 24.2, 3.4, 3.7, G, 0.12, 'metal', 0xdfe3e5);
  bx('frente', 21.4, 23.2, 1.5, 1.62, G, 0.1, 'liso', 0xc33a2c);
  bx('frente', 20.75, 23.75, 5.55, 7.15, G, 0.13, 'liso', 0x29485e);
  aviso('frente', 20.75, 23.75, 5.55, 7.15, G - 0.15, 'KM²', {fondo: 0x29485e, tinta: 0xe3cf3a});
  bx('frente', 20.75, 23.75, 5.0, 5.5, G, 0.13, 'liso', 0x20323f);
  aviso('frente', 20.75, 23.75, 5.0, 5.5, G - 0.15, 'KM² Solutions', {fondo: 0x20323f, tinta: 0xffffff});
  juntas('frente', 25.85, 26.7, 0.5, 7.5, G, 1, 9);

  // recessed main portal 103-60
  ventana('frente', 26.8, 33.9, 3.4, 7.4, 4, {vidrio: 0x1f2c33, marco: ALU, nx: 6, ny: 4});
  ventana('frente', 26.8, 29.1, 0.5, 3.4, 4, {vidrio: 0x1f2c33, marco: ALU, nx: 3, ny: 1});
  ventana('frente', 29.1, 31.6, 0.5, 3.4, 4, {vidrio: 0x151d22, marco: 0xe0e4e6, nx: 2, ny: 1, grosor: 0.1});
  ventana('frente', 31.6, 33.9, 0.5, 3.4, 4, {vidrio: 0x1f2c33, marco: ALU, nx: 3, ny: 1});
  bx('frente', 27.7, 29.2, 3.5, 4.0, 4, 0.1, 'liso', 0x1f2c33);
  aviso('frente', 27.7, 29.2, 3.5, 4.0, 3.88, '103-60', {fondo: 0x1f2c33, tinta: 0xffffff});
  caja(34, 36.2, 0, 7.5, 1.1, G, 'concreto', 0xc2beb8);
  juntas('frente', 34, 36.2, 0, 7.5, 1.1, 2, 9);
  juntas('izq', 1.1, 4, 0.5, 7.5, 34, 3, 8);

  // entrance platforms and steps
  caja(18.7, 26.7, 0, 0.5, 1.6, G, 'concreto', 0x9a968e);
  caja(26.7, 34, 0, 0.5, 1.6, 4, 'concreto', 0x9a968e);
  caja(22.8, 25.4, 0, 0.33, 1.25, 1.6, 'concreto', 0x9a968e);
  caja(22.8, 25.4, 0, 0.17, 0.9, 1.25, 'concreto', 0x9a968e);
  caja(29.4, 33.8, 0, 0.33, 1.25, 1.6, 'concreto', 0x9a968e);
  caja(29.4, 33.8, 0, 0.17, 0.9, 1.25, 'concreto', 0x9a968e);

  // garage and right-hand ground floor
  pano('frente', 39.7, 44.4, 0, 3.9, 6.97, 'liso', 0x24211f);
  pano('der', G, 6.97, 0, 3.9, 39.72, 'liso', 0x4c4843);
  pano('izq', G, 6.97, 0, 3.9, 44.38, 'liso', 0x4c4843);
  cuad([39.7, 3.89, G], [44.4, 3.89, G], [44.4, 3.89, 7], [39.7, 3.89, 7], 'liso', 0x3b3835);
  bx('frente', 39.55, 39.7, 0, 3.95, G, 0.06, 'metal', ALU);
  bx('frente', 44.4, 44.55, 0, 3.95, G, 0.06, 'metal', ALU);
  bx('frente', 39.55, 44.55, 3.9, 4.0, G, 0.06, 'metal', ALU);
  for (let i = 0; i < 7; i++) caja(39.74 + i * 0.16, 39.78 + i * 0.16, 0, 3.89, 2.5, 2.54, 'metal', 0xd5d8d8);
  for (let j = 0; j < 4; j++) caja(39.7, 40.76, 0.3 + j * 1.1, 0.35 + j * 1.1, 2.5, 2.54, 'metal', 0xd5d8d8);
  ventana('frente', 38.2, 39.4, 1.4, 3.5, G, {vidrio: 0x1b2328, marco: MARCO});
  ventana('frente', 45.0, 50.0, 3.4, 3.9, G, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 50.2, 53.2, 3.4, 3.9, G, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});
  juntas('frente', 44.6, 53.3, 0.6, 3.3, G, 7, 3);
  bx('frente', 44.65, 45.6, 1.6, 3.1, G, 0.04, 'liso', 0xeeeeea);
  aviso('frente', 44.7, 45.55, 2.6, 3.05, G - 0.06, 'PROHIBIDO', {fondo: 0xeeeeea, tinta: 0x333333});
  // right low wing with service gate
  juntas('frente', 54.5, 57.1, 0.7, 5.3, G, 2, 5);
  juntas('frente', 58.4, 60, 0.7, 5.3, G, 2, 5);
  pano('frente', 57.2, 58.3, 0.6, 3.0, G - 0.02, 'metal', 0x2a2d2f);
  for (let i = 0; i <= 6; i++) bx('frente', 57.2 + i * 0.175, 57.25 + i * 0.175, 0.6, 3.0, G, 0.06, 'metal', 0xe0e2e2);
  bx('frente', 57.2, 58.3, 2.95, 3.05, G, 0.07, 'metal', 0xe0e2e2);
  bx('frente', 54.5, 60, 5.3, 5.5, G, 0.06, 'concreto', 0xa7a39c);

  // planters
  const jard = (a, b) => {
    caja(a, b, 0, 0.65, 0.95, G, 'concreto', 0x9b998c);
    caja(a + 0.12, b - 0.12, 0.65, 0.88, 1.07, 1.6, 'liso', 0x8f9a3c);
    caja(a + 0.12, b - 0.12, 0.65, 1.08, 1.6, G - 0.12, 'liso', 0x3d5a2e);
  };
  jard(0.4, 11.2); jard(13.7, 18.5); jard(26.8, 29.2); jard(44.7, 51.6); jard(54.7, 59.8);
  caja(11.2, 13.7, 0, 0.5, 0.95, G, 'concreto', 0x9b998c);
  for (let i = 0; i < 4; i++) caja(51.7, 53.3, 0, 0.17 * (i + 1), 0.95 + i * 0.3, G, 'concreto', 0x8c8f92);

  // ---------- LEFT SIDE ----------
  const zi = F + 1.6;
  bx('izq', zi, ZB, 5.6, 22.9, 4.9, 0.12, 'concreto', CONC);
  const cw = (ZB - zi) / 5;
  for (let i = 0; i < 5; i++){
    const a = zi + i * cw;
    bx('izq', a, a + 0.9, 5.6, 22.9, 4.78, 0.35, 'concreto', 0x9a9488);
    ventana('izq', a + 1.2, a + cw - 0.3, 5.8, 7.4, 4.78, {vidrio: VID, marco: ALU, nx: 3, ny: 1});
    for (let k = 0; k <= 3; k++)
      ventana('izq', a + 1.2, a + cw - 0.3, sill(k) - 0.1, sill(k) + 2.4, 4.78, {vidrio: VID, marco: ALU, nx: 3, ny: 2});
  }
  ventana('izq', 5, 9, 1.2, 3.6, 0.3, {vidrio: VOSC, marco: ALU, nx: 3, ny: 1});
  juntas('izq', 10, 27, 0, 5.6, 0.3, 11, 4);
  // tower end wall above the lower left block
  bx('izq', F, ZB, 22.9, 33.6, 15.1, 0.1, 'concreto', 0xa09a8e);
  for (let k = 4; k <= 6; k++) for (let i = 0; i < 3; i++)
    ventana('izq', 9 + i * 4.8, 12 + i * 4.8, sill(k), sill(k) + 2.2, 15, {vidrio: VID, marco: ALU, nx: 3, ny: 1});

  // ---------- RIGHT SIDE ----------
  const zd = F + 3.4;
  bx('der', zd, ZB, 5.4, 33.7, 54.5, 0.2, 'concreto', 0x9c9484);
  for (let i = 0; i < 4; i++){
    const a = zd + 1.5 + i * 4.7;
    ventana('der', a, a + 3.4, 5.7, 7.4, 54.7, {vidrio: VID, marco: ALU, nx: 3, ny: 1});
    for (let k = 0; k <= 6; k++)
      ventana('der', a, a + 3.4, sill(k) - 0.1, sill(k) + 2.3, 54.7, {vidrio: VID, marco: ALU, nx: 3, ny: 2});
  }
  juntas('der', G, 27.5, 0, 5.4, 60, 16, 4);

  // ---------- BACK ----------
  bx('fondo', 4.9, 54.5, 5.4, 22.9, ZB, 0.06, 'concreto', CONC);
  bx('fondo', 15.1, 54.5, 22.9, 33.5, ZB, 0.06, 'concreto', CONC);
  for (let k = 0; k <= 6; k++) for (let i = 0; i < 9; i++){
    const a = 5.6 + i * 5.45;
    if (k > 3 && i < 2) continue;
    ventana('fondo', a, a + 4.2, sill(k), sill(k) + 2.2, ZB + 0.06, {vidrio: VID, marco: ALU, nx: 3, ny: 1});
  }
  for (let i = 0; i < 6; i++)
    ventana('fondo', 7 + i * 8, 10 + i * 8, 2.4, 3.8, 27.5, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});

  // ---------- ROOFS ----------
  techo(5.2, 15, F + 0.3, ZB - 0.3, 22.93, 'concreto', 0x7c7a75);
  bx('frente', 4.9, 15.1, 22.85, 22.98, F, 0.1, 'metal', MARCO);
  baranda('frente', 5, 15, 22.9, F + 0.15, {alto: 0.9, color: 0x5a6064, cada: 0.8});
  techo(15.4, 54.2, F + 2.5, ZB - 0.3, 33.03, 'concreto', 0x7c7a75);
  // glazed parapet over the top storey
  caja(15.8, 50.5, 32.3, 33.9, F - 0.04, F + 0.3, 'vidrio', 0x3f5f7a);
  bx('frente', 15.8, 50.5, 32.92, 33.0, F, 0.1, 'metal', MARCO);
  bx('frente', 15.8, 50.5, 33.84, 33.94, F, 0.1, 'metal', MARCO);
  caja(50.2, 50.5, 32.3, 33.9, F + 0.3, F + 2.5, 'vidrio', 0x3f5f7a);
  caja(50.5, 54.5, 32.3, 33.5, F + 2.16, F + 2.5, 'vidrio', 0x3f5f7a);
  caja(15.1, 54.5, 33, 33.5, ZB - 0.25, ZB, 'concreto', CONC);
  // plant rooms
  caja(27, 41, 33, 35.4, 11, 19, 'concreto', 0x99948a);
  techo(27.2, 40.8, 11.2, 18.8, 35.43, 'concreto', 0x716f6a);
  for (let i = 0; i < 4; i++) pano('frente', 28 + i * 3.3, 30.2 + i * 3.3, 33.6, 34.9, 10.97, 'metal', 0x5d6265);
  caja(44, 48, 33, 34.4, 14, 18, 'metal', 0x9da2a4);
  caja(8, 11, 22.9, 24, 12, 16, 'metal', 0x9da2a4);

  // concrete pergola crowning the facade
  const PG = 0xa89a82, zp0 = F - 0.1, zp1 = F + 6.4;
  caja(15.1, 15.8, 33, 35, F, zp1, 'concreto', PG);
  caja(15.1, 47.6, 35, 35.8, zp0, zp0 + 0.6, 'concreto', PG);
  caja(15.1, 47.6, 35, 35.8, zp1 - 0.6, zp1, 'concreto', PG);
  cuad([15.1, 35, zp0], [47.6, 35, zp0], [47.6, 35, zp0 + 0.6], [15.1, 35, zp0 + 0.6], 'concreto', 0x8a7d68);
  cuad([15.1, 35, zp1 - 0.6], [47.6, 35, zp1 - 0.6], [47.6, 35, zp1], [15.1, 35, zp1], 'concreto', 0x8a7d68);
  for (let i = 0; i <= 12; i++){
    const w = i === 12 ? 1.3 : 0.4;
    const a = i === 12 ? 46.3 : 15.1 + i * 2.6;
    caja(a, a + w, 35, 35.75, zp0 + 0.6, zp1 - 0.6, 'concreto', PG);
    cuad([a, 35, zp0 + 0.6], [a + w, 35, zp0 + 0.6], [a + w, 35, zp1 - 0.6], [a, 35, zp1 - 0.6], 'concreto', 0x8a7d68);
  }
  for (let i = 1; i <= 4; i++) caja(15.1 + i * 7.8, 15.7 + i * 7.8, 33, 35, zp1 - 0.6, zp1, 'concreto', PG);

  // ---------- DIRECTV LETTERS ----------
  const L0 = 33.0, L1 = 34.6, zl = F - 0.35, zt = F - 0.04, BL = 0xf0f1f2;
  const tr = (a, b, y0, y1) => caja(a, b, y0, y1, zl, zt, 'liso', BL);
  const dg = (xa, ya, xb, yb, w) =>
    cuad([xa, ya, zl], [xa + w, ya, zl], [xb + w, yb, zl], [xb, yb, zl], 'liso', BL);
  const g = 0.3, W = 1.25;
  let x = 35.6;
  // D
  tr(x, x + g, L0, L1); tr(x + g, x + W - 0.15, L0, L0 + g); tr(x + g, x + W - 0.15, L1 - g, L1);
  tr(x + W - g, x + W, L0 + 0.15, L1 - 0.15);
  x += 1.65;
  // I
  tr(x, x + g, L0, L1);
  x += 0.75;
  // R
  tr(x, x + g, L0, L1); tr(x + g, x + W, L1 - g, L1); tr(x + g, x + W, L0 + 0.55, L0 + 0.82);
  tr(x + W - g, x + W, L0 + 0.82, L1 - g); dg(x + W - g, L0, x + 0.45, L0 + 0.56, 0.36);
  x += 1.7;
  // E
  tr(x, x + g, L0, L1); tr(x + g, x + W, L0, L0 + g); tr(x + g, x + W - 0.15, L0 + 0.66, L0 + 0.94);
  tr(x + g, x + W, L1 - g, L1);
  x += 1.65;
  // C
  tr(x, x + g, L0 + 0.12, L1 - 0.12); tr(x + 0.12, x + W, L0, L0 + g); tr(x + 0.12, x + W, L1 - g, L1);
  x += 1.6;
  // T
  tr(x, x + 1.4, L1 - g, L1); tr(x + 0.55, x + 0.85, L0, L1 - g);
  x += 1.6;
  // V
  dg(x + 0.55, L0, x, L1, 0.36); dg(x + 0.55, L0, x + 1.1, L1, 0.36);
  tr(x + 0.55, x + 0.91, L0, L0 + 0.25);
}
