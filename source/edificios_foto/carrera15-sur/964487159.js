export const medidas = { ancho: 12, fondo: 15.5, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x99958c, GRIS2 = 0x86827a, BLANCO = 0xd6d6d2, PARDO = 0x6a5a4d, PARDO2 = 0x57493f;
  const NEGRO = 0x17181a, MARCO = 0x1d1e20, AZUL = 0x3f86e0, ALERO = 0x5d5853;
  const CORTINA = 0xa9a694, OSCURO = 0x39434a, PERSIANA = 0x8a9696;
  const F = 0.3; // plane of the recessed windows
  const ZB = 13.5;

  // ---------- Main volumes ----------
  caja(0, 12, 3.65, 11.1, F, ZB, 'concreto', GRIS);
  caja(0, 12, 0, 3.65, 1.6, ZB, 'concreto', GRIS);
  caja(0, 12, 0, 3.2, ZB, 15.5, 'concreto', GRIS2);
  techo(0.1, 11.9, ZB, 15.4, 3.22, 'concreto', 0x77736c);

  // ---------- Ground floor: white piers and sign beam ----------
  caja(0, 12, 2.6, 3.65, 0, 1.6, 'liso', BLANCO);
  for (const [a, b] of [[0, 0.3], [4.25, 4.65], [8.4, 8.8], [11.85, 12]])
    caja(a, b, 0, 2.6, 0, 1.6, 'liso', BLANCO);
  caja(0.3, 4.25, 0, 0.06, 0.02, 1.6, 'liso', 0xb9bbb6);
  caja(4.65, 8.4, 0, 0.06, 0.02, 1.6, 'liso', 0xc6cac6);

  // Shop 1: black folding door, open entrance
  caja(0.3, 1.3, 0.06, 2.6, 0.1, 0.18, 'metal', NEGRO);
  caja(0.78, 0.82, 0.06, 2.6, 0.07, 0.1, 'metal', 0x2b2c2f);
  pano('frente', 0.55, 1.05, 1.95, 2.3, 0.06, 'liso', 0xd6a62c);
  caja(0.55, 1.05, 1.95, 2.3, 0.065, 0.1, 'liso', 0xd6a62c);
  pano('frente', 1.3, 4.25, 0.06, 2.6, 1.59, 'liso', 0xc9c9c2);
  ventana('frente', 1.9, 3.8, 0.95, 2.5, 1.58, {vidrio: 0x4b5557, marco: MARCO, nx: 3});
  caja(2.0, 3.7, 0.06, 0.95, 1.15, 1.58, 'liso', 0x5b3826);
  caja(1.95, 3.75, 0.95, 1.0, 1.1, 1.58, 'liso', 0x3b2519);
  // waiting bench
  caja(1.35, 1.85, 0.42, 0.48, 0.5, 1.5, 'metal', 0x7f8589);
  caja(1.35, 1.4, 0.48, 0.9, 0.5, 1.5, 'metal', 0x7f8589);
  caja(1.55, 1.61, 0.06, 0.42, 0.6, 0.66, 'metal', 0x55595c);
  caja(1.55, 1.61, 0.06, 0.42, 1.34, 1.4, 'metal', 0x55595c);
  // dark brand panel on the right
  caja(3.82, 4.25, 0.06, 2.6, 0.1, 0.2, 'liso', 0x2a1a19);
  for (let i = 0; i < 4; i++)
    caja(3.93, 4.14, 0.55 + i * 0.5, 0.75 + i * 0.5, 0.08, 0.1, 'liso', 0xa9a3a0);

  // Shop 2: black leaf, display cabinets
  caja(4.65, 5.55, 0.06, 2.6, 0.1, 0.18, 'metal', NEGRO);
  caja(5.08, 5.12, 0.06, 2.6, 0.07, 0.1, 'metal', 0x2b2c2f);
  caja(5.02, 5.55, 2.28, 2.58, 0.03, 0.1, 'liso', AZUL);
  aviso('frente', 5.05, 5.52, 2.31, 2.55, 0.02, 'HV', {fondo: AZUL, tinta: 0xffffff});
  pano('frente', 5.55, 8.4, 0.06, 2.6, 1.59, 'liso', 0xb9bcb8);
  ventana('frente', 5.6, 8.35, 0.9, 2.5, 1.58, {vidrio: 0x566265, marco: MARCO, nx: 4, ny: 3});
  caja(5.65, 6.75, 0.06, 0.9, 1.1, 1.58, 'vidrio', 0x7d8a8c);
  caja(5.62, 6.78, 0.9, 0.95, 1.07, 1.58, 'liso', 0x8c5a35);
  caja(7.0, 8.1, 0.06, 0.95, 0.75, 1.4, 'vidrio', 0x8c9896);
  caja(6.97, 8.13, 0.95, 1.0, 0.72, 1.43, 'liso', 0xa87343);
  caja(6.97, 8.13, 0.06, 0.18, 0.72, 1.43, 'liso', 0xa87343);
  caja(8.15, 8.4, 0.06, 1.15, 0.45, 0.75, 'liso', 0xa87343);

  // Shop 3: closed black gate
  caja(8.8, 11.85, 0, 2.6, 0.12, 1.6, 'metal', NEGRO);
  for (let i = 0; i <= 6; i++) {
    const x = 8.85 + i * 0.49;
    caja(x - 0.03, x + 0.03, 0.05, 2.55, 0.08, 0.12, 'metal', 0x2a2b2e);
    if (i > 0 && i < 6)
      for (let k = 0; k < 3; k++)
        caja(x + 0.05, x + 0.075, 0.35 + k * 0.7, 0.8 + k * 0.7, 0.1, 0.12, 'liso', 0xa39d8c);
  }
  caja(10.28, 10.36, 1.05, 1.25, 0.05, 0.12, 'metal', 0x9a9a9a);

  // ---------- Signs ----------
  const letreroHV = (a0, a1, lx, tx, linea, web) => {
    caja(a0, a1, 2.65, 3.62, -0.18, 0, 'liso', AZUL);
    const z = -0.2, m = lx + 0.52, e = lx + 1.04;
    cuad([lx, 2.93, z], [m, 3.0, z], [m, 3.42, z], [lx, 3.5, z], 'liso', 0xf4f7fa);
    cuad([m, 3.0, z], [e, 2.93, z], [e, 3.5, z], [m, 3.42, z], 'liso', 0xf4f7fa);
    aviso('frente', lx + 0.18, e - 0.18, 3.03, 3.39, -0.215, 'HV', {fondo: 0xf4f7fa, tinta: 0x4a8fe0});
    aviso('frente', tx, tx + 1.85, 3.22, 3.52, -0.2, 'PORTÁTILES', {fondo: AZUL, tinta: 0x10182c});
    aviso('frente', tx + 0.15, tx + 1.8, 2.97, 3.2, -0.2, linea, {fondo: AZUL, tinta: 0x15306a});
    aviso('frente', a0 + 0.7, a1 - 0.75, 2.7, 2.88, -0.2, web, {fondo: AZUL, tinta: 0x0f2350});
  };
  letreroHV(0.08, 4.48, 0.65, 1.85, 'Servicio técnico', 'www.hvportatiles.com - 3212120067');
  letreroHV(4.55, 8.6, 5.05, 6.22, 'Tecnología para todos', 'www.hvportatiles.com - 3112183554');
  caja(8.68, 11.97, 2.62, 3.64, -0.14, 0, 'liso', 0x1b1b1d);
  const N = {fondo: 0x1b1b1d, tinta: 0xf0f0f0};
  aviso('frente', 9.85, 10.85, 3.29, 3.59, -0.16, 'MVB', N);
  aviso('frente', 10.0, 10.75, 3.14, 3.28, -0.16, 'Electrónica', N);
  aviso('frente', 9.5, 11.2, 3.0, 3.12, -0.16, 'SOLUCIONES EN TECNOLOGÍA', N);
  aviso('frente', 9.7, 11.0, 2.87, 2.99, -0.16, 'SERVICIO TÉCNICO', N);
  aviso('frente', 8.8, 10.1, 2.68, 2.83, -0.16, 'mvbelectronica.com', N);
  aviso('frente', 10.95, 11.88, 2.68, 2.83, -0.16, '311 256 3967', N);
  // floodlight over sign 2
  caja(6.48, 6.52, 3.6, 4.02, -0.16, -0.12, 'metal', 0x2a2a2a);
  caja(6.48, 6.52, 3.98, 4.02, -0.5, -0.12, 'metal', 0x2a2a2a);
  caja(6.33, 6.67, 4.0, 4.08, -0.62, -0.4, 'liso', 0xeeeeea);

  // ---------- Front relief: piers, spandrels, lintels ----------
  // storey 2 (white)
  caja(0, 12, 3.65, 3.8, 0, F, 'liso', BLANCO);
  caja(0, 12, 5.58, 5.68, 0, F, 'liso', BLANCO);
  for (const [a, b] of [[0, 0.25], [4.25, 4.65], [8.35, 8.75], [11.8, 12]])
    caja(a, b, 3.8, 5.58, 0, F, 'liso', BLANCO);
  // storey 3
  caja(0, 12, 6.0, 6.75, 0, F, 'concreto', GRIS);
  caja(0, 12, 8.3, 8.45, 0, F, 'concreto', GRIS);
  for (const [a, b] of [[0, 0.35], [4.35, 4.75], [8.4, 8.8], [11.85, 12]])
    caja(a, b, 6.75, 8.3, 0, F, 'concreto', GRIS);
  // storey 4
  caja(0, 12, 8.75, 9.35, 0, F, 'concreto', GRIS);
  caja(0, 12, 10.75, 11.1, 0, F, 'concreto', GRIS2);
  for (const [a, b] of [[0, 0.5], [4.35, 4.75], [8.3, 9.2], [11.2, 12]])
    caja(a, b, 9.35, 10.75, 0, F, 'concreto', GRIS);

  // brown slab bands
  for (const [y0, y1] of [[5.68, 6.0], [8.45, 8.75]]) {
    caja(0, 12, y0, y1, -0.12, F, 'concreto', PARDO);
    caja(0, 12, y1 - 0.05, y1 + 0.01, -0.16, 0, 'concreto', 0x7d7065);
  }
  // projecting planters, left bay
  for (const [y0, y1] of [[6.08, 6.68], [8.82, 9.32]]) {
    caja(0.3, 4.33, y0, y1, -0.3, 0, 'concreto', PARDO2);
    caja(0.26, 4.36, y1 - 0.07, y1, -0.36, 0, 'concreto', 0x81766a);
    caja(0.26, 4.36, y0, y0 + 0.06, -0.34, 0, 'concreto', 0x81766a);
    caja(0.26, 0.34, y0, y1, -0.34, 0, 'concreto', 0x81766a);
    caja(4.28, 4.36, y0, y1, -0.34, 0, 'concreto', 0x81766a);
  }
  // sills of centre and right bays
  caja(4.72, 8.43, 6.68, 6.76, -0.07, F, 'concreto', 0xaaa69c);
  caja(8.78, 11.88, 6.68, 6.76, -0.05, F, 'concreto', 0xaaa69c);
  caja(4.72, 8.33, 9.28, 9.36, -0.07, F, 'concreto', 0xaaa69c);
  caja(9.15, 11.25, 9.28, 9.36, -0.05, F, 'concreto', 0xaaa69c);

  // ---------- Front windows: casement + transom each side, wide centre ----------
  const vano = (a0, a1, y0, y1, s, n, vc, vl) => {
    const yt = y1 - (y1 - y0) * 0.23;
    for (const [b0, b1] of [[a0, a0 + s], [a1 - s, a1]]) {
      ventana('frente', b0, b1, y0, yt, F, {vidrio: vl, marco: MARCO, grosor: 0.06});
      ventana('frente', b0, b1, yt, y1, F, {vidrio: vl, marco: MARCO, grosor: 0.05});
    }
    ventana('frente', a0 + s, a1 - s, y0, y1, F, {vidrio: vc, marco: MARCO, grosor: 0.06, nx: n});
  };
  const reja = (a0, a1, y0, y1, nx, ny) => {
    for (let i = 1; i < nx; i++) {
      const x = a0 + (a1 - a0) * i / nx;
      caja(x - 0.009, x + 0.009, y0, y1, F - 0.05, F, 'metal', 0x4a4e50);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      caja(a0, a1, y - 0.009, y + 0.009, F - 0.05, F, 'metal', 0x4a4e50);
    }
  };
  // storey 2
  vano(0.25, 4.25, 3.8, 5.58, 0.76, 1, PERSIANA, 0x687477);
  vano(4.65, 8.35, 3.8, 5.58, 0.72, 1, 0x96a09b, 0x7d8987);
  vano(8.75, 11.8, 3.8, 5.58, 0.7, 1, 0x74828a, 0x66747b);
  reja(0.25, 1.01, 3.8, 5.58, 6, 10);
  reja(3.49, 4.25, 3.8, 5.58, 6, 10);
  reja(8.75, 11.8, 3.8, 5.58, 20, 10);
  // storey 3
  vano(0.35, 4.35, 6.75, 8.3, 0.72, 1, CORTINA, 0x8d8c80);
  vano(4.75, 8.4, 6.75, 8.3, 0.75, 2, CORTINA, 0x9a9888);
  vano(8.8, 11.85, 6.75, 8.3, 0.65, 2, 0xa2a39b, 0x8f938e);
  // storey 4
  vano(0.5, 4.35, 9.35, 10.75, 0.72, 3, OSCURO, 0x4a555a);
  vano(4.75, 8.3, 9.35, 10.75, 0.7, 2, 0x9c9d8d, 0x8c8f84);
  ventana('frente', 9.2, 11.2, 9.35, 10.75, F, {vidrio: 0x46525a, marco: MARCO, grosor: 0.06, nx: 3});

  // small security cameras on the piers
  for (const x of [4.42, 8.52]) {
    caja(x, x + 0.08, 5.3, 5.38, -0.12, 0, 'metal', 0x2c2c2c);
    caja(x - 0.05, x + 0.13, 5.24, 5.34, -0.28, -0.1, 'metal', 0x3a3a3a);
  }

  // ---------- Roof ----------
  caja(0, 12, 11.1, 11.3, -0.5, ZB, 'concreto', ALERO);
  caja(0, 12, 11.24, 11.34, -0.55, -0.42, 'metal', 0x46423f);
  techo(0.15, 11.85, 0.2, ZB - 0.15, 11.32, 'concreto', 0x6f6c67);
  caja(0, 0.15, 11.3, 11.6, 0.4, ZB, 'concreto', GRIS2);
  caja(11.85, 12, 11.3, 11.6, 0.4, ZB, 'concreto', GRIS2);
  caja(0.15, 11.85, 11.3, 11.6, ZB - 0.15, ZB, 'concreto', GRIS2);
  // access hatch and skylight, set back and not visible from the street
  caja(7.8, 9.8, 11.3, 11.92, 8.5, 11, 'concreto', GRIS);
  caja(7.7, 9.9, 11.92, 12, 8.4, 11.1, 'concreto', ALERO);
  caja(3, 5.4, 11.3, 11.55, 6.5, 9, 'concreto', GRIS2);
  techo(3.1, 5.3, 6.6, 8.9, 11.57, 'vidrio', 0x7f9197);

  // ---------- Back ----------
  for (const [y0, y1] of [[4.3, 5.5], [7.0, 8.2], [9.55, 10.7]]) {
    rejilla(0.5, 11.5, y0, y1, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: 0x6d7a7d, marco: MARCO, nx: 4});
      caja(a0 - 0.05, a1 + 0.05, b0 - 0.1, b0, ZB, ZB + 0.08, 'concreto', 0xaaa69c);
    }, {margenX: 0.45, margenY: 0});
  }
  for (const y of [5.75, 8.5])
    caja(0, 12, y, y + 0.22, ZB, ZB + 0.06, 'concreto', PARDO);
  ventana('fondo', 1.2, 4.2, 1.1, 2.4, 15.42, {vidrio: 0x6d7a7d, marco: MARCO, nx: 3, saliente: 0.03});
  caja(1.1, 4.3, 1.0, 1.1, 15.4, 15.5, 'concreto', 0xaaa69c);
  pano('fondo', 1.2, 4.2, 1.1, 2.4, 15.5, 'vidrio', 0x6d7a7d);
  pano('fondo', 8, 9, 0, 2.2, 15.5, 'metal', 0x3a3d40);
}
