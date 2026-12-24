export const medidas = { ancho: 10, fondo: 20.2, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x9db9d8, AZUL2 = 0xa9c2dc, AZULS = 0x86a3c4, ROJO = 0x8e3030, ROJO2 = 0x9c3a36, ROJOS = 0x6f2425;
  const GRIS = 0x7d8794, NEGRO = 0x2b3033, CHAPA = 0xc6c9cb, CHAPA2 = 0xa7abae, CEM = 0x8b8983;
  const X = 3.2;            // boundary between the red and the blue fronts
  const R = 0.35;           // ground floor recess
  const ZB = 2.5;           // start of the taller rear shed

  // ---------- main volumes ----------
  caja(0, X, 0, 6.65, R, ZB, 'liso', ROJO);
  caja(X, 10, 0, 6.65, R, ZB, 'liso', AZUL);
  caja(0, 10, 0, 8.85, ZB, 20.2, 'concreto', 0x85868a);
  techo(0, 10, R, ZB, 6.66, 'concreto', 0x77787a);
  techo(0, 10, ZB, 20.2, 8.86, 'metal', 0x92979a);

  // upper walls, flush with the facade plane
  caja(0, X, 2.65, 6.65, 0, R, 'liso', ROJO);
  caja(X, 10, 2.65, 6.65, 0, R, 'liso', AZUL);

  // projecting crown bands
  caja(0, X, 6.0, 7.1, -0.16, 0.2, 'liso', ROJO2);
  caja(X, 9.62, 6.0, 7.1, -0.36, 0.2, 'liso', AZUL2);
  caja(9.62, 10, 2.65, 7.1, -0.1, 0.2, 'liso', AZUL2);
  pano('frente', X, 9.62, 6.0, 6.05, -0.365, 'liso', AZULS);
  pano('frente', X, 9.62, 7.04, 7.1, -0.365, 'concreto', 0x8d9cac);
  pano('frente', 0, X, 7.04, 7.1, -0.165, 'concreto', 0x74403d);
  // side parapets
  caja(0, 0.15, 6.65, 7.1, 0.2, ZB, 'liso', ROJOS);
  caja(9.85, 10, 6.65, 7.1, 0.2, ZB, 'liso', AZUL);
  caja(X - 0.07, X + 0.07, 6.65, 7.0, 0.2, ZB, 'concreto', 0x8a8f96);

  // ---------- blue upper wall ----------
  pano('frente', X, 9.62, 4.53, 4.57, -0.006, 'liso', AZULS);
  aviso('frente', 3.4, 8.6, 3.5, 4.4, -0.012, 'BURGER', {fondo: AZUL, tinta: 0x8dabc9});
  caja(X, 9.62, 2.65, 2.72, -0.05, 0, 'liso', AZULS);
  caja(5.3, 9.62, 2.98, 3.01, -0.03, 0, 'metal', 0x6d7f93);
  caja(5.42, 5.56, 2.92, 3.1, -0.14, 0, 'metal', 0xd4d6d6);
  caja(8.9, 9.05, 2.92, 3.1, -0.14, 0, 'metal', 0xd4d6d6);
  pano('frente', 5.5, 5.78, 2.7, 2.86, -0.055, 'liso', 0x39414a);
  // stains and cracks on the crown
  pano('frente', 6.0, 6.03, 6.4, 7.04, -0.364, 'liso', 0x8199b1);
  pano('frente', 8.1, 8.12, 6.55, 7.04, -0.364, 'liso', 0x8199b1);
  pano('frente', 3.5, 3.75, 6.75, 7.04, -0.364, 'liso', 0x93adc8);

  // ---------- blue ground floor ----------
  caja(2.85, 3.28, 0, 2.65, 0, R, 'liso', GRIS);
  caja(5.25, 5.8, 0, 2.65, 0, R, 'liso', GRIS);
  caja(9.5, 10, 0, 2.65, 0, R, 'liso', GRIS);
  pano('frente', 9.62, 9.9, 0.4, 0.85, -0.005, 'concreto', 0xd2d3cf);
  pano('frente', 9.55, 9.72, 0.75, 1.05, -0.006, 'concreto', 0xc7c9c6);
  caja(2.2, 10, 0, 0.28, -0.7, R, 'concreto', CEM);
  caja(2.2, 10, 0, 0.13, -1.0, -0.7, 'concreto', 0x7b7a75);

  const cortina = (a0, a1, col, linea, guia) => {
    caja(a0, a1, 0.28, 2.65, R - 0.08, R, 'metal', col);
    const n = 24, h = 2.3 / n;
    for (let i = 1; i < n; i++) pano('frente', a0, a1, 0.3 + i * h, 0.3 + i * h + 0.022, R - 0.086, 'metal', linea);
    caja(a0, a0 + 0.08, 0.28, 2.65, R - 0.16, R, 'metal', guia);
    caja(a1 - 0.08, a1, 0.28, 2.65, R - 0.16, R, 'metal', guia);
    caja(a0, a1, 0.28, 0.37, R - 0.12, R, 'metal', guia);
  };
  cortina(3.28, 5.25, 0xb89a72, 0x8a6238, 0xd0cdc4);
  cortina(5.8, 9.5, 0xd9dadb, 0xb2b5b8, 0xc3c6c9);
  // rust on the left shutter
  pano('frente', 3.36, 5.17, 0.38, 0.62, R - 0.09, 'metal', 0x7d4d28);
  pano('frente', 3.36, 5.17, 1.05, 1.2, R - 0.09, 'metal', 0xa2703f);
  pano('frente', 3.36, 5.17, 1.5, 1.6, R - 0.09, 'metal', 0xa87a4b);
  aviso('frente', 3.5, 5.05, 1.95, 2.42, R - 0.095, 'Rapcity', {fondo: 0xb89a72, tinta: 0x1d1a18});

  // graffiti strokes
  const trazo = (x0, y0, x1, y1, g, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g, ny = dx / l * g, z = R - 0.097;
    cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', col);
  };
  const tag = (pts, g, col) => {
    for (let i = 1; i < pts.length; i++) trazo(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], g, col);
  };
  tag([[3.85, 1.55], [4.05, 1.72], [4.22, 1.55], [4.02, 1.42], [3.85, 1.55]], 0.02, 0x1d1a18);
  tag([[4.4, 1.45], [4.5, 1.75], [4.6, 1.52], [4.72, 1.78], [4.76, 1.45]], 0.02, 0x1d1a18);
  tag([[3.86, 1.08], [3.96, 1.3], [4.04, 1.1], [4.12, 1.32], [4.2, 1.08]], 0.02, 0x1d1a18);
  tag([[5.98, 2.5], [6.28, 2.42], [6.0, 2.22], [6.3, 2.08], [6.02, 1.92], [6.26, 1.74],
       [5.98, 1.58], [6.24, 1.44], [6.0, 1.26], [6.2, 1.1], [6.02, 0.98]], 0.018, 0xc9393b);

  // ---------- red front ----------
  pano('frente', 0, X, 4.53, 4.56, -0.006, 'liso', ROJOS);
  pano('frente', 1.4, 2.5, 4.85, 4.93, -0.006, 'liso', 0xa8504a);
  caja(0, 0.3, 0, 2.65, 0, R, 'liso', ROJO);
  caja(1.95, 2.85, 0, 2.65, 0, R, 'liso', ROJO);
  caja(0.3, 1.0, 0, 0.6, 0.1, R, 'liso', ROJOS);
  ventana('frente', 0.3, 1.0, 0.6, 2.6, R, {vidrio: 0x27323a, marco: 0x3a2020, ny: 2});
  ventana('frente', 1.0, 1.95, 0.05, 2.6, R, {vidrio: 0x222c33, marco: 0x3a2020, nx: 2});

  // corrugated awning
  const zA = -1.4, yA = 3.1, yP = 4.1, xA = 3.1;
  cuad([0, yA, zA], [xA, yA, zA], [xA, yP, 0], [0, yP, 0], 'metal', 0xa9a8a2);
  for (let i = 0; i < 16; i++) {
    const x = 0.04 + i * 0.195;
    cuad([x, yA + 0.025, zA], [x + 0.07, yA + 0.025, zA], [x + 0.07, yP + 0.025, 0], [x, yP + 0.025, 0], 'metal', i % 4 === 1 ? 0x8d8274 : 0xc3c2bc);
  }
  caja(0, xA, yA - 0.13, yA + 0.02, zA - 0.04, zA + 0.03, 'metal', 0xd0cfc8);
  for (const x of [0.05, 1.5, 3.0]) {
    caja(x, x + 0.06, yA - 0.1, yA - 0.03, zA, 0, 'metal', 0x6a6a68);
    cuad([x, yA - 0.1, zA + 0.2], [x, yA + 0.02, zA + 0.2], [x, 2.3, 0], [x, 2.14, 0], 'metal', 0xd6d5cf);
  }

  // ---------- rear shed: corrugated front and black fascia ----------
  pano('frente', 0, 10, 6.66, 8.65, ZB - 0.01, 'metal', CHAPA);
  for (let i = 0; i < 56; i++) {
    const x = 0.03 + i * 0.178;
    caja(x, x + 0.08, 6.66, 8.65, ZB - 0.05, ZB, 'metal', i % 9 === 4 ? CHAPA2 : 0xd3d6d8);
  }
  caja(0, 10, 8.6, 9.2, ZB - 0.18, ZB + 0.12, 'liso', NEGRO);
  caja(0, 0.15, 8.6, 9.1, ZB + 0.12, 20.2, 'liso', NEGRO);
  caja(9.85, 10, 8.6, 9.1, ZB + 0.12, 20.2, 'liso', NEGRO);
  caja(0.15, 9.85, 8.6, 9.0, 20.05, 20.2, 'liso', NEGRO);
  // roof ribs and skylights
  for (let i = 1; i < 25; i++) caja(0.15, 9.85, 8.85, 8.9, ZB + i * 0.7, ZB + i * 0.7 + 0.06, 'metal', 0x7f8487);
  for (let i = 0; i < 3; i++) {
    caja(2.2, 3.4, 8.85, 9.0, 5.5 + i * 4.5, 7.5 + i * 4.5, 'vidrio', 0x9fb2ba);
    caja(6.6, 7.8, 8.85, 9.0, 5.5 + i * 4.5, 7.5 + i * 4.5, 'vidrio', 0x9fb2ba);
  }

  // ---------- kitchen exhaust on the red roof ----------
  const cx = 1.95, cz = 1.35, N = 14;
  const tronco = (y0, r0, y1, r1, col) => {
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'metal', col);
    }
  };
  caja(cx - 0.5, cx + 0.5, 6.65, 7.25, cz - 0.45, cz + 0.45, 'metal', 0x9da0a0);
  tronco(7.25, 0.3, 7.6, 0.3, 0x8f9292);
  tronco(7.6, 0.3, 7.85, 0.6, 0xa9acac);
  tronco(7.85, 0.6, 8.45, 0.6, 0xbfc1c0);
  tronco(8.06, 0.625, 8.12, 0.625, 0x8b8e8e);
  tronco(8.45, 0.65, 8.52, 0.65, 0xd0d2d1);
  tronco(8.45, 0.65, 8.45, 0.3, 0x5d6060);
  tronco(8.45, 0.3, 8.45, 0, 0x4a4d4d);
  // horizontal ducts
  caja(cx + 0.5, 3.1, 6.8, 7.2, 1.15, 1.55, 'metal', 0xb4b7b7);
  caja(2.7, 3.1, 6.8, 7.2, 1.55, ZB, 'metal', 0xb4b7b7);
  caja(0.6, cx - 0.5, 6.85, 7.15, 1.2, 1.5, 'metal', 0xc4c7c7);
  caja(0.6, 0.9, 6.65, 7.15, 1.2, 1.5, 'metal', 0xc4c7c7);

  // ---------- party walls (blank) and back ----------
  for (let i = 1; i < 5; i++) {
    const z = ZB + i * 3.54;
    pano('izq', z, z + 0.05, 0, 8.6, -0.0, 'concreto', 0x74757a);
    pano('der', z, z + 0.05, 0, 8.6, 10, 'concreto', 0x74757a);
  }
  rejilla(0.8, 9.2, 5.0, 6.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 20.13, {vidrio: 0x3c4a52, marco: 0x3a3d40, nx: 2, saliente: 0.05});
    pano('fondo', a0, a1, y0, y1, 20.2, 'vidrio', 0x3c4a52);
  }, {margenX: 0.3, margenY: 0.1});
  pano('fondo', 1.2, 2.3, 0, 2.2, 20.2, 'metal', 0x4a4e52);
  pano('fondo', 5.6, 8.6, 0, 2.7, 20.2, 'metal', 0x9a9da0);
}
