export const medidas = { ancho: 14.0, fondo: 6.7, alto: 5.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.0;
  const BRICK = 0x9a7a66, BRICK2 = 0x8c6a58, GRIS = 0x8f8a82, BLANCO = 0xd4d3cc;
  const TEJA = 0xc6c5be, TEJA2 = 0xafaea8, ACERO = 0x3f4444, VIDRIO = 0x39454c;
  const EAVE = 3.9, RIDGE = 5.5, ZF = 0.35, ZR = 3.5, ZB = 6.6;
  const BX = 3.5, BZ0 = 0.9, BZ1 = 6.1, BY = 4.12;

  // ---- floor slab and main shed volume ----
  caja(0, W, 0, 0.1, 0.05, 6.55, 'concreto', 0x85817a);
  caja(BX, 13.8, 0, BY, BZ0, BZ1, 'liso', BLANCO);

  // ---- street wall, worn brick with piers and coping ----
  caja(0, W, 0, 2.45, 0, 0.2, 'ladrillo', BRICK);
  caja(0, W, 2.45, 2.55, -0.04, 0.24, 'concreto', GRIS);
  caja(0, W, 0, 0.22, -0.03, 0, 'concreto', 0x77736b);
  for (let i = 0; i <= 5; i++) {
    const x = i * (W - 0.28) / 5;
    caja(x, x + 0.28, 0, 2.45, -0.06, 0, 'concreto', 0x99918a);
  }

  // side yard walls
  caja(0, 0.2, 0, 2.45, 0.2, 6.55, 'ladrillo', BRICK2);
  caja(0, 0.24, 2.45, 2.55, 0.24, 6.55, 'concreto', GRIS);
  caja(13.8, W, 0, 2.45, 0.2, 6.55, 'ladrillo', BRICK2);
  caja(13.76, W, 2.45, 2.55, 0.24, 6.55, 'concreto', GRIS);
  // back wall of the open bay
  caja(0.2, BX, 0, 2.45, 5.95, 6.1, 'ladrillo', BRICK);

  // ---- mural / graffiti on the street wall ----
  const tonos = [0x8fa9b8, 0xa9a3b8, 0x6f94ad, 0xb5b3a4, 0x7e9c94];
  for (let b = 0; b < 5; b++) {
    const s = b * (W - 0.28) / 5 + 0.28;
    const e = (b + 1) * (W - 0.28) / 5;
    pano('frente', s, e, 0.28, 2.2, -0.008, 'liso', b === 0 ? 0x9b8b80 : [0x9eabb0, 0xa7a5a6, 0x93a6af, 0xa3a69f][b - 1]);
    if (b === 0) continue;
    const n = 4, w = (e - s) / n;
    for (let k = 0; k < n; k++) {
      const a = s + k * w + 0.04, c = s + (k + 1) * w - 0.04;
      const lean = ((k + b) % 3 - 1) * 0.08;
      const lo = 0.5 + ((k * 2 + b) % 3) * 0.1;
      const hi = 1.75 + ((k + b * 2) % 3) * 0.13;
      const q = (d, z, col) => cuad(
        [a + d + Math.max(0, -lean), lo + d, z],
        [c - d - Math.max(0, lean), lo + d + 0.06, z],
        [c - d - Math.max(0, -lean), hi - d, z],
        [a + d + Math.max(0, lean), hi - d - 0.08, z], 'liso', col);
      q(0, -0.016, 0x343a45);
      q(0.06, -0.024, tonos[(k + b * 2) % 5]);
      const m = (a + c) / 2;
      cuad([m - 0.07, lo + 0.35, -0.032], [m + 0.08, lo + 0.4, -0.032],
           [m + 0.05, hi - 0.4, -0.032], [m - 0.05, hi - 0.45, -0.032], 'liso', 0x3d4650);
    }
  }
  // painted face with green hat
  const fx = 9.75;
  pano('frente', fx - 0.36, fx + 0.36, 0.75, 1.5, -0.04, 'liso', 0xa88770);
  pano('frente', fx - 0.52, fx + 0.52, 1.5, 1.62, -0.04, 'liso', 0x3f5548);
  cuad([fx - 0.38, 1.62, -0.04], [fx + 0.38, 1.62, -0.04],
       [fx + 0.26, 2.02, -0.04], [fx - 0.26, 2.02, -0.04], 'liso', 0x536b58);
  pano('frente', fx - 0.23, fx - 0.08, 1.24, 1.33, -0.046, 'liso', 0x292b2d);
  pano('frente', fx + 0.08, fx + 0.23, 1.24, 1.33, -0.046, 'liso', 0x292b2d);
  pano('frente', fx - 0.16, fx + 0.16, 0.9, 0.97, -0.046, 'liso', 0x5a3835);

  // ---- shed front, visible above the street wall ----
  pano('frente', BX, 13.8, 0.1, 2.55, BZ0 - 0.01, 'ladrillo', BRICK2);
  rejilla(BX, 13.8, 2.6, 3.88, 6, 1, (a0, a1, y0, y1, i) => {
    if (i === 3) {
      for (let k = 0; k < 6; k++) {
        const x = a0 + 0.05 + k * (a1 - a0 - 0.1) / 6;
        caja(x, x + 0.05, y0, y1, BZ0 - 0.03, BZ0, 'metal', 0xbdbeb9);
      }
    } else {
      ventana('frente', a0, a1, y0, y1, BZ0, { vidrio: VIDRIO, marco: ACERO, nx: 3, ny: 1, grosor: 0.06 });
    }
  }, { margenX: 0.08, margenY: 0.03 });

  // ---- steel structure: posts, eave beams, trusses ----
  const roofY = z => z <= ZR
    ? EAVE + (z - ZF) * (RIDGE - EAVE) / (ZR - ZF)
    : RIDGE - (z - ZR) * (RIDGE - EAVE) / (ZB - ZR);
  const px = [0.3, 1.9, 3.5, 6.05, 8.6, 11.15, 13.65];
  for (const x of px) caja(x, x + 0.12, 0, 3.97, 0.44, 0.56, 'metal', ACERO);
  caja(0.05, 13.95, 3.82, 3.97, 0.44, 0.56, 'metal', ACERO);
  caja(0.05, 13.95, 3.82, 3.97, 6.36, 6.46, 'metal', ACERO);
  for (const x of [0.3, 1.9, 13.65]) {
    caja(x, x + 0.12, 0, 3.97, 6.35, 6.47, 'metal', ACERO);
  }
  caja(0.3, 0.42, 0, 3.97, 3.44, 3.56, 'metal', ACERO);
  for (const x of [0.3, 1.9]) {
    caja(x, x + 0.1, 3.82, 3.92, 0.5, 6.4, 'metal', ACERO);
    caja(x, x + 0.1, 3.9, 5.48, 3.46, 3.54, 'metal', ACERO);
    for (const z of [1.9, 5.1]) {
      caja(x, x + 0.08, 3.9, roofY(z), z - 0.03, z + 0.03, 'metal', ACERO);
      cuad([x + 0.04, 3.9, 3.42], [x + 0.04, 3.9, 3.54],
           [x + 0.04, roofY(z) - 0.02, z + 0.05], [x + 0.04, roofY(z) - 0.02, z - 0.05], 'metal', ACERO);
    }
  }
  // light metal lattice of the open left bay
  for (const y of [2.95, 3.4]) {
    caja(0.3, BX + 0.1, y, y + 0.05, 0.47, 0.53, 'metal', ACERO);
    caja(0.33, 0.39, y, y + 0.05, 0.5, 6.4, 'metal', ACERO);
  }
  // blue tarpaulin seen through the lattice
  pano('frente', 0.42, 1.9, 2.5, 3.0, 0.46, 'liso', 0x4d7194);

  // ---- gable ends ----
  const gable = (x, col) => {
    const zm = (BZ0 + ZR) / 2, zn = (BZ1 + ZR) / 2;
    cuad([x, BY - 0.05, BZ0], [x, BY - 0.05, ZR], [x, RIDGE, ZR], [x, roofY(zm), zm], 'liso', col);
    cuad([x, BY - 0.05, ZR], [x, BY - 0.05, BZ1], [x, roofY(zn), zn], [x, RIDGE, ZR], 'liso', col);
  };
  gable(BX, 0xc5c3bb);
  gable(13.8, 0xc5c3bb);

  // left wall of the shed, inside the open bay
  pano('izq', BZ0, BZ1, 0.1, 2.4, BX - 0.01, 'ladrillo', BRICK2);
  caja(BX - 0.05, BX, 0.1, 2.3, 2.6, 3.9, 'metal', 0x59605f);
  ventana('izq', 1.2, 2.3, 2.6, 3.7, BX, { vidrio: VIDRIO, marco: ACERO, nx: 2 });
  ventana('izq', 4.4, 5.7, 2.6, 3.7, BX, { vidrio: VIDRIO, marco: ACERO, nx: 2 });

  // right side, above the yard wall
  rejilla(BZ0, BZ1, 2.7, 3.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 13.8, { vidrio: VIDRIO, marco: ACERO, nx: 2 });
  }, { margenX: 0.25, margenY: 0.05 });

  // back
  pano('fondo', BX, 13.8, 0.1, 2.5, BZ1 + 0.01, 'ladrillo', BRICK2);
  rejilla(BX, 13.8, 2.7, 3.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, BZ1, { vidrio: VIDRIO, marco: ACERO, nx: 2 });
  }, { margenX: 0.4, margenY: 0.05 });
  caja(7.9, 8.9, 0.1, 2.2, BZ1, BZ1 + 0.06, 'metal', 0x59605f);

  // ---- corrugated fibre-cement gable roof, ridge parallel to the street ----
  const n = 56, dx = W / n, amp = 0.06;
  for (let i = 0; i < n; i++) {
    const a = i * dx, m = a + dx / 2, b = a + dx;
    for (const ze of [ZF, ZB]) {
      cuad([a, EAVE, ze], [m, EAVE + amp, ze], [m, RIDGE + amp, ZR], [a, RIDGE, ZR], 'liso', TEJA);
      cuad([m, EAVE + amp, ze], [b, EAVE, ze], [b, RIDGE, ZR], [m, RIDGE + amp, ZR], 'liso', TEJA2);
    }
  }
  // sheet overlap lines
  for (const t of [0.36, 0.7]) {
    const z = ZF + t * (ZR - ZF), y = roofY(z) + amp + 0.006;
    const z2 = z + 0.05, y2 = roofY(z2) + amp + 0.006;
    inclinado(0, W, y, z, y2, z2, 'liso', 0x97968f);
  }
  // ridge cap
  caja(0, W, 5.44, 5.6, 3.4, 3.6, 'liso', 0xb9b8b1);
}
