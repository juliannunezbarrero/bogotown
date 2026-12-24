export const medidas = { ancho: 36.8, fondo: 19.0, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e7, BLANCO2 = 0xdcdcda, CREMA = 0xd9d5c8, CREMA2 = 0xe4e0d5;
  const NEGRO = 0x1d1f22, PERSIANA = 0x1b1b1d, ROJO = 0xb9201f, GRIS = 0x8b8b88;
  const SOF = 4.9, TOP = 7.0, ZF = 0.4, ZR = 2.2;

  // ---------- Main volumes ----------
  caja(2.4, 34.6, 0, SOF, ZR, 17, 'liso', CREMA);
  caja(1.1, 2.4, 0, SOF, 6, 17, 'liso', BLANCO);
  caja(1.1, 34.6, SOF, 6.5, 0.7, 17, 'liso', BLANCO);
  caja(18.4, 36.8, 0, 6.5, 17, 18, 'liso', BLANCO2);
  // right end wall, full height
  caja(34.6, 36.8, 0, TOP + 0.04, 0.3, 17, 'liso', BLANCO);
  caja(34.6, 34.72, 0, TOP + 0.04, 0.24, 0.3, 'liso', BLANCO2);
  pano('frente', 34.72, 34.77, 0, TOP, 0.29, 'liso', 0x9b9b99);

  // ---------- Continuous white fascia, parapets and roof ----------
  caja(1.1, 34.6, SOF, TOP, ZF, 0.7, 'liso', BLANCO);
  caja(1.1, 34.6, TOP, TOP + 0.04, ZF - 0.03, 0.75, 'liso', BLANCO2);
  caja(1.1, 1.35, 6.5, TOP, 0.7, 17, 'liso', BLANCO);
  caja(1.1, 18.4, 6.5, TOP, 16.75, 17, 'liso', BLANCO2);
  caja(18.4, 36.8, 6.5, TOP, 17.75, 18, 'liso', BLANCO2);
  caja(18.4, 18.65, 6.5, TOP, 17, 17.75, 'liso', BLANCO2);
  techo(1.35, 34.6, 0.7, 16.75, 6.52, 'concreto', 0x8f8d88);
  techo(18.65, 36.8, 16.75, 17.75, 6.52, 'concreto', 0x8f8d88);
  // fascia joints and stains
  for (let i = 0; i < 6; i++) {
    const x = 8.7 + i * 4.6;
    pano('frente', x, x + 0.025, SOF, TOP, ZF - 0.01, 'liso', 0xc6c6c3);
  }
  pano('frente', 5.8, 34.6, 5.22, 5.245, ZF - 0.01, 'liso', 0xcfcfcc);
  // soffits over the recessed ground floor
  cuad([1.1, SOF - 0.01, ZF], [34.6, SOF - 0.01, ZF], [34.6, SOF - 0.01, ZR], [1.1, SOF - 0.01, ZR], 'liso', 0xc9c5ba);
  cuad([1.1, SOF - 0.01, ZR], [2.4, SOF - 0.01, ZR], [2.4, SOF - 0.01, 6], [1.1, SOF - 0.01, 6], 'liso', 0xc9c5ba);

  // ---------- Recess floors ----------
  caja(2.4, 24.6, 0, 0.08, 0.6, ZR, 'concreto', 0xb5ada0);
  caja(24.6, 34.6, 0, 0.12, 0.5, ZR, 'liso', 0x232527);
  for (let i = 0; i < 18; i++) for (let j = 0; j < 3; j++) {
    const x = 25.4 + i * 0.5, z = 0.75 + j * 0.5;
    techo(x, x + 0.07, z, z + 0.07, 0.13, 'liso', 0xdadada);
  }

  // ---------- Black tiled pillars ----------
  const pilares = [[2.4, 3.9], [8.1, 9.3], [13.6, 14.8], [18.8, 20.0], [24.0, 25.2], [29.4, 30.6]];
  const tonos = [0x24272b, 0x303439, 0x1b1d20, 0x2a2e33, 0x3a3f45];
  pilares.forEach((q, k) => {
    const a = q[0], b = q[1], z0 = 0.5, z1 = 1.6;
    caja(a, b, 0, SOF, z0, z1, 'liso', NEGRO);
    rejilla(a, b, 0, SOF, 3, 9, (x0, x1, y0, y1, i, j) => {
      pano('frente', x0 + 0.01, x1 - 0.01, y0 + 0.01, y1 - 0.01, z0 - 0.01, 'liso', tonos[(i * 2 + j * 3 + k + i * j) % 5]);
    }, { margenX: 0, margenY: 0 });
    for (let j = 0; j < 9; j++) for (let i = 0; i < 2; i++) {
      const h = SOF / 9, d = (z1 - z0) / 2;
      const c = tonos[(i + j * 2 + k) % 5];
      pano('izq', z0 + i * d + 0.01, z0 + (i + 1) * d - 0.01, j * h + 0.01, (j + 1) * h - 0.01, a - 0.01, 'liso', c);
      pano('der', z0 + i * d + 0.01, z0 + (i + 1) * d - 0.01, j * h + 0.01, (j + 1) * h - 0.01, b + 0.01, 'liso', c);
    }
  });
  // pillar signs
  const letrero = (a, b, t, y0, y1) => aviso('frente', a, b, y0, y1, 0.47, t, { fondo: 0x15171a, tinta: 0xf2f2f2 });
  letrero(2.6, 3.7, 'BOGGI', 3.25, 3.6);
  letrero(2.6, 3.7, 'MILANO', 3.08, 3.24);
  letrero(2.6, 3.7, 'NOS', 2.72, 2.94);
  letrero(2.45, 3.85, 'TRASLADAMOS', 2.5, 2.72);
  letrero(13.7, 14.7, 'BOGGI', 3.2, 3.55);
  letrero(13.7, 14.7, 'MILANO', 3.03, 3.19);
  letrero(24.1, 25.1, 'NOS', 2.92, 3.12);
  letrero(24.03, 25.17, 'TRASLADAMOS', 2.72, 2.92);
  letrero(29.5, 30.5, 'BOGGI', 3.25, 3.6);
  letrero(29.5, 30.5, 'MILANO', 3.08, 3.24);

  // ---------- Black roller shutters (four bays) ----------
  const persianas = [[3.0, 8.7], [8.7, 14.2], [14.2, 19.4], [19.4, 24.4]];
  persianas.forEach(q => {
    const a = q[0], b = q[1];
    caja(a, b, 0.08, 4.15, ZR - 0.06, ZR, 'metal', PERSIANA);
    for (let i = 0; i < 20; i++) {
      const y = 0.12 + i * 0.2;
      caja(a, b, y, y + 0.13, ZR - 0.09, ZR - 0.06, 'metal', i % 2 ? 0x252528 : 0x1f1f22);
    }
    caja(a, a + 0.1, 0.08, 4.2, ZR - 0.13, ZR, 'metal', 0x111113);
    caja(b - 0.1, b, 0.08, 4.2, ZR - 0.13, ZR, 'metal', 0x111113);
    caja(a, b, 4.15, 4.3, ZR - 0.14, ZR, 'liso', 0xb9b4a8);
  });
  // shutter around the left corner
  pano('izq', ZR, 5.9, 0, 4.15, 2.38, 'metal', PERSIANA);
  for (let i = 0; i < 20; i++) pano('izq', ZR, 5.9, 0.1 + i * 0.2, 0.22 + i * 0.2, 2.37, 'metal', 0x29292c);

  // graffiti strokes on a frontal plane
  const trazo = (pts, p, g, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1;
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([a[0] + nx, a[1] + ny, p], [b[0] + nx, b[1] + ny, p], [b[0] - nx, b[1] - ny, p], [a[0] - nx, a[1] - ny, p], 'liso', color);
    }
  };
  const PG = ZR - 0.1;
  trazo([[10.1, 1.7], [10.4, 2.3], [10.6, 1.6], [10.9, 2.4], [11.1, 1.7], [11.5, 2.3], [11.5, 1.5], [11.9, 2.2], [12.2, 1.6], [12.5, 2.5], [12.7, 1.8], [13.1, 2.1]], PG, 0.07, 0xc9ccd0);
  trazo([[10.0, 2.0], [11.3, 1.9], [13.2, 2.3]], PG, 0.05, 0xc9ccd0);
  trazo([[21.9, 2.0], [21.5, 2.1], [21.4, 1.5], [21.8, 1.4], [22.0, 2.0], [22.1, 1.4], [22.35, 1.5], [22.4, 2.2], [22.6, 1.4], [22.7, 2.1], [23.0, 1.9], [22.7, 1.7], [23.1, 1.2], [23.2, 1.8], [23.5, 1.6]], PG, 0.06, 0xb9bcc0);

  // ---------- Hackett shopfront (recessed) ----------
  caja(25.2, 34.6, 0.12, 0.7, ZR - 0.12, ZR, 'liso', 0x3a3d40);
  caja(25.2, 34.6, 3.95, 4.1, ZR - 0.14, ZR, 'liso', CREMA2);
  caja(25.2, 34.6, 4.5, 4.62, ZR - 0.2, ZR, 'liso', CREMA2);
  for (const x of [25.25, 29.05, 31.35, 34.2]) {
    caja(x, x + 0.35, 0.7, 4.5, ZR - 0.1, ZR, 'liso', CREMA2);
    caja(x - 0.04, x + 0.39, 3.8, 3.95, ZR - 0.14, ZR, 'liso', CREMA2);
  }
  ventana('frente', 25.8, 28.9, 0.85, 3.6, ZR - 0.02, { vidrio: 0x82988c, marco: 0xe8e5dc, grosor: 0.1, saliente: 0.1, nx: 4, ny: 2 });
  ventana('frente', 31.9, 34.0, 0.85, 3.6, ZR - 0.02, { vidrio: 0x6f8782, marco: 0xe8e5dc, grosor: 0.1, saliente: 0.1, nx: 3, ny: 2 });
  // display posters: standing figures
  const figura = (x, p, traje) => {
    pano('frente', x - 0.12, x + 0.12, 2.98, 3.3, p, 'liso', 0xb08a72);
    pano('frente', x - 0.14, x + 0.14, 3.24, 3.38, p - 0.005, 'liso', 0x3b2c22);
    pano('frente', x - 0.32, x + 0.32, 1.95, 2.95, p, 'liso', traje);
    pano('frente', x - 0.07, x + 0.07, 2.5, 2.95, p - 0.005, 'liso', 0xc9d2d6);
    pano('frente', x - 0.25, x - 0.02, 0.97, 1.95, p, 'liso', 0x33485c);
    pano('frente', x + 0.02, x + 0.25, 0.97, 1.95, p, 'liso', 0x33485c);
  };
  figura(27.0, ZR - 0.07, 0x34505a);
  figura(32.9, ZR - 0.07, 0x3c4f47);
  // entrance
  caja(29.45, 31.3, 0.12, 3.75, ZR - 0.13, ZR, 'liso', CREMA2);
  ventana('frente', 29.6, 31.15, 0.12, 3.0, ZR - 0.14, { vidrio: 0x20282c, marco: 0x2a2a2a, grosor: 0.08, saliente: 0.05, nx: 2, ny: 1 });
  aviso('frente', 29.65, 31.1, 3.2, 3.6, ZR - 0.15, 'HACKETT', { fondo: 0xe4e0d5, tinta: 0x2a2a2a });
  // small wall lamps
  for (const x of [29.2, 32.95]) caja(x - 0.14, x + 0.14, 4.18, 4.3, ZR - 0.25, ZR, 'metal', 0x4a4a48);

  // ---------- Fascia signs ----------
  aviso('frente', 29.3, 31.9, 5.72, 6.3, ZF - 0.03, 'HACKETT', { fondo: BLANCO, tinta: 0x1c1c1e });
  aviso('frente', 29.95, 31.45, 5.34, 5.68, ZF - 0.03, 'LONDON', { fondo: BLANCO, tinta: 0x1c1c1e });
  aviso('frente', 13.3, 15.5, 6.12, 6.5, ZF - 0.03, 'SE ARRIENDA', { fondo: 0xf0efed, tinta: 0xc8281f });
  aviso('frente', 13.3, 15.5, 5.76, 6.12, ZF - 0.03, 'ESTA PROPIEDAD', { fondo: 0xf0efed, tinta: 0xc8281f });

  // ---------- Big corner sign box ----------
  caja(1.1, 5.8, 5.1, 9.4, 0.2, 1.1, 'liso', 0xf0f0ee);
  pano('frente', 1.5, 5.4, 5.42, 9.05, 0.185, 'liso', ROJO);
  aviso('frente', 2.8, 4.1, 7.3, 7.95, 0.17, 'LE', { fondo: ROJO, tinta: 0xf4eeee });
  aviso('frente', 1.65, 5.25, 6.6, 7.28, 0.17, 'COLLEZIONI', { fondo: ROJO, tinta: 0xf4eeee });
  for (const y of [5.95, 8.35]) for (let i = 0; i < 6; i++) {
    pano('frente', 2.3 + i * 0.4, 2.55 + i * 0.4, y, y + 0.05, 0.175, 'liso', 0xe3b9b6);
  }
  caja(3.2, 3.7, 9.4, 9.6, 0.25, 0.6, 'metal', 0x5a3a36);

  // ---------- Roof floodlights and equipment ----------
  for (const x of [16.2, 16.9]) {
    caja(x, x + 0.06, 6.5, 7.75, 0.75, 0.81, 'metal', 0x55585a);
    caja(x - 0.25, x + 0.3, 7.65, 7.95, 0.55, 0.85, 'metal', 0x777b7d);
  }
  caja(16.2, 16.96, 7.3, 7.36, 0.76, 0.8, 'metal', 0x55585a);
  for (const x of [9, 21, 28]) {
    caja(x, x + 1.4, 6.5, 7.3, 10, 11.1, 'metal', 0xa9adae);
    techo(x + 0.2, x + 1.2, 10.15, 10.95, 7.31, 'metal', 0x4c4f51);
  }
  for (let i = 0; i < 4; i++) {
    const x = 5.5 + i * 7.2;
    caja(x, x + 1.6, 6.5, 6.75, 5.5, 7.1, 'liso', 0xb9b9b5);
    techo(x + 0.1, x + 1.5, 5.6, 7.0, 6.76, 'vidrio', 0x8fa3ab);
  }

  // ---------- Left side ----------
  caja(1.04, 1.1, 0, 0.35, 6, 17, 'liso', GRIS);
  pano('izq', 6.7, 7.8, 0, 2.5, 1.03, 'metal', 0x3a3c3e);
  ventana('izq', 9.0, 11.2, 1.6, 3.4, 1.1, { vidrio: 0x5d6d75, marco: 0x3a3c3e, nx: 3 });
  ventana('izq', 12.8, 15.0, 1.6, 3.4, 1.1, { vidrio: 0x5d6d75, marco: 0x3a3c3e, nx: 3 });
  pano('izq', 0.7, 17, SOF, SOF + 0.04, 1.09, 'liso', 0xbdbdba);

  // ---------- Back ----------
  for (let i = 0; i < 3; i++) {
    const x = 3.2 + i * 4.8;
    ventana('fondo', x, x + 1.8, 2.6, 3.8, 17, { vidrio: 0x5d6d75, marco: 0x55585a, nx: 2 });
  }
  for (let i = 0; i < 3; i++) {
    const x = 20.4 + i * 4.6;
    ventana('fondo', x, x + 1.8, 2.6, 3.8, 18, { vidrio: 0x5d6d75, marco: 0x55585a, nx: 2 });
  }
  pano('fondo', 33.8, 35.0, 0, 2.4, 18.01, 'metal', 0x4a4d4f);

  // ---------- Green graffiti on the right end wall ----------
  const V = 0x3f9a6c, PV = 0.285;
  trazo([[35.0, 1.5], [35.35, 1.7], [35.2, 2.3], [35.45, 1.9], [35.5, 2.6], [35.65, 1.9], [35.8, 2.6], [35.85, 1.9], [36.1, 2.3], [36.0, 1.7], [36.4, 1.6], [36.0, 1.3], [35.4, 1.3], [35.0, 1.5]], PV, 0.035, V);
  trazo([[35.5, 1.3], [35.35, 0.9], [35.6, 0.6], [35.95, 0.6], [36.1, 0.9], [35.95, 1.3]], PV, 0.035, V);
  trazo([[36.2, 1.1], [36.5, 1.0], [36.3, 0.7], [36.55, 0.4]], PV, 0.035, V);
}
