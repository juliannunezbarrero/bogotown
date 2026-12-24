export const medidas = { ancho: 17.4, fondo: 12.4, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc4685a, ROJO2 = 0xb85e51, SOMBRA = 0x9c4d42, TEJA = 0x57423b;
  const NEGRO = 0x26221f, MARRON = 0x4a3731, VID = 0x2b3436, GRIS = 0x8f8b85, VERDE = 0x52683a;

  // wall with one opening, built from four solid pieces
  const muro = (x0, x1, y1, z0, z1, a0, a1, b0, b1, col) => {
    caja(x0, x1, 0, b0, z0, z1, 'liso', col);
    caja(x0, x1, b1, y1, z0, z1, 'liso', col);
    caja(x0, a0, b0, b1, z0, z1, 'liso', col);
    caja(a1, x1, b0, b1, z0, z1, 'liso', col);
  };
  // louvred grille on a front-facing wall
  const celosia = (a0, a1, y0, y1, z) => {
    caja(a0, a1, y0, y1, z - 0.04, z + 0.02, 'metal', NEGRO);
    const n = Math.max(3, Math.round((y1 - y0) / 0.12));
    for (let i = 0; i < n; i++) {
      const y = y0 + (i + 0.3) * (y1 - y0) / n;
      caja(a0 + 0.04, a1 - 0.04, y, y + 0.035, z - 0.07, z - 0.03, 'metal', 0x4b4038);
    }
  };

  // ---------- rear masses ----------
  caja(1.4, 4.7, 0, 6.3, 1.6, 7.0, 'liso', ROJO);
  caja(4.7, 7.2, 0, 5.6, 1.6, 7.0, 'liso', ROJO);
  caja(7.2, 16.5, 0, 5.9, 1.6, 7.0, 'liso', ROJO);
  caja(1.4, 16.4, 0, 5.2, 7.0, 9.7, 'liso', ROJO2);
  caja(1.4, 15.3, 0, 5.2, 9.7, 12.25, 'liso', ROJO2);
  // recessed service strip on the left
  caja(0.35, 1.4, 0, 5.2, 3.2, 12.2, 'liso', ROJO2);
  caja(0.33, 1.4, 5.2, 5.3, 3.15, 12.2, 'liso', TEJA);

  // ---------- left tower ----------
  muro(1.4, 4.7, 6.9, 0.2, 1.6, 2.1, 3.95, 3.8, 5.3, ROJO);
  pano('frente', 2.1, 3.95, 3.8, 5.3, 1.58, 'liso', SOMBRA);
  ventana('frente', 2.5, 3.6, 3.85, 5.1, 1.55, {vidrio: VID, marco: NEGRO, nx: 2});
  caja(1.37, 4.73, 6.9, 7.03, 0.15, 1.65, 'ladrillo', TEJA);
  caja(1.4, 1.6, 6.3, 6.9, 1.6, 7.0, 'liso', ROJO);
  caja(4.5, 4.7, 5.6, 6.9, 1.6, 7.0, 'liso', ROJO);
  caja(1.6, 4.5, 6.3, 6.9, 6.8, 7.0, 'liso', ROJO);
  caja(1.38, 4.72, 2.95, 3.08, 0.16, 0.22, 'liso', 0x4a302c);

  // ---------- middle section ----------
  muro(4.7, 7.2, 5.85, 0.5, 1.6, 5.2, 6.5, 3.7, 5.15, ROJO);
  pano('frente', 5.2, 6.5, 3.7, 5.15, 1.58, 'liso', SOMBRA);
  ventana('frente', 5.35, 6.4, 3.75, 5.05, 1.54, {vidrio: VID, marco: NEGRO, nx: 2});
  caja(4.7, 7.2, 5.85, 5.97, 0.45, 1.65, 'ladrillo', TEJA);
  // projecting planter with the street number
  caja(4.85, 7.1, 3.0, 3.85, 0.02, 0.52, 'liso', ROJO);
  techo(4.95, 7.0, 0.1, 0.48, 3.86, 'liso', 0x3a2c24);
  aviso('frente', 5.25, 6.75, 3.2, 3.65, 0.0, '78-70', {fondo: ROJO, tinta: NEGRO});

  // cacti in the upper openings
  const cactus = (x, y, z, h) => {
    caja(x - 0.05, x + 0.05, y, y + h, z - 0.05, z + 0.05, 'liso', VERDE);
    caja(x + 0.04, x + 0.16, y + h * 0.4, y + h * 0.48, z - 0.03, z + 0.03, 'liso', VERDE);
    caja(x + 0.11, x + 0.17, y + h * 0.4, y + h * 0.8, z - 0.03, z + 0.03, 'liso', VERDE);
  };
  cactus(5.1, 3.85, 0.3, 1.25);
  cactus(5.35, 3.85, 0.25, 0.8);
  cactus(6.4, 3.85, 0.3, 0.9);
  cactus(6.7, 3.85, 0.25, 1.2);
  for (let i = 0; i < 5; i++) cactus(2.3 + i * 0.33, 3.8, 0.55, 0.5 + (i % 3) * 0.17);

  // ---------- sign section ----------
  muro(7.2, 16.6, 6.4, 0.3, 1.6, 7.65, 9.05, 3.1, 4.4, ROJO);
  pano('frente', 7.65, 9.05, 3.1, 4.4, 1.58, 'liso', SOMBRA);
  ventana('frente', 7.65, 9.05, 3.1, 4.4, 0.7, {vidrio: VID, marco: NEGRO, nx: 2});
  caja(7.17, 16.6, 6.4, 6.52, 0.25, 1.65, 'ladrillo', TEJA);
  aviso('frente', 7.35, 10.95, 5.1, 5.95, 0.27, 'CHICANOS', {fondo: ROJO, tinta: NEGRO});
  aviso('frente', 8.3, 10.0, 4.72, 5.02, 0.27, '★ 1980 ★', {fondo: ROJO, tinta: NEGRO});

  // glazed terrace front
  pano('frente', 8.85, 16.3, 0, 2.72, 0.28, 'liso', NEGRO);
  rejilla(9.0, 13.2, 0.35, 2.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.26, {vidrio: VID, marco: NEGRO, ny: 2});
  }, {margenX: 0.05, margenY: 0.02});
  ventana('frente', 13.35, 14.95, 0.05, 2.6, 0.26, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('frente', 15.1, 16.2, 0.35, 2.6, 0.26, {vidrio: VID, marco: NEGRO, ny: 2});
  ventana('frente', 7.6, 8.65, 0.9, 2.6, 0.28, {vidrio: VID, marco: NEGRO, nx: 2});

  // sloping dark awning with its pale front edge
  inclinado(8.6, 16.3, 2.9, -1.35, 3.95, 0.29, 'liso', MARRON);
  caja(8.6, 16.3, 2.7, 2.78, -1.35, 0.3, 'liso', 0x3c2e2a);
  caja(8.55, 16.35, 2.72, 2.92, -1.42, -1.33, 'metal', 0xc9c6c0);
  for (const x of [8.6, 16.3])
    cuad([x, 2.75, 0.3], [x, 3.95, 0.3], [x, 2.9, -1.35], [x, 2.75, -1.35], 'liso', MARRON);
  for (const x of [8.7, 10.2, 11.7, 13.2, 15.0, 16.2])
    caja(x - 0.04, x + 0.04, 0, 2.72, -1.28, -1.2, 'metal', NEGRO);
  caja(8.7, 13.2, 2.0, 2.06, -1.27, -1.21, 'metal', NEGRO);
  baranda('frente', 15.0, 16.2, 0, -1.24, {alto: 1.2, color: NEGRO, cada: 0.14});

  // long brown planters forming the terrace edge
  for (let i = 0; i < 3; i++) {
    const a = 7.7 + i * 1.83;
    caja(a, a + 1.8, 0, 0.6, -1.45, -0.95, 'metal', 0x51403a);
    techo(a + 0.05, a + 1.75, -1.4, -1.0, 0.61, 'liso', 0x3a2c24);
    for (let k = 0; k < 7; k++) {
      const x = a + 0.2 + k * 0.23, h = 0.65 + ((k * 3 + i) % 4) * 0.2;
      const d = (k % 2 ? 0.12 : -0.12);
      cuad([x - 0.05, 0.6, -1.2], [x + 0.05, 0.6, -1.2], [x + d + 0.02, 0.6 + h, -1.15], [x + d - 0.02, 0.6 + h, -1.15], 'liso', k % 3 ? VERDE : 0x71804a);
    }
  }

  // ---------- left side: service door, grilles, meters ----------
  caja(0.45, 1.3, 0, 2.25, 3.13, 3.22, 'metal', 0x40302c);
  caja(1.17, 1.22, 1.0, 1.15, 3.08, 3.14, 'metal', GRIS);
  celosia(0.45, 1.3, 2.7, 3.6, 3.2);
  caja(1.34, 1.42, 1.3, 2.0, 2.3, 2.8, 'metal', 0x857a70);
  caja(1.35, 1.42, 1.5, 2.5, 0.55, 0.95, 'metal', NEGRO);
  for (let i = 0; i < 7; i++)
    caja(1.32, 1.36, 1.56 + i * 0.13, 1.6 + i * 0.13, 0.58, 0.92, 'metal', 0x4b4038);
  caja(1.3, 1.42, 4.3, 4.45, 1.4, 1.55, 'metal', 0xd8d4cc);

  // ---------- right side ----------
  ventana('der', 2.2, 3.3, 1.0, 2.1, 16.5, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('der', 4.6, 5.7, 1.0, 2.1, 16.5, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('der', 2.4, 3.6, 3.6, 4.7, 16.5, {vidrio: VID, marco: NEGRO, nx: 2});
  // kitchen extraction duct
  caja(16.48, 16.82, 2.6, 6.7, 6.1, 6.5, 'metal', 0x9a9c9c);
  for (let i = 0; i < 4; i++)
    caja(16.47, 16.85, 3.2 + i * 0.95, 3.27 + i * 0.95, 6.07, 6.53, 'metal', 0x6d7070);
  caja(16.42, 16.86, 6.7, 6.8, 6.02, 6.58, 'metal', 0x6d7070);

  // ---------- back ----------
  rejilla(1.8, 14.9, 3.1, 4.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 12.25, {vidrio: VID, marco: NEGRO, nx: 2});
  }, {margenX: 0.65, margenY: 0});
  caja(6.8, 7.8, 0, 2.2, 12.2, 12.32, 'metal', 0x40302c);
  ventana('fondo', 2.6, 4.2, 1.0, 2.1, 12.25, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('fondo', 10.4, 12.0, 1.0, 2.1, 12.25, {vidrio: VID, marco: NEGRO, nx: 2});

  // ---------- roofs, parapets and equipment ----------
  techo(1.6, 4.5, 1.6, 6.8, 6.32, 'concreto', GRIS);
  techo(4.7, 7.2, 1.65, 7.0, 5.62, 'concreto', GRIS);
  techo(7.2, 16.5, 1.65, 7.0, 5.92, 'concreto', GRIS);
  techo(1.4, 16.4, 7.0, 9.7, 5.22, 'concreto', GRIS);
  techo(1.4, 15.3, 9.7, 12.25, 5.22, 'concreto', GRIS);
  caja(16.3, 16.5, 5.9, 6.3, 1.65, 7.0, 'liso', ROJO);
  caja(7.2, 16.3, 5.9, 6.3, 6.8, 7.0, 'liso', ROJO);
  caja(7.2, 7.4, 5.6, 6.3, 1.65, 6.8, 'liso', ROJO);
  caja(1.4, 15.3, 5.2, 5.5, 12.05, 12.25, 'liso', ROJO2);
  caja(1.4, 1.6, 5.2, 5.5, 7.0, 12.05, 'liso', ROJO2);
  caja(15.1, 15.3, 5.2, 5.5, 9.7, 12.05, 'liso', ROJO2);
  caja(16.2, 16.4, 5.2, 5.5, 7.0, 9.7, 'liso', ROJO2);
  caja(15.3, 16.2, 5.2, 5.5, 9.5, 9.7, 'liso', ROJO2);
  caja(11.5, 13.0, 5.2, 6.1, 8.2, 9.4, 'metal', 0xa7a8a5);
  caja(5.0, 6.6, 5.2, 5.6, 8.4, 10.0, 'metal', 0x8f9496);
  techo(5.1, 6.5, 8.5, 9.9, 5.63, 'vidrio', 0x7e9298);
}
