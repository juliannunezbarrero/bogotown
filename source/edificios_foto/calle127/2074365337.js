export const medidas = { ancho: 12.9, fondo: 20.5, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e2dc, BL2 = 0xd6d3cb, TEJA = 0xb0694a, TEJA2 = 0x8f5038;
  const GRIS = 0x9a9a96, NEGRO = 0x24262a, VID = 0x3b444c, PIEDRA = 0x8b7a68, MADERA = 0x5a3b2a;
  const W = 12.7, XM = 5.6, ZI = 5.0, ZD = 3.8, ZB = 19.3, ZR = 11, YE = 6.1, YR = 7.1;

  // main volumes: recessed left part, projecting right part, low rear annex
  caja(0, XM, 0, YE, ZI, ZB, 'liso', BL);
  caja(XM, W, 0, YE, ZD, ZB, 'liso', BL);
  caja(2.8, 7.3, 0, 2.9, ZB, 20.5, 'liso', BL2);
  caja(2.8, 7.3, 2.9, 3.02, ZB, 20.5, 'concreto', GRIS);

  // low pitched roof, ridge parallel to the street
  const yAt = z => YE + 0.12 + (YR - YE) * (z - ZD) / (ZR - ZD);
  const zl = ZI - 0.4, zr = ZD - 0.4;
  const yr = YR + 0.12;
  inclinado(0, XM, yAt(zl), zl, yr, ZR, 'concreto', GRIS);
  inclinado(XM, W, yAt(zr), zr, yr, ZR, 'concreto', GRIS);
  inclinado(0, W, yr, ZR, YE + 0.12, ZB, 'concreto', GRIS);
  // white gable ends
  for (const x of [0, W]) {
    const zf = x === 0 ? zl : zr;
    cuad([x, yr, ZR], [x, YE, zf], [x, YE, ZR], [x, YE, ZB], 'liso', BL);
    cuad([x, yr, ZR], [x, yAt(zf), zf], [x, YE, zf], [x, YE, ZR], 'liso', BL);
  }
  cuad([XM, YE, zr], [XM, yAt(zr), zr], [XM, yAt(zl), zl], [XM, YE, zl], 'liso', BL);
  // eaves and fascias
  caja(0, XM, YE - 0.18, yAt(zl), zl, ZI + 0.05, 'liso', 0xf0eee8);
  caja(XM, W, YE - 0.18, yAt(zr), zr, ZD + 0.05, 'liso', 0xf0eee8);
  caja(0, W, YE - 0.12, YE + 0.12, ZB - 0.05, ZB + 0.15, 'liso', 0xf0eee8);
  // terracotta tile border above the front eaves
  inclinado(0, XM, yAt(zl) + 0.04, zl, yAt(zl + 1.3) + 0.04, zl + 1.3, 'ladrillo', TEJA);
  inclinado(XM, W, yAt(zr) + 0.04, zr, yAt(zr + 1.3) + 0.04, zr + 1.3, 'ladrillo', TEJA);
  caja(0, XM, yAt(zl) - 0.06, yAt(zl) + 0.04, zl - 0.04, zl + 0.04, 'liso', TEJA2);
  caja(XM, W, yAt(zr) - 0.06, yAt(zr) + 0.04, zr - 0.04, zr + 0.04, 'liso', TEJA2);

  // black water tank on the roof
  caja(1.5, 3.3, 6.4, 7.05, 8.1, 9.9, 'concreto', BL2);
  const cx = 2.4, cz = 9, N = 10;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    const ax = Math.cos(a), az = Math.sin(a), bx = Math.cos(b), bz = Math.sin(b);
    const R = 0.75, r = 0.35;
    cuad([cx + R * ax, 7.0, cz + R * az], [cx + R * bx, 7.0, cz + R * bz],
         [cx + R * bx, 8.0, cz + R * bz], [cx + R * ax, 8.0, cz + R * az], 'liso', NEGRO);
    cuad([cx + R * ax, 8.0, cz + R * az], [cx + R * bx, 8.0, cz + R * bz],
         [cx + r * bx, 8.2, cz + r * bz], [cx + r * ax, 8.2, cz + r * az], 'liso', NEGRO);
  }
  caja(cx - 0.33, cx + 0.33, 7.9, 8.24, cz - 0.33, cz + 0.33, 'liso', NEGRO);
  // small chimney
  caja(9.6, 10.3, 6.4, 7.7, 12, 12.7, 'liso', BL);
  caja(9.5, 10.4, 7.7, 7.85, 11.9, 12.8, 'liso', TEJA);

  // low tiled roof over the garage / entrance on the left
  const yc0 = 2.65, yc1 = 3.5, zc = 2.2;
  inclinado(0, XM, yc0 + 0.1, zc, yc1 + 0.1, ZI, 'ladrillo', TEJA);
  inclinado(0, XM, yc0 - 0.02, zc, yc1 - 0.02, ZI, 'liso', BL2);
  caja(0, XM, yc0 - 0.12, yc0 + 0.1, zc - 0.06, zc + 0.08, 'liso', BL);
  for (let i = 0; i <= 18; i++) {
    const x = 0.04 + i * (XM - 0.16) / 18;
    inclinado(x, x + 0.08, yc0 + 0.14, zc, yc1 + 0.14, ZI, 'liso', TEJA2);
  }
  for (const x of [0, XM - 0.2]) {
    caja(x, x + 0.2, 0, yc0, zc, zc + 0.2, 'liso', BL);
    cuad([x + 0.1, yc0 - 0.1, zc], [x + 0.1, yc0 + 0.1, zc], [x + 0.1, yc1 + 0.1, ZI], [x + 0.1, yc0 - 0.1, ZI], 'liso', BL);
  }
  // narrow tiled canopy on the right part
  inclinado(8.6, W, 2.85, ZD - 0.9, 3.2, ZD, 'ladrillo', TEJA);
  caja(8.6, W, 2.72, 2.85, ZD - 0.9, ZD, 'liso', BL);

  // ground floor, left: garage door and entrance
  caja(0.5, 3.5, 0, 2.4, ZI - 0.06, ZI, 'metal', MADERA);
  for (let i = 1; i < 10; i++) caja(0.5 + i * 0.3 - 0.015, 0.5 + i * 0.3 + 0.015, 0.05, 2.35, ZI - 0.09, ZI - 0.05, 'metal', 0x3e281d);
  caja(4.0, 5.0, 0, 2.2, ZI - 0.06, ZI, 'liso', 0x4a3226);
  ventana('frente', 5.08, 5.38, 0.2, 2.2, ZI, {vidrio: VID, marco: 0xf0eee8, grosor: 0.05});
  // ground floor, right
  caja(XM, W, 0, 0.7, ZD - 0.05, ZD, 'ladrillo', PIEDRA);
  ventana('frente', 6.1, 8.3, 0.8, 2.4, ZD, {vidrio: VID, marco: NEGRO, nx: 4});
  caja(8.9, 9.9, 0, 2.2, ZD - 0.1, ZD, 'liso', 0x4a3226);
  ventana('frente', 10.3, 12.2, 0.8, 2.4, ZD, {vidrio: VID, marco: NEGRO, nx: 3});

  // upper floor
  ventana('frente', 1.5, 4.1, 3.95, 5.4, ZI, {vidrio: VID, marco: 0x4a4d50, nx: 4, ny: 2});
  caja(1.4, 4.2, 3.82, 3.92, ZI - 0.12, ZI, 'liso', BL2);
  for (const a of [[6.5, 8.2], [10.1, 11.8]]) {
    ventana('frente', a[0], a[1], 3.9, 5.3, ZD, {vidrio: VID, marco: 0x4a4d50, nx: 3, ny: 2});
    caja(a[0] - 0.1, a[1] + 0.1, 3.77, 3.87, ZD - 0.12, ZD, 'liso', BL2);
  }

  // back facade
  rejilla(0.6, 12.1, 3.7, 5.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0x4a4d50, nx: 2});
  }, {margenX: 0.6, margenY: 0.1});
  ventana('fondo', 8.4, 11.2, 0.3, 2.4, ZB, {vidrio: VID, marco: 0x4a4d50, nx: 3});
  ventana('fondo', 4, 6, 1.0, 2.2, 20.5, {vidrio: VID, marco: 0x4a4d50, nx: 2, saliente: 0});

  // front yard, side walls and black street fence
  caja(0, W, 0, 0.06, 0, ZI, 'concreto', 0xa39d92);
  caja(0, 0.15, 0, 2.0, 0, ZI, 'liso', BL);
  caja(W - 0.15, W, 0, 2.0, 0, ZD, 'liso', BL);
  caja(5.5, W, 0, 0.5, 0, 0.2, 'ladrillo', PIEDRA);
  baranda('frente', 5.6, W - 0.15, 0.5, 0.1, {alto: 1.6, color: NEGRO, cada: 0.16});
  baranda('frente', 0.3, 5.4, 0.06, 0.1, {alto: 2.0, color: NEGRO, cada: 0.16});
  for (const x of [0.15, 2.85, 5.4, 7.8, 10.2, W - 0.25]) caja(x, x + 0.1, 0, 2.2, 0.04, 0.16, 'metal', NEGRO);
  // planting bed behind the fence
  caja(5.8, 8.4, 0, 0.55, 0.2, 1.0, 'liso', 0x4b5f38);
}
