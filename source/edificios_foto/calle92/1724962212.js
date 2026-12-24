export const medidas = { ancho: 23.9, fondo: 28.5, alto: 39.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 23.9, D = 28.5;
  const BLANCO = 0xd3d1cb, MARCO = 0xdde1e0, VID = 0x61758a, VID2 = 0x7d93a1, NUCLEO = 0x74797a;
  const HIEDRA = [0x2f4a22, 0x38562a, 0x28401d], PLANTA = [0x4a6a30, 0x3d5a28, 0x587a3a];
  const GX0 = 2.5, GX1 = 21.7, GZ = 1.3;      // recessed glass box behind the bands
  const BX0 = 1.2, BX1 = 22.7, BZ = 9, BF = 27.3; // wider rear body
  const H = 3.3, T0 = 4.8, B = 1.05;
  const top = i => T0 + H * i;

  // ---------- Ground floor ----------
  // the ground floor volumes run up inside the first slab so both are joined
  const TS = T0 - 0.02;
  caja(1, 5.2, 0, TS, 3, BF, 'concreto', 0x8f8d86);
  caja(8.2, 22.9, 0, TS, 3, BF, 'concreto', 0x8f8d86);
  caja(5.2, 8.2, 0, TS, 5, BF, 'liso', 0x4a4a48);
  // structural core: ties ground floor, first slab and tower together (hidden inside)
  caja(4, 20, 0, T0 + 1, 10, 26, 'concreto', 0x8f8d86);
  // soffit of the first slab, resting on the ground floor walls
  cuad([0, T0 - B, 0], [W, T0 - B, 0], [W, T0 - B, D], [0, T0 - B, D], 'concreto', BLANCO);
  // ivy-clad walls
  const hiedra = (a, b) => {
    const n = Math.round((b - a) / 1.4), w = (b - a) / n;
    for (let i = 0; i < n; i++)
      caja(a + i * w, a + (i + 1) * w, 0, T0 - B, 2.72 - 0.07 * ((i * 5) % 3), 3, 'concreto', HIEDRA[(i * 2 + 1) % 3]);
  };
  hiedra(1, 4.95);
  hiedra(8.4, 22.9);
  caja(0.8, 1, 0, T0 - B, 3, 14, 'concreto', HIEDRA[0]);
  // entrance: white jambs, steps, glazed lobby
  caja(4.95, 5.2, 0, T0 - B, 2.5, 5, 'liso', 0xd8d6d0);
  caja(8.2, 8.4, 0, T0 - B, 2.5, 5, 'liso', 0xd8d6d0);
  caja(4.95, 8.4, 0, 0.18, 0.9, 5, 'concreto', 0xd9d6ce);
  caja(4.95, 8.4, 0.18, 0.36, 1.3, 5, 'concreto', 0xd9d6ce);
  caja(4.95, 8.4, 0.36, 0.54, 1.7, 5, 'concreto', 0xd9d6ce);
  rejilla(5.2, 8.2, 0.54, T0 - B, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5, { vidrio: 0x46545a, marco: 0x9da2a2, grosor: 0.05 });
  }, { margenX: 0, margenY: 0 });
  caja(3.1, 4.3, 1.5, 2.9, 2.5, 2.75, 'metal', 0x2b2a27);
  baranda('izq', 1.7, 2.6, 0.54, 5.02, { alto: 0.9, color: 0x8c8f8f, cada: 0.9 });
  // rear part of the right side: brick wall; left side and back: service openings
  caja(22.9, 23.1, 0, T0 - B, 14, BF, 'ladrillo', 0x96573f);
  ventana('der', 5, 8, 0.9, 3.1, 22.9, { vidrio: VID, marco: MARCO });
  ventana('der', 9, 12, 0.9, 3.1, 22.9, { vidrio: VID, marco: MARCO });
  ventana('izq', 16, 19, 0.9, 3.1, 1, { vidrio: VID, marco: MARCO });
  ventana('izq', 21, 24, 0.9, 3.1, 1, { vidrio: VID, marco: MARCO });
  pano('fondo', 9, 14, 0, 2.8, BF + 0.03, 'metal', 0x5d6060);

  // ---------- Main volumes ----------
  const Y9 = top(9);
  caja(GX0, GX1, T0 - 0.1, Y9, GZ, BZ, 'liso', NUCLEO);
  caja(BX0, BX1, T0 - 0.1, Y9, BZ, BF, 'liso', NUCLEO);

  // ---------- White slab bands ----------
  caja(0, W, T0 - B, T0, 0, D, 'concreto', BLANCO);
  // [front segments, left side start z, right side start z]
  const bandas = [
    null,
    [[[0, 16.1], [17.5, W]], GZ, GZ],
    [[[0, 5.0], [6.1, 20.5], [21.9, W]], GZ, GZ],
    [[[0, 16.0], [17.5, W]], GZ, GZ],
    [[[3.0, W]], 3.5, GZ],
    [[[0, 14.6], [16.1, W]], GZ, GZ],
    [[[0, W]], GZ, GZ],
    [[[0, 20.6]], GZ, 3.5],
    [[[0, 6.2], [7.5, W]], GZ, GZ],
    [[[3.1, W]], 3.5, GZ]
  ];
  for (let i = 1; i <= 9; i++) {
    const [segs, zl, zr] = bandas[i];
    const y1 = top(i), y0 = y1 - B;
    for (const s of segs) caja(s[0], s[1], y0, y1, 0, GZ, 'concreto', BLANCO);
    // corner balconies
    caja(0, GX0, y0, y1, zl, BZ, 'concreto', BLANCO);
    caja(GX1, W, y0, y1, zr, BZ, 'concreto', BLANCO);
    // side bands, broken on alternate floors
    if (i % 2) {
      caja(0, BX0, y0, y1, BZ, 14.8, 'concreto', BLANCO);
      caja(0, BX0, y0, y1, 16.3, D, 'concreto', BLANCO);
      pano('izq', 14.8, 16.3, y0, y1, BX0 - 0.03, 'vidrio', VID2);
      caja(BX1, W, y0, y1, BZ, D, 'concreto', BLANCO);
    } else {
      caja(0, BX0, y0, y1, BZ, D, 'concreto', BLANCO);
      caja(BX1, W, y0, y1, BZ, 19.4, 'concreto', BLANCO);
      caja(BX1, W, y0, y1, 20.9, D, 'concreto', BLANCO);
      pano('der', 19.4, 20.9, y0, y1, BX1 + 0.03, 'vidrio', VID2);
    }
    caja(BX0, BX1, y0, y1, BF, D, 'concreto', BLANCO);
    // glass spandrels where the band is interrupted
    if (i !== 6) {
      pano('frente', GX0, GX1, y0, y1, GZ - 0.03, 'vidrio', VID2);
      caja(GX0, GX1, y0 + 0.48, y0 + 0.54, GZ - 0.07, GZ, 'metal', MARCO);
    }
    if (zl > GZ) pano('izq', GZ, zl, y0, y1, GX0 - 0.03, 'vidrio', VID2);
    if (zr > GZ) pano('der', GZ, zr, y0, y1, GX1 + 0.03, 'vidrio', VID2);
  }

  // ---------- Glazing, floors 2 to 10 ----------
  const N = 14, P = (GX1 - GX0) / N;
  for (let i = 0; i < 9; i++) {
    const y0 = top(i), y1 = top(i + 1) - B;
    for (let k = 0; k < N; k++) {
      const tono = (k * 3 + i * 5) % 7 === 0 ? 0x71869a : ((k + i * 2) % 5 === 0 ? 0x526475 : VID);
      ventana('frente', GX0 + k * P, GX0 + (k + 1) * P, y0, y1, GZ, { vidrio: tono, marco: MARCO, grosor: 0.05 });
    }
    // inner balustrade line and white pier in the middle
    caja(GX0, GX1, y0 + 0.88, y0 + 0.93, GZ - 0.05, GZ, 'metal', 0xb9c2c5);
    caja(11.93, 12.27, y0, y1, GZ - 0.1, GZ, 'liso', 0xdedfdc);

    const lados = [['izq', GX0, BX0, -1], ['der', GX1, BX1, 1]];
    for (const [c, pa, pb, s] of lados) {
      for (let k = 0; k < 2; k++) {
        const w = (BZ - GZ) / 2, a = GZ + k * w;
        ventana(c, a, a + w, y0, y1, pa, { vidrio: VID, marco: MARCO });
        pano(c, a + w / 2 - 0.04, a + w / 2 + 0.04, y0, y1, pa + s * 0.05, 'metal', MARCO);
      }
      for (let k = 0; k < 4; k++) {
        const w = (BF - BZ) / 4, a = BZ + k * w;
        ventana(c, a, a + w, y0, y1, pb, { vidrio: VID, marco: MARCO });
        for (let m = 1; m < 3; m++)
          pano(c, a + w * m / 3 - 0.04, a + w * m / 3 + 0.04, y0, y1, pb + s * 0.05, 'metal', MARCO);
      }
    }
    for (let k = 0; k < 5; k++) {
      const w = (BX1 - BX0) / 5, a = BX0 + k * w;
      ventana('fondo', a, a + w, y0, y1, BF, { vidrio: VID, marco: MARCO });
      for (let m = 1; m < 3; m++)
        pano('fondo', a + w * m / 3 - 0.04, a + w * m / 3 + 0.04, y0, y1, BF + 0.05, 'metal', MARCO);
    }
    // glass balustrades of the corner balconies
    const zl = i ? bandas[i][1] : GZ, zr = i ? bandas[i][2] : GZ;
    const fl = zl > GZ ? zl + 0.1 : 0.1, fr = zr > GZ ? zr + 0.1 : 0.1;
    const op = { alto: 0.65, color: 0xb4bdc0, vidrio: 0xa9c0c8 };
    baranda('frente', 0.1, GX0, y0, fl, op);
    baranda('izq', fl, BZ, y0, 0.1, op);
    baranda('frente', GX1, W - 0.1, y0, fr, op);
    baranda('der', fr, BZ, y0, W - 0.1, op);
  }

  // ---------- Planting along the bands ----------
  const verdes = [
    [[0.2, 21.6]], [[2.6, 14]], [[9, 18.8]], [[5, 13.6], [18, 23]], [[7, 23.4]],
    [[0.2, 1.7], [5.5, 14.3]], [[0.3, 14], [18, 21]], [[3, 18]], [[9, 13], [15, 21]], [[4, 21]]
  ];
  for (let i = 0; i < 10; i++) {
    for (const [a, b] of verdes[i]) {
      const n = Math.max(1, Math.round(b - a)), w = (b - a) / n;
      for (let k = 0; k < n; k++) {
        const r = (k * 7 + i * 3) % 5;
        caja(a + k * w + 0.03 * r, a + (k + 1) * w, top(i) - 0.02, top(i) + 0.27 + r * 0.06,
          0.16 + 0.04 * ((k * 3 + i) % 3), 0.75, 'concreto', PLANTA[(k * 2 + i) % 3]);
      }
    }
  }

  // ---------- Penthouse and open terrace ----------
  const RB = 37.0, RT = 37.8, PZ = 7;
  caja(GX0, GX1, Y9 - 0.05, RB, PZ, BF, 'liso', NUCLEO);
  techo(GX0, GX1, GZ, PZ, Y9 + 0.02, 'concreto', 0xaaa69c);
  for (let k = 0; k < 8; k++) {
    const w = (GX1 - GX0) / 8;
    ventana('frente', GX0 + k * w, GX0 + (k + 1) * w, Y9, RB, PZ, { vidrio: VID, marco: MARCO });
  }
  for (const [c, p] of [['izq', GX0], ['der', GX1]])
    for (let k = 0; k < 4; k++)
      ventana(c, PZ + 0.5 + k * 5, PZ + 4.7 + k * 5, Y9 + 0.1, RB - 0.1, p, { vidrio: VID, marco: MARCO });
  for (let k = 0; k < 4; k++)
    ventana('fondo', GX0 + 0.3 + k * 4.75, GX0 + 4.6 + k * 4.75, Y9 + 0.1, RB - 0.1, BF, { vidrio: VID, marco: MARCO });
  const ot = { alto: 1.0, color: 0xc3cbcd, vidrio: 0xb4c9d0 };
  baranda('frente', 3.2, W - 0.1, Y9, 0.95, ot);
  baranda('izq', 3.6, D - 0.1, Y9, 0.1, ot);
  baranda('der', 0.95, D - 0.1, Y9, W - 0.1, ot);
  baranda('fondo', 0.1, W - 0.1, Y9, D - 0.1, ot);

  // ---------- Roof: solid slab behind, open concrete frame at the front ----------
  caja(0, W, RB, RT, PZ, D, 'concreto', BLANCO);
  caja(0, W, RB, RT, 0, 1.3, 'concreto', BLANCO);
  caja(0, GX0, RB, RT, 1.3, PZ, 'concreto', BLANCO);
  caja(GX1, W, RB, RT, 1.3, PZ, 'concreto', BLANCO);
  caja(11.9, 12.3, RB + 0.1, RT, 1.3, PZ, 'concreto', BLANCO);
  // slender posts carrying the frame
  caja(3.2, 3.4, Y9, RB, 1.05, 1.25, 'metal', MARCO);
  caja(12, 12.2, Y9, RB, 1.05, 1.25, 'metal', MARCO);
  caja(21.4, 21.6, Y9, RB, 1.05, 1.25, 'metal', MARCO);
  // roof finish and lift / machine room
  techo(0.4, W - 0.4, PZ + 0.4, D - 0.4, RT + 0.02, 'concreto', 0x9b9890);
  caja(8.5, 15.5, RT, 39.3, 14.5, 21, 'concreto', 0xc4c1ba);
  pano('frente', 11, 12, RT, 39.0, 14.47, 'metal', 0x7b7f80);
  caja(17, 19, RT, 38.7, 16, 18, 'metal', 0xa3a7a7);
}
