export const medidas = { ancho: 16.8, fondo: 30.3, alto: 19.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5d43, BR2 = 0x8b503a, OSC = 0x2b2523, LIP = 0x8d8a80, PISO = 0x8a837a;
  const CLARO = 0xb4bcba, MEDIO = 0x7f8b8e, NEGRO = 0x3b4448, MAD = 0x5a3a29;
  const H = 2.7, B0 = 2.7, BH = 1.1, TOP = 16.9, PAR = 17.3;

  // ---------- Massing ----------
  caja(4.9, 15.9, 0, TOP, 1.9, 30.1, 'ladrillo', BR);
  caja(4.8, 15.7, B0, 16.3, 0.5, 1.95, 'ladrillo', BR);
  caja(0.4, 4.9, 0, TOP, 1.9, 14.4, 'ladrillo', BR);
  caja(3.2, 4.9, 0, TOP, 14.4, 19.6, 'ladrillo', BR);
  caja(0, 4.9, 0, TOP, 19.6, 30.1, 'ladrillo', BR);
  caja(15.9, 16.7, 0, TOP, 14.3, 26.6, 'ladrillo', BR);

  // ---------- Main facade: projecting brick bands ----------
  for (let i = 0; i <= 5; i++) {
    const y = B0 + H * i;
    caja(4.8, 15.9, y + 0.08, y + BH, 0, 1.95, 'ladrillo', BR);
    caja(4.84, 15.86, y, y + 0.08, 0.04, 1.95, 'concreto', LIP);
    if (i < 5) {
      caja(4.8, 6.68, y + BH, y + BH + 0.2, 0, 0.5, 'ladrillo', BR);
      caja(15.35, 15.9, y + BH, y + BH + 0.2, 0, 0.5, 'ladrillo', BR);
      caja(15.7, 15.9, y + BH, y + BH + 0.2, 0.5, 1.95, 'ladrillo', BR);
    }
  }

  // ---------- Main facade: windows ----------
  const cols = [
    [CLARO, CLARO, CLARO],
    [CLARO, NEGRO, CLARO],
    [MEDIO, NEGRO, NEGRO],
    [CLARO, CLARO, MEDIO],
    [MEDIO, MEDIO, NEGRO]
  ];
  for (let i = 0; i < 5; i++) {
    const y0 = B0 + H * i + BH, y1 = B0 + H * (i + 1), c = cols[i];
    const w = (a, b, ya, col) => ventana('frente', a, b, ya, y1, 0.5, { vidrio: col, marco: OSC, grosor: 0.06 });
    // left bay
    w(5.15, 6.22, y0 + 0.2, i === 0 ? NEGRO : c[0]);
    w(6.22, 6.64, y0 + 0.2, i === 0 ? NEGRO : c[0]);
    // centre bay
    w(6.72, 7.18, y0 + 0.12, c[1]);
    w(7.18, 9.75, y0 + 0.12, c[1]);
    w(9.75, 10.22, y0 + 0.12, c[1]);
    // dark metal pier
    caja(10.22, 10.66, y0, y1, 0.36, 0.52, 'metal', OSC);
    caja(6.62, 6.74, y0, y1, 0.4, 0.52, 'metal', OSC);
    // right bay
    w(10.66, 11.1, y0 + 0.12, c[2]);
    w(11.1, 13.15, y0 + 0.12, c[2]);
    w(13.15, 15.68, y0 + 0.12, c[2]);
    // lower rails
    caja(6.72, 10.22, y0, y0 + 0.14, 0.38, 0.52, 'metal', OSC);
    caja(10.66, 15.4, y0, y0 + 0.14, 0.38, 0.52, 'metal', OSC);
    // glass returning round the right corner
    ventana('der', 0.52, 1.88, y0 + 0.2, y1, 15.7, { vidrio: i === 4 ? NEGRO : MEDIO, marco: OSC, nx: 2 });
  }
  // half-lowered light blinds
  pano('frente', 7.26, 9.68, 3.98, 4.95, 0.475, 'vidrio', 0xc9ccc6);
  pano('frente', 11.16, 15.6, 10.15, 10.75, 0.475, 'vidrio', 0xc3c7c1);
  pano('frente', 12.6, 15.6, 12.75, 13.44, 0.475, 'vidrio', 0xc9ccc6);
  // open casements on the third row
  {
    const a = B0 + H * 2 + BH + 0.2, b = B0 + H * 3 - 0.05;
    cuad([6.66, a, 0.45], [6.42, a, 0.08], [6.42, b, 0.08], [6.66, b, 0.45], 'vidrio', NEGRO);
    cuad([6.74, a, 0.45], [6.98, a, 0.08], [6.98, b, 0.08], [6.74, b, 0.45], 'vidrio', NEGRO);
    cuad([10.2, a, 0.45], [9.96, a, 0.08], [9.96, b, 0.08], [10.2, b, 0.45], 'vidrio', NEGRO);
  }

  // ---------- Signs ----------
  aviso('frente', 7.9, 9.5, 3.2, 3.42, -0.02, 'EDIFICIO', { fondo: BR, tinta: 0x211b19 });
  aviso('frente', 7.9, 9.5, 2.95, 3.17, -0.02, 'PACANDE', { fondo: BR, tinta: 0x211b19 });
  aviso('frente', 12.3, 13.15, 3.02, 3.26, -0.02, '10-21', { fondo: BR, tinta: 0x211b19 });
  aviso('frente', 11.75, 12.5, 7.25, 7.8, 0.46, 'ARRIENDO 3168747959', { fondo: 0xe9e6df, tinta: 0xb5382c });

  // ---------- Setback left part: brick piers and vertical window strip ----------
  caja(0, 2.7, B0, TOP, 1.55, 1.95, 'ladrillo', BR);
  caja(4.2, 4.85, B0, TOP, 1.6, 1.95, 'ladrillo', BR);
  caja(2.7, 4.2, 16.2, TOP, 1.6, 1.95, 'ladrillo', BR);
  caja(2.7, 4.2, B0, 16.2, 1.83, 1.95, 'metal', OSC);
  for (let i = 0; i < 5; i++) {
    const y = B0 + H * i;
    const c = i === 1 ? NEGRO : (i === 0 ? CLARO : MEDIO);
    ventana('frente', 2.75, 4.15, y + 0.45, y + 1.05, 1.83, { vidrio: c, marco: OSC, grosor: 0.05 });
    ventana('frente', 2.75, 3.1, y + 1.08, y + 2.6, 1.83, { vidrio: c, marco: OSC, grosor: 0.05 });
    ventana('frente', 3.1, 4.15, y + 1.08, y + 2.6, 1.83, { vidrio: c, marco: OSC, grosor: 0.05 });
    caja(2.7, 4.2, y, y + 0.12, 1.72, 1.86, 'metal', 0x3a312d);
  }

  // ---------- Ground floor ----------
  caja(0, 0.5, 0, B0, 1.55, 1.95, 'ladrillo', BR);
  caja(6.65, 7.85, 0, B0, 1.2, 1.95, 'ladrillo', BR);
  caja(9.9, 10.7, 0, B0, 1.2, 1.95, 'ladrillo', BR);
  caja(15.4, 15.9, 0, B0, 1.0, 1.95, 'ladrillo', BR);
  const porton = (a, b, hojas) => {
    pano('frente', a, b, 0, B0, 1.87, 'liso', 0x1d1614);
    for (let k = 0; k < 17; k++) {
      const y = 0.1 + k * 0.148;
      caja(a + 0.05, b - 0.05, y, y + 0.095, 1.8, 1.9, 'liso', k % 3 === 1 ? 0x65432f : MAD);
    }
    for (let k = 0; k <= hojas; k++) {
      const x = a + 0.04 + (b - a - 0.08) * k / hojas;
      caja(x - 0.04, x + 0.04, 0, B0, 1.76, 1.9, 'metal', OSC);
    }
    caja(a, b, 2.6, B0, 1.74, 1.9, 'metal', OSC);
  };
  porton(0.5, 6.65, 4);
  porton(10.7, 15.4, 4);
  // glazed lobby entrance
  pano('frente', 7.85, 9.9, 0, B0, 1.88, 'liso', 0x1b1918);
  ventana('frente', 7.9, 8.4, 0.05, 2.6, 1.86, { vidrio: 0x2c3335, marco: OSC });
  ventana('frente', 8.4, 9.4, 0.05, 2.2, 1.86, { vidrio: 0x353d40, marco: OSC, nx: 2 });
  ventana('frente', 8.4, 9.4, 2.2, 2.6, 1.86, { vidrio: 0x2c3335, marco: OSC });
  ventana('frente', 9.4, 9.86, 0.05, 2.6, 1.86, { vidrio: 0x2c3335, marco: OSC });
  caja(9.2, 9.25, 0.9, 1.4, 1.74, 1.86, 'metal', 0xa8a69f);
  aviso('frente', 7.98, 8.32, 1.9, 2.4, 1.78, '10-21', { fondo: 0xc9c5bb, tinta: 0x7a2a22 });

  // ---------- Left side facade ----------
  caja(0, 0.45, 0, TOP, 1.9, 5.8, 'ladrillo', BR);
  caja(0, 0.45, 0, TOP, 13.9, 14.4, 'ladrillo', BR);
  caja(0, 0.45, 0, 1.0, 5.8, 13.9, 'ladrillo', BR);
  for (let i = 0; i <= 5; i++) {
    const y = B0 + H * i;
    caja(0, 0.45, y, i === 5 ? TOP : y + BH, 5.8, 13.9, 'ladrillo', BR);
    caja(0.02, 0.45, y - 0.06, y, 5.8, 13.9, 'concreto', LIP);
  }
  for (let i = 0; i < 6; i++) {
    const y0 = i === 0 ? 1.0 : B0 + H * (i - 1) + BH;
    const y1 = B0 + H * i - 0.06;
    const c = i < 2 ? NEGRO : MEDIO;
    ventana('izq', 5.85, 8.9, y0, y1, 0.4, { vidrio: c, marco: OSC });
    ventana('izq', 8.9, 9.5, y0, y1, 0.4, { vidrio: c, marco: OSC });
    ventana('izq', 9.5, 10.1, y0, y1, 0.4, { vidrio: c, marco: OSC });
    ventana('izq', 10.1, 13.85, y0, y1, 0.4, { vidrio: c, marco: OSC, nx: 2 });
    // square windows near the front corner
    ventana('izq', 3.0, 4.6, y0, y1, 0, { vidrio: c, marco: OSC, saliente: 0 });
    // rear wing
    ventana('izq', 21.0, 23.2, y0, y1, 0, { vidrio: c, marco: OSC, saliente: 0, nx: 2 });
    ventana('izq', 25.6, 27.8, y0, y1, 0, { vidrio: c, marco: OSC, saliente: 0, nx: 2 });
    // light well
    ventana('izq', 16.2, 17.6, y0, y1, 3.2, { vidrio: NEGRO, marco: OSC });
  }

  // ---------- Right side: blank brick and dark projecting bay ----------
  caja(15.85, 16.2, B0, 16.2, 8.0, 10.6, 'metal', OSC);
  caja(15.85, 16.2, 0, B0, 8.0, 10.6, 'ladrillo', BR2);
  for (let i = 0; i < 5; i++) {
    const y = B0 + H * i, c = i > 2 ? CLARO : NEGRO;
    ventana('der', 8.05, 9.7, y + 1.0, y + 2.6, 16.2, { vidrio: c, marco: OSC });
    ventana('der', 9.7, 10.55, y + 1.0, y + 2.6, 16.2, { vidrio: c, marco: OSC });
    ventana('der', 8.05, 10.55, y + 0.5, y + 0.95, 16.2, { vidrio: NEGRO, marco: OSC, nx: 2, grosor: 0.05 });
    pano('frente', 15.93, 16.17, y + 1.0, y + 2.55, 7.98, 'vidrio', c);
    caja(15.85, 16.26, y + 0.05, y + 0.17, 7.94, 10.66, 'metal', 0x3a312d);
    // small windows on the rear volume
    ventana('der', 15.6, 16.6, y + 1.1, y + 2.4, 16.7, { vidrio: NEGRO, marco: OSC });
    ventana('der', 19.2, 20.2, y + 1.1, y + 2.4, 16.7, { vidrio: NEGRO, marco: OSC });
    ventana('der', 23.0, 24.8, y + 1.1, y + 2.4, 16.7, { vidrio: MEDIO, marco: OSC, nx: 2 });
  }

  // ---------- Back facade (inferred) ----------
  rejilla(0.6, 15.3, B0 + 0.9, 16.4, 4, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 30.1, { vidrio: MEDIO, marco: OSC, nx: 3 });
  }, { margenX: 0.6, margenY: 0.5 });
  ventana('fondo', 2, 6, 0.9, 2.3, 30.1, { vidrio: NEGRO, marco: OSC, nx: 3 });
  ventana('fondo', 9.5, 13.5, 0.1, 2.3, 30.1, { vidrio: NEGRO, marco: OSC, nx: 4 });

  // ---------- Roof terrace ----------
  techo(4.9, 15.9, 1.95, 30.1, TOP + 0.03, 'concreto', PISO);
  techo(0, 4.9, 1.9, 14.4, TOP + 0.03, 'concreto', PISO);
  techo(3.2, 4.9, 14.4, 19.6, TOP + 0.03, 'concreto', PISO);
  techo(0, 4.9, 19.6, 30.1, TOP + 0.03, 'concreto', PISO);
  // parapets
  caja(0, 4.8, TOP, PAR - 0.1, 1.55, 1.8, 'ladrillo', BR);
  caja(0, 0.22, TOP, PAR - 0.1, 1.8, 14.4, 'ladrillo', BR);
  caja(0.22, 3.2, TOP, PAR - 0.1, 14.18, 14.4, 'ladrillo', BR);
  caja(3.2, 3.42, TOP, PAR - 0.1, 14.4, 19.6, 'ladrillo', BR);
  caja(0, 3.2, TOP, PAR - 0.1, 19.6, 19.82, 'ladrillo', BR);
  caja(0, 0.22, TOP, PAR - 0.1, 19.82, 30.1, 'ladrillo', BR);
  caja(0.22, 15.9, TOP, PAR - 0.1, 29.88, 30.1, 'ladrillo', BR);
  caja(15.68, 15.9, TOP, PAR, 1.95, 14.3, 'ladrillo', BR);
  caja(15.68, 15.9, TOP, PAR - 0.1, 26.6, 29.88, 'ladrillo', BR);
  // railings
  baranda('frente', 4.9, 15.8, PAR, 0.15, { alto: 0.55, color: 0x2c2c2c, cada: 0.2 });
  baranda('der', 0.15, 14.2, PAR, 15.8, { alto: 0.55, color: 0x2c2c2c, cada: 0.25 });
  baranda('frente', 0.1, 4.7, PAR - 0.1, 1.68, { alto: 0.5, color: 0x2c2c2c, cada: 0.2 });
  baranda('izq', 1.7, 14.2, PAR - 0.1, 0.1, { alto: 0.5, color: 0x2c2c2c, cada: 0.3 });

  // set-back brick penthouse
  caja(5.2, 16.7, TOP, 19.6, 14.3, 26.6, 'ladrillo', BR);
  caja(5.1, 16.75, 19.6, 19.8, 14.25, 26.65, 'ladrillo', BR2);
  techo(5.3, 16.55, 14.45, 26.45, 19.82, 'concreto', PISO);
  ventana('frente', 14.3, 16.3, 17.5, 19.2, 14.3, { vidrio: CLARO, marco: OSC, nx: 2 });
  ventana('frente', 10.2, 13.4, 17.0, 19.2, 14.3, { vidrio: MEDIO, marco: OSC, nx: 4 });
  ventana('frente', 6.2, 9.4, 17.0, 19.2, 14.3, { vidrio: MEDIO, marco: OSC, nx: 4 });
  ventana('der', 15.2, 16.8, 17.6, 19.1, 16.7, { vidrio: MEDIO, marco: OSC });
  ventana('der', 20.5, 22.5, 17.6, 19.1, 16.7, { vidrio: NEGRO, marco: OSC, nx: 2 });
  ventana('izq', 17, 20, 17.5, 19.1, 5.2, { vidrio: MEDIO, marco: OSC, nx: 3 });
  ventana('fondo', 7, 14, 17.5, 19.1, 26.6, { vidrio: MEDIO, marco: OSC, nx: 5 });
}
