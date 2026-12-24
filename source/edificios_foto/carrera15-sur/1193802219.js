export const medidas = { ancho: 12.2, fondo: 13.2, alto: 12.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.2, B = 13.0, H = 12.2, G = 2.6, R = 0.7;
  const ocre = 0xc8b47c, ocreOsc = 0xb5a271, rojo = 0x7d3f38, rojoOsc = 0x693530;
  const gris = 0x8f8a80, oscuro = 0x2b2a2a, vid = 0x39434a, cortina = 0x8d9089;

  // ---------- volumes ----------
  caja(0, W, G, H, 0, B, 'concreto', ocre);
  caja(0, W, 0, G, R, B, 'concreto', ocreOsc);

  // parapet and low fibre-cement roof
  caja(0, W, H, 12.42, 0, 0.2, 'concreto', ocre);
  caja(0, W, H, 12.42, B - 0.2, B, 'concreto', ocreOsc);
  caja(0, 0.2, H, 12.42, 0.2, B - 0.2, 'concreto', ocreOsc);
  caja(W - 0.2, W, H, 12.42, 0.2, B - 0.2, 'concreto', ocreOsc);
  caja(0, W, 12.42, 12.5, -0.06, 0.24, 'concreto', 0x9c8a68);
  techo(0.2, W - 0.2, 0.2, B - 0.2, H + 0.02, 'concreto', 0x77746d);
  inclinado(0.2, W - 0.2, H + 0.04, 0.2, 12.4, 6.5, 'concreto', 0x8a8780);
  inclinado(0.2, W - 0.2, 12.4, 6.5, H + 0.04, B - 0.2, 'concreto', 0x827f78);

  // window with red-brown painted surround
  function hueco(a0, a1, y0, y1, nx, ny, vidrio, marco) {
    const t = 0.1, s = -0.12;
    caja(a0 - t, a1 + t, y1, y1 + t, s, 0, 'liso', rojo);
    caja(a0 - t - 0.04, a1 + t + 0.04, y0 - t, y0, s - 0.06, 0, 'liso', rojo);
    caja(a0 - t, a0, y0, y1, s, 0, 'liso', rojo);
    caja(a1, a1 + t, y0, y1, s, 0, 'liso', rojo);
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: vidrio, marco: marco, grosor: 0.05, saliente: 0.04, nx: nx, ny: ny});
  }

  // ---------- upper storeys ----------
  const pisos = [4.3, 7.05, 9.8];
  for (let i = 0; i < 3; i++) {
    const y = pisos[i];
    const v = i === 0 ? cortina : vid;
    // left bay with projecting red planter
    hueco(0.35, 3.1, y, y + 1.6, 1, 1, v, 0x33302e);
    caja(0.95, 1.0, y, y + 1.6, -0.06, 0, 'metal', 0x33302e);
    caja(2.45, 2.5, y, y + 1.6, -0.06, 0, 'metal', 0x33302e);
    if (i > 0) {
      caja(0.15, 3.2, y - 0.82, y - 0.08, -0.4, 0, 'liso', rojo);
      caja(0.12, 3.23, y - 0.08, y - 0.02, -0.44, 0, 'liso', rojoOsc);
      caja(1.55, 1.8, y - 0.55, y - 0.43, -0.46, -0.4, 'liso', 0xc9c4b8);
    }
    // second wide window
    hueco(3.5, 6.2, y, y + 1.6, 1, 1, v, 0x33302e);
    caja(4.1, 4.15, y, y + 1.6, -0.06, 0, 'metal', 0x33302e);
    caja(5.55, 5.6, y, y + 1.6, -0.06, 0, 'metal', 0x33302e);
    // tall narrow window at the right end
    hueco(11.05, 11.65, y + 0.02, y + 1.5, 1, 1, i === 0 ? 0x6d6a64 : vid, 0x3a302d);
  }
  // guard rail at the first-floor left window
  baranda('frente', 0.35, 3.1, 4.3, -0.13, {alto: 0.45, color: 0x222222, cada: 0.2});
  // bars of the narrow first-floor window
  for (let k = 1; k < 5; k++) {
    caja(11.05 + k * 0.12 - 0.01, 11.05 + k * 0.12 + 0.01, 4.32, 5.8, -0.07, 0, 'metal', 0x8b857c);
  }
  // horizontal strip windows
  hueco(7.3, 9.85, 5.1, 5.75, 4, 1, 0x858b89, 0xa3a19a);
  hueco(7.3, 9.85, 7.85, 8.5, 3, 1, vid, 0x4a4643);
  cuad([8.15, 8.45, -0.05], [8.95, 8.45, -0.05], [8.95, 8.05, -0.25], [8.15, 8.05, -0.25], 'vidrio', 0xaab4b6);
  cuad([9.0, 8.45, -0.05], [9.8, 8.45, -0.05], [9.8, 8.05, -0.25], [9.0, 8.05, -0.25], 'vidrio', 0xaab4b6);
  hueco(8.3, 9.0, 10.7, 11.15, 1, 1, vid, 0x4a4643);
  // downpipe on the right edge
  caja(12.06, 12.14, 2.7, 12.1, -0.09, 0, 'metal', 0x6b655b);

  // ---------- slab band over the ground floor ----------
  caja(0, 6.45, 3.15, 4.02, -0.3, 0, 'liso', rojo);
  caja(0, 6.45, 4.02, 4.1, -0.34, 0, 'liso', rojoOsc);
  caja(1.55, 1.8, 3.5, 3.62, -0.36, -0.3, 'liso', 0xc9c4b8);
  caja(8.7, W, 3.8, 3.92, -0.4, 0, 'concreto', 0xd2cec2);
  caja(6.45, W, G, 3.8, -0.04, 0, 'liso', 0x5a3a34);

  // ---------- ground floor ----------
  // pillars reaching the facade line
  const pilares = [[0, 0.25, gris], [2.75, 2.95, 0xd5d2ca], [5.2, 5.4, 0xb9a878],
                   [6.2, 6.55, 0x6e2a2a], [8.75, 9.0, 0x6e2a2a], [11.9, W, 0x4a4540]];
  for (const q of pilares) caja(q[0], q[1], 0, G, 0, R, 'liso', q[2]);
  caja(0, W, 0, 0.1, 0.02, R, 'concreto', 0x7d7a74);

  // 1. Envia: white-framed shopfront
  caja(0.25, 2.75, 0.1, 0.7, 0.3, R, 'liso', 0xd8d6cf);
  ventana('frente', 0.3, 1.8, 0.7, 2.5, R, {vidrio: 0x59626a, marco: 0xe2e0da, nx: 2, ny: 1});
  ventana('frente', 1.85, 2.72, 0.7, 2.5, R, {vidrio: 0x4b545b, marco: 0xe2e0da});
  aviso('frente', 0.4, 0.85, 1.1, 2.1, 0.55, 'GIROS', {fondo: 0xf2f0ea, tinta: 0xc02030});
  caja(0.4, 0.85, 1.1, 2.1, 0.57, R, 'liso', 0xe8e6e0);
  caja(0.1, 2.75, 2.6, 3.12, -0.1, 0, 'liso', 0xa3242c);
  aviso('frente', 0.1, 1.7, 2.62, 3.1, -0.12, 'envia', {fondo: 0xb0252f, tinta: 0xffffff});
  aviso('frente', 1.7, 2.75, 2.62, 3.1, -0.12, 'Mensajería y Mercancías', {fondo: 0x8e2027, tinta: 0xf0e8e0});

  // 2. Mundo Portatil: dark computer shop
  ventana('frente', 3.0, 4.15, 0.1, 2.5, R, {vidrio: 0x1d2c3b, marco: 0x24282c, nx: 2, ny: 3});
  ventana('frente', 4.2, 5.15, 0.1, 2.5, R, {vidrio: 0x18242e, marco: 0x24282c});
  caja(2.8, 5.35, 2.6, 3.12, -0.1, 0, 'liso', 0x25323a);
  aviso('frente', 2.8, 5.35, 2.62, 2.86, -0.12, 'VENTA DE COMPUTADORES', {fondo: 0x26323b, tinta: 0xe6e6e0});
  caja(3.1, 5.35, 2.86, 3.36, -0.38, 0, 'liso', 0x2a4d55);
  aviso('frente', 3.1, 5.35, 2.87, 3.35, -0.4, 'Mundo Portátil', {fondo: 0x2b5a62, tinta: 0xe9e27a});

  // 3. entrance to the upper floors
  caja(5.4, 6.2, 0.1, G, 0.55, R, 'liso', 0x3a302b);
  caja(5.5, 6.1, 0.1, 2.2, 0.5, 0.55, 'metal', 0x25211f);
  caja(5.98, 6.03, 1.0, 1.2, 0.45, 0.5, 'metal', 0xb0a890);
  ventana('frente', 5.5, 6.1, 2.27, 2.55, 0.55, {vidrio: 0x30383c, marco: 0x25211f, grosor: 0.04});

  // 4. Distrito Churro: warm open front
  pano('frente', 6.55, 8.75, 0.1, G, R - 0.02, 'liso', 0xa8752f);
  ventana('frente', 6.65, 7.6, 0.1, 2.4, R - 0.02, {vidrio: 0x5a3f22, marco: 0x4a2a20});
  ventana('frente', 7.7, 8.65, 0.9, 2.4, R - 0.02, {vidrio: 0x6b4a26, marco: 0x4a2a20, nx: 2});
  caja(7.7, 8.65, 0.1, 0.9, 0.45, R, 'liso', 0xb98232);
  caja(6.45, 8.75, 3.15, 4.0, -0.5, 0, 'liso', 0xa01f2c);
  aviso('frente', 6.45, 8.75, 3.43, 4.0, -0.52, 'DISTRITO', {fondo: 0xb02333, tinta: 0xffffff});
  aviso('frente', 6.45, 8.75, 3.15, 3.43, -0.52, 'CHURRO', {fondo: 0xb02333, tinta: 0xffffff});
  aviso('frente', 6.6, 8.7, 2.66, 3.05, -0.06, 'DISTRITO CHURRO', {fondo: 0x6c1c22, tinta: 0xe8d9c0});

  // 5. El Caney del Lago: dark front beneath green awning
  ventana('frente', 9.05, 10.3, 0.1, 2.5, R, {vidrio: 0x23201e, marco: 0x3b2a20, nx: 2});
  ventana('frente', 10.4, 11.85, 0.8, 2.5, R, {vidrio: 0x2a2624, marco: 0x3b2a20, nx: 3});
  caja(10.4, 11.85, 0.1, 0.8, 0.5, R, 'liso', 0x4b3527);
  caja(9.35, 10.1, 1.95, 2.25, 0.57, R, 'liso', oscuro);
  aviso('frente', 9.35, 10.1, 1.95, 2.25, 0.55, 'Abierto', {fondo: 0x2a1010, tinta: 0xff4a3a});
  aviso('frente', 9.0, 12.0, 2.62, 3.05, -0.06, 'El Caney del Lago', {fondo: 0x22302c, tinta: 0xe4e2d4});
  const verde = 0x2f7560, verdeOsc = 0x245c4c;
  inclinado(8.8, 12.0, 3.12, -1.25, 3.75, -0.04, 'liso', verde);
  cuad([8.8, 3.12, -1.25], [12.0, 3.12, -1.25], [12.0, 2.9, -1.25], [8.8, 2.9, -1.25], 'liso', verdeOsc);
  for (const x of [8.8, 12.0]) {
    cuad([x, 3.12, -1.25], [x, 3.75, -0.04], [x, 3.12, -0.04], [x, 3.1, -0.6], 'liso', verdeOsc);
    cuad([x, 3.12, -1.25], [x, 3.12, -0.04], [x, 3.08, -0.04], [x, 3.08, -1.25], 'metal', 0x55585a);
  }

  // ---------- back facade ----------
  for (let i = 0; i < 3; i++) {
    const y = pisos[i];
    rejilla(0.6, W - 0.6, y, y + 1.5, 4, 1, function (a0, a1, y0, y1, c) {
      const m = (c === 1 || c === 2) ? 0.75 : 0.3;
      const base = (c === 1 || c === 2) ? y0 + 0.5 : y0;
      ventana('fondo', a0 + m, a1 - m, base, y1, B, {vidrio: vid, marco: 0x5a4a42, nx: 2});
      caja(a0 + m - 0.08, a1 - m + 0.08, base - 0.1, base, B, B + 0.1, 'liso', rojo);
    }, {margenX: 0, margenY: 0});
  }
  ventana('fondo', 1.0, 3.6, 0.9, 2.3, B, {vidrio: vid, marco: 0x5a4a42, nx: 3});
  ventana('fondo', 8.6, 11.2, 0.9, 2.3, B, {vidrio: vid, marco: 0x5a4a42, nx: 3});
  caja(5.6, 6.6, 0, 2.2, B, B + 0.06, 'metal', 0x4a4541);
}
