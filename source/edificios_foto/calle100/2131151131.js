export const medidas = { ancho: 47.2, fondo: 60.4, alto: 49.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdadad7, AZUL = 0x35527c, OSCURO = 0x1d2b3b, MARCO = 0x8f989f;
  const MARCO_OSC = 0x59636c, GRIS = 0x55585c, NEGRO = 0x17191c, CLARO = 0xc3c9cd;
  const H = 3.5, Y0 = 4, BANDA = 1.1, PANO = 1.775;
  const XL = 16.75, XA = 24.9, XB = 31.9, XT = 42.7, XD = 47.1, XU = 11;
  const ZF = 1.9, ZB = 31, YT = 46, YP = 22.8, YL = 35.4;

  // ---------- main volumes ----------
  caja(0.1, XL, Y0, YL, 0.7, ZB, 'liso', 0xcfd1d0);
  caja(XL, XA, Y0, 18, ZF, ZB, 'liso', 0x3a4450);
  caja(XA, XB, Y0, 18, 3.25, ZB, 'liso', 0x2a333d);
  caja(XB, XT, Y0, 18, ZF, ZB, 'liso', 0x3a4450);
  caja(XU, XT, 18, YT, ZF, ZB, 'liso', 0x3a4450);
  caja(XT, XD, Y0, YP, 1.8, ZB, 'liso', BLANCO);
  caja(5.6, 43.1, 0, 11, ZB, 57.7, 'concreto', 0xc4c3bd);

  // ---------- ground floor ----------
  caja(0.1, XB, 0, Y0, 4.2, ZB, 'liso', 0xd2d2ce);
  caja(XB, XD, 0, Y0, 13, ZB, 'liso', NEGRO);
  caja(46.8, XD, 0, Y0, 1.8, 13, 'liso', 0xc9c9c4);
  caja(XB, 34, 0, Y0, 1.95, 13, 'liso', BLANCO);
  caja(39.7, 41, 0, Y0, 1.95, 3.2, 'liso', BLANCO);
  caja(42, 42.3, 0, Y0, 2.6, 13, 'liso', BLANCO);
  pano('der', 2, 13, 0, 1.5, 34.02, 'liso', GRIS);
  pano('der', 2.65, 13, 0, 1.5, 42.32, 'liso', GRIS);
  pano('izq', 2.65, 13, 0, 1.5, 41.98, 'liso', GRIS);
  pano('frente', 33.3, 34, 0, 1.5, 1.93, 'liso', GRIS);
  // soffits
  const sofito = (x0, x1, z0, z1, c) =>
    cuad([x0, 3.98, z0], [x1, 3.98, z0], [x1, 3.98, z1], [x0, 3.98, z1], 'liso', c);
  sofito(0.1, XL, 0.7, 4.2, 0xb9bab8);
  sofito(XL, XA, ZF, 4.2, 0xb9bab8);
  sofito(XA, XB, 3.2, 4.2, 0xb9bab8);
  sofito(XB, XD, ZF, 13, 0x77797a);
  // colonnade below the left curtain wall
  for (let k = 0; k < 7; k++) {
    const x = 0.2 + k * 2.6;
    caja(x, x + 0.85, 0, Y0, 0.9, 1.8, 'liso', BLANCO);
    if (k < 6) ventana('frente', x + 0.95, x + 2.45, 0.15, 3.5, 4.2, {vidrio: OSCURO, marco: MARCO_OSC, ny: 2});
  }
  caja(23.9, 25.1, 0, Y0, 3.2, 4.2, 'liso', BLANCO);
  caja(23.9, 24.9, 0, Y0, 2, 3.2, 'liso', BLANCO);
  // shopfronts
  ventana('frente', 17.2, 23.8, 0.1, 3.8, 4.2, {vidrio: 0x3f5557, marco: MARCO, nx: 5});
  ventana('frente', 25.2, 31.8, 0.1, 3.8, 4.2, {vidrio: 0x2b3a40, marco: MARCO, nx: 5, ny: 2});
  pano('frente', 18.8, 19.9, 1.5, 2.6, 4.12, 'liso', 0xd8c437);
  pano('frente', 20.05, 20.7, 1.5, 2.6, 4.12, 'liso', 0xd9d6c4);
  // signs
  caja(41, 42.2, 0, 3.75, 2.42, 2.65, 'metal', 0x2c6fa8);
  aviso('frente', 41.08, 42.14, 2.9, 3.65, 2.39, 'EDIFICIO', {fondo: 0x2a78b8, tinta: 0xffffff});
  for (let k = 0; k < 5; k++) {
    pano('frente', 41.15, 42.05, 0.65 + k * 0.42, 0.93 + k * 0.42, 2.39, 'liso', k % 2 ? 0x8fc0e2 : 0x5ba1d3);
  }
  caja(46, 46.85, 1, 3.3, 1.95, 2.1, 'liso', 0x1b2a4a);
  aviso('frente', 46.05, 46.8, 1.1, 3.2, 1.92, 'PARQUEADERO', {fondo: 0x1b2a4a, tinta: 0xffffff});

  // ---------- left curtain wall ----------
  ventana('frente', 0.1, XL, Y0, YL, 0.7, {vidrio: AZUL, marco: MARCO, nx: 10, ny: 18, grosor: 0.06});
  ventana('der', 0.7, ZF, Y0, YL, XL, {vidrio: OSCURO, marco: MARCO_OSC, ny: 18});
  ventana('izq', 0.7, 7, Y0, YL, 0.1, {vidrio: AZUL, marco: MARCO, nx: 4, ny: 18, saliente: 0.05});
  for (let i = 0; i < 9; i++) {
    const y = Y0 + i * H + BANDA;
    for (let k = 0; k < 3; k++) {
      ventana('izq', 9.5 + k * 7, 14 + k * 7, y, y + 1.9, 0.1, {vidrio: OSCURO, marco: MARCO, nx: 2, saliente: 0.05});
    }
  }

  // ---------- right glass tower ----------
  const op = {vidrio: 0x2d5080, marco: CLARO, ny: 11, grosor: 0.08};
  ventana('frente', XT, 44.4, Y0, YP, 1.8, op);
  ventana('frente', 44.4, 46.25, Y0, YP, 1.8, op);
  ventana('frente', 46.25, XD, Y0, YP, 1.8, op);

  // ---------- banded front ----------
  const fila = (cara, a0, a1, y, p, n, vidrio) => {
    ventana(cara, a0, a1, y, y + H - BANDA, p, {vidrio, marco: MARCO, nx: n, grosor: 0.05, saliente: 0.05});
    const t0 = y + 0.6, t1 = y + 0.66;
    if (cara === 'frente') caja(a0, a1, t0, t1, p - 0.05, p + 0.02, 'metal', MARCO);
    else if (cara === 'fondo') caja(a0, a1, t0, t1, p - 0.02, p + 0.05, 'metal', MARCO);
    else if (cara === 'der') caja(p - 0.02, p + 0.05, t0, t1, a0, a1, 'metal', MARCO);
    else caja(p - 0.05, p + 0.02, t0, t1, a0, a1, 'metal', MARCO);
  };
  for (let i = 0; i < 12; i++) {
    const y = Y0 + i * H, v = y + BANDA;
    if (i < 4) {
      caja(XL, XA, y, v, 1.78, 2, 'liso', BLANCO);
      caja(XB, XT, y, v, 1.78, 2, 'liso', BLANCO);
      fila('frente', XL, XA, v, ZF, 5, i < 2 ? 0x243447 : 0x2c4260);
      fila('frente', XB, XT, v, ZF, 6, AZUL);
    } else {
      const x0 = i >= 9 ? XU : XL;
      if (i < 6) caja(XL, XT, y, v, 1.78, 2, 'liso', BLANCO);
      else caja(XU - 0.12, XT + 0.12, y, v, 1.78, ZB + 0.12, 'liso', BLANCO);
      fila('frente', x0, XT, v, ZF, Math.round((XT - x0) / PANO), AZUL);
    }
    if (i >= 5) fila('der', ZF, ZB, v, XT, 16, 0x2b4364);
    if (i >= 9) fila('izq', ZF, ZB, v, XU, 14, 0x2b4364);
    if (i >= 2) {
      if (i < 6) caja(XU, XT, y, v, ZB - 0.05, ZB + 0.12, 'liso', BLANCO);
      fila('fondo', XU, XT, v, ZB, 9, 0x2b4364);
      if (i < 9) ventana('fondo', 2, 9, v, v + 1.9, ZB, {vidrio: OSCURO, marco: MARCO, nx: 3});
    }
  }

  // ---------- leaning glass recess ----------
  const zp = y => 3.2 - (y - Y0) * (1.3 / 14);
  cuad([XA, Y0, zp(Y0)], [XB, Y0, zp(Y0)], [XB, 18, zp(18)], [XA, 18, zp(18)], 'vidrio', 0x1f3047);
  pano('der', ZF, 3.25, Y0, 18, XA + 0.02, 'vidrio', OSCURO);
  pano('izq', ZF, 3.25, Y0, 18, XB - 0.02, 'vidrio', OSCURO);
  for (let k = 0; k <= 4; k++) {
    const x = XA + 0.05 + k * (XB - XA - 0.1) / 4;
    cuad([x - 0.035, Y0, zp(Y0) - 0.03], [x + 0.035, Y0, zp(Y0) - 0.03],
      [x + 0.035, 18, zp(18) - 0.03], [x - 0.035, 18, zp(18) - 0.03], 'metal', MARCO);
  }
  for (let k = 0; k <= 8; k++) {
    const a = Math.min(Y0 + k * 1.75, 17.93), b = a + 0.07;
    cuad([XA, a, zp(a) - 0.035], [XB, a, zp(a) - 0.035],
      [XB, b, zp(b) - 0.035], [XA, b, zp(b) - 0.035], 'metal', MARCO);
  }

  // ---------- open awning windows ----------
  const abierta = (x, y1, p, w, h) => {
    const z = p - 0.04, s = 0.5;
    cuad([x, y1, z], [x + w, y1, z], [x + w, y1 - h, z - s], [x, y1 - h, z - s], 'vidrio', 0x47607f);
    cuad([x, y1 - h, z - s], [x + w, y1 - h, z - s], [x + w, y1 - h + 0.07, z - s + 0.02],
      [x, y1 - h + 0.07, z - s + 0.02], 'metal', CLARO);
  };
  const dx = (XL - 0.1) / 10, dy = (YL - Y0) / 18;
  [[7, 6], [7, 7], [7, 9], [8, 11], [5, 11], [3, 10], [7, 16], [5, 16], [2, 8]].forEach(c =>
    abierta(0.1 + c[0] * dx + 0.05, Y0 + (c[1] + 1) * dy, 0.7, dx - 0.1, dy - 0.1));
  const px = (XT - XL) / 15, pu = (XT - XU) / 18;
  [[1, 7], [4, 8], [6, 8], [7, 8], [11, 8]].forEach(c =>
    abierta(XL + c[0] * px + 0.05, Y0 + (c[1] + 1) * H - 0.05, ZF, px - 0.1, 1.65));
  [[7, 9], [10, 9], [11, 9], [15, 9], [5, 10], [8, 10], [12, 10], [9, 11], [14, 11]].forEach(c =>
    abierta(XU + c[0] * pu + 0.05, Y0 + (c[1] + 1) * H - 0.05, ZF, pu - 0.1, 1.65));
  abierta(XB + 4 * 1.8 + 0.05, 17.95, ZF, 1.7, 1.65);
  // open windows on the right side
  [[3, 6], [6, 7], [3, 8], [9, 8], [5, 9], [11, 10], [2, 10]].forEach(c => {
    const w = (ZB - ZF) / 16, z = ZF + c[0] * w + 0.05, y = Y0 + (c[1] + 1) * H - 0.05, x = XT + 0.04;
    cuad([x, y, z], [x, y, z + w - 0.1], [x + 0.5, y - 1.65, z + w - 0.1], [x + 0.5, y - 1.65, z], 'vidrio', 0x47607f);
  });

  // ---------- roofs ----------
  caja(XU - 0.12, XT + 0.12, YT, 46.6, 1.78, ZB + 0.12, 'liso', BLANCO);
  techo(XU + 0.3, XT - 0.3, 2.3, ZB - 0.3, 46.62, 'concreto', 0x8d8d89);
  baranda('frente', XU, XT, 46.6, 1.95, {alto: 1, color: 0xb4b9bc, cada: 1.8});
  baranda('fondo', XU, XT, 46.6, ZB, {alto: 1, color: 0xb4b9bc, cada: 2.5});
  baranda('izq', ZF, ZB, 46.6, XU, {alto: 1, color: 0xb4b9bc, cada: 2});
  baranda('der', ZF, ZB, 46.6, XT, {alto: 1, color: 0xb4b9bc, cada: 1.8});
  // set-back machine room
  caja(24, 40, 46.6, 49.5, 12, 26, 'liso', 0xd0d1ce);
  caja(23.8, 40.2, 49.5, 49.8, 11.8, 26.2, 'liso', BLANCO);
  ventana('frente', 26, 38, 47.4, 49, 12, {vidrio: AZUL, marco: MARCO, nx: 7});
  ventana('der', 14, 24, 47.4, 49, 40, {vidrio: AZUL, marco: MARCO, nx: 6});
  for (let k = 0; k < 3; k++) caja(14 + k * 3, 16 + k * 3, 46.6, 48, 18, 20.5, 'metal', 0x9ba0a2);
  // left block roof and right terrace
  techo(0.3, XU - 0.15, 0.9, ZB - 0.2, YL + 0.02, 'concreto', 0x8d8d89);
  techo(XT + 0.15, XD - 0.15, 2, ZB - 0.2, YP + 0.02, 'concreto', 0x94948f);
  baranda('frente', XT, XD, YP, 1.9, {alto: 1.1, color: 0x9da3a6, cada: 0.9});
  baranda('der', 1.9, ZB, YP, 47.03, {alto: 1.1, color: 0x9da3a6, cada: 1.5});

  // ---------- low rear volume ----------
  techo(5.8, 42.9, ZB + 0.2, 57.5, 11.02, 'concreto', 0x858580);
  for (let i = 0; i < 3; i++) {
    const y = 1.1 + i * 3.5;
    rejilla(6.5, 42.2, y, y + 1.7, 7, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 57.7, {vidrio: OSCURO, marco: MARCO, nx: 2});
    }, {margenX: 0.5, margenY: 0});
  }
  baranda('fondo', 5.7, 43, 11, 57.6, {alto: 1, color: 0x9da3a6, cada: 2.5});
}
