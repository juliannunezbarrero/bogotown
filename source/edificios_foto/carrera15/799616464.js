export const medidas = { ancho: 13.3, fondo: 31.2, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.3, B = 31.05, H = 6.5;
  const pared = 0xa9694f, paredOsc = 0x945a45, lado = 0xb98068;
  const oscuro = 0x1c1b1c, marco = 0x2b2927, vid = 0x39424a, blanco = 0xe4e2dc;

  // ---------- main volumes ----------
  caja(0, W, 0, 3.0, 1.6, B, 'liso', lado);
  caja(0, W, 3.0, 6.1, 0.4, B, 'liso', lado);
  // parapets
  caja(0, 0.2, 6.1, H, 0.4, B, 'liso', lado);
  caja(W - 0.2, W, 6.1, H, 0.4, B, 'liso', lado);
  caja(0.2, W - 0.2, 6.1, H, B - 0.2, B, 'liso', lado);
  techo(0.2, W - 0.2, 0.4, B - 0.2, 6.12, 'concreto', 0x8b8782);

  // ---------- front frame: top band, piers, mid band ----------
  caja(0, W, 5.48, H, 0, 0.4, 'liso', pared);
  caja(0, W, 6.5, 6.55, 0, 0.42, 'liso', paredOsc);
  caja(0, 0.55, 0, 5.48, 0, 0.4, 'liso', pared);
  caja(3.72, 4.05, 0, 5.48, 0, 0.4, 'liso', pared);
  caja(7.05, 7.4, 0, 5.48, 0, 0.4, 'liso', pared);
  caja(10.8, W, 3.0, 5.48, 0, 0.4, 'liso', pared);
  caja(11.95, W, 0, 3.0, 0, 1.6, 'liso', pared);
  caja(0.55, 3.72, 2.8, 3.78, 0.02, 0.4, 'liso', pared);
  caja(4.05, 7.05, 2.8, 3.78, 0.02, 0.4, 'liso', pared);
  caja(7.4, 10.8, 2.8, 3.78, 0.02, 0.4, 'liso', pared);
  caja(10.8, 11.95, 2.8, 3.0, 0.02, 0.4, 'liso', pared);
  // walls between the recessed shops
  caja(0, 4.05, 0, 3.0, 0.4, 1.6, 'liso', paredOsc);
  caja(7.05, 7.4, 0, 3.0, 0.4, 1.6, 'liso', paredOsc);

  // ---------- upper floor, bay 1 ----------
  ventana('frente', 0.55, 2.55, 3.78, 5.48, 0.37, {vidrio: vid, marco, nx: 2});
  ventana('frente', 2.55, 3.72, 3.78, 5.48, 0.37, {vidrio: 0x4a5358, marco, nx: 2, ny: 2});
  aviso('frente', 1.4, 2.1, 4.75, 5.08, 0.28, 'SE ARRIENDA', {fondo: 0xc9713a, tinta: 0xf5ead8});

  // ---------- upper floor, bay 2 (Lovely Spa poster) ----------
  ventana('frente', 6.05, 7.05, 3.78, 5.48, 0.37, {vidrio: vid, marco, nx: 2});
  caja(4.05, 6.03, 3.8, 5.46, 0.2, 0.4, 'liso', 0xeed9d5);
  aviso('frente', 4.6, 5.95, 4.6, 5.1, 0.18, 'LOVELY Spa', {fondo: 0xeed9d5, tinta: 0x8d5a55});
  aviso('frente', 4.75, 5.95, 3.95, 4.3, 0.18, 'Uñas · Spa', {fondo: 0xeed9d5, tinta: 0xb5475a});
  // floral corners
  const flores = [[4.1, 5.0, 0.4], [4.1, 4.55, 0.3], [4.1, 3.85, 0.45], [4.42, 5.15, 0.25], [4.42, 3.85, 0.22]];
  for (let i = 0; i < flores.length; i++) {
    const f = flores[i];
    pano('frente', f[0], f[0] + f[2] * 0.7, f[1], f[1] + f[2], 0.17, 'liso', i % 2 ? 0xc97f86 : 0xdba0a0);
  }
  caja(6.1, 6.55, 3.85, 5.2, 0.22, 0.4, 'liso', 0xeee6df);
  pano('frente', 6.17, 6.48, 4.6, 5.1, 0.2, 'liso', 0xc98d78);
  pano('frente', 6.17, 6.48, 3.95, 4.45, 0.2, 'liso', 0xd6aca0);

  // ---------- upper floor, bay 3 ----------
  ventana('frente', 7.4, 8.45, 3.78, 5.48, 0.37, {vidrio: 0x4a5358, marco, nx: 2, ny: 1});
  ventana('frente', 8.45, 10.8, 3.78, 5.48, 0.37, {vidrio: vid, marco, nx: 2});

  // ---------- signs ----------
  caja(0.62, 3.6, 2.82, 3.5, -0.1, 0.05, 'metal', 0xd2d2ce);
  aviso('frente', 0.7, 3.52, 2.89, 3.43, -0.12, 'BARBER SHOP', {fondo: 0x17181a, tinta: 0xf0f0ee});
  caja(4.1, 7.02, 2.95, 3.76, -0.14, 0.05, 'metal', 0xc7b04a);
  aviso('frente', 4.14, 6.35, 3.2, 3.72, -0.16, 'El Imperio', {fondo: 0x20307c, tinta: 0xf3cf3a});
  aviso('frente', 4.14, 6.98, 2.99, 3.2, -0.16, 'CRA 15', {fondo: 0x20307c, tinta: 0xf2f2f2});
  pano('frente', 6.35, 6.98, 3.2, 3.72, -0.16, 'liso', 0x20307c);
  // padlock / key emblem
  pano('frente', 6.45, 6.88, 3.27, 3.5, -0.17, 'liso', 0xf0bd2c);
  pano('frente', 6.52, 6.58, 3.5, 3.66, -0.17, 'liso', 0xf0bd2c);
  pano('frente', 6.75, 6.81, 3.5, 3.66, -0.17, 'liso', 0xf0bd2c);
  pano('frente', 6.52, 6.81, 3.62, 3.68, -0.175, 'liso', 0xf0bd2c);
  caja(7.42, 11.05, 2.9, 3.85, -0.14, 0.05, 'liso', 0x2a2020);
  aviso('frente', 8.3, 10.2, 3.4, 3.82, -0.16, 'Parrilla', {fondo: 0x2a2020, tinta: 0xe98a94});
  aviso('frente', 8.05, 10.4, 2.95, 3.4, -0.16, 'El Total Santandereano', {fondo: 0x2a2020, tinta: 0xf3e6e0});
  pano('frente', 7.46, 8.0, 2.95, 3.8, -0.16, 'liso', 0x5f7038);
  pano('frente', 7.55, 7.9, 3.05, 3.4, -0.17, 'liso', 0xa8482f);
  pano('frente', 10.45, 11.0, 2.95, 3.8, -0.16, 'liso', 0x8a4a2c);
  pano('frente', 10.55, 10.9, 3.1, 3.5, -0.17, 'liso', 0xd19a4e);

  // ---------- ground floor, bay 1: grille and frosted panel ----------
  caja(0.55, 3.72, 0, 0.3, 0.12, 0.4, 'liso', paredOsc);
  ventana('frente', 0.55, 2.35, 0.3, 2.8, 0.37, {vidrio: 0x4c555a, marco: 0x55585a, nx: 2});
  for (let i = 0; i <= 12; i++) {
    const x = 0.58 + i * 0.143;
    caja(x, x + 0.03, 0.3, 2.35, 0.2, 0.23, 'metal', blanco);
  }
  const alturas = [0.32, 1.25, 1.75, 2.3];
  for (const y of alturas) caja(0.55, 2.35, y, y + 0.04, 0.19, 0.38, 'metal', blanco);
  for (let i = 0; i < 6; i++) {
    const x = 0.6 + i * 0.286;
    cuad([x, 1.29, 0.185], [x + 0.03, 1.29, 0.185], [x + 0.173, 1.75, 0.185], [x + 0.143, 1.75, 0.185], 'metal', blanco);
    cuad([x + 0.256, 1.29, 0.185], [x + 0.286, 1.29, 0.185], [x + 0.173, 1.75, 0.185], [x + 0.143, 1.75, 0.185], 'metal', blanco);
  }
  ventana('frente', 2.4, 3.72, 0.05, 2.8, 0.1, {vidrio: 0x858d8e, marco: 0x60656a});
  caja(2.4, 3.72, 0, 2.8, 0.11, 0.4, 'liso', 0x70777a);
  // round emblem
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8, b = (i + 1) * Math.PI / 8, cx = 3.06, cy = 1.8;
    const p = (r, t) => [cx + r * Math.cos(t), cy + r * Math.sin(t), 0.07];
    cuad(p(0.32, a), p(0.39, a), p(0.39, b), p(0.32, b), 'liso', 0x3c4245);
  }
  pano('frente', 2.92, 3.2, 1.65, 1.95, 0.07, 'liso', 0x4a5052);

  // ---------- ground floor, bay 2: hardware shop ----------
  ventana('frente', 4.05, 7.05, 0, 3.0, 1.56, {vidrio: 0x24282b, marco: oscuro, nx: 3});
  techo(4.05, 7.05, 0.02, 1.6, 0.03, 'concreto', 0x8a7466);
  caja(4.05, 4.17, 0, 2.8, 0.08, 0.3, 'metal', 0xd8a62c);
  caja(6.93, 7.05, 0, 2.8, 0.08, 0.3, 'metal', 0xd8a62c);
  caja(4.17, 6.93, 2.5, 2.8, 0.08, 0.35, 'metal', 0xd8a62c);
  // shelves with goods on both sides of the entrance
  const cols = [0xb8322b, 0xd9b13a, 0x3c6b48, 0xc9c5ba, 0x35609a, 0xc7692e];
  for (let s = 0; s < 2; s++) {
    const x0 = s ? 6.2 : 4.17, x1 = s ? 6.93 : 4.75;
    caja(x0, x1, 0, 2.3, 0.75, 1.6, 'liso', 0x4b4138);
    rejilla(x0, x1, 0.1, 2.25, 3, 6, (a0, a1, y0, y1, i, j) => {
      caja(a0, a1, y0, y1, 0.62, 0.76, 'liso', cols[(i * 2 + j * 5 + s) % 6]);
    }, {margenX: 0.025, margenY: 0.05});
  }
  caja(5.0, 6.0, 0, 0.95, 1.2, 1.6, 'liso', 0x9b9184);

  // ---------- ground floor, bay 3: grill restaurant ----------
  ventana('frente', 7.4, 11.95, 0, 3.0, 1.56, {vidrio: 0x1d1e20, marco: oscuro, nx: 4});
  techo(7.4, 11.95, 0.02, 1.6, 0.03, 'concreto', 0x7d6458);
  caja(7.4, 7.5, 0, 2.8, 0.1, 0.35, 'metal', 0x2c2a2a);
  caja(7.5, 11.95, 2.68, 2.8, 0.1, 0.35, 'metal', 0x2c2a2a);
  caja(7.5, 8.25, 0, 2.2, 1.3, 1.6, 'liso', 0x4a2520);
  // red menu panel
  caja(10.78, 11.12, 0.25, 2.68, 0.12, 0.2, 'liso', 0xa52a2c);
  caja(10.78, 11.12, 0, 0.25, 0.12, 0.2, 'metal', oscuro);
  aviso('frente', 10.8, 11.1, 2.15, 2.45, 0.1, 'MENU', {fondo: 0xa52a2c, tinta: 0xffffff});
  for (let i = 0; i < 5; i++) pano('frente', 10.84, 11.06, 0.45 + i * 0.32, 0.62 + i * 0.32, 0.1, 'liso', i % 2 ? 0xe0c69a : 0x2b1c1b);
  // folded blue-black gate
  ventana('frente', 11.15, 11.95, 0.05, 2.68, 0.3, {vidrio: 0x26344f, marco: 0x1c2436, nx: 3, ny: 4});
  caja(11.15, 11.95, 0, 0.85, 0.24, 0.34, 'metal', 0x202a40);

  // ---------- arched louvred side door ----------
  const dx0 = 12.2, dx1 = 13.0;
  pano('frente', dx0, dx1, 0.05, 2.3, -0.01, 'liso', 0x7f4635);
  for (let i = 0; i < 20; i++) {
    const y = 0.1 + i * 0.11;
    caja(dx0 + 0.05, dx1 - 0.05, y, y + 0.055, -0.045, 0, 'liso', 0xa0604a);
  }
  caja(dx0 - 0.04, dx0 + 0.04, 0, 2.3, -0.05, 0, 'liso', paredOsc);
  caja(dx1 - 0.04, dx1 + 0.04, 0, 2.3, -0.05, 0, 'liso', paredOsc);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 8, b = (i + 1) * Math.PI / 8, cx = 12.6;
    const q = (r, t) => [cx + r * Math.cos(t), 2.3 + r * 0.6 * Math.sin(t), -0.02];
    cuad([cx, 2.3, -0.02], q(0.4, a), q(0.4, b), [cx, 2.3, -0.02], 'liso', 0x8d503d);
    cuad(q(0.37, a), q(0.44, a), q(0.44, b), q(0.37, b), 'liso', paredOsc);
  }
  aviso('frente', 12.4, 12.8, 2.68, 2.84, -0.03, '95-07', {fondo: pared, tinta: 0x2a211e});

  // small ventilation grille and wall lamps
  pano('frente', 0.12, 0.45, 0.2, 0.55, -0.01, 'metal', 0x3a2e29);
  for (let i = 0; i < 3; i++) caja(0.12, 0.45, 0.26 + i * 0.1, 0.29 + i * 0.1, -0.03, 0, 'liso', pared);
  caja(0.2, 0.36, 2.95, 3.08, -0.25, 0, 'metal', blanco);
  caja(3.8, 3.96, 2.55, 2.7, -0.25, 0, 'metal', blanco);

  // ---------- roof: low dark skylight, tank housing, mast ----------
  caja(3.9, 8.6, 6.1, 7.3, 4, 10, 'metal', 0x4a4e52);
  ventana('frente', 4.0, 8.5, 6.6, 7.25, 3.99, {vidrio: 0x56626a, marco: 0x33373a, nx: 6});
  inclinado(3.9, 8.6, 7.31, 4, 7.55, 7, 'vidrio', 0x5c6870);
  inclinado(3.9, 8.6, 7.55, 7, 7.31, 10, 'vidrio', 0x5c6870);
  caja(6.4, 7.6, 6.1, 8.02, 4.3, 5.6, 'metal', 0x3f464d);
  caja(6.35, 7.65, 8.02, 8.1, 4.25, 5.65, 'metal', 0x2f353a);
  caja(7.2, 7.24, 6.5, 8.0, 0.2, 0.24, 'metal', 0x8b8d8e);
  caja(2.5, 10.8, 6.1, 6.7, 15, 24, 'metal', 0x858780);
  inclinado(2.4, 10.9, 6.71, 14.9, 7.3, 19.5, 'metal', 0x92948d);
  inclinado(2.4, 10.9, 7.3, 19.5, 6.71, 24.1, 'metal', 0x92948d);
  for (const x of [2.5, 10.8]) cuad([x, 6.7, 15], [x, 7.28, 19.5], [x, 6.7, 24], [x, 6.7, 19.5], 'metal', 0x858780);

  // ---------- back facade (inferred) ----------
  rejilla(0.6, W - 0.6, 3.9, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B + 0.01, {vidrio: vid, marco, nx: 2});
  }, {margenX: 0.4, margenY: 0});
  ventana('fondo', 1.2, 3.2, 1.0, 2.5, B + 0.01, {vidrio: vid, marco, nx: 2});
  ventana('fondo', 10.1, 12.1, 1.0, 2.5, B + 0.01, {vidrio: vid, marco, nx: 2});
  pano('fondo', 6.1, 7.2, 0, 2.3, B + 0.02, 'metal', 0x4b4744);
}
