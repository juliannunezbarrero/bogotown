export const medidas = { ancho: 27.4, fondo: 21.0, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa6513d, SALMON = 0xb4654f, ZOCALO = 0x6f6a66, BLANCO = 0xdedbd3;
  const TEJA = 0x8d6350, TEJA2 = 0x6f4a3c, VID = 0x35414a, MADERA = 0x5a4033, CREMA = 0xc9b594;
  const H = 6.1, R = 8.6, ZR = 7.4;

  // ---- main volumes ----
  caja(3.6, 26.8, 0, H, 0, 14.8, 'liso', ROJO);
  caja(0.6, 3.6, 0, H, 2.3, 14.8, 'liso', ROJO);
  // oblique right party wall
  pano('frente', 26.8, 27.4, 0, H, 0, 'liso', SALMON);
  cuad([27.4, 0, 0], [26.8, 0, 14.8], [26.8, H, 14.8], [27.4, H, 0], 'ladrillo', 0x9a5a46);
  cuad([27.4, H, 0], [27.1, H, ZR], [27.1, R - 0.03, ZR], [27.25, 7.35, 3.7], 'ladrillo', 0x9a5a46);
  cuad([27.1, H, ZR], [26.8, H, 14.8], [26.95, 7.33, 11.1], [27.1, R - 0.03, ZR], 'ladrillo', 0x9a5a46);

  // ---- chamfered corner ----
  const L = 3.78;
  const q = (s0, s1, y0, y1, off, mat, col) => {
    const P = (s, y) => [0.6 + 3 * s / L - 0.608 * off, y, 2.3 - 2.3 * s / L - 0.794 * off];
    cuad(P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1), mat, col);
  };
  q(0, L, 0, H, 0, 'liso', ROJO);
  q(0, L, 0, 0.6, 0.03, 'concreto', ZOCALO);
  q(0, L, 3.3, 3.5, 0.06, 'liso', BLANCO);
  q(1.0, 2.8, 0, 2.95, 0.05, 'liso', BLANCO);
  q(1.15, 1.85, 0.1, 2.3, 0.08, 'metal', 0x77716b);
  q(1.95, 2.65, 0.1, 2.3, 0.08, 'metal', 0x77716b);
  q(1.15, 2.65, 2.4, 2.85, 0.08, 'vidrio', VID);
  q(1.2, 2.6, 3.9, 5.5, 0.04, 'liso', BLANCO);
  q(1.3, 1.86, 4.0, 5.4, 0.07, 'vidrio', VID);
  q(1.94, 2.5, 4.0, 5.4, 0.07, 'vidrio', VID);

  // ---- main facade: paint sections, plinth, mouldings ----
  pano('frente', 16.4, 27.4, 0, H, -0.02, 'liso', SALMON);
  caja(3.6, 27.4, 0, 0.6, -0.06, 0, 'concreto', ZOCALO);
  caja(3.6, 27.4, 3.3, 3.5, -0.12, 0, 'liso', BLANCO);
  caja(16.3, 16.5, 0, 5.9, -0.1, 0, 'liso', 0x8c4333);
  caja(3.6, 27.3, 5.88, 6.08, -0.42, 0, 'liso', MADERA);

  // upper floor windows
  rejilla(4.0, 27.0, 3.95, 5.45, 9, 1, (a0, a1, y0, y1) => {
    const c = (a0 + a1) / 2;
    ventana('frente', c - 0.6, c + 0.6, y0, y1, -0.02, {vidrio: VID, marco: BLANCO, grosor: 0.09, saliente: 0.08, nx: 2, ny: 2});
    caja(c - 0.75, c + 0.75, y0 - 0.12, y0, -0.18, 0, 'concreto', 0xb8b0a5);
  }, {margenX: 0.2, margenY: 0});

  // ground floor helpers
  const puerta = (a, b, h, hojas, col) => {
    caja(a - 0.12, b + 0.12, 0, h + 0.12, -0.1, 0, 'liso', BLANCO);
    const w = (b - a) / hojas;
    for (let i = 0; i < hojas; i++) {
      pano('frente', a + i * w + 0.05, a + (i + 1) * w - 0.05, 0.05, h - 0.6, -0.13, 'metal', col);
      pano('frente', a + i * w + 0.05, a + (i + 1) * w - 0.05, h - 0.5, h, -0.13, 'vidrio', VID);
    }
  };
  const persiana = (a, b, h, col) => {
    caja(a - 0.1, b + 0.1, 0, h + 0.15, -0.09, 0, 'liso', 0x77716b);
    pano('frente', a, b, 0.03, h, -0.11, 'metal', col);
    for (let y = 0.35; y < h; y += 0.35) pano('frente', a, b, y, y + 0.04, -0.125, 'metal', 0x8b8883);
  };

  // white painted front with mural
  caja(4.0, 6.7, 0, 3.0, -0.09, 0, 'liso', BLANCO);
  pano('frente', 4.3, 5.2, 0.05, 2.4, -0.11, 'metal', 0xb9b5ad);
  cuad([5.5, 1.6, -0.11], [5.95, 1.0, -0.11], [6.4, 1.6, -0.11], [5.95, 2.3, -0.11], 'liso', 0x6f7680);
  cuad([5.7, 1.6, -0.12], [5.95, 1.25, -0.12], [6.2, 1.6, -0.12], [5.95, 2.0, -0.12], 'liso', BLANCO);

  ventana('frente', 7.3, 8.5, 1.0, 2.8, 0, {vidrio: VID, marco: BLANCO, nx: 2, ny: 3});
  persiana(9.1, 11.2, 2.8, 0xcfccc4);
  // dark mural and doorway
  pano('frente', 11.5, 14.0, 0.6, 3.1, -0.03, 'liso', 0x3b3440);
  cuad([11.7, 0.9, -0.04], [12.4, 0.7, -0.04], [12.7, 2.7, -0.04], [12.0, 2.9, -0.04], 'liso', 0xb06a86);
  puerta(12.8, 13.8, 2.6, 1, 0x3c3029);
  ventana('frente', 14.6, 15.8, 1.0, 2.8, 0, {vidrio: VID, marco: BLANCO, nx: 2, ny: 3});

  puerta(17.0, 19.8, 2.8, 4, 0xd3d0c8);
  puerta(21.0, 24.0, 2.8, 4, 0xd3d0c8);
  persiana(24.9, 27.0, 2.3, 0xa9a39c);
  // graffiti panel above the last shutter
  pano('frente', 24.8, 27.1, 2.5, 3.2, -0.11, 'liso', 0xd9d8d6);
  for (let i = 0; i < 6; i++) {
    const x = 24.95 + i * 0.34, d = i % 2 ? 0.12 : -0.05;
    cuad([x, 2.6, -0.125], [x + 0.1, 2.6, -0.125], [x + 0.2 + d, 3.08, -0.125], [x + 0.1 + d, 3.08, -0.125], 'liso', 0x2c2b33);
  }

  // ---- left side ----
  caja(0.54, 0.6, 0, 0.6, 2.3, 14.8, 'concreto', ZOCALO);
  caja(0.5, 0.6, 3.3, 3.5, 2.3, 14.8, 'liso', BLANCO);
  rejilla(2.8, 14.4, 3.95, 5.45, 4, 1, (a0, a1, y0, y1) => {
    const c = (a0 + a1) / 2;
    ventana('izq', c - 0.6, c + 0.6, y0, y1, 0.6, {vidrio: VID, marco: BLANCO, grosor: 0.09, nx: 2, ny: 2});
    ventana('izq', c - 0.6, c + 0.6, 1.1, 2.8, 0.6, {vidrio: VID, marco: BLANCO, grosor: 0.09, nx: 2, ny: 3});
  });

  // ---- back ----
  pano('fondo', 0.6, 26.8, 0, H, 14.83, 'liso', CREMA);
  [2.6, 5.6, 15.6, 18.6, 21.6, 24.6].forEach((c) => {
    ventana('fondo', c - 0.55, c + 0.55, 4.0, 5.3, 14.83, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('fondo', c - 0.55, c + 0.55, 1.1, 2.5, 14.83, {vidrio: VID, marco: BLANCO, nx: 2});
  });
  // link and rear annex
  caja(8.5, 12.5, 0, 3.0, 14.8, 16.0, 'liso', CREMA);
  caja(7.5, 13.2, 0, 3.2, 16.0, 20.8, 'ladrillo', 0x9a5a46);
  caja(7.45, 13.25, 3.2, 3.38, 15.95, 20.88, 'concreto', 0x99928a);
  techo(7.6, 13.1, 16.1, 20.7, 3.4, 'metal', 0x8d8780);
  ventana('izq', 17.4, 19.2, 1.0, 2.4, 7.5, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('der', 17.4, 19.2, 1.0, 2.4, 13.2, {vidrio: VID, marco: BLANCO, nx: 2});

  // ---- clay tile roof, hipped at the corner ----
  const ZF = -0.45, ZB = 14.9, XH = 7.0;
  cuad([3.5, H, ZF], [27.4, H, ZF], [27.15, R, ZR], [XH, R, ZR], 'liso', TEJA);
  cuad([0.4, H, ZB], [26.8, H, ZB], [27.15, R, ZR], [XH, R, ZR], 'liso', TEJA);
  cuad([0.4, H, 2.2], [1.95, H, 0.875], [3.5, H, ZF], [XH, R, ZR], 'liso', TEJA);
  cuad([0.4, H, ZB], [0.4, H, 8.5], [0.4, H, 2.2], [XH, R, ZR], 'liso', TEJA);

  // tile courses
  const u = 0.035;
  for (let x = 3.9; x < 27.0; x += 0.42) {
    const t = Math.min(1, (x - 3.5) / 3.5);
    const y = H + (R - H) * t + u, z = ZF + (ZR - ZF) * t;
    cuad([x, H + u, ZF], [x + 0.14, H + u, ZF], [x + 0.14, y, z], [x, y, z], 'liso', TEJA2);
  }
  for (let x = 0.9; x < 26.5; x += 0.6) {
    const t = Math.min(1, (x - 0.4) / 6.6);
    const y = H + (R - H) * t + u, z = ZB + (ZR - ZB) * t;
    cuad([x, H + u, ZB], [x + 0.16, H + u, ZB], [x + 0.16, y, z], [x, y, z], 'liso', TEJA2);
  }
  // ridge and hip caps
  caja(XH - 0.1, 27.15, R - 0.12, R + 0.1, ZR - 0.14, ZR + 0.14, 'liso', 0x9c705b);
  const lima = (x, z, dx, dz) => cuad(
    [x - dx, H + 0.06, z - dz], [x + dx, H + 0.06, z + dz],
    [XH + dx, R + 0.06, ZR + dz], [XH - dx, R + 0.06, ZR - dz], 'liso', 0x9c705b);
  lima(3.5, ZF + 0.05, 0.12, -0.05);
  lima(0.55, 2.2, 0.07, -0.1);
  lima(0.55, ZB - 0.12, 0.09, 0.08);
}
