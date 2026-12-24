export const medidas = { ancho: 97.2, fondo: 118.5, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc5303a, BEIGE = 0xb5a88c, GRIS = 0x8f8c86, OSC = 0x4b4c50, PLATA = 0xa9adb3;
  const BLANCO = 0xe4e6e6, NEGRO = 0x24262c, VID = 0x2b353b, VPAL = 0xa3a8a6, SOF = 0x81796a;
  const TECHO = 0x8b8f90, AZUL = 0x2159b0, MURO = 0xaaa595;

  // ---------- Main volumes ----------
  caja(7.6, 62.7, 0, 9.7, 9, 50, 'concreto', BEIGE);
  caja(17.1, 62.7, 0, 9.7, 6, 9, 'liso', BEIGE);
  caja(0.3, 2.7, 0, 9.2, 4.6, 50, 'liso', 0xd3d6d5);
  caja(2.7, 7.6, 0, 9.2, 9, 50, 'concreto', MURO);
  caja(0.2, 63.8, 0, 8, 50, 101, 'concreto', MURO);
  caja(63.7, 94.2, 0, 8, 51.3, 83, 'concreto', MURO);
  caja(94.2, 97.1, 0, 8, 51.3, 74, 'concreto', MURO);
  caja(0.2, 6, 0, 6, 101, 116, 'concreto', MURO);
  caja(6, 15.6, 0, 6, 105.8, 112.5, 'concreto', MURO);

  // ---------- Hall and rear roofs ----------
  inclinado(7.6, 62.7, 9.7, 8, 11.3, 28, 'metal', TECHO);
  inclinado(7.6, 62.7, 11.3, 28, 9.7, 50, 'metal', TECHO);
  for (const x of [7.6, 62.7]) cuad([x, 9.7, 8], [x, 11.3, 28], [x, 9.7, 50], [x, 9.7, 28], 'liso', BEIGE);
  inclinado(0.2, 63.8, 8, 50, 10, 75.5, 'metal', TECHO);
  inclinado(0.2, 63.8, 10, 75.5, 8, 101, 'metal', TECHO);
  for (const x of [0.2, 63.8]) cuad([x, 8, 50], [x, 10, 75.5], [x, 8, 101], [x, 8, 75.5], 'liso', MURO);
  inclinado(63.8, 94.2, 8, 51.3, 9.4, 67, 'metal', TECHO);
  inclinado(63.8, 94.2, 9.4, 67, 8, 83, 'metal', TECHO);
  cuad([94.2, 8, 51.3], [94.2, 9.4, 67], [94.2, 8, 83], [94.2, 8, 67], 'liso', MURO);
  for (let i = 0; i < 9; i++) {
    const x = 11 + i * 5.8;
    inclinado(x, x + 1.2, 9.7 + 0.08 * 4 + 0.05, 12, 9.7 + 0.08 * 18 + 0.05, 26, 'vidrio', 0xc4d0d2);
    inclinado(x, x + 1.2, 8 + 2 * 5 / 25.5 + 0.05, 55, 8 + 2 * 22 / 25.5 + 0.05, 72, 'vidrio', 0xc4d0d2);
  }

  // ---------- Great red-edged canopy ----------
  caja(17.1, 62.7, 11.2, 12.1, 0.3, 0.5, 'liso', ROJO);
  cuad([7.6, 11.2, 4.5], [17.1, 11.2, 0.3], [17.1, 12.1, 0.3], [7.6, 12.1, 4.5], 'liso', ROJO);
  cuad([17.1, 11.2, 0.32], [62.7, 11.2, 0.32], [62.7, 9.7, 6], [17.1, 9.7, 6], 'liso', SOF);
  cuad([7.6, 11.2, 4.5], [17.1, 11.2, 0.32], [17.1, 9.83, 5.5], [7.6, 10.95, 5.5], 'liso', SOF);
  cuad([17.1, 12.1, 0.3], [62.7, 12.1, 0.3], [62.7, 9.86, 10], [17.1, 9.86, 10], 'metal', TECHO);
  cuad([7.6, 12.1, 4.5], [17.1, 12.1, 0.3], [17.1, 9.86, 10], [7.6, 9.86, 10], 'metal', TECHO);
  cuad([62.7, 11.2, 0.3], [62.7, 12.1, 0.3], [62.7, 9.86, 10], [62.7, 9.7, 6], 'liso', SOF);
  for (let x = 20; x < 62; x += 4.2) caja(x, x + 0.22, 10.38, 10.6, 2.9, 3.12, 'metal', 0x4a4640);
  // exposed corrugated sheet at the right end
  cuad([62.7, 11.65, 1.5], [65, 11.65, 1.5], [65, 10.15, 8], [62.7, 10.15, 8], 'metal', 0x5e6266);
  for (let i = 0; i < 5; i++) {
    const z = 1.6 + i * 1.5, y = 11.65 - (z - 1.5) * 1.5 / 6.5;
    caja(62.5, 65.2, y - 0.2, y - 0.02, z, z + 0.12, 'metal', 0x35383b);
  }
  for (let i = 0; i < 6; i++) {
    const x = 62.95 + i * 0.4;
    cuad([x, 11.7, 1.5], [x + 0.08, 11.7, 1.5], [x + 0.08, 10.2, 8], [x, 10.2, 8], 'metal', 0x3e4245);
  }

  // ---------- Left strip (glass and white panel) ----------
  ventana('frente', 0.4, 1.8, 0.2, 3.6, 4.6, {vidrio: 0x9fb5b0, marco: BLANCO, ny: 2});
  ventana('frente', 0.4, 1.8, 3.8, 9, 4.6, {vidrio: 0x9fb5b0, marco: BLANCO, ny: 3});

  // ---------- Tower ----------
  caja(2.7, 7.6, 0, 15.8, 4.5, 9, 'liso', OSC);
  caja(2.7, 3.1, 0, 15.8, 4.4, 4.6, 'liso', ROJO);
  caja(3.1, 7.6, 15.4, 15.8, 4.4, 4.6, 'liso', ROJO);
  caja(7.25, 7.6, 11.1, 15.4, 4.4, 4.6, 'liso', ROJO);
  pano('izq', 4.5, 9, 9.2, 15.8, 2.68, 'liso', ROJO);
  pano('der', 4.5, 9, 11.1, 15.8, 7.62, 'liso', ROJO);
  caja(2.9, 6.4, 0, 0.5, 3.95, 4.5, 'liso', ROJO);
  for (let y = 1.8; y < 15; y += 1.8) pano('frente', 3.1, 7.25, y, y + 0.03, 4.48, 'liso', 0x37383c);
  for (let k = 0; k < 3; k++) {
    const f = y => 5.15 + (k - 1) * 0.55 + 1.15 * Math.sin(y * 0.52 + k * 2.1);
    for (let i = 0; i < 24; i++) {
      const a = 0.7 + i * 0.6, b = a + 0.6;
      cuad([f(a), a, 4.46], [f(a) + 0.06, a, 4.46], [f(b) + 0.06, b, 4.46], [f(b), b, 4.46], 'liso', 0xa7a9ab);
    }
  }
  caja(4.1, 6.4, 12.6, 16.1, 4.2, 4.6, 'liso', 0xeeeeee);
  cuad([4.5, 14.3, 4.17], [5.25, 14.9, 4.17], [5.25, 14.65, 4.17], [4.5, 14.1, 4.17], 'liso', 0x25252a);
  cuad([5.25, 14.9, 4.17], [6.05, 14.3, 4.17], [6.05, 14.1, 4.17], [5.25, 14.65, 4.17], 'liso', 0x25252a);
  cuad([5.25, 14.5, 4.17], [5.85, 14.1, 4.17], [5.5, 13.6, 4.17], [5.1, 13.6, 4.17], 'liso', ROJO);
  aviso('frente', 4.3, 6.2, 12.85, 13.4, 4.17, 'BIENVENIR', {fondo: 0xeeeeee, tinta: 0x25252a});

  // ---------- Sala de ventas ----------
  caja(7.6, 17.1, 4.5, 9.7, 5.5, 9, 'liso', GRIS);
  cuad([7.6, 9.7, 5.5], [17.1, 9.7, 5.5], [17.1, 9.83, 5.5], [7.6, 10.95, 5.5], 'liso', GRIS);
  cuad([7.6, 9.7, 5.5], [7.6, 10.95, 5.5], [7.6, 9.86, 10], [7.6, 9.7, 9], 'liso', GRIS);
  pano('frente', 7.6, 17.1, 7.05, 7.08, 5.48, 'liso', 0x7c7973);
  caja(7.6, 17.5, 0, 4.6, 8.5, 9, 'liso', OSC);
  caja(17.1, 20.3, 0, 4.95, 5.6, 6.2, 'liso', OSC);
  caja(17.1, 17.5, 0, 4.6, 6, 8.6, 'liso', OSC);
  caja(7.6, 18.3, 4.3, 4.9, 5.1, 8.6, 'liso', 0xd9d8d3);
  caja(7.6, 20.3, 4.9, 6.4, 4.5, 6.2, 'liso', ROJO);
  caja(10.5, 10.9, 0, 4.9, 4.65, 5.1, 'liso', ROJO);
  ventana('frente', 8.3, 11.3, 0.05, 4.1, 8.5, {vidrio: 0x1d2226, marco: 0x17181a, nx: 3, ny: 2});
  ventana('frente', 11.3, 14.3, 0.05, 4.1, 8.5, {vidrio: 0x15191c, marco: 0x17181a, nx: 3});
  ventana('frente', 14.3, 17, 0.05, 4.1, 8.5, {vidrio: 0x1d2226, marco: 0x17181a, nx: 2, ny: 2});
  aviso('frente', 8, 14.2, 5.15, 6.15, 4.47, 'SALA DE VENTAS', {fondo: ROJO, tinta: 0xffffff});
  pano('frente', 16.6, 17.6, 5.15, 6.15, 4.47, 'liso', 0xf0f0f0);
  rejilla(16.67, 17.53, 5.22, 6.08, 7, 7, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 5 + i * j) % 3 !== 1) pano('frente', a0, a1, y0, y1, 4.45, 'liso', 0x202020);
  });
  // screen
  caja(8.7, 11.6, 7.2, 9.9, 5.4, 5.6, 'liso', 0x3f4654);
  aviso('frente', 8.8, 11.5, 9.3, 9.8, 5.37, 'ESTAMOS DE LANZAMIENTO', {fondo: 0x8fb5a5, tinta: 0xffffff});
  aviso('frente', 8.8, 11.5, 7.35, 8.2, 5.37, 'EN LA CALLEJA', {fondo: 0x3f4654, tinta: 0xffffff});
  // green sign
  caja(12.7, 17.6, 6.9, 9.6, 5.2, 5.6, 'liso', 0x123d2c);
  const ORO = 0xe9dca0;
  caja(13.15, 14.75, 7.45, 7.51, 5.16, 5.2, 'liso', ORO);
  caja(13.15, 13.21, 7.45, 9, 5.16, 5.2, 'liso', ORO);
  caja(14.69, 14.75, 7.45, 9, 5.16, 5.2, 'liso', ORO);
  for (const [cx, h, w] of [[13.55, 0.9, 0.18], [13.95, 1.55, 0.24], [14.38, 1.15, 0.2]]) {
    cuad([cx - w, 7.9, 5.17], [cx, 7.65, 5.17], [cx + w, 7.9, 5.17], [cx, 7.65 + h, 5.17], 'liso', ORO);
    caja(cx - 0.025, cx + 0.025, 7.5, 7.75, 5.16, 5.2, 'liso', ORO);
  }
  aviso('frente', 14.95, 17.4, 8.25, 9.1, 5.17, 'ALAMEDA', {fondo: 0x123d2c, tinta: ORO});
  aviso('frente', 14.95, 17.4, 7.35, 8.15, 5.17, 'DE LA CALLEJA', {fondo: 0x123d2c, tinta: ORO});

  // ---------- Hall: ribbed wall and lettering ----------
  pano('frente', 17.1, 26.5, 7.45, 9.7, 5.98, 'liso', 0x8d877b);
  for (let i = 0; i < 20; i++) {
    const x = 17.8 + i * 0.44;
    caja(x, x + (i % 3 ? 0.07 : 0.14), 7.45, 9.65, 5.9, 6, 'liso', 0x55514b);
  }
  aviso('frente', 29, 35.6, 8.35, 9.05, 5.97, 'GRUPO AUTOMOTRIZ', {fondo: BEIGE, tinta: 0x26221d});

  // ---------- Hall: glazed front ----------
  const H0 = 20.3, H1 = 53.5;
  for (let k = 0; k < 4; k++) {
    const a = H0 + (H1 - H0) * k / 4, b = H0 + (H1 - H0) * (k + 1) / 4;
    ventana('frente', a, b, 5.6, 7.45, 6, {vidrio: VPAL, marco: BLANCO, nx: 7});
    ventana('frente', a, b, 3.7, 5.6, 6, {vidrio: VID, marco: BLANCO, nx: 7});
    ventana('frente', a, b, 3.0, 3.7, 6, {vidrio: VID, marco: BLANCO, nx: 7});
  }
  caja(H0, H1, 7.42, 7.52, 5.88, 6, 'metal', BLANCO);
  ventana('frente', 28, 32, 0.05, 3, 6, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('frente', 32, 36, 0.05, 3, 6, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('frente', 42.4, 44.8, 0.05, 3, 6, {vidrio: VID, marco: BLANCO, nx: 2, grosor: 0.12});
  ventana('frente', 44.8, 47.1, 0.05, 3, 6, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 47.1, 50.1, 0.05, 3, 6, {vidrio: VID, marco: BLANCO, ny: 2, grosor: 0.12});
  ventana('frente', 50.1, 53.5, 0.05, 3, 6, {vidrio: 0x0f1214, marco: BLANCO, grosor: 0.1});
  for (const [a, b] of [[28, 36], [42.4, 50.1]]) pano('frente', a, b, 1.05, 1.2, 5.92, 'liso', 0xaebbc0);
  // white JMC doorway
  caja(20.4, 23.9, 0, 3.5, 5.6, 6, 'metal', BLANCO);
  ventana('frente', 20.55, 23.75, 0.05, 2.75, 5.6, {vidrio: VID, marco: BLANCO, nx: 3, grosor: 0.1});
  ventana('frente', 20.55, 23.75, 2.8, 3.4, 5.6, {vidrio: VID, marco: BLANCO});
  aviso('frente', 21.6, 22.8, 2.92, 3.28, 5.5, '127D 26', {fondo: 0x1c3a35, tinta: 0xffffff});
  aviso('frente', 22.4, 23.6, 1.6, 2.3, 5.5, 'JMC ELÉCTRICOS', {fondo: 0x20303c, tinta: 0x49a4dc});
  // grey Lyra Motors portal
  caja(23.9, 24.3, 0, 3.9, 5.2, 6, 'metal', 0x71777e);
  caja(27.6, 28, 0, 3.9, 5.2, 6, 'metal', 0x71777e);
  caja(24.3, 27.6, 3.2, 3.9, 5.2, 6, 'metal', 0x71777e);
  aviso('frente', 25.4, 27.9, 3.35, 3.8, 5.17, 'Lyra Motors', {fondo: 0x71777e, tinta: 0xffffff});
  ventana('frente', 24.3, 27.6, 0.05, 3.2, 6, {vidrio: 0x111417, marco: 0x71777e});
  // JMC sign
  caja(21.5, 28.2, 5.5, 7.4, 5.5, 6, 'metal', 0x868d95);
  aviso('frente', 23.8, 27.4, 5.85, 7.05, 5.47, 'JMC', {fondo: 0x868d95, tinta: 0xc4262e});
  cuad([22.1, 6.15, 5.46], [22.7, 6.15, 5.46], [22.7, 6.5, 5.46], [22.1, 7.1, 5.46], 'liso', 0xc4262e);
  cuad([22.7, 6.15, 5.46], [23.3, 6.15, 5.46], [23.3, 7.1, 5.46], [22.7, 6.5, 5.46], 'liso', 0xc4262e);
  aviso('frente', 22.1, 23.3, 5.65, 6.05, 5.47, 'JMC', {fondo: 0x868d95, tinta: 0xc4262e});
  // banner
  caja(30.5, 35, 3.7, 5.5, 5.8, 6, 'liso', 0xdfe6e4);
  aviso('frente', 32.2, 34.9, 4.2, 5.2, 5.77, 'NO IMPORTA', {fondo: 0xdfe6e4, tinta: 0x2f4a48});
  pano('frente', 30.7, 32, 3.8, 5.2, 5.77, 'liso', 0x8a9a94);
  pano('frente', 30.6, 31.8, 0.6, 2.7, 5.9, 'liso', 0xc9a243);
  // DISTR CARS sign
  caja(36.2, 42.7, 5.5, 7.65, 5.5, 6, 'liso', 0xeff0f0);
  aviso('frente', 36.5, 37.6, 5.95, 7.35, 5.47, 'D', {fondo: 0xeff0f0, tinta: 0xcc2b34});
  aviso('frente', 37.6, 38.7, 5.95, 7.35, 5.47, 'C', {fondo: 0xeff0f0, tinta: 0x1f4c97});
  aviso('frente', 38.8, 42.5, 6.25, 7.15, 5.47, 'DISTR CARS', {fondo: 0xeff0f0, tinta: 0x25282d});
  aviso('frente', 40.8, 42.4, 5.65, 6.15, 5.47, 'USADOS', {fondo: 0xeff0f0, tinta: 0xcc2b34});
  // blue USADOS portal
  caja(36, 36.5, 0, 3.6, 5.1, 6, 'liso', AZUL);
  caja(41.9, 42.4, 0, 3.6, 5.1, 6, 'liso', AZUL);
  caja(36.5, 41.9, 2.95, 3.6, 5.1, 6, 'liso', AZUL);
  aviso('frente', 37.2, 41.2, 3, 3.55, 5.07, 'USADOS', {fondo: AZUL, tinta: 0xffffff});
  ventana('frente', 36.5, 41.9, 0.05, 2.95, 6, {vidrio: VID, marco: BLANCO, nx: 3});
  aviso('frente', 37.6, 38.7, 2.1, 2.6, 5.9, '127 D 28', {fondo: 0x1c3a35, tinta: 0xffffff});
  aviso('frente', 43.7, 44.6, 0.4, 2.6, 5.9, 'DC', {fondo: 0xb9cdc9, tinta: 0x2b3c40});
  // JETOUR sign
  caja(47.2, 53.4, 4.55, 5.75, 5.4, 6, 'liso', NEGRO);
  cuad([47.5, 4.7, 5.37], [52.4, 4.7, 5.37], [53.1, 5.6, 5.37], [48.2, 5.6, 5.37], 'liso', 0xd8323e);
  aviso('frente', 48.9, 51.9, 4.88, 5.42, 5.34, 'JETOUR', {fondo: 0xd8323e, tinta: 0xffffff});

  // ---------- JAC / Autounion front ----------
  caja(53.5, 66, 0, 8.1, 5.2, 9, 'liso', 0x3a3c41);
  caja(53.4, 66.1, 5.8, 8.1, 4.8, 5.3, 'liso', NEGRO);
  ventana('frente', 53.6, 59.8, 3.75, 5.8, 5.2, {vidrio: VID, marco: BLANCO, nx: 5});
  ventana('frente', 59.8, 65.9, 3.75, 5.8, 5.2, {vidrio: VID, marco: BLANCO, nx: 5});
  for (let i = 0; i <= 10; i++) caja(53.6 + i * 1.22, 53.67 + i * 1.22, 3, 3.75, 5.12, 5.2, 'metal', BLANCO);
  caja(53.5, 66, 2.95, 3.05, 5.1, 5.2, 'metal', BLANCO);
  caja(53.5, 53.7, 0, 5.8, 5.08, 5.2, 'metal', BLANCO);
  caja(58, 64.4, 3.08, 3.78, 5, 5.2, 'liso', NEGRO);
  aviso('frente', 58.6, 64, 3.15, 3.72, 4.97, 'BOUTIQUE', {fondo: NEGRO, tinta: 0xffffff});
  ventana('frente', 53.7, 57, 0.05, 2.95, 5.2, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 57, 60.3, 0.05, 2.95, 5.2, {vidrio: 0x26303f, marco: BLANCO});
  ventana('frente', 60.3, 63.1, 0.05, 2.95, 5.2, {vidrio: VID, marco: BLANCO, nx: 2, grosor: 0.1});
  ventana('frente', 63.1, 65.9, 0.05, 2.95, 5.2, {vidrio: VID, marco: BLANCO, nx: 2});
  aviso('frente', 57.2, 59.4, 2.2, 2.75, 5.1, 'JETOUR X70 PLUS', {fondo: 0x26303f, tinta: 0xffffff});
  cuad([54.7, 2.8, 5.1], [55.3, 2.8, 5.1], [55.7, 0.9, 5.1], [55.1, 0.9, 5.1], 'liso', 0xd5d7d8);
  pano('frente', 56.2, 56.8, 0.9, 2.8, 5.1, 'liso', AZUL);
  const elipse = (cx, cy, rx, ry, z, col) => {
    const n = 20, P = i => [cx + rx * Math.cos(i * 2 * Math.PI / n), cy + ry * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), 'liso', col);
  };
  elipse(55.75, 6.95, 1.55, 0.66, 4.77, 0xd6d9dc);
  elipse(55.75, 6.95, 1.42, 0.55, 4.75, NEGRO);
  aviso('frente', 54.75, 56.75, 6.65, 7.25, 4.73, 'JAC', {fondo: NEGRO, tinta: 0xf2f3f4});
  elipse(58.85, 6.98, 0.9, 0.46, 4.77, 0xd6d9dc);
  elipse(58.85, 6.98, 0.82, 0.38, 4.75, 0x15161a);
  aviso('frente', 58.3, 59.4, 6.78, 7.18, 4.73, 'Karry', {fondo: 0x15161a, tinta: 0xf2f3f4});
  aviso('frente', 61.4, 65.3, 6.55, 7.4, 4.77, 'Autounión', {fondo: NEGRO, tinta: 0xffffff});
  caja(53.7, 54, 8.05, 8.4, 4.9, 5.2, 'metal', 0x333538);

  // ---------- Curved silver volume ----------
  const C = [[62.7, 8.8], [64.3, 6.8], [66, 5.2], [67, 4.3], [68, 3.5], [69, 2.85], [70, 2.3], [71.6, 1.75], [74.8, 1.6]];
  caja(62.7, 71.4, 0, 9.6, 9, 50, 'liso', PLATA);
  for (let i = 0; i < C.length - 1; i++) {
    const [xa, za] = C[i], [xb, zb] = C[i + 1];
    cuad([xa, 5.7, za], [xb, 5.7, zb], [xb, 10, zb], [xa, 10, za], 'metal', PLATA);
    for (const y of [7.2, 8.8]) cuad([xa, y, za - 0.02], [xb, y, zb - 0.02], [xb, y + 0.04, zb - 0.02], [xa, y + 0.04, za - 0.02], 'liso', 0x6f7379);
    cuad([xa, 9.94, za - 0.03], [xb, 9.94, zb - 0.03], [xb, 10.04, zb - 0.03], [xa, 10.04, za - 0.03], 'metal', 0xc3c7cb);
    if (i % 2 === 0) caja(xa - 0.02, xa + 0.02, 5.7, 10, za - 0.03, za + 0.05, 'liso', 0x6f7379);
    if (i < C.length - 2) cuad([xa, 9.6, za], [xb, 9.6, zb], [xb, 9.6, 9.1], [xa, 9.6, 9.1], 'concreto', 0x8c8f91);
    if (i >= 2) {
      const d = 0.35;
      cuad([xa, 5.7, za], [xb, 5.7, zb], [xb, 5.7, zb + d], [xa, 5.7, za + d], 'liso', 0x7d8186);
      cuad([xa, 0, za + d], [xb, 0, zb + d], [xb, 5.7, zb + d], [xa, 5.7, za + d], 'vidrio', VID);
      for (const y of [0, 1.1, 2.9, 4.3]) cuad([xa, y, za + d - 0.04], [xb, y, zb + d - 0.04], [xb, y + 0.08, zb + d - 0.04], [xa, y + 0.08, za + d - 0.04], 'metal', 0xc3c7cb);
      caja(xa - 0.04, xa + 0.04, 0, 5.7, za + d - 0.08, za + d + 0.04, 'metal', 0xc3c7cb);
    }
  }
  cuad([71.6, 9.6, 1.75], [74.8, 9.6, 1.6], [71.4, 9.6, 50], [71.3, 9.6, 9.1], 'concreto', 0x8c8f91);
  caja(71.6, 72.3, 0, 5.7, 1.72, 2.4, 'metal', PLATA);
  caja(74.15, 74.75, 0, 5.7, 1.65, 2.3, 'metal', PLATA);
  caja(73.2, 73.27, 0, 5.7, 1.88, 2.05, 'metal', 0xc3c7cb);
  // Hyundai sign
  caja(71.6, 74.8, 7.3, 8.6, 1.5, 1.8, 'liso', 0x3b3432);
  elipse(72.2, 7.95, 0.46, 0.33, 1.47, 0xd6d9dc);
  elipse(72.2, 7.95, 0.39, 0.26, 1.45, 0x3b3432);
  aviso('frente', 72.02, 72.38, 7.76, 8.14, 1.43, 'H', {fondo: 0x3b3432, tinta: 0xe6e8ea});
  aviso('frente', 72.75, 74.7, 7.62, 8.28, 1.47, 'HYUNDAI', {fondo: 0x3b3432, tinta: 0xf0f1f2});
  // oblique right side
  const S = (t, o) => [74.8 - 3.4 * t + o, 1.6 + 48.4 * t];
  const lado = (t0, t1, y0, y1, o, m, c) => {
    const a = S(t0, o), b = S(t1, o);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  };
  lado(0, 1, 0, 10, 0, 'metal', PLATA);
  lado(0, 1, 7.2, 7.24, 0.02, 'liso', 0x6f7379);
  lado(0, 1, 8.8, 8.84, 0.02, 'liso', 0x6f7379);
  for (let i = 0; i < 8; i++) {
    const t = 0.02 + i * 0.122;
    lado(t, t + 0.105, 0.2, 5.5, 0.03, 'vidrio', VID);
    for (let k = 0; k <= 4; k++) lado(t + k * 0.026, t + k * 0.026 + 0.0016, 0.2, 5.5, 0.045, 'metal', 0xc3c7cb);
    for (const y of [0.2, 2.9, 4.3]) lado(t, t + 0.105, y, y + 0.08, 0.045, 'metal', 0xc3c7cb);
    lado(t - 0.009, t - 0.008, 5.7, 10, 0.02, 'liso', 0x6f7379);
  }

  // ---------- Rear and side walls ----------
  for (let i = 0; i < 6; i++) {
    const x = 73 + i * 4;
    ventana('frente', x, x + 2.8, 4.8, 6.4, 51.3, {vidrio: VID, marco: 0xc3c7cb, nx: 3});
  }
  for (let i = 0; i < 4; i++) {
    const z = 53 + i * 5.2;
    ventana('der', z, z + 3.4, 4.8, 6.4, 97.1, {vidrio: VID, marco: 0xc3c7cb, nx: 3});
  }
  for (let i = 0; i < 8; i++) {
    const x = 18 + i * 5.7;
    ventana('fondo', x, x + 3.6, 5, 6.6, 101, {vidrio: VID, marco: 0xc3c7cb, nx: 3});
  }
  for (const x of [24, 41]) {
    pano('fondo', x, x + 4.5, 0, 4.2, 101.03, 'metal', 0x7d8387);
    for (let y = 0.5; y < 4.2; y += 0.5) pano('fondo', x, x + 4.5, y, y + 0.04, 101.05, 'metal', 0x565b5f);
  }
  for (let i = 0; i < 5; i++) {
    const x = 66 + i * 5.6;
    ventana('fondo', x, x + 3.4, 5, 6.6, 83, {vidrio: VID, marco: 0xc3c7cb, nx: 3});
  }
  ventana('fondo', 7.5, 14, 2, 4, 112.5, {vidrio: VID, marco: 0xc3c7cb, nx: 4});
  for (let z = 58; z < 100; z += 8) pano('izq', z, z + 0.3, 0, 8, 0.18, 'liso', 0x8f8b80);
}
