export const medidas = { ancho: 11.3, fondo: 33.8, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.3, D = 33.8;
  const BL = 0xe4e6e8, BL2 = 0xd6d9dc, GR = 0xa9acae, ROJO = 0xdf2a25, OSC = 0x22282b, VID = 0x2c363a;

  // ---------- main volumes ----------
  caja(0, W, 0, 2.85, 1.5, D, 'liso', BL2);          // ground floor, set back behind the shopfront
  caja(0, W, 2.85, 8.6, 0.5, D, 'liso', BL);         // upper body
  caja(0, W, 6.35, 8.6, 0, 0.5, 'liso', BL);         // blank upper wall, flush with the street
  caja(0, 0.3, 0, 6.35, 0.05, 1.5, 'liso', BL);      // left pier
  caja(W - 0.12, W, 0, 6.35, 0.05, 1.5, 'liso', BL); // right party edge

  // ---------- stepped parapet ----------
  const T = 0.3;
  const tramos = [
    [0, 9.3, 4.6, 10.15],
    [4.6, 10.3, 4.85, 10.3],
    [4.85, 10.5, 5.15, 10.5],
    [5.15, 10.7, 6.2, 10.7],
    [6.2, 10.5, 6.45, 10.5],
    [6.45, 10.3, 6.7, 10.3],
    [6.7, 10.15, W, 9.6]
  ];
  for (const [a, ya, b, yb] of tramos) {
    cuad([a, 8.6, 0], [b, 8.6, 0], [b, yb, 0], [a, ya, 0], 'liso', BL);
    cuad([a, 8.6, T], [b, 8.6, T], [b, yb, T], [a, ya, T], 'liso', BL2);
    cuad([a, 8.6, 0], [a, 8.6, T], [a, ya, T], [a, ya, 0], 'liso', BL2);
    cuad([b, 8.6, 0], [b, 8.6, T], [b, yb, T], [b, yb, 0], 'liso', BL2);
    // weathered coping
    const f = -0.07, g = T + 0.05, h = 0.1;
    cuad([a, ya + h, f], [b, yb + h, f], [b, yb + h, g], [a, ya + h, g], 'concreto', GR);
    cuad([a, ya - 0.04, f], [b, yb - 0.04, f], [b, yb + h, f], [a, ya + h, f], 'concreto', GR);
    cuad([a, ya - 0.04, g], [b, yb - 0.04, g], [b, yb + h, g], [a, ya + h, g], 'concreto', GR);
    cuad([a, ya - 0.04, f], [b, yb - 0.04, f], [b, yb - 0.04, 0], [a, ya - 0.04, 0], 'concreto', GR);
    cuad([a, ya - 0.04, f], [a, ya - 0.04, g], [a, ya + h, g], [a, ya + h, f], 'concreto', GR);
    cuad([b, yb - 0.04, f], [b, yb - 0.04, g], [b, yb + h, g], [b, yb + h, f], 'concreto', GR);
  }
  // end pilasters with caps
  caja(0, 0.35, 6.35, 9.5, -0.06, 0.35, 'liso', BL);
  caja(0, 0.42, 9.5, 9.65, -0.12, 0.42, 'concreto', GR);
  caja(W - 0.35, W, 6.35, 9.85, -0.06, 0.35, 'liso', BL);
  caja(W - 0.42, W, 9.85, 10.0, -0.12, 0.42, 'concreto', GR);

  // ---------- ledge between storeys ----------
  caja(0, W, 6.3, 6.42, -0.2, 0.5, 'concreto', 0xc3c6c8);
  caja(0, W, 6.18, 6.3, -0.06, 0.5, 'liso', BL);

  // ---------- upper floor ----------
  ventana('frente', 0.4, 2.7, 4.02, 6.05, 0.5, {vidrio: VID, marco: 0x3a3d3f, grosor: 0.05, nx: 2, ny: 1});
  aviso('frente', 1.35, 2.35, 4.95, 5.7, 0.4, 'VENDE ARRIENDA', {fondo: 0xf1efec, tinta: 0xc9302c});
  aviso('frente', 0.45, 1.75, 4.1, 4.55, 0.4, 'RAW', {fondo: OSC, tinta: 0x35e04c});
  caja(0.3, 6.6, 3.88, 4.0, 0.3, 0.5, 'liso', BL);
  // plain wall panel right of the RAW window
  caja(2.8, 4.55, 4.0, 6.18, 0.42, 0.5, 'liso', 0xe9ebed);
  caja(4.6, 6.6, 4.95, 6.18, 0.42, 0.5, 'liso', 0xe9ebed);
  // pilaster beside the large window
  caja(6.6, 7.12, 3.6, 6.2, 0.2, 0.5, 'liso', BL);
  caja(6.86, 6.98, 5.05, 5.25, 0.08, 0.2, 'metal', 0x33373a);
  // large window
  ventana('frente', 7.15, 11.15, 3.8, 6.12, 0.5, {vidrio: VID, marco: 0x3a3d3f, grosor: 0.06, nx: 2, ny: 1});
  caja(7.12, W - 0.12, 3.66, 3.8, 0.2, 0.5, 'liso', BL);
  aviso('frente', 8.75, 10.4, 4.25, 4.78, 0.4, 'ARRIENDO', {fondo: 0x15181a, tinta: 0xffffff});
  aviso('frente', 8.75, 10.4, 3.9, 4.25, 0.4, 'LOCAL - OFICINAS', {fondo: 0x15181a, tinta: 0xffffff});
  // downpipe
  caja(0.3, 0.38, 0, 6.18, 0.35, 0.5, 'metal', 0xc9cccd);

  // ---------- ground floor, left premises ----------
  caja(0.3, 2.45, 2.85, 3.88, 0.35, 0.5, 'liso', BL);
  caja(0.95, 1.25, 3.3, 3.5, 0.23, 0.35, 'metal', 0x44484a);
  ventana('frente', 0.4, 2.4, 0.1, 2.8, 1.5, {vidrio: 0x46545a, marco: 0xb9bdbf, grosor: 0.06, nx: 2, ny: 1});
  caja(0.3, 2.45, 0, 0.1, 1.35, 1.5, 'concreto', 0x9a9a96);

  // ---------- D1 shop: red portal ----------
  caja(2.45, W, 2.8, 3.66, 0.08, 0.5, 'liso', ROJO);
  caja(2.45, 3.1, 0, 2.8, 0.08, 1.5, 'liso', ROJO);
  caja(10.8, W, 0, 2.8, 0.08, 1.5, 'liso', ROJO);
  caja(10.95, 11.2, 3.2, 3.4, -0.04, 0.08, 'metal', 0x44484a);

  // recessed entrance
  ventana('frente', 3.12, 4.2, 0.05, 2.75, 1.5, {vidrio: 0x59666a, marco: 0xe2e4e5, grosor: 0.07});
  ventana('frente', 4.2, 5.8, 0.05, 2.75, 1.5, {vidrio: 0x39454a, marco: 0xe2e4e5, grosor: 0.07, nx: 2, ny: 1});
  caja(3.1, 5.8, 0, 0.05, 0.4, 1.5, 'concreto', 0xa5a39d);

  // shopfront volume with posters
  caja(5.8, 10.8, 0, 2.8, 0.4, 1.5, 'liso', 0xdfe1e2);
  ventana('frente', 5.88, 6.5, 0.15, 2.7, 0.4, {vidrio: 0x536166, marco: 0xf0f1f1, grosor: 0.05});
  aviso('frente', 5.95, 6.43, 1.35, 2.5, 0.3, 'D1', {fondo: 0x4ba443, tinta: 0xffffff});
  caja(6.52, 6.94, 0, 2.8, 0.32, 0.4, 'liso', 0xeceeef);
  aviso('frente', 6.6, 6.86, 1.7, 2.1, 0.3, 'ABIERTO', {fondo: 0xffffff, tinta: 0x333333});
  const carteles = [
    ['OFERTAS', 0x2f8fb5, 0xffffff],
    ['EL CODIGO QR', 0xc93a38, 0xffffff],
    ['AHORRA', 0xe9e6e2, 0xd2354a]
  ];
  rejilla(6.96, 10.8, 0, 2.8, 3, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0 + 0.03, a1 - 0.03, 1.2, 2.72, 0.4, {vidrio: 0x4d5a5f, marco: 0xf0f1f1, grosor: 0.06});
    // grey lower panels
    pano('frente', a0 + 0.08, a1 - 0.08, 0.12, 1.1, 0.38, 'metal', 0xa7adb0);
    caja((a0 + a1) / 2 - 0.025, (a0 + a1) / 2 + 0.025, 0.12, 1.1, 0.34, 0.4, 'liso', 0xeceeef);
    const c = carteles[i];
    // poster: white sheet, coloured body, title and price
    pano('frente', a0 + 0.15, a1 - 0.15, 1.3, 2.6, 0.32, 'liso', 0xf4f4f2);
    aviso('frente', a0 + 0.19, a1 - 0.19, 2.2, 2.55, 0.3, c[0], {fondo: c[1], tinta: c[2]});
    pano('frente', a0 + 0.19, a1 - 0.19, 1.58, 2.18, 0.3, 'liso', c[1]);
    pano('frente', a0 + 0.35, (a0 + a1) / 2 - 0.04, 1.7, 2.08, 0.28, 'liso', i === 0 ? 0xf0a33a : i === 1 ? 0xf3e9df : 0x5cab58);
    pano('frente', (a0 + a1) / 2 + 0.04, a1 - 0.35, 1.7, 2.08, 0.28, 'liso', i === 2 ? 0xd2354a : 0xf2f2ee);
    aviso('frente', a0 + 0.19, a1 - 0.19, 1.33, 1.55, 0.3, 'TIENDAS D1', {fondo: 0xf4f4f2, tinta: 0x333333});
  });
  for (let i = 0; i <= 3; i++) {
    const x = 6.96 + i * 1.28;
    caja(Math.max(6.94, x - 0.04), Math.min(10.8, x + 0.04), 0, 2.8, 0.3, 0.4, 'liso', 0xf0f1f1);
  }

  // projecting D1 logo
  caja(6.25, 7.55, 2.85, 4.1, -0.08, 0.2, 'liso', 0xf5f5f5);
  pano('frente', 6.3, 7.5, 2.9, 4.05, -0.1, 'liso', ROJO);
  aviso('frente', 6.35, 7.1, 2.95, 4.0, -0.12, 'D', {fondo: ROJO, tinta: 0xffffff});
  // yellow disc behind the "1"
  const cx = 7.2, cy = 3.5, r = 0.27, n = 12;
  for (let k = 0; k < n; k += 2) {
    const p = q => [cx + r * Math.cos(q * 2 * Math.PI / n), cy + r * Math.sin(q * 2 * Math.PI / n), -0.14];
    cuad([cx, cy, -0.14], p(k), p(k + 1), p(k + 2), 'liso', 0xf6c62c);
  }
  aviso('frente', 7.08, 7.32, 3.33, 3.67, -0.16, '1', {fondo: 0xf6c62c, tinta: 0xffffff});

  // ---------- low gabled roof hidden behind the parapet ----------
  const RX = 5.65, YE = 8.62, YR = 9.75, TE = 0x8d9294;
  cuad([0, YE, T], [RX, YR, T], [RX, YR, D], [0, YE, D], 'metal', TE);
  cuad([W, YE, T], [RX, YR, T], [RX, YR, D], [W, YE, D], 'metal', TE);
  cuad([0, 8.6, D], [W, 8.6, D], [RX + 0.02, YR, D], [RX - 0.02, YR, D], 'liso', BL2);
  caja(RX - 0.15, RX + 0.15, YR - 0.08, YR + 0.05, T, D, 'metal', 0x777c7e);
  const yT = x => YE + (YR - YE) * (x < RX ? x / RX : (W - x) / (W - RX));
  // sheet seams
  for (let z = 1.5; z < D - 0.5; z += 1.6) {
    for (const [a, b] of [[0.05, RX - 0.15], [RX + 0.15, W - 0.05]]) {
      cuad([a, yT(a) + 0.02, z], [b, yT(b) + 0.02, z], [b, yT(b) + 0.02, z + 0.07], [a, yT(a) + 0.02, z + 0.07], 'metal', 0x73787a);
    }
  }
  // translucent roof lights
  for (let i = 0; i < 4; i++) {
    const z = 5 + i * 7.2;
    for (const [a, b] of [[1.4, 4.4], [6.9, 9.9]]) {
      cuad([a, yT(a) + 0.04, z], [b, yT(b) + 0.04, z], [b, yT(b) + 0.04, z + 1], [a, yT(a) + 0.04, z + 1], 'vidrio', 0xa9bcc2);
    }
  }

  // ---------- party walls: shallow structural bands ----------
  for (const [cara, p] of [['izq', 0], ['der', W]]) {
    const q = cara === 'izq' ? p : p;
    caja(q === 0 ? 0 : W - 0.1, q === 0 ? 0.1 : W, 8.6, 8.8, T, D, 'concreto', GR);
  }

  // ---------- back ----------
  rejilla(0.6, W - 0.6, 4.2, 6.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: VID, marco: 0x8b9092, saliente: 0.06, nx: 2, ny: 1});
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, D, 'vidrio', VID);
  }, {margenX: 0.35, margenY: 0});
  pano('fondo', 1.0, 2.1, 0, 2.2, D, 'metal', 0x6f7678);
  pano('fondo', 7.4, 10.2, 0, 2.6, D, 'metal', 0x8b9294);
}
