export const medidas = { ancho: 10, fondo: 34.2, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2c2f34, NEGRO2 = 0x383c42, HIERRO = 0x17191b, AMAR = 0xf0bd1e, AMAR2 = 0xd99a18;
  const VERDE = 0x7db83a, VERDEOSC = 0x2f7a3a, BLANCO = 0xeef0ee, GRIS = 0x9a9b98, DISCO = 0x626468;
  const XJ = 6.3, ZB = 5.5, ZS = 7.5, H = 5.8, ZF = 34.1;

  // ---------- Volumes ----------
  // shop on the left, with recessed entrance
  caja(0, 2.4, 0, 3.2, 0.1, ZB, 'liso', NEGRO);
  caja(4.4, XJ, 0, 3.2, 0.1, ZB, 'liso', NEGRO);
  caja(2.4, 4.4, 0, 3.2, 1.3, ZB, 'liso', 0x24272a);
  caja(0, XJ, 3.2, H, 0, 0.3, 'liso', NEGRO);
  caja(0, XJ, 3.2, 5, 0.3, ZB, 'concreto', GRIS);
  // garage bay on the right
  caja(9.75, 9.9, 0, 3.15, 0, ZB, 'liso', 0x1b1c1f);
  caja(XJ, 9.75, 3.15, 5, 0.2, ZB, 'concreto', 0x6d6d6b);
  caja(XJ, 9.75, 0, 0.05, 0, ZB, 'concreto', 0x77756f);
  // yellow box: front and side billboard
  caja(XJ, 10, 3.15, H, -0.35, 0.2, 'liso', AMAR);
  caja(9.7, 9.9, 3.15, H, 0.2, ZS, 'liso', AMAR);
  // rear shed
  caja(0, 9.9, 0, 5, ZB, ZF, 'concreto', 0xa3a19b);

  // ---------- Shed roof ----------
  const RY = 6.2, xa = 4.75, xb = 5.15;
  cuad([0, 5, ZB], [xa, RY, ZB], [xa, RY, ZF], [0, 5, ZF], 'metal', 0x8d9294);
  cuad([xb, RY, ZB], [9.9, 5, ZB], [9.9, 5, ZF], [xb, RY, ZF], 'metal', 0x8d9294);
  cuad([0, 5, ZB], [9.9, 5, ZB], [xb, RY, ZB], [xa, RY, ZB], 'liso', 0x85888a);
  cuad([0, 5, ZF], [9.9, 5, ZF], [xb, RY, ZF], [xa, RY, ZF], 'concreto', 0xa3a19b);
  caja(xa - 0.05, xb + 0.05, RY - 0.06, 6.3, ZB, ZF, 'metal', 0x767b7e);
  const ry = (x) => x < 5 ? 5 + 1.2 * x / 4.75 : 5 + 1.2 * (9.9 - x) / 4.75;
  for (let k = 0; k < 5; k++) {
    const z0 = 8.5 + k * 5.2, z1 = z0 + 1.1;
    cuad([0.8, ry(0.8) + 0.03, z0], [4.2, ry(4.2) + 0.03, z0], [4.2, ry(4.2) + 0.03, z1], [0.8, ry(0.8) + 0.03, z1], 'liso', 0xc9d2d2);
    cuad([5.7, ry(5.7) + 0.03, z0], [9.1, ry(9.1) + 0.03, z0], [9.1, ry(9.1) + 0.03, z1], [5.7, ry(5.7) + 0.03, z1], 'liso', 0xc9d2d2);
  }

  // ---------- Black corrugated fascia ----------
  for (let i = 0; i < 31; i++) {
    const x = 0.05 + i * 0.2;
    caja(x, x + 0.1, 3.2, H - 0.04, -0.04, 0, 'liso', NEGRO2);
  }
  caja(0, XJ, H - 0.06, H, -0.05, 0, 'metal', 0x202226);

  // ---------- Accessmatic + Altha signs ----------
  caja(0.12, 6.2, 3.25, 4.45, -0.12, 0, 'liso', BLANCO);
  aviso('frente', 0.2, 4.2, 3.83, 4.4, -0.13, 'ACCESSMATIC', {fondo: 0xf1f4ee, tinta: 0x7db83a});
  aviso('frente', 1.6, 4.2, 3.6, 3.84, -0.135, 'CENTER', {fondo: 0x7db83a, tinta: 0xffffff});
  pano('frente', 0.2, 1.6, 3.6, 3.84, -0.135, 'liso', VERDE);
  aviso('frente', 0.2, 4.2, 3.29, 3.6, -0.13, '321 226 6464 - 316 831 1131', {fondo: 0x8cc152, tinta: 0xffffff});
  pano('frente', 4.27, 4.31, 3.27, 4.43, -0.13, 'liso', 0xb9bebf);
  aviso('frente', 4.45, 6.1, 3.52, 3.8, -0.13, 'ALTHA', {fondo: 0xeef0ee, tinta: 0x2f5f94});
  aviso('frente', 4.45, 6.1, 3.3, 3.52, -0.13, 'INDUSTRIAL', {fondo: 0xeef0ee, tinta: 0x5a82ad});
  // Altha triangular logo
  for (let k = 0; k < 3; k++) {
    const y = 3.86 + k * 0.17, d = k * 0.1;
    cuad([4.85 + d, y, -0.135], [5.15 + d, y, -0.135], [5.2 + d, y + 0.13, -0.135], [4.93 + d, y + 0.13, -0.135], 'liso', 0x3f74ad);
  }
  cuad([5.3, 3.86, -0.135], [5.62, 3.86, -0.135], [5.32, 4.36, -0.135], [5.14, 4.36, -0.135], 'liso', 0x234c7c);

  // ---------- Ground floor: grilles over glass ----------
  ventana('frente', 0.15, 2.3, 0.15, 3.12, 0.1, {vidrio: 0x20282c, marco: HIERRO, grosor: 0.05, saliente: 0.06, nx: 11, ny: 9});
  ventana('frente', 4.5, 6.2, 0.15, 3.12, 0.1, {vidrio: 0x20282c, marco: HIERRO, grosor: 0.05, saliente: 0.06, nx: 9, ny: 9});
  caja(0, 0.12, 0, 3.2, 0, 0.1, 'metal', 0x8f9496);
  caja(0.12, 2.4, 0, 0.13, 0, 0.1, 'concreto', 0x55565a);
  caja(4.4, XJ, 0, 0.13, 0, 0.1, 'concreto', 0x55565a);
  caja(6.2, XJ, 0, 3.2, 0, 0.1, 'metal', HIERRO);

  // left upper banner
  caja(0.2, 2.2, 2.55, 3.1, -0.02, 0.1, 'liso', 0xe9eef0);
  pano('frente', 0.25, 0.95, 2.6, 3.05, -0.03, 'liso', 0x3b8fc4);
  pano('frente', 1.0, 1.55, 2.6, 3.05, -0.03, 'liso', 0xd9783a);
  pano('frente', 1.6, 2.15, 2.6, 3.05, -0.03, 'liso', 0xb7c4cb);

  // lower posters
  caja(0.2, 2.1, 0.18, 1.15, -0.02, 0.1, 'liso', 0xd5e8cf);
  aviso('frente', 0.25, 1.45, 0.88, 1.1, -0.03, '321 226 6464', {fondo: 0xd5e8cf, tinta: 0x25402c});
  aviso('frente', 0.25, 1.3, 0.55, 0.72, -0.03, 'INSTALACION', {fondo: 0xd5e8cf, tinta: 0x2f7a3a});
  aviso('frente', 0.25, 1.3, 0.38, 0.55, -0.03, 'MANTENIMIENTO', {fondo: 0xd5e8cf, tinta: 0x2f7a3a});
  aviso('frente', 0.25, 1.3, 0.21, 0.38, -0.03, 'PUERTAS DE GARAJE', {fondo: 0xd5e8cf, tinta: 0x2f7a3a});
  pano('frente', 1.5, 1.72, 0.45, 0.92, -0.03, 'liso', 0x25292b);
  pano('frente', 1.78, 1.98, 0.4, 0.82, -0.03, 'liso', 0x3a4043);
  pano('frente', 1.35, 2.1, 0.18, 0.3, -0.03, 'liso', 0x63ad55);

  caja(4.52, 6.15, 0.18, 1.15, -0.02, 0.1, 'liso', 0xcfe5c8);
  aviso('frente', 4.57, 6.1, 0.88, 1.1, -0.03, 'PUERTAS GARAJES', {fondo: 0x63ad55, tinta: 0xffffff});
  pano('frente', 4.65, 5.3, 0.3, 0.78, -0.03, 'liso', 0x8fa79a);
  pano('frente', 5.5, 5.75, 0.3, 0.8, -0.03, 'liso', 0x25292b);
  pano('frente', 5.8, 6.02, 0.3, 0.7, -0.03, 'liso', 0x3a4043);

  // recessed entrance with green frame
  caja(2.4, 2.5, 0, 3.2, 0, 0.12, 'metal', VERDEOSC);
  caja(4.3, 4.4, 0, 3.2, 0, 0.12, 'metal', VERDEOSC);
  caja(2.5, 4.3, 2.7, 3.2, 0.02, 0.12, 'liso', VERDE);
  aviso('frente', 2.55, 4.25, 2.76, 3.12, 0.01, 'ACCESSMATIC CENTER', {fondo: 0x6fb53a, tinta: 0xffffff});
  ventana('frente', 2.5, 4.3, 0.05, 2.7, 1.3, {vidrio: 0x1d2427, marco: 0x2b3230, grosor: 0.07, nx: 2, ny: 1});

  // ---------- Garage recess ----------
  pano('frente', XJ, 9.75, 0.05, 3.15, 5.47, 'liso', 0x202125);
  for (let i = 0; i < 18; i++) {
    const z = 0.1 + i * 0.3;
    caja(9.71, 9.75, 0.05, 3.15, z, z + 0.14, 'liso', 0x2d2f33);
    caja(XJ, XJ + 0.04, 0.05, 3.15, z, z + 0.14, 'liso', 0x2d2f33);
  }
  for (let k = 0; k < 5; k++) {
    const x = 6.65 + k * 0.55, w = 0.27, s = 0.3;
    cuad([x, 1.0, 5.45], [x + w, 1.0, 5.45], [x + w + s, 1.75, 5.45], [x + s, 1.75, 5.45], 'liso', 0xc9cac8);
    cuad([x + s, 1.75, 5.45], [x + w + s, 1.75, 5.45], [x + w, 2.5, 5.45], [x, 2.5, 5.45], 'liso', 0xc9cac8);
  }
  // yellow hatching at the threshold
  for (let k = 0; k < 7; k++) {
    const x = 6.45 + k * 0.45;
    cuad([x, 0.06, 0.05], [x + 0.16, 0.06, 0.05], [x + 0.46, 0.06, 0.9], [x + 0.3, 0.06, 0.9], 'liso', 0xd2ad3a);
  }
  // black frame of the opening
  caja(XJ, 6.4, 0, 3.15, -0.02, 0.1, 'metal', HIERRO);
  caja(9.8, 9.9, 0, 3.15, -0.02, 0, 'metal', HIERRO);

  // ---------- Yellow front: Window Tint ----------
  // worn paint blotches
  const M = [[6.35, 6.75, 5.2, 5.75], [6.4, 6.6, 4.1, 5.0], [9.3, 9.95, 5.45, 5.75], [9.6, 9.95, 4.2, 5.1], [6.5, 7.0, 3.75, 3.95], [9.2, 9.8, 3.72, 3.9]];
  for (const m of M) pano('frente', m[0], m[1], m[2], m[3], -0.357, 'liso', 0xe4ab1b);
  const disco = (cx, cy, r, z, col) => {
    const n = 32, pt = (i) => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], pt(i), pt(i + 1), pt(i + 2), 'liso', col);
  };
  const cx = 8.15, cy = 4.7;
  disco(cx, cy, 0.95, -0.365, 0x4b4d51);
  disco(cx, cy, 0.89, -0.375, DISCO);
  // car emblem
  cuad([cx - 0.3, 5.18, -0.385], [cx + 0.3, 5.18, -0.385], [cx + 0.2, 5.42, -0.385], [cx - 0.2, 5.42, -0.385], 'liso', 0xe6e7e6);
  cuad([cx - 0.23, 5.2, -0.39], [cx + 0.23, 5.2, -0.39], [cx + 0.16, 5.37, -0.39], [cx - 0.16, 5.37, -0.39], 'liso', 0x24262a);
  pano('frente', cx - 0.36, cx + 0.36, 4.92, 5.18, -0.385, 'liso', 0xe6e7e6);
  pano('frente', cx - 0.17, cx + 0.17, 4.97, 5.11, -0.39, 'liso', 0x24262a);
  pano('frente', cx - 0.34, cx - 0.21, 5.04, 5.14, -0.39, 'liso', 0xffffff);
  pano('frente', cx + 0.21, cx + 0.34, 5.04, 5.14, -0.39, 'liso', 0xffffff);
  pano('frente', cx - 0.34, cx - 0.22, 4.84, 4.92, -0.385, 'liso', 0x24262a);
  pano('frente', cx + 0.22, cx + 0.34, 4.84, 4.92, -0.385, 'liso', 0x24262a);
  aviso('frente', cx - 0.74, cx + 0.74, 4.42, 4.75, -0.385, 'WINDOW', {fondo: DISCO, tinta: 0x101114});
  aviso('frente', cx - 0.48, cx + 0.48, 4.06, 4.42, -0.385, 'TINT', {fondo: DISCO, tinta: 0x101114});
  aviso('frente', 6.5, 9.85, 3.28, 3.64, -0.365, '¡EXPERTOS EN POLARIZADOS!', {fondo: AMAR, tinta: 0x1a1712});
  // floodlight on top edge
  caja(cx - 0.03, cx + 0.03, H, H + 0.14, -0.3, -0.24, 'metal', 0x2a2a2a);
  caja(cx - 0.14, cx + 0.14, H + 0.1, H + 0.28, -0.35, -0.22, 'metal', 0x2a2a2a);

  // ---------- Right side: billboard and painted wall ----------
  const P = 9.915, Q = 9.93, R = 9.945;
  pano('der', 0.25, 7.4, 4.55, 5.68, P, 'liso', 0xa4a9ad);
  pano('der', 0.4, 1.9, 4.65, 5.58, Q, 'liso', DISCO);
  pano('der', 0.65, 1.65, 4.85, 5.15, R, 'liso', 0xe6e7e6);
  cuad([R, 5.15, 0.75], [R, 5.15, 1.55], [R, 5.43, 1.4], [R, 5.43, 0.9], 'liso', 0x24262a);
  aviso('der', 2.1, 7.2, 5.1, 5.62, Q, 'WINDOW', {fondo: 0xa4a9ad, tinta: 0x1b2230});
  aviso('der', 2.9, 6.4, 4.59, 5.1, Q, 'TINT', {fondo: 0xa4a9ad, tinta: 0x1b2230});
  pano('der', 0.25, 1.6, 3.7, 4.4, P, 'liso', AMAR2);
  pano('der', 6.7, 7.4, 3.7, 4.3, P, 'liso', AMAR2);
  for (let k = 0; k < 3; k++) pano('der', 3.1 + k * 0.9, 3.45 + k * 0.9, 4.17, 4.45, Q, 'liso', [0x25272b, 0x25272b, 0xb3261f][k]);
  aviso('der', 1.8, 6.6, 3.7, 4.1, Q, '318 232 3088', {fondo: AMAR, tinta: 0x1a1712});
  aviso('der', 0.25, 7.4, 3.2, 3.62, Q, 'windowtint.com', {fondo: 0xe8e8e4, tinta: 0x1b2230});

  // lower painted wall
  pano('der', 0.02, ZS, 0, 3.13, 9.91, 'liso', 0x1c1d20);
  aviso('der', 0.4, 7.1, 2.42, 3.02, Q, 'POLARIZADO', {fondo: 0x1c1d20, tinta: 0xf2d21f});
  aviso('der', 0.8, 6.9, 1.87, 2.42, Q, 'WRAP / PPF', {fondo: 0x1c1d20, tinta: 0xd8281f});
  aviso('der', 1.6, 6.9, 1.37, 1.87, Q, 'DETAILING', {fondo: 0x1c1d20, tinta: 0xf1f1ef});
  // painted white off-roader
  pano('der', 0.35, 3.6, 0.42, 0.88, Q, 'liso', 0xe4e6e6);
  cuad([Q, 0.88, 0.45], [Q, 0.88, 2.7], [Q, 1.33, 2.5], [Q, 1.33, 0.55], 'liso', 0xe4e6e6);
  pano('der', 0.7, 1.35, 0.93, 1.25, R, 'liso', 0x30363b);
  pano('der', 1.5, 2.35, 0.93, 1.25, R, 'liso', 0x30363b);
  pano('der', 0.65, 1.2, 0.14, 0.62, R, 'liso', 0x0c0d0e);
  pano('der', 2.7, 3.25, 0.14, 0.62, R, 'liso', 0x0c0d0e);
  pano('der', 0.8, 1.05, 0.27, 0.49, 9.955, 'liso', 0x8d9294);
  pano('der', 2.85, 3.1, 0.27, 0.49, 9.955, 'liso', 0x8d9294);
  pano('der', 4.2, 7.3, 0.2, 0.5, Q, 'liso', 0xb87a1c);

  // ---------- Back facade ----------
  rejilla(0.8, 9.1, 3.3, 4.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: 0x4a5a62, marco: 0x55595c, nx: 3, ny: 1});
  }, {margenX: 0.25, margenY: 0.05});
  pano('fondo', 3.4, 6.5, 0, 2.8, ZF + 0.02, 'metal', 0x6c7276);
  for (let k = 0; k < 9; k++) caja(3.4, 6.5, 0.25 + k * 0.29, 0.29 + k * 0.29, ZF, ZF + 0.05, 'metal', 0x565b5f);
}
