export const medidas = { ancho: 6.3, fondo: 15.9, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.3, D = 15.9;
  const ROJO = 0xa52b2d, ROJO2 = 0xb23436, ROJOOSC = 0x7f2123;
  const NEGRO = 0x1b1d1f, GRIS = 0x8f9292, VID = 0x39434a;

  // ---- main body behind the facade strip ----
  caja(0, W, 0, 5.9, 0.7, D, 'liso', ROJO);
  // side and rear parapets
  caja(0, 0.15, 5.9, 6.65, 0.7, D, 'liso', ROJO);
  caja(W - 0.15, W, 5.9, 6.65, 0.7, D, 'liso', ROJO);
  caja(0.15, W - 0.15, 5.9, 6.45, D - 0.15, D, 'liso', ROJOOSC);
  // metal copings
  caja(0, 0.18, 6.65, 6.7, 0.7, D, 'metal', 0x8a3a3a);
  caja(W - 0.18, W, 6.65, 6.7, 0.7, D, 'metal', 0x8a3a3a);
  // sheet roof, falling to the back
  inclinado(0.15, W - 0.15, 6.5, 0.7, 5.98, D - 0.15, 'metal', 0x858a8b);
  for (let i = 1; i < 12; i++) {
    const x = 0.15 + i * 0.5;
    inclinado(x - 0.03, x + 0.03, 6.53, 0.7, 6.01, D - 0.15, 'metal', 0x6d7273);
  }
  // translucent roof sheets
  for (let i = 0; i < 3; i++) {
    const z0 = 3 + i * 4, z1 = z0 + 1.8;
    const h = z => 6.55 - (z - 0.7) * 0.52 / (D - 0.85);
    inclinado(1.7, 2.6, h(z0), z0, h(z1), z1, 'liso', 0xb9c0b8);
    inclinado(3.7, 4.6, h(z0), z0, h(z1), z1, 'liso', 0xb9c0b8);
  }

  // ---- front strip, with the entrance recess ----
  const dx0 = 0.4, dx1 = 2.95, dy = 2.75;
  caja(0, dx0, 0, dy, 0, 0.7, 'liso', ROJO);
  caja(dx1, W, 0, dy, 0, 0.7, 'liso', ROJO);
  caja(0, W, dy, 7.2, 0, 0.7, 'liso', ROJO);
  caja(0, W, 7.2, 7.25, 0, 0.7, 'metal', 0x8e3032);

  // ribbed red cladding around the upper window
  for (let i = 0; i <= 30; i++) {
    const x = 0.08 + i * (W - 0.2) / 30;
    caja(x, x + 0.06, 6.82, 7.18, -0.04, 0, 'liso', ROJO2);
  }
  for (let i = 0; i < 4; i++) {
    const a = 0.05 + i * 0.13, b = 5.84 + i * 0.12;
    caja(a, a + 0.06, 4.85, 6.82, -0.04, 0, 'liso', ROJO2);
    caja(b, b + 0.06, 4.85, 6.82, -0.04, 0, 'liso', ROJO2);
  }

  // ---- second storey: long dark strip window ----
  const vx0 = 0.6, vx1 = 5.75, vy0 = 5.0, vy1 = 6.75, vm = 6.2;
  ventana('frente', vx0, vx1, vy0, vm, 0, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.06, nx: 7, ny: 1});
  ventana('frente', vx0, vx1, vm, vy1, 0, {vidrio: 0x4a555c, marco: NEGRO, grosor: 0.06, saliente: 0.06, nx: 7, ny: 1});
  caja(vx0 - 0.05, vx1 + 0.05, 4.93, 5.0, -0.1, 0, 'liso', ROJOOSC);

  // ---- signs ----
  caja(0.35, 6.1, 3.98, 4.82, -0.2, 0, 'metal', 0x20302a);
  aviso('frente', 0.4, 6.05, 4.02, 4.78, -0.21, 'FIBRA DE VIDRIO', {fondo: 0x22352d, tinta: 0xf1f1ea});
  caja(0.4, 6.05, 3.25, 3.95, -0.1, 0, 'liso', 0x1c1c1f);
  aviso('frente', 0.5, 3.9, 3.58, 3.9, -0.11, 'TEJAS - TANQUES - RESINAS', {fondo: 0x1c1c1f, tinta: 0xd8d4d0});
  aviso('frente', 0.5, 3.9, 3.3, 3.56, -0.11, 'PRODUCTOS EN FIBRA DE VIDRIO', {fondo: 0x1c1c1f, tinta: 0xb98a90});
  // product pictures on the banner
  const fotos = [0xb9c7cc, 0x6fa3a8, 0xd9dcd8, 0x7f9a86, 0xc4cdd2, 0x5d8794, 0xe0e0da, 0x93a9a0];
  rejilla(4.05, 5.95, 3.3, 3.9, 4, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -0.115, 'liso', fotos[(i + j * 4) % 8]);
  }, {margenX: 0.04, margenY: 0.03});

  // ---- entrance: dark recess and barred gate ----
  pano('frente', dx0, dx1, 0, dy, 0.69, 'liso', 0x17181a);
  ventana('frente', 1.45, 2.85, 0.05, 2.6, 0.68, {vidrio: 0x23282b, marco: 0x3a3d3f, nx: 2, ny: 3});
  techo(dx0, dx1, 0, 0.7, 0.02, 'concreto', 0x77736d);
  // grey frame
  caja(dx0, dx0 + 0.07, 0, dy, -0.03, 0.1, 'metal', GRIS);
  caja(dx1 - 0.07, dx1, 0, dy, -0.03, 0.1, 'metal', GRIS);
  caja(dx0, dx1, dy - 0.08, dy, -0.03, 0.1, 'metal', GRIS);
  caja(1.35, 1.42, 0, dy, 0.02, 0.1, 'metal', GRIS);
  // right leaves closed, left bay open
  for (let i = 1; i < 12; i++) {
    const x = 1.42 + i * (dx1 - 0.07 - 1.42) / 12;
    caja(x - 0.012, x + 0.012, 0.03, dy - 0.08, 0.045, 0.07, 'metal', 0x55595b);
  }
  for (const y of [0.05, 0.6, 1.15, 1.7, 2.25]) {
    caja(1.42, dx1 - 0.07, y, y + 0.04, 0.035, 0.08, 'metal', 0x606466);
  }
  caja(2.12, 2.18, 0, dy - 0.08, 0.03, 0.09, 'metal', GRIS);
  caja(dx0, 1.38, 2.25, 2.3, 0.03, 0.09, 'metal', GRIS);
  for (let i = 1; i < 7; i++) {
    const x = dx0 + 0.07 + i * 0.125;
    caja(x - 0.012, x + 0.012, 2.3, dy - 0.08, 0.045, 0.07, 'metal', 0x55595b);
  }

  // solid red shopfront panel on the right: subtle joints and base
  for (const x of [4.05, 5.15]) {
    caja(x, x + 0.025, 0.2, 3.2, -0.012, 0, 'liso', ROJOOSC);
  }
  caja(dx1, W, 0, 0.18, -0.03, 0, 'concreto', 0x6e2a2a);
  caja(0, dx0, 0, 0.18, -0.03, 0, 'concreto', 0x6e2a2a);

  // ---- rear facade (inferred) ----
  ventana('fondo', 0.8, 2.6, 3.9, 5.1, D - 0.06, {vidrio: VID, marco: NEGRO, saliente: 0.05, nx: 3, ny: 1});
  ventana('fondo', 3.7, 5.5, 3.9, 5.1, D - 0.06, {vidrio: VID, marco: NEGRO, saliente: 0.05, nx: 3, ny: 1});
  // glass panes just proud of the rear wall, kept inside the lot tolerance
  pano('fondo', 0.87, 2.53, 3.97, 5.03, D, 'vidrio', VID);
  pano('fondo', 3.77, 5.43, 3.97, 5.03, D, 'vidrio', VID);
  pano('fondo', 2.6, 3.6, 0, 2.2, D, 'metal', 0x4a4e50);
}
