// Interpretation: the 12 m lot is read as the pair of joined low volumes
// (blue Domino's on the left + black Belinco on the right), not the glass tower next door.
export const medidas = { ancho: 12, fondo: 20.9, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 20.9, M = 6.1;
  const AZUL = 0x1f3f94, AZULOSC = 0x182f70, NEGRO = 0x24262a, NEGRO2 = 0x17181b;
  const GRIS = 0x8f8f8a, CLARO = 0xc9cac6, ROJO = 0xd0233c, BLANCO = 0xf2f2f0;
  const AMARILLO = 0xe0a92e, VID = 0x3b464e, VIDCL = 0x7d8a92;

  // ---------- LEFT VOLUME: DOMINO'S ----------
  caja(0, M, 2.9, 6.6, 0, F, 'concreto', GRIS);
  caja(0, M, 0, 2.9, 2.2, F, 'concreto', GRIS);
  caja(0, 2.6, 0, 2.9, 0, 2.2, 'liso', AZUL);
  caja(5.95, M, 0, 2.9, 0, 2.2, 'liso', AZULOSC);
  // blue fascia, taller than the roof behind
  caja(0, M, 2.85, 7.3, -0.15, 0.2, 'liso', AZUL);
  caja(0, M, 7.3, 7.36, -0.18, 0.23, 'metal', AZULOSC);
  caja(0, M, 2.85, 3.0, -0.2, -0.15, 'liso', AZULOSC);
  // roof and parapets
  techo(0.15, M, 0.2, F - 0.15, 6.62, 'concreto', 0x7d7d79);
  caja(0, 0.15, 6.6, 6.95, 0.2, F, 'concreto', GRIS);
  caja(0.15, M, 6.6, 6.95, F - 0.15, F, 'concreto', GRIS);
  caja(2, 4, 6.6, 7.1, 8, 10, 'metal', 0xa5a8a8);
  caja(3.9, 4.7, 6.6, 7.25, 13, 13.8, 'metal', 0xb0b2b0);

  // roller shutter door
  pano('frente', 0.4, 1.85, 0, 2.65, -0.01, 'metal', 0x16264f);
  for (let i = 0; i < 13; i++) {
    caja(0.4, 1.85, 0.08 + i * 0.2, 0.18 + i * 0.2, -0.04, 0, 'metal', 0x203567);
  }
  caja(0.3, 0.4, 0, 2.75, -0.07, 0, 'liso', AZUL);
  caja(1.85, 1.95, 0, 2.75, -0.07, 0, 'liso', AZUL);
  caja(0.4, 1.85, 2.65, 2.75, -0.07, 0, 'liso', AZUL);

  // recessed shop entrance
  ventana('frente', 2.7, 4.6, 0.1, 2.75, 2.2, {vidrio: 0x59656a, marco: 0xb8bcbe, nx: 2, ny: 1});
  ventana('frente', 4.7, 5.9, 0.05, 2.75, 2.2, {vidrio: 0x2c363c, marco: 0x2a2c30, nx: 2, ny: 1});
  aviso('frente', 2.9, 4.4, 2.2, 2.5, 2.1, "Domino's Pizza", {fondo: AZUL, tinta: BLANCO});

  // advertising banner
  const zb = -0.21;
  caja(0.12, 5.98, 3.3, 5.6, zb, -0.15, 'liso', 0xd9b48c);
  cuad([0.14, 5.58, zb - 0.01], [1.0, 5.58, zb - 0.01], [0.45, 4.9, zb - 0.01], [0.14, 4.6, zb - 0.01], 'liso', 0x294a9c);
  cuad([2.9, 5.58, zb - 0.01], [5.96, 5.58, zb - 0.01], [5.96, 4.9, zb - 0.01], [3.7, 5.2, zb - 0.01], 'liso', 0xb32a35);
  pano('frente', 0.12, 5.98, 3.3, 3.42, zb - 0.012, 'liso', 0xa32430);
  aviso('frente', 0.65, 2.85, 5.18, 5.46, zb - 0.02, 'AHORA SABORES ILIMITADOS', {fondo: 0x294a9c, tinta: BLANCO});
  aviso('frente', 0.65, 2.85, 4.76, 5.14, zb - 0.02, 'PIZZAS', {fondo: 0xd9b48c, tinta: 0xa81f30});
  aviso('frente', 0.65, 2.85, 4.34, 4.74, zb - 0.02, 'MEDIANAS', {fondo: 0xd9b48c, tinta: 0xa81f30});
  aviso('frente', 0.7, 2.8, 3.6, 4.2, zb - 0.02, '$19.900', {fondo: 0x294a9c, tinta: BLANCO});
  aviso('frente', 3.6, 5.0, 3.46, 3.72, zb - 0.02, 'NUESTRA APP', {fondo: 0xb32a35, tinta: BLANCO});

  // front-facing ellipse
  const elipse = (cx, cy, rx, ry, z, mat, col) => {
    const n = 20;
    const pt = k => [cx + rx * Math.cos(k * 2 * Math.PI / n), cy + ry * Math.sin(k * 2 * Math.PI / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], pt(k), pt(k + 1), pt(k + 2), mat, col);
  };
  elipse(4.4, 4.5, 1.25, 0.75, zb - 0.02, 'liso', 0x9a5a28);
  elipse(4.4, 4.53, 1.12, 0.64, zb - 0.03, 'liso', 0xd99a45);
  const pep = [[-0.7, 0.1], [-0.35, 0.36], [-0.3, -0.12], [0.05, 0.12], [0.1, -0.36], [0.4, 0.35], [0.5, -0.1], [0.8, 0.12], [-0.55, -0.3], [0.6, -0.35]];
  for (const q of pep) elipse(4.4 + q[0], 4.53 + q[1], 0.13, 0.08, zb - 0.04, 'liso', 0xa8322a);

  // diamond logo
  const rombo = (cx, cy, r, z, col) =>
    cuad([cx - r, cy, z], [cx, cy + r, z], [cx + r, cy, z], [cx, cy - r, z], 'liso', col);
  rombo(0.85, 6.45, 0.68, -0.18, BLANCO);
  rombo(0.85, 6.45, 0.61, -0.19, 0x1769b0);
  cuad([0.545, 6.755, -0.2], [0.85, 7.06, -0.2], [1.46, 6.45, -0.2], [1.155, 6.145, -0.2], 'liso', ROJO);
  elipse(0.98, 6.6, 0.1, 0.1, -0.21, 'liso', BLANCO);
  elipse(0.62, 6.38, 0.085, 0.085, -0.21, 'liso', BLANCO);
  elipse(0.83, 6.17, 0.085, 0.085, -0.21, 'liso', BLANCO);
  aviso('frente', 1.65, 5.95, 5.85, 6.95, -0.17, "Domino's", {fondo: AZUL, tinta: BLANCO});

  // ---------- RIGHT VOLUME: BELINCO ----------
  caja(M, 12, 0, 3.0, 0.5, F, 'concreto', 0x55565a);
  caja(M, 12, 3.0, 7.4, 0, F, 'concreto', 0x3c3d41);
  caja(M, 6.3, 0, 3.0, 0, 0.5, 'liso', NEGRO2);
  caja(11.65, 12, 0, 3.0, 0, 0.5, 'liso', NEGRO2);
  caja(6.3, 11.65, 0, 0.15, 0.1, 0.5, 'concreto', 0x4a4a4a);

  // grille door
  ventana('frente', 6.32, 7.5, 0.15, 2.9, 0.5, {vidrio: 0x1d2326, marco: NEGRO2});
  for (let i = 0; i <= 8; i++) {
    const x = 6.34 + i * 0.14;
    caja(x, x + 0.025, 0.15, 2.9, 0.36, 0.4, 'metal', NEGRO2);
  }
  for (let j = 0; j < 7; j++) caja(6.3, 7.5, 0.15 + j * 0.44, 0.18 + j * 0.44, 0.36, 0.5, 'metal', NEGRO2);
  caja(7.5, 7.62, 0, 3.0, 0.3, 0.5, 'liso', NEGRO2);
  // shop window
  ventana('frente', 7.62, 11.63, 0.4, 2.9, 0.5, {vidrio: 0x39453f, marco: NEGRO2, nx: 2, ny: 1});
  caja(7.62, 11.65, 0.15, 0.4, 0.38, 0.5, 'liso', NEGRO2);
  elipse(8.2, 2.0, 0.42, 0.5, 0.42, 'liso', 0xb9a03a);
  aviso('frente', 9.0, 11.0, 1.5, 2.05, 0.42, 'Belinco', {fondo: 0x39453f, tinta: BLANCO});
  aviso('frente', 9.45, 10.6, 1.27, 1.44, 0.42, 'PASTELERIA', {fondo: 0x39453f, tinta: BLANCO});

  // sloping awning
  const za = -1.1, a0 = 6.12, a1 = 11.9;
  cuad([a0, 2.8, za], [a1, 2.8, za], [a1, 3.6, 0], [a0, 3.6, 0], 'liso', 0x1b1c20);
  pano('frente', a0, a1, 2.55, 2.8, za, 'liso', 0x202126);
  for (const x of [a0, a1])
    cuad([x, 2.55, za], [x, 2.8, za], [x, 3.6, 0], [x, 2.55, 0], 'liso', 0x1b1c20);
  aviso('frente', 7.0, 8.1, 2.57, 2.78, za - 0.01, 'Belinco', {fondo: 0x202126, tinta: 0xc9a03a});
  aviso('frente', 9.9, 11.0, 2.57, 2.78, za - 0.01, 'Belinco', {fondo: 0x202126, tinta: 0xc9a03a});

  // second storey: black cladding and glass behind vertical fins
  caja(M, 12, 3.0, 3.75, -0.1, 0, 'liso', NEGRO);
  caja(M, 12, 5.95, 7.4, -0.1, 0, 'liso', NEGRO);
  caja(M, 6.25, 3.75, 5.95, -0.1, 0, 'liso', NEGRO);
  caja(11.7, 12, 3.75, 5.95, -0.1, 0, 'liso', NEGRO);
  ventana('frente', 6.25, 11.7, 3.75, 5.95, 0, {vidrio: VIDCL, marco: NEGRO2, saliente: 0.04, nx: 4, ny: 1});
  for (let i = 0; i < 22; i++) {
    const x = 6.32 + i * 0.245;
    const d = ((i * 7) % 5 - 2) * 0.022; // slightly irregular tilt
    cuad([x - d, 3.7, -0.13], [x + 0.1 - d, 3.7, -0.13], [x + 0.1 + d, 6.0, -0.13], [x + d, 6.0, -0.13], 'metal', 0x2b2d31);
    cuad([x - d, 3.7, -0.13], [x - d, 3.7, 0], [x + d, 6.0, 0], [x + d, 6.0, -0.13], 'metal', 0x1c1d20);
  }
  caja(M, 12, 3.68, 3.76, -0.18, -0.1, 'metal', NEGRO2);
  caja(M, 12, 5.94, 6.02, -0.18, -0.1, 'metal', NEGRO2);

  // round hanging sign
  caja(9.2, 9.7, 4.7, 5.3, -0.27, 0, 'metal', NEGRO2);
  elipse(9.45, 5.0, 0.8, 0.84, -0.28, 'metal', NEGRO2);
  elipse(9.45, 5.0, 0.75, 0.79, -0.3, 'liso', AMARILLO);
  aviso('frente', 8.85, 10.05, 4.98, 5.38, -0.31, 'Belinco', {fondo: AMARILLO, tinta: 0x1d1a14});
  aviso('frente', 9.08, 9.82, 4.8, 4.94, -0.31, 'PASTELERIA', {fondo: AMARILLO, tinta: 0x1d1a14});
  pano('frente', 9.43, 9.47, 4.4, 4.7, -0.31, 'liso', 0x1d1a14);
  pano('frente', 9.36, 9.54, 4.54, 4.58, -0.31, 'liso', 0x1d1a14);

  // third storey: glazed front, light corrugated sides
  caja(M, 12, 7.4, 8.5, 0.05, F, 'liso', CLARO);
  caja(M, 12, 8.5, 9.0, 0.05, 0.35, 'liso', NEGRO);
  ventana('frente', M + 0.03, 11.85, 7.42, 8.98, 0.05, {vidrio: VID, marco: 0x33363a, nx: 3, ny: 1});
  ventana('izq', 0.12, 1.5, 7.42, 8.45, M, {vidrio: VID, marco: 0x33363a, saliente: 0.04});
  for (const x of [M, 12])
    cuad([x, 8.5, 0.35], [x, 9.0, 0.35], [x, 8.6, F], [x, 8.5, F], 'liso', CLARO);
  pano('fondo', M, 12, 8.5, 8.6, F, 'liso', CLARO);
  inclinado(M, 12, 9.0, 0.35, 8.6, F, 'metal', 0xa9adad);
  // corrugation ribs on the visible left side
  for (let i = 0; i < 38; i++) {
    const z = 1.7 + i * 0.5;
    caja(M - 0.04, M, 7.35, 8.5, z, z + 0.12, 'metal', 0xb4b6b3);
  }
  // roof seams
  for (let i = 1; i < 8; i++) {
    const x = M + i * 0.74;
    cuad([x, 9.03, 0.35], [x + 0.06, 9.03, 0.35], [x + 0.06, 8.63, F], [x, 8.63, F], 'metal', 0x8f9494);
  }
  // front roof edge with overhang
  caja(M, 12, 9.0, 9.2, -0.3, 0.45, 'metal', 0x3a3d41);
  // downpipe at the right corner
  caja(11.88, 11.98, 3.6, 9.0, -0.2, -0.1, 'metal', 0xb9b2aa);
  caja(11.88, 11.98, 7.4, 9.0, -0.1, 0.05, 'metal', 0xb9b2aa);

  // ---------- BACK (inferred) ----------
  rejilla(0.5, 5.7, 3.4, 5.9, 3, 1, (x0, x1, y0, y1) => {
    ventana('fondo', x0, x1, y0 + 0.4, y1 - 0.3, F - 0.07, {vidrio: VID, marco: 0x55585a, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0});
  rejilla(6.4, 11.7, 3.2, 8.6, 3, 2, (x0, x1, y0, y1) => {
    ventana('fondo', x0, x1, y0 + 0.6, y1 - 0.5, F - 0.07, {vidrio: VID, marco: 0x55585a, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0});
  pano('fondo', 2.4, 3.4, 0, 2.2, F - 0.001, 'metal', 0x4b4f52);
  pano('fondo', 8.5, 9.5, 0, 2.2, F - 0.001, 'metal', 0x4b4f52);
}
