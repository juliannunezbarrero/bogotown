export const medidas = { ancho: 13, fondo: 18.5, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13, B = 18.3, R = 0.22;
  const GRIS = 0xa9a69e, GRIS2 = 0x8d8b86, MARCO = 0x8e989f, PILAR = 0x9aa3a9, BLANCO = 0xd6d3ca, OSC = 0x24211f;

  // ---------- main masses ----------
  caja(0, W, 2.6, 11.5, R, B, 'concreto', GRIS);
  caja(0, W, 0, 2.6, 1.4, B, 'concreto', GRIS2);
  techo(0.2, W - 0.2, 0.22, B - 0.2, 11.52, 'concreto', 0x7f7b74);

  // front spandrels, windows stay recessed between them
  const bandas = [[2.45, 3.72], [5.0, 6.5], [7.85, 9.35], [10.7, 12.2]];
  bandas.forEach(([y0, y1], i) => {
    caja(0, W, y0, y1, 0, R, 'concreto', i === 0 ? 0x96958f : GRIS);
    const zs = i === 0 ? 1.4 : R;
    cuad([0, y0, 0], [W, y0, 0], [W, y0, zs], [0, y0, zs], 'concreto', 0x6d6a66);
    if (i < 3) caja(0, W, y1 - 0.05, y1 + 0.02, -0.06, R, 'concreto', 0x777570);
    if (i > 0) caja(0, W, y0, y0 + 0.05, -0.04, 0.02, 'concreto', 0x7b7974);
  });
  // weathered coping
  caja(0, W, 12.2, 12.27, -0.05, 0.26, 'concreto', 0x68645e);
  // side and rear parapets
  caja(0, 0.2, 11.5, 12.2, R, B, 'concreto', GRIS2);
  caja(W - 0.2, W, 11.5, 12.2, R, B, 'concreto', GRIS2);
  caja(0.2, W - 0.2, 11.5, 12.2, B - 0.2, B, 'concreto', GRIS2);

  // ---------- upper-floor windows: 4 bays, narrow / wide / narrow ----------
  const bays = [[0.15, 3.1], [3.35, 6.25], [6.45, 9.55], [9.75, 12.88]];
  const pisos = [
    { y0: 3.74, y1: 5.0, v: [0xa39a8b, 0x8d979c, 0xb3b9b9, 0x59666c] },
    { y0: 6.52, y1: 7.85, v: [0xa3a59f, 0x9c9f9b, 0x929dab, 0xa0a29b] },
    { y0: 9.37, y1: 10.7, v: [0x52605c, 0x4d5450, 0x5d6d8d, 0x62718e] }
  ];
  pisos.forEach((f) => {
    // end jambs and piers
    [[0, 0.15], [3.1, 3.35], [6.25, 6.45], [9.55, 9.75], [12.88, W]].forEach(([a, b]) => {
      caja(a, b, f.y0 - 0.02, f.y1, 0.06, R, 'liso', PILAR);
    });
    bays.forEach(([a, b], i) => {
      const s = 0.43, t = f.y1 - 0.34, v = f.v[i];
      ventana('frente', a + s, b - s, f.y0, f.y1, 0.2, { vidrio: v, marco: MARCO, grosor: 0.05, saliente: 0.05 });
      [[a, a + s], [b - s, b]].forEach(([c, d]) => {
        ventana('frente', c, d, f.y0, t, 0.2, { vidrio: v, marco: MARCO, grosor: 0.05, saliente: 0.08 });
        ventana('frente', c, d, t, f.y1, 0.2, { vidrio: 0x75848c, marco: MARCO, grosor: 0.05, saliente: 0.08 });
      });
    });
  });

  // white security bars, second floor
  const rejas = (a, b, n) => {
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.012, x + 0.012, 3.74, 5.0, 0.09, 0.2, 'metal', 0xdedbd2);
    }
    [4.05, 4.4, 4.75].forEach((y) => caja(a, b, y - 0.012, y + 0.012, 0.08, 0.2, 'metal', 0xdedbd2));
  };
  rejas(0.6, 2.65, 11);
  rejas(10.2, 12.43, 13);
  rejas(7.3, 9.1, 9);

  // fourth-floor open casements and sill clutter
  caja(8.98, 9.05, 9.42, 10.62, -0.02, 0.2, 'metal', 0x737d84);
  caja(10.12, 10.18, 9.42, 10.62, -0.02, 0.2, 'metal', 0x737d84);
  [1.0, 1.35, 1.7, 2.05].forEach((x, i) => {
    caja(x, x + 0.2, 9.37, 9.54, 0.0, 0.17, 'liso', i % 2 ? 0x9b4a3c : 0xb06a74);
    caja(x + 0.03, x + 0.17, 9.54, 9.7, 0.03, 0.15, 'liso', 0x496b35);
  });

  // ---------- ground floor ----------
  // piers
  [[0, 0.45], [3.95, 4.7], [5.9, 6.6], [9.1, 9.5], [12.4, W]].forEach(([a, b]) => {
    caja(a, b, 0, 2.45, 0, 1.4, 'liso', BLANCO);
    caja(a, b, 0, 0.3, -0.02, 0.02, 'liso', 0x8b8780);
  });
  // dark shop backs
  pano('frente', 0.45, 3.95, 0, 2.45, 1.37, 'liso', 0x3a332c);
  pano('frente', 6.6, 9.1, 0, 2.45, 1.37, 'liso', 0x4a3a2f);
  pano('frente', 9.5, 12.4, 0, 2.45, 1.37, 'liso', 0x33291f);
  techo(0.45, 12.4, 0.02, 1.4, 0.03, 'concreto', 0x77706a);

  // rolled-up shutters
  [[0.45, 3.95], [6.6, 9.1], [9.5, 12.4]].forEach(([a, b], i) => {
    const y0 = i === 0 ? 2.25 : 2.05;
    caja(a, b, y0, 2.45, 0.08, 0.32, 'metal', 0xb9b6a9);
    for (let y = y0 + 0.08; y < 2.42; y += 0.1) caja(a, b, y, y + 0.02, 0.06, 0.09, 'metal', 0x8e8c82);
  });

  // hardware store: showcase, shelves with goods, glass entrance
  caja(0.85, 2.05, 0, 2.25, 0.55, 1.4, 'liso', OSC);
  const tonos = [0xb63d2e, 0xd8b43a, 0x3b67a5, 0xd4d0c4, 0x5c7d4a, 0xc97832];
  rejilla(0.9, 2.0, 0.65, 2.2, 7, 7, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y0 + (y1 - y0) * (0.65 + 0.1 * ((i + j) % 3)), 0.53, 'liso', tonos[(i * 5 + j * 2) % 6]);
  }, { margenX: 0.02, margenY: 0.03 });
  for (let j = 0; j <= 7; j++) {
    const y = 0.63 + j * 0.221;
    caja(0.85, 2.05, y, y + 0.025, 0.46, 0.55, 'metal', 0xc9c6bd);
  }
  caja(0.85, 2.05, 0, 0.6, 0.45, 0.55, 'liso', 0xb7b2a5);
  ventana('frente', 2.15, 3.85, 0.05, 2.2, 1.3, { vidrio: 0x4d5961, marco: 0x55595c, nx: 3, ny: 2 });
  aviso('frente', 0.46, 0.84, 0.35, 2.3, 0.03, 'FERRETERIA', { fondo: 0xe8bd22, tinta: 0x222222 });
  caja(0.45, 0.85, 0.33, 2.32, 0.04, 0.12, 'liso', 0xe8bd22);
  aviso('frente', 4.05, 4.48, 0.55, 2.38, -0.05, 'FERRETERIA', { fondo: 0xe8bd22, tinta: 0x222222 });
  caja(4.04, 4.49, 0.54, 2.39, -0.04, 0, 'liso', 0xe8bd22);

  // yellow barred residential door
  caja(4.7, 5.9, 0, 2.45, 0.22, 1.4, 'liso', 0x3b372b);
  const ORO = 0xb3a361;
  caja(4.7, 4.79, 0, 2.42, 0.08, 0.22, 'metal', ORO);
  caja(5.81, 5.9, 0, 2.42, 0.08, 0.22, 'metal', ORO);
  caja(4.79, 5.81, 2.33, 2.42, 0.08, 0.22, 'metal', ORO);
  caja(4.79, 5.81, 0, 0.22, 0.1, 0.22, 'metal', ORO);
  caja(5.27, 5.33, 0.22, 2.33, 0.09, 0.22, 'metal', ORO);
  [1.1, 1.24].forEach((y) => caja(4.79, 5.81, y, y + 0.05, 0.1, 0.22, 'metal', ORO));
  for (let i = 1; i < 10; i++) {
    const x = 4.79 + i * 0.102;
    caja(x - 0.012, x + 0.012, 0.22, 2.33, 0.12, 0.22, 'metal', ORO);
  }
  // meter and notices on the white pier
  caja(6.05, 6.27, 1.3, 1.65, -0.04, 0, 'metal', 0x9a9a94);
  aviso('frente', 6.33, 6.52, 1.45, 1.75, -0.012, 'SE ARRIENDA', { fondo: 0xe8e6de, tinta: 0x333333 });

  // chicken shop: steel counter and heated display
  caja(6.62, 7.8, 0, 0.95, 0.2, 0.85, 'metal', 0x92979a);
  caja(6.66, 7.76, 0.95, 1.55, 0.28, 0.8, 'vidrio', 0x8c8069);
  caja(6.62, 7.8, 1.55, 1.62, 0.22, 0.85, 'metal', 0xb8bcbd);
  caja(6.72, 7.7, 1.0, 1.15, 0.24, 0.3, 'liso', 0xa8642f);
  pano('frente', 7.95, 9.0, 0.05, 2.0, 1.34, 'liso', 0x8a6a4a);
  caja(8.25, 9.05, 0.7, 0.78, 0.75, 1.36, 'liso', 0x9a6a3b);

  // restaurant: display, dark timber wall, glazed right half
  caja(9.55, 10.35, 0, 0.9, 0.35, 1.0, 'liso', 0xb8b2a6);
  caja(9.6, 10.3, 0.9, 1.85, 0.4, 0.95, 'vidrio', 0x8a7a5c);
  [1.2, 1.5].forEach((y) => caja(9.6, 10.3, y, y + 0.03, 0.37, 0.41, 'metal', 0xd0ccc0));
  for (let i = 0; i < 6; i++) caja(10.45, 11.3, 0.3 + i * 0.3, 0.42 + i * 0.3, 1.3, 1.4, 'liso', 0x6d4b30);
  ventana('frente', 11.35, 12.35, 0.75, 2.0, 1.3, { vidrio: 0x4b5a4a, marco: 0x3a2c22, nx: 2 });
  caja(11.35, 12.35, 0, 0.75, 1.2, 1.4, 'liso', 0x7c5b3e);
  // vent grille
  caja(12.55, 12.87, 1.65, 2.15, -0.05, 0, 'metal', 0xd2d0c8);
  for (let i = 0; i < 6; i++) caja(12.58, 12.84, 1.7 + i * 0.07, 1.72 + i * 0.07, -0.07, -0.05, 'metal', 0x8b8a84);

  // ---------- signs ----------
  const letrero = (a, b, y0, y1, sal, txt, fondo, tinta) => {
    caja(a, b, y0, y1, -sal, 0, 'liso', fondo);
    aviso('frente', a + 0.01, b - 0.01, y0 + 0.01, y1 - 0.01, -sal - 0.012, txt, { fondo, tinta });
  };
  // LCS Colombia, covering windows of the second bay
  caja(3.1, 7.0, 3.68, 5.02, -0.13, 0.2, 'liso', 0x1d626b);
  aviso('frente', 3.95, 6.95, 4.2, 4.97, -0.145, 'LCS Colombia', { fondo: 0x1d6670, tinta: 0xffffff });
  pano('frente', 3.12, 3.95, 4.2, 4.97, -0.142, 'liso', 0x1d6670);
  aviso('frente', 3.12, 6.98, 3.9, 4.18, -0.145, 'Importador Mayorista de Computadores', { fondo: 0xe9eef0, tinta: 0x27306b });
  aviso('frente', 3.12, 6.98, 3.7, 3.89, -0.145, 'www.lcscolombia.com', { fondo: 0x1d626b, tinta: 0xffffff });
  // spiral-like round logo
  const anillo = (cx, cy, r0, r1, z, col) => {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
        [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  };
  anillo(3.56, 4.57, 0.23, 0.32, -0.15, 0xffffff);
  anillo(3.56, 4.57, 0.08, 0.16, -0.15, 0xffffff);
  pano('frente', 3.56, 3.95, 4.84, 4.89, -0.15, 'liso', 0xffffff);

  letrero(1.05, 3.05, 2.5, 3.2, 0.08, 'COMERCIAL LA FERRETERIA', 0x26378c, 0xffffff);
  letrero(3.05, 3.5, 2.5, 3.2, 0.08, 'PINTURAS', 0xe5c936, 0x26378c);
  letrero(0.2, 0.85, 2.5, 2.82, 0.12, 'Pintuco', 0x173a86, 0xffffff);
  letrero(7.05, 8.95, 3.2, 3.68, 0.16, 'Tio Broaster', 0xe6cf63, 0xb3262b);
  letrero(9.0, 11.95, 2.48, 2.84, 0.12, 'RESTAURANTE', 0x2f7fb8, 0xffffff);
  letrero(11.95, 12.98, 2.48, 2.84, 0.12, '318 641 3376', 0x2f7fb8, 0xffffff);
  // pale ledge above the restaurant
  caja(9.0, 12.95, 3.27, 3.38, -0.18, 0, 'liso', 0xc5c5c0);
  // cables along the facade
  caja(0.1, 7.05, 3.36, 3.385, -0.03, 0, 'metal', 0x35332f);
  caja(4.0, 9.0, 2.9, 2.92, -0.03, 0, 'metal', 0x35332f);
  caja(12.9, 12.95, 3.4, 12.2, -0.04, 0.02, 'metal', 0x77756f);

  // ---------- glazed rooftop room, left side ----------
  const px0 = 0.3, px1 = 6.2, pz0 = 0.55, pz1 = 6.5;
  caja(px0, px1, 11.5, 14.2, pz0, pz1, 'liso', 0x6c7274);
  ventana('frente', px0 + 0.05, px1 - 0.05, 12.2, 14.15, pz0, { vidrio: 0x53625f, marco: 0x59605f, grosor: 0.06, nx: 9 });
  ventana('der', pz0 + 0.05, pz1 - 0.1, 12.2, 14.1, px1, { vidrio: 0x5c6c70, marco: 0x59605f, grosor: 0.06, nx: 7 });
  ventana('izq', pz0 + 0.05, pz1 - 0.1, 12.2, 14.1, px0, { vidrio: 0x5c6c70, marco: 0x59605f, grosor: 0.06, nx: 7 });
  caja(px0 - 0.15, px1 + 0.2, 14.2, 14.32, pz0 - 0.3, pz1 + 0.1, 'metal', 0x565b5c);
  inclinado(px0 - 0.15, px1 + 0.2, 14.32, pz0 - 0.3, 14.55, pz1 + 0.1, 'metal', 0x858b8c);
  cuad([px0 - 0.15, 14.32, pz0 - 0.3], [px0 - 0.15, 14.32, pz1 + 0.1], [px0 - 0.15, 14.55, pz1 + 0.1], [px0 - 0.15, 14.32, pz0 - 0.3], 'metal', 0x565b5c);
  cuad([px1 + 0.2, 14.32, pz0 - 0.3], [px1 + 0.2, 14.32, pz1 + 0.1], [px1 + 0.2, 14.55, pz1 + 0.1], [px1 + 0.2, 14.32, pz0 - 0.3], 'metal', 0x565b5c);
  pano('fondo', px0 - 0.15, px1 + 0.2, 14.3, 14.55, pz1 + 0.1, 'metal', 0x565b5c);
  cuad([px0 - 0.15, 14.2, pz0 - 0.3], [px1 + 0.2, 14.2, pz0 - 0.3], [px1 + 0.2, 14.2, pz0], [px0 - 0.15, 14.2, pz0], 'metal', 0x4a4f50);

  // ---------- timber pergola with planting, right side ----------
  const MAD = 0x8a6c42;
  [10.4, 12.5].forEach((x) => [0.7, 2.7].forEach((z) => caja(x, x + 0.1, 11.5, 13.6, z, z + 0.1, 'liso', MAD)));
  [0.7, 2.7].forEach((z) => caja(10.3, 12.7, 13.55, 13.67, z, z + 0.1, 'liso', MAD));
  for (let i = 0; i < 8; i++) caja(10.36 + i * 0.31, 10.42 + i * 0.31, 13.67, 13.75, 0.5, 3.0, 'liso', MAD);
  for (let i = 0; i < 6; i++) caja(10.4, 12.6, 12.3 + i * 0.22, 12.34 + i * 0.22, 0.72, 0.76, 'liso', MAD);
  for (let i = 1; i < 8; i++) caja(10.4 + i * 0.27, 10.44 + i * 0.27, 11.5, 13.6, 0.75, 0.79, 'liso', MAD);
  caja(10.5, 12.7, 11.5, 12.2, 0.8, 1.3, 'liso', 0x6d5a48);
  for (let i = 0; i < 9; i++) {
    const x = 10.95 + (i % 5) * 0.34, h = 12.65 + ((i * 7) % 5) * 0.17;
    caja(x, x + 0.36, 12.1, h, 0.8 + (i % 3) * 0.12, 1.2 + (i % 2) * 0.12, 'liso', i % 2 ? 0x4c6030 : 0x637440);
  }

  // ---------- rear roof: stair head and water tank ----------
  caja(8.6, 11.4, 11.5, 13.9, 10.5, 14, 'concreto', 0x99958c);
  caja(8.5, 11.5, 13.9, 14.02, 10.4, 14.1, 'concreto', 0x75716a);
  pano('frente', 9.3, 10.2, 11.52, 13.5, 10.48, 'metal', 0x5e6466);
  caja(2.5, 4.3, 11.5, 13.0, 13, 14.8, 'liso', 0x3a3f42);

  // ---------- back facade (inferred) ----------
  pisos.forEach((f) => {
    caja(0, W, f.y0 - 0.12, f.y0 - 0.02, B, B + 0.08, 'concreto', 0x7d7a74);
    bays.forEach(([a, b]) => {
      ventana('fondo', a + 0.3, b - 0.3, f.y0, f.y1, B, { vidrio: 0x68767c, marco: MARCO, nx: 3 });
    });
  });
  pano('fondo', 1.0, 2.0, 0, 2.2, B + 0.02, 'metal', 0x5f625f);
  ventana('fondo', 3.6, 6.0, 1.0, 2.2, B, { vidrio: 0x5f6b70, marco: MARCO, nx: 3 });
  ventana('fondo', 7.0, 9.3, 1.0, 2.2, B, { vidrio: 0x5f6b70, marco: MARCO, nx: 3 });
}
