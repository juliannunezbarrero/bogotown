export const medidas = { ancho: 20, fondo: 34.1, alto: 5.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd6, BLANCO2 = 0xcfcfc8, ZOCALO = 0xb9b9b1;
  const MADERA = 0x7a4226, MADERA2 = 0x5c301c, MADERA3 = 0x8d5230;
  const VID = 0x39444a, HIERRO = 0x3a2a22, LAMINA = 0xa3b0ae;
  const F = 0.1;    // front wall plane
  const R = 0.35;   // back plane of the recessed openings
  const H = 2.75;   // top of walls

  // ---------- MASSING ----------
  caja(0, 20, 0, H, R, 10, 'liso', BLANCO);
  // front wall, leaving the three openings recessed
  caja(0, 3.9, 0, H, F, R, 'liso', BLANCO);
  caja(6.0, 7.1, 0, H, F, R, 'liso', BLANCO);
  caja(10.4, 16.0, 0, H, F, R, 'liso', BLANCO);
  caja(17.5, 20, 0, H, F, R, 'liso', BLANCO);
  caja(3.9, 6.0, 2.15, H, F, R, 'liso', BLANCO);
  caja(7.1, 10.4, 2.52, H, F, R, 'liso', BLANCO);
  caja(16.0, 17.5, 2.45, H, F, R, 'liso', BLANCO);
  // stained base
  const zoc = [[0, 3.9], [6.0, 7.1], [10.4, 16.0], [17.5, 20]];
  for (const s of zoc) caja(s[0], s[1], 0, 0.18, F - 0.02, F, 'concreto', ZOCALO);

  // rear body (not visible from the street)
  caja(0, 20, 0, 2.95, 10, 24.5, 'liso', BLANCO2);
  techo(0.2, 19.8, 10.2, 24.3, 2.97, 'concreto', 0x8f8b84);
  caja(0, 0.2, 2.95, 3.2, 10, 24.5, 'liso', BLANCO2);
  caja(19.8, 20, 2.95, 3.2, 10, 24.5, 'liso', BLANCO2);
  caja(0.2, 19.8, 2.95, 3.2, 24.3, 24.5, 'liso', BLANCO2);
  // rear annex
  caja(0, 9.5, 0, 2.7, 24.5, 33.6, 'liso', BLANCO2);
  techo(0, 9.5, 24.5, 33.6, 2.72, 'concreto', 0x8f8b84);

  // ---------- TILED GABLE ROOF ----------
  const ZE = -0.55, YE = 2.62, ZR = 5, YR = 4.75, ZB = 10.1, YB = 2.8;
  const yf = z => YE + (YR - YE) * (z - ZE) / (ZR - ZE);
  const canal = 0x6e4433;
  cuad([0, YE, ZE], [20, YE, ZE], [20, YR, ZR], [0, YR, ZR], 'liso', canal);
  cuad([0, YR, ZR], [20, YR, ZR], [20, YB, ZB], [0, YB, ZB], 'liso', canal);
  // white soffit and eave beam
  cuad([0, YE - 0.05, ZE + 0.02], [20, YE - 0.05, ZE + 0.02], [20, H, F], [0, H, F], 'liso', 0xc4c4bc);
  caja(0, 20, YE - 0.06, YE + 0.01, ZE, ZE + 0.07, 'liso', 0xb9b6ac);
  caja(0, 20, 2.6, 2.84, F - 0.08, F + 0.1, 'liso', BLANCO);
  // gable ends
  for (const x of [0.01, 19.99]) {
    cuad([x, 2.7, F], [x, yf(F), F], [x, YR, ZR], [x, 2.7, ZR], 'liso', BLANCO);
    cuad([x, 2.7, ZR], [x, YR, ZR], [x, YB, 10], [x, 2.7, 10], 'liso', BLANCO);
  }
  // clay cover tiles
  const tejas = [0xa8644a, 0x9a5840, 0xb87556, 0x8a5140, 0xc08466, 0xa05e48, 0x7d4c3c];
  const NC = 70, NR = 9, w = 20 / NC, h = 0.09;
  for (let i = 0; i < NC; i++) {
    const a = i * w + w * 0.06, b = i * w + w * 0.3, c = i * w + w * 0.7, d = i * w + w * 0.94;
    for (let j = 0; j < NR; j++) {
      const z0 = ZE + (ZR - ZE) * j / NR, z1 = ZE + (ZR - ZE) * (j + 1) / NR;
      const y0 = yf(z0) + 0.035, y1 = yf(z1) + 0.005;
      const col = tejas[(i * 5 + j * 3 + ((i * j) % 11)) % tejas.length];
      cuad([a, y0, z0], [b, y0 + h, z0], [b, y1 + h, z1], [a, y1, z1], 'liso', col);
      cuad([b, y0 + h, z0], [c, y0 + h, z0], [c, y1 + h, z1], [b, y1 + h, z1], 'liso', col);
      cuad([c, y0 + h, z0], [d, y0, z0], [d, y1, z1], [c, y1 + h, z1], 'liso', col);
    }
    // back slope, simplified
    const m = (i + 0.5) * w, col = tejas[(i * 3) % tejas.length];
    cuad([a, YR, ZR], [m, YR + h, ZR], [m, YB + h, ZB], [a, YB, ZB], 'liso', col);
    cuad([m, YR + h, ZR], [d, YR, ZR], [d, YB, ZB], [m, YB + h, ZB], 'liso', col);
  }
  // ridge tiles
  for (let i = 0; i < 40; i++) {
    caja(i * 0.5, i * 0.5 + 0.5, YR - 0.05, YR + 0.12 + (i % 2) * 0.025, ZR - 0.13, ZR + 0.13, 'liso', tejas[(i * 4 + 1) % tejas.length]);
  }

  // white volume rising behind the ridge
  caja(8.8, 15.6, 2.7, 5.38, 5.3, 9.2, 'liso', 0xd9d9d4);
  caja(8.75, 15.65, 5.36, 5.45, 5.25, 9.25, 'concreto', 0xc3c3bc);

  // ---------- LEFT WINDOW WITH WOODEN GRILLE ----------
  ventana('frente', 0.3, 3.0, 0.8, 2.35, F, { vidrio: 0x65402b, marco: MADERA, grosor: 0.09, saliente: 0.08, nx: 4, ny: 1 });
  for (let k = 0; k < 4; k++) {
    const a = 0.42 + k * 0.655;
    pano('frente', a, a + 0.5, 0.92, 1.95, F - 0.05, 'liso', k % 2 ? 0x74462c : 0x6a3e27);
  }
  caja(0.15, 3.12, 0.68, 0.78, F - 0.32, F, 'liso', MADERA);
  caja(0.15, 3.12, 2.36, 2.46, F - 0.32, F, 'liso', MADERA);
  for (const x of [0.15, 1.58, 3.02]) caja(x, x + 0.1, 0.72, 2.42, F - 0.32, F - 0.22, 'liso', MADERA);
  for (let k = 1; k < 16; k++) {
    const x = 0.2 + k * 0.18;
    caja(x - 0.01, x + 0.01, 0.75, 2.4, F - 0.28, F - 0.26, 'metal', HIERRO);
  }
  for (const y of [1.25, 1.95]) caja(0.18, 3.08, y, y + 0.03, F - 0.29, F - 0.25, 'liso', MADERA2);

  // ---------- METAL GARAGE DOOR ----------
  caja(3.9, 6.0, 0, 2.15, R - 0.08, R, 'metal', LAMINA);
  caja(3.9, 6.0, 2.09, 2.15, R - 0.13, R - 0.08, 'metal', 0x747d7b);
  caja(3.9, 3.96, 0, 2.1, R - 0.13, R - 0.08, 'metal', 0x747d7b);
  caja(5.94, 6.0, 0, 2.1, R - 0.13, R - 0.08, 'metal', 0x747d7b);
  caja(5.01, 5.05, 0, 2.1, R - 0.11, R - 0.08, 'metal', 0x687270);
  pano('frente', 3.96, 5.01, 1.08, 1.1, R - 0.09, 'metal', 0x87928f);
  pano('frente', 5.05, 5.94, 0.68, 0.7, R - 0.09, 'metal', 0x87928f);
  pano('frente', 5.05, 5.94, 1.38, 1.4, R - 0.09, 'metal', 0x87928f);
  caja(5.1, 5.16, 0.95, 1.1, R - 0.12, R - 0.08, 'metal', 0x444a49);

  // ---------- WOOD AND GLASS ENTRANCE ----------
  caja(7.1, 10.4, 0, 2.52, R - 0.08, R, 'liso', MADERA);
  const P = R - 0.08;
  // perimeter frame
  caja(7.1, 7.2, 0, 2.52, F - 0.03, P, 'liso', MADERA3);
  caja(10.3, 10.4, 0, 2.52, F - 0.03, P, 'liso', MADERA3);
  caja(7.2, 10.3, 2.42, 2.52, F - 0.03, P, 'liso', MADERA3);
  caja(8.97, 9.07, 0, 2.42, F + 0.04, P, 'liso', MADERA3);
  // multi-pane shop window
  ventana('frente', 7.22, 8.95, 0.52, 2.4, P, { vidrio: VID, marco: MADERA3, grosor: 0.06, saliente: 0.07, nx: 5, ny: 6 });
  rejilla(7.22, 8.95, 0.06, 0.48, 3, 1, (a0, a1, y0, y1) => {
    caja(a0 + 0.05, a1 - 0.05, y0 + 0.04, y1 - 0.04, P - 0.03, P, 'liso', MADERA2);
  });
  // discs / stickers seen on the panes
  const cart = [[7.72, 1.72], [8.07, 1.72], [8.4, 1.42], [8.07, 1.1]];
  for (const q of cart) pano('frente', q[0], q[0] + 0.16, q[1], q[1] + 0.16, P - 0.075, 'liso', 0xd8d2c0);
  // double door
  for (const a of [9.09, 9.7]) {
    ventana('frente', a, a + 0.58, 0.5, 2.4, P, { vidrio: 0x30383b, marco: MADERA3, grosor: 0.09, saliente: 0.06 });
    caja(a + 0.08, a + 0.5, 0.1, 0.44, P - 0.03, P, 'liso', MADERA2);
  }
  caja(9.61, 9.65, 0.95, 1.35, P - 0.12, P, 'metal', 0xb09a62);
  caja(9.72, 9.76, 0.95, 1.35, P - 0.12, P, 'metal', 0xb09a62);
  // threshold
  caja(7.1, 10.4, 0, 0.05, F - 0.1, P, 'concreto', 0x9c8a7c);

  // house number
  aviso('frente', 10.58, 11.0, 1.68, 1.88, F - 0.015, '8-90', { fondo: BLANCO, tinta: 0x2b2b2b });

  // ---------- TWO SMALL BARRED WINDOWS ----------
  for (const a of [11.2, 12.48]) {
    const b = a + 1.14;
    ventana('frente', a, b, 1.42, 2.44, F, { vidrio: VID, marco: MADERA, grosor: 0.08, saliente: 0.07, nx: 2, ny: 2 });
    caja(a - 0.04, b + 0.04, 1.36, 1.43, F - 0.2, F, 'liso', MADERA);
    caja(a - 0.04, b + 0.04, 2.43, 2.5, F - 0.2, F, 'liso', MADERA);
    for (let k = 0; k < 7; k++) {
      const x = a + 0.03 + k * (1.08 / 6);
      caja(x - 0.012, x + 0.012, 1.4, 2.46, F - 0.17, F - 0.145, 'metal', HIERRO);
    }
    caja(a, b, 1.9, 1.93, F - 0.18, F - 0.14, 'metal', HIERRO);
  }

  // ---------- RIGHT-HAND WOODEN DOOR ----------
  caja(16.0, 17.5, 0, 2.45, R - 0.06, R, 'liso', MADERA2);
  caja(16.0, 16.1, 0, 2.45, F - 0.03, R - 0.06, 'liso', MADERA);
  caja(17.4, 17.5, 0, 2.45, F - 0.03, R - 0.06, 'liso', MADERA);
  caja(16.1, 17.4, 2.35, 2.45, F - 0.03, R - 0.06, 'liso', MADERA);
  ventana('frente', 16.9, 17.38, 0.9, 2.32, R - 0.06, { vidrio: VID, marco: MADERA, nx: 1, ny: 3 });
  rejilla(16.12, 16.86, 0.1, 2.3, 2, 3, (a0, a1, y0, y1) => {
    caja(a0 + 0.04, a1 - 0.04, y0 + 0.05, y1 - 0.05, R - 0.09, R - 0.06, 'liso', MADERA);
  });

  // ---------- WOODEN RAILING, RIGHT END ----------
  caja(17.95, 19.9, 0, 0.22, F - 0.6, F, 'concreto', 0x9a968c);
  caja(17.95, 19.9, 0.22, 0.32, F - 0.6, F, 'liso', MADERA2);
  caja(17.95, 19.9, 1.1, 1.18, F - 0.6, F - 0.5, 'liso', MADERA2);
  for (let k = 0; k < 13; k++) {
    const x = 17.97 + k * 0.155;
    caja(x, x + 0.05, 0.3, 1.12, F - 0.58, F - 0.53, 'liso', MADERA2);
  }
  for (const x of [17.95, 19.82]) caja(x, x + 0.08, 1.08, 1.18, F - 0.55, F, 'liso', MADERA2);

  // ---------- INFERRED SIDES AND BACK ----------
  // left side: blank party wall; right side: a few plain windows
  for (const z of [2.2, 6.2, 12.5, 16.5, 20.5]) {
    ventana('der', z, z + 1.3, 1.1, 2.2, 20 - 0.07, { vidrio: VID, marco: MADERA, saliente: 0.06, nx: 2, ny: 1 });
    ventana('fondo', 0, 0.01, 0, 0.01, 24.4, { vidrio: VID, marco: MADERA, grosor: 0.002, saliente: 0.001 });
  }
  for (const x of [11.2, 14.0, 16.8]) {
    ventana('fondo', x, x + 1.5, 1.0, 2.2, 24.5, { vidrio: VID, marco: MADERA, nx: 2, ny: 1 });
  }
  ventana('fondo', 1.2, 3.0, 1.0, 2.2, 33.6, { vidrio: VID, marco: MADERA, nx: 2, ny: 1 });
  ventana('fondo', 6.2, 8.0, 1.0, 2.2, 33.6, { vidrio: VID, marco: MADERA, nx: 2, ny: 1 });
  caja(4.1, 5.1, 0, 2.15, 33.6, 33.66, 'liso', MADERA);
}
