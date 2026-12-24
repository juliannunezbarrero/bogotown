export const medidas = { ancho: 9.0, fondo: 18.2, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0, ZB = 10.6, ZF = -0.7, ZL = 18.2;
  const BLANCO = 0xe2e2dd, LISO = 0xd6d5ce, VERDE = 0x53663a, VERDE_OSC = 0x43553a;
  const LADR = 0xa9674a, TIERRA = 0x9a8464, GRIS = 0x8f8d86;
  const VID = 0x2c2b2d, MARCO = 0x54443a, CORTINA = 0xb7b3aa;

  // ---------- main volumes ----------
  caja(0, W, 0, 2.75, 0.2, ZB, 'concreto', LISO);
  caja(0, W, 2.75, 8.2, ZF, ZB, 'ladrillo', BLANCO);
  // lower rear volume
  caja(0, W, 0, 3.3, ZB, ZL, 'ladrillo', 0x9c6248);
  techo(0.15, W - 0.15, ZB, ZL - 0.15, 3.32, 'concreto', GRIS);
  caja(0, 0.15, 3.3, 3.65, ZB, ZL, 'ladrillo', LADR);
  caja(W - 0.15, W, 3.3, 3.65, ZB, ZL, 'ladrillo', LADR);
  caja(0.15, W - 0.15, 3.3, 3.65, ZL - 0.15, ZL, 'ladrillo', LADR);

  // ---------- roof and parapets ----------
  techo(0.15, W - 0.15, ZF + 0.15, ZB - 0.15, 8.22, 'concreto', 0x85837d);
  caja(0, W, 7.8, 8.6, ZF - 0.05, ZF + 0.15, 'liso', VERDE);
  caja(0, W, 8.54, 8.6, ZF - 0.08, ZF + 0.17, 'liso', VERDE_OSC);
  caja(0, 0.15, 8.2, 8.5, ZF + 0.15, ZB, 'ladrillo', LADR);
  caja(W - 0.15, W, 8.2, 8.5, ZF + 0.15, ZB, 'ladrillo', LADR);
  caja(0.15, W - 0.15, 8.2, 8.5, ZB - 0.15, ZB, 'ladrillo', LADR);

  // blue water tank, low on the roof
  const cx = 1.6, cz = 6.2, n = 10, r0 = 0.55, r1 = 0.45, yb = 8.2, yt = 8.55;
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([cx + r0 * ca, yb, cz + r0 * sa], [cx + r0 * cb, yb, cz + r0 * sb],
         [cx + r1 * cb, yt, cz + r1 * sb], [cx + r1 * ca, yt, cz + r1 * sa], 'liso', 0x2b5f9e);
    cuad([cx + r1 * ca, yt, cz + r1 * sa], [cx + r1 * cb, yt, cz + r1 * sb],
         [cx, 8.59, cz], [cx, 8.59, cz], 'liso', 0x336bae);
  }

  // ---------- left side: brick above, earthy render below ----------
  pano('izq', 0, ZB, 6.1, 8.2, -0.0 + 0, 'ladrillo', LADR);
  pano('izq', 0.2, ZB, 0, 2.75, 0, 'concreto', TIERRA);
  pano('izq', 0, ZB, 2.75, 6.1, 0, 'concreto', TIERRA);
  // right party wall
  pano('der', 0.2, ZB, 0, 2.75, W, 'concreto', GRIS);
  pano('der', 0, ZB, 2.75, 8.2, W, 'concreto', GRIS);

  // ---------- projecting slab edge ----------
  caja(0, W, 2.68, 2.86, ZF - 0.06, 0.2, 'liso', VERDE_OSC);

  // ---------- upper windows ----------
  function vano(cortes, y0, y1) {
    const a = cortes[0], b = cortes[cortes.length - 1];
    for (let i = 0; i < cortes.length - 1; i++) {
      ventana('frente', cortes[i], cortes[i + 1], y0, y1, ZF, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.06});
    }
    caja(a - 0.05, b + 0.05, y0 - 0.08, y0, ZF - 0.09, ZF, 'concreto', 0xcfcec8);
  }
  vano([0.40, 0.78, 2.68, 4.60, 4.98], 3.75, 5.3);
  vano([5.54, 5.93, 8.19, 8.58], 3.75, 5.3);
  vano([0.40, 0.78, 2.68, 4.60, 4.98], 6.3, 7.75);
  vano([5.56, 5.94, 8.20, 8.60], 6.3, 7.75);

  // smooth white panel between the third-floor windows
  caja(5.0, 5.54, 6.25, 7.8, ZF - 0.03, ZF, 'liso', 0xe6e5e0);

  // tied curtains, second floor right
  const zc = ZF - 0.045, CT = 0x857468;
  cuad([5.98, 5.24, zc], [7.0, 5.24, zc], [6.42, 4.5, zc], [6.12, 4.5, zc], 'liso', CT);
  cuad([6.12, 4.5, zc], [6.42, 4.5, zc], [6.6, 3.81, zc], [6.02, 3.81, zc], 'liso', CT);
  cuad([7.12, 5.24, zc], [8.14, 5.24, zc], [8.0, 4.5, zc], [7.7, 4.5, zc], 'liso', CT);
  cuad([7.7, 4.5, zc], [8.0, 4.5, zc], [8.1, 3.81, zc], [7.52, 3.81, zc], 'liso', CT);
  // slim curtains, third floor left
  for (const x of [1.25, 2.4, 3.3, 4.15]) {
    cuad([x - 0.2, 7.69, zc], [x + 0.2, 7.69, zc], [x + 0.1, 6.36, zc], [x - 0.1, 6.36, zc], 'liso', 0x8a7a69);
  }

  // small lamp between the floors
  caja(4.28, 4.42, 5.85, 5.97, ZF - 0.16, ZF, 'metal', 0x222222);

  // ---------- for-sale signs ----------
  aviso('frente', 0.48, 2.25, 3.4, 3.65, ZF - 0.02, 'SE VENDE', {fondo: 0xe2e2dd, tinta: 0xb3262b});
  aviso('frente', 0.48, 2.25, 3.22, 3.4, ZF - 0.02, 'ESTA PROPIEDAD', {fondo: 0xe2e2dd, tinta: 0xb3262b});
  aviso('frente', 0.9, 1.76, 2.98, 3.18, ZF - 0.02, '300 810 3804', {fondo: 0xf0f0ec, tinta: 0x222222});

  // ---------- ground floor ----------
  const pilares = [[0, 0.13], [1.05, 1.4], [3.87, 4.15], [5.15, 5.55], [8.5, 8.6], [8.92, 9.0]];
  for (const [a, b] of pilares) caja(a, b, 0, 2.68, 0, 0.2, 'concreto', LISO);
  // lintels
  caja(0.13, 1.05, 2.4, 2.68, 0.02, 0.2, 'concreto', LISO);
  caja(1.4, 3.87, 2.3, 2.68, 0.02, 0.2, 'concreto', LISO);
  caja(4.15, 5.15, 2.35, 2.68, 0.02, 0.2, 'concreto', LISO);
  caja(5.55, 8.5, 2.35, 2.68, 0.02, 0.2, 'concreto', LISO);
  caja(8.6, 8.92, 2.2, 2.68, 0.02, 0.2, 'concreto', LISO);

  // roller shutters
  function cortina(a, b, y1) {
    caja(a, b, 0, y1, 0.14, 0.2, 'metal', CORTINA);
    for (let y = 0.12; y < y1 - 0.05; y += 0.14) {
      caja(a, b, y, y + 0.03, 0.12, 0.14, 'metal', 0x9b978e);
    }
    caja(a, b, 0, 0.07, 0.1, 0.14, 'metal', 0x77736b);
  }
  cortina(1.4, 3.87, 2.3);
  cortina(5.55, 8.5, 2.35);

  // graffiti on the left shutter
  aviso('frente', 1.95, 3.25, 1.5, 1.86, 0.11, '¿QUIÉN', {fondo: CORTINA, tinta: 0x8e3550});
  aviso('frente', 2.1, 3.45, 1.08, 1.44, 0.11, 'CARAJO ES', {fondo: CORTINA, tinta: 0x8e3550});
  aviso('frente', 2.0, 3.75, 0.62, 1.0, 0.11, 'CAICEDO?', {fondo: CORTINA, tinta: 0x8e3550});

  // painted no-parking symbol on the right shutter
  const px = 7.05, py = 1.42, m = 20, R = 0.38, r = 0.31;
  aviso('frente', px - 0.17, px + 0.17, py - 0.21, py + 0.21, 0.112, 'P', {fondo: CORTINA, tinta: 0x1c1c1c});
  for (let i = 0; i < m; i++) {
    const a = i / m * Math.PI * 2, b = (i + 1) / m * Math.PI * 2;
    cuad([px + R * Math.cos(a), py + R * Math.sin(a), 0.105], [px + R * Math.cos(b), py + R * Math.sin(b), 0.105],
         [px + r * Math.cos(b), py + r * Math.sin(b), 0.105], [px + r * Math.cos(a), py + r * Math.sin(a), 0.105], 'liso', 0x7c2f31);
  }
  cuad([px - 0.26, py + 0.21, 0.1], [px - 0.21, py + 0.26, 0.1],
       [px + 0.26, py - 0.21, 0.1], [px + 0.21, py - 0.26, 0.1], 'liso', 0x7c2f31);

  // left entrance door with white grille
  caja(0.13, 1.05, 0, 2.4, 0.15, 0.2, 'metal', 0xc9c8c2);
  ventana('frente', 0.2, 0.98, 0.75, 1.95, 0.15, {vidrio: 0x34363a, marco: 0xd8d7d1, grosor: 0.05, saliente: 0.04, nx: 4, ny: 6});
  ventana('frente', 0.2, 0.98, 2.0, 2.35, 0.15, {vidrio: 0x34363a, marco: 0xd8d7d1, grosor: 0.04, saliente: 0.04, nx: 4, ny: 1});
  rejilla(0.2, 0.98, 0.1, 0.7, 2, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.12, 0.15, 'metal', 0xb9b8b1);
  }, {margenX: 0.04, margenY: 0.04});
  aviso('frente', 0.45, 0.78, 1.25, 1.55, 0.1, 'SE VENDE', {fondo: 0xe8e6de, tinta: 0x333333});

  // central white metal door
  caja(4.15, 5.15, 0, 2.35, 0.15, 0.2, 'metal', 0xcfcdc5);
  rejilla(4.2, 5.1, 0.08, 1.3, 2, 2, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.12, 0.15, 'metal', 0xc2bfb6);
  }, {margenX: 0.04, margenY: 0.04});
  ventana('frente', 4.22, 5.08, 1.36, 2.28, 0.15, {vidrio: 0x9c9a92, marco: 0xd5d3cb, grosor: 0.05, saliente: 0.04, nx: 4, ny: 4});
  caja(4.96, 5.02, 1.0, 1.12, 0.08, 0.12, 'metal', 0x55534e);

  // utility meter cabinets at the right end
  caja(8.6, 8.92, 0, 2.2, 0.14, 0.2, 'concreto', 0x8c877b);
  for (let i = 0; i < 4; i++) {
    caja(8.64, 8.88, 0.35 + i * 0.44, 0.7 + i * 0.44, 0.08, 0.14, 'metal', i % 2 ? 0x6f6c62 : 0xa7a294);
  }
  // downpipe on the right edge
  caja(8.88, 8.95, 2.86, 7.8, ZF - 0.07, ZF, 'metal', 0x8b8b86);

  // ---------- back ----------
  pano('fondo', 0, W, 3.65, 8.2, ZB + 0.01, 'concreto', TIERRA);
  for (const y of [3.95, 6.4]) {
    for (const x of [1.0, 5.6]) {
      ventana('fondo', x, x + 2.4, y, y + 1.3, ZB + 0.01, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    }
  }
  ventana('fondo', 1.2, 3.0, 1.1, 2.3, ZL, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(6.0, 6.95, 0, 2.15, ZL - 0.05, ZL, 'metal', 0x6d6a64);
}
