export const medidas = { ancho: 10, fondo: 17.6, alto: 9.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa87f5e, BRICK2 = 0x9c7355, NEGRO = 0x1d1e21, AZUL = 0x2f5068, AZULOSC = 0x264358;
  const ROTULO = 0x1a35a8, BLANCO = 0xf2f2ee, ORO = 0xb39a62, VID = 0x27323a, CLARO = 0xc9c5ba;
  const ZF = 6.6, ZB = 17.3;              // main facade and back wall
  const YM = 5.9, YR = 9.2, ZR = 8.2;     // mansard base, ridge height and depth
  const YB = 8.3;                         // rear eave
  const zs = y => ZF + (y - YM) * (ZR - ZF) / (YR - YM);

  // ---------- MAIN BODY ----------
  caja(0.03, 9.97, 0, YM, ZF, ZB, 'concreto', CLARO);
  pano('frente', 0.03, 9.97, 3.4, YM, ZF - 0.02, 'ladrillo', BRICK);
  // brick gables on both party sides, above a pale rendered base
  for (const x of [0.01, 9.99]) {
    cuad([x, YM, ZF], [x, YR, ZR], [x, YB, ZB], [x, YM, ZB], 'ladrillo', BRICK2);
    cuad([x, 4.7, ZF], [x, YM, ZF], [x, YM, ZB], [x, 4.7, ZB], 'ladrillo', BRICK2);
  }
  pano('fondo', 0.03, 9.97, YM, YB, ZB, 'ladrillo', BRICK2);

  // roof: steep front mansard and gentle fall to the back
  cuad([0.02, YM, ZF + 0.03], [9.98, YM, ZF + 0.03], [9.98, YR, ZR + 0.03], [0.02, YR, ZR + 0.03], 'liso', 0x4c6b40);
  cuad([0.02, YR, ZR], [9.98, YR, ZR], [9.98, YB, ZB], [0.02, YB, ZB], 'liso', 0x5b6b52);
  for (let i = 1; i < 12; i++) {
    const t = i / 12, y = YR + (YB - YR) * t, z = ZR + (ZB - ZR) * t;
    caja(0.05, 9.95, y - 0.05, y + 0.03, z - 0.03, z + 0.03, 'liso', 0x4d5c46);
  }
  caja(0.02, 9.98, YR - 0.08, YR + 0.08, ZR - 0.1, ZR + 0.14, 'liso', 0x587a49);
  caja(0.02, 9.98, YB - 0.12, YB + 0.05, ZB - 0.1, ZB + 0.08, 'metal', 0x6d706c);

  // green shingles, each course lapping over the one below
  const verdes = [0x7d9f69, 0x76986339 >>> 8, 0x82a46e, 0x709260, 0x799b66];
  const filas = 15, cols = 28, an = 9.96 / cols;
  for (let j = 0; j < filas; j++) {
    const y0 = YM + (YR - YM) * j / filas, y1 = YM + (YR - YM) * (j + 1) / filas;
    const des = (j % 2) * an / 2;
    for (let i = 0; i <= cols; i++) {
      const a = Math.max(0.02, 0.02 + i * an - des), b = Math.min(9.98, 0.02 + (i + 1) * an - des);
      if (b - a < 0.03) continue;
      if (a > 3.5 && b < 6.25) continue;
      const c = verdes[(i * 7 + j * 11 + (i * j) % 3) % 5];
      cuad([a, y0, zs(y0) - 0.05], [b - 0.012, y0, zs(y0) - 0.05], [b - 0.012, y1, zs(y1)], [a, y1, zs(y1)], 'liso', c);
    }
  }
  // pale verge boards along the mansard edges
  for (const x of [0.0, 9.88]) {
    cuad([x, YM, ZF - 0.07], [x + 0.12, YM, ZF - 0.07], [x + 0.12, YR, ZR - 0.07], [x, YR, ZR - 0.07], 'liso', 0xd2d0c6);
    const s = x < 5 ? 0 : 10;
    cuad([s, YM, ZF - 0.07], [s, YM, ZF + 0.12], [s, YR, ZR + 0.12], [s, YR, ZR - 0.07], 'liso', 0xd2d0c6);
  }

  // ---------- CENTRAL BRICK TOWER ----------
  caja(3.45, 4.6, 3.4, 8.97, 6.35, 8.35, 'ladrillo', BRICK);
  caja(5.65, 6.3, 3.4, 8.97, 6.35, 8.35, 'ladrillo', BRICK);
  caja(4.6, 5.65, 3.4, 8.97, 6.8, 8.35, 'ladrillo', BRICK2);
  caja(4.6, 5.65, 8.8, 8.97, 6.35, 6.8, 'ladrillo', BRICK);
  caja(3.42, 6.33, 8.95, 9.02, 6.32, 8.35, 'liso', 0x9b7a60);
  ventana('frente', 4.6, 5.65, 3.65, 8.8, 6.79, { vidrio: 0x20262b, marco: 0x2a2522, nx: 3, ny: 5, grosor: 0.06 });

  // ---------- MANSARD WINDOWS ----------
  for (const [a, b, n] of [[1.75, 3.35, 2], [7.0, 9.45, 3]]) {
    caja(a, b, 7.08, 8.2, 7.1, 7.95, 'liso', 0x4a4a42);
    caja(a - 0.08, b + 0.08, 8.17, 8.26, 7.02, 7.95, 'liso', 0x64864f);
    ventana('frente', a + 0.05, b - 0.05, 7.15, 8.15, 7.1, { vidrio: 0x2c3a42, marco: 0x26241f, nx: n, ny: 1 });
    caja(a - 0.18, b + 0.18, 7.0, 7.1, 6.88, 7.25, 'liso', NEGRO);
    baranda('frente', a, b, 7.1, 6.95, { alto: 0.5, color: 0x2b2b2b, cada: 0.16 });
  }

  // ---------- SECOND FLOOR: openings, awnings, signs ----------
  caja(0.03, 0.4, 3.4, YM, 6.42, ZF, 'concreto', 0xb9ae9c);
  caja(9.55, 9.97, 3.4, YM, 6.42, ZF, 'ladrillo', BRICK);
  ventana('frente', 0.6, 3.2, 3.85, 5.45, ZF - 0.03, { vidrio: 0x1f2529, marco: 0x2a211c, nx: 4, ny: 1 });
  ventana('frente', 6.45, 9.45, 3.85, 5.45, ZF - 0.03, { vidrio: 0x1f2529, marco: 0x2a211c, nx: 4, ny: 1 });
  caja(0.5, 3.3, 3.72, 3.84, 6.42, ZF, 'liso', 0x3a2d26);
  caja(6.35, 9.5, 3.72, 3.84, 6.42, ZF, 'liso', 0x3a2d26);
  for (const [a, b, s0, s1] of [[0.05, 3.7, 0.3, 3.4], [5.6, 9.5, 6.0, 9.15]]) {
    // black awning
    cuad([a, 5.88, ZF - 0.02], [b, 5.88, ZF - 0.02], [b, 5.6, 5.35], [a, 5.6, 5.35], 'liso', NEGRO);
    cuad([a, 5.8, ZF - 0.02], [b, 5.8, ZF - 0.02], [b, 5.52, 5.37], [a, 5.52, 5.37], 'liso', 0x141517);
    caja(a, b, 5.4, 5.62, 5.32, 5.38, 'liso', NEGRO);
    const m = (a + b) / 2;
    aviso('frente', m - 0.6, m + 0.6, 5.42, 5.6, 5.3, 'RAMONA 1122', { fondo: NEGRO, tinta: BLANCO });
    for (const x of [a + 0.04, b - 0.08]) {
      cuad([x, 5.05, ZF - 0.02], [x + 0.05, 5.05, ZF - 0.02], [x + 0.05, 5.54, 5.4], [x, 5.54, 5.4], 'metal', 0x2a2b2d);
    }
    // blue sign box on brackets
    caja(s0, s1, 5.97, 6.95, 6.3, 6.46, 'liso', ROTULO);
    aviso('frente', s0 + 0.03, s1 - 0.03, 6.0, 6.92, 6.28, 'RAMONA 1122', { fondo: ROTULO, tinta: 0xffffff });
    for (const x of [s0 + 0.3, s1 - 0.36]) {
      caja(x, x + 0.06, 6.05, 6.12, 6.44, 6.8, 'metal', NEGRO);
      caja(x, x + 0.06, 6.75, 6.82, 6.44, 7.15, 'metal', NEGRO);
    }
  }

  // ---------- RIGHT TERRACE (reaches the street line) ----------
  const T0 = 5.1, T1 = 9.9, TZ = 0.14;
  caja(T0, T1, 0, 3.55, TZ, ZF, 'liso', 0x25313a);
  caja(T0 - 0.02, T1 + 0.02, 3.52, 3.66, 0.1, ZF, 'liso', 0x2b2d30);
  for (let i = 0; i <= 6; i++) {
    const x = T0 + 0.03 + i * (T1 - T0 - 0.14) / 6;
    caja(x, x + 0.08, 3.64, 3.8, 0.2, ZF, 'metal', 0x35383b);
  }
  caja(T0, T1, 3.64, 3.92, 5.9, ZF, 'liso', NEGRO);
  caja(T0, T1, 3.5, 3.7, 0.03, 0.2, 'metal', AZUL);
  caja(T0, T1, 2.98, 3.13, 0.03, 0.2, 'metal', AZUL);
  caja(T0, T1, 0, 0.7, 0.05, 0.2, 'liso', AZULOSC);
  ventana('frente', T0 + 0.14, T1 - 0.22, 3.13, 3.5, TZ - 0.01, { vidrio: 0x8b989b, marco: AZUL, nx: 5, ny: 1, grosor: 0.04 });
  rejilla(T0 + 0.14, T1 - 0.22, 0.7, 2.98, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, TZ - 0.01, { vidrio: VID, marco: ORO, nx: 2, ny: 4, grosor: 0.05 });
  }, { margenX: 0.03, margenY: 0.01 });
  caja(T0, T0 + 0.14, 0, 3.7, 0.02, 0.2, 'metal', AZUL);
  caja(T1 - 0.22, T1, 0, 3.7, 0.02, 0.24, 'metal', AZUL);
  caja(6.25, 6.35, 0.7, 3.0, 0.03, 0.18, 'metal', AZUL);
  aviso('frente', 7.6, 9.6, 2.5, 2.88, 0.04, 'RAMONA', { fondo: 0x20292f, tinta: BLANCO });
  // right flank beside the neighbouring entrance
  rejilla(0.3, 4.5, 0.7, 2.98, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, T1, { vidrio: VID, marco: ORO, nx: 2, ny: 3, grosor: 0.05 });
  }, { margenX: 0.05, margenY: 0.01 });
  caja(T1 - 0.02, T1 + 0.05, 2.98, 3.13, 0.1, ZF, 'metal', AZUL);
  caja(T1 - 0.02, T1 + 0.05, 0, 0.7, 0.2, ZF, 'liso', AZULOSC);
  // left flank: white wall with grey slats next to the front corner
  pano('izq', 0.2, 5.1, 0, 2.95, T0 - 0.02, 'liso', 0xd9dad8);
  for (let i = 0; i < 12; i++) caja(T0 - 0.05, T0 + 0.02, 0.15 + i * 0.23, 0.33 + i * 0.23, 4.1, 5.0, 'liso', 0x85898b);
  caja(T0 - 0.05, T0 + 0.02, 2.95, 3.1, 0.2, ZF, 'metal', AZUL);

  // woven blue planters along the front
  for (let i = 0; i < 5; i++) {
    const a = T0 + i * 0.96 + 0.02, b = a + 0.92;
    caja(a, b, 0.05, 0.74, -0.62, 0.06, 'liso', 0x315a72);
    caja(a + 0.05, b - 0.05, 0, 0.06, -0.55, 0.05, 'liso', NEGRO);
    caja(a - 0.01, b + 0.01, 0.7, 0.77, -0.64, 0.06, 'liso', 0x3b6981);
    techo(a + 0.06, b - 0.06, -0.57, 0.0, 0.78, 'liso', 0x3f4a2c);
    for (let k = 1; k < 6; k++) caja(a, b, 0.05 + k * 0.11, 0.07 + k * 0.11, -0.63, -0.61, 'liso', 0x24475c);
  }

  // ---------- LEFT GLAZED TERRACE ----------
  const LZ = 5.3;
  caja(0.08, 5.1, 0, 2.95, LZ, ZF, 'liso', 0x202327);
  cuad([0.03, 3.6, ZF - 0.02], [5.08, 3.6, ZF - 0.02], [5.08, 3.05, 5.06], [0.03, 3.05, 5.06], 'liso', 0x2a2c2f);
  for (const x of [0.05, 5.06]) {
    cuad([x, 2.9, 5.1], [x, 2.9, ZF], [x, 3.58, ZF], [x, 3.04, 5.1], 'liso', NEGRO);
  }
  caja(0.03, 5.08, 2.86, 3.07, 5.05, LZ + 0.02, 'liso', NEGRO);
  caja(0.03, 5.08, 3.04, 3.09, 5.04, 5.12, 'metal', 0xd8d8d4);
  aviso('frente', 0.4, 1.4, 2.88, 3.03, 5.04, 'RAMONA 1122', { fondo: NEGRO, tinta: BLANCO });
  aviso('frente', 3.5, 4.5, 2.88, 3.03, 5.04, 'RAMONA 1122', { fondo: NEGRO, tinta: BLANCO });
  for (let i = 0; i <= 4; i++) {
    const x = 0.06 + i * 1.22;
    cuad([x, 3.65, ZF - 0.02], [x + 0.06, 3.65, ZF - 0.02], [x + 0.06, 3.1, 5.08], [x, 3.1, 5.08], 'metal', 0x4b4e51);
  }
  // glazing, entrance and slatted pier
  rejilla(0.12, 2.6, 0.55, 2.84, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, LZ - 0.01, { vidrio: 0x34434c, marco: NEGRO, nx: 1, ny: 2 });
  }, { margenX: 0.02, margenY: 0 });
  aviso('frente', 0.45, 1.05, 1.42, 1.58, LZ - 0.09, 'RAMONA', { fondo: 0x34434c, tinta: BLANCO });
  ventana('frente', 3.05, 4.35, 0.05, 2.84, LZ - 0.01, { vidrio: 0x52636c, marco: NEGRO, nx: 2, ny: 1 });
  caja(3.66, 3.7, 1.0, 1.5, LZ - 0.12, LZ, 'metal', 0xb8bbbd);
  caja(3.0, 4.4, 0, 0.06, 5.05, LZ, 'metal', 0x606366);
  // vertical blue banner
  caja(2.62, 3.0, 0, 2.5, 5.12, LZ + 0.01, 'liso', ROTULO);
  aviso('frente', 2.64, 2.98, 1.6, 1.78, 5.1, 'RAMONA', { fondo: ROTULO, tinta: BLANCO });
  aviso('frente', 2.64, 2.98, 0.9, 1.08, 5.1, '1122', { fondo: ROTULO, tinta: BLANCO });
  for (let i = 0; i < 12; i++) caja(4.42, 4.98, 0.05 + i * 0.23, 0.24 + i * 0.23, LZ - 0.05, LZ + 0.01, 'liso', 0x85898b);
  // black planter with spiky low planting
  caja(0.1, 2.58, 0, 0.5, 5.06, LZ + 0.01, 'liso', 0x232426);
  for (let i = 0; i < 24; i++) {
    const x = 0.15 + i * 0.1, h = 0.8 + ((i * 7) % 5) * 0.06, d = ((i * 3) % 5 - 2) * 0.02;
    cuad([x, 0.48, 5.15], [x + 0.07, 0.48, 5.15], [x + 0.045 + d, h, 5.13], [x + 0.025 + d, h, 5.13], 'liso', i % 2 ? 0x8b9a58 : 0x65783f);
  }

  // painted elephant mural on the left flank
  const mx = 0.05;
  pano('izq', 5.12, 6.58, 0, 2.9, mx, 'liso', 0xc9522f);
  const mural = (z0, y0, z1, y1, z2, y2, z3, y3, c, o) =>
    cuad([mx - o, y0, z0], [mx - o, y1, z1], [mx - o, y2, z2], [mx - o, y3, z3], 'liso', c);
  mural(5.12, 1.9, 6.58, 1.7, 6.58, 2.9, 5.12, 2.9, 0x2d3a30, 0.01);
  mural(5.85, 1.1, 6.55, 0.9, 6.55, 2.4, 5.95, 2.5, 0x51646b, 0.02);
  mural(6.1, 0.15, 6.4, 0.15, 6.45, 1.2, 5.95, 1.2, 0x51646b, 0.02);
  mural(6.2, 1.3, 6.5, 1.5, 6.48, 2.2, 6.15, 2.1, 0xd0a23a, 0.03);
  mural(5.95, 1.9, 6.2, 1.9, 6.2, 2.4, 6.0, 2.4, 0x2f8a86, 0.03);
  mural(5.3, 0.55, 5.35, 0.45, 6.0, 1.0, 5.95, 1.15, 0xeee3c8, 0.03);

  // ---------- BACK ----------
  for (const [y0, y1] of [[3.9, 5.3], [6.5, 7.7]]) {
    rejilla(0.8, 9.2, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, { vidrio: 0x34424a, marco: 0x3a3632, nx: 2, ny: 1 });
    }, { margenX: 0.3, margenY: 0 });
  }
  pano('fondo', 0.03, 9.97, 3.15, 3.35, ZB + 0.02, 'concreto', 0xa7a398);
  ventana('fondo', 1.2, 4.0, 1.0, 2.5, ZB, { vidrio: 0x34424a, marco: 0x3a3632, nx: 3, ny: 1 });
  caja(6.2, 7.3, 0, 2.3, ZB - 0.05, ZB + 0.05, 'metal', 0x4d5154);
}
