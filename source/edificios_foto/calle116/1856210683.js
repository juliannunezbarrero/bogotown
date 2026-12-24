export const medidas = { ancho: 27.3, fondo: 32.5, alto: 10.2 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x6d706d, GRISOSC = 0x565958, GRISCL = 0x7b7e7a, ROJO = 0xb3262f, AMAR = 0xc98f2b;
  const BLANCO = 0xe4e3dd, VID = 0x5d7672, VIDOSC = 0x2b3336, ALU = 0xb4b8b6, NEGRO = 0x1f2224;
  const PISO = 0x8d8a82, BORDE = 0xd79a25;
  const X0 = 15.7, XR = 27.1, XG = 26.5, ZW = 1.5, ZG = 2.7, ZB = 17;

  // underside of overhangs
  const sof = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- GROUND FLOOR MASSING ----------
  caja(X0, 23.6, 0, 3.3, ZG, ZB, 'concreto', GRIS);
  caja(25.4, XG, 0, 3.3, ZG, ZB, 'concreto', GRIS);
  caja(23.6, 25.4, 0, 3.3, 3.5, ZB, 'concreto', GRISOSC);

  // ---------- UPPER FLOOR MASSING ----------
  caja(X0, XR, 3.25, 7.7, ZW, ZB, 'concreto', GRIS);
  sof(X0, XR, ZW, ZB, 3.25, GRISOSC);
  // parapets
  caja(X0, XR, 6.6, 8.2, 1.3, 1.6, 'concreto', GRIS);
  sof(X0, XR, 1.3, 1.5, 6.6, GRISOSC);
  caja(X0, X0 + 0.2, 7.7, 8.2, 1.6, ZB, 'concreto', GRIS);
  caja(XR - 0.2, XR, 7.7, 8.2, 1.6, ZB, 'concreto', GRIS);
  caja(X0, XR, 7.7, 8.2, ZB - 0.2, ZB, 'concreto', GRIS);
  caja(16.4, 26.5, 8.2, 8.27, 1.24, 1.64, 'liso', GRISCL);
  // corner fins, taller than the parapet
  caja(X0, 16.4, 4.7, 8.5, 1.05, 2.3, 'concreto', GRIS);
  caja(26.5, XR, 4.7, 8.5, 1.05, 2.3, 'concreto', GRIS);
  // roof
  techo(X0 + 0.2, XR - 0.2, 1.6, ZB - 0.2, 7.72, 'concreto', 0x6a6966);
  caja(17, 21, 7.7, 8.05, 5, 9, 'concreto', 0x77756f);
  inclinado(16.8, 21.2, 8.07, 4.8, 8.45, 9.2, 'metal', 0x85837d);
  caja(16.8, 21.2, 8.0, 8.44, 9.0, 9.2, 'concreto', 0x77756f);
  // antennas
  caja(24.98, 25.03, 7.7, 10.2, 3, 3.05, 'metal', 0x55585a);
  caja(21.48, 21.52, 8.2, 8.65, 1.42, 1.46, 'metal', 0xa0a0a0);
  caja(21.38, 21.62, 8.5, 8.54, 1.42, 1.46, 'metal', 0xa0a0a0);

  // ---------- SLAB, YELLOW FASCIA, RED BAND ----------
  caja(X0, 26.8, 2.8, 3.25, 1.95, 3.0, 'liso', AMAR);
  sof(X0, 26.8, 1.95, ZG, 2.8, 0x8a6a30);
  caja(XG - 0.1, 26.8, 2.8, 3.25, 3.0, 9, 'liso', AMAR);
  sof(XG, 26.8, ZG, 9, 2.8, 0x8a6a30);
  caja(X0, 27.2, 3.25, 3.5, 1.3, 3, 'concreto', GRISOSC);
  sof(X0, 27.2, 1.3, 1.95, 3.25, GRISOSC);
  caja(X0, 27.25, 3.5, 3.75, 0.9, 3, 'concreto', GRISCL);
  sof(X0, 27.25, 0.9, 1.3, 3.5, GRISOSC);
  caja(XR - 0.1, 27.25, 3.25, 3.75, 3, ZB, 'concreto', GRISCL);

  caja(X0, 22.62, 3.75, 4.75, 0.8, ZW, 'liso', ROJO);
  caja(24.68, 27.3, 3.75, 4.75, 0.8, ZW, 'liso', ROJO);
  caja(22.62, 24.68, 3.75, 4.7, 0.95, ZW, 'liso', GRISOSC);
  sof(X0, 27.3, 0.8, 0.9, 3.75, 0x7d1c23);
  caja(XR - 0.1, 27.3, 3.75, 4.75, ZW, 2.6, 'liso', ROJO);
  [17.7, 19.7, 21.2, 26].forEach(x => pano('frente', x, x + 0.02, 3.77, 4.73, 0.79, 'liso', 0x8f1e26));
  // capping over the band
  caja(X0, 22.62, 4.75, 4.79, 0.78, ZW, 'liso', 0x8c2b30);
  caja(24.68, 27.3, 4.75, 4.79, 0.78, ZW, 'liso', 0x8c2b30);

  // OXXO sign
  caja(22.7, 24.6, 3.68, 4.88, 0.6, 1.0, 'liso', 0xe0a030);
  sof(22.7, 24.6, 0.6, 1.0, 3.68, 0x9b7430);
  pano('frente', 22.79, 24.51, 3.77, 4.79, 0.59, 'liso', 0xf1eee8);
  pano('frente', 22.82, 24.48, 3.8, 4.76, 0.58, 'liso', 0xc8202f);
  pano('frente', 22.82, 24.48, 3.89, 3.94, 0.57, 'liso', 0xf1eee8);
  pano('frente', 22.82, 24.48, 4.62, 4.67, 0.57, 'liso', 0xf1eee8);
  aviso('frente', 22.85, 24.45, 3.97, 4.59, 0.57, 'OXXO', {fondo: 0xc8202f, tinta: 0xffffff});

  // ---------- UPPER WINDOWS ----------
  const vo = {vidrio: VID, marco: 0x4a504f, grosor: 0.06, saliente: 0.06};
  ventana('frente', 16.45, 18.9, 4.8, 6.58, ZW, vo);
  ventana('frente', 19.45, 22.2, 4.8, 6.58, ZW, vo);
  ventana('frente', 22.7, 24.0, 4.8, 6.58, ZW, vo);
  ventana('frente', 24.0, 26.05, 4.8, 6.58, ZW, vo);
  // narrow strips: louvre over a slim light-framed pane
  [[18.95, 19.4], [22.25, 22.65], [26.08, 26.48]].forEach(([a, b]) => {
    ventana('frente', a, b, 4.8, 6.25, ZW, {vidrio: 0x4b605e, marco: ALU, grosor: 0.05, saliente: 0.08});
    caja(a, b, 6.27, 6.6, 1.42, ZW, 'liso', 0x3b3d3c);
    for (let k = 0; k < 4; k++) caja(a, b, 6.3 + k * 0.075, 6.33 + k * 0.075, 1.38, 1.43, 'metal', 0x8a7f76);
  });
  // rental notices on the glass
  aviso('frente', 17.05, 18.1, 5.72, 6.05, 1.43, 'ARRIENDO', {fondo: 0xe9eeee, tinta: 0xb5343a});
  aviso('frente', 17.05, 18.1, 5.46, 5.72, 1.43, '300 265 2577', {fondo: 0xdfeaf0, tinta: 0x23405e});
  aviso('frente', 17.05, 18.1, 5.2, 5.46, 1.43, '310 370 0170', {fondo: 0xdfeaf0, tinta: 0x23405e});
  aviso('frente', 20.3, 21.3, 5.75, 6.03, 1.43, 'SE ARRIENDA', {fondo: 0xdde37a, tinta: 0x35422a});
  aviso('frente', 20.3, 21.3, 5.48, 5.75, 1.43, '310 370 0170', {fondo: 0xdde37a, tinta: 0x35422a});
  aviso('frente', 20.3, 21.3, 5.2, 5.48, 1.43, '312 457 1584', {fondo: 0xdde37a, tinta: 0x35422a});
  pano('frente', 22.8, 23.6, 4.85, 5.3, 1.43, 'liso', 0xc3cbc8);
  // floodlight and peeling paint
  caja(26.3, 26.5, 6.75, 6.88, 1.05, 1.3, 'metal', NEGRO);
  pano('frente', 15.95, 16.25, 7.3, 7.8, 1.04, 'concreto', 0xa7a8a3);
  pano('frente', 26.7, 26.9, 7.0, 7.15, 1.04, 'concreto', 0xa7a8a3);

  // ---------- GROUND FLOOR FRONT ----------
  // splayed pillars: wider at the foot
  const pilar = (a, b, zb, zt, col) => {
    const h = 2.82;
    cuad([a, 0, zb], [b, 0, zb], [b, h, zt], [a, h, zt], 'concreto', col);
    cuad([a, 0, zb], [a, 0, ZG], [a, h, ZG], [a, h, zt], 'concreto', col);
    cuad([b, 0, zb], [b, 0, ZG], [b, h, ZG], [b, h, zt], 'concreto', col);
  };
  pilar(X0, 17.85, 2.3, 2.45, GRIS);
  pilar(18.7, 19.05, 2.1, 2.45, GRIS);
  pilar(20.6, 21.0, 2.1, 2.45, GRIS);
  pilar(22.5, 22.92, 2.1, 2.45, GRIS);
  pilar(26.0, XG, 2.0, 2.4, GRIS);
  // base wall under the shop windows
  caja(17.85, 18.7, 0, 0.35, 2.5, ZG, 'concreto', GRISOSC);
  caja(19.05, 20.6, 0, 0.5, 2.5, ZG, 'concreto', GRISOSC);
  caja(21.0, 22.5, 0, 0.5, 2.5, ZG, 'concreto', GRISOSC);

  const vb = {vidrio: VIDOSC, marco: 0x3f4443, grosor: 0.06};
  ventana('frente', 17.87, 18.68, 0.35, 2.8, ZG, vb);
  ventana('frente', 19.07, 20.58, 0.5, 2.8, ZG, {...vb, nx: 2});
  ventana('frente', 21.02, 22.48, 0.5, 2.8, ZG, {...vb, nx: 2});
  // security grille on the lower half of the window
  for (let i = 0; i <= 9; i++) {
    const x = 21.08 + i * 0.148;
    caja(x, x + 0.02, 0.5, 1.6, 2.56, 2.59, 'metal', 0x454a4c);
  }
  for (let j = 0; j < 6; j++) caja(21.0, 22.5, 0.6 + j * 0.19, 0.62 + j * 0.19, 2.56, 2.59, 'metal', 0x454a4c);
  aviso('frente', 19.35, 20.3, 2.35, 2.7, 2.61, 'OXXO', {fondo: 0xb8683a, tinta: 0xf5e6c8});

  // white grille cabinet at the left
  caja(16.35, 17.45, 0.45, 1.95, 2.24, 2.5, 'metal', 0x969995);
  for (let i = 0; i < 6; i++) caja(16.38 + i * 0.2, 16.42 + i * 0.2, 0.47, 1.93, 2.2, 2.25, 'metal', 0xc9cbc6);
  for (let j = 0; j < 7; j++) caja(16.35, 17.45, 0.48 + j * 0.235, 0.52 + j * 0.235, 2.19, 2.24, 'metal', 0xc9cbc6);

  // entrance
  ventana('frente', 22.95, 23.58, 0.3, 2.8, ZG, {vidrio: 0x3a3437, marco: 0x4c5150});
  ventana('frente', 25.42, 25.98, 0.3, 2.8, ZG, {vidrio: 0x3a3437, marco: 0x4c5150});
  caja(23.6, 25.4, 0, 0.3, 2.6, 3.5, 'concreto', 0x6f6c67);
  ventana('frente', 23.62, 25.38, 0.3, 2.45, 3.5, {vidrio: 0x4a3c38, marco: ALU, nx: 2});
  pano('frente', 23.6, 25.4, 2.5, 2.8, 3.48, 'liso', 0x8e2f38);
  sof(23.6, 25.4, ZG, 3.5, 2.81, 0xd8d6cc);
  caja(23.54, 23.62, 0.3, 2.8, 2.6, 2.75, 'metal', ALU);
  caja(25.38, 25.46, 0.3, 2.8, 2.6, 2.75, 'metal', ALU);
  // stickers on the right pane
  aviso('frente', 25.5, 25.92, 1.35, 2.0, 2.61, 'OXXO', {fondo: 0xe2503f, tinta: 0xffffff});
  pano('frente', 25.55, 25.85, 2.1, 2.45, 2.61, 'liso', 0xe8dcd8);
  pano('frente', 25.5, 25.92, 0.4, 0.75, 2.61, 'liso', 0x88a048);
  pano('frente', 23.05, 23.45, 1.1, 2.2, 2.61, 'liso', 0x6d4258);
  // light tube and camera under the soffit
  caja(24.6, 25.9, 3.18, 3.26, 1.6, 1.7, 'liso', 0xf6f6ee);
  caja(23.95, 24.08, 3.36, 3.5, 0.98, 1.15, 'liso', BLANCO);

  // ---------- STEPS, PLINTH, RAMP ----------
  caja(20.9, 27.25, 0, 0.15, 0.75, 2.75, 'concreto', PISO);
  pano('frente', 20.9, 27.25, 0, 0.15, 0.74, 'liso', BORDE);
  techo(20.9, 27.25, 0.75, 0.9, 0.16, 'liso', BORDE);
  caja(20.9, 25.4, 0.15, 0.3, 1.35, 2.75, 'concreto', PISO);
  pano('frente', 20.9, 25.4, 0.15, 0.3, 1.34, 'liso', BORDE);
  techo(20.9, 25.4, 1.35, 1.5, 0.31, 'liso', BORDE);
  pano('der', 1.35, 2.7, 0.15, 0.3, 25.41, 'liso', BORDE);
  techo(23.2, 25.2, 1.65, 2.5, 0.315, 'liso', 0x4b4a48);
  // side walkway with yellow kerb
  caja(XG - 0.1, 27.25, 0, 0.15, 2.75, ZB, 'concreto', PISO);
  techo(27.12, 27.25, 0.9, ZB, 0.16, 'liso', BORDE);
  pano('der', 0.75, ZB, 0, 0.15, 27.26, 'liso', BORDE);
  // white splayed plinth on the corner
  caja(25.9, 26.72, 0.15, 0.42, 1.8, 2.75, 'liso', BLANCO);
  caja(XG - 0.05, 26.72, 0.15, 0.42, 2.75, 9, 'liso', BLANCO);
  cuad([26.72, 0.42, 1.8], [26.72, 0.42, 9], [26.5, 0.95, 9], [26.5, 0.95, 2.2], 'liso', BLANCO);

  // ramp slab with handrail
  caja(16.8, 20.9, 0, 0.1, 1.2, 2.75, 'concreto', PISO);
  pano('frente', 18, 20.9, 0, 0.1, 1.19, 'liso', BORDE);
  baranda('frente', 16.9, 21.2, 0.1, 1.45, {alto: 1.0, color: 0x9a9d9b, cada: 1.4});

  // promotional board tied to the handrail
  caja(18.2, 20.3, 0.1, 2.3, 1.3, 1.38, 'liso', 0x2f7fc4);
  aviso('frente', 18.25, 18.75, 2.02, 2.22, 1.28, 'NUEVO', {fondo: 0xd8303a, tinta: 0xffffff});
  aviso('frente', 18.75, 20.2, 1.62, 2.0, 1.28, 'ma-yo', {fondo: 0x2f7fc4, tinta: 0xf7f0c8});
  aviso('frente', 18.95, 20.2, 1.24, 1.62, 1.28, 'ne-sa', {fondo: 0x2f7fc4, tinta: 0xf7f0c8});
  pano('frente', 18.35, 19.1, 0.3, 1.3, 1.28, 'liso', 0x234a94);
  pano('frente', 18.42, 19.03, 0.3, 0.6, 1.27, 'liso', 0xe0b040);
  aviso('frente', 18.4, 19.05, 0.8, 1.05, 1.27, 'MARGARITA', {fondo: 0xd8303a, tinta: 0xffffff});
  [[19.15, 0.95], [19.4, 0.62], [19.2, 0.4]].forEach(([x, y]) =>
    pano('frente', x, x + 0.2, y, y + 0.2, 1.28, 'liso', 0xe8b54a));
  aviso('frente', 19.5, 20.2, 0.82, 1.05, 1.28, 'AHORA', {fondo: 0x2f7fc4, tinta: 0xffffff});
  aviso('frente', 19.65, 20.2, 0.45, 0.72, 1.28, 'OXXO', {fondo: 0xc8202f, tinta: 0xffffff});

  // "50%" standing board at the door
  caja(23.15, 23.9, 0.3, 2.15, 1.9, 1.98, 'liso', 0x7fb6d8);
  aviso('frente', 23.18, 23.87, 1.7, 2.12, 1.88, '50%', {fondo: 0x7c3f9c, tinta: 0xffffff});
  rejilla(23.2, 23.85, 0.45, 1.65, 2, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 1.88, 'liso', (i + j) % 2 ? 0xe6e3d2 : 0xb5d6e6);
  }, {margenX: 0.05, margenY: 0.07});

  // ---------- RIGHT SIDE (inferred, same language) ----------
  [[3.2, 6.2], [6.8, 9.8], [10.4, 13.4], [14, 16.5]].forEach(([a, b]) => {
    ventana('der', a, b, 4.8, 6.55, XR, {...vo, nx: 2});
  });
  ventana('der', 3.3, 5.3, 1.05, 2.75, XG, {...vb, nx: 2});
  ventana('der', 6, 8, 1.05, 2.75, XG, {...vb, nx: 2});
  pano('der', 3.6, 4.4, 1.3, 2.4, XG + 0.09, 'liso', 0xb8323a);
  caja(XG - 0.05, XG + 0.05, 0.15, 2.4, 11, 12.1, 'metal', 0x4a4f50);
  ventana('der', 13.4, 15.4, 1.5, 2.6, XG, {...vb, nx: 3});

  // ---------- LEFT PARTY WALL: weathered patches ----------
  pano('izq', 2.6, 3.3, 6.5, 7.5, X0 - 0.01, 'concreto', 0x9b9c97);
  pano('izq', 4.2, 4.7, 5.0, 6.1, X0 - 0.01, 'concreto', 0x929490);
  pano('izq', 8, 10.5, 3.4, 3.9, X0 - 0.01, 'concreto', 0x858883);

  // ---------- REAR SINGLE-STOREY VOLUMES (inferred) ----------
  caja(15.75, XR, 0, 3.5, ZB, 32.4, 'concreto', GRISCL);
  caja(0.1, 15.75, 0, 3.5, 22.75, 32.4, 'concreto', GRISCL);
  techo(15.9, XR - 0.15, ZB, 32.25, 3.52, 'concreto', 0x74726d);
  techo(0.25, 15.9, 22.9, 32.25, 3.52, 'concreto', 0x74726d);
  caja(XR - 0.15, XR, 3.5, 3.85, ZB, 32.4, 'concreto', GRIS);
  caja(0.1, XR, 3.5, 3.85, 32.25, 32.4, 'concreto', GRIS);
  caja(0.1, 0.25, 3.5, 3.85, 22.75, 32.25, 'concreto', GRIS);
  caja(0.1, 15.75, 3.5, 3.85, 22.75, 22.9, 'concreto', GRIS);
  caja(15.75, 15.9, 3.5, 3.85, ZB, 22.9, 'concreto', GRIS);
  for (let i = 0; i < 4; i++) {
    ventana('frente', 1.5 + i * 3.5, 3.5 + i * 3.5, 1.2, 2.6, 22.75, {...vb, nx: 2});
    ventana('der', 18.5 + i * 3.4, 20.3 + i * 3.4, 1.6, 2.6, XR, {...vb, nx: 2});
  }

  // ---------- BACK ----------
  rejilla(X0 + 0.4, XR - 0.4, 4.6, 6.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {...vo, nx: 2});
  }, {margenX: 0.45, margenY: 0.2});
  rejilla(1, 26, 1.1, 2.7, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32.4, {...vb, nx: 2, saliente: 0.05});
  }, {margenX: 0.8, margenY: 0.1});
}
