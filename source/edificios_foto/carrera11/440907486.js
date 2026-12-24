export const medidas = { ancho: 53.5, fondo: 11.7, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dad6, GRIS = 0xb4b8b8, GRISOSC = 0x8d9394, NEGRO = 0x1c1e21, ROJO = 0xc4262e;
  const TERRA = 0xa3563f, VID = 0x2b343a, ALU = 0xb9bbb6, VERDE = 0x1f5a48, OSC = 0x34383b;
  const W = 0.6, G = 1.2, B = 11.6; // upper wall plane, recessed ground floor plane, back

  // ---------- helpers ----------
  const toldo = (x0, x1, yb, ya, z0, z1, col, colV) => {
    cuad([x0, yb, z0], [x1, yb, z0], [x1, ya, z1], [x0, ya, z1], 'liso', col);
    caja(x0, x1, yb - 0.24, yb, z0, z0 + 0.04, 'liso', colV);
    for (const x of [x0, x1])
      cuad([x, yb - 0.24, z0], [x, yb, z0], [x, ya, z1], [x, yb - 0.24, z1], 'liso', colV);
  };
  const letrero = (x0, x1, y0, y1, z, txt, fondo, tinta) => {
    caja(x0, x1, y0, y1, z, W + 0.02, 'liso', fondo);
    aviso('frente', x0 + 0.05, x1 - 0.05, y0 + 0.05, y1 - 0.05, z - 0.02, txt, { fondo, tinta });
  };
  const pilar = (x0, x1, col, y1 = 3.05) => caja(x0, x1, 0, y1, W, G + 0.05, 'liso', col);
  const vitrina = (x0, x1, y0, y1, nx, ny, marco, vidrio = VID) =>
    ventana('frente', x0, x1, y0, y1, G, { vidrio, marco, nx, ny, grosor: 0.06 });
  const matera = (x0, x1, y0, y1, z0, z1, col, linea) => {
    caja(x0, x1, y0, y1, z0, z1, 'metal', col);
    for (let y = y0 + 0.1; y < y1 - 0.05; y += 0.12)
      pano('frente', x0, x1, y, y + 0.03, z0 - 0.01, 'metal', linea);
  };
  const cubierta = (x0, x1) => {
    caja(x0, x1, 6.2, 6.52, -1.0, B, 'liso', GRIS);
    caja(x0, x1, 6.52, 6.64, -1.08, B, 'concreto', 0x4b4e4e);
    pano('frente', x0, x1, 6.2, 6.25, -1.02, 'liso', GRISOSC);
    techo(x0 + 0.2, x1 - 0.2, -0.8, B - 0.2, 6.66, 'concreto', 0x7b7d7a);
  };

  // ================= LEFT BLOCK =================
  caja(0.1, 21.2, 0, 4.05, G, B, 'liso', BLANCO);
  caja(0.1, 21.2, 3.0, 4.05, W, G + 0.05, 'liso', BLANCO);
  caja(0.1, 21.2, 4.05, 6.2, W, B, 'liso', GRIS);
  caja(0.1, 21.7, 4.02, 4.26, 0.2, W + 0.1, 'liso', 0xc3c7c6);
  cubierta(0.1, 21.9);
  // terracotta platform and steps
  caja(0.1, 21.2, 0, 0.45, -0.85, G + 0.05, 'ladrillo', TERRA);
  caja(12.6, 16.0, 0, 0.23, -1.25, -0.85, 'ladrillo', TERRA);
  techo(0.1, 21.2, -0.85, G, 0.46, 'liso', 0xa85b45);

  // upper windows
  const alta = (x0, x1, nx, y1 = 5.45) =>
    ventana('frente', x0, x1, 4.36, y1, W, { vidrio: VID, marco: ALU, nx, ny: 1, grosor: 0.07 });
  alta(0.3, 1.75, 2); alta(1.85, 3.8, 3);
  alta(5.3, 7.5, 3);
  alta(8.0, 11.5, 4, 5.9);
  alta(12.0, 16.1, 5, 5.9);
  // piers and shading between windows
  for (const x of [4.0, 4.95, 7.6, 11.6]) caja(x, x + 0.28, 4.26, 6.2, W - 0.12, W, 'liso', 0xa5aaaa);
  // open casement
  caja(16.25, 16.3, 4.36, 5.9, W - 0.7, W, 'metal', OSC);
  ventana('izq', W - 0.66, W - 0.04, 4.4, 5.86, 16.25, { vidrio: VID, marco: OSC, grosor: 0.05, saliente: 0.03 });
  // projecting blank panel on the right
  caja(17.9, 20.9, 4.26, 6.2, W - 0.22, W, 'liso', 0xa9aeae);
  pano('frente', 16.4, 17.9, 4.26, 6.2, W - 0.01, 'liso', 0xc6cac8);

  // second-floor billiards banners
  const billar = (x0, x1) => {
    caja(x0, x1, 5.42, 6.05, W - 0.2, W, 'liso', 0x211d1d);
    aviso('frente', x0 + 0.35, x1 - 1.25, 5.5, 6.0, W - 0.22, 'Billares, Bolirana, Bar', { fondo: 0x211d1d, tinta: 0xe0432c });
    aviso('frente', x1 - 0.85, x1 - 0.05, 5.47, 6.0, W - 0.22, '2do. Piso', { fondo: 0x3a2a22, tinta: 0xffffff });
    cuad([x1 - 1.25, 5.55, W - 0.22], [x1 - 0.88, 5.5, W - 0.22], [x1 - 0.88, 5.8, W - 0.22], [x1 - 1.25, 5.72, W - 0.22], 'liso', 0xc98a4b);
    pano('frente', x0 + 0.02, x0 + 0.32, 5.45, 6.02, W - 0.22, 'liso', 0x1f5c55);
  };
  billar(0.15, 4.3); billar(5.4, 10.0); billar(10.9, 16.0);

  // ONE (red / black)
  const one = (x0, x1) => {
    caja(x0, x1, 3.15, 4.0, W - 0.2, W + 0.02, 'liso', NEGRO);
    for (let i = 0; i < 3; i++) pano('frente', x0, x1, 3.22 + i * 0.2, 3.33 + i * 0.2, W - 0.215, 'liso', ROJO);
    const c = (x0 + x1) / 2;
    caja(c - 0.34, c + 0.34, 3.24, 3.92, W - 0.25, W - 0.19, 'liso', 0xe8e8e8);
    aviso('frente', c - 0.3, c + 0.3, 3.28, 3.88, W - 0.27, 'ONE', { fondo: NEGRO, tinta: 0xffffff });
    toldo(x0, x1, 2.88, 3.15, -0.2, W, 0xb8232b, 0xd23a3c);
  };
  one(0.1, 3.5); one(3.58, 6.95);
  pilar(0.1, 0.55, ROJO); pilar(3.3, 3.75, ROJO); pilar(6.7, 7.0, ROJO);
  vitrina(0.6, 3.25, 0.5, 2.95, 3, 1, NEGRO);
  vitrina(3.8, 6.65, 0.5, 2.95, 3, 1, NEGRO);
  aviso('frente', 1.7, 2.8, 1.5, 2.1, G - 0.08, '20%', { fondo: ROJO, tinta: 0xffffff });

  // blue awning restaurant
  toldo(6.95, 12.45, 2.95, 3.6, -1.1, W, 0x3a4a86, 0x20263f);
  pilar(7.0, 7.45, BLANCO); pilar(11.75, 12.1, 0x8a5a45); pilar(12.1, 12.45, BLANCO);
  vitrina(7.5, 8.7, 0.5, 2.6, 8, 1, 0x7d807c);
  vitrina(8.75, 10.8, 0.5, 2.6, 2, 1, OSC);
  vitrina(10.85, 11.7, 0.5, 2.6, 1, 1, OSC, 0x15191c);
  vitrina(7.5, 11.7, 2.65, 2.98, 4, 1, OSC);
  for (const x of [7.05, 12.35]) caja(x - 0.03, x + 0.03, 0.4, 2.95, -0.84, -0.78, 'metal', OSC);
  matera(6.6, 7.95, 0.45, 0.8, -0.8, -0.35, 0xb0633c, 0x8f4e30);
  matera(8.0, 11.0, 0.0, 0.95, -1.25, -0.8, 0xa3a7a7, 0x7b8080);

  // SUBWAY
  pano('frente', 12.45, 12.8, 3.05, 4.02, W - 0.03, 'liso', 0x5c9a3a);
  pano('frente', 17.2, 17.55, 3.05, 4.02, W - 0.03, 'liso', 0x5c9a3a);
  caja(12.8, 17.2, 3.12, 4.0, W - 0.15, W + 0.02, 'liso', 0xeeeeea);
  aviso('frente', 13.3, 14.95, 3.2, 3.95, W - 0.17, 'SUB', { fondo: 0xeeeeea, tinta: 0xf0b414 });
  aviso('frente', 14.95, 16.75, 3.2, 3.95, W - 0.17, 'WAY', { fondo: 0xeeeeea, tinta: 0x2f9a45 });
  toldo(12.55, 18.3, 2.72, 3.1, -0.95, W, 0x2f5f50, 0x1c4a3c);
  for (const x of [12.9, 15.0, 17.1])
    aviso('frente', x, x + 0.9, 2.5, 2.7, -0.97, 'SUBWAY', { fondo: 0x1c4a3c, tinta: 0xe9e6d2 });
  pilar(12.45, 12.7, 0x5c9a3a); pilar(17.5, 17.8, 0x2b4a3c);
  vitrina(12.75, 13.9, 0.5, 2.95, 1, 1, OSC);
  vitrina(13.95, 15.4, 0.5, 2.95, 2, 1, OSC, 0x181c1e);
  vitrina(15.45, 17.45, 0.5, 2.95, 2, 1, OSC);
  aviso('frente', 14.1, 14.95, 2.62, 2.87, G - 0.09, 'ABIERTO', { fondo: 0x1a0d0d, tinta: 0xff3a2a });
  aviso('frente', 12.95, 13.7, 1.1, 2.3, G - 0.09, 'PROMO $14.900', { fondo: 0x4a4726, tinta: 0xf2c832 });
  // projecting Subway sign on its post
  caja(19.05, 19.13, 0, 3.0, -1.15, -1.07, 'metal', OSC);
  caja(18.2, 19.95, 2.95, 3.65, -1.2, -1.02, 'liso', VERDE);
  aviso('frente', 18.25, 19.05, 3.0, 3.6, -1.22, 'SUB', { fondo: VERDE, tinta: 0xf0b414 });
  aviso('frente', 19.05, 19.9, 3.0, 3.6, -1.22, 'WAY', { fondo: VERDE, tinta: 0xffffff });
  // rusty planters with glass screen and posters
  for (let i = 0; i < 3; i++) {
    const x = 16.1 + i * 1.7;
    caja(x, x + 1.66, 0, 0.85, -1.35, -0.8, 'metal', 0x5d4338);
    caja(x + 0.04, x + 1.62, 0.85, 1.95, -1.1, -1.06, 'vidrio', 0x6f8582);
  }
  aviso('frente', 16.3, 17.4, 0.9, 1.9, -1.12, 'NUEVO MENU', { fondo: 0x24332b, tinta: 0xffffff });
  aviso('frente', 17.95, 19.2, 0.9, 1.9, -1.12, 'SUBDIA $14.900', { fondo: 0x3f8f3c, tinta: 0xf5d83a });
  aviso('frente', 19.75, 20.95, 0.9, 1.9, -1.12, 'SUBPOLLO $10.900', { fondo: 0x23483b, tinta: 0xffffff });

  // brown awning unit, right end of left block
  toldo(18.35, 21.2, 2.75, 3.35, -0.9, W, 0x6d605b, 0x574c48);
  pilar(20.85, 21.2, BLANCO);
  vitrina(17.85, 20.8, 0.5, 2.95, 3, 1, OSC, 0x1d2123);

  // ================= MIDDLE (single storey with covered terrace) =================
  caja(21.2, 33.4, 0, 4.0, 1.95, B, 'liso', 0xc9bda6);
  caja(21.2, 33.4, 2.95, 4.0, 1.25, 2.0, 'liso', 0x2a3138);
  caja(21.2, 33.4, 4.0, 4.2, 1.2, B, 'liso', 0x27303a);
  techo(21.2, 33.4, 1.3, 2.6, 4.21, 'concreto', 0x6a6a5e);
  caja(21.2, 33.4, 4.2, 5.55, 2.6, B, 'liso', 0xa59c8c);
  for (let i = 1; i < 5; i++) pano('frente', 21.2 + i * 2.44, 21.23 + i * 2.44, 4.2, 5.55, 2.59, 'liso', 0x857d70);
  // arched translucent canopy
  const N = 10, cx0 = 21.9, cx1 = 32.9;
  const arco = t => 5.5 + 0.62 * Math.sin(Math.PI * t);
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N;
    const a = cx0 + (cx1 - cx0) * t0, b = cx0 + (cx1 - cx0) * t1;
    const ya = arco(t0), yb = arco(t1);
    cuad([a, ya, 1.5], [b, yb, 1.5], [b, yb, 6.0], [a, ya, 6.0], 'liso', 0xb9ad92);
    cuad([a, ya - 0.08, 1.49], [b, yb - 0.08, 1.49], [b, yb + 0.02, 1.49], [a, ya + 0.02, 1.49], 'metal', 0x5b5347);
    cuad([a, ya - 0.03, 1.5], [a + 0.06, ya - 0.03, 1.5], [a + 0.06, ya - 0.03, 6.0], [a, ya - 0.03, 6.0], 'metal', 0x6b6152);
    cuad([a, 5.5, 6.0], [b, 5.5, 6.0], [b, yb, 6.0], [a, ya, 6.0], 'liso', 0xa59c8c);
  }
  for (const t of [0.02, 0.4, 0.98]) {
    const x = cx0 + (cx1 - cx0) * t;
    caja(x - 0.03, x + 0.03, 4.2, arco(t), 1.5, 1.56, 'metal', 0xc8c8c2);
  }
  // terrace planting along the parapet
  for (let i = 0; i < 9; i++) {
    const x = 25.4 + i * 0.85, h = 0.35 + 0.12 * (i % 3);
    for (let k = -2; k <= 2; k++)
      cuad([x - 0.03, 4.18, 1.45], [x + 0.03, 4.18, 1.45], [x + k * 0.16 + 0.01, 4.2 + h - Math.abs(k) * 0.07, 1.4], [x + k * 0.16 - 0.01, 4.2 + h - Math.abs(k) * 0.07, 1.4], 'liso', 0x5b6b3c);
  }
  // Burger Nogal sign
  caja(21.75, 23.75, 3.5, 4.5, 0.85, 1.27, 'liso', 0x17181a);
  aviso('frente', 21.8, 23.7, 3.55, 4.45, 0.83, 'BURGER NOGAL', { fondo: 0x17181a, tinta: 0xd8cf9e });
  // grey awnings
  toldo(21.4, 27.7, 2.95, 3.5, -0.15, 1.25, 0x8b8783, 0x77726e);
  toldo(27.75, 33.1, 2.9, 3.5, -0.15, 1.25, 0x837f7c, 0x6c6865);
  // Ashly shopfront
  caja(21.5, 27.4, 2.42, 2.95, -0.14, -0.08, 'liso', 0x7d2328);
  aviso('frente', 21.55, 25.5, 2.45, 2.92, -0.16, 'Cigarreria, Cafeteria y Restaurante ASHLY', { fondo: 0x7d2328, tinta: 0xf3ead2 });
  pano('frente', 25.55, 26.4, 2.45, 2.92, -0.155, 'liso', 0xb8622d);
  pano('frente', 26.42, 27.0, 2.45, 2.92, -0.155, 'liso', 0xd3a83e);
  pano('frente', 27.02, 27.38, 2.45, 2.92, -0.155, 'liso', 0x6d9a45);
  caja(21.2, 21.5, 0, 2.95, 1.25, 2.0, 'liso', BLANCO);
  caja(24.2, 27.3, 0, 0.8, 1.25, 1.95, 'liso', 0xe6e6e2);
  caja(24.2, 27.3, 0.8, 1.75, 1.27, 1.3, 'vidrio', 0x56666a);
  for (const x of [24.2, 25.75, 27.24]) caja(x, x + 0.06, 0.8, 2.95, 1.25, 1.32, 'metal', NEGRO);
  ventana('frente', 24.3, 27.2, 0.8, 2.9, 1.95, { vidrio: 0x23282b, marco: OSC, nx: 3 });
  ventana('frente', 21.7, 24.0, 0.1, 2.7, 1.95, { vidrio: 0x3a3a38, marco: 0x8a8375, nx: 2 });
  aviso('frente', 26.6, 27.15, 0.1, 0.7, 1.23, 'MENU', { fondo: 0xf0eeee, tinta: 0xb02a2a });
  // yellow bay and dark opening
  caja(27.4, 27.55, 0, 2.95, 1.25, 2.0, 'liso', NEGRO);
  pano('frente', 27.55, 29.2, 0, 2.95, 1.93, 'liso', 0xb98320);
  ventana('frente', 29.3, 32.6, 0.05, 2.9, 1.95, { vidrio: 0x17191b, marco: NEGRO, nx: 3 });
  caja(32.75, 33.4, 0, 2.95, 1.25, 2.0, 'liso', NEGRO);

  // ================= RIGHT BLOCK =================
  const R = 52.8;
  caja(33.4, R, 0, 4.05, G, B, 'liso', BLANCO);
  caja(33.4, R, 3.0, 4.05, W, G + 0.05, 'liso', BLANCO);
  caja(33.4, R, 4.05, 6.2, W, B, 'liso', 0xcfcfc8);
  caja(33.1, 53.2, 4.02, 4.26, 0.25, W + 0.1, 'liso', 0xd6d8d5);
  cubierta(32.7, 53.4);
  // platform and steps
  caja(33.4, 37.0, 0, 0.18, 0.2, G + 0.05, 'concreto', 0x9a978f);
  caja(37.0, R, 0, 0.45, -0.7, G + 0.05, 'ladrillo', TERRA);
  caja(37.0, 47.6, 0, 0.3, -1.0, -0.7, 'ladrillo', TERRA);
  caja(37.0, 47.6, 0, 0.15, -1.3, -1.0, 'ladrillo', 0x8f4c38);
  techo(37.0, R, -0.7, G, 0.46, 'liso', 0xa85b45);

  // upper windows
  alta(33.8, 36.3, 1, 5.75);
  ventana('frente', 37.5, 42.7, 4.36, 5.75, W, { vidrio: 0x242b2e, marco: 0x6d6a60, nx: 4 });
  alta(44.6, 47.4, 3, 5.75);
  alta(48.2, 50.2, 2, 5.75);
  alta(50.7, 52.4, 2, 5.75);
  for (const x of [36.75, 43.3, 47.65]) caja(x, x + 0.35, 4.26, 6.2, W - 0.12, W, 'liso', 0xdededa);

  // Baluarte
  letrero(33.45, 37.0, 3.02, 4.0, W - 0.18, 'Baluarte RESTAURANTE - BUFFET', 0x7e6f2c, 0xf1ecd0);
  aviso('frente', 34.4, 35.6, 2.76, 2.98, G - 0.09, 'CRA 11', { fondo: 0xc9c6bc, tinta: 0x222222 });
  pilar(33.4, 33.65, BLANCO); pilar(36.35, 37.35, 0x2a2b2d);
  vitrina(33.7, 34.5, 0.2, 2.7, 5, 9, 0xb7a77a);
  vitrina(34.55, 35.45, 0.2, 2.7, 1, 1, 0x4b4438, 0x1b1c1d);
  vitrina(35.5, 36.3, 0.2, 2.7, 5, 9, 0xb7a77a);

  // Envia
  letrero(37.35, 41.1, 3.05, 3.95, W - 0.18, 'envia', 0xcf2230, 0xffffff);
  aviso('frente', 38.7, 41.0, 3.08, 3.27, W - 0.215, 'Mensajeria y Mercancias', { fondo: 0xcf2230, tinta: 0xffffff });
  vitrina(37.4, 40.0, 0.5, 2.95, 3, 14, 0x9a9c99);
  vitrina(40.1, 40.95, 0.5, 2.7, 1, 8, 0x7f8584);
  pilar(41.0, 41.3, BLANCO);

  // Publicidad / print shop
  letrero(41.3, 44.85, 3.02, 3.98, W - 0.18, 'PUBLICIDAD Diseño - Impresión', 0x1f3f8c, 0xffffff);
  pano('frente', 41.3, 44.85, 3.02, 3.1, W - 0.21, 'liso', ROJO);
  vitrina(41.35, 42.3, 0.5, 2.95, 1, 1, ALU);
  vitrina(42.35, 44.55, 0.5, 2.95, 2, 1, ALU, 0x2c3a52);
  aviso('frente', 42.45, 44.45, 0.6, 1.6, G - 0.09, 'CENTRO DE IMPRESION Y DISEÑO', { fondo: 0x24479a, tinta: 0xffffff });
  aviso('frente', 41.5, 42.15, 0.9, 2.3, G - 0.09, 'PLOTTER', { fondo: 0x1c2a5c, tinta: 0xffffff });
  pilar(44.55, 44.9, BLANCO);

  // Mac Pollo
  letrero(44.9, 48.55, 3.02, 3.98, W - 0.18, 'Mac Pollo', 0x17191b, 0xe5d3a0);
  vitrina(45.0, 46.4, 0.5, 2.8, 1, 1, 0x3a3d3e, 0x15181a);
  vitrina(46.5, 48.2, 0.5, 2.9, 9, 2, 0xe2e2de);
  aviso('frente', 45.2, 45.75, 1.5, 2.2, G - 0.09, 'ABIERTO', { fondo: 0xf0f0ee, tinta: 0x333333 });
  pilar(48.25, 48.55, BLANCO);

  // corner burger restaurant with green awning
  caja(48.6, R, 3.05, 3.98, W - 0.12, W + 0.02, 'liso', 0x222527);
  toldo(47.8, 53.3, 2.8, 3.45, -1.1, W - 0.12, 0x2c7a62, 0x1d5a48);
  for (const x of [48.0, 50.4, 53.1]) caja(x - 0.04, x + 0.04, 0, 2.8, -0.78, -0.7, 'metal', 0x20302b);
  vitrina(48.6, 49.4, 0.5, 2.95, 1, 1, 0x20302b);
  vitrina(49.45, 51.0, 0.5, 2.95, 2, 1, 0x20302b, 0x191c1d);
  vitrina(51.05, 52.6, 0.5, 2.95, 2, 1, 0x20302b);
  aviso('frente', 51.3, 52.4, 1.2, 2.3, G - 0.09, 'I AM BURGER', { fondo: 0x2a2320, tinta: 0xf1e6d0 });
  caja(47.95, 49.0, 0.45, 2.6, -0.6, -0.56, 'vidrio', 0x5d6f6c);
  caja(49.0, 50.4, 0, 0.3, -1.05, -0.7, 'concreto', 0xb0aca2);
  matera(47.65, 49.0, 0, 0.95, -1.35, -0.7, 0xdcdcd7, 0xaeb0ac);
  matera(50.4, 53.0, 0, 0.95, -1.35, -0.7, 0xdcdcd7, 0xaeb0ac);
  caja(47.75, 48.9, 0.95, 1.4, -1.25, -0.8, 'liso', 0x4b6238);
  caja(50.5, 52.9, 0.95, 1.4, -1.25, -0.8, 'liso', 0x4b6238);

  // ================= SIDES =================
  // right end (visible around the corner)
  rejilla(1.2, 11.2, 4.4, 5.7, 4, 1, (a, b, c, d) =>
    ventana('der', a, b, c, d, R, { vidrio: VID, marco: ALU, nx: 2 }), { margenX: 0.3, margenY: 0 });
  ventana('der', 1.5, 5.2, 0.6, 2.8, R, { vidrio: VID, marco: 0x20302b, nx: 3 });
  pano('der', G, B, 3.05, 3.95, R + 0.02, 'liso', 0x222527);
  // left end
  ventana('izq', 1.2, 3.6, 4.4, 5.6, 0.1, { vidrio: VID, marco: ALU, nx: 2, saliente: 0.05 });
  // walls facing the terrace: barred window on the left block
  ventana('der', 0.95, 2.3, 4.45, 5.85, 21.2, { vidrio: VID, marco: 0xd0d0ca, nx: 8, ny: 2, grosor: 0.05 });

  // ================= BACK =================
  const atras = (x0, x1, n) => {
    rejilla(x0, x1, 4.6, 5.6, n, 1, (a, b, c, d) =>
      ventana('fondo', a, b, c, d, B, { vidrio: VID, marco: ALU, nx: 2, saliente: 0.05 }), { margenX: 0.5, margenY: 0 });
    rejilla(x0, x1, 0, 2.3, Math.floor(n / 2), 1, (a, b, c, d) => {
      const m = (a + b) / 2;
      pano('fondo', m - 0.5, m + 0.5, 0.02, 2.2, B + 0.03, 'metal', 0x70767a);
    }, { margenX: 0, margenY: 0 });
  };
  atras(0.4, 21.0, 7);
  atras(33.7, 52.5, 6);
  pano('fondo', 26.5, 27.6, 0.02, 2.2, B + 0.03, 'metal', 0x70767a);

  // ================= ROOF DETAILS =================
  caja(33.6, 35.2, 6.6, 7.0, 4.5, 6.5, 'concreto', 0x9c9c96);
  caja(9.0, 10.6, 6.6, 7.3, 7.5, 9.3, 'concreto', 0x9c9c96);
  caja(44.0, 45.5, 6.6, 7.3, 7.5, 9.3, 'concreto', 0x9c9c96);
  caja(16.0, 16.7, 6.6, 6.95, 6.0, 6.7, 'metal', 0x8b9092);
  // small floodlights on the eaves
  for (const x of [7.4, 15.4, 38.2]) {
    caja(x, x + 0.05, 6.6, 7.1, -0.6, -0.55, 'metal', OSC);
    caja(x - 0.1, x + 0.15, 7.05, 7.22, -0.75, -0.53, 'metal', 0x2c2f31);
  }
}
