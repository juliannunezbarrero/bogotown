export const medidas = { ancho: 9.0, fondo: 15.5, alto: 8.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0, B = 15.0, F = -0.4, R = 1.0;
  const TAN = 0xb8a688, TAN2 = 0x9c8a6c, RIB = 0x84694c, CREMA = 0xcfc6b2, BLANCO = 0xe2e0d8;
  const PARED = 0xbdb5a4, LOSA = 0x77736a, OSCURO = 0x1d1f22, VID = 0x7f95a3, MARCO = 0xd6d4cb;

  // ---- main mass behind the front bays ----
  caja(0, W, 0, 8.35, R, B, 'concreto', PARED);

  // ---- ground floor: piers and lintel ----
  const pilares = [[0, 0.6], [4.6, 5.3], [7.7, 8.0], [8.8, W]];
  for (const [a, b] of pilares) {
    caja(a, b, 0, 2.6, 0, R, 'liso', TAN);
    for (let y = 0.3; y < 2.5; y += 0.2) caja(a, b, y, y + 0.03, -0.02, 0, 'liso', TAN2);
  }
  caja(0, W, 2.6, 3.0, 0, R, 'liso', TAN);
  for (let x = 0.2; x < W - 0.1; x += 0.16) caja(x, x + 0.08, 2.64, 2.98, -0.04, 0, 'liso', RIB);

  // left shop (open front, dark interior)
  ventana('frente', 0.6, 4.6, 0, 2.6, R - 0.02, {vidrio: 0x23282c, marco: 0x4a4a48, nx: 4, ny: 1});
  caja(0.6, 4.6, 2.38, 2.6, 0.1, 0.4, 'metal', 0x8b8b86);
  caja(0.6, 0.68, 0, 2.4, 0.05, 0.2, 'metal', 0xc9c7be);
  caja(4.52, 4.6, 0, 2.4, 0.05, 0.2, 'metal', 0xc9c7be);
  // vanity units
  caja(0.75, 1.45, 0, 0.95, 0.45, R, 'liso', 0x6f7274);
  caja(0.72, 1.48, 0.95, 1.05, 0.42, R, 'liso', BLANCO);
  caja(1.5, 1.95, 0, 0.5, 0.55, R, 'liso', BLANCO);
  // display racks with washbasins
  const estante = (a, b, z0, z1, alto, n) => {
    for (const x of [a, b - 0.04]) for (const z of [z0, z1 - 0.04])
      caja(x, x + 0.04, 0, alto, z, z + 0.04, 'metal', 0xc8c8c4);
    for (let i = 1; i <= n; i++) {
      const y = alto * i / n;
      caja(a, b, y - 0.04, y, z0, z1, 'liso', 0xa9a49a);
      caja(a + 0.08, b - 0.08, y, y + 0.14, z0 + 0.05, z1 - 0.05, 'liso', 0xf0efea);
    }
  };
  estante(2.15, 3.1, 0.5, 0.98, 1.2, 3);
  estante(3.55, 4.3, 0.15, 0.65, 1.5, 3);

  // right shop
  ventana('frente', 5.3, 7.7, 0, 2.6, R - 0.02, {vidrio: 0x262b2e, marco: 0x55534e, nx: 3, ny: 1});
  caja(5.3, 7.7, 2.38, 2.6, 0.1, 0.4, 'metal', 0x8b8b86);
  caja(5.75, 7.0, 0, 0.95, 0.5, 0.98, 'liso', 0xd4d2ca);
  caja(5.7, 7.05, 0.95, 1.02, 0.46, 0.98, 'liso', 0x8d8a82);
  for (let i = 0; i < 4; i++) caja(5.85 + i * 0.29, 6.03 + i * 0.29, 1.02, 1.28, 0.6, 0.85, 'liso', i % 2 ? 0xb9b3a6 : 0xeeeeea);

  // white entrance door to the upper floors
  caja(8.0, 8.8, 0, 2.6, 0.12, R, 'liso', 0xd9d8d2);
  caja(8.08, 8.72, 0.08, 1.1, 0.09, 0.12, 'metal', 0xc3c2bb);
  caja(8.08, 8.72, 1.2, 2.05, 0.09, 0.12, 'metal', 0xc3c2bb);
  ventana('frente', 8.05, 8.75, 2.12, 2.55, 0.12, {vidrio: 0x5b6970, marco: BLANCO, nx: 2});
  caja(8.63, 8.68, 1.0, 1.25, 0.04, 0.09, 'metal', 0x55524a);

  // ---- second floor ----
  caja(0, 5.05, 3.0, 6.0, F, R, 'liso', CREMA);
  caja(5.05, W, 3.0, 3.2, F, R, 'concreto', CREMA);
  caja(5.05, W, 3.2, 4.15, F, F + 0.15, 'liso', TAN);
  caja(5.05, W, 4.15, 4.21, F - 0.03, F + 0.18, 'liso', CREMA);
  for (let y = 3.78; y < 4.12; y += 0.12) caja(5.05, W, y, y + 0.03, F - 0.02, F, 'liso', TAN2);
  caja(8.82, W, 3.2, 6.0, F + 0.15, R, 'liso', CREMA);
  // long left window
  const vent2 = [[0.3, 0.75], [0.75, 2.5], [2.5, 2.88], [2.88, 4.75]];
  for (const [a, b] of vent2)
    ventana('frente', a, b, 4.22, 5.72, F, {vidrio: 0x87908f, marco: MARCO, grosor: 0.06});
  // white diamond security grille on the wide panes
  const reja = (a, b, n) => {
    const d = (b - a) / n, h = 1.36 / 3, z = F - 0.05, t = 0.02;
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) {
      const x0 = a + i * d, x1 = x0 + d - t, y0 = 4.29 + j * h, y1 = y0 + h;
      cuad([x0, y0, z], [x0 + t, y0, z], [x1 + t, y1, z], [x1, y1, z], 'liso', 0xe6e4dc);
      cuad([x1, y0, z], [x1 + t, y0, z], [x0 + t, y1, z], [x0, y1, z], 'liso', 0xe6e4dc);
    }
  };
  reja(0.81, 2.44, 7);
  reja(2.94, 4.69, 7);
  caja(0.25, 4.8, 5.74, 5.82, F - 0.08, F, 'liso', BLANCO);
  // recessed balcony: door and window
  caja(5.05, 8.82, 3.2, 6.0, R - 0.06, R, 'liso', TAN);
  caja(5.2, 5.92, 3.2, 5.2, R - 0.12, R - 0.06, 'liso', BLANCO);
  ventana('frente', 5.2, 5.92, 5.22, 5.7, R - 0.06, {vidrio: VID, marco: BLANCO});
  ventana('frente', 5.98, 6.85, 4.1, 5.7, R - 0.06, {vidrio: VID, marco: MARCO});
  ventana('frente', 6.85, 7.25, 4.1, 5.7, R - 0.06, {vidrio: VID, marco: MARCO});
  ventana('frente', 7.25, 8.5, 4.1, 5.7, R - 0.06, {vidrio: VID, marco: MARCO, nx: 2});

  // ---- third floor ----
  caja(0, W, 6.0, 6.5, F, R, 'liso', TAN);
  caja(0, W, 5.96, 6.06, F - 0.07, F, 'liso', CREMA);
  for (let x = 0.16; x < W - 0.1; x += 0.15) caja(x, x + 0.075, 6.08, 6.48, F - 0.05, F, 'liso', RIB);
  caja(0, 3.6, 6.5, 8.35, F, R, 'liso', TAN);
  caja(5.25, W, 6.5, 8.35, F, R, 'liso', TAN);
  caja(3.6, 5.25, 8.15, 8.35, F, R, 'liso', TAN);
  // horizontal cladding joints
  for (let y = 6.6; y < 8.3; y += 0.14) {
    const libre = y < 6.93 || y > 8.22;
    const tramos = libre ? [[0.16, 3.6], [5.25, W]] : [[0.16, 0.53], [3.07, 3.6], [7.9, W]];
    for (const [a, b] of tramos) caja(a, b, y, y + 0.03, F - 0.02, F, 'liso', TAN2);
  }
  for (const [a, b] of [[0.55, 1.65], [1.65, 2.02], [2.02, 3.05], [5.3, 6.35], [6.35, 6.77], [6.77, 7.88]])
    ventana('frente', a, b, 7.0, 8.2, F, {vidrio: VID, marco: MARCO, grosor: 0.05});
  caja(0.5, 3.1, 6.94, 7.0, F - 0.08, F, 'liso', CREMA);
  caja(5.26, 7.93, 6.94, 7.0, F - 0.08, F, 'liso', CREMA);
  // small recessed balcony
  caja(3.6, 5.25, 6.5, 8.15, R - 0.06, R, 'liso', 0xc6b798);
  for (let y = 6.65; y < 8.1; y += 0.16) caja(4.5, 5.25, y, y + 0.03, R - 0.08, R - 0.06, 'liso', TAN2);
  caja(3.7, 4.42, 6.5, 8.05, R - 0.11, R - 0.06, 'liso', BLANCO);
  ventana('frente', 3.78, 4.34, 7.2, 7.98, R - 0.11, {vidrio: VID, marco: BLANCO, grosor: 0.05});
  baranda('frente', 3.6, 5.25, 6.5, F + 0.05, {alto: 0.8, color: 0xdeddd6, cada: 0.12});
  caja(3.6, 5.25, 6.85, 6.89, F + 0.03, F + 0.07, 'metal', 0xdeddd6);

  // ---- signs ----
  caja(0.2, 4.6, 3.0, 4.2, F - 0.12, F, 'liso', 0x8c6f77);
  aviso('frente', 0.22, 4.58, 3.36, 4.18, F - 0.13, 'INKORPORAR', {fondo: 0xa8878e, tinta: 0xe8dadd});
  aviso('frente', 0.22, 4.58, 3.02, 3.35, F - 0.13, 'LAVAMANOS - GRIFERÍAS - SANITARIOS - ACCESORIOS', {fondo: 0x3a3437, tinta: 0xf0eeee});
  caja(5.5, 8.2, 3.03, 3.73, F - 0.08, F, 'liso', 0xd8cfa8);
  caja(5.6, 6.35, 3.2, 3.55, F - 0.1, F - 0.08, 'liso', 0xb39b4e);
  caja(6.5, 8.05, 3.42, 3.6, F - 0.1, F - 0.08, 'liso', 0x5d5a48);
  caja(6.5, 7.8, 3.18, 3.27, F - 0.1, F - 0.08, 'liso', 0x8b8460);

  // ---- downpipe on the left edge ----
  caja(0.03, 0.13, 2.95, 8.35, F - 0.1, F, 'metal', 0xd2d0c8);
  caja(0.03, 0.13, 2.85, 2.95, F - 0.1, 0, 'metal', 0xd2d0c8);
  caja(0.03, 0.13, 0, 2.85, -0.1, 0, 'metal', 0xd2d0c8);

  // ---- roof ----
  caja(0, W, 8.35, 8.6, F - 0.2, R, 'concreto', LOSA);
  caja(0, W, 8.6, 8.65, F - 0.2, F - 0.05, 'metal', 0x5f5d57);
  caja(0, 0.15, 8.35, 8.6, R, B, 'concreto', PARED);
  caja(W - 0.15, W, 8.35, 8.6, R, B, 'concreto', PARED);
  caja(0.15, W - 0.15, 8.35, 8.6, B - 0.15, B, 'concreto', PARED);
  techo(0.15, W - 0.15, R, B - 0.15, 8.37, 'concreto', 0x85817a);
  for (let z = 2; z < B - 0.5; z += 1.5) caja(0.15, W - 0.15, 8.37, 8.41, z, z + 0.06, 'metal', 0x74716b);
  caja(3.6, 5.4, 8.35, 8.56, 7.2, 9.0, 'metal', 0x9a9a95);
  techo(3.7, 5.3, 7.3, 8.9, 8.58, 'vidrio', 0x8fa3ab);

  // ---- back (inferred) ----
  for (const y of [3.0, 6.0]) caja(0, W, y, y + 0.15, B, B + 0.06, 'concreto', 0xa39c8d);
  for (const y of [4.1, 6.95])
    for (const [a, b] of [[0.9, 3.0], [3.9, 5.1], [6.0, 8.1]])
      ventana('fondo', a, b, y, y + 1.25, B, {vidrio: 0x6d7f89, marco: MARCO, nx: b - a > 1.5 ? 3 : 2});
  ventana('fondo', 5.2, 8.1, 1.0, 2.4, B, {vidrio: 0x6d7f89, marco: MARCO, nx: 4});
  caja(1.4, 2.4, 0, 2.2, B, B + 0.05, 'metal', 0x8c8a83);
}
