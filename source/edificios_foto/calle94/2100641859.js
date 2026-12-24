export const medidas = { ancho: 36, fondo: 19, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x282a30, NEGRO2 = 0x1b1c20, ROJO = 0xb52a33, BLANCO = 0xd3d5d9;
  const VID = 0x51626f, VOSC = 0x2b3436, ACERO = 0xa9adb0, TOLDO = 0x303136;
  const MADERA = 0xa06c34, GRIS = 0x8f8f8c, TAUPE = 0x8d8179, CUB = 0x55575a;

  // louvre: dark backing with projecting slats
  function persiana(cara, a0, a1, y0, y1, p, n) {
    pano(cara, a0, a1, y0, y1, cara === 'frente' ? p - 0.02 : p - 0.02, 'metal', 0x15161a);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + i * h;
      if (cara === 'frente') caja(a0, a1, y, y + h * 0.45, p - 0.08, p + 0.02, 'metal', 0x33353b);
      else caja(p - 0.08, p + 0.02, y, y + h * 0.45, a0, a1, 'metal', 0x33353b);
    }
  }
  // horizontal cladding joints
  function juntas(cara, a0, a1, y0, y1, p, paso) {
    for (let y = y0 + paso; y < y1 - 0.05; y += paso)
      pano(cara, a0, a1, y, y + 0.025, p, 'liso', 0x121317);
  }

  // ---------- MASSING ----------
  caja(0.9, 21.2, 0, 3.4, 0.36, 10.9, 'liso', NEGRO2);
  caja(6.6, 21.2, 0, 3.4, 10.9, 18.5, 'concreto', 0x4a4b4e);
  caja(21.2, 35.98, 0, 5.0, 0.95, 18.5, 'liso', BLANCO);
  caja(5.5, 23.2, 3.4, 9.6, 2.4, 11.6, 'liso', NEGRO);
  caja(23.2, 29.8, 4.9, 9.6, 3.2, 11.6, 'liso', NEGRO);
  caja(9, 29.8, 3.4, 9.6, 11.6, 18.5, 'liso', 0x3c3e43);
  caja(29.8, 35.98, 4.9, 9.5, 1.8, 18.5, 'liso', NEGRO);
  // framed box projecting forward
  caja(10.7, 23.2, 3.4, 9.6, 1.4, 3.3, 'liso', NEGRO);

  // ---------- ROOF ----------
  caja(2.2, 31.2, 9.6, 9.9, 0.7, 12.4, 'metal', 0x2b2d32);
  cuad([2.2, 9.59, 0.7], [31.2, 9.59, 0.7], [31.2, 9.59, 12.4], [2.2, 9.59, 12.4], 'liso', 0x1d1e22);
  techo(2.4, 31.0, 0.9, 12.2, 9.9, 'concreto', CUB);
  caja(9, 29.8, 9.6, 9.8, 18.25, 18.5, 'liso', 0x3c3e43);
  caja(9, 9.25, 9.6, 9.8, 12.4, 18.25, 'liso', 0x3c3e43);
  caja(35.73, 35.98, 9.5, 9.65, 1.8, 18.5, 'liso', NEGRO);
  caja(31.2, 35.73, 9.5, 9.65, 1.8, 2.05, 'liso', NEGRO);
  caja(29.8, 35.73, 9.5, 9.65, 18.25, 18.5, 'liso', NEGRO);

  // ---------- DARK GLAZED GROUND FLOOR ----------
  caja(0.82, 21.2, 0, 0.65, 0.3, 0.5, 'liso', 0x24272e);
  caja(0.82, 1.0, 0, 0.65, 0.3, 10.9, 'liso', 0x24272e);
  const n = 11, x0 = 0.95, x1 = 20.5, w = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * w, b = a + w;
    ventana('frente', a, b, 0.65, 3.2, 0.36, {vidrio: VOSC, marco: ACERO, grosor: 0.035, saliente: 0.05});
    if (i === 2 || i === 5 || i === 7 || i === 10) {
      caja(a + 0.12, b - 0.12, 2.85, 2.9, 0.28, 0.36, 'metal', ACERO);
      caja(a + 0.12, a + 0.17, 0.65, 2.85, 0.28, 0.36, 'metal', ACERO);
      caja(b - 0.17, b - 0.12, 0.65, 2.85, 0.28, 0.36, 'metal', ACERO);
    }
    if (i === 2 || i === 6 || i === 7 || i === 8)
      pano('frente', a + 0.2, a + 0.55, 2.55, 2.8, 0.27, 'liso', i === 6 ? 0xb9c98a : 0xd9b98a);
  }
  aviso('frente', 18.8, 20.4, 1.9, 2.5, 0.26, '¡FUERTE! RESISTENCIA', {fondo: 0x2b3033, tinta: 0xa83a48});
  caja(20.5, 21.2, 0.65, 3.4, 0.3, 0.5, 'liso', 0x8f2a2c);
  pano('frente', 20.6, 21.1, 1.5, 2.7, 0.28, 'liso', 0xa58a70);
  const m = 6, zw = 10.4 / m;
  for (let i = 0; i < m; i++) {
    const a = 0.45 + i * zw;
    const puerta = i === 2;
    ventana('izq', a, a + zw, puerta ? 0.1 : 0.65, 3.2, puerta ? 0.82 : 0.9,
      {vidrio: VOSC, marco: puerta ? 0x17181b : ACERO, grosor: puerta ? 0.09 : 0.035, saliente: 0.05, nx: puerta ? 2 : 1});
  }

  // ---------- AWNING, hipped around the corner ----------
  const yo = 3.45, yi = 4.5, zo = -0.5, xo = 0.05;
  cuad([xo, yo, zo], [21.2, yo, zo], [21.2, yi, 2.4], [5.5, yi, 2.4], 'liso', TOLDO);
  cuad([xo, yo, zo], [5.5, yi, 2.4], [5.5, yi, 10.9], [xo, yo, 10.9], 'liso', TOLDO);
  cuad([xo, yo, 10.9], [5.5, yi, 10.9], [5.5, 3.4, 10.9], [0.9, 3.4, 10.9], 'liso', NEGRO2);
  cuad([21.2, yo, zo], [21.2, yi, 2.4], [21.2, 3.4, 2.4], [21.2, 3.4, 0.36], 'liso', NEGRO2);
  caja(xo, 21.2, 3.38, 3.47, zo, zo + 0.07, 'metal', 0x202125);
  caja(xo, xo + 0.07, 3.38, 3.47, zo, 10.9, 'metal', 0x202125);
  for (let i = 0; i <= 7; i++) {
    const a = 1.0 + i * 2.85;
    caja(a, a + 0.06, 3.32, 3.42, zo, 0.4, 'metal', 0x6d6f73);
    caja(a, a + 0.06, 3.2, 3.45, zo, zo + 0.06, 'metal', 0x17181b);
  }
  for (let i = 0; i <= 4; i++) {
    const a = 0.6 + i * 2.5;
    caja(xo, 0.95, 3.32, 3.42, a, a + 0.06, 'metal', 0x6d6f73);
  }

  // ---------- LEFT GLAZED CORNER (floors 2 and 3) ----------
  caja(5.35, 10.7, 4.3, 4.9, 2.2, 2.5, 'liso', ROJO);
  caja(5.35, 5.6, 4.3, 4.9, 2.2, 6.3, 'liso', ROJO);
  ventana('frente', 5.55, 10.6, 4.9, 6.95, 2.4, {vidrio: VID, marco: 0x1c1d21, nx: 2});
  persiana('frente', 5.5, 10.7, 7.1, 7.65, 2.4, 6);
  ventana('frente', 5.55, 10.6, 7.7, 9.45, 2.4, {vidrio: 0x7c8d9b, marco: 0x1c1d21, nx: 5, ny: 2});
  ventana('izq', 2.45, 6.2, 4.9, 6.95, 5.5, {vidrio: VID, marco: 0x1c1d21, nx: 2});
  persiana('izq', 2.4, 6.2, 7.1, 7.65, 5.5, 6);
  ventana('izq', 2.45, 6.2, 7.7, 9.45, 5.5, {vidrio: 0x7c8d9b, marco: 0x1c1d21, nx: 4});

  // ---------- RED FRAMED BOX, main facade ----------
  caja(10.7, 23.2, 4.2, 4.85, 1.1, 1.45, 'liso', ROJO);
  caja(10.7, 23.2, 9.05, 9.6, 1.1, 1.45, 'liso', ROJO);
  caja(22.25, 23.2, 4.85, 9.05, 1.1, 1.45, 'liso', ROJO);
  pano('der', 1.1, 3.2, 5.0, 9.6, 23.21, 'liso', NEGRO);
  juntas('frente', 10.7, 12.3, 4.85, 9.05, 1.385, 0.21);
  juntas('frente', 21.0, 22.25, 4.85, 9.05, 1.385, 0.21);
  juntas('frente', 12.3, 21.0, 4.85, 5.45, 1.385, 0.21);
  juntas('izq', 1.4, 2.4, 4.6, 9.5, 10.685, 0.21);
  ventana('frente', 12.3, 21.0, 5.45, 8.7, 1.4, {vidrio: VID, marco: 0x15161a, grosor: 0.1, saliente: 0.12, nx: 5, ny: 7});
  for (let j = 1; j < 7; j++) {
    const y = 5.45 + j * 3.25 / 7;
    caja(12.35, 20.95, y - 0.025, y + 0.025, 1.22, 1.4, 'metal', 0x202227);
  }
  caja(12.2, 21.1, 5.38, 5.46, 1.18, 1.42, 'metal', 0x15161a);

  // ---------- DEEP RECESS ----------
  ventana('frente', 23.3, 25.4, 5.0, 6.85, 3.2, {vidrio: 0x3b4853, marco: 0x191a1e, grosor: 0.1, nx: 2});
  ventana('frente', 25.6, 29.7, 5.0, 6.85, 3.2, {vidrio: 0x7a8c96, marco: 0x191a1e, nx: 2});
  persiana('frente', 23.2, 29.8, 7.0, 7.7, 3.2, 7);
  ventana('frente', 23.9, 29.7, 7.75, 9.1, 3.2, {vidrio: VID, marco: 0x191a1e, nx: 3, ny: 2});

  // ---------- RIGHT BLACK PANELLED WALL ----------
  juntas('frente', 29.8, 35.98, 5.0, 9.5, 1.785, 0.62);
  juntas('izq', 1.8, 3.2, 5.0, 9.5, 29.785, 0.62);
  persiana('frente', 30.4, 31.25, 6.3, 6.68, 1.8, 5);
  for (let f = 0; f < 2; f++) {
    const y = f ? 8.65 : 6.25;
    for (let i = 0; i < 3; i++) {
      const a = 31.5 + i * 1.18, b = a + 1.12;
      ventana('frente', a, b, y, y + 0.42, 1.8, {vidrio: VID, marco: 0x17181b, grosor: 0.05});
      // top-hung sash, tilted open
      cuad([a, y + 0.42, 1.72], [b, y + 0.42, 1.72], [b, y + 0.06, 1.45], [a, y + 0.06, 1.45], 'vidrio', f ? 0x9aa8b2 : 0x46515a);
      caja(a, b, y + 0.03, y + 0.08, 1.42, 1.47, 'metal', 0x17181b);
      caja(a, a + 0.03, y + 0.03, y + 0.07, 1.45, 1.8, 'metal', 0x17181b);
    }
  }

  // ---------- WHITE SHOP: BODY BRITE ----------
  caja(21.2, 35.98, 3.75, 5.0, 0.64, 1.0, 'liso', BLANCO);
  caja(21.2, 35.98, 4.96, 5.04, 0.61, 1.1, 'metal', 0xb9bbbf);
  caja(21.2, 35.98, 0, 0.75, 0.64, 1.0, 'concreto', 0xd0d1d3);
  for (const j of [26.6, 30.2, 33.4]) pano('frente', j, j + 0.02, 3.77, 4.95, 0.63, 'liso', 0xa9abb0);
  caja(21.25, 22.95, 3.78, 4.94, 0.61, 0.66, 'liso', TAUPE);
  aviso('frente', 21.35, 22.85, 4.42, 4.85, 0.6, 'BODY', {fondo: TAUPE, tinta: 0xffffff});
  aviso('frente', 21.35, 22.85, 4.05, 4.42, 0.6, 'BRITE', {fondo: TAUPE, tinta: 0xffffff});
  aviso('frente', 21.45, 22.75, 3.83, 4.03, 0.6, 'Medical · MEDICINA ESTÉTICA', {fondo: TAUPE, tinta: 0xf0ece8});
  for (const p of [[21.2, 21.4], [25.0, 25.2], [28.4, 28.6]])
    caja(p[0], p[1], 0.75, 3.75, 0.66, 1.0, 'liso', 0xc9ccce);
  function listones(a, b) {
    pano('frente', a, b, 0.75, 3.75, 0.94, 'liso', 0x5a3a1c);
    const k = Math.round((b - a) / 0.2), s = (b - a) / k;
    for (let i = 0; i < k; i++)
      caja(a + i * s + 0.02, a + (i + 1) * s - 0.04, 0.75, 3.75, 0.8, 0.95, 'liso', i % 3 === 1 ? 0x8f5e2c : MADERA);
  }
  listones(21.4, 23.4);
  listones(28.6, 32.05);
  ventana('frente', 23.4, 25.0, 0.2, 3.75, 0.62, {vidrio: 0x3c4a4b, marco: 0xb4b8ba, grosor: 0.05, saliente: 0.03, nx: 2});
  ventana('frente', 25.2, 28.4, 0.75, 3.75, 0.95, {vidrio: 0x3f4e54, marco: 0xb4b8ba, grosor: 0.05});
  // pink banner
  pano('frente', 25.35, 26.1, 0.9, 3.15, 0.84, 'liso', 0xa9736c);
  pano('frente', 25.5, 25.95, 2.25, 2.95, 0.83, 'liso', 0xc98f70);
  aviso('frente', 25.38, 26.07, 1.5, 1.85, 0.83, 'HArmonyCa', {fondo: 0xa9736c, tinta: 0xf3dcd6});
  // blue Radiesse banner
  pano('frente', 26.65, 28.3, 0.85, 3.45, 0.84, 'liso', 0x3f9fc0);
  cuad([27.1, 1.75, 0.83], [27.95, 1.75, 0.83], [27.7, 2.65, 0.83], [27.3, 2.65, 0.83], 'liso', 0x1f6fae);
  pano('frente', 27.25, 27.8, 2.55, 3.05, 0.828, 'liso', 0x2b2020);
  pano('frente', 27.4, 27.62, 2.6, 2.93, 0.82, 'liso', 0xa8704f);
  aviso('frente', 26.75, 28.2, 1.3, 1.7, 0.82, 'RADIESSE', {fondo: 0x3f9fc0, tinta: 0xffffff});
  // large poster
  const P = 0xdadbe0;
  caja(32.05, 35.98, 0.75, 3.75, 0.68, 1.0, 'liso', P);
  aviso('frente', 32.12, 33.3, 3.25, 3.6, 0.665, 'BODY BRITE', {fondo: P, tinta: 0x55565a});
  aviso('frente', 33.35, 35.2, 3.3, 3.52, 0.665, 'Medical | MEDICINA ESTÉTICA', {fondo: P, tinta: 0x77787c});
  const txt = ['Tratamientos Faciales', 'Toxina Botulínica', 'Ácido Hialurónico', 'Radiesse - Bioestimuladores', 'Limpieza Facial ULTRA', 'Radiofrecuencia facial', 'Tratamientos Corporales', 'Criolipólisis - CoolSculpting', 'Radiofrecuencia corporal', 'Tecnología Láser', 'Depilación Láser'];
  for (let i = 0; i < txt.length; i++)
    aviso('frente', 32.12, 33.55, 3.0 - i * 0.155, 3.14 - i * 0.155, 0.665, txt[i], {fondo: P, tinta: 0x4a4b50});
  const PIEL = 0xc2937c, zf = 0.66;
  cuad([32.6, 0.85, zf], [33.3, 0.83, zf], [34.5, 1.45, zf], [34.3, 1.7, zf], 'liso', PIEL);
  cuad([34.25, 1.72, zf - 0.004], [34.4, 1.4, zf - 0.004], [35.6, 0.9, zf - 0.004], [35.65, 1.3, zf - 0.004], 'liso', 0xb58670);
  cuad([35.05, 1.35, zf - 0.008], [35.7, 1.0, zf - 0.008], [35.72, 2.55, zf - 0.008], [35.15, 2.6, zf - 0.008], 'liso', 0xf3f4f6);
  cuad([34.1, 1.75, zf - 0.012], [34.2, 1.62, zf - 0.012], [35.2, 2.3, zf - 0.012], [35.1, 2.55, zf - 0.012], 'liso', PIEL);
  cuad([35.72, 0.95, zf - 0.012], [35.86, 0.95, zf - 0.012], [35.82, 2.5, zf - 0.012], [35.66, 2.55, zf - 0.012], 'liso', PIEL);
  pano('frente', 35.3, 35.82, 2.55, 3.22, zf - 0.012, 'liso', 0x33241f);
  pano('frente', 35.26, 35.56, 2.62, 3.08, zf - 0.016, 'liso', PIEL);

  // ---------- SIDE STREET: RED PORTAL ----------
  caja(4.0, 5.5, 3.4, 7.0, 6.2, 11.4, 'liso', NEGRO);
  caja(3.2, 5.5, 3.4, 7.0, 6.2, 7.4, 'liso', ROJO);
  caja(4.15, 5.5, 3.4, 7.0, 10.9, 11.6, 'liso', ROJO);
  caja(3.2, 5.5, 3.4, 7.0, 10.1, 10.95, 'liso', ROJO);
  ventana('izq', 7.45, 10.05, 4.5, 6.9, 4.0, {vidrio: 0x3c474f, marco: 0x17181b, nx: 3});
  caja(3.0, 5.5, 6.9, 7.85, 6.1, 10.95, 'liso', ROJO);
  cuad([3.0, 6.89, 6.1], [5.5, 6.89, 6.1], [5.5, 6.89, 10.95], [3.0, 6.89, 10.95], 'liso', 0x8e2028);
  caja(3.3, 5.5, 7.85, 9.6, 6.25, 10.9, 'liso', NEGRO);
  ventana('izq', 6.3, 10.85, 7.88, 9.5, 3.3, {vidrio: 0x7c8d9b, marco: 0x1c1d21, nx: 5});
  ventana('frente', 3.35, 5.4, 7.88, 9.5, 6.25, {vidrio: 0x7c8d9b, marco: 0x1c1d21, nx: 2});

  // ---------- SIDE STREET: LOW WING OVER THE CAR PARK ENTRANCE ----------
  caja(4.3, 9.0, 3.4, 6.6, 11.0, 18.5, 'liso', NEGRO);
  cuad([4.3, 3.39, 10.9], [6.6, 3.39, 10.9], [6.6, 3.39, 18.5], [4.3, 3.39, 18.5], 'liso', 0x1d1e22);
  caja(4.18, 4.5, 3.6, 4.4, 11.0, 18.5, 'liso', ROJO);
  ventana('izq', 11.6, 18.4, 4.45, 6.35, 4.3, {vidrio: 0x47545b, marco: 0x17181b, nx: 6});
  caja(4.2, 9.0, 6.6, 6.75, 11.0, 18.5, 'metal', 0x2b2d32);
  caja(4.2, 6.6, 0, 3.4, 18.2, 18.5, 'concreto', 0x9a9a96);
  caja(4.3, 4.5, 2.7, 3.6, 11.0, 18.5, 'liso', NEGRO2);
  aviso('izq', 13.6, 17.4, 2.75, 3.5, 4.28, 'SALIDA P ENTRADA · PARQUEADERO PÚBLICO', {fondo: 0x2c6f6c, tinta: 0xffffff});
  pano('izq', 11.2, 18.1, 0, 2.7, 6.58, 'metal', 0x26282b);

  // ---------- BACK (inferred) AND RIGHT PARTY WALL ----------
  pano('fondo', 21.2, 35.98, 0, 5.0, 18.51, 'concreto', GRIS);
  rejilla(10, 35, 4.6, 9.2, 8, 2, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0 + 0.3, b1 - 0.3, 18.52, {vidrio: VID, marco: 0x1c1d21, nx: 2});
  }, {margenX: 0.6, margenY: 0.2});
  for (let i = 0; i < 4; i++)
    ventana('fondo', 9 + i * 6.5, 10.6 + i * 6.5, 1.6, 2.6, 18.52, {vidrio: VOSC, marco: 0x1c1d21, nx: 2});
  ventana('izq', 12.8, 17.8, 7.5, 9.0, 9.0, {vidrio: VID, marco: 0x1c1d21, nx: 4});
}
