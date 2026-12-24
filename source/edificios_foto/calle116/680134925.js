export const medidas = { ancho: 11.1, fondo: 27.2, alto: 8.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.1, ZB = 27.0;
  const LAD = 0x9a5642, ROJO = 0x74292b, ROJO2 = 0x5c1f22, BLANCO = 0xd3d1ca;
  const NEGRO = 0x25272b, NEGRO2 = 0x32353a, GRIS = 0xa39d93, LAMINA = 0x8d8f8e;
  const XG = 3.45;

  // Main volumes
  caja(XG, W, 0, 6.6, 0, 6, 'ladrillo', LAD);
  caja(0, XG, 0, 6.6, 0.3, 6, 'ladrillo', LAD);
  caja(0, W, 0, 6.6, 6, ZB, 'concreto', GRIS);

  // Tall dark red parapet across the full front
  caja(0, W, 6.1, 8.27, -0.12, 0.35, 'ladrillo', ROJO);
  for (let i = 1; i < 8; i++) {
    const y = 6.1 + i * 0.27;
    caja(0, W, y, y + 0.03, -0.135, -0.12, 'liso', ROJO2);
  }
  caja(0, W, 8.27, 8.35, -0.15, 0.38, 'concreto', 0x6d4a47);
  // Pale ledge under the parapet, brick section
  caja(XG, W, 5.98, 6.1, -0.18, 0, 'liso', BLANCO);

  // Warehouse gate, recessed
  caja(0, 0.25, 0, 6.1, -0.05, 0.3, 'liso', BLANCO);
  caja(XG - 0.12, XG + 0.12, 3.35, 5.98, -0.05, 0.3, 'liso', BLANCO);
  pano('frente', 0.25, XG, 0, 6.1, 0.28, 'metal', NEGRO);
  const g0 = 0.25, g1 = XG - 0.12, n = 16;
  for (let i = 0; i <= n; i++) {
    const x = g0 + (g1 - g0 - 0.05) * i / n;
    caja(x, x + 0.05, 0.05, 5.95, 0.23, 0.3, 'metal', NEGRO2);
  }
  for (const y of [0.05, 2.9, 5.85]) {
    caja(g0, g1, y, y + 0.1, 0.2, 0.3, 'metal', NEGRO2);
  }
  for (const f of [0.25, 0.5, 0.75]) {
    const x = g0 + (g1 - g0) * f;
    caja(x - 0.012, x + 0.012, 0.05, 5.95, 0.2, 0.3, 'metal', 0x121316);
  }
  // Wicket door outline and handle
  caja(2.42, 2.46, 0.15, 2.3, 0.18, 0.3, 'metal', 0x44474c);
  caja(3.2, 3.24, 0.15, 2.3, 0.18, 0.3, 'metal', 0x44474c);
  caja(2.42, 3.24, 2.3, 2.34, 0.18, 0.3, 'metal', 0x44474c);
  caja(2.52, 2.57, 1.0, 1.25, 0.14, 0.3, 'metal', 0x8a8a88);

  // White ground-floor frame
  caja(XG - 0.12, 3.95, 0, 3.0, -0.06, 0.3, 'liso', BLANCO);
  caja(7.2, 7.85, 0, 3.0, -0.06, 0, 'liso', BLANCO);
  caja(10.6, W, 0, 3.0, -0.06, 0, 'liso', BLANCO);
  caja(XG - 0.12, W, 3.0, 3.35, -0.1, 0.3, 'liso', BLANCO);
  caja(5.07, 7.2, 0, 0.6, -0.06, 0, 'liso', 0xc4c1b9);
  caja(7.85, 10.6, 0, 0.6, -0.06, 0, 'liso', 0xc4c1b9);

  // White metal entrance door
  caja(3.95, 5.07, 0, 3.0, -0.03, 0, 'metal', 0xc9cac7);
  caja(4.49, 4.52, 0.05, 2.95, -0.045, -0.03, 'metal', 0x8f918f);
  rejilla(4.0, 5.02, 0.12, 2.9, 2, 4, (a, b, c, d) => {
    caja(a, b, c, d, -0.05, -0.03, 'metal', 0xdadbd8);
  }, { margenX: 0.07, margenY: 0.07 });
  caja(4.58, 4.63, 1.1, 1.3, -0.09, -0.03, 'metal', 0x55585a);

  // Ground-floor shop windows, with fine vertical bars
  ventana('frente', 5.12, 7.2, 0.6, 2.98, 0, { vidrio: 0x4d5858, marco: 0xb9bbb7, grosor: 0.06, nx: 2, ny: 1 });
  ventana('frente', 7.85, 10.6, 0.6, 2.98, 0, { vidrio: 0x5b6666, marco: 0xb9bbb7, grosor: 0.06, nx: 2, ny: 1 });
  for (let i = 1; i < 14; i++) {
    const x = 5.12 + 2.08 * i / 14;
    caja(x - 0.01, x + 0.01, 0.65, 2.93, -0.035, 0, 'metal', 0x858d8b);
  }
  for (let i = 1; i < 18; i++) {
    const x = 7.85 + 2.75 * i / 18;
    caja(x - 0.01, x + 0.01, 0.65, 2.93, -0.035, 0, 'metal', 0x858d8b);
  }

  // Upper-floor windows, white frames and security bars
  for (const [a, b, nx] of [[4.34, 7.26, 6], [8.04, 10.46, 5]]) {
    ventana('frente', a, b, 4.65, 5.93, 0, { vidrio: 0x59666c, marco: 0xdcdcd6, grosor: 0.07, saliente: 0.07, nx: nx, ny: 2 });
    caja(a - 0.08, b + 0.08, 4.53, 4.65, -0.12, 0, 'liso', BLANCO);
    const m = nx * 3;
    for (let i = 1; i < m; i++) {
      const x = a + (b - a) * i / m;
      caja(x - 0.009, x + 0.009, 4.68, 5.9, -0.06, 0, 'metal', 0xc8cac6);
    }
  }
  // Posters in the upper windows
  aviso('frente', 4.85, 6.0, 4.85, 5.65, -0.09, 'SE ARRIENDA', { fondo: 0xe2dfdc, tinta: 0xb23a3a });
  caja(4.85, 6.0, 4.85, 5.65, -0.085, 0, 'liso', 0xe2dfdc);
  aviso('frente', 9.0, 9.9, 4.8, 5.75, -0.09, 'BODEGA', { fondo: 0xe2dfdc, tinta: 0xb23a3a });
  caja(9.0, 9.9, 4.8, 5.75, -0.085, 0, 'liso', 0xe2dfdc);

  // Rental banners on the parapet
  caja(4.07, 5.3, 7.25, 8.12, -0.17, -0.12, 'liso', 0xd9d6d2);
  aviso('frente', 4.09, 5.28, 7.68, 8.1, -0.18, 'ARRIENDO', { fondo: 0xd9d6d2, tinta: 0x9d3034 });
  caja(6.08, 8.18, 7.1, 8.24, -0.17, -0.12, 'liso', 0xe0ddd9);
  aviso('frente', 6.1, 8.16, 7.74, 8.22, -0.18, 'BODEGA', { fondo: 0xe0ddd9, tinta: 0xb02a30 });
  // Lines of small print, broken into character-like marks
  for (let r = 0; r < 2; r++) {
    for (let i = 0; i < 9; i++) {
      if (i === 3 || i === 6) continue;
      const x = 4.17 + i * 0.117;
      pano('frente', x, x + 0.075, 7.33 + r * 0.17, 7.43 + r * 0.17, -0.18, 'liso', 0x4a4648);
    }
  }
  for (let r = 0; r < 3; r++) {
    for (let i = 0; i < 12; i++) {
      if (i === 3 || i === 7) continue;
      const x = 6.2 + i * 0.156;
      pano('frente', x, x + 0.1, 7.17 + r * 0.19, 7.29 + r * 0.19, -0.18, 'liso', 0x3b3a40);
    }
  }

  // Low gabled sheet-metal roof behind the parapet
  const c = W / 2, YR = 7.75, YE = 6.6;
  cuad([0, YE, 0.35], [c, YR, 0.35], [c, YR, ZB], [0, YE, ZB], 'metal', LAMINA);
  cuad([W, YE, 0.35], [c, YR, 0.35], [c, YR, ZB], [W, YE, ZB], 'metal', LAMINA);
  cuad([0, YE, ZB], [W, YE, ZB], [c + 0.01, YR, ZB], [c - 0.01, YR, ZB], 'concreto', GRIS);
  caja(c - 0.15, c + 0.15, YR - 0.06, YR + 0.05, 0.35, ZB, 'metal', 0x777a7a);
  // Translucent roof sheets
  const yr = x => YE + (YR - YE) * (x < c ? x / c : (W - x) / c) + 0.02;
  for (let i = 0; i < 4; i++) {
    const z = 5 + i * 5.5;
    for (const [a, b] of [[1.5, 4.3], [6.8, 9.6]]) {
      cuad([a, yr(a), z], [b, yr(b), z], [b, yr(b), z + 1], [a, yr(a), z + 1], 'liso', 0xb9c2bf);
    }
  }

  // Plain back wall, inferred: high windows and a service door
  rejilla(0.8, W - 0.8, 4.3, 5.7, 4, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, ZB, { vidrio: 0x56625f, marco: 0x8b8d8a, nx: 3, ny: 2 });
  }, { margenX: 0.3, margenY: 0.1 });
  caja(1.2, 2.2, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x4b4e50);
}
