export const medidas = { ancho: 7.4, fondo: 14.7, alto: 8.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1c1f, NEGRO2 = 0x25262a, JUNTA = 0x303238, BLANCO = 0xe6e5e0;
  const GRIS = 0x8f8c86, MURO = 0xa9a59c, VID = 0x39444b, VIDOSC = 0x27303a;
  const MARCO = 0xd5d6d4, LETRA = 0xdcdde0, LOSA = 0x77756f, PIEDRA = 0x9a9080;
  const W = 7.3;

  // ---------- Main volumes ----------
  caja(0, W, 0, 3.3, 0.6, 9.4, 'concreto', MURO);
  caja(0, W, 3.3, 7.2, 0.12, 9.4, 'concreto', MURO);
  caja(0, 5.3, 0, 6.3, 9.4, 14.7, 'concreto', MURO);

  // ---------- Black upper facade, framing the display window ----------
  caja(0, W, 5.35, 8.0, 0, 0.3, 'liso', NEGRO);
  caja(0, 0.6, 3.3, 5.35, 0, 0.3, 'liso', NEGRO);
  caja(7.08, W, 3.3, 5.35, 0, 0.3, 'liso', NEGRO);
  caja(0, W, 3.0, 3.52, 0, 0.6, 'liso', NEGRO);
  caja(0, W, 8.0, 8.05, 0, 0.34, 'metal', NEGRO2);

  // Subtle joints of the black cladding
  for (const y of [5.75, 6.4, 7.05, 7.6]) pano('frente', 0.02, W - 0.02, y, y + 0.015, -0.006, 'liso', JUNTA);
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    pano('frente', x, x + 0.015, 5.4, 7.98, -0.006, 'liso', JUNTA);
  }
  for (const y of [3.95, 4.65]) {
    pano('frente', 0.02, 0.58, y, y + 0.015, -0.006, 'liso', JUNTA);
  }

  // ---------- Second-floor display windows ----------
  ventana('frente', 0.6, 3.28, 3.52, 5.35, 0.1, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.08});
  ventana('frente', 3.28, 7.08, 3.52, 5.35, 0.1, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.08});
  // Low opening vents
  ventana('frente', 1.42, 2.4, 3.57, 3.8, 0.07, {vidrio: VID, marco: BLANCO, grosor: 0.04, saliente: 0.04});
  ventana('frente', 4.55, 5.55, 3.57, 3.8, 0.07, {vidrio: VID, marco: BLANCO, grosor: 0.04, saliente: 0.04});

  // ---------- Dog logo, raised from the wall ----------
  const X = u => (u - 195) / 365 * 7.4;
  const Y = v => (800 - v) * 0.0206;
  const dog = (a, b, c, d) => cuad(
    [X(a[0]), Y(a[1]), -0.04], [X(b[0]), Y(b[1]), -0.04],
    [X(c[0]), Y(c[1]), -0.04], [X(d[0]), Y(d[1]), -0.04], 'liso', LETRA);
  dog([386, 440], [402, 436], [403, 441], [388, 449]);
  dog([386, 440], [398, 444], [399, 460], [383, 455]);
  dog([383, 455], [399, 460], [402, 473], [370, 465]);
  dog([370, 465], [402, 473], [396, 481], [361, 474]);
  dog([361, 474], [396, 480], [384, 484], [357, 483]);
  dog([392, 472], [401, 472], [401, 483], [394, 483]);
  dog([392, 480], [401, 480], [405, 484], [390, 484]);
  dog([343, 480], [361, 474], [359, 482], [345, 484]);

  // ---------- Signs ----------
  aviso('frente', 2.05, 5.25, 5.8, 6.24, -0.03, 'Juan Pablo Murillo', {fondo: NEGRO, tinta: LETRA});
  aviso('frente', 3.65, 5.35, 3.04, 3.5, -0.03, 'NOVIOS', {fondo: NEGRO, tinta: LETRA});

  // ---------- Left shop: ANGEL KUJABAN ----------
  caja(0, 0.6, 0, 3.0, 0, 0.6, 'liso', BLANCO);
  caja(3.27, 3.6, 0, 3.0, 0, 0.6, 'liso', BLANCO);
  caja(0.6, 3.27, 0, 0.1, 0.05, 0.6, 'concreto', LOSA);
  caja(0.6, 3.27, 2.72, 3.0, 0.1, 0.6, 'liso', NEGRO);
  ventana('frente', 0.6, 1.25, 0.1, 2.72, 0.58, {vidrio: VIDOSC, marco: 0x3a3c40, grosor: 0.05});
  ventana('frente', 1.25, 2.3, 0.1, 2.72, 0.58, {vidrio: VIDOSC, marco: 0x3a3c40, grosor: 0.05});
  ventana('frente', 2.3, 3.27, 0.1, 2.72, 0.58, {vidrio: VIDOSC, marco: 0x3a3c40, grosor: 0.05});
  caja(2.36, 2.4, 0.95, 1.65, 0.48, 0.58, 'metal', 0xc4c6c8);

  // Black awning with sloped top and lettered valance
  caja(0, 3.6, 2.72, 3.12, -0.7, 0, 'liso', NEGRO2);
  inclinado(0, 3.6, 3.12, -0.7, 3.5, 0, 'liso', NEGRO2);
  for (const x of [0.005, 3.595])
    cuad([x, 3.12, -0.7], [x, 3.12, 0], [x, 3.5, 0], [x, 3.31, -0.35], 'liso', NEGRO2);
  aviso('frente', 1.0, 2.9, 2.79, 3.05, -0.715, 'ANGEL KUJABAN', {fondo: NEGRO2, tinta: 0xf2f2f0});

  // ---------- Right shop: NOVIOS, on a raised floor ----------
  caja(3.6, W, 0, 0.62, 0, 0.6, 'liso', NEGRO);
  caja(3.6, W, 0.62, 3.0, 0.3, 0.6, 'liso', NEGRO2);
  caja(7.1, W, 0.62, 3.0, 0, 0.3, 'liso', NEGRO);
  ventana('frente', 3.6, 4.65, 0.62, 3.0, 0.28, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 4.65, 5.55, 0.62, 2.55, 0.28, {vidrio: VIDOSC, marco: MARCO, grosor: 0.06, saliente: 0.09});
  ventana('frente', 4.65, 5.55, 2.55, 3.0, 0.28, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 5.55, 7.1, 0.62, 3.0, 0.28, {vidrio: VID, marco: MARCO, grosor: 0.05});
  caja(4.76, 4.8, 1.3, 2.0, 0.16, 0.28, 'metal', 0xc9a765);
  // Entrance steps
  caja(3.75, 5.2, 0, 0.42, -0.35, 0, 'concreto', PIEDRA);
  caja(3.75, 5.2, 0, 0.21, -0.7, -0.35, 'concreto', PIEDRA);
  // Projecting black plinth under the right window
  caja(5.55, W, 0, 0.55, -0.12, 0, 'liso', NEGRO);

  // White planter against the pier between the shops
  caja(3.36, 3.68, 0, 1.15, -0.36, 0, 'liso', BLANCO);
  for (let i = 0; i < 5; i++) {
    const x = 3.4 + i * 0.05, h = 1.55 + (i % 3) * 0.12;
    cuad([x, 1.14, -0.25 + (i % 2) * 0.12], [x + 0.06, 1.14, -0.25 + (i % 2) * 0.12],
      [x + 0.05, h, -0.22 + (i % 2) * 0.1], [x + 0.02, h, -0.22 + (i % 2) * 0.1], 'liso', 0x65783f);
  }

  // ---------- Party walls: black return at the front ----------
  pano('izq', 0.12, 1.2, 3.3, 7.2, -0.0, 'liso', NEGRO);
  caja(W, W + 0.015, 3.0, 7.2, 0.12, 2.2, 'liso', NEGRO);

  // ---------- Main roof and parapets ----------
  techo(0.15, W - 0.15, 0.3, 9.25, 7.215, 'concreto', LOSA);
  caja(0, 0.15, 7.2, 7.6, 0.3, 9.4, 'concreto', MURO);
  caja(W - 0.15, W, 7.2, 7.6, 0.3, 9.4, 'concreto', MURO);
  caja(0.15, W - 0.15, 7.2, 7.6, 9.25, 9.4, 'concreto', MURO);
  // Stepped returns behind the tall front parapet
  caja(0, 0.15, 7.6, 8.0, 0.3, 1.0, 'liso', NEGRO);
  caja(W - 0.15, W, 7.6, 8.0, 0.3, 1.0, 'liso', NEGRO);
  // Skylight and rooftop equipment
  caja(2.5, 4.7, 7.2, 7.45, 4.0, 6.2, 'concreto', GRIS);
  techo(2.58, 4.62, 4.08, 6.12, 7.465, 'vidrio', 0x6f8590);
  for (const x of [3.2, 3.95]) caja(x, x + 0.05, 7.45, 7.49, 4.0, 6.2, 'metal', 0x9a9c9d);
  caja(5.5, 6.5, 7.2, 7.8, 7.2, 8.0, 'metal', 0xb5b7b6);
  caja(0.7, 1.7, 7.2, 7.95, 7.4, 8.4, 'liso', 0x3c4a55);

  // ---------- Lower rear wing roof ----------
  techo(0.15, 5.15, 9.4, 14.55, 6.315, 'concreto', LOSA);
  caja(0, 0.15, 6.3, 6.7, 9.4, 14.7, 'concreto', MURO);
  caja(5.15, 5.3, 6.3, 6.7, 9.4, 14.7, 'concreto', MURO);
  caja(0.15, 5.15, 6.3, 6.7, 14.55, 14.7, 'concreto', MURO);

  // ---------- Rear facades ----------
  rejilla(0.4, 4.9, 3.9, 5.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.63, {vidrio: VID, marco: 0x6d6f70, nx: 2, saliente: 0.05});
  }, {margenX: 0.2, margenY: 0});
  // Reveal strips tying the rear windows to the wall
  pano('fondo', 0, 5.3, 3.2, 3.3, 14.7, 'concreto', GRIS);
  for (let i = 0; i < 3; i++) {
    const a = 0.6 + i * 1.5;
    ventana('fondo', a, a + 1.1, 3.9, 5.5, 14.7 - 0.06 + 0.055, {vidrio: VID, marco: 0x6d6f70, nx: 2, saliente: 0.0});
    pano('fondo', a + 0.05, a + 1.05, 3.95, 5.45, 14.7, 'vidrio', VID);
  }
  pano('fondo', 0.7, 1.7, 0, 2.2, 14.7, 'metal', 0x55585a);
  pano('fondo', 2.4, 4.6, 1.0, 2.3, 14.7, 'vidrio', VID);
  ventana('fondo', 5.6, 7.0, 3.9, 5.4, 9.4, {vidrio: VID, marco: 0x6d6f70, nx: 2});
  ventana('fondo', 5.6, 7.0, 0.9, 2.3, 9.4, {vidrio: VID, marco: 0x6d6f70, nx: 2});
  // Rear wing windows facing the small courtyard
  for (const y of [0.9, 3.9]) {
    ventana('der', 10.3, 11.7, y, y + 1.4, 5.3, {vidrio: VID, marco: 0x6d6f70, nx: 2});
    ventana('der', 12.5, 13.9, y, y + 1.4, 5.3, {vidrio: VID, marco: 0x6d6f70, nx: 2});
  }
}
