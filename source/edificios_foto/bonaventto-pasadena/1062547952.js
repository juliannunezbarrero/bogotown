export const medidas = { ancho: 15, fondo: 26, alto: 5.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf0f0ee, BRICK = 0x8a7a6c, OSCURO = 0x2b2d30, ROJO = 0xc4242f;
  const PARED = 0xb9b4a9, TEJA = 0x8d8f8d, AZUL = 0x2f6fb0, VIDRIO = 0x26313a;
  const W = 1.5; // recessed front wall plane, below the sign bands

  // ---------- main volumes ----------
  caja(0.15, 14.75, 0, 3.7, W, 21.15, 'concreto', PARED);
  caja(0.15, 3.95, 0, 3.2, 21.15, 25.95, 'concreto', PARED);
  // front brick skin
  pano('frente', 0.15, 5.5, 0, 3.7, W - 0.01, 'ladrillo', BRICK);
  pano('frente', 8.6, 14.75, 0, 3.7, W - 0.01, 'ladrillo', BRICK);
  // dark plinth
  caja(0.15, 5.5, 0, 0.18, W - 0.05, W + 0.05, 'concreto', 0x5f5a54);
  caja(8.6, 14.75, 0, 0.18, W - 0.05, W + 0.05, 'concreto', 0x5f5a54);

  // ---------- roof: low gable behind parapets ----------
  const zr = 11.3, yr = 4.45, ye = 3.72;
  cuad([0.3, ye, 1.7], [14.6, ye, 1.7], [14.6, yr, zr], [0.3, yr, zr], 'metal', TEJA);
  cuad([0.3, yr, zr], [14.6, yr, zr], [14.6, ye, 21.0], [0.3, ye, 21.0], 'metal', TEJA);
  for (const x of [0.3, 14.6]) {
    cuad([x, 3.68, 1.7], [x, 3.68, 21.0], [x, yr, zr + 0.02], [x, yr, zr - 0.02], 'concreto', PARED);
  }
  caja(0.3, 14.6, yr - 0.05, yr + 0.05, zr - 0.15, zr + 0.15, 'metal', 0x777a79);
  for (let i = 1; i < 14; i++) {
    const x = 0.3 + i * 14.3 / 14;
    cuad([x - 0.03, ye + 0.02, 1.7], [x + 0.03, ye + 0.02, 1.7], [x + 0.03, yr + 0.02, zr], [x - 0.03, yr + 0.02, zr], 'metal', 0x757877);
    cuad([x - 0.03, yr + 0.02, zr], [x + 0.03, yr + 0.02, zr], [x + 0.03, ye + 0.02, 21.0], [x - 0.03, ye + 0.02, 21.0], 'metal', 0x757877);
  }
  // side and rear copings
  caja(0.15, 0.3, 3.65, 3.95, W, 21.15, 'concreto', 0xa7a298);
  caja(14.6, 14.75, 3.65, 3.95, W, 21.15, 'concreto', 0xa7a298);
  caja(0.15, 14.75, 3.65, 3.85, 21.0, 21.15, 'concreto', 0xa7a298);
  // rear wing roof
  inclinado(0.15, 3.95, 3.45, 21.15, 3.22, 25.95, 'metal', TEJA);
  caja(0.15, 0.27, 3.15, 3.48, 21.15, 25.95, 'concreto', 0xa7a298);
  caja(3.83, 3.95, 3.15, 3.48, 21.15, 25.95, 'concreto', 0xa7a298);

  // ---------- left band: green-tinted photo banner ----------
  caja(0.15, 4.75, 3.12, 4.62, 1.22, W + 0.2, 'liso', 0xdfe5df);
  caja(0.15, 4.75, 4.62, 4.7, 1.2, W + 0.22, 'metal', 0xc9ccca);
  const fondos = [0xb4c9b8, 0x9fb3a4, 0xc3cda9, 0xb3cbbb, 0xbccdb9];
  const pieles = [0x8ea994, 0x536558, 0xd9d2a4, 0x8fae9c, 0xd3cfac];
  for (let i = 0; i < 5; i++) {
    const a = 0.32 + i * 0.88, b = a + 0.83, z = 1.205, z2 = 1.195;
    pano('frente', a, b, 3.2, 4.55, z, 'liso', fondos[i]);
    cuad([a + 0.1, 3.2, z2], [b - 0.25, 3.2, z2], [b - 0.03, 4.05, z2], [a + 0.32, 4.45, z2], 'liso', pieles[i]);
    cuad([a + 0.04, 3.5, z2 - 0.006], [b - 0.3, 3.36, z2 - 0.006], [b - 0.2, 3.62, z2 - 0.006], [a + 0.1, 3.82, z2 - 0.006], 'liso', 0xd5dcc2);
  }

  // ---------- left ground floor ----------
  ventana('frente', 0.5, 2.5, 0.75, 2.85, W - 0.02, {vidrio: VIDRIO, marco: OSCURO, nx: 3, ny: 2});
  for (let i = 0; i <= 14; i++) {
    const x = 0.52 + i * 0.14;
    caja(x - 0.012, x + 0.012, 0.7, 2.9, W - 0.13, W - 0.1, 'metal', OSCURO);
  }
  for (const y of [0.7, 1.4, 2.1, 2.86]) caja(0.45, 2.55, y, y + 0.04, W - 0.14, W, 'metal', OSCURO);
  // reddish infill panel
  caja(2.95, 4.65, 0.75, 2.85, W - 0.06, W, 'ladrillo', 0x80503a);
  caja(2.88, 4.72, 2.85, 2.95, W - 0.09, W, 'concreto', 0x5a4438);
  caja(2.88, 4.72, 0.66, 0.75, W - 0.09, W, 'concreto', 0x5a4438);
  // downpipe
  caja(4.98, 5.08, 0, 3.15, W - 0.12, W, 'metal', 0x3a3a3a);

  // ---------- white entrance portal ----------
  caja(5.5, 5.88, 0, 3.05, 0.02, W, 'liso', BLANCO);
  caja(7.78, 8.6, 0, 3.05, 0.02, W, 'liso', BLANCO);
  caja(5.88, 7.78, 2.5, 3.05, 0.02, W, 'liso', BLANCO);
  caja(5.88, 7.78, 0, 2.5, 0.6, W, 'liso', 0x24272a);
  ventana('frente', 5.9, 7.76, 2.02, 2.48, 0.59, {vidrio: VIDRIO, marco: OSCURO, nx: 3});
  ventana('frente', 5.9, 6.83, 0.04, 2.0, 0.59, {vidrio: VIDRIO, marco: OSCURO, nx: 2});
  ventana('frente', 6.83, 7.76, 0.04, 2.0, 0.59, {vidrio: VIDRIO, marco: OSCURO, nx: 2});
  caja(6.74, 6.77, 0.85, 1.35, 0.48, 0.6, 'metal', 0xc0c2c4);
  caja(6.89, 6.92, 0.85, 1.35, 0.48, 0.6, 'metal', 0xc0c2c4);
  aviso('frente', 6.6, 7.05, 2.62, 2.84, 0.0, 'No. 105-24', {fondo: 0xdadada, tinta: 0x333333});

  // ---------- big white sign box ----------
  caja(4.7, 9.6, 3.0, 5.05, -0.1, 1.7, 'liso', 0xf5f5f4);
  caja(4.68, 9.62, 5.03, 5.1, -0.12, 1.72, 'liso', 0xdcdcda);
  // blue cross
  caja(5.35, 5.57, 4.24, 4.84, -0.17, -0.1, 'liso', AZUL);
  caja(5.16, 5.35, 4.43, 4.65, -0.17, -0.1, 'liso', AZUL);
  caja(5.57, 5.76, 4.43, 4.65, -0.17, -0.1, 'liso', AZUL);
  aviso('frente', 5.84, 8.14, 4.2, 4.86, -0.12, 'Smerchz', {fondo: 0xf5f5f4, tinta: 0x26323f});
  aviso('frente', 8.16, 9.46, 4.2, 4.86, -0.12, 'Pain', {fondo: 0xf5f5f4, tinta: AZUL});
  caja(6.8, 7.5, 4.0, 4.04, -0.13, -0.1, 'liso', AZUL);
  aviso('frente', 6.0, 8.8, 3.58, 3.88, -0.12, 'Clínicas con tecnologías', {fondo: 0xf5f5f4, tinta: 0x3a3f45});
  aviso('frente', 5.8, 9.0, 3.2, 3.5, -0.12, 'para el tratamiento del dolor', {fondo: 0xf5f5f4, tinta: 0x3a3f45});

  // ---------- red sign band ----------
  caja(9.6, 14.75, 3.12, 4.8, 1.22, W + 0.2, 'liso', ROJO);
  caja(9.6, 14.75, 4.8, 4.86, 1.2, W + 0.22, 'metal', 0xa51f29);
  const pr = 1.2;
  aviso('frente', 10.7, 13.75, 4.32, 4.66, pr, 'Cra 45A No. 105 - 24', {fondo: 0xf6eeee, tinta: ROJO});
  aviso('frente', 10.1, 12.0, 3.99, 4.24, pr, 'Salud sin Dolor', {fondo: 0xf6eeee, tinta: ROJO});
  aviso('frente', 12.1, 14.3, 3.99, 4.24, pr, '@saludsindolorcol', {fondo: 0xf6eeee, tinta: ROJO});
  aviso('frente', 9.9, 14.5, 3.61, 3.91, pr, 'www.saludsindolor.com', {fondo: 0xf6eeee, tinta: ROJO});
  aviso('frente', 9.9, 12.1, 3.23, 3.53, pr, '300 9108801', {fondo: 0xf6eeee, tinta: ROJO});
  aviso('frente', 12.25, 14.4, 3.23, 3.53, pr, '320 4610037', {fondo: 0xf6eeee, tinta: ROJO});

  // ---------- right ground floor ----------
  // dark barred side door next to the portal
  ventana('frente', 8.68, 9.62, 0.05, 2.95, W - 0.02, {vidrio: 0x1d2328, marco: OSCURO, nx: 2, ny: 3});
  for (let i = 0; i < 7; i++) {
    const x = 8.75 + i * 0.133;
    caja(x - 0.012, x + 0.012, 0.05, 2.95, W - 0.12, W - 0.09, 'metal', OSCURO);
  }
  for (const y of [0.05, 1.05, 2.05, 2.91]) caja(8.68, 9.62, y, y + 0.04, W - 0.13, W, 'metal', OSCURO);

  // large barred window
  ventana('frente', 10.65, 13.6, 0.6, 3.0, W - 0.02, {vidrio: VIDRIO, marco: OSCURO, nx: 4, ny: 2});
  caja(10.55, 13.7, 0.5, 0.6, W - 0.16, W, 'concreto', 0x6d665e);
  for (let i = 0; i <= 20; i++) {
    const x = 10.67 + i * 0.1455;
    caja(x - 0.011, x + 0.011, 0.6, 3.0, W - 0.14, W - 0.115, 'metal', 0xc9cac8);
  }
  for (const y of [0.62, 1.2, 1.8, 2.4, 2.96]) caja(10.62, 13.63, y, y + 0.035, W - 0.15, W, 'metal', 0xb5b7b5);
  // right end pilaster
  caja(14.5, 14.75, 0, 3.15, W - 0.12, W, 'ladrillo', 0x7c6e62);

  // ---------- back facades ----------
  for (const x of [5.2, 8.2, 11.2]) {
    ventana('fondo', x, x + 1.8, 1.0, 2.4, 21.16, {vidrio: 0x3a4a54, marco: 0xd0d0cc, nx: 2});
  }
  ventana('fondo', 13.4, 14.3, 0.05, 2.2, 21.16, {vidrio: 0x3a4a54, marco: OSCURO});
  ventana('fondo', 1.2, 2.9, 1.0, 2.3, 25.96, {vidrio: 0x3a4a54, marco: 0xd0d0cc, nx: 2});
  ventana('der', 22.4, 23.9, 1.0, 2.3, 3.96, {vidrio: 0x3a4a54, marco: 0xd0d0cc, nx: 2});

  // ---------- rooftop details ----------
  for (const x of [3.2, 7.2, 11.2]) {
    caja(x, x + 1.1, 3.95, 4.42, 6.5, 8.0, 'metal', 0x9a9c9a);
    techo(x + 0.08, x + 1.02, 6.58, 7.92, 4.43, 'vidrio', 0x8fa6b2);
  }
  caja(12.4, 13.4, 3.8, 4.75, 15.5, 16.5, 'liso', 0x25282b);
  caja(5.4, 5.6, 3.8, 4.8, 15.0, 15.2, 'metal', 0x8c8f90);
}
