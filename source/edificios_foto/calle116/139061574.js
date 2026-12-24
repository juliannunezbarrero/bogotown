export const medidas = { ancho: 18.7, fondo: 20.4, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x55585a, OSC = 0x25282a, NEGRO = 0x151617, ROJO = 0x9e2632, ROJO2 = 0x7d1c27;
  const VERDE = 0x1f7a48, VERDE2 = 0x2f9a5e, VERDE3 = 0x155a35, CREMA = 0xcfc6b0;
  const MAD = 0x6e3d28, MAD2 = 0x854b31, CARA = 0xe9e6dd, VID = 0x35424a, CUB = 0x8b8d8c;
  const F = 0.4, D = 1.2, R = 18.5, ZB = 11.1, HL = 7.0, HR = 7.3, XC = 16.8, ZC = 3.5;

  // ---------- main volumes ----------
  caja(0, 10.1, 0, HL, F, ZB, 'concreto', 0x85847f);
  caja(10.1, XC, 0, HR, D, ZB, 'liso', GRIS);
  caja(XC, R, 0, HR, ZC, ZB, 'liso', GRIS);
  caja(0, 6, 0, 5.2, ZB, 15.8, 'ladrillo', 0x8f5a42);
  caja(6, 7.8, 0, 4.4, ZB, 15.8, 'ladrillo', 0x8f5a42);
  caja(0, 6, 0, 4.4, 15.8, 17.7, 'ladrillo', 0x8f5a42);
  caja(0, 3, 0, 3.6, 17.7, 20.3, 'concreto', 0x9a958a);

  // ---------- chamfered corner ----------
  const L = Math.hypot(R - XC, ZC - D), nx = (ZC - D) / L, nz = -(R - XC) / L;
  const chaf = (t0, t1, y0, y1, o, mat, col) => {
    const P = (t, y) => [XC + (R - XC) * t + nx * o, y, D + (ZC - D) * t + nz * o];
    cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
  };
  chaf(0, 1, 0, 4.0, 0, 'liso', OSC);
  chaf(0, 1, 4.0, 4.25, 0, 'liso', CREMA);
  chaf(0, 1, 4.25, 7.5, 0, 'liso', VERDE);
  chaf(0.06, 0.48, 0.15, 3.1, 0.03, 'vidrio', VID);
  chaf(0.52, 0.94, 0.15, 3.1, 0.03, 'vidrio', VID);
  chaf(0.46, 0.54, 0.1, 3.2, 0.05, 'metal', NEGRO);
  chaf(0, 1, 7.42, 7.5, 0.03, 'liso', NEGRO);
  for (let i = 0; i < 5; i++) {
    chaf(0.08 + i * 0.18, 0.2 + i * 0.18, 4.6 + (i % 3) * 0.8, 5.1 + (i % 3) * 0.8, 0.02, 'liso', i % 2 ? VERDE2 : VERDE3);
  }
  cuad([XC, HR, D], [R, HR, ZC], [XC, HR, ZC], [XC, HR, (D + ZC) / 2], 'concreto', CUB);

  // ---------- parapets and roofs ----------
  techo(0.15, 9.95, 0.6, ZB - 0.15, HL + 0.02, 'metal', CUB);
  techo(10.25, XC, D + 0.15, ZB - 0.15, HR + 0.02, 'metal', 0x7d807f);
  caja(0, 0.15, HL, 7.3, F, ZB, 'concreto', 0x77766f);
  caja(0, 10.1, HL, 7.3, ZB - 0.15, ZB, 'concreto', 0x77766f);
  caja(9.95, 10.15, HL, 7.5, F, ZB, 'concreto', 0x77766f);
  caja(10.1, XC, HR, 7.5, D, D + 0.15, 'liso', VERDE3);
  caja(R - 0.15, R, HR, 7.5, ZC, ZB, 'liso', OSC);
  caja(10.1, R, HR, 7.5, ZB - 0.15, ZB, 'liso', OSC);
  for (let i = 1; i < 14; i++) caja(0.15, 9.95, HL, HL + 0.07, 2.6 + i * 0.58, 2.65 + i * 0.58, 'metal', 0x9a9c9b);
  for (let i = 0; i < 3; i++) {
    caja(11.4 + i * 2, 12.6 + i * 2, HR, HR + 0.2, 5, 8.5, 'metal', 0x6b6e6f);
    techo(11.5 + i * 2, 12.5 + i * 2, 5.1, 8.4, HR + 0.21, 'vidrio', 0x7c929c);
  }
  // rooftop equipment seen above the black sign
  caja(1.2, 2.5, HL, 8.2, 1.2, 2.6, 'liso', NEGRO);
  caja(2.5, 3.5, HL, 8.05, 1.3, 2.5, 'liso', 0xc9cbca);
  caja(6.4, 7.6, HL, 7.9, 7, 8.4, 'metal', 0xa5a8a8);
  caja(3.6, 4.0, HL, 8.1, 8.6, 9.0, 'metal', 0x909393);
  techo(0.1, 5.9, ZB, 15.7, 5.22, 'metal', CUB);
  techo(6, 7.7, ZB, 15.7, 4.42, 'metal', CUB);
  techo(0.1, 5.9, 15.8, 17.6, 4.42, 'metal', CUB);
  techo(0.1, 2.9, 17.7, 20.2, 3.62, 'metal', CUB);

  // ---------- Mercagan: upper facade ----------
  caja(0, 5.3, 4.8, 6.4, 0.22, F, 'metal', 0x5e6367);
  for (let i = 0; i < 10; i++) caja(0, 5.3, 4.9 + i * 0.15, 4.95 + i * 0.15, 0.18, 0.22, 'metal', 0x747a7e);
  caja(0, 5.3, 6.4, 7.35, 0.1, F + 0.15, 'liso', NEGRO);
  aviso('frente', 0.15, 5.15, 6.47, 7.28, 0.08, 'Carnes & Hamburguesas', { fondo: NEGRO, tinta: 0xf2f0ea });

  // timber tower
  caja(5.3, 10.1, 4.6, 8.55, -0.1, 2.6, 'liso', MAD);
  for (let i = 0; i < 16; i++) {
    const y = 4.72 + i * 0.24, c = i % 3 === 0 ? 0x74402b : MAD2;
    caja(5.3, 10.1, y, y + 0.16, -0.15, -0.1, 'liso', c);
    pano('der', -0.1, 2.6, y, y + 0.16, 10.12, 'liso', c);
    pano('izq', -0.1, 2.6, y, y + 0.16, 5.28, 'liso', c);
  }
  caja(5.3, 10.1, 8.5, 8.6, -0.15, 2.6, 'liso', 0x4b2a1d);
  aviso('frente', 6.1, 8.15, 5.95, 6.75, -0.18, 'merca', { fondo: MAD, tinta: 0x0e0e0e });
  aviso('frente', 8.15, 9.5, 5.95, 6.75, -0.18, 'gán', { fondo: MAD, tinta: 0xd32535 });
  aviso('frente', 6.9, 8.7, 5.55, 5.88, -0.18, 'PARRILLA', { fondo: MAD, tinta: 0x0e0e0e });
  const trazo = (x0, y0, x1, y1, w, c) =>
    cuad([x0, y0, -0.18], [x0 + w, y0, -0.18], [x1 + w, y1, -0.18], [x1, y1, -0.18], 'liso', c);
  trazo(6.45, 7.2, 6.75, 7.95, 0.24, 0xc92334);
  trazo(7.15, 7.4, 6.75, 7.95, 0.24, 0xc92334);
  trazo(7.15, 7.4, 7.65, 7.95, 0.24, 0xc92334);
  trazo(7.95, 7.2, 7.65, 7.95, 0.24, 0xc92334);
  cuad([6.4, 6.85, -0.18], [8.0, 7.1, -0.18], [8.0, 7.2, -0.18], [6.4, 6.93, -0.18], 'liso', NEGRO);
  cuad([8.0, 7.1, -0.18], [9.4, 6.8, -0.18], [9.4, 6.86, -0.18], [8.0, 7.2, -0.18], 'liso', NEGRO);

  // red awning
  inclinado(0, 10.1, 3.65, -1.4, 4.9, F, 'liso', ROJO);
  cuad([0, 3.62, -1.4], [10.1, 3.62, -1.4], [10.1, 4.86, F], [0, 4.86, F], 'liso', ROJO2);
  caja(0, 10.1, 3.35, 3.67, -1.42, -1.36, 'liso', ROJO2);
  for (const x of [0.01, 10.09]) {
    cuad([x, 3.4, -1.4], [x, 3.4, F], [x, 4.9, F], [x, 3.65, -1.4], 'liso', ROJO2);
  }
  for (let i = 1; i < 8; i++) {
    const x = i * 10.1 / 8;
    cuad([x - 0.02, 3.67, -1.4], [x + 0.02, 3.67, -1.4], [x + 0.02, 4.92, F], [x - 0.02, 4.92, F], 'liso', ROJO2);
  }

  // Mercagan ground floor
  pano('frente', 0, 10.1, 0, 4.6, F - 0.02, 'liso', OSC);
  caja(0, 10.1, 0, 0.12, -1.3, F, 'concreto', 0x6d6a65);
  ventana('frente', 0.25, 1.35, 0.15, 3.2, F - 0.03, { vidrio: VID, marco: NEGRO, ny: 2 });
  ventana('frente', 1.4, 2.5, 0.15, 3.2, F - 0.03, { vidrio: VID, marco: NEGRO, ny: 2 });
  caja(1.24, 1.3, 1.0, 1.6, F - 0.16, F, 'metal', 0xb5b5b0);
  caja(1.45, 1.51, 1.0, 1.6, F - 0.16, F, 'metal', 0xb5b5b0);
  rejilla(2.8, 9.9, 0.4, 3.25, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, F - 0.03, { vidrio: VID, marco: 0x1b1c1d, nx: 2 });
  }, { margenX: 0.08, margenY: 0 });
  for (const x of [0.05, 2.65, 5.1, 7.6, 9.95]) caja(x, x + 0.1, 0, 3.6, -1.3, -1.2, 'metal', NEGRO);
  // low pale panels with planting
  caja(2.75, 9.95, 0.1, 0.45, -1.28, -0.85, 'liso', 0x3a3a39);
  for (let i = 0; i < 7; i++) {
    const x = 2.8 + i * 1.02;
    caja(x, x + 0.96, 0.45, 1.3, -1.25, -1.2, 'liso', 0xb4beb6);
  }
  caja(2.75, 9.95, 0.45, 1.4, -1.18, -0.87, 'liso', 0x26381f);
  for (let i = 0; i < 34; i++) {
    const x = 2.78 + i * 0.21, h = 1.55 + ((i * 7) % 5) * 0.11;
    caja(x, x + 0.17, 1.3, h, -1.15 + (i % 3) * 0.05, -0.92, 'liso', [0x3f6130, 0x2f4d26, 0x547a3b][i % 3]);
  }

  // ---------- El Irish: front mural ----------
  const pared = (cara, a0, a1, y0, y1, o, col) =>
    pano(cara, a0, a1, y0, y1, cara === 'frente' ? D - o : R + o, 'liso', col);
  const punto = (cara, a, y, o) => cara === 'frente' ? [a, y, D - o] : [R + o, y, a];
  const elipse = (cara, cx, cy, rx, ry, o, col, d0 = -90, d1 = 90, n = 10) => {
    for (let i = 0; i < n; i++) {
      const t0 = (d0 + (d1 - d0) * i / n) * Math.PI / 180, t1 = (d0 + (d1 - d0) * (i + 1) / n) * Math.PI / 180;
      const w0 = rx * Math.cos(t0), w1 = rx * Math.cos(t1), y0 = cy + ry * Math.sin(t0), y1 = cy + ry * Math.sin(t1);
      cuad(punto(cara, cx - w0, y0, o), punto(cara, cx + w0, y0, o), punto(cara, cx + w1, y1, o), punto(cara, cx - w1, y1, o), 'liso', col);
    }
  };
  const poli = (cara, q, o, col) =>
    cuad(...q.map(v => punto(cara, v[0], v[1], o)), 'liso', col);

  pared('frente', 10.1, XC, 4.25, 7.5, 0.02, VERDE);
  for (let i = 0; i < 9; i++) {
    elipse('frente', 10.5 + i * 0.73, 4.75 + ((i * 5) % 4) * 0.75, 0.24, 0.24, 0.03, i % 2 ? VERDE2 : VERDE3, -90, 90, 6);
  }
  // man with cap and beers
  poli('frente', [[11.5, 4.27], [14.0, 4.27], [13.5, 5.2], [12.1, 5.3]], 0.04, NEGRO);
  elipse('frente', 12.75, 6.05, 0.72, 0.95, 0.045, 0x1c1a1a);
  elipse('frente', 12.7, 5.95, 0.58, 0.88, 0.055, CARA);
  elipse('frente', 12.75, 6.75, 0.98, 0.6, 0.065, 0x7e2b2c, 0, 90, 6);
  poli('frente', [[11.75, 6.55], [13.65, 6.65], [13.7, 6.85], [11.8, 6.8]], 0.075, 0x3a1718);
  elipse('frente', 12.45, 6.2, 0.21, 0.19, 0.075, NEGRO, -90, 90, 6);
  elipse('frente', 13.0, 6.2, 0.21, 0.19, 0.075, NEGRO, -90, 90, 6);
  pared('frente', 12.45, 13.0, 6.2, 6.26, 0.08, NEGRO);
  pared('frente', 12.5, 12.95, 5.45, 5.52, 0.075, 0x7e2b2c);
  poli('frente', [[12.68, 5.72], [12.86, 5.72], [12.8, 6.1], [12.72, 6.1]], 0.075, 0x9a958c);
  for (let i = 0; i < 2; i++) {
    const x = 10.65 + i * 0.62;
    pared('frente', x, x + 0.5, 4.45, 5.35, 0.08, 0xd99422);
    pared('frente', x + 0.08, x + 0.16, 4.55, 5.25, 0.085, 0xf0c25a);
    pared('frente', x - 0.03, x + 0.53, 5.35, 5.58, 0.085, 0xf5eeda);
  }
  // man with round glasses
  poli('frente', [[14.1, 4.27], [16.75, 4.27], [16.2, 5.15], [14.8, 5.2]], 0.04, NEGRO);
  poli('frente', [[15.2, 4.6], [15.6, 4.6], [15.8, 5.2], [15.0, 5.2]], 0.05, 0xe8e6e0);
  elipse('frente', 15.4, 6.4, 0.82, 0.92, 0.045, NEGRO);
  elipse('frente', 15.43, 6.0, 0.6, 0.85, 0.055, CARA);
  elipse('frente', 15.35, 6.85, 0.7, 0.42, 0.065, NEGRO, -40, 90, 6);
  for (const x of [15.16, 15.7]) {
    elipse('frente', x, 6.2, 0.23, 0.23, 0.07, 0x9c2b2e, -90, 90, 8);
    elipse('frente', x, 6.2, 0.16, 0.16, 0.08, 0xd8d5cc, -90, 90, 8);
    elipse('frente', x, 6.2, 0.06, 0.07, 0.085, NEGRO, -90, 90, 4);
  }
  pared('frente', 15.2, 15.65, 5.5, 5.56, 0.07, 0x5a3030);
  pared('frente', 15.4, 15.47, 5.75, 6.1, 0.07, 0x8d8980);
  pared('frente', 10.1, XC, 7.42, 7.5, 0.05, NEGRO);

  // striped awning over the hedge
  inclinado(10.1, XC, 3.45, -1.2, 4.22, D, 'liso', 0x2c4638);
  cuad([10.1, 3.42, -1.2], [XC, 3.42, -1.2], [XC, 4.19, D], [10.1, 4.19, D], 'liso', 0x22352b);
  for (let i = 0; i < 17; i++) {
    const x = 10.1 + i * 6.7 / 17;
    if (i % 2 === 0) {
      cuad([x, 3.47, -1.2], [x + 0.39, 3.47, -1.2], [x + 0.39, 4.24, D], [x, 4.24, D], 'liso', 0x9caaa0);
    }
    pano('frente', x, x + 0.394, 3.22, 3.47, -1.21, 'liso', i % 2 ? 0x1f4a35 : 0xb9c3ba);
  }
  caja(10.1, XC, 3.38, 3.46, -1.2, -1.14, 'metal', NEGRO);
  caja(10.12, 10.2, 0, 3.45, -1.2, -1.12, 'metal', NEGRO);
  caja(13.4, 13.48, 0, 3.45, -0.6, -0.52, 'metal', NEGRO);
  caja(XC - 0.08, XC, 0, 3.45, -1.2, -1.12, 'metal', NEGRO);

  // El Irish ground floor, planter and hedge
  caja(10.1, XC, 0, 0.1, -1.2, D, 'concreto', 0x6d6a65);
  pano('frente', 10.1, XC, 0.1, 4.22, D - 0.02, 'liso', OSC);
  rejilla(10.3, 15.6, 0.3, 3.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, D - 0.03, { vidrio: VID, marco: NEGRO, nx: 2, ny: 2 });
  }, { margenX: 0.07, margenY: 0 });
  ventana('frente', 15.7, 16.65, 0.12, 3.0, D - 0.03, { vidrio: VID, marco: 0x3d2a20, ny: 2 });
  caja(10.25, 15.6, 0, 1.2, -1.1, -0.4, 'liso', 0x85452c);
  for (let i = 0; i < 6; i++) caja(10.25, 15.6, 0.08 + i * 0.19, 0.22 + i * 0.19, -1.14, -1.1, 'liso', i % 2 ? 0x9a5335 : 0x8f4b30);
  caja(10.3, 15.55, 1.15, 2.95, -0.98, -0.45, 'liso', 0x263d1d);
  for (let j = 0; j < 7; j++) for (let i = 0; i < 20; i++) {
    const k = (i * 7 + j * 11) % 5, x = 10.28 + i * 0.263, y = 1.17 + j * 0.26;
    caja(x, x + 0.22, y, y + 0.2 + (k % 3) * 0.03, -1.03 - k * 0.025, -0.9, 'liso', [0x36562a, 0x456b32, 0x2b4722, 0x527a3a, 0x3c5f2d][k]);
  }

  // ---------- right side: mural, El Irish facade ----------
  pared('der', ZC, 7.2, 4.25, 7.5, 0.015, VERDE);
  for (let i = 0; i < 6; i++) elipse('der', 3.85 + i * 0.6, 4.7 + ((i * 3) % 4) * 0.75, 0.24, 0.25, 0.025, i % 2 ? VERDE2 : VERDE3, -90, 90, 6);
  poli('der', [[4.1, 4.27], [6.7, 4.27], [6.1, 5.15], [4.8, 5.2]], 0.035, NEGRO);
  poli('der', [[5.1, 4.3], [5.7, 4.3], [5.95, 5.2], [4.95, 5.2]], 0.045, 0xa83232);
  elipse('der', 5.35, 6.1, 0.78, 0.9, 0.04, NEGRO);
  elipse('der', 5.35, 5.9, 0.62, 0.88, 0.05, CARA);
  elipse('der', 5.4, 6.6, 0.98, 0.72, 0.06, 0xa58a3c, 0, 90, 6);
  poli('der', [[4.25, 6.45], [6.35, 6.45], [6.4, 6.68], [4.4, 6.72]], 0.07, 0x5e4c22);
  for (let i = 0; i < 4; i++) pared('der', 4.8 + i * 0.33, 4.88 + i * 0.33, 6.72, 7.1, 0.07, 0x6f5b2a);
  for (const z of [5.1, 5.62]) {
    pared('der', z - 0.14, z + 0.14, 6.2, 6.27, 0.065, NEGRO);
    elipse('der', z, 6.07, 0.09, 0.06, 0.065, NEGRO, -90, 90, 4);
  }
  pared('der', 5.34, 5.4, 5.65, 6.05, 0.065, 0x8d8980);
  pared('der', 5.15, 5.6, 5.4, 5.47, 0.065, 0x8c3a3a);
  pared('der', ZC, ZB, 4.0, 4.25, 0.03, CREMA);
  pared('der', 7.2, ZB, 4.25, 7.5, 0.015, 0x44494b);
  aviso('der', 7.9, 10.4, 6.35, 7.15, R + 0.04, 'El Irish', { fondo: 0x44494b, tinta: 0xf4f2ec });
  ventana('der', 7.45, 9.05, 4.4, 6.1, R + 0.02, { vidrio: 0x2c3438, marco: NEGRO, nx: 4, ny: 3 });
  ventana('der', 9.3, 10.9, 4.4, 6.1, R + 0.02, { vidrio: 0x2c3438, marco: NEGRO, nx: 4, ny: 3 });
  for (const z of [7.2, 9.1, 10.95]) caja(R, R + 0.09, 4.25, 7.5, z, z + 0.14, 'liso', 0x373b3d);
  pared('der', ZC, ZB, 0, 4.0, 0.015, OSC);
  rejilla(3.65, 10.95, 0.2, 3.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, R + 0.02, { vidrio: VID, marco: NEGRO, nx: 2, ny: 2 });
  }, { margenX: 0.08, margenY: 0 });

  // ---------- back and hidden sides ----------
  rejilla(8.2, 18.1, 4.5, 6.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: 0x393c3e, nx: 2 });
  }, { margenX: 0.5, margenY: 0 });
  caja(12.4, 13.5, 0, 2.3, ZB - 0.05, ZB + 0.03, 'metal', 0x595c5d);
  ventana('fondo', 3.7, 5.3, 1.6, 2.9, 17.7, { vidrio: VID, marco: 0x393c3e, nx: 2 });
  ventana('fondo', 6.4, 7.4, 1.6, 2.9, 15.8, { vidrio: VID, marco: 0x393c3e });
  ventana('der', 12.2, 13.6, 1.6, 2.9, 7.8, { vidrio: VID, marco: 0x393c3e, nx: 2 });
  caja(1.0, 2.0, 0, 2.2, 20.25, 20.34, 'metal', 0x595c5d);
}
