export const medidas = { ancho: 20, fondo: 22.2, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x77777c, JUNTA = 0x58595e, LADO = 0x8d8d90, NEGRO = 0x26262b, MARCO = 0x2b3235;
  const BLANCO = 0xe4e4dc, BANDA = 0xd8d5d8, VID = 0x9db4ad, CREMA = 0xd6d2c8;
  const X0 = 0.05, X1 = 19.95, ZB = 22.1, H = 18.2, HR = 17.5, HS = 4.2, ZN = 0.25;

  // box with a visible underside
  const viga = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  // ---------- main volumes ----------
  caja(X0, X1, 0, HS, 1.6, ZB, 'concreto', 0x6a6a6d);
  caja(X0, X1, HS, HR, ZN, ZB, 'concreto', LADO);
  cuad([X0, HS - 0.01, 0], [X1, HS - 0.01, 0], [X1, HS - 0.01, 1.6], [X0, HS - 0.01, 1.6], 'liso', 0xb5b0a8);

  // ---------- grey panelled skin ----------
  caja(X0, 0.6, HS, H, 0, ZN, 'liso', GRIS);
  viga(0.6, 7, 16.2, H, 0, ZN, 'liso', GRIS);
  caja(7, 11.35, HS, H, 0, ZN, 'liso', GRIS);
  viga(11.35, 19.4, 16.95, H, 0, ZN, 'liso', GRIS);
  caja(19.4, X1, HS, H, 0, ZN, 'liso', GRIS);
  for (let i = 1; i <= 21; i++) {
    const y = HS + i * 0.65;
    if (y > H - 0.1) break;
    const g = 0.011;
    if (y > 16.95) {
      pano('frente', X0, X1, y - g, y + g, -0.008, 'liso', JUNTA);
    } else {
      pano('frente', y > 16.2 ? X0 : 7, 11.35, y - g, y + g, -0.008, 'liso', JUNTA);
      if (y <= 16.2) pano('frente', X0, 0.6, y - g, y + g, -0.008, 'liso', JUNTA);
      pano('frente', 19.4, X1, y - g, y + g, -0.008, 'liso', JUNTA);
    }
  }
  for (let i = 0; i < 4; i++) {
    const x = 7.02 + i * 1.24;
    pano('frente', x - 0.01, x + 0.01, HS, H, -0.008, 'liso', JUNTA);
  }
  for (let i = 0; i < 7; i++) {
    const x = 11.98 + i * 1.24;
    pano('frente', x - 0.01, x + 0.01, 16.95, H, -0.008, 'liso', JUNTA);
  }
  for (let i = 1; i < 5; i++) {
    const x = 7.02 - i * 1.24;
    pano('frente', x - 0.01, x + 0.01, 16.2, H, -0.008, 'liso', JUNTA);
  }

  // ---------- large windows, right side ----------
  const pisos = [[4.9, 8.1], [9.3, 12.5], [13.65, 16.95]];
  for (const [y0, y1] of pisos) {
    ventana('frente', 11.35, 19.4, y0, y1, ZN, { vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.17 });
    for (let k = 1; k < 4; k++) {
      const x = 11.35 + k * 8.05 / 4;
      caja(x - 0.012, x + 0.012, y0 + 0.08, y1 - 0.08, 0.17, ZN, 'metal', 0x6f827e);
    }
  }
  for (const [y0, y1] of [[HS, 4.9], [8.1, 9.3], [12.5, 13.65]]) {
    viga(11.35, 19.4, y0, y1, 0.07, ZN, 'liso', MARCO);
    pano('frente', 11.44, 19.31, y0 + 0.06, y1 - 0.05, 0.055, 'liso', BANDA);
  }
  // dark perimeter trim
  caja(11.29, 11.37, HS, 17.01, -0.04, ZN, 'metal', MARCO);
  caja(19.38, 19.46, HS, 17.01, -0.04, ZN, 'metal', MARCO);
  viga(11.29, 19.46, 16.93, 17.01, -0.04, ZN, 'metal', MARCO);
  aviso('frente', 13.5, 17.1, 8.4, 9.0, 0.04, 'ZARA HOME', { fondo: BANDA, tinta: 0x2e2c2e });

  // ---------- white lattice, left side ----------
  pano('frente', 0.6, 7, 4.9, 16.2, ZN - 0.02, 'vidrio', 0xa3b8b0);
  viga(0.6, 7, HS, 4.95, 0, ZN, 'liso', BLANCO);
  viga(0.6, 7, 8.3, 8.9, 0, ZN, 'liso', BLANCO);
  viga(0.6, 7, 12.5, 13.15, 0, ZN, 'liso', BLANCO);
  viga(0.6, 7, 16.08, 16.2, -0.03, ZN, 'liso', BLANCO);
  caja(0.6, 0.72, 4.9, 16.2, -0.03, ZN, 'liso', BLANCO);
  caja(6.88, 7, HS, 16.2, -0.03, ZN, 'liso', BLANCO);
  const grupos = [[4.95, 8.3, 4], [8.9, 12.5, 4], [13.15, 16.08, 3]];
  let fila = 0;
  for (const [y0, y1, n] of grupos) {
    const dy = (y1 - y0) / n;
    for (let j = 0; j < n; j++) {
      const a = y0 + j * dy;
      if (j > 0) viga(0.72, 6.88, a - 0.045, a + 0.045, 0, ZN, 'liso', BLANCO);
      const paso = 6.16 / 18, des = fila % 2 ? 0.3 : 0.65;
      for (let i = 0; i < 18; i++) {
        const x = 0.72 + (i + des) * paso;
        caja(x - 0.04, x + 0.04, a, a + dy, 0.03, ZN, 'liso', BLANCO);
      }
      fila++;
    }
  }
  aviso('frente', 2.3, 5.5, 4.3, 4.9, -0.012, 'stradivarius', { fondo: BLANCO, tinta: 0xaaa9a2 });

  // ---------- ground floor: left shop ----------
  caja(X0, 0.7, 0, HS, 0.4, 1.6, 'liso', CREMA);
  caja(6.6, 7.05, 0, HS, 0.4, 1.6, 'liso', CREMA);
  viga(0.7, 6.6, 3.25, HS, 0.4, 1.6, 'liso', CREMA);
  ventana('frente', 0.7, 2.6, 0.05, 3.25, 1.6, { vidrio: 0x94806a, marco: 0xc9c4b8, nx: 2 });
  ventana('frente', 2.6, 4.7, 0.02, 3.25, 1.6, { vidrio: 0x6f6050, marco: 0xe2dfd6, nx: 2 });
  ventana('frente', 4.7, 6.6, 0.05, 3.25, 1.6, { vidrio: 0x94806a, marco: 0xc9c4b8, nx: 2 });

  // ---------- ground floor: black front ----------
  const ZG = 0.5;
  caja(7.05, 7.85, 0, HS, ZG, 1.6, 'liso', NEGRO);
  viga(7.85, 11.6, 2.8, HS, ZG, 1.6, 'liso', NEGRO);
  caja(10.55, 10.8, 0, 2.8, ZG, 1.6, 'liso', NEGRO);
  caja(11.6, 12.3, 0, HS, ZG, 1.6, 'liso', NEGRO);
  viga(12.3, 19.1, 3.5, HS, ZG, 1.6, 'liso', NEGRO);
  caja(19.1, X1, 0, HS, ZG, 1.6, 'liso', NEGRO);
  for (const x of [8.95, 10.67, 11.95, 14.4, 16.9]) {
    pano('frente', x - 0.008, x + 0.008, x < 11 ? 2.85 : 3.55, HS, ZG - 0.008, 'liso', 0x17171a);
  }

  // roller shutter
  caja(7.85, 10.55, 0, 2.8, 0.85, 1.6, 'metal', 0x17171a);
  for (let i = 0; i < 22; i++) {
    const y = 0.1 + i * 0.122;
    caja(7.93, 10.47, y, y + 0.07, 0.82, 0.85, 'metal', 0x2d2d32);
  }
  caja(7.85, 7.93, 0, 2.8, 0.76, 0.85, 'metal', 0x1c1c20);
  caja(10.47, 10.55, 0, 2.8, 0.76, 0.85, 'metal', 0x1c1c20);
  caja(7.85, 10.55, 0, 0.1, 0.55, 0.85, 'concreto', 0x77736d);

  // service door with address plate
  caja(10.8, 11.6, 0, 2.8, 0.66, 1.6, 'metal', 0x1a1a1e);
  caja(10.8, 10.86, 0, 2.8, 0.58, 0.66, 'metal', 0x303036);
  caja(11.54, 11.6, 0, 2.8, 0.58, 0.66, 'metal', 0x303036);
  caja(10.93, 10.97, 1.0, 1.45, 0.6, 0.66, 'metal', 0xb0b0b0);
  aviso('frente', 11.02, 11.4, 2.82, 3.02, ZG - 0.015, 'Calle 82 N° 12-51', { fondo: 0xe6e8e4, tinta: 0x222222 });
  // round brass fitting on the left pier
  caja(7.3, 7.52, 0.85, 1.07, ZG - 0.07, ZG, 'metal', 0x80705a);

  // Zara Home display windows
  caja(12.3, 13.85, 0, 3.5, 0.68, 1.6, 'liso', 0x3a3530);
  ventana('frente', 12.3, 13.85, 0.15, 3.5, 0.68, { vidrio: 0xa39680, marco: 0x1b1b1e, grosor: 0.06 });
  caja(17.35, 19.1, 0, 3.5, 0.68, 1.6, 'liso', 0x3a3530);
  ventana('frente', 17.35, 19.1, 0.15, 3.5, 0.68, { vidrio: 0xb0a48f, marco: 0x1b1b1e, grosor: 0.06 });
  // recessed entrance with black portal
  ventana('frente', 13.97, 14.75, 0.02, 3.4, 1.6, { vidrio: 0x9a8b75, marco: 0x1b1b1e, grosor: 0.05 });
  ventana('frente', 14.75, 16.5, 0.02, 3.4, 1.6, { vidrio: 0x7d6e5b, marco: 0x1b1b1e, grosor: 0.05, nx: 2 });
  ventana('frente', 16.5, 17.23, 0.02, 3.4, 1.6, { vidrio: 0x9a8b75, marco: 0x1b1b1e, grosor: 0.05 });
  pano('der', 0.75, 1.5, 0.15, 3.35, 13.865, 'vidrio', 0xa39680);
  pano('izq', 0.75, 1.5, 0.15, 3.35, 17.335, 'vidrio', 0xb0a48f);
  caja(13.82, 13.97, 0, 3.5, 0.42, 0.75, 'metal', 0x151518);
  caja(17.23, 17.38, 0, 3.5, 0.42, 0.75, 'metal', 0x151518);
  viga(13.82, 17.38, 3.38, 3.54, 0.42, 0.75, 'metal', 0x151518);
  // security gates
  caja(14.35, 14.41, 0, 1.6, 1.3, 1.6, 'metal', 0xd0d0cc);
  caja(16.72, 16.78, 0, 1.6, 1.3, 1.6, 'metal', 0xd0d0cc);
  aviso('frente', 13.15, 13.55, 0.65, 1.1, 0.6, 'REBAJAS', { fondo: 0xc93a35, tinta: 0xffffff });

  // ---------- party walls: subtle joints ----------
  for (const y of [4.2, 8.7, 13.1, 17.4]) {
    pano('der', 0.25, ZB, y - 0.015, y + 0.015, X1 + 0.01, 'liso', 0x76767a);
    pano('izq', 0.25, ZB, y - 0.015, y + 0.015, X0 - 0.01, 'liso', 0x76767a);
  }
  for (let i = 1; i < 5; i++) {
    const z = i * 4.4;
    pano('der', z - 0.012, z + 0.012, HS, HR, X1 + 0.01, 'liso', 0x7c7c80);
    pano('izq', z - 0.012, z + 0.012, HS, HR, X0 - 0.01, 'liso', 0x7c7c80);
  }

  // ---------- back ----------
  for (const y of [5.4, 9.8, 14.1]) {
    rejilla(1, 19, y, y + 2, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: 0x8da29d, marco: MARCO, nx: 3 });
    }, { margenX: 0.45, margenY: 0 });
  }
  caja(3, 6, 0, 3, ZB, ZB + 0.05, 'metal', 0x3a3a3f);
  caja(14, 15.1, 0, 2.3, ZB, ZB + 0.05, 'metal', 0x2b2b2f);
  ventana('fondo', 8, 12, 1.6, 2.9, ZB, { vidrio: 0x8da29d, marco: MARCO, nx: 4 });

  // ---------- roof ----------
  caja(X0, X0 + 0.22, HR, H, ZN, ZB, 'concreto', LADO);
  caja(X1 - 0.22, X1, HR, H, ZN, ZB, 'concreto', LADO);
  caja(X0 + 0.22, X1 - 0.22, HR, H, ZB - 0.22, ZB, 'concreto', LADO);
  techo(X0 + 0.22, X1 - 0.22, ZN, ZB - 0.22, HR + 0.015, 'concreto', 0x8a8985);
  caja(3, 6.5, HR, H - 0.02, 14, 18.5, 'concreto', 0x9a9a9a);
  for (let i = 0; i < 3; i++) {
    const x = 10 + i * 2.4;
    caja(x, x + 1.6, HR, HR + 0.65, 13, 14.2, 'metal', 0xb4b6b6);
    techo(x + 0.3, x + 1.3, 13.1, 14.1, HR + 0.66, 'metal', 0x4a4c4e);
  }
  // skylight
  caja(9, 13, HR, HR + 0.3, 7, 9.5, 'metal', 0x6d7072);
  techo(9.1, 12.9, 7.1, 9.4, HR + 0.32, 'vidrio', 0x8fa6a6);
}
