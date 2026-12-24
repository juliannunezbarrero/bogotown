export const medidas = { ancho: 16.7, fondo: 10.1, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.7, D = 10.1;
  const NEGRO = 0x1d1e21, NEGRO2 = 0x2a2b2f, BLANCO = 0xe4e5e2, GRIS = 0x8b8f90;
  const VERDE = 0x23402f, VERDE2 = 0x2c3b33, MORADO = 0x67408f, VID = 0x5d6b70;

  // Gravel base joining the pavilion and its street enclosure
  caja(0, W, 0, 0.06, 0, D, 'concreto', 0x9b8e7a);

  // ---------- Long black canopy ----------
  const cz0 = 2.7, cz1 = 10.0, yb = 2.95, yt = 4.4;
  caja(0.1, W - 0.1, yb, yb + 0.2, cz0 + 0.1, cz1 - 0.1, 'metal', 0x35373a);
  caja(0, W, yb, yt, cz0, cz0 + 0.18, 'liso', NEGRO);
  caja(0, W, yb, yt, cz1 - 0.18, cz1, 'liso', NEGRO);
  caja(0, 0.18, yb, yt, cz0 + 0.18, cz1 - 0.18, 'liso', NEGRO);
  caja(W - 0.18, W, yb, yt, cz0 + 0.18, cz1 - 0.18, 'liso', NEGRO);
  // Low-pitch metal roof behind the parapet
  inclinado(0.18, W - 0.18, 4.15, cz0 + 0.18, 3.75, cz1 - 0.18, 'metal', 0x74797b);
  for (let i = 1; i < 16; i++) {
    const x = 0.18 + i * (W - 0.36) / 16;
    cuad([x, 4.15, cz0 + 0.18], [x, 4.22, cz0 + 0.18], [x, 3.82, cz1 - 0.18], [x, 3.75, cz1 - 0.18], 'metal', 0x5f6466);
  }
  // Fascia edge trims and panel seams
  caja(0, W, yt - 0.06, yt, cz0 - 0.04, cz0, 'metal', NEGRO2);
  caja(0, W, yb, yb + 0.07, cz0 - 0.04, cz0, 'metal', NEGRO2);
  for (let i = 1; i < 12; i++) {
    const x = i * W / 12;
    caja(x - 0.015, x + 0.015, yb + 0.07, yt - 0.06, cz0 - 0.02, cz0, 'liso', 0x303136);
    caja(x - 0.015, x + 0.015, yb, yt, cz1, cz1 + 0.02, 'liso', 0x303136);
  }
  for (let i = 1; i < 5; i++) {
    const z = cz0 + i * (cz1 - cz0) / 5;
    pano('izq', z - 0.015, z + 0.015, yb, yt, 0, 'liso', 0x303136);
    caja(W - 0.19, W, yb - 0.02, yb, z - 0.015, z + 0.015, 'liso', 0x303136);
  }

  // Main POLARIS sign
  caja(5.85, 9.95, 3.2, 4.25, cz0 - 0.07, cz0, 'liso', MORADO);
  aviso('frente', 5.9, 9.9, 3.24, 4.21, cz0 - 0.09, 'POLARIS', {fondo: MORADO, tinta: 0xf2eff5});

  // Columns and roof beams
  const cols = [5.4, 11.0, 16.4];
  for (const x of cols) {
    for (const z of [3.0, 6.35, 9.7]) {
      caja(x - 0.09, x + 0.09, 0.06, yb, z - 0.09, z + 0.09, 'metal', 0x26282a);
      caja(x - 0.17, x + 0.17, 0.06, 0.1, z - 0.17, z + 0.17, 'metal', 0x3a3c3e);
    }
    caja(x - 0.07, x + 0.07, yb - 0.18, yb, 3.0, 9.7, 'metal', 0x303234);
  }
  for (const z of [3.0, 6.35, 9.7])
    caja(4.3, 16.4, yb - 0.14, yb, z - 0.05, z + 0.05, 'metal', 0x303234);

  // ---------- White glazed office on the left ----------
  const ox = 4.3, oz = 2.5, ob = 9.8;
  caja(0.1, ox, 0.06, yb, oz, ob, 'liso', BLANCO);
  caja(0.06, ox + 0.04, 0.06, 0.28, oz - 0.04, ob + 0.04, 'concreto', GRIS);
  // Thin white roof edge running past the office
  caja(0, 7.2, 2.72, 2.9, 1.7, 3.1, 'liso', 0xeceded);
  caja(0, 7.2, 2.66, 2.72, 1.75, 3.05, 'liso', 0x55585a);

  // Shopfront: fixed panes and sliding door, white pier at the right
  ventana('frente', 0.3, 1.65, 0.3, 2.5, oz, {vidrio: VID, marco: 0xf3f3f1, grosor: 0.08});
  ventana('frente', 1.7, 2.55, 0.1, 2.5, oz, {vidrio: 0x46545a, marco: 0x3c3f41, grosor: 0.06});
  ventana('frente', 2.6, 3.5, 0.3, 2.5, oz, {vidrio: VID, marco: 0xf3f3f1, grosor: 0.08});
  caja(2.42, 2.46, 0.95, 1.4, oz - 0.1, oz, 'metal', 0xc5c8c9);

  // Office side facing the covered display area
  ventana('der', 3.4, 5.2, 0.8, 2.4, ox, {vidrio: VID, marco: 0x2c2e30, nx: 2});
  ventana('der', 5.6, 6.6, 0.1, 2.4, ox, {vidrio: 0x46545a, marco: 0xb3262a, grosor: 0.1});
  ventana('der', 7.0, 9.2, 0.8, 2.4, ox, {vidrio: VID, marco: 0x2c2e30, nx: 3});
  // Left side and rear
  ventana('izq', 3.4, 5.4, 1.0, 2.3, 0.1, {vidrio: VID, marco: 0xf3f3f1, nx: 2});
  ventana('izq', 6.6, 8.6, 1.0, 2.3, 0.1, {vidrio: VID, marco: 0xf3f3f1, nx: 2});
  ventana('fondo', 0.7, 2.0, 1.2, 2.3, ob, {vidrio: VID, marco: 0xf3f3f1, nx: 2});
  caja(2.8, 3.7, 0.06, 2.3, ob, ob + 0.05, 'metal', 0x6d7173);

  // Blue secondary sign on the first column
  caja(5.1, 5.7, 1.85, 2.35, 2.86, 2.91, 'liso', 0x2674ad);
  aviso('frente', 5.12, 5.68, 1.87, 2.33, 2.84, 'POLARIS', {fondo: 0x2674ad, tinta: 0xffffff});

  // Red KTM board in front of the office
  caja(0.45, 0.51, 0.06, 1.0, 1.3, 1.36, 'metal', 0x333333);
  caja(2.19, 2.25, 0.06, 1.0, 1.3, 1.36, 'metal', 0x333333);
  caja(0.3, 2.4, 0.25, 1.1, 1.24, 1.3, 'liso', 0xc9473f);
  aviso('frente', 0.33, 2.37, 0.28, 1.07, 1.22, 'KTM', {fondo: 0xc9473f, tinta: 0x2a1c1c});

  // ---------- Green street enclosure ----------
  const fz = 0.12;
  const barra = (xa, ya, za, xb, yB, zb, r, color) => {
    cuad([xa - r, ya, za - r], [xa + r, ya, za - r], [xb + r, yB, zb - r], [xb - r, yB, zb - r], 'metal', color);
    cuad([xa - r, ya, za + r], [xa + r, ya, za + r], [xb + r, yB, zb + r], [xb - r, yB, zb + r], 'metal', color);
    cuad([xa - r, ya, za - r], [xa - r, ya, za + r], [xb - r, yB, zb + r], [xb - r, yB, zb - r], 'metal', color);
    cuad([xa + r, ya, za - r], [xa + r, ya, za + r], [xb + r, yB, zb + r], [xb + r, yB, zb - r], 'metal', color);
  };
  // Tall posts
  for (const x of [0.1, 3.1, 10.5, 16.6])
    caja(x - 0.07, x + 0.07, 0, 4.3, fz - 0.07, fz + 0.07, 'metal', VERDE);
  // Intermediate posts
  for (const x of [1.6, 5.6, 8.2, 13.3])
    caja(x - 0.04, x + 0.04, 0, 2.05, fz - 0.04, fz + 0.04, 'metal', VERDE2);
  // Welded mesh
  for (let i = 1; i < 76; i++) {
    const x = 0.1 + i * 16.5 / 76;
    caja(x - 0.006, x + 0.006, 0.06, 1.95, fz - 0.006, fz + 0.006, 'metal', VERDE2);
  }
  for (let j = 0; j < 8; j++) {
    const y = 0.2 + j * 0.25;
    caja(0.1, 16.6, y - 0.007, y + 0.007, fz - 0.008, fz + 0.008, 'metal', VERDE2);
  }
  // High frame on the left bay
  caja(0.1, 3.1, 4.2, 4.28, fz - 0.04, fz + 0.04, 'metal', 0xb9bdbb);
  caja(0.1, 3.1, 2.72, 2.79, fz - 0.03, fz + 0.03, 'metal', 0xc9cccb);
  for (const x of [0.85, 1.6, 2.35])
    caja(x - 0.02, x + 0.02, 1.95, 4.2, fz - 0.02, fz + 0.02, 'metal', NEGRO2);
  // Diagonal braces, folded arms and the raised leaning arm
  barra(3.1, 4.15, fz, 4.5, 0.03, 1.1, 0.035, VERDE2);
  barra(3.1, 4.25, fz, 2.2, 3.2, fz, 0.05, 0x87918a);
  barra(16.55, 4.25, fz, 15.9, 2.5, fz, 0.05, 0x87918a);
  barra(10.5, 4.25, fz, 9.65, 6.75, fz, 0.045, VERDE2);
  caja(10.38, 10.62, 4.22, 4.32, fz - 0.1, fz + 0.1, 'metal', VERDE2);
}
