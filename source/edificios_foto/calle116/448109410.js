export const medidas = { ancho: 9.9, fondo: 24.2, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.9, ZF = 0.45, ZB = 24.05;
  const OSC = 0x2c2a34, MARCO = 0x34353a, VID = 0x55636b, VID2 = 0x6b7a80;
  const MURO = 0xb9b3a8, GRIS = 0x8d8b87, AMA = 0xe6d21f, COBRE = 0xd2a288;

  // Main volumes: showroom at the front, slightly lower shed behind
  caja(0, W, 0, 7.5, ZF, 9, 'liso', MURO);
  caja(0, W, 0, 6.7, 9, ZB, 'concreto', MURO);

  // Dark sign fascia, projecting over the glass
  caja(0, W, 6.3, 8.1, -0.15, 0.9, 'liso', OSC);
  caja(0, W, 8.1, 8.2, -0.2, 0.95, 'metal', 0x45434c);
  caja(0, W, 6.2, 6.3, -0.18, 0.5, 'metal', 0x222228);
  aviso('frente', 0.35, 7.7, 6.5, 7.95, -0.17, 'USADOS', {fondo: OSC, tinta: COBRE});
  // Yellow slash after the lettering
  cuad([8.35, 6.5, -0.17], [8.68, 6.5, -0.17], [9.4, 7.95, -0.17], [9.07, 7.95, -0.17], 'liso', AMA);

  // Curtain wall, seven bays
  const n = 7, m = 0.12, b = (W - 2 * m) / n;
  const puerta = 5;
  for (let i = 0; i < n; i++) {
    const a0 = m + i * b, a1 = a0 + b;
    // upper floor
    ventana('frente', a0 + 0.02, a1 - 0.02, 4.1, 6.2, ZF, {vidrio: i % 3 === 1 ? VID2 : VID, marco: MARCO, grosor: 0.05});
    // ground floor
    if (i === puerta) {
      ventana('frente', a0 + 0.02, a1 - 0.02, 0.12, 2.75, ZF, {vidrio: VID, marco: 0x222226, grosor: 0.08, nx: 2});
      ventana('frente', a0 + 0.02, a1 - 0.02, 2.8, 3.8, ZF, {vidrio: VID2, marco: MARCO, grosor: 0.05});
      caja(a0, a1, 0, 0.12, 0, ZF, 'concreto', GRIS);
      caja(a0 + b / 2 - 0.12, a0 + b / 2 - 0.08, 0.9, 1.7, 0.3, ZF, 'metal', 0xb8babc);
      caja(a0 + b / 2 + 0.08, a0 + b / 2 + 0.12, 0.9, 1.7, 0.3, ZF, 'metal', 0xb8babc);
    } else {
      ventana('frente', a0 + 0.02, a1 - 0.02, 0.6, 3.8, ZF, {vidrio: i % 2 ? VID2 : VID, marco: MARCO, grosor: 0.05, ny: 2});
      caja(a0, a1, 0, 0.6, 0.05, ZF, 'concreto', 0x55545a);
      caja(a0, a1, 0.6, 0.66, 0.02, ZF, 'metal', 0x3a3a40);
    }
  }
  // Spandrel between the two storeys
  caja(0, W, 3.8, 4.1, 0.2, ZF, 'metal', 0x3a3a41);
  // Tapered structural fins, giving the facade its leaning lines
  for (let i = 1; i < n; i++) {
    const x = m + i * b;
    for (const d of [-0.035, 0.035]) {
      cuad([x + d, 0, 0.08], [x + d, 0, ZF], [x + d, 6.2, ZF], [x + d, 6.2, 0.36], 'metal', MARCO);
    }
    cuad([x - 0.035, 0, 0.08], [x + 0.035, 0, 0.08], [x + 0.035, 6.2, 0.36], [x - 0.035, 6.2, 0.36], 'metal', MARCO);
  }
  // End posts
  caja(0, m, 0, 6.2, 0.05, ZF, 'metal', MARCO);
  caja(W - m, W, 0, 6.2, 0.05, ZF, 'metal', MARCO);

  // Yellow display panel at the right of the ground floor
  caja(8.52, 9.68, 0.6, 3.95, 0.0, ZF, 'liso', AMA);
  pano('frente', 8.7, 9.5, 2.75, 3.3, -0.012, 'liso', 0x3a3a3a);

  // Front roof, with parapets on the sides and rear
  techo(0.15, W - 0.15, 0.95, 8.85, 7.52, 'concreto', 0x9a9892);
  caja(0, 0.15, 7.5, 7.85, 0.9, 9, 'liso', MURO);
  caja(W - 0.15, W, 7.5, 7.85, 0.9, 9, 'liso', MURO);
  caja(0.15, W - 0.15, 7.5, 7.85, 8.85, 9, 'liso', MURO);
  // Rooftop equipment
  caja(2, 3.5, 7.5, 8.15, 4.6, 5.8, 'metal', 0xb4b7b8);
  caja(6.2, 7.3, 7.5, 8.1, 5.4, 6.4, 'metal', 0xa9adae);

  // Rear shed: low gabled metal roof
  const c = W / 2, ye = 6.7, yr = 7.4;
  cuad([0, ye, 9], [c, yr, 9], [c, yr, ZB], [0, ye, ZB], 'metal', 0x9da3a5);
  cuad([c, yr, 9], [W, ye, 9], [W, ye, ZB], [c, yr, ZB], 'metal', 0x959b9d);
  cuad([0, ye, ZB], [W, ye, ZB], [c, yr, ZB], [c, yr, ZB], 'liso', MURO);
  caja(c - 0.12, c + 0.12, yr - 0.08, yr + 0.05, 9, ZB, 'metal', 0x858b8d);
  // Translucent roof strips
  for (let k = 0; k < 4; k++) {
    const z0 = 10.6 + k * 3.3, z1 = z0 + 1.6;
    const h = (x) => ye + (yr - ye) * (1 - Math.abs(x - c) / c) + 0.02;
    cuad([1.2, h(1.2), z0], [3.8, h(3.8), z0], [3.8, h(3.8), z1], [1.2, h(1.2), z1], 'vidrio', 0xaebcc0);
    cuad([6.1, h(6.1), z0], [8.7, h(8.7), z0], [8.7, h(8.7), z1], [6.1, h(6.1), z1], 'vidrio', 0xaebcc0);
  }

  // Blank party walls with subtle structural bands
  for (let k = 0; k < 6; k++) {
    const z = 1.2 + k * 4.4;
    pano('izq', z, z + 0.35, 0, 6.6, -0.0, 'concreto', 0xa39e94);
    pano('der', z, z + 0.35, 0, 6.6, W, 'concreto', 0xa39e94);
  }

  // Back facade
  rejilla(0.5, W - 0.5, 4.2, 5.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.25, margenY: 0.1});
  caja(1, 4.6, 0, 3.2, ZB, ZB + 0.06, 'metal', 0x85898b);
  for (let k = 1; k < 8; k++) {
    caja(1, 4.6, k * 0.4 - 0.02, k * 0.4 + 0.02, ZB + 0.06, ZB + 0.09, 'metal', 0x6c7072);
  }
  caja(6, 7, 0, 2.2, ZB, ZB + 0.06, 'metal', 0x4a4c50);
  ventana('fondo', 7.6, 9.1, 1.2, 2.4, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  caja(0, W, 3.6, 3.8, ZB, ZB + 0.06, 'concreto', GRIS);
}
