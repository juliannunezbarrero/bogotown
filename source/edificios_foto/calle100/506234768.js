export const medidas = { ancho: 43.8, fondo: 28.2, alto: 33.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x85858a, GRIS2 = 0x77777c, JUNTA = 0x4a4a4e, OSC = 0x23262b;
  const VID = 0x5d7085, VIDB = 0x475564, VIDL = 0x39434e, FIN = 0x33363b, LUZ = 0x9a9da2;
  const NEGRO = 0x1b1c20, PISO = 0x5c5e61;
  const H0 = 1.2, H1 = 4.6, H2 = 6.6, ALT = 3.3, N = 7, HT = H2 + N * ALT, HP = 31.3;
  const XB = 32.5, XP = 41.6, XD = 43.7, ZC = 0.7, ZB = 0.1, ZG = 1.5, ZF = 28.1, XI = 0.15;

  // ---------- main volumes ----------
  caja(XI, XD, 0, H1, ZG, ZF, 'concreto', 0x6b6b6e);
  caja(0, 43.8, 0, H0, 0.6, ZG, 'concreto', PISO);
  caja(XI, XP, H2, HT, ZC, 27.7, 'vidrio', VID);
  caja(XB, XP, H2, HT, ZB, ZC, 'vidrio', VIDB);
  caja(XP, XD, 0, HT, 0, ZF, 'liso', GRIS);
  caja(XI, XP, H2, HT, 27.6, ZF, 'concreto', 0x8a8a8c);

  // ---------- concrete plinth with long recessed slots ----------
  caja(0, XD, H1, H2, 0.35, ZF, 'liso', GRIS2);
  caja(0, XD, H1, 5.05, 0, 0.35, 'liso', GRIS);
  caja(0, XD, 5.75, H2, 0, 0.35, 'liso', GRIS);
  caja(0, 0.9, 5.05, 5.75, 0, 0.35, 'liso', GRIS);
  caja(11.1, 24.7, 5.05, 5.75, 0, 0.35, 'liso', GRIS);
  caja(41.7, XD, 5.05, 5.75, 0, 0.35, 'liso', GRIS);
  techo(0, XB, 0, ZC, H2 + 0.01, 'liso', GRIS2);
  cuad([0, H1 - 0.01, 0], [XD, H1 - 0.01, 0], [XD, H1 - 0.01, ZG], [0, H1 - 0.01, ZG], 'liso', 0x55565a);
  for (let i = 1; i < 21; i++) {
    const x = i * 2.12 - 0.35;
    const enRanura = (x > 0.9 && x < 11.1) || (x > 24.7 && x < 41.7);
    if (enRanura) {
      pano('frente', x, x + 0.03, H1, 5.05, -0.01, 'liso', JUNTA);
      pano('frente', x, x + 0.03, 5.75, H2, -0.01, 'liso', JUNTA);
      pano('frente', x, x + 0.03, 5.05, 5.75, 0.34, 'liso', JUNTA);
    } else {
      pano('frente', x, x + 0.03, H1, H2, -0.01, 'liso', JUNTA);
    }
  }
  pano('frente', 0, XD, 4.83, 4.86, -0.01, 'liso', JUNTA);

  // ---------- main curtain wall ----------
  const nc = 19, dx = (XB - XI) / nc;
  for (let i = 0; i <= nc; i++) {
    const x = Math.min(XI + i * dx, XB - 0.05);
    caja(x, x + 0.045, H2, HT, ZC - 0.04, ZC, 'metal', OSC);
  }
  for (let k = 0; k < N; k++) {
    const yb = H2 + 0.85 + k * ALT;
    pano('frente', XI, XB, yb - 0.4, yb + 0.3, ZC - 0.012, 'vidrio', 0x46525f);
    // projecting horizontal fin
    caja(0, XB - 0.45, yb - 0.12, yb + 0.08, 0.15, ZC, 'metal', FIN);
    caja(0, XB - 0.45, yb + 0.08, yb + 0.14, 0.12, ZC, 'metal', LUZ);
    cuad([0, yb - 0.125, 0.15], [XB - 0.45, yb - 0.125, 0.15], [XB - 0.45, yb - 0.125, ZC], [0, yb - 0.125, ZC], 'metal', 0x1d1f23);
    const filas = [0.75, 1.6, 2.45];
    for (let j = 0; j < filas.length; j++) {
      const y = yb + filas[j];
      if (y < HT) pano('frente', XI, XB, y, y + 0.04, ZC - 0.03, 'metal', OSC);
    }
  }
  // open awning sashes
  const abiertas = [[1, 1], [4, 0], [6, 0], [9, 0], [3, 2], [11, 2], [13, 2], [16, 2], [8, 3], [14, 3], [5, 4], [12, 4], [17, 5], [7, 5]];
  for (let q = 0; q < abiertas.length; q++) {
    const x = XI + abiertas[q][0] * dx + 0.06, y = H2 + 0.85 + abiertas[q][1] * ALT + 1.6;
    cuad([x, y + 0.85, ZC - 0.03], [x + dx - 0.08, y + 0.85, ZC - 0.03], [x + dx - 0.08, y + 0.08, ZC - 0.32], [x, y + 0.08, ZC - 0.32], 'vidrio', 0x8296a8);
    caja(x, x + dx - 0.08, y + 0.04, y + 0.09, ZC - 0.34, ZC, 'metal', OSC);
  }

  // ---------- right bay, forward, with paired light lines ----------
  for (let i = 0; i <= 5; i++) {
    const x = Math.min(XB + i * (XP - XB) / 5, XP - 0.05);
    caja(x, x + 0.045, H2, HT, ZB - 0.04, ZB, 'metal', OSC);
  }
  pano('izq', ZB, ZC, H2, HT, XB - 0.012, 'vidrio', 0x20262d);
  for (let k = 0; k < N; k++) {
    const yb = H2 + k * ALT;
    const ls = [0.5, 0.85, 1.55, 2.35, 2.7];
    for (let j = 0; j < ls.length; j++) {
      caja(XB - 0.07, XP, yb + ls[j], yb + ls[j] + 0.07, ZB - 0.09, ZB + 0.02, 'metal', LUZ);
      caja(XB - 0.07, XB, yb + ls[j], yb + ls[j] + 0.07, ZB, ZC, 'metal', 0x3a3d42);
    }
  }
  // panel joints of the right pier
  for (let y = H2 + 1.1; y < HT; y += 1.1) {
    pano('frente', XP, XD, y, y + 0.03, -0.01, 'liso', JUNTA);
  }
  pano('frente', XP + 1.05, XP + 1.08, H2, HT, -0.01, 'liso', JUNTA);

  // ---------- left side: dark glass facade ----------
  pano('izq', ZC, 27.6, H2, HT, XI - 0.01, 'vidrio', VIDL);
  for (let i = 0; i <= 14; i++) {
    const z = ZC + i * (27.55 - ZC) / 14;
    caja(XI - 0.05, XI, H2, HT, z, z + 0.05, 'metal', NEGRO);
  }
  for (let k = 0; k < N; k++) {
    const yb = H2 + 0.85 + k * ALT;
    caja(0.02, XI, yb - 0.1, yb + 0.08, ZC, 27.6, 'metal', FIN);
    pano('izq', ZC, 27.6, yb - 0.7, yb - 0.1, XI - 0.02, 'vidrio', 0x4a5561);
    pano('izq', ZC, 27.6, yb + 0.75, yb + 0.79, XI - 0.03, 'metal', NEGRO);
    if (yb + 1.6 < HT) pano('izq', ZC, 27.6, yb + 1.6, yb + 1.64, XI - 0.03, 'metal', NEGRO);
  }
  // side plinth joints and ground floor
  for (let i = 1; i < 13; i++) {
    pano('izq', i * 2.15, i * 2.15 + 0.03, H1, H2, -0.005, 'liso', JUNTA);
  }
  for (let i = 0; i < 4; i++) {
    ventana('izq', 2 + i * 3.1, 4.9 + i * 3.1, H0, 4.4, XI, { vidrio: 0x3f4d52, marco: OSC, nx: 2 });
  }
  caja(0.05, XI, 0, H1, 15, 27.8, 'liso', 0xb9b9b7);
  pano('izq', 17, 20.5, 0, 3, 0.04, 'metal', 0x3b3d41);
  pano('izq', 22, 25.5, 0, 3, 0.04, 'metal', 0x3b3d41);

  // ---------- back and right side ----------
  rejilla(1, 41, H2, HT, 12, N, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.3, a1 - 0.3, y0 + 0.9, y1 - 0.5, ZF, { vidrio: 0x48586a, marco: OSC, nx: 2 });
  });
  for (let i = 0; i < 6; i++) {
    ventana('fondo', 2 + i * 6.8, 6 + i * 6.8, 1.6, 4, ZF, { vidrio: 0x3c4850, marco: OSC, nx: 3 });
  }
  for (let k = 0; k < N; k++) {
    const y = H2 + k * ALT;
    pano('der', 0, ZF, y, y + 0.04, XD + 0.01, 'liso', JUNTA);
    for (let j = 0; j < 3; j++) {
      ventana('der', 14 + j * 4.4, 16.4 + j * 4.4, y + 1, y + 2.6, XD, { vidrio: 0x48586a, marco: OSC, nx: 2 });
    }
  }

  // ---------- crown and roof ----------
  caja(0, XD, HT, 30.3, 0, ZF, 'liso', GRIS2);
  cuad([0, HT - 0.01, 0], [XB, HT - 0.01, 0], [XB, HT - 0.01, ZC], [0, HT - 0.01, ZC], 'liso', 0x55565a);
  caja(0, XD, 30.3, HP, 0, 0.4, 'liso', GRIS);
  caja(0, XD, 30.3, HP, ZF - 0.4, ZF, 'liso', GRIS);
  caja(0, 0.4, 30.3, HP, 0.4, ZF - 0.4, 'liso', GRIS);
  caja(XD - 0.4, XD, 30.3, HP, 0.4, ZF - 0.4, 'liso', GRIS);
  pano('frente', 0, XD, HT, HP, -0.005, 'liso', GRIS);
  techo(0.4, XD - 0.4, 0.4, ZF - 0.4, 30.32, 'concreto', 0x8f8d88);
  for (let i = 1; i < 21; i++) {
    pano('frente', i * 2.12 - 0.35, i * 2.12 - 0.32, HT, HP, -0.012, 'liso', JUNTA);
  }
  // dark recess below the crown at the rear of the left side
  pano('izq', 17, 27.5, HT - 0.9, HT, XI - 0.055, 'liso', 0x17191c);
  // stair and lift core
  caja(19, 29, 30.3, 33.5, 11, 19, 'concreto', 0xa3a3a2);
  caja(18.8, 29.2, 33.4, 33.6, 10.8, 19.2, 'liso', GRIS2);
  pano('frente', 20, 21, 30.35, 32.5, 10.98, 'metal', 0x3b3d41);
  caja(32, 35, 30.3, 31.9, 12, 15, 'metal', 0x9b9da0);
  caja(36, 39, 30.3, 31.9, 12, 15, 'metal', 0x9b9da0);
  // steel pergola
  for (let i = 0; i < 6; i++) {
    const z = 5 + i * 4.3;
    caja(0.8, 1.0, 30.3, 33.1, z, z + 0.2, 'metal', 0xa6a8aa);
    caja(12, 12.2, 30.3, 33.1, z, z + 0.2, 'metal', 0xa6a8aa);
    caja(0.6, 12.4, 33.0, 33.25, z, z + 0.2, 'metal', 0x8d9094);
  }
  for (let i = 0; i < 13; i++) {
    const x = 0.8 + i * 0.94;
    caja(x, x + 0.1, 33.2, 33.35, 4.6, 27.1, 'metal', 0x8d9094);
  }

  // ---------- entrance steps and dark tiled base ----------
  const r = H0 / 7;
  for (let i = 0; i < 7; i++) {
    const z = -1.5 + i * 0.3;
    caja(6, 43.8, i * r, (i + 1) * r, z, 0.6, 'concreto', i === 0 ? 0x99958c : 0x66686a);
    pano('frente', 6, 43.8, (i + 1) * r - 0.035, (i + 1) * r, z - 0.004, 'liso', 0x85878a);
  }
  caja(0, 3.9, 0, H0, -1.3, 0.6, 'liso', 0x323338);
  for (let j = 1; j < 4; j++) pano('frente', 0, 3.9, j * 0.3, j * 0.3 + 0.015, -1.31, 'liso', 0x55565b);
  for (let j = 1; j < 5; j++) pano('frente', j * 0.78, j * 0.78 + 0.015, 0, H0, -1.31, 'liso', 0x55565b);
  pano('frente', 1.2, 2.7, 0.62, 0.8, -1.315, 'liso', 0x121316);
  pano('frente', 3.9, 6, 0, H0, 0.59, 'liso', 0x141518);

  const pasamanos = (x) => {
    inclinado(x, x + 0.06, 1.05, -1.45, 2.15, 0.6, 'metal', 0x3c3e42);
    cuad([x, 0.98, -1.45], [x, 1.05, -1.45], [x, 2.15, 0.6], [x, 2.08, 0.6], 'metal', 0x3c3e42);
    caja(x, x + 0.06, 0, 1.05, -1.45, -1.39, 'metal', 0x3c3e42);
    caja(x, x + 0.06, 0.5, 1.6, -0.45, -0.39, 'metal', 0x3c3e42);
    caja(x, x + 0.06, H0, 2.15, 0.56, 0.62, 'metal', 0x3c3e42);
  };
  const zanca = (x) => {
    inclinado(x, x + 0.4, 0.22, -1.5, 1.4, 0.6, 'concreto', 0x77797b);
    cuad([x, 0, -1.5], [x, 0.22, -1.5], [x, 1.4, 0.6], [x, 0, 0.6], 'concreto', 0x606265);
    cuad([x + 0.4, 0, -1.5], [x + 0.4, 0.22, -1.5], [x + 0.4, 1.4, 0.6], [x + 0.4, 0, 0.6], 'concreto', 0x606265);
    pano('frente', x, x + 0.4, 0, 0.22, -1.5, 'concreto', 0x77797b);
  };
  zanca(6); pasamanos(6.15);
  pasamanos(15.1);
  zanca(33.8); pasamanos(33.95);

  // ---------- ground floor shopfronts ----------
  const VT = 0x5f7470, MB = 0x8e9294, T = 4.55;
  ventana('frente', 0.2, 6.9, H0, T, ZG, { vidrio: VT, marco: MB, grosor: 0.05, nx: 4 });
  ventana('frente', 6.9, 8.6, H0, T, ZG, { vidrio: 0x46524f, marco: MB, grosor: 0.05, nx: 2 });
  caja(8.6, 8.85, H0, H1, ZG - 0.15, ZG, 'liso', 0xd8d8d5);
  aviso('frente', 7.0, 8.2, 3.5, 4.15, ZG - 0.07, 'ARRIENDA', { fondo: 0xe6e6e2, tinta: 0x2d4a3c });
  aviso('frente', 1.9, 3.3, 2.5, 3.1, ZG - 0.07, 'ARRIENDA', { fondo: 0xc8383a, tinta: 0xffffff });
  aviso('frente', 7.4, 8.1, 1.7, 2.35, ZG - 0.07, '♿', { fondo: 0xe8e8e8, tinta: 0x222222 });

  // Andres Garcia salon
  ventana('frente', 8.85, 13.75, H0, T, ZG, { vidrio: 0x74837c, marco: MB, grosor: 0.05, nx: 3 });
  caja(8.9, 12.6, 3.8, 4.55, ZG - 0.14, ZG, 'metal', 0x857a6d);
  aviso('frente', 9.1, 12.4, 4.1, 4.5, ZG - 0.15, 'ANDRÉS GARCÍA', { fondo: 0x857a6d, tinta: 0xf0eee8 });
  aviso('frente', 9.9, 11.6, 3.84, 4.08, ZG - 0.15, 'SALÓN', { fondo: 0x857a6d, tinta: 0xf0eee8 });

  // black address wall
  caja(13.75, 15.5, H0, H1, ZG - 0.3, ZG, 'liso', NEGRO);
  for (let j = 1; j < 6; j++) pano('frente', 13.75, 15.5, H0 + j * 0.45, H0 + j * 0.45 + 0.015, ZG - 0.31, 'liso', 0x3b3c42);
  aviso('frente', 13.9, 15.35, 4.2, 4.42, ZG - 0.315, 'CALLE 100', { fondo: NEGRO, tinta: 0xc9c9cc });
  aviso('frente', 13.9, 15.35, 3.8, 4.16, ZG - 0.315, '7A-81', { fondo: NEGRO, tinta: 0xf4f4f4 });

  // lobby entrance
  ventana('frente', 15.5, 18.1, H0, T, ZG, { vidrio: 0x52645f, marco: OSC, grosor: 0.05, nx: 2 });
  ventana('frente', 18.1, 19.6, H0, 4.0, ZG, { vidrio: 0x2f3a40, marco: OSC, grosor: 0.07, nx: 2 });
  ventana('frente', 18.1, 19.6, 4.0, T, ZG, { vidrio: 0x52645f, marco: OSC, grosor: 0.05 });
  ventana('frente', 19.6, 22.9, H0, T, ZG, { vidrio: 0x52645f, marco: OSC, grosor: 0.05, nx: 2 });
  pano('frente', 15.6, 18.0, 2.62, 2.84, ZG - 0.04, 'liso', 0xb4c0be);
  pano('frente', 19.7, 22.8, 2.62, 2.84, ZG - 0.04, 'liso', 0xb4c0be);
  aviso('frente', 16.9, 18.0, 2.25, 2.5, ZG - 0.07, 'UNIVERSA', { fondo: 0x5a4034, tinta: 0xffffff });
  caja(18.0, 20.3, H0, H0 + 0.02, ZG - 0.7, ZG, 'liso', 0xb99a35);

  // wood panel with the Universa logo
  const ZW = ZG - 0.35, MAD = 0x875638;
  caja(22.9, 25.05, H0, H1, ZW, ZG, 'liso', MAD);
  const tonos = [0x7a4a2e, 0x92613f, 0x80502f, 0x9b6a47];
  for (let j = 0; j < 17; j++) {
    pano('frente', 22.9, 25.05, H0 + j * 0.2, H0 + j * 0.2 + 0.185, ZW - 0.006, 'liso', tonos[(j * 3 + (j >> 2)) % 4]);
  }
  const BL = 0xf5f3ee, zl = ZW - 0.03;
  caja(23.72, 23.93, 3.55, 4.2, zl, ZW, 'liso', BL);
  caja(24.25, 24.46, 3.55, 4.28, zl, ZW, 'liso', BL);
  caja(23.82, 24.36, 3.4, 3.58, zl, ZW, 'liso', BL);
  cuad([23.72, 3.6, zl], [23.93, 3.6, zl], [23.95, 3.4, zl], [23.82, 3.4, zl], 'liso', BL);
  cuad([24.25, 3.6, zl], [24.46, 3.6, zl], [24.36, 3.4, zl], [24.22, 3.4, zl], 'liso', BL);
  cuad([23.5, 3.22, zl], [24.46, 3.22, zl], [24.46, 3.33, zl], [23.58, 3.33, zl], 'liso', BL);
  cuad([23.5, 3.22, zl], [23.66, 3.33, zl], [23.68, 4.1, zl], [23.6, 3.75, zl], 'liso', BL);
  aviso('frente', 23.02, 24.95, 2.74, 3.1, ZW - 0.02, 'UNIVERSA', { fondo: MAD, tinta: BL });

  // vacant shop with double glass door
  ventana('frente', 25.05, 27.4, H0, T, ZG, { vidrio: 0x5b6664, marco: MB, grosor: 0.05, nx: 2 });
  ventana('frente', 27.4, 30.0, H0, T, ZG, { vidrio: VT, marco: MB, grosor: 0.05, nx: 2 });
  caja(26.05, 26.1, 1.7, 3.7, ZG - 0.14, ZG, 'metal', 0xd5d7d8);
  caja(26.35, 26.4, 1.7, 3.7, ZG - 0.14, ZG, 'metal', 0xd5d7d8);
  aviso('frente', 27.9, 29.1, 3.5, 4.2, ZG - 0.07, 'LOCAL COMERCIAL', { fondo: 0xe6e6e2, tinta: 0x26352e });
  aviso('frente', 27.85, 29.15, 2.92, 3.42, ZG - 0.07, 'ARRIENDA', { fondo: 0xf0eeee, tinta: 0xc42c30 });
  aviso('frente', 27.85, 29.15, 2.45, 2.92, ZG - 0.07, '314 811 9838', { fondo: 0xc8383a, tinta: 0xffffff });
  caja(30.0, 30.22, H0, H1, ZG - 0.15, ZG, 'liso', 0xe2e2df);

  // shop with frosted glass and blue floral vinyl
  ventana('frente', 30.22, 41.55, H0, T, ZG, { vidrio: 0x93a7a6, marco: MB, grosor: 0.05, nx: 5 });
  pano('frente', 30.3, 41.5, 1.9, 3.5, ZG - 0.025, 'liso', 0xa9bcc0);
  const azules = [0x2850a8, 0x3f6fc4, 0x1f3c86, 0x7298d4];
  for (let i = 0; i < 190; i++) {
    const x = 30.4 + ((i * 0.6180339) % 1) * 10.8;
    const t = (i * 0.7548776) % 1, u = (i * 0.5698402) % 1;
    const y = 2.6 + (t + u - 1) * 0.85;
    const s = 0.06 + ((i * 7) % 5) * 0.025;
    cuad([x - s, y, ZG - 0.045], [x, y - s, ZG - 0.045], [x + s, y, ZG - 0.045], [x, y + s, ZG - 0.045], 'liso', azules[i % 4]);
  }
}
