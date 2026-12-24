export const medidas = { ancho: 42.7, fondo: 39.1, alto: 14.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf1f0ec, LADR = 0x9c8064, PIEDRA = 0xcdbd98, PIEDRA2 = 0xb9a881;
  const MADERA = 0xa8602f, MADOSC = 0x5a3219, NEGRO = 0x23262a, VID = 0x8fa3ab, VOSC = 0x2c3238;
  const TEJA = 0xa9623f, TEJA2 = 0x8f4f33, REMATE = 0x8d857a;

  // ---------- helpers for arches on planes facing the street ----------
  const N = 12;
  const disco = (cx, r, yb, z, mat, col) => {
    for (let i = 0; i < N; i++) {
      const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
      const xa = cx - r * Math.cos(a), xb = cx - r * Math.cos(b);
      cuad([xa, yb - 0.02, z], [xb, yb - 0.02, z], [xb, yb + r * Math.sin(b), z], [xa, yb + r * Math.sin(a), z], mat, col);
    }
  };
  const anillo = (cx, r0, r1, yb, z, zw, mat, col) => {
    for (let i = 0; i < N; i++) {
      const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
      const p = (r, t, zz) => [cx - r * Math.cos(t), yb + r * Math.sin(t), zz];
      cuad(p(r0, a, z), p(r0, b, z), p(r1, b, z), p(r1, a, z), mat, col);
      cuad(p(r1, a, z), p(r1, b, z), p(r1, b, zw), p(r1, a, zw), mat, col);
      cuad(p(r0, a, z), p(r0, b, z), p(r0, b, zw), p(r0, a, zw), mat, PIEDRA2);
    }
  };

  // =====================================================
  // 1. PARISH ANNEX (left): brick and white vertical stripes
  // =====================================================
  const AX = 18.2, AH = 5.9, AZ = 14;
  caja(0.2, AX, 0, AH, 0.35, AZ, 'liso', BLANCO);
  const wb = 1.3, ww = 1.0857;
  let x = 0;
  for (let i = 0; i < 8; i++) {
    const w = i === 7 ? AX - x : wb;
    caja(x, x + w, 0, AH, 0, 0.4, 'ladrillo', LADR);
    x += w;
    if (i < 7) {
      const a = x, b = x + ww;
      if (i === 3) {
        // bay with upper window, white band and glass door
        ventana('frente', a, b, 2.2, 3.4, 0.35, {vidrio: VID, marco: 0xd8d8d4, nx: 1, ny: 1});
        ventana('frente', a, b, 0.05, 1.75, 0.35, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
      } else if (i === 4) {
        // tall dark glazed bay
        ventana('frente', a, b, 0.05, 3.4, 0.35, {vidrio: VOSC, marco: NEGRO, nx: 1, ny: 2});
      } else {
        caja(a, b, 2.95, 3.4, 0.27, 0.37, 'liso', NEGRO);
        ventana('frente', a, b, 0.45, 2.95, 0.35, {vidrio: VID, marco: NEGRO, nx: 1, ny: 1});
      }
      if (i % 3 === 0) caja((a + b) / 2 - 0.08, (a + b) / 2 + 0.08, 4.45, 4.75, 0.2, 0.36, 'metal', 0x4a4a4a);
      x = b;
    }
  }
  // parapet cap and roof
  caja(0, AX, AH, AH + 0.12, 0, 0.45, 'liso', 0x5d4c3e);
  caja(0, 0.3, AH, AH + 0.12, 0.45, AZ, 'liso', 0x5d4c3e);
  caja(AX - 0.3, AX, AH, AH + 0.12, 0.45, AZ, 'liso', REMATE);
  caja(0.3, AX - 0.3, AH, AH + 0.12, AZ - 0.3, AZ, 'liso', REMATE);
  techo(0.3, AX - 0.3, 0.45, AZ - 0.3, AH + 0.03, 'concreto', 0x8b8a86);
  caja(5, 7, AH, AH + 0.45, 7, 9, 'metal', 0xa4a6a6);
  caja(11, 13, AH, AH + 0.45, 7, 9, 'metal', 0xa4a6a6);
  // left side: same rhythm
  for (let i = 0; i < 6; i++) {
    const z0 = i === 0 ? 0.4 : i * 2.54, z1 = i * 2.54 + 1.3;
    caja(0, 0.25, 0, AH, z0, z1, 'ladrillo', LADR);
    if (i < 5) {
      const a = z1, b = z1 + 1.24;
      caja(0.12, 0.22, 2.95, 3.4, a, b, 'liso', NEGRO);
      ventana('izq', a, b, 0.45, 2.95, 0.2, {vidrio: VID, marco: NEGRO});
    }
  }
  // back
  rejilla(1, 17.2, 0.9, 2.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, AZ, {vidrio: VID, marco: NEGRO, nx: 2});
  }, {margenX: 0.7, margenY: 0.1});
  // high window on the side above the low link
  ventana('der', 2.2, 4.2, 4.4, 5.4, AX, {vidrio: VOSC, marco: NEGRO, nx: 2});

  // ---------- low link between annex and church ----------
  const LX = 21.4, LH = 4.0;
  caja(AX, LX, 0, LH, 0.3, 6, 'liso', BLANCO);
  caja(AX, 21.9, 0, LH, 6.4, AZ, 'liso', BLANCO);
  caja(AX, LX, 0, LH, 6, 6.4, 'liso', BLANCO);
  caja(19.5, LX, 0, LH, 0, 0.32, 'ladrillo', LADR);
  caja(AX, LX, LH, LH + 0.12, 0, 0.35, 'liso', 0x5d4c3e);
  caja(LX - 0.25, LX, LH, LH + 0.12, 0.35, 6, 'liso', REMATE);
  techo(AX, LX - 0.25, 0.35, AZ, LH + 0.03, 'concreto', 0x8b8a86);
  caja(AX, 19.5, 1.75, 2.0, 0.22, 0.32, 'liso', NEGRO);
  ventana('frente', AX, 19.5, 0.45, 1.75, 0.3, {vidrio: VID, marco: NEGRO, nx: 2});
  // glazed side entrance facing the church forecourt
  ventana('der', 0.7, 2.2, 0.05, 2.6, LX, {vidrio: VID, marco: NEGRO, grosor: 0.12, nx: 1});
  ventana('der', 2.2, 3.7, 0.05, 2.6, LX, {vidrio: VOSC, marco: NEGRO, grosor: 0.12, nx: 2});

  // =====================================================
  // 2. CHURCH: gabled white front, tiled nave, bell tower
  // =====================================================
  const CX0 = 21.5, PX = 32.4, TX0 = 38.2, TX1 = 42.7, ZF = 6;
  const yg = (q) => 11.4 - 0.3 * Math.abs(q - PX);
  const HB = 7.8;
  // front wall
  caja(CX0, TX0, 0, HB, ZF, ZF + 0.4, 'liso', BLANCO);
  const tramos = [[CX0, PX], [PX, TX0]];
  for (const [a, b] of tramos) {
    for (const z of [ZF, ZF + 0.4])
      cuad([a, HB, z], [b, HB, z], [b, yg(b), z], [a, yg(a), z], 'liso', BLANCO);
    // coping
    const c0 = yg(a) + 0.05, c1 = yg(b) + 0.05;
    cuad([a, c0, ZF - 0.1], [b, c1, ZF - 0.1], [b, c1, ZF + 0.5], [a, c0, ZF + 0.5], 'liso', REMATE);
    cuad([a, c0 - 0.16, ZF - 0.1], [b, c1 - 0.16, ZF - 0.1], [b, c1, ZF - 0.1], [a, c0, ZF - 0.1], 'liso', REMATE);
    cuad([a, c0 - 0.16, ZF - 0.1], [b, c1 - 0.16, ZF - 0.1], [b, c1 - 0.16, ZF], [a, c0 - 0.16, ZF], 'liso', REMATE);
  }
  cuad([CX0, HB, ZF], [CX0, HB, ZF + 0.4], [CX0, yg(CX0), ZF + 0.4], [CX0, yg(CX0), ZF], 'liso', BLANCO);

  // nave
  const NX0 = 21.8, NX1 = 42.3, ZB = 38.9;
  caja(NX0, NX1, 0, 7.9, ZF + 0.4, ZB, 'liso', BLANCO);
  caja(NX1 - 0.25, NX1, 7.9, 8.1, ZF + 0.4, ZB, 'liso', BLANCO);
  const yr = (q) => yg(q) - 0.25;
  const RX0 = 21.5, RX1 = 42.65, ZR0 = ZF + 0.4, ZR1 = 39.1;
  for (const [a, b] of [[RX0, PX], [PX, RX1]]) {
    cuad([a, yr(a), ZR0], [b, yr(b), ZR0], [b, yr(b), ZR1], [a, yr(a), ZR1], 'liso', TEJA);
    // tile courses
    for (let z = ZR0 + 0.5; z < ZR1 - 0.4; z += 0.8)
      cuad([a, yr(a) + 0.05, z], [b, yr(b) + 0.05, z], [b, yr(b) + 0.05, z + 0.28], [a, yr(a) + 0.05, z + 0.28], 'liso', TEJA2);
    // back verge
    cuad([a, yr(a) - 0.2, ZR1], [b, yr(b) - 0.2, ZR1], [b, yr(b), ZR1], [a, yr(a), ZR1], 'liso', MADOSC);
  }
  caja(PX - 0.15, PX + 0.15, 11.05, 11.27, ZR0, ZR1, 'liso', TEJA2);
  // eave fascias
  pano('izq', ZR0, ZR1, yr(RX0) - 0.2, yr(RX0), RX0, 'liso', MADOSC);
  pano('der', 8.5, ZR1, yr(RX1) - 0.2, yr(RX1), RX1, 'liso', MADOSC);
  // back gable
  cuad([NX0, 7.85, ZB], [PX, 7.85, ZB], [PX, yr(PX), ZB], [NX0, yr(NX0), ZB], 'liso', BLANCO);
  cuad([PX, 7.85, ZB], [NX1, 7.85, ZB], [NX1, yr(NX1), ZB], [PX, yr(PX), ZB], 'liso', BLANCO);
  ventana('fondo', PX - 1.2, PX + 1.2, 5.5, 8, ZB, {vidrio: VOSC, marco: MADOSC, nx: 3, ny: 3});
  // side windows and eave brackets
  for (let i = 0; i < 7; i++) {
    const z = 11 + i * 3.9;
    ventana('der', z, z + 1.3, 4.4, 6.6, NX1, {vidrio: VOSC, marco: MADOSC, nx: 2, ny: 3});
    if (z > 14.2) ventana('izq', z, z + 1.3, 4.4, 6.6, NX0, {vidrio: VOSC, marco: MADOSC, nx: 2, ny: 3});
  }
  for (let z = 9; z < 38.5; z += 1.2)
    caja(NX1 - 0.02, 42.62, 7.72, 7.9, z, z + 0.14, 'liso', MADOSC);

  // ---------- main portal: projecting stone arch ----------
  const PCX = 32.3, RI = 1.45, RO = 2.15, YS = 6.3, ZP = ZF - 0.3;
  caja(PCX - RO, PCX - RI, 0, YS, ZP, ZF, 'concreto', PIEDRA);
  caja(PCX + RI, PCX + RO, 0, YS, ZP, ZF, 'concreto', PIEDRA);
  anillo(PCX, RI, RO, YS, ZP, ZF, 'concreto', PIEDRA);
  anillo(PCX, RI, RI + 0.14, YS, ZP - 0.05, ZF, 'concreto', PIEDRA2);
  // lintel with the name
  caja(PCX - RI, PCX + RI, 4.2, 5.05, ZF - 0.2, ZF, 'concreto', PIEDRA);
  aviso('frente', PCX - 1.35, PCX + 1.35, 4.36, 4.86, ZF - 0.23, 'SANTA BEATRIZ', {fondo: 0xd6c8a5, tinta: 0x5a3a22});
  // great arched window
  const ZV = ZF - 0.07;
  pano('frente', PCX - RI, PCX + RI, 5.05, YS, ZV, 'vidrio', VOSC);
  disco(PCX, RI, YS, ZV, 'vidrio', VOSC);
  anillo(PCX, RI - 0.12, RI, YS, ZF - 0.13, ZF, 'liso', MADOSC);
  for (let i = -2; i <= 2; i++) {
    const d = i * 0.56, h = Math.sqrt(RI * RI - d * d);
    caja(PCX + d - 0.035, PCX + d + 0.035, 5.05, YS + h - 0.04, ZF - 0.13, ZF, 'liso', MADOSC);
  }
  for (const y of [5.05, 5.65, 6.25, 6.85]) {
    const h = y > YS ? Math.sqrt(RI * RI - (y - YS) * (y - YS)) : RI;
    caja(PCX - h, PCX + h, y, y + 0.07, ZF - 0.12, ZF, 'liso', MADOSC);
  }
  // main doorway
  pano('frente', PCX - RI, PCX + RI, 0, 4.2, ZV, 'liso', 0x1f1713);
  caja(PCX - RI, PCX + RI, 4.05, 4.2, ZF - 0.16, ZF, 'liso', MADOSC);
  for (const s of [-1, 1]) {
    const a = s < 0 ? PCX - RI : PCX + RI - 0.62;
    caja(a, a + 0.62, 0, 4.05, ZF - 0.16, ZF, 'liso', 0x7d4524);
    for (let j = 0; j < 4; j++)
      pano('frente', a + 0.12, a + 0.5, 0.25 + j * 0.95, 0.95 + j * 0.95, ZF - 0.19, 'liso', MADOSC);
  }
  ventana('frente', PCX - 0.83, PCX + 0.83, 2.9, 4.05, ZV - 0.02, {vidrio: VOSC, marco: MADOSC, nx: 3, ny: 1});
  caja(PCX - 2.5, PCX + 2.5, 0, 0.12, ZF - 0.9, ZF, 'concreto', 0xa58d78);

  // ---------- arched side doors ----------
  for (const c of [27.45, 36.95]) {
    const r = 0.74, ys = 3.0;
    caja(c - r, c + r, 0, ys, ZF - 0.07, ZF, 'liso', MADERA);
    disco(c, r, ys, ZF - 0.07, 'vidrio', VOSC);
    anillo(c, r, r + 0.1, ys, ZF - 0.13, ZF, 'liso', MADOSC);
    caja(c - r - 0.1, c - r, 0, ys, ZF - 0.13, ZF, 'liso', MADOSC);
    caja(c + r, c + r + 0.1, 0, ys, ZF - 0.13, ZF, 'liso', MADOSC);
    caja(c - r, c + r, ys - 0.05, ys + 0.05, ZF - 0.13, ZF, 'liso', MADOSC);
    caja(c - 0.025, c + 0.025, 0, ys + r - 0.04, ZF - 0.12, ZF, 'liso', MADOSC);
    for (const s of [-1, 1]) for (let j = 0; j < 4; j++)
      pano('frente', c + s * 0.38 - 0.22, c + s * 0.38 + 0.22, 0.2 + j * 0.7, 0.72 + j * 0.7, ZF - 0.1, 'liso', 0x8c4c24);
    caja(c - 1.3, c + 1.1, 0, 0.14, ZF - 0.7, ZF, 'concreto', 0xb9b2a6);
  }
  // low steps at both ends of the front
  caja(23.2, 26.1, 0, 0.3, ZF - 0.35, ZF, 'concreto', 0xd2cdc2);
  caja(38.1, 40.6, 0, 0.3, ZF - 0.35, ZF, 'concreto', 0xd2cdc2);
  caja(38.1, 41.4, 0, 0.15, ZF - 0.65, ZF, 'concreto', 0xd2cdc2);

  // ---------- bell tower ----------
  const ZT = 8.5, TC = 40.45;
  caja(TX0, TX1, 0, 10.7, ZF, ZT, 'liso', BLANCO);
  caja(TX0 - 0.12, TX1, 10.7, 10.88, ZF - 0.12, ZT + 0.12, 'liso', 0x9a7a5c);
  // arched window
  {
    const r = 0.58, ys = 6.85, y0 = 4.95;
    pano('frente', TC - r, TC + r, y0, ys, ZF - 0.06, 'vidrio', VOSC);
    disco(TC, r, ys, ZF - 0.06, 'vidrio', VOSC);
    anillo(TC, r, r + 0.12, ys, ZF - 0.13, ZF, 'liso', 0x8a6a48);
    caja(TC - r - 0.12, TC - r, y0, ys, ZF - 0.13, ZF, 'liso', 0x8a6a48);
    caja(TC + r, TC + r + 0.12, y0, ys, ZF - 0.13, ZF, 'liso', 0x8a6a48);
    caja(TC - r - 0.2, TC + r + 0.2, y0 - 0.14, y0, ZF - 0.18, ZF, 'concreto', PIEDRA2);
    for (const d of [-0.2, 0.2])
      caja(TC + d - 0.025, TC + d + 0.025, y0, ys + 0.5, ZF - 0.11, ZF, 'liso', MADOSC);
    for (let j = 1; j < 5; j++)
      caja(TC - r, TC + r, y0 + j * 0.42, y0 + j * 0.42 + 0.05, ZF - 0.11, ZF, 'liso', MADOSC);
  }
  // open belfry: three piers and two arches
  const BZ0 = 6.1, BZ1 = 8.4, B0 = 38.4, B1 = 42.5, YB = 10.88, YA = 12.05, YT = 13.0;
  const r = 0.45, c1 = 39.7, c2 = 41.2;
  caja(B0, c1 - r, YB, YT, BZ0, BZ1, 'liso', BLANCO);
  caja(c1 + r, c2 - r, YB, YT, BZ0, BZ1, 'liso', BLANCO);
  caja(c2 + r, B1, YB, YT, BZ0, BZ1, 'liso', BLANCO);
  for (const c of [c1, c2]) {
    for (let i = 0; i < 8; i++) {
      const a = Math.PI * i / 8, b = Math.PI * (i + 1) / 8;
      const xa = c - r * Math.cos(a), xb = c - r * Math.cos(b);
      const ya = YA + r * Math.sin(a), yb = YA + r * Math.sin(b);
      for (const z of [BZ0, BZ1])
        cuad([xa, ya, z], [xb, yb, z], [xb, YT, z], [xa, YT, z], 'liso', BLANCO);
      cuad([xa, ya, BZ0], [xb, yb, BZ0], [xb, yb, BZ1], [xa, ya, BZ1], 'liso', 0xd9d7d0);
    }
    // bell with its yoke
    caja(c - r, c + r, 12.0, 12.08, 7.0, 7.1, 'metal', 0x3a3530);
    caja(c - 0.15, c + 0.15, 11.65, 12.0, 6.9, 7.2, 'metal', 0x4b4336);
    caja(c - 0.24, c + 0.24, 11.42, 11.65, 6.81, 7.29, 'metal', 0x4b4336);
  }
  // impost mouldings
  for (const [a, b] of [[B0 - 0.06, c1 - r], [c1 + r, c2 - r], [c2 + r, B1 + 0.06]])
    caja(a, b, 11.95, 12.05, BZ0 - 0.07, BZ1 + 0.07, 'liso', 0xe2dfd7);
  // belfry gable roof
  const E0 = 38.2, E1 = 42.7, YR = 14.05, Z0 = 5.88, Z1 = 8.62;
  for (const z of [BZ0, BZ1]) {
    cuad([B0, YT, z], [TC, YT, z], [TC, YR - 0.1, z], [B0, YT + 0.05, z], 'liso', BLANCO);
    cuad([TC, YT, z], [B1, YT, z], [B1, YT + 0.05, z], [TC, YR - 0.1, z], 'liso', BLANCO);
  }
  for (const e of [E0, E1]) {
    cuad([e, YT, Z0], [TC, YR, Z0], [TC, YR, Z1], [e, YT, Z1], 'liso', TEJA);
    cuad([e, YT - 0.1, Z0], [TC, YR - 0.1, Z0], [TC, YR - 0.1, Z1], [e, YT - 0.1, Z1], 'liso', MADOSC);
    for (const z of [Z0, Z1])
      cuad([e, YT - 0.1, z], [TC, YR - 0.1, z], [TC, YR, z], [e, YT, z], 'liso', TEJA2);
    cuad([e, YT - 0.1, Z0], [e, YT - 0.1, Z1], [e, YT, Z1], [e, YT, Z0], 'liso', TEJA2);
    for (let k = 0; k < 4; k++) {
      const z = Z0 + 0.3 + k * 0.65;
      cuad([e, YT + 0.03, z], [TC, YR + 0.03, z], [TC, YR + 0.03, z + 0.22], [e, YT + 0.03, z + 0.22], 'liso', TEJA2);
    }
  }
  // cross
  caja(TC - 0.12, TC + 0.12, 13.95, 14.15, 6.2, 6.44, 'concreto', 0x6b6259);
  caja(TC - 0.05, TC + 0.05, 14.1, 14.8, 6.27, 6.37, 'metal', 0x3b3029);
  caja(TC - 0.26, TC + 0.26, 14.45, 14.55, 6.27, 6.37, 'metal', 0x3b3029);
}
