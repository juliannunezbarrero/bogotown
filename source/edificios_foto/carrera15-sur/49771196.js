export const medidas = { ancho: 23.3, fondo: 24.7, alto: 20.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 23.3, F = 1.2, G = 2.1, P = 2.8, ZL = 16.6, B = 24.6;
  const MURO = 0xb39a6c, MURO2 = 0xa8905f, JARD = 0xa3927a, NEGRO = 0x1c1a19;
  const VID = 0x62727a, VIDOSC = 0x3b464b, TECHO = 0x8b8780, CREMA = 0xb8aa82;
  const marco = { vidrio: VID, marco: NEGRO, grosor: 0.09, saliente: 0.07 };
  const horiz = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- Ground floor volumes (set back under the upper floors) ----------
  caja(0.8, W, 0, 3.1, 3.6, ZL, 'concreto', CREMA);
  caja(2.0, W, 0, 3.1, ZL, B, 'concreto', MURO);
  caja(0.8, 13.1, 0, 3.1, G, 3.6, 'concreto', CREMA);
  caja(16.1, W, 0, 3.1, G, 3.6, 'concreto', CREMA);

  // ---------- Upper body, floors 2 to 4 ----------
  caja(0, W, 3.1, 11.9, F, ZL, 'concreto', MURO);
  caja(2.0, W, 3.1, 11.9, ZL, B, 'concreto', MURO);
  horiz(0, W, F, 3.6, 3.09, 'liso', 0x5a5346);
  horiz(0, 0.8, 3.6, ZL, 3.09, 'liso', 0x5a5346);

  // ---------- Set-back top floor ----------
  caja(0, W, 11.9, 14.7, P, ZL, 'concreto', MURO);
  caja(2.0, W, 11.9, 14.7, ZL, B, 'concreto', MURO);
  techo(0, W, F, P, 11.92, 'concreto', TECHO);
  techo(0.2, W - 0.2, P + 0.2, ZL, 14.72, 'concreto', TECHO);
  techo(2.2, W - 0.2, ZL, B - 0.2, 14.72, 'concreto', TECHO);

  // Roof parapets
  caja(0, W, 14.7, 15.0, P, P + 0.2, 'concreto', MURO);
  caja(0, 0.2, 14.7, 15.0, P + 0.2, ZL, 'concreto', MURO);
  caja(0, 2.2, 14.7, 15.0, ZL - 0.2, ZL, 'concreto', MURO);
  caja(2.0, 2.2, 14.7, 15.0, ZL, B, 'concreto', MURO);
  caja(W - 0.2, W, 14.7, 15.0, P + 0.2, B, 'concreto', MURO);
  caja(2.2, W - 0.2, 14.7, 15.0, B - 0.2, B, 'concreto', MURO);
  caja(0, W, 15.0, 15.05, P, P + 0.22, 'liso', 0x6d614c);

  // Terrace parapets of the fourth floor
  caja(0, 6.9, 11.9, 12.55, F, F + 0.2, 'concreto', MURO);
  caja(17.1, W, 11.9, 12.55, F, F + 0.2, 'concreto', MURO);
  caja(0, 0.2, 11.9, 12.55, F + 0.2, P, 'concreto', MURO);
  caja(W - 0.2, W, 11.9, 12.55, F + 0.2, P, 'concreto', MURO);
  caja(0, 6.9, 12.55, 12.59, F, F + 0.22, 'liso', 0x54493a);
  caja(17.1, W, 12.55, 12.59, F, F + 0.22, 'liso', 0x54493a);
  baranda('frente', 17.3, W - 0.1, 12.57, F + 0.1, { alto: 0.4, color: 0x34332f, cada: 0.9 });
  baranda('der', F + 0.1, P, 12.53, W - 0.1, { alto: 0.4, color: 0x34332f, cada: 0.8 });

  // ---------- Projecting planter balcony ----------
  const J0 = 6.9, J1 = 17.1;
  caja(J0, J1, 11.6, 12.0, 0.05, F, 'concreto', JARD);
  caja(J0, J1, 12.0, 12.8, 0.05, 0.55, 'concreto', JARD);
  caja(J0, J0 + 0.25, 12.0, 12.8, 0.55, F + 0.2, 'concreto', JARD);
  caja(J1 - 0.25, J1, 12.0, 12.8, 0.55, F + 0.2, 'concreto', JARD);
  horiz(J0, J1, 0.05, F, 11.595, 'concreto', 0x6e6250);
  const verdes = [0x6f7f35, 0x9a9a3c, 0x55702f, 0x84903a];
  for (let i = 0; i < 32; i++) {
    const x = J0 + 0.2 + i * 0.305;
    const h = 0.12 + 0.05 * ((i * 7) % 5);
    caja(x, x + 0.31, 12.78, 12.8 + h, 0.12 + 0.03 * (i % 3), 0.5, 'liso', verdes[(i * 3 + (i >> 2)) % 4]);
  }

  // ---------- Main facade windows, floors 2 to 4 ----------
  const pisos = [[4.35, 5.85], [7.15, 8.6], [9.95, 11.35]];
  const vanos = [
    [0.45, 6.75, [0.65, 3.4, 5.65]],
    [7.3, 11.7, [0.6, 3.75]],
    [12.0, 16.45, [0.6, 3.8]],
    [16.75, 22.9, [0.6, 5.5]]
  ];
  const tonos = [
    [0x74838a, 0x66757b, 0x394246, 0x5b686c],
    [0x7f8d94, 0x4d5a5e, 0x58666b, 0x7b8a90],
    [0x7c898f, 0x66767d, 0x465256, 0x59676c]
  ];
  pisos.forEach((h, j) => {
    vanos.forEach((v, i) => {
      ventana('frente', v[0], v[1], h[0], h[1], F, { ...marco, vidrio: tonos[j][i] });
      v[2].forEach(d => caja(v[0] + d - 0.035, v[0] + d + 0.035, h[0], h[1], F - 0.07, F, 'metal', NEGRO));
      caja(v[0] - 0.04, v[1] + 0.04, h[0] - 0.07, h[0], F - 0.1, F, 'liso', 0x2a2723);
    });
  });
  // White security bars in the side panes, second floor
  [[12.1, 12.55], [15.85, 16.35], [16.85, 17.3]].forEach(r => {
    for (let k = 0; k < 4; k++) {
      const x = r[0] + (r[1] - r[0]) * k / 3;
      caja(x - 0.012, x + 0.012, 4.43, 5.77, F - 0.06, F, 'metal', 0xc9c8c0);
    }
    for (let k = 1; k < 5; k++) {
      const y = 4.43 + 1.34 * k / 5;
      caja(r[0], r[1], y - 0.012, y + 0.012, F - 0.06, F, 'metal', 0xc9c8c0);
    }
  });
  // Rental banner and white curtains, fourth floor
  aviso('frente', 1.6, 2.95, 10.1, 11.22, F - 0.08, 'SE ARRIENDA', { fondo: 0xe9e6e2, tinta: 0xb3262e });
  pano('frente', 0.56, 1.05, 10.05, 11.25, F - 0.065, 'liso', 0xc9c8c2);
  pano('frente', 3.95, 4.8, 10.05, 11.25, F - 0.065, 'liso', 0xc4c3bd);

  // Downpipe
  caja(6.96, 7.06, 3.1, 11.6, F - 0.09, F, 'liso', 0xb8a274);

  // Street name plates at the corner
  aviso('frente', 0.4, 1.2, 3.55, 3.85, F - 0.03, 'Carrera 15', { fondo: 0x1f4a5c, tinta: 0xffffff });
  aviso('frente', 0.45, 1.05, 3.95, 4.17, F - 0.03, 'Cl 79', { fondo: 0x2c7a48, tinta: 0xffffff });

  // ---------- Top floor openings ----------
  ventana('frente', 0.35, 3.7, 12.45, 13.75, P, { ...marco, vidrio: VIDOSC, nx: 3 });
  ventana('frente', 4.0, 6.6, 12.45, 13.75, P, { ...marco, vidrio: VIDOSC, nx: 2 });
  ventana('frente', 7.3, 16.7, 11.95, 13.95, P, { ...marco, vidrio: VIDOSC, nx: 7 });
  ventana('frente', 18.9, 22.7, 12.45, 13.75, P, { ...marco, vidrio: VID, nx: 3 });
  // Dark pergola over the terrace
  caja(9.6, 14.4, 14.0, 14.12, 1.7, P, 'metal', 0x37312b);
  caja(9.6, 9.7, 11.9, 14.0, 1.7, 1.8, 'metal', 0x37312b);
  caja(14.3, 14.4, 11.9, 14.0, 1.7, 1.8, 'metal', 0x37312b);

  // ---------- Fascia and soffit over the shops ----------
  caja(0.3, 17.0, 2.6, 3.1, 1.45, G, 'liso', 0x17171a);
  caja(17.0, W, 2.55, 3.1, 1.4, G, 'liso', 0x2f9e58);
  caja(0.3, 0.8, 2.6, 3.1, G, ZL, 'liso', 0x17171a);
  horiz(0.3, W, 1.45, 3.6, 2.595, 'liso', 0x38352f);
  horiz(0.3, 0.8, 3.6, ZL, 2.595, 'liso', 0x38352f);
  caja(0.3, 17.0, 2.6, 2.64, 1.42, 1.45, 'liso', 0xd9b526);
  caja(0.27, 0.3, 2.6, 2.64, 1.45, ZL, 'liso', 0xd9b526);
  aviso('frente', 12.0, 14.5, 2.68, 3.05, 1.42, 'Bancolombia', { fondo: 0x17171a, tinta: 0xf2f2f2 });
  aviso('frente', 19.2, 22.6, 2.6, 3.06, 1.37, 'Servientrega', { fondo: 0x2f9e58, tinta: 0xffffff });
  aviso('izq', 6.0, 8.5, 2.68, 3.05, 0.27, 'Bancolombia', { fondo: 0x17171a, tinta: 0xf2f2f2 });
  // Small bank logo at the corner
  for (let k = 0; k < 3; k++)
    caja(0.5 + k * 0.03, 0.78 + k * 0.03, 2.74 + k * 0.09, 2.79 + k * 0.09, 1.42, 1.45, 'liso', 0xf2f2f2);

  // ---------- Bank shopfront ----------
  const vitr = [[1.0, 1.7], [1.7, 3.65], [3.65, 6.95], [6.95, 8.75], [8.75, 10.65]];
  vitr.forEach((v, i) => ventana('frente', v[0], v[1], 0.15, 2.55, G,
    { vidrio: i < 3 ? 0x56656a : 0x414b4c, marco: NEGRO, grosor: 0.06, saliente: 0.05 }));
  caja(0.8, 13.1, 0, 0.14, G - 0.08, G, 'ladrillo', 0x8a5a48);

  const NAR = 0xf27c4a, MOR = 0x7d55b5, AMA = 0xe8cf45, VER = 0x3fbd78, AZU = 0x93c4ea, ROS = 0xe3a8d8;
  // Curved ribbon: from (x0,y0) to (x1,y1), thickness h, bulge c
  const cinta = (x0, x1, y0, y1, h, c, col, n) => {
    const z = G - 0.065 - n * 0.003, S = 5;
    const f = t => y0 + (y1 - y0) * t + c * Math.sin(Math.PI * t);
    for (let k = 0; k < S; k++) {
      const a = k / S, b = (k + 1) / S;
      const xa = x0 + (x1 - x0) * a, xb = x0 + (x1 - x0) * b;
      const ha = k === 0 ? h * 0.6 : h, hb = k === S - 1 ? h * 0.6 : h;
      cuad([xa, f(a) - ha / 2, z], [xb, f(b) - hb / 2, z], [xb, f(b) + hb / 2, z], [xa, f(a) + ha / 2, z], 'liso', col);
    }
  };
  [
    [1.1, 2.5, 1.7, 2.05, 0.1, 0.08, AMA],
    [1.15, 3.1, 1.4, 1.7, 0.3, 0.12, NAR],
    [1.05, 2.2, 1.0, 1.35, 0.3, 0.08, MOR],
    [2.5, 3.8, 1.45, 1.2, 0.28, 0.05, AZU],
    [3.2, 4.5, 1.4, 1.25, 0.24, 0.03, AMA],
    [3.85, 5.4, 1.95, 1.5, 0.22, 0.0, VER],
    [4.6, 6.85, 1.65, 1.45, 0.26, -0.05, NAR],
    [4.4, 6.8, 1.25, 1.2, 0.24, -0.08, MOR],
    [3.7, 4.7, 0.95, 0.85, 0.2, 0.0, ROS],
    [5.0, 6.85, 0.75, 0.95, 0.18, -0.05, AMA],
    [6.0, 6.9, 1.85, 2.0, 0.14, 0.0, VER],
    [7.1, 8.6, 1.85, 2.1, 0.1, 0.1, AMA],
    [7.15, 9.1, 1.5, 1.7, 0.3, 0.12, NAR],
    [7.05, 8.4, 1.05, 1.4, 0.3, 0.08, MOR],
    [8.7, 10.1, 1.5, 1.2, 0.3, 0.02, AZU],
    [9.3, 10.55, 1.65, 1.3, 0.24, 0.0, AMA],
    [9.9, 10.6, 1.95, 1.8, 0.2, 0.0, VER]
  ].forEach((c, n) => cinta(c[0], c[1], c[2], c[3], c[4], c[5], c[6], n));

  // Address and entrance door
  aviso('frente', 10.95, 11.85, 1.85, 2.4, G - 0.02, 'Crr. 15 79-05', { fondo: CREMA, tinta: 0xf5f2e6 });
  ventana('frente', 12.1, 13.05, 0.05, 2.5, G, { vidrio: 0x2f3a40, marco: 0xd5d6d3, grosor: 0.12, saliente: 0.08 });
  caja(12.82, 12.86, 0.9, 1.5, G - 0.12, G, 'metal', 0xb8bab8);
  pano('frente', 12.35, 12.75, 1.3, 1.8, G - 0.09, 'liso', 0xd9dcdc);

  // Recessed yellow cash machine bay
  pano('frente', 13.1, 14.1, 0, 2.6, 3.58, 'liso', 0x4a4438);
  ventana('frente', 13.2, 14.0, 0.05, 2.3, 3.57, { vidrio: 0x2f3a40, marco: 0x8b8c88 });
  caja(14.1, 16.1, 0, 2.6, 3.3, 3.6, 'liso', 0xe6b91e);
  pano('izq', G, 3.6, 0, 2.6, 16.08, 'liso', 0xe6b91e);
  [[14.35, 15.0], [15.25, 15.9]].forEach(a => {
    caja(a[0], a[1], 0, 1.65, 2.95, 3.3, 'metal', 0x8d9296);
    pano('frente', a[0] + 0.08, a[1] - 0.08, 1.05, 1.5, 2.93, 'vidrio', 0x1d2a33);
    pano('frente', a[0] + 0.1, a[1] - 0.1, 0.8, 0.95, 2.93, 'liso', 0x2b2d2f);
  });
  caja(16.45, 16.75, 0.6, 1.35, G - 0.18, G, 'liso', 0x25272a);

  // ---------- Courier shop: ivory folding grilles and open bay ----------
  ventana('frente', 17.2, 21.5, 0.3, 2.5, G, { vidrio: 0x596264, marco: 0xcfcab8, grosor: 0.07, saliente: 0.05, nx: 4 });
  for (let k = 0; k <= 32; k++) {
    const x = 17.25 + k * (4.2 / 32), g = k % 8 === 0 ? 0.03 : 0.013;
    caja(x - g, x + g, 0.12, 2.5, G - 0.1, G - 0.04, 'metal', 0xd8d3c2);
  }
  [0.15, 0.75, 1.35, 1.95, 2.45].forEach(y => caja(17.22, 21.48, y - 0.018, y + 0.018, G - 0.1, G - 0.04, 'metal', 0xd8d3c2));
  caja(16.1, 21.6, 0, 0.13, G - 0.06, G, 'ladrillo', 0x8a7a64);
  pano('frente', 21.65, 23.1, 0, 2.5, G - 0.02, 'liso', 0x25282a);
  ventana('frente', 21.7, 23.05, 0.05, 2.45, G - 0.02, { vidrio: 0x2d383c, marco: 0x4b4d4b, nx: 2 });

  // ---------- Left side facade ----------
  const alturasL = pisos.concat([[12.45, 13.75]]);
  alturasL.forEach((h, j) => {
    ventana('izq', 5.0, 5.75, h[0] + 0.1, h[1], 0, { ...marco, vidrio: VIDOSC });
    ventana('izq', 6.7, 9.6, h[0], h[1], 0, { ...marco, vidrio: tonos[j % 3][1], nx: 3 });
    ventana('izq', 11.4, 14.6, h[0], h[1], 0, { ...marco, vidrio: tonos[j % 3][3], nx: 3 });
    ventana('izq', 18.4, 22.4, h[0], h[1], 2.0, { ...marco, vidrio: VID, nx: 4 });
  });
  // Ground floor glazing along the side street
  [[2.5, 4.4], [4.4, 6.3], [7.0, 9.4], [9.4, 11.8], [12.5, 15.5]].forEach(v =>
    ventana('izq', v[0], v[1], 0.15, 2.55, 0.8, { vidrio: 0x56656a, marco: NEGRO, grosor: 0.06, saliente: 0.05 }));
  const cintaL = (z0, z1, y0, y1, h, col, n) => {
    const x = 0.73 - n * 0.003;
    cuad([x, y0 - h / 2, z0], [x, y1 - h / 2, z1], [x, y1 + h / 2, z1], [x, y0 + h / 2, z0], 'liso', col);
  };
  cintaL(2.6, 4.2, 1.7, 1.95, 0.26, NAR, 0);
  cintaL(2.6, 3.8, 1.2, 1.5, 0.28, MOR, 1);
  cintaL(4.0, 6.1, 1.6, 1.3, 0.26, AZU, 2);
  cintaL(4.6, 6.2, 1.95, 1.8, 0.18, VER, 3);
  cintaL(7.2, 9.3, 1.3, 1.7, 0.26, AMA, 4);
  cintaL(9.5, 11.6, 1.7, 1.35, 0.26, NAR, 5);
  ventana('izq', 19.0, 21.5, 1.2, 2.5, 2.0, { ...marco, vidrio: VIDOSC, nx: 3 });

  // ---------- Back facade ----------
  alturasL.forEach((h, j) => {
    [[3.0, 6.8], [8.0, 11.4], [12.8, 16.2], [17.6, 22.2]].forEach((v, i) =>
      ventana('fondo', v[0], v[1], h[0], h[1], B, { ...marco, vidrio: tonos[j % 3][i], nx: 3, saliente: 0.05 }));
  });
  ventana('fondo', 4.0, 5.1, 0.05, 2.3, B, { vidrio: VIDOSC, marco: 0x4a4a48, saliente: 0.05 });
  ventana('fondo', 8.0, 11.4, 1.2, 2.5, B, { ...marco, nx: 3, saliente: 0.05 });
  ventana('fondo', 12.8, 16.2, 1.2, 2.5, B, { ...marco, nx: 3, saliente: 0.05 });

  // ---------- Right party wall: faint slab lines ----------
  [3.1, 6.0, 8.8, 11.6].forEach(y =>
    pano('der', F + 0.1, B - 0.1, y, y + 0.12, W - 0.001 + 0.001, 'concreto', MURO2));

  // ---------- Roof equipment ----------
  caja(13.5, 17.5, 14.7, 16.3, 14.5, 18.5, 'concreto', MURO2);
  techo(13.4, 17.6, 14.4, 18.6, 16.32, 'concreto', TECHO);
  caja(18.4, 20.2, 14.7, 15.7, 15.0, 17.0, 'liso', 0x9b9a95);
  // Lattice antenna mast
  const ax = 10.3, az = 6.0;
  caja(ax - 0.3, ax + 0.3, 14.7, 14.85, az - 0.3, az + 0.3, 'concreto', TECHO);
  [[-0.12, -0.12], [0.12, -0.12], [0, 0.12]].forEach(d =>
    caja(ax + d[0] - 0.02, ax + d[0] + 0.02, 14.8, 17.6, az + d[1] - 0.02, az + d[1] + 0.02, 'metal', 0x8a8d90));
  for (let k = 0; k < 8; k++) {
    const y = 14.95 + k * 0.37;
    caja(ax - 0.14, ax + 0.14, y, y + 0.025, az - 0.14, az + 0.14, 'metal', 0x8a8d90);
  }
  caja(ax - 0.025, ax + 0.025, 17.5, 20.2, az - 0.025, az + 0.025, 'metal', 0x7d8083);
  caja(ax - 0.4, ax + 0.4, 19.9, 19.94, az - 0.02, az + 0.02, 'metal', 0x7d8083);
  for (let k = 0; k < 5; k++)
    caja(ax - 0.37 + k * 0.18, ax - 0.35 + k * 0.18, 19.9, 19.93, az - 0.25, az + 0.25, 'metal', 0x7d8083);
}
