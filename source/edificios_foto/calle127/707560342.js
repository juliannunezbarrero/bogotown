export const medidas = { ancho: 13.1, fondo: 20.8, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.1, D = 20.8;
  const BLANCO = 0xe2e2dc, MURO = 0xcfcfc8, GRIS = 0x8d9090, OSCURO = 0x2b2e30;
  const NARANJA = 0xe8792b, VERDE = 0x7f9f88, TEAL = 0x2f8f83;

  // ---------- main volumes ----------
  caja(0, W, 0, 3.1, 3, D, 'concreto', MURO);          // recessed ground floor
  caja(0, W, 3.1, 7.2, 0, D, 'liso', BLANCO);          // upper storey
  caja(0, 0.28, 0, 3.1, 0, 3, 'liso', BLANCO);         // side wall ends
  caja(W - 0.4, W, 0, 3.1, 0, 3, 'liso', BLANCO);
  techo(0.28, W - 0.4, 0, 3, 0.03, 'concreto', 0x8b8a85);

  // ---------- pitched metal roof ----------
  const zc = 10.4, ye = 7.32, yc = 8.66;
  inclinado(0, W, ye, 0, yc, zc, 'metal', 0xd3d6d6);
  inclinado(0, W, yc, zc, ye, D, 'metal', 0xd3d6d6);
  for (const x of [0, W]) {
    cuad([x, 7.1, 0], [x, 7.1, zc], [x, yc, zc], [x, ye, 0], 'liso', MURO);
    cuad([x, 7.1, zc], [x, 7.1, D], [x, ye, D], [x, yc, zc], 'liso', MURO);
  }
  pano('fondo', 0, W, 7.1, ye, D, 'liso', MURO);
  for (let i = 0; i < 26; i++) {
    const x = 0.2 + i * 0.5;
    inclinado(x, x + 0.07, ye + 0.025, 0, yc + 0.025, zc, 'metal', 0xa9adae);
    inclinado(x, x + 0.07, yc + 0.025, zc, ye + 0.025, D, 'metal', 0xa9adae);
  }
  caja(0, W, yc - 0.06, yc + 0.07, zc - 0.18, zc + 0.18, 'metal', 0xc2c6c7);

  // ---------- top fascia and gutter ----------
  caja(0, W, 6.45, 7.3, -0.16, 0.1, 'liso', 0xe6e6e0);
  caja(0, W, 7.24, 7.4, -0.3, 0.08, 'metal', 0xb9bdbd);
  caja(0, W, 6.4, 6.47, -0.2, 0, 'liso', 0xb5b6b1);

  // PILATES REFORMER sign
  caja(0.75, 6.5, 6.5, 7.22, -0.24, -0.16, 'liso', 0xdfe3de);
  aviso('frente', 0.8, 3.7, 6.53, 7.2, -0.255, 'PILATES', {fondo: 0xdfe3de, tinta: 0x25302f});
  aviso('frente', 3.75, 6.45, 6.53, 7.2, -0.255, 'REFORMER', {fondo: 0xc3d8d1, tinta: TEAL});

  // ---------- upper windows ----------
  const y0 = 4.3, y1 = 6.35;
  const marco = 0xd9dad5;
  ventana('frente', 0.55, 3.3, y0, y1, 0, {vidrio: 0x6f8c7c, marco, grosor: 0.07, saliente: 0.1, nx: 2, ny: 1});
  ventana('frente', 3.5, 6.75, y0, y1, 0, {vidrio: 0x6f8c7c, marco, grosor: 0.07, saliente: 0.1, nx: 2, ny: 1});
  ventana('frente', 7.1, 9.2, y0, y1, 0, {vidrio: 0x4d5f58, marco, grosor: 0.07, saliente: 0.1});
  ventana('frente', 9.55, 12.45, y0, y1, 0, {vidrio: 0x3f4a50, marco, grosor: 0.07, saliente: 0.1, nx: 4, ny: 1});

  // green pilates vinyls behind the frames
  const vinilo = (a, b, c, d, col, p = 0.05) => caja(a, b, c, d, -p, 0, 'liso', col);
  vinilo(0.7, 1.85, 4.5, 6.15, VERDE);
  vinilo(2.02, 3.15, 4.5, 6.15, 0x8fae95);
  vinilo(3.68, 5.02, 4.5, 6.15, 0x8fae95);
  vinilo(5.22, 6.58, 4.5, 6.15, VERDE);
  // light brush figures on the vinyls
  const trazo = (a, b, c, d, g, col) =>
    cuad([a, b, -0.06], [c, d, -0.06], [c, d + g, -0.06], [a, b + g, -0.06], 'liso', col);
  trazo(0.85, 4.75, 1.3, 5.45, 0.12, 0xdfe9df);
  trazo(1.3, 5.45, 1.7, 5.0, 0.12, 0xdfe9df);
  trazo(2.15, 5.5, 2.6, 4.9, 0.14, 0x4f7560);
  trazo(2.6, 4.9, 3.05, 5.6, 0.14, 0x4f7560);
  trazo(5.35, 4.8, 5.9, 5.6, 0.13, 0x4f7560);
  trazo(5.9, 5.6, 6.45, 5.2, 0.13, 0xdfe9df);
  aviso('frente', 3.8, 4.95, 5.05, 5.6, -0.065, 'Pilates', {fondo: 0x8fae95, tinta: 0xf2f5ee});

  // portrait poster
  vinilo(7.25, 9.05, 4.47, 6.18, 0x74876a);
  vinilo(7.25, 7.95, 4.47, 6.18, 0x59664f, 0.058);
  cuad([8.05, 4.95, -0.066], [8.5, 4.75, -0.066], [8.8, 5.25, -0.066], [8.65, 5.9, -0.066], 'liso', 0xc99f86);
  cuad([8.05, 4.95, -0.066], [8.65, 5.9, -0.066], [8.2, 5.95, -0.066], [7.95, 5.5, -0.066], 'liso', 0xc99f86);
  cuad([7.85, 5.5, -0.072], [8.2, 5.85, -0.072], [8.75, 5.8, -0.072], [8.2, 6.12, -0.072], 'liso', 0x3a2a2c);
  cuad([8.25, 5.02, -0.072], [8.48, 4.98, -0.072], [8.5, 5.07, -0.072], [8.27, 5.11, -0.072], 'liso', 0x9b3550);

  // dresses on display
  const vestidos = [0xa52a3c, 0xc23b52, 0xe8dfe2, 0xd7a9bb, 0xeeeae6, 0x7b5a94, 0x5d6fa0];
  vestidos.forEach((c, i) => {
    const x = 9.88 + i * 0.375;
    cuad([x - 0.16, 4.45, -0.045], [x + 0.16, 4.45, -0.045], [x + 0.06, 5.25, -0.045], [x - 0.06, 5.25, -0.045], 'liso', c);
    cuad([x - 0.06, 5.25, -0.045], [x + 0.06, 5.25, -0.045], [x + 0.09, 5.62, -0.045], [x - 0.09, 5.62, -0.045], 'liso', c);
  });
  // sill
  caja(0.4, 12.6, 4.2, 4.29, -0.14, 0, 'liso', 0xbfc0ba);

  // ---------- MAXIAUTOS sign band ----------
  caja(0, W, 3.05, 4.15, -0.14, 0.1, 'liso', 0xe9e9e5);
  caja(0.75, 6.95, 3.16, 4.08, -0.24, -0.14, 'liso', 0xf0f0ec);
  aviso('frente', 0.8, 3.45, 3.2, 4.04, -0.255, 'MAXI', {fondo: 0xf0f0ec, tinta: NARANJA});
  aviso('frente', 3.45, 6.9, 3.2, 4.04, -0.255, 'AUTOS', {fondo: 0xf0f0ec, tinta: 0x24262b});
  caja(9.55, 13.0, 3.2, 4.02, -0.24, -0.14, 'liso', 0xf0f0ec);
  aviso('frente', 9.6, 11.05, 3.26, 3.96, -0.255, 'MAXI', {fondo: 0xf0f0ec, tinta: NARANJA});
  aviso('frente', 11.05, 12.95, 3.26, 3.96, -0.255, 'AUTOS', {fondo: 0xf0f0ec, tinta: 0x24262b});
  // orange and dark corner graphic between both signs
  vinilo(7.15, 7.75, 3.2, 4.02, NARANJA, 0.17);
  vinilo(7.75, 8.0, 3.2, 4.02, 0x33363a, 0.17);

  // ---------- ground floor: open car showroom ----------
  for (const x of [3.35, 6.9, 9.3]) {
    caja(x, x + 0.2, 0, 3.1, 0.05, 0.25, 'metal', 0xd4d5d1);
    caja(x - 0.06, x + 0.26, 0, 0.12, 0, 0.32, 'concreto', GRIS);
  }
  caja(0.28, 9.4, 2.75, 3.1, 2.8, 3, 'liso', OSCURO);
  ventana('frente', 0.4, 3.3, 0.12, 2.72, 3, {vidrio: 0x2d383d, marco: 0x5b6062, nx: 3, ny: 1});
  ventana('frente', 3.6, 6.85, 0.12, 2.72, 3, {vidrio: 0x2d383d, marco: 0x5b6062, nx: 3, ny: 1});
  // entrance doors
  ventana('frente', 7.15, 9.1, 0.05, 2.5, 3, {vidrio: 0x27343a, marco: 0xc9cbc8, nx: 2, ny: 1});
  caja(8.0, 8.05, 0.9, 1.4, 2.9, 3, 'metal', 0xdddddd);
  caja(8.2, 8.25, 0.9, 1.4, 2.9, 3, 'metal', 0xdddddd);

  // right bay: closed front with white grille
  caja(9.5, W - 0.4, 0, 3.1, 0.6, 3, 'liso', 0xd9dad5);
  ventana('frente', 9.65, 11.3, 0.3, 2.75, 0.6, {vidrio: 0x36444a, marco: 0xe3e4e0, nx: 4, ny: 5});
  ventana('frente', 11.45, 12.6, 0.05, 2.75, 0.6, {vidrio: 0x36444a, marco: 0xe3e4e0, nx: 3, ny: 5});

  // ---------- party walls: subtle structure ----------
  for (const z of [0, 5.1, 10.25, 15.4, 20.5]) {
    pano('izq', z, z + 0.3, 0, 7.1, -0.0, 'concreto', 0xb9b9b2);
    pano('der', z, z + 0.3, 0, 7.1, W, 'concreto', 0xb9b9b2);
  }

  // ---------- back ----------
  rejilla(0.6, W - 0.6, 4.4, 6.1, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, D, {vidrio: 0x46555b, marco: 0xc9cbc8, nx: 3, ny: 1});
  }, {margenX: 0.45, margenY: 0.1});
  ventana('fondo', 1.2, 3.8, 1.2, 2.5, D, {vidrio: 0x46555b, marco: 0xc9cbc8, nx: 3, ny: 1});
  ventana('fondo', 8.8, 11.6, 1.2, 2.5, D, {vidrio: 0x46555b, marco: 0xc9cbc8, nx: 3, ny: 1});
  pano('fondo', 5.8, 6.9, 0, 2.3, D, 'metal', 0x6d7375);
}
