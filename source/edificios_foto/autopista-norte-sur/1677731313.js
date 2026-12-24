export const medidas = { ancho: 10.3, fondo: 23.6, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b9099, GRISOSC = 0x6d737e, BLANCO = 0xe6e6e2, SOMBRA = 0xc9cac8;
  const NEGRO = 0x25272b, VID = 0x59676b, VERDE = 0x2f5a58, OSC = 0x2c3537;
  const ALU = 0xd5d7d6, CUB = 0x9a9c9a;
  const W = 10.2;   // right limit inside the lot
  const F = 4.2;    // white facade plane, set back behind the forecourt
  const G = 3.7;    // grey wing plane
  const P = 0.9;    // projecting ground-floor volume

  // ---------- main volumes ----------
  caja(2.2, W, 0, 6.7, F, 21.35, 'liso', BLANCO);
  caja(0, 2.2, 0, 7.3, G, 21.35, 'concreto', GRIS);
  caja(0, 5.35, 0, 6.3, 21.35, 23.35, 'concreto', SOMBRA);

  // ---------- white parapet and eave ----------
  caja(2.2, W, 6.25, 7.35, F - 0.3, F + 0.05, 'liso', BLANCO);
  caja(2.2, W, 7.35, 7.45, F - 0.36, F + 0.1, 'concreto', 0xa7a8a4);
  caja(2.2, W, 6.13, 6.27, F - 0.42, F, 'liso', SOMBRA);
  caja(W - 0.18, W, 6.7, 7.35, F + 0.05, 21.35, 'liso', SOMBRA);
  caja(2.2, W, 6.7, 7.1, 21.15, 21.35, 'liso', SOMBRA);

  // ---------- grey wing parapet ----------
  caja(0, 2.2, 5.6, 8.1, G - 0.15, G + 0.1, 'concreto', GRIS);
  caja(0, 2.2, 8.1, 8.2, G - 0.19, G + 0.14, 'concreto', GRISOSC);
  caja(0, 0.18, 7.3, 7.8, G + 0.1, 21.35, 'concreto', GRIS);
  caja(2.02, 2.2, 6.7, 7.8, G + 0.1, 21.35, 'concreto', GRIS);
  caja(0.18, 2.02, 7.3, 7.8, 21.15, 21.35, 'concreto', GRIS);

  // ---------- roofs ----------
  inclinado(2.2, W - 0.18, 7.2, F + 0.05, 6.75, 21.15, 'metal', CUB);
  for (let i = 0; i < 12; i++) {
    const x = 2.7 + i * 0.63;
    inclinado(x, x + 0.07, 7.23, F + 0.05, 6.78, 21.15, 'metal', 0x858885);
  }
  techo(0.18, 2.02, G + 0.1, 21.15, 7.32, 'concreto', CUB);
  techo(0, 5.35, 21.35, 23.35, 6.32, 'concreto', CUB);
  caja(4.2, 5.6, 6.7, 7.4, 13, 14.4, 'concreto', SOMBRA);

  // ---------- grey wing windows ----------
  ventana('frente', 0.1, 2.12, 3.95, 5.5, G, {vidrio: VERDE, marco: 0xa9aeb0, nx: 2, ny: 1});
  caja(0, 2.2, 3.2, 3.65, G - 0.14, G, 'concreto', GRIS);
  ventana('frente', 0.1, 1.5, 0.25, 3.1, G, {vidrio: VERDE, marco: 0x9fa5a8, nx: 2, ny: 1});

  // ---------- white upper floor ----------
  caja(2.2, W, 3.4, 3.98, F - 0.14, F, 'liso', BLANCO);
  ventana('frente', 2.3, 6.25, 4.03, 6.1, F, {vidrio: VID, marco: ALU, nx: 4, ny: 1});
  ventana('frente', 6.5, 7.18, 4.03, 6.1, F, {vidrio: VID, marco: ALU});
  ventana('frente', 7.38, 8.92, 4.03, 6.1, F, {vidrio: VID, marco: ALU});
  ventana('frente', 9.28, 10.16, 4.03, 6.1, F, {vidrio: VID, marco: ALU});
  pano('frente', 2.35, 6.2, 5.6, 5.65, F - 0.07, 'metal', ALU);
  pano('frente', 7.43, 8.87, 5.6, 5.65, F - 0.07, 'metal', ALU);
  pano('frente', 9.33, 10.11, 5.6, 5.65, F - 0.07, 'metal', ALU);
  // columns between bays
  for (const c of [[6.25, 6.5], [7.18, 7.38], [8.92, 9.28]]) {
    caja(c[0], c[1], 3.98, 6.15, F - 0.14, F, 'liso', BLANCO);
  }
  // open top-hung panes
  for (const h of [[2.36, 3.26], [5.29, 6.19], [9.34, 10.1]]) {
    const y1 = 6.04, y0 = 5.68, zt = F - 0.06, zb = F - 0.26;
    cuad([h[0], y0, zb], [h[1], y0, zb], [h[1], y1, zt], [h[0], y1, zt], 'metal', 0x3a3d40);
    cuad([h[0] + 0.05, y0 + 0.05, zb + 0.015], [h[1] - 0.05, y0 + 0.05, zb + 0.015],
         [h[1] - 0.05, y1 - 0.05, zt - 0.045], [h[0] + 0.05, y1 - 0.05, zt - 0.045], 'vidrio', 0x7d8a8e);
  }
  // rental signs on the glass
  for (const s of [[2.5, 3.55], [9.38, 10.1]]) {
    aviso('frente', s[0], s[1], 5.34, 5.58, F - 0.08, 'ARRIENDA', {fondo: 0xc4283a, tinta: 0xffffff});
    aviso('frente', s[0], s[1], 5.08, 5.34, F - 0.08, '6376226', {fondo: 0xf2f2f0, tinta: 0x222222});
    aviso('frente', s[0], s[1], 4.84, 5.08, F - 0.08, '3103010821', {fondo: 0xf2f2f0, tinta: 0x222222});
  }

  // ---------- recessed shopfront at the right ----------
  ventana('frente', 8.8, 10.12, 0.3, 3.35, F, {vidrio: OSC, marco: 0xb9bcbc, nx: 2, ny: 1});
  caja(8.75, W, 0, 0.26, F - 0.12, F, 'concreto', SOMBRA);
  aviso('frente', 9.25, 9.85, 2.35, 3.05, F - 0.08, 'JB', {fondo: OSC, tinta: 0x0c0d0e});
  aviso('frente', 8.95, 10.05, 1.75, 2.2, F - 0.08, 'TOPE', {fondo: OSC, tinta: 0x9ba1a3});

  // ---------- projecting ground-floor volume (grey portal) ----------
  caja(1.6, 8.7, 0, 3.15, P + 0.3, F, 'concreto', GRISOSC);
  caja(1.6, 8.8, 3.05, 4.05, P, F - 0.14, 'concreto', GRIS);
  caja(1.55, 8.85, 4.05, 4.11, P - 0.05, F - 0.14, 'concreto', 0x9ca1a8);
  caja(1.6, 2.15, 0, 3.05, P, P + 0.3, 'concreto', GRIS);
  caja(7.3, 8.8, 0, 3.05, P, P + 0.3, 'concreto', GRIS);
  caja(2.15, 7.3, 0, 0.35, P + 0.08, P + 0.3, 'concreto', 0xa4a8ac);
  ventana('frente', 2.2, 2.95, 0.35, 3.02, P + 0.3, {vidrio: VERDE, marco: 0xa9aeb0});
  caja(2.98, 3.3, 0, 3.05, P + 0.05, P + 0.3, 'concreto', GRIS);
  ventana('frente', 3.4, 7.25, 0.4, 3.02, P + 0.3, {vidrio: 0x355650, marco: 0xa9aeb0, nx: 3, ny: 1});

  // ---------- grey gate block at the left ----------
  caja(0.25, 1.35, 0, 3.45, 0.3, 1.0, 'concreto', GRIS);
  caja(0.2, 1.4, 3.45, 3.52, 0.25, 1.05, 'concreto', 0x9ca1a8);
  caja(0.55, 0.62, 0, 3.45, 0.24, 0.3, 'metal', 0x8c9896);
  caja(0.98, 1.04, 0, 3.45, 0.25, 0.3, 'concreto', GRISOSC);
  caja(1.0, 1.6, 0, 3.45, 0.7, 1.25, 'concreto', GRISOSC);
  caja(1.1, 1.35, 3.52, 4.15, 0.5, 0.75, 'concreto', GRISOSC);

  // ---------- black steel fence ----------
  const Z = 0.35;
  caja(0.02, 0.14, 0, 3.0, Z - 0.05, Z + 0.07, 'metal', NEGRO);
  caja(0.14, 0.25, 2.85, 2.97, Z, Z + 0.06, 'metal', NEGRO);
  for (const x of [1.35, 3.25, 9.45]) {
    caja(x, x + 0.16, 0, 3.05, Z - 0.05, Z + 0.09, 'metal', NEGRO);
  }
  caja(1.4, 9.5, 2.88, 3.0, Z - 0.02, Z + 0.06, 'metal', NEGRO);
  caja(1.4, 9.5, 0.1, 0.2, Z - 0.02, Z + 0.06, 'metal', NEGRO);
  for (let i = 0; i < 48; i++) {
    const x = 1.62 + i * 0.163;
    if (x > 9.4) break;
    if (x > 3.18 && x < 3.45) continue;
    caja(x, x + 0.035, 0.2, 2.88, Z, Z + 0.035, 'metal', NEGRO);
  }
  // tall post and side return
  caja(9.2, 9.26, 0, 3.75, Z + 0.06, Z + 0.12, 'metal', NEGRO);
  caja(8.8, 9.5, 2.88, 2.98, P, P + 0.08, 'metal', NEGRO);
  caja(9.45, 9.53, 2.88, 2.98, Z, P + 0.08, 'metal', NEGRO);
  caja(9.45, 9.53, 0, 2.9, P, P + 0.08, 'metal', NEGRO);

  // ---------- back facade ----------
  rejilla(0.5, 4.9, 0.9, 5.9, 2, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.35, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.45});
  ventana('fondo', 6.2, 9.4, 4.1, 5.8, 21.35, {vidrio: VID, marco: ALU, nx: 3, ny: 1});
  ventana('fondo', 7.8, 9.4, 1.0, 2.6, 21.35, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  pano('fondo', 6.1, 7.1, 0, 2.3, 21.37, 'metal', 0x6b7074);
}
