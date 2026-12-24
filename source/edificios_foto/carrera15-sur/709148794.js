export const medidas = { ancho: 24.3, fondo: 10.5, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x3d4148, VERDE = 0x2f8a3c, BLANCO = 0xd9d6cd, ROJO = 0xc02a2c, OCRE = 0xa67c4e;
  const AMAR = 0xd9a02c, MARRON = 0x5e4336, TOLDO = 0x2b2b31, TOLDO2 = 0x3b2d2c, NARANJA = 0xd4573a;
  const NEGRO = 0x1c1c1e, VID = 0x2a3238, CORT = 0x86745a;

  // front wall 0.5 m thick with real openings [a0, a1, y0, y1]
  function muro(x0, x1, h, col, huecos, mat) {
    let x = x0;
    for (const [a, b, c, d] of huecos) {
      if (a > x) caja(x, a, 0, h, 0, 0.5, mat, col);
      if (c > 0) caja(a, b, 0, c, 0, 0.5, mat, col);
      caja(a, b, d, h, 0, 0.5, mat, col);
      x = b;
    }
    if (x < x1) caja(x, x1, 0, h, 0, 0.5, mat, col);
  }
  function cortina(a, b, c, d, col) {
    caja(a, b, c, d, 0.16, 0.5, 'metal', col);
    for (let y = c + 0.12; y < d - 0.05; y += 0.16) pano('frente', a, b, y, y + 0.035, 0.15, 'liso', 0x5b4e3d);
  }
  function trazo(pts, w, col, z) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const l = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0));
      const nx = -(y1 - y0) / l * w / 2, ny = (x1 - x0) / l * w / 2;
      cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
    }
  }
  function ovalo(cx, cy, rx, ry, z, col) {
    const n = 12, p = [];
    for (let i = 0; i <= n; i++) p.push([cx + rx * Math.cos(i * 2 * Math.PI / n), cy + ry * Math.sin(i * 2 * Math.PI / n), z]);
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p[i], p[i + 1], p[i + 2], 'liso', col);
  }
  function toldo(x0, x1, yb, yf, ya, s, col) {
    inclinado(x0, x1, yf, -s, ya, 0, 'liso', col);
    inclinado(x0, x1, yf - 0.03, -s, ya - 0.03, 0, 'liso', col);
    caja(x0, x1, yb, yf, -s, -s + 0.03, 'liso', col);
    for (const x of [x0, x1]) cuad([x, yb, -s], [x, yf, -s], [x, ya, 0], [x, yb + 0.1, 0], 'liso', col);
  }

  // ---------- main volumes ----------
  caja(0.25, 14.65, 0, 5, 0.5, 10.5, 'concreto', OCRE);
  caja(14.65, 20.75, 0, 5.3, 0.5, 10.5, 'concreto', BLANCO);
  caja(20.75, 22.3, 0, 5.3, 0, 10.5, 'concreto', AMAR);
  caja(22.3, 23.7, 0, 5.3, 2.2, 10.5, 'concreto', AMAR);

  // left party wall, taller than the shops
  caja(0.05, 0.25, 0, 6.3, 0, 10.5, 'concreto', 0xd2d0cc);
  pano('izq', 0, 10.5, 0, 1.55, 0.02, 'ladrillo', 0x3c4048);
  caja(0, 0.05, 4.65, 4.77, 0, 10.5, 'concreto', 0xbdbab4);
  caja(0, 0.29, 6.22, 6.32, 0, 10.5, 'concreto', 0x9d9890);
  pano('der', 0, 10.5, 5, 6.22, 0.27, 'concreto', 0x8a4433);
  pano('frente', 0.05, 0.25, 0, 5, -0.01, 'liso', GRIS);

  // corrugated metal roof, two slopes
  const nR = 24, pasoR = 14.4 / nR;
  for (let i = 0; i < nR; i++) {
    const a = 0.25 + i * pasoR, c = i % 5 === 3 ? 0xa58f7c : (i % 2 ? 0xb9b8b5 : 0xcfcfcd);
    inclinado(a, a + pasoR, 5.08, -0.28, 5.95, 5.25, 'metal', c);
    inclinado(a, a + pasoR, 5.08, 10.5, 5.95, 5.25, 'metal', c);
    caja(a, a + 0.05, 5.02, 5.1, -0.28, 0.1, 'metal', 0x9a9894);
  }
  caja(0.25, 14.65, 4.96, 5.04, -0.24, 0.1, 'liso', 0x6e5a45);
  cuad([14.65, 5, 0], [14.65, 5.95, 5.25], [14.65, 5, 10.5], [14.65, 5, 5.25], 'concreto', BLANCO);

  // ---------- Ferrelectricos Lett ----------
  muro(0.25, 3, 5, GRIS, [[0.4, 2.35, 0, 2.75]], 'liso');
  ventana('frente', 0.4, 2.35, 0, 2.75, 0.48, { vidrio: VID, marco: 0xb8922e, nx: 4, ny: 2 });
  caja(0.4, 2.35, 2.5, 2.75, 0.1, 0.5, 'metal', 0xb8922e);
  caja(0.48, 2.82, 3.12, 4.78, -0.08, 0, 'metal', 0x25272b);
  pano('frente', 0.53, 2.77, 3.17, 4.73, -0.085, 'liso', 0xe6d53a);
  aviso('frente', 0.58, 2.72, 4.42, 4.7, -0.1, 'FERRELECTRICOS', { fondo: 0xe6d53a, tinta: 0x1a1a1a });
  aviso('frente', 1.0, 2.3, 4.06, 4.42, -0.1, 'LETT', { fondo: 0xe6d53a, tinta: 0x1a1a1a });
  aviso('frente', 0.58, 1.35, 3.68, 3.86, -0.1, 'CERRAJERIA', { fondo: 0xe6d53a, tinta: 0x1a1a1a });
  aviso('frente', 1.95, 2.72, 3.68, 3.86, -0.1, 'ELECTRICIDAD', { fondo: 0xe6d53a, tinta: 0x1a1a1a });
  ovalo(1.65, 3.78, 0.26, 0.26, -0.1, 0x55544a);
  aviso('frente', 0.6, 2.7, 3.4, 3.6, -0.1, 'SERVICIO A DOMICILIO', { fondo: 0xe6d53a, tinta: 0x1a1a1a });
  aviso('frente', 0.7, 2.6, 3.19, 3.39, -0.1, '311 827 4717', { fondo: 0xe6d53a, tinta: 0x1a1a1a });
  aviso('frente', 1.5, 2.25, 2.87, 3.07, -0.03, 'CRAS. M', { fondo: 0x16343a, tinta: 0x9ff0ee });
  caja(0.28, 0.36, 0, 4.9, -0.08, 0, 'metal', 0x50555d);

  // ---------- Remontadora Manzi ----------
  muro(3, 6, 5, BLANCO, [[3.8, 5.75, 0, 2.9]], 'liso');
  pano('frente', 3, 3.8, 0, 5, -0.01, 'liso', VERDE);
  pano('frente', 3.8, 4.4, 2.9, 5, -0.01, 'liso', VERDE);
  pano('frente', 5.75, 6, 0, 2.9, -0.01, 'liso', ROJO);
  ventana('frente', 3.8, 5.75, 0, 2.55, 0.48, { vidrio: VID, marco: 0x55585a, nx: 2, ny: 1 });
  caja(3.8, 5.75, 2.55, 2.9, 0.1, 0.5, 'liso', 0xd8d8d2);
  aviso('frente', 3.85, 4.4, 2.6, 2.85, 0.08, 'MANZI', { fondo: 0xe8e8e4, tinta: 0xb02020 });
  aviso('frente', 5.1, 5.7, 2.6, 2.85, 0.08, 'MANZI', { fondo: 0x2f8a3c, tinta: 0xffffff });
  aviso('frente', 4.4, 5.4, 0.8, 1.3, 0.4, 'MANZI', { fondo: 0x55585a, tinta: 0xe6e6e6 });
  caja(4.4, 5.4, 0.65, 1.4, 0.41, 0.5, 'liso', 0x55585a);
  inclinado(3.05, 5.95, 3.42, -0.5, 3.62, 0, 'metal', 0xc9ccca);
  caja(3.05, 5.95, 3.18, 3.42, -0.5, -0.46, 'metal', 0xc9ccca);
  for (const x of [3.05, 5.91]) caja(x, x + 0.04, 3.3, 3.42, -0.5, 0, 'metal', 0x8a8d8c);
  aviso('frente', 3.1, 5.9, 3.2, 3.4, -0.515, 'REMONTADORA MANZI', { fondo: 0xc9ccca, tinta: 0x20302a });
  caja(3.7, 6.7, 4.38, 4.95, -0.06, 0, 'liso', 0x8d9690);
  ovalo(5.2, 4.665, 1.38, 0.28, -0.07, 0xf0f0ec);
  aviso('frente', 4.3, 6.1, 4.68, 4.86, -0.08, 'REMONTADORA', { fondo: 0xf0f0ec, tinta: 0x1a1a1a });
  aviso('frente', 4.45, 5.95, 4.46, 4.68, -0.08, 'MANZI.COM', { fondo: 0xf0f0ec, tinta: 0x1a1a1a });

  muro(6, 8.05, 5, ROJO, [[6.25, 7.8, 1.3, 2.8]], 'liso');
  ventana('frente', 6.25, 7.8, 1.3, 2.8, 0.3, { vidrio: 0x24433a, marco: 0x8e2020 });
  caja(6.3, 7.75, 1.35, 2.75, 0.32, 0.5, 'liso', 0x23563f);
  ovalo(7.02, 2.43, 0.6, 0.27, 0.22, 0xf0f0ec);
  aviso('frente', 6.6, 7.45, 2.32, 2.54, 0.2, 'MANZI', { fondo: 0xf0f0ec, tinta: 0x1a1a1a });
  aviso('frente', 6.45, 7.6, 1.78, 2.08, 0.2, 'REPARAMOS CALZADO', { fondo: 0x20282a, tinta: 0xffffff });
  pano('frente', 6.45, 7.6, 1.42, 1.68, 0.2, 'liso', 0xd8dbd6);
  trazo([[6.6, 0.3], [6.8, 1.0], [7.1, 0.35], [7.3, 1.0], [7.7, 0.9], [7.4, 0.4], [7.9, 0.3]], 0.05, 0x8d1c20, -0.015);

  // ---------- ochre stretch: Poutine & Poutine ----------
  muro(8.05, 14.65, 5, OCRE, [[8.1, 9.3, 1.1, 3.1], [9.5, 10.12, 0, 2.75], [10.35, 12.5, 0, 3], [13, 14.45, 0.85, 3]], 'concreto');
  pano('frente', 8.05, 9.35, 0, 1.08, -0.01, 'liso', ROJO);
  cortina(8.1, 9.3, 1.1, 3.1, CORT);
  cortina(10.35, 12.5, 0, 3, CORT);
  cortina(13, 14.45, 0.85, 3, 0x7b6850);
  caja(9.5, 10.12, 0, 2.75, 0.18, 0.5, 'liso', 0x8a6b49);
  for (const y of [0.25, 1.1, 1.95]) caja(9.6, 10.02, y, y + 0.65, 0.14, 0.18, 'liso', 0x75593c);
  caja(12.95, 14.5, 0.77, 0.85, -0.06, 0.16, 'concreto', 0x7d5d3d);
  caja(8.08, 9.35, 1.03, 1.1, -0.05, 0.16, 'concreto', 0x7d5d3d);
  // blue graffiti with white outline
  const G = [
    [[6.75, 3.35], [7.15, 4.5], [7.4, 3.4]],
    [[6.85, 3.75], [7.4, 3.85]],
    [[7.55, 4.35], [7.6, 3.4], [8.0, 3.5], [7.95, 4.3]],
    [[8.2, 3.35], [8.3, 4.35], [8.75, 4.2], [8.35, 3.85]],
    [[8.55, 3.75], [8.9, 3.3], [9.4, 3.45], [9.3, 3.8], [8.95, 3.75]]
  ];
  for (const g of G) trazo(g, 0.42, 0xe3e8ee, -0.012);
  for (const g of G) trazo(g, 0.28, 0x2d4c86, -0.02);
  for (const g of G) trazo(g, 0.05, 0x8fb0d8, -0.028);
  // S on the shutter
  const S = [[9.0, 2.6], [8.45, 2.55], [8.4, 2.0], [8.95, 1.9], [8.9, 1.35], [8.3, 1.3]];
  trazo(S, 0.3, 0x191919, 0.14); trazo(S, 0.17, 0xb9b8b2, 0.13);
  // horned figure on the big shutter
  const cu = [[10.55, 2.6], [10.7, 2.15], [11.1, 1.95], [11.45, 2.1], [11.8, 1.95], [12.2, 2.15], [12.35, 2.6]];
  trazo(cu, 0.26, 0x1b1b1b, 0.14);
  trazo([[10.95, 1.9], [10.55, 1.3], [10.7, 0.5], [11.2, 0.12]], 0.09, 0xcfcac0, 0.14);
  trazo([[11.95, 1.9], [12.3, 1.3], [12.15, 0.5], [11.7, 0.12]], 0.09, 0xcfcac0, 0.14);
  const F = [[11.85, 1.2], [11.45, 1.5], [10.95, 0.75], [11.35, 0.3], [11.65, 0.65], [11.4, 0.85]];
  trazo(F, 0.3, 0xcfcac0, 0.135); trazo(F, 0.2, 0x151515, 0.125);
  // diamond
  trazo([[13.1, 2.3], [13.35, 2.8], [14.1, 2.8], [14.35, 2.3], [13.72, 1.05], [13.1, 2.3], [14.35, 2.3]], 0.06, 0x181818, 0.14);
  trazo([[13.35, 2.8], [13.5, 2.3], [13.72, 2.8], [13.95, 2.3], [14.1, 2.8]], 0.05, 0x181818, 0.14);
  trazo([[13.5, 2.3], [13.72, 1.05], [13.95, 2.3]], 0.05, 0x181818, 0.14);
  // tags
  trazo([[10.0, 4.4], [10.1, 4.85], [10.3, 4.7], [10.1, 4.6], [10.45, 4.5], [10.5, 4.8], [10.7, 4.5], [10.85, 4.8]], 0.045, 0x2a2522, -0.012);
  trazo([[10.8, 4.75], [11.1, 4.6], [11.05, 4.3], [10.75, 4.3], [10.75, 4.55], [10.95, 4.5]], 0.045, 0x2a2522, -0.012);
  trazo([[12.6, 2.7], [12.85, 2.6], [12.62, 2.4], [12.88, 2.3]], 0.04, 0xd8d0c4, -0.012);
  trazo([[12.6, 1.9], [12.9, 1.75], [12.65, 1.5], [12.9, 1.35]], 0.04, 0x231f1d, -0.012);
  trazo([[12.65, 0.8], [12.75, 0.4], [12.9, 0.8], [13.05, 0.4], [13.2, 0.75], [13.35, 0.4], [13.5, 0.7]], 0.05, 0x231f1d, -0.012);
  // gas grille
  caja(14.0, 14.55, 0.15, 0.68, -0.03, 0, 'metal', 0xa98f6c);
  for (let i = 0; i < 4; i++) pano('frente', 14.05, 14.5, 0.22 + i * 0.11, 0.26 + i * 0.11, -0.035, 'liso', 0x4c3f30);
  // lanterns
  for (const x of [8.5, 14.2]) {
    caja(x - 0.03, x + 0.03, 4.75, 4.82, -0.2, 0, 'metal', NEGRO);
    caja(x - 0.09, x + 0.09, 4.5, 4.77, -0.24, -0.08, 'metal', NEGRO);
  }
  toldo(10.2, 14.63, 2.88, 3.17, 3.72, 1, TOLDO);
  aviso('frente', 11.0, 13.9, 2.9, 3.15, -1.015, 'Poutine  &  Poutine', { fondo: TOLDO, tinta: 0xe8e6de });
  ovalo(10.55, 3.02, 0.11, 0.11, -1.015, 0xb9c98a);
  ovalo(14.3, 3.02, 0.11, 0.11, -1.015, 0xb9c98a);
  cuad([12.0, 3.35, -0.7], [12.8, 3.35, -0.7], [12.7, 3.56, -0.32], [12.1, 3.56, -0.32], 'liso', 0xc9c8c0);

  // ---------- Fruty-Lago ----------
  muro(14.65, 20.75, 5.6, BLANCO, [[15.2, 17.2, 0.1, 2.8], [18.3, 20.1, 0.1, 2.8]], 'concreto');
  caja(14.65, 20.75, 5.58, 5.66, -0.04, 0.5, 'concreto', 0x9a958b);
  for (let i = 0; i < 26; i++) {
    const x = 14.75 + i * 0.23, l = 0.2 + ((i * 7) % 5) * 0.13;
    pano('frente', x, x + 0.05, 5.58 - l, 5.58, -0.008, 'liso', 0xb5b0a5);
  }
  ventana('frente', 15.2, 17.2, 0.1, 2.8, 0.48, { vidrio: 0x3b3a38, marco: 0x6a6660, nx: 3, ny: 1 });
  ventana('frente', 18.3, 20.1, 0.1, 2.8, 0.48, { vidrio: VID, marco: 0x55585a, nx: 2, ny: 1 });
  // refrigerated display
  caja(19.45, 20.08, 0.1, 2.05, 0.08, 0.5, 'metal', 0xa4a7a8);
  ventana('frente', 19.5, 20.03, 1.0, 1.95, 0.08, { vidrio: 0x4a4038, marco: 0xc0c2c2, grosor: 0.04, saliente: 0.03, ny: 3 });
  // green and orange checks
  for (let i = 0; i < 9; i++) {
    const a = 14.67 + i * 0.673;
    pano('frente', a, a + 0.673, 2.8, 3.25, -0.01, 'liso', i % 2 ? NARANJA : VERDE);
  }
  pano('frente', 14.67, 15.2, 1.3, 2.8, -0.01, 'liso', VERDE);
  pano('frente', 14.67, 15.2, 0, 1.3, -0.01, 'liso', NARANJA);
  pano('frente', 17.2, 18.1, 0, 2.8, -0.01, 'liso', VERDE);
  pano('frente', 18.1, 18.3, 0, 2.8, -0.01, 'liso', NARANJA);
  pano('frente', 20.1, 20.75, 0.6, 2.8, -0.01, 'liso', VERDE);
  pano('frente', 20.1, 20.75, 0, 0.6, -0.01, 'liso', NARANJA);
  caja(14.7, 15.15, 1.65, 2.75, -0.04, 0, 'liso', 0x7fae4e);
  aviso('frente', 14.72, 15.13, 2.45, 2.7, -0.05, 'JUGOS', { fondo: 0x7fae4e, tinta: 0xf5f2d0 });
  caja(17.25, 18.08, 1.15, 2.6, -0.04, 0, 'liso', 0xe39a55);
  aviso('frente', 17.28, 18.05, 2.36, 2.56, -0.05, 'Desayunos', { fondo: 0xe39a55, tinta: 0x3a1a10 });
  for (let i = 0; i < 5; i++) {
    pano('frente', 17.32, 17.72, 2.2 - i * 0.2, 2.25 - i * 0.2, -0.045, 'liso', 0x7a3520);
    ovalo(17.9, 2.18 - i * 0.2, 0.09, 0.07, -0.045, i % 2 ? 0xf1e6c8 : 0xb5452c);
  }
  trazo([[17.35, 0.8], [17.55, 1.05], [17.6, 0.5], [17.8, 0.95], [17.95, 0.45], [17.4, 0.3]], 0.05, 0x142a18, -0.015);
  aviso('frente', 20.2, 20.85, 1.95, 2.5, -0.03, 'JUGO DE NARANJA', { fondo: 0x5fa54a, tinta: 0xf4f4dc });
  aviso('frente', 20.2, 20.72, 0.65, 1.75, -0.03, 'MENU', { fondo: 0x86a64c, tinta: 0xf4f4dc });
  // main sign
  caja(16.3, 18.9, 4.18, 4.85, -0.12, 0, 'metal', 0x7d7440);
  aviso('frente', 16.35, 18.3, 4.23, 4.8, -0.13, 'Fruty-Lago', { fondo: 0xa5b03c, tinta: 0xb02a35 });
  pano('frente', 18.3, 18.85, 4.23, 4.8, -0.13, 'liso', 0xa5b03c);
  ovalo(18.55, 4.48, 0.23, 0.15, -0.14, 0x4a2c1c);
  ovalo(18.55, 4.54, 0.16, 0.08, -0.15, 0xe0b04a);
  toldo(14.68, 20.73, 2.98, 3.17, 3.65, 1, 0x34353b);

  // ---------- curved yellow corner ----------
  const N = 12, cx = 22.3, cz = 2.2;
  const P = (i, rx, rz, y) => {
    const t = i / N * Math.PI / 2;
    return [cx + rx * Math.sin(t), y, cz - rz * Math.cos(t)];
  };
  for (let i = 0; i < N; i++) {
    const banda = (rx, rz, y0, y1, mat, col) =>
      cuad(P(i, rx, rz, y0), P(i + 1, rx, rz, y0), P(i + 1, rx, rz, y1), P(i, rx, rz, y1), mat, col);
    banda(1.4, 2.2, 0, 5.6, 'concreto', AMAR);
    banda(1.415, 2.215, 0, 1.05, 'concreto', MARRON);
    banda(1.43, 2.23, 5.52, 5.62, 'concreto', 0xa87a26);
    // awning wrapping round the corner
    cuad(P(i, 2, 3.2, 3.12), P(i + 1, 2, 3.2, 3.12), P(i + 1, 1.4, 2.2, 3.95), P(i, 1.4, 2.2, 3.95), 'liso', TOLDO2);
    banda(2, 3.2, 2.98, 3.12, 'liso', TOLDO2);
    if (i % 2 === 0) cuad([cx, 5.3, cz], P(i, 1.4, 2.2, 5.3), P(i + 1, 1.4, 2.2, 5.3), P(i + 2, 1.4, 2.2, 5.3), 'concreto', 0x8f8a80);
  }
  pano('frente', 20.75, 22.3, 0, 1.05, -0.015, 'concreto', MARRON);
  caja(20.75, 22.3, 5.3, 5.6, 0, 0.2, 'concreto', AMAR);
  caja(20.75, 22.3, 5.52, 5.62, -0.03, 0.2, 'concreto', 0xa87a26);
  inclinado(20.75, 22.3, 3.12, -1, 3.95, 0, 'liso', TOLDO2);
  caja(20.75, 22.3, 2.98, 3.12, -1, -0.97, 'liso', TOLDO2);
  cuad([20.75, 2.98, -1], [20.75, 3.12, -1], [20.75, 3.95, 0], [20.75, 3.1, 0], 'liso', TOLDO2);
  cuad([24.3, 3.12, 2.2], [24.3, 3.12, 4.4], [23.7, 3.95, 4.4], [23.7, 3.95, 2.2], 'liso', TOLDO2);
  cuad([24.3, 2.98, 2.2], [24.3, 2.98, 4.4], [24.3, 3.12, 4.4], [24.3, 3.12, 2.2], 'liso', TOLDO2);
  cuad([24.3, 2.98, 4.4], [24.3, 3.12, 4.4], [23.7, 3.95, 4.4], [23.7, 3.1, 4.4], 'liso', TOLDO2);
  // posters
  caja(20.98, 22.76, 1.2, 2.5, -0.03, 0.14, 'liso', 0xcfc6b8);
  aviso('frente', 21.01, 21.57, 1.32, 2.46, -0.04, '4 EMPANADAS $12.000', { fondo: 0x33251f, tinta: 0xf0d9a0 });
  aviso('frente', 21.6, 22.16, 1.32, 2.46, -0.04, 'Pague 2 lleve 3', { fondo: 0x2a211f, tinta: 0xf5f1ea });
  aviso('frente', 22.19, 22.73, 1.32, 2.46, -0.04, 'AREPA CON CARNE', { fondo: 0x33251f, tinta: 0xe9c87a });
  // electrical boxes and small plate
  caja(21.7, 21.95, 4.5, 4.75, -0.1, 0, 'liso', 0xc18f2a);
  caja(22.15, 22.32, 4.6, 4.88, -0.07, 0.02, 'liso', 0xc18f2a);
  caja(22.05, 22.3, 0.45, 0.75, -0.04, 0, 'metal', 0x6e2f2a);

  // ---------- right side (side street) ----------
  pano('der', 2.2, 10.5, 0, 1.05, 23.715, 'concreto', MARRON);
  caja(23.5, 23.7, 5.3, 5.6, 2.2, 10.5, 'concreto', AMAR);
  caja(23.5, 23.73, 5.52, 5.62, 2.2, 10.5, 'concreto', 0xa87a26);
  pano('der', 2.5, 3.6, 0, 2.7, 23.73, 'liso', 0x2a2523);
  ventana('der', 2.5, 3.6, 0, 2.7, 23.73, { vidrio: VID, marco: 0x3b3330, nx: 2 });
  ventana('der', 4.9, 6.7, 1.2, 2.7, 23.7, { vidrio: VID, marco: 0x4b4038, nx: 3 });
  ventana('der', 7.6, 9.4, 1.2, 2.7, 23.7, { vidrio: VID, marco: 0x4b4038, nx: 3 });
  // flag hanging beside the entrance
  caja(23.7, 24.2, 2.72, 2.76, 3.8, 3.84, 'metal', 0x8a8a8a);
  cuad([23.75, 1.7, 3.82], [23.95, 1.7, 3.82], [23.95, 2.74, 3.82], [23.75, 2.74, 3.82], 'liso', 0xe8c22e);
  cuad([23.95, 1.7, 3.82], [24.05, 1.7, 3.82], [24.05, 2.74, 3.82], [23.95, 2.74, 3.82], 'liso', 0x243f8c);
  cuad([24.05, 1.7, 3.82], [24.15, 1.7, 3.82], [24.15, 2.74, 3.82], [24.05, 2.74, 3.82], 'liso', 0xb8262c);

  // ---------- back and flat roof ----------
  caja(14.65, 23.7, 5.3, 5.6, 10.3, 10.5, 'concreto', 0xbdb7aa);
  caja(14.65, 14.85, 5.3, 5.6, 0.5, 10.3, 'concreto', BLANCO);
  techo(14.85, 22.3, 0.5, 10.3, 5.315, 'concreto', 0x8f8a80);
  techo(22.3, 23.5, 2.2, 10.3, 5.315, 'concreto', 0x8f8a80);
  // antenna above the corner
  caja(22.98, 23.03, 5.3, 7.9, 2.6, 2.65, 'metal', 0x4a4a4c);
  caja(22.6, 23.4, 7.65, 7.69, 2.6, 2.64, 'metal', 0x4a4a4c);
  caja(22.98, 23.02, 7.5, 7.54, 2.2, 3.05, 'metal', 0x4a4a4c);
  caja(22.75, 23.25, 6.6, 6.64, 2.6, 2.64, 'metal', 0x4a4a4c);
}
