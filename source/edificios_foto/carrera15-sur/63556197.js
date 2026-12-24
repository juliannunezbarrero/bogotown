export const medidas = { ancho: 9.3, fondo: 17.3, alto: 6.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MORADO = 0x3a2a72, MORADO2 = 0x5b3f9c, LILA = 0xc3b4dc, NAVY = 0x252a63, AZUL = 0x2f62ad;
  const CREMA = 0xd5cfbf, ROJO = 0xb5283f, NEGRO = 0x17191b, AMAR = 0xe0c43a, NARAN = 0xd9772c;
  const GRIS = 0x8f9196, VERDE = 0x55a03c, BLANCO = 0xe2e2de, MARCO = 0xa82a24, OSCURO = 0x14151a;
  const X0 = 0.12, XM = 4.6, X1 = 9.28, ZB = 17.1, ZR = 4.2;

  // ---------- massing: front-left volume ----------
  caja(X0, XM, 0, 6.4, 0.6, ZB, 'liso', CREMA);
  caja(X0, XM, 2.75, 6.4, 0, 0.6, 'liso', CREMA);
  caja(X0, 1.2, 0, 2.75, 0, 0.6, 'liso', MORADO);
  caja(3.15, XM, 0, 2.75, 0, 0.6, 'liso', MORADO);
  // ---------- massing: recessed right volume ----------
  caja(XM, X1, 0, 5.95, ZR + 0.6, ZB, 'liso', CREMA);
  caja(XM, X1, 2.3, 5.95, ZR, ZR + 0.6, 'liso', BLANCO);
  caja(XM, 4.85, 0, 2.3, ZR, ZR + 0.6, 'liso', NAVY);
  caja(5.85, 6.3, 0, 2.3, ZR, ZR + 0.6, 'liso', NAVY);
  caja(9.1, X1, 0, 2.3, ZR, ZR + 0.6, 'liso', NAVY);

  // ---------- roofs ----------
  techo(X0, XM, 0.5, ZB, 6.42, 'metal', 0x85888a);
  for (let z = 1.2; z < 17; z += 0.8) caja(X0 + 0.1, XM - 0.1, 6.4, 6.46, z, z + 0.06, 'metal', 0x74787a);
  caja(0.02, 4.72, 6.4, 6.62, -0.35, 0.5, 'concreto', 0xb4b5b0);
  caja(0.02, 0.24, 6.4, 6.56, 0.5, ZB, 'concreto', 0xa3a49f);
  caja(4.45, 4.72, 6.4, 6.56, 0.5, ZB, 'concreto', 0xb4b5b0);
  caja(0.24, 4.45, 6.4, 6.56, ZB - 0.2, ZB, 'concreto', 0xa3a49f);
  techo(XM, X1, ZR + 0.3, ZB, 5.97, 'metal', 0x85888a);
  for (let z = 5.2; z < 17; z += 0.8) caja(4.75, 9.1, 5.95, 6.01, z, z + 0.06, 'metal', 0x74787a);
  caja(XM, 9.3, 5.95, 6.1, ZR - 0.2, ZR + 0.35, 'concreto', 0xb4b5b0);
  caja(9.1, 9.3, 5.95, 6.08, ZR + 0.35, ZB, 'concreto', 0xa3a49f);
  caja(XM, 9.1, 5.95, 6.08, ZB - 0.2, ZB, 'concreto', 0xa3a49f);

  // leaf / brush stroke on a front plane
  const hoja = (x, y, l, ang, w, z, col) => {
    const c = Math.cos(ang), s = Math.sin(ang);
    cuad([x, y, z], [x + c * l * 0.45 - s * w, y + s * l * 0.45 + c * w, z],
      [x + c * l, y + s * l, z], [x + c * l * 0.45 + s * w, y + s * l * 0.45 - c * w, z], 'liso', col);
  };
  const trazo = (xa, ya, xb, yb, wa, wb, z, col) =>
    cuad([xa - wa / 2, ya, z], [xa + wa / 2, ya, z], [xb + wb / 2, yb, z], [xb - wb / 2, yb, z], 'liso', col);

  // ---------- left volume, main facade ----------
  pano('frente', X0, XM, 2.75, 6.08, -0.01, 'liso', MORADO);
  // blue dripping paint in the centre
  for (let i = 0; i < 22; i++) {
    const x = 1.0 + i * 0.112;
    const b = 3.72 - 0.12 * ((i * 7) % 5) / 5;
    pano('frente', x, x + 0.112, b, 4.3 + 0.1 * ((i * 3) % 4) / 4, -0.02, 'liso',
      [AZUL, 0x3f7cc4, 0x254d92, 0x5a97d6][(i * 5) % 4]);
  }
  // foliage of the mural
  const hojas = [
    [0.2, 3.85, 0.75, 1.1, 0.13, 0x47682f], [0.5, 3.8, 0.75, 1.5, 0.12, 0x5c7d38],
    [0.85, 3.82, 0.5, 2.2, 0.08, 0x35502c], [0.18, 4.6, 0.8, 0.2, 0.09, MORADO2],
    [0.3, 4.5, 0.45, -0.6, 0.05, LILA], [3.5, 3.9, 0.9, 0.5, 0.1, MORADO2],
    [3.55, 4.6, 0.85, -0.35, 0.05, LILA], [3.7, 3.95, 0.6, 0.15, 0.05, LILA],
    [4.12, 5.0, 0.8, 1.2, 0.08, MORADO2], [4.15, 5.35, 0.5, 0.6, 0.05, LILA],
    [4.2, 5.9, 0.42, -0.8, 0.05, LILA], [4.15, 4.75, 0.45, 0.25, 0.04, LILA],
    [4.5, 4.3, 0.6, 2.4, 0.07, 0x6d55b5]
  ];
  for (const h of hojas) hoja(h[0], h[1], h[2], h[3], h[4], -0.03, h[5]);

  // large black sign
  caja(0.32, 4.05, 4.82, 6.2, -0.2, 0, 'metal', NEGRO);
  aviso('frente', 1.1, 1.95, 5.8, 6.05, -0.21, 'BAR', {fondo: NEGRO, tinta: 0xdfe8f2});
  aviso('frente', 1.0, 3.05, 5.35, 5.8, -0.21, 'PUNTO', {fondo: NEGRO, tinta: 0xf2f5f7});
  aviso('frente', 2.0, 3.0, 5.0, 5.34, -0.21, 'Clave', {fondo: NEGRO, tinta: 0xe9eef0});
  cuad([2.05, 6.04, -0.22], [3.36, 6.08, -0.22], [3.2, 5.98, -0.22], [2.25, 5.93, -0.22], 'liso', 0x62c996);
  cuad([3.36, 6.08, -0.22], [3.2, 5.98, -0.22], [3.04, 5.25, -0.22], [3.07, 5.1, -0.22], 'liso', 0x4aa6c4);

  // grille window strip under the sign
  ventana('frente', 0.75, 3.5, 4.38, 4.78, -0.01, {vidrio: 0x24282c, marco: 0xc8c1ae, grosor: 0.05, saliente: 0.07, nx: 7, ny: 1});
  for (let i = 0; i < 14; i++) {
    const a = 0.8 + i * 0.189, b = a + 0.189;
    cuad([a, 4.43, -0.07], [a + 0.02, 4.43, -0.07], [b, 4.73, -0.07], [b - 0.02, 4.73, -0.07], 'metal', 0xd4d0c4);
    cuad([b - 0.02, 4.43, -0.075], [b, 4.43, -0.075], [a + 0.02, 4.73, -0.075], [a, 4.73, -0.075], 'metal', 0xd4d0c4);
  }

  // green sign "El Ganadero"
  caja(0.14, 4.02, 3.3, 3.7, -0.16, 0, 'metal', VERDE);
  aviso('frente', 0.18, 0.88, 3.33, 3.67, -0.17, '365 9163', {fondo: VERDE, tinta: 0xf0f4e8});
  aviso('frente', 0.92, 1.9, 3.36, 3.64, -0.17, 'Distribuidora', {fondo: VERDE, tinta: 0xd6eccb});
  aviso('frente', 1.93, 3.95, 3.34, 3.66, -0.17, 'EL GANADERO', {fondo: 0x20231f, tinta: 0xf4f4ee});

  // grey awning over the shopfront
  cuad([0.02, 2.72, -1.4], [4.6, 2.72, -1.4], [4.6, 3.16, 0], [0.02, 3.16, 0], 'liso', GRIS);
  caja(0.02, 4.6, 2.56, 2.73, -1.42, -1.38, 'liso', 0x5e6470);
  for (const x of [0.04, 2.3, 4.54]) {
    caja(x, x + 0.04, 2.66, 2.7, -1.4, 0.02, 'metal', 0x55585c);
  }

  // ground floor: red portal, recessed dark opening
  pano('frente', 1.2, 3.15, 0, 2.75, 0.59, 'vidrio', OSCURO);
  caja(1.05, 1.25, 0, 2.6, -0.07, 0.3, 'liso', MARCO);
  caja(3.1, 3.27, 0, 2.6, -0.07, 0.3, 'liso', MARCO);
  caja(1.05, 3.27, 2.42, 2.62, -0.07, 0.3, 'liso', MARCO);
  caja(1.25, 3.1, 0, 0.12, 0, 0.6, 'concreto', 0x7d5248);
  // shelving seen just inside the door
  caja(1.75, 2.75, 0.12, 1.75, 0.42, 0.6, 'metal', 0x3b3d40);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++)
    pano('frente', 1.79 + i * 0.156, 1.91 + i * 0.156, 0.22 + j * 0.3, 0.42 + j * 0.3, 0.41, 'liso',
      [0xb9bcc0, 0x5a7fae, 0xb04a3c, 0xd0c48e][(i * 3 + j) % 4]);
  // lower mural
  const bajas = [
    [0.2, 0.3, 0.9, 1.2, 0.12, MORADO2], [0.55, 0.9, 0.8, 1.9, 0.09, LILA], [0.2, 1.6, 0.8, 0.7, 0.1, 0x6d55b5],
    [0.95, 1.7, 0.75, 1.9, 0.09, MORADO2], [0.3, 0.15, 0.7, 0.4, 0.07, 0x47682f],
    [3.4, 0.75, 0.6, 0.8, 0.1, 0xc98a5a], [3.75, 0.9, 0.6, 1.8, 0.1, 0xd48aa0], [3.95, 0.5, 0.6, 0.6, 0.11, 0xc58b62],
    [3.4, 0.2, 0.9, 0.3, 0.08, 0xb9a272], [3.8, 1.85, 0.6, 0.9, 0.13, 0xd65c62], [4.35, 1.85, 0.55, 1.9, 0.1, 0xe08a78]
  ];
  for (const h of bajas) hoja(h[0], h[1], h[2], h[3], h[4], -0.015, h[5]);
  // posters
  pano('frente', 3.36, 3.72, 1.35, 1.72, -0.03, 'liso', 0xd9dcdc);
  pano('frente', 3.38, 3.68, 0.95, 1.28, -0.03, 'liso', 0x8fb4c9);
  pano('frente', 3.4, 3.62, 1.9, 2.3, -0.03, 'liso', 0x2a1c30);
  pano('frente', 3.95, 4.42, 1.15, 1.95, -0.03, 'liso', 0x2b5488);
  pano('frente', 4.02, 4.35, 1.6, 1.8, -0.04, 'liso', 0xa9c4dc);
  // corner downpipes
  caja(4.5, 4.58, 0, 6.05, -0.08, 0, 'metal', 0xd6d6d2);
  caja(0.13, 0.2, 2.9, 6.4, -0.07, 0, 'metal', 0xc9c9c5);

  // ---------- left side (red wall with its own signs) ----------
  pano('izq', 0, 8.2, 0, 6.15, X0 - 0.01, 'liso', ROJO);
  pano('izq', 8.2, ZB, 0, 6.15, X0 - 0.01, 'liso', 0xc9b98a);
  pano('izq', 0, 1.0, 0, 3.4, X0 - 0.02, 'liso', MORADO);
  pano('izq', 5.6, 8.2, 2.6, 3.7, X0 - 0.02, 'liso', MORADO2);
  caja(0.03, X0, 4.6, 6.25, 0.35, 6.4, 'metal', 0x2b2d30);
  aviso('izq', 3.6, 4.7, 5.72, 6.05, 0.02, 'BAR', {fondo: 0x2b2d30, tinta: 0xe6ebee});
  aviso('izq', 2.2, 4.8, 5.15, 5.72, 0.02, 'PUNTO', {fondo: 0x2b2d30, tinta: 0xf4f6f6});
  aviso('izq', 2.2, 3.5, 4.75, 5.14, 0.02, 'Clave', {fondo: 0x2b2d30, tinta: 0xe6ebee});
  cuad([0.015, 6.0, 3.5], [0.015, 6.05, 1.85], [0.015, 5.93, 2.05], [0.015, 5.9, 3.25], 'liso', 0x62c996);
  cuad([0.015, 6.05, 1.85], [0.015, 5.93, 2.05], [0.015, 5.2, 2.15], [0.015, 5.05, 2.12], 'liso', 0x4aa6c4);
  caja(0.03, X0, 3.5, 3.95, 0.3, 6.2, 'metal', VERDE);
  aviso('izq', 1.0, 4.3, 3.54, 3.91, 0.02, 'EL GANADERO', {fondo: 0x20231f, tinta: 0xf4f4ee});
  aviso('izq', 4.4, 6.1, 3.56, 3.89, 0.02, 'Distribuidora', {fondo: VERDE, tinta: 0xe2f0da});
  ventana('izq', 3.0, 4.2, 4.05, 4.52, X0 - 0.02, {vidrio: 0x24282c, marco: 0x5b2a30, grosor: 0.05, saliente: 0.05, nx: 6, ny: 1});
  ventana('izq', 10.5, 11.7, 4.0, 5.1, X0 - 0.01, {marco: 0xd6d6d2, nx: 2, ny: 1});

  // ---------- right side of the front volume (return towards the courtyard) ----------
  pano('der', 0, ZR, 0, 3.6, XM + 0.01, 'liso', NAVY);
  pano('der', 0, ZR, 3.6, 6.08, XM + 0.01, 'liso', AMAR);
  pano('der', 0, 0.75, 2.9, 6.08, XM + 0.02, 'liso', MORADO);
  pano('der', 0.95, 2.0, 3.2, 5.8, XM + 0.02, 'liso', 0x9b6a2c);
  cuad([XM + 0.02, 3.6, 2.2], [XM + 0.02, 3.6, 4.1], [XM + 0.02, 4.1, 3.7], [XM + 0.02, 4.9, 2.4], 'liso', MORADO);
  caja(XM, 4.74, 2.9, 5.95, 3.75, ZR, 'liso', AMAR);
  // small lamp arm
  caja(XM, 5.15, 3.0, 3.04, 2.2, 2.24, 'metal', 0xd8d8d6);
  caja(5.0, 5.25, 2.94, 3.06, 2.14, 2.3, 'metal', 0xe6e6e2);

  // ---------- recessed right facade ----------
  const F = ZR - 0.01, G = ZR - 0.02, H = ZR - 0.03;
  pano('frente', 4.62, X1, 2.3, 5.22, F, 'liso', AMAR);
  // orange glow of the mural
  cuad([4.75, 2.85, G], [6.5, 2.85, G], [6.25, 4.35, G], [4.8, 4.2, G], 'liso', NARAN);
  cuad([4.8, 4.2, G], [6.25, 4.35, G], [5.85, 5.0, G], [5.1, 4.95, G], 'liso', 0xe39a4c);
  cuad([6.5, 2.85, G], [9.1, 2.85, G], [8.9, 3.6, G], [6.6, 3.75, G], 'liso', NARAN);
  hoja(4.8, 3.0, 0.7, 0.7, 0.1, H, 0xf0b13c);
  hoja(5.3, 2.95, 0.75, 1.2, 0.09, H, 0xefe0b0);
  hoja(5.6, 3.0, 0.6, 0.5, 0.08, H, 0xb94a22);
  hoja(5.2, 4.85, 0.6, -0.2, 0.05, H, 0xf2e8c8);
  // trees
  const arbol = (x, col, w, dx) => {
    trazo(x, 2.85, x + dx, 4.3, w * 1.5, w, H, col);
    trazo(x + dx, 4.25, x + dx - 0.38, 5.05, w * 0.8, 0.04, H, col);
    trazo(x + dx, 4.25, x + dx + 0.36, 5.15, w * 0.8, 0.04, H, col);
    trazo(x + dx + 0.02, 4.2, x + dx + 0.02, 5.2, w * 0.7, 0.05, H, col);
    trazo(x + dx + 0.17, 4.7, x + dx + 0.5, 4.95, 0.07, 0.03, H, col);
  };
  arbol(6.0, 0x5a2f7a, 0.17, 0.08);
  arbol(6.68, 0x2b3187, 0.19, 0.08);
  trazo(7.9, 2.85, 7.85, 3.9, 0.22, 0.17, H, 0x5a2f7a);
  trazo(7.75, 5.2, 7.68, 5.36, 0.1, 0.04, H, 0x5a2f7a);
  trazo(8.95, 2.85, 8.98, 5.15, 0.24, 0.07, H, 0x2b3187);
  trazo(8.96, 4.2, 8.72, 4.9, 0.1, 0.03, H, 0x2b3187);

  // windows with white grilles
  const reja = (a0, a1, y0, y1, nx, ny) => {
    ventana('frente', a0, a1, y0, y1, ZR - 0.03, {vidrio: 0x2a2f34, marco: 0xd9d9d3, grosor: 0.07, saliente: 0.08, nx: 2, ny: 1});
    rejilla(a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, nx, ny, (a, b, c, d) => {
      const z = ZR - 0.1, t = 0.018, m = (a + b) / 2, n = (c + d) / 2;
      pano('frente', a, a + t, c, d, z, 'metal', 0xe4e4de);
      cuad([m, c, z], [b, n, z], [b - t, n, z], [m, c + t, z], 'metal', 0xe4e4de);
      cuad([b, n, z], [m, d, z], [m, d - t, z], [b - t, n, z], 'metal', 0xe4e4de);
      cuad([m, d, z], [a, n, z], [a + t, n, z], [m, d - t, z], 'metal', 0xe4e4de);
      cuad([a, n, z], [m, c, z], [m, c + t, z], [a + t, n, z], 'metal', 0xe4e4de);
    });
  };
  reja(4.9, 5.75, 3.95, 4.7, 4, 3);
  reja(7.1, 8.5, 3.8, 5.25, 6, 5);
  // orange planter ledge
  caja(6.65, 8.85, 3.38, 3.68, ZR - 0.28, ZR, 'liso', 0xcf6f2a);
  caja(6.6, 8.9, 3.66, 3.73, ZR - 0.32, ZR, 'liso', 0xdca13a);

  // entrance sign and arched doorway
  caja(4.68, 5.98, 2.34, 2.82, ZR - 0.12, ZR, 'metal', NEGRO);
  aviso('frente', 4.8, 5.86, 2.58, 2.79, ZR - 0.13, 'PUNTO 15', {fondo: NEGRO, tinta: 0xdfe6ea});
  aviso('frente', 4.8, 5.86, 2.37, 2.56, ZR - 0.13, 'ENTRADA', {fondo: NEGRO, tinta: 0xf2f2f2});
  pano('frente', 4.85, 5.85, 0, 2.3, ZR + 0.59, 'liso', 0x101116);
  for (let i = 0; i < 10; i++) {
    const a = Math.PI * i / 10, b = Math.PI * (i + 1) / 10;
    const xa = 5.35 - 0.5 * Math.cos(a), xb = 5.35 - 0.5 * Math.cos(b);
    const ya = 1.72 + 0.5 * Math.sin(a), yb = 1.72 + 0.5 * Math.sin(b);
    cuad([xa, ya, ZR], [xb, yb, ZR], [xb, 2.32, ZR], [xa, 2.32, ZR], 'liso', NAVY);
    cuad([xa, ya, ZR], [xb, yb, ZR], [xb, yb, ZR + 0.6], [xa, ya, ZR + 0.6], 'liso', 0x1d2150);
  }
  caja(4.85, 5.85, 0, 0.1, ZR, ZR + 0.6, 'concreto', 0x6d6d6b);
  for (let i = 0; i < 5; i++) caja(4.95 + i * 0.19, 4.98 + i * 0.19, 0.1, 1.95, ZR + 0.5, ZR + 0.6, 'metal', 0x2b2d31);
  // wall lamp / meter between door and shop
  caja(5.98, 6.16, 1.4, 1.8, ZR - 0.1, ZR, 'metal', 0x1c1d20);
  hoja(6.0, 0.4, 0.8, 1.3, 0.06, G, 0x6a7ac0);

  // open shopfront, recessed
  pano('frente', 6.3, 9.1, 0, 2.3, ZR + 0.59, 'vidrio', 0x23262a);
  caja(6.4, 7.6, 0, 0.95, ZR + 0.12, ZR + 0.6, 'metal', 0xb9bcbc);
  caja(6.42, 7.58, 0.95, 1.7, ZR + 0.25, ZR + 0.6, 'vidrio', 0x9fb0b4);
  caja(6.4, 7.6, 1.28, 1.32, ZR + 0.2, ZR + 0.6, 'metal', 0xe0e0dc);
  caja(6.4, 7.6, 1.7, 1.76, ZR + 0.2, ZR + 0.6, 'metal', 0xe0e0dc);
  caja(8.35, 9.05, 0, 1.4, ZR + 0.3, ZR + 0.6, 'metal', 0xc9c9c4);
  caja(8.95, 9.08, 1.4, 2.3, ZR + 0.3, ZR + 0.45, 'metal', 0x8b8f92);
  // blue awning
  cuad([6.25, 2.42, ZR - 1.1], [9.28, 2.42, ZR - 1.1], [9.28, 2.92, ZR], [6.25, 2.92, ZR], 'liso', 0x343f7c);
  caja(6.25, 9.28, 2.22, 2.43, ZR - 1.12, ZR - 1.08, 'liso', 0x2a3368);
  for (const x of [6.27, 9.22]) caja(x, x + 0.04, 2.36, 2.4, ZR - 1.1, ZR + 0.02, 'metal', 0x3c3f46);

  // ---------- right party wall and back ----------
  pano('der', ZR, ZB, 0, 5.9, X1 + 0.01, 'concreto', 0x9a958a);
  pano('fondo', X0, X1, 0, 5.9, ZB + 0.01, 'concreto', 0xb5ae9f);
  for (const x of [1.0, 2.9, 5.4, 7.5]) {
    ventana('fondo', x, x + 1.1, 3.7, 4.8, ZB + 0.02, {marco: 0xd6d6d2, nx: 2, ny: 1});
  }
  ventana('fondo', 1.0, 2.1, 1.0, 2.1, ZB + 0.02, {marco: 0xd6d6d2, nx: 2, ny: 1});
  ventana('fondo', 7.5, 8.6, 1.0, 2.1, ZB + 0.02, {marco: 0xd6d6d2, nx: 2, ny: 1});
  caja(4.9, 5.85, 0, 2.15, ZB, ZB + 0.06, 'metal', 0x4a4d50);
}
