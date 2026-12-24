export const medidas = { ancho: 11.9, fondo: 19.1, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.9, BL = 0xe9e8e4, ZOC = 0x8d8881, MAD = 0x9a6236, MADO = 0x5a3a26;
  const TEJA = 0xa8694a, TEJA2 = 0xc08a64, NEGRO = 0x1c1c1e, VID = 0x4d5f60;
  const ZF = 2.2, ZB = 15.3;

  // clay tile roof plane with raised tile rows
  function tejado(x0, x1, y0, z0, y1, z1, paso) {
    const g = 0.1;
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', TEJA);
    cuad([x0, y0 - g, z0], [x1, y0 - g, z0], [x1, y1 - g, z1], [x0, y1 - g, z1], 'liso', MADO);
    cuad([x0, y0 - g, z0], [x1, y0 - g, z0], [x1, y0, z0], [x0, y0, z0], 'liso', MADO);
    for (const x of [x0, x1]) {
      cuad([x, y0 - g, z0], [x, y1 - g, z1], [x, y1, z1], [x, y0, z0], 'liso', TEJA);
    }
    const n = Math.max(1, Math.round((x1 - x0) / paso)), p = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * p + p * 0.15, b = x0 + (i + 1) * p - p * 0.15, m = (a + b) / 2, h = 0.09;
      const c = i % 3 === 1 ? 0xb57a55 : TEJA2;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', c);
    }
  }

  // ---------- volumes ----------
  caja(0, W, 0, 5.65, ZF, ZB, 'liso', BL);
  caja(0, 5.0, 0, 3.0, ZB, 19.1, 'liso', BL);
  caja(0, 5.0, 3.0, 3.2, 18.95, 19.1, 'liso', BL);
  caja(0, 0.15, 3.0, 3.2, ZB, 18.95, 'liso', BL);
  caja(4.85, 5.0, 3.0, 3.2, ZB, 18.95, 'liso', BL);
  techo(0.15, 4.85, ZB, 18.95, 3.02, 'concreto', 0x99948b);
  caja(0, W, 0, 0.12, 0.2, ZF, 'ladrillo', 0x9a5f50);

  // ---------- main roof ----------
  const ZR = 8.75, YR = 7.05;
  tejado(0, W, 5.6, 1.5, YR, ZR, 0.29);
  tejado(0, W, 5.6, 15.7, YR, ZR, 0.4);
  caja(0, W, YR - 0.05, YR + 0.13, ZR - 0.13, ZR + 0.13, 'liso', TEJA);
  for (const x of [0.01, W - 0.01]) {
    cuad([x, 5.6, ZF], [x, 5.6, ZB], [x, YR - 0.02, ZR], [x, 5.72, ZF], 'liso', BL);
  }
  for (let i = 0; i < 20; i++) {
    const x = 0.2 + i * 0.6;
    caja(x, x + 0.09, 5.42, 5.56, 1.62, ZF, 'liso', MADO);
  }

  // ---------- upper floor ----------
  function ventanaMadera(a0, a1, y0, y1, p, n) {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: VID, marco: MAD, grosor: 0.1, saliente: 0.07, nx: n, ny: 1 });
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.09, y0, p - 0.12, p, 'liso', MAD);
  }
  ventanaMadera(0.55, 3.1, 3.95, 5.3, ZF, 4);
  ventanaMadera(8.25, 10.95, 3.95, 5.3, ZF, 4);

  // projecting timber bay
  const bx0 = 3.7, bx1 = 7.8, bz = 1.6;
  caja(bx0, bx1, 3.3, 5.5, bz, ZF, 'liso', MAD);
  caja(bx0 - 0.05, bx1 + 0.05, 3.2, 3.32, bz - 0.06, ZF, 'liso', MADO);
  caja(bx0 - 0.04, bx1 + 0.04, 4.02, 4.12, bz - 0.06, ZF, 'liso', 0x7c4c2a);
  rejilla(bx0 + 0.08, bx1 - 0.08, 4.16, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, bz, { vidrio: VID, marco: 0xa86f40, grosor: 0.08, nx: 2, ny: 1 });
  }, { margenX: 0.05, margenY: 0 });
  for (let i = 0; i < 20; i++) {
    const x = bx0 + 0.1 + i * 0.2;
    caja(x, x + 0.09, 3.36, 4.02, bz - 0.04, bz, 'liso', 0xb98350);
  }
  ventana('izq', bz + 0.06, ZF - 0.05, 4.16, 5.4, bx0, { vidrio: VID, marco: 0xa86f40 });
  ventana('der', bz + 0.06, ZF - 0.05, 4.16, 5.4, bx1, { vidrio: VID, marco: 0xa86f40 });

  // black downpipe on the left edge
  caja(0.08, 0.2, 0.12, 5.5, ZF - 0.12, ZF, 'metal', NEGRO);

  // ---------- ground floor behind the front wall ----------
  caja(1.5, 5.2, 0.12, 2.65, ZF - 0.07, ZF, 'liso', MADO);
  rejilla(1.6, 5.1, 0.16, 2.55, 6, 4, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, ZF - 0.11, ZF - 0.07, 'liso', 0xb0733c);
  }, { margenX: 0.03, margenY: 0.03 });
  caja(5.7, 6.75, 0.12, 2.5, ZF - 0.06, ZF, 'liso', MAD);
  ventana('frente', 5.95, 6.5, 1.2, 2.3, ZF - 0.06, { vidrio: VID, marco: 0x7c4c2a, nx: 2, ny: 3 });
  ventanaMadera(7.4, 10.9, 0.95, 2.5, ZF, 5);

  // tiled canopies
  const PX = 3.6;
  tejado(0, PX, 2.9, -0.15, 3.6, ZF, 0.26);
  tejado(7.95, W, 3.0, 1.15, 3.35, ZF, 0.26);
  for (let i = 0; i < 7; i++) {
    const x = 8.1 + i * 0.6;
    caja(x, x + 0.08, 2.84, 2.96, 1.3, ZF, 'liso', MADO);
  }

  // ---------- front wall with entrance gate and sweeping opening ----------
  const Z0 = 0.2, Z1 = 0.42, HT = 2.8, HB = 0.95;
  caja(0, 0.65, 0, HT, Z0, 1.0, 'liso', BL);
  caja(1.95, 2.45, 0, HT, Z0, Z1, 'liso', BL);
  caja(0, PX, 2.62, 2.88, Z0, Z1, 'liso', BL);
  caja(0, 0.2, 2.8, 2.98, Z0, ZF, 'liso', BL);
  caja(10.7, W, 0, HT, Z0, Z1, 'liso', BL);
  caja(11.35, W, 0, HT + 0.06, 0.08, 0.5, 'liso', 0xe2e1dc);
  caja(11.72, W, 0, HT, Z1, ZF, 'liso', BL);
  caja(4.0, 8.9, 0, HB, Z0, Z1, 'liso', BL);

  function alturaMuro(x) {
    let t = 0;
    if (x < 4.0) t = (4.0 - x) / 1.55;
    else if (x > 8.9) t = (x - 8.9) / 1.8;
    t = Math.min(1, Math.max(0, t));
    return HB + (HT - HB) * (1 - Math.sqrt(1 - t * t));
  }
  function curva(a, b) {
    const n = 14;
    for (let i = 0; i < n; i++) {
      // finer steps near the steep end
      const s0 = Math.sin(i / n * Math.PI / 2), s1 = Math.sin((i + 1) / n * Math.PI / 2);
      const u = a + (b - a) * s0, v = a + (b - a) * s1;
      const hu = alturaMuro(u), hv = alturaMuro(v);
      cuad([u, 0, Z0], [v, 0, Z0], [v, hv, Z0], [u, hu, Z0], 'liso', BL);
      cuad([u, 0, Z1], [v, 0, Z1], [v, hv, Z1], [u, hu, Z1], 'liso', BL);
      cuad([u, hu, Z0], [v, hv, Z0], [v, hv, Z1], [u, hu, Z1], 'liso', 0xf2f1ed);
    }
  }
  curva(4.0, 2.45);
  curva(8.9, 10.7);

  // base course
  caja(0, 0.65, 0, 0.16, Z0 - 0.03, Z0, 'liso', ZOC);
  caja(1.95, 11.35, 0, 0.16, Z0 - 0.03, Z0, 'liso', ZOC);

  // black iron bars in the opening
  for (let x = 2.65; x < 10.6; x += 0.17) {
    const h = alturaMuro(x);
    if (h < 2.45) caja(x, x + 0.025, h - 0.05, 2.62, 0.3, 0.325, 'metal', NEGRO);
  }
  caja(2.45, 10.7, 2.52, 2.57, 0.29, 0.335, 'metal', NEGRO);
  caja(3.35, 9.95, 1.5, 1.54, 0.29, 0.335, 'metal', NEGRO);

  // entrance gate
  caja(0.65, 1.95, 0.12, 0.2, 0.28, 0.33, 'metal', NEGRO);
  caja(0.65, 1.95, 1.15, 1.2, 0.28, 0.33, 'metal', NEGRO);
  caja(0.65, 1.95, 2.55, 2.62, 0.28, 0.33, 'metal', NEGRO);
  for (let i = 0; i <= 10; i++) {
    const x = 0.65 + i * 0.127;
    caja(x, x + 0.025, 0.12, 2.62, 0.29, 0.315, 'metal', NEGRO);
  }
  for (let i = 0; i < 5; i++) {
    const c = 0.79 + i * 0.255, r = 0.12;
    for (const y of [0.7, 1.9]) {
      cuad([c - r, y, 0.285], [c, y - 0.3, 0.285], [c - 0.02, y - 0.24, 0.285], [c - r + 0.04, y, 0.285], 'metal', NEGRO);
      cuad([c + r, y, 0.285], [c, y + 0.3, 0.285], [c + 0.02, y + 0.24, 0.285], [c + r - 0.04, y, 0.285], 'metal', NEGRO);
    }
  }
  // intercom and house number plate on the pillar
  caja(0.42, 0.54, 1.4, 1.65, Z0 - 0.03, Z0, 'metal', 0x3a3a3c);

  // ---------- rooftop elements ----------
  caja(3.6, 4.5, 6.1, 7.45, 5.0, 5.9, 'concreto', 0x4a4643);
  caja(3.52, 4.58, 7.45, 7.55, 4.92, 5.98, 'concreto', 0x35322f);
  caja(1.1, 1.9, 6.1, 7.2, 5.2, 6.0, 'liso', 0xb9b6ac);
  caja(1.05, 1.95, 7.2, 7.28, 5.15, 6.05, 'liso', 0x9f9c94);
  // satellite dish
  caja(3.75, 3.8, 7.5, 7.9, 5.3, 5.35, 'metal', 0xb8b8b8);
  cuad([3.5, 7.8, 5.28], [3.85, 7.65, 5.28], [4.0, 7.95, 5.36], [3.65, 8.1, 5.36], 'metal', 0xd8d8d8);
  // TV antenna
  caja(5.2, 5.24, 6.2, 8.6, 5.6, 5.64, 'metal', 0x777777);
  caja(4.85, 5.59, 8.4, 8.43, 5.6, 5.63, 'metal', 0x777777);
  caja(4.97, 5.47, 8.15, 8.18, 5.6, 5.63, 'metal', 0x777777);

  // ---------- back ----------
  const mb = { vidrio: VID, marco: 0x7c4c2a, nx: 3, ny: 1 };
  ventana('fondo', 0.8, 2.4, 3.95, 5.2, ZB, mb);
  ventana('fondo', 3.0, 4.6, 3.95, 5.2, ZB, mb);
  ventana('fondo', 5.8, 8.0, 3.95, 5.2, ZB, mb);
  ventana('fondo', 9.0, 11.2, 3.95, 5.2, ZB, mb);
  ventana('fondo', 5.8, 8.2, 0.1, 2.4, ZB, { vidrio: VID, marco: 0x7c4c2a, nx: 4, ny: 1 });
  ventana('fondo', 9.0, 11.2, 1.0, 2.4, ZB, mb);
  ventana('fondo', 1.4, 3.6, 1.0, 2.3, 19.1, mb);
  ventana('der', 16.4, 18.2, 1.0, 2.3, 5.0, mb);
}
