export const medidas = { ancho: 19.7, fondo: 30.0, alto: 11.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x8d867a, PIEDRA2 = 0x7b7468, BLANCO = 0xe9e9e6, TOLDO = 0xe4e0d6;
  const NEGRO = 0x24262a, VID = 0x2c363b, NARANJA = 0xe8763a, NAROSC = 0xc94f28;
  const MORADO = 0x3f3a68, AZUL = 0x5d7391, GRIS = 0xb4b2ab, METAL = 0x9a9fa3;
  const W = 10.4; // recessed shopfront plane, behind the awning

  // ---------- PRICE PYLON ----------
  const px0 = 0.8, px1 = 1.6, pz0 = 1.0, pz1 = 3.7;
  caja(0.5, 1.9, 0, 1.5, 0.7, 3.9, 'liso', AZUL);
  caja(0.45, 1.95, 1.5, 1.6, 0.65, 3.93, 'liso', BLANCO);
  caja(px0, px1, 1.6, 10.9, pz0, pz1, 'liso', BLANCO);
  caja(px0 - 0.04, px1 + 0.04, 10.9, 11.0, pz0 - 0.04, pz1 + 0.04, 'liso', 0xd6d7d6);
  pano('frente', px0 + 0.08, px0 + 0.11, 1.7, 10.8, pz0 - 0.01, 'liso', 0xc3c5c6);
  pano('frente', px1 - 0.11, px1 - 0.08, 1.7, 10.8, pz0 - 0.01, 'liso', 0xc3c5c6);

  for (const cara of ['der', 'izq']) {
    const d = cara === 'der' ? 1 : -1;
    const base = cara === 'der' ? px1 : px0;
    const ancho = pz1 - pz0;
    const Z = s => cara === 'der' ? pz0 + s * ancho : pz1 - s * ancho;
    const q = (a, b, c, e, off, col) => cuad(
      [base + d * off, a[1], Z(a[0])], [base + d * off, b[1], Z(b[0])],
      [base + d * off, c[1], Z(c[0])], [base + d * off, e[1], Z(e[0])], 'liso', col);
    // curved orange field
    const top = s => 6.9 + 1.4 * Math.sin(s * Math.PI / 2);
    const bot = s => 5.2 - 1.6 * s * s;
    const mid = s => 5.5 - 0.7 * s + 0.5 * s * s;
    const N = 12;
    for (let i = 0; i < N; i++) {
      const s0 = 0.03 + 0.95 * i / N, s1 = 0.03 + 0.95 * (i + 1) / N;
      q([s0, mid(s0)], [s1, mid(s1)], [s1, top(s1)], [s0, top(s0)], 0.012, NARANJA);
      q([s0, bot(s0)], [s1, bot(s1)], [s1, mid(s1)], [s0, mid(s0)], 0.012, NAROSC);
    }
    // logo: orange crescent and right-hand tip, with the X strokes
    const L = 8;
    for (let i = 0; i < L; i++) {
      const t0 = i / L, t1 = (i + 1) / L;
      const yy = t => 9.1 + 1.4 * t;
      const izq = t => 0.42 - 0.3 * Math.sin(Math.PI * (0.12 + 0.76 * t)) + 0.2 * t;
      const der = t => 0.42 + 0.06 * Math.sin(Math.PI * t) + 0.2 * t;
      q([izq(t0), yy(t0)], [der(t0), yy(t0)], [der(t1), yy(t1)], [izq(t1), yy(t1)], 0.012, i < 3 ? NAROSC : NARANJA);
    }
    q([0.6, 10.5], [0.86, 10.62], [0.8, 10.2], [0.62, 10.0], 0.012, NARANJA);
    q([0.36, 10.25], [0.47, 10.25], [0.8, 9.05], [0.66, 9.05], 0.02, MORADO);
    q([0.3, 9.1], [0.4, 9.1], [0.74, 10.4], [0.66, 10.4], 0.024, BLANCO);
    const a = Math.min(Z(0.08), Z(0.94)), b = Math.max(Z(0.08), Z(0.94));
    aviso(cara, a, b, 8.42, 8.95, base + d * 0.015, 'PRIMAX', { fondo: BLANCO, tinta: MORADO });
    // fuel prices
    const c0 = Math.min(Z(0.42), Z(0.95)), c1 = Math.max(Z(0.42), Z(0.95));
    ['16.030', '20.776', '12.360'].forEach((t, i) => {
      const y1 = 7.05 - i * 0.56;
      aviso(cara, c0, c1, y1 - 0.5, y1, base + d * 0.025, t, { fondo: 0x17191b, tinta: 0xf2f4f2 });
    });
  }

  // ---------- CAFE: stone-clad main block ----------
  caja(4.2, 19.6, 0, 5.0, W, 14.2, 'concreto', PIEDRA);
  caja(4.15, 19.65, 5.0, 5.15, W - 0.06, 14.2, 'concreto', PIEDRA2);
  techo(4.4, 19.4, W + 0.2, 14.1, 5.16, 'concreto', 0x8f8d87);
  // cladding joints
  for (let i = 0; i < 4; i++) {
    const y = 3.45 + i * 0.4;
    pano('frente', 4.2, 19.6, y, y + 0.025, W - 0.008, 'liso', PIEDRA2);
    pano('der', W, 14.2, y, y + 0.025, 19.608, 'liso', PIEDRA2);
  }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 13; i++) {
    const x = 4.9 + i * 1.15 + (j % 2) * 0.55, y = 3.45 + j * 0.4;
    if (x < 19.5) pano('frente', x, x + 0.025, y, Math.min(y + 0.4, 5.0), W - 0.008, 'liso', PIEDRA2);
  }

  // left low volume linking the cafe and the pylon
  caja(0.3, 4.2, 0, 3.4, W, 14.2, 'liso', 0xd8d5cc);
  caja(0.25, 4.2, 3.4, 3.52, W - 0.03, 14.2, 'liso', GRIS);
  ventana('frente', 0.7, 2.3, 0.9, 2.5, W, { vidrio: VID, marco: NEGRO, nx: 2 });
  ventana('frente', 2.7, 3.8, 0.05, 2.5, W, { vidrio: VID, marco: NEGRO, ny: 2 });
  ventana('izq', 11.2, 13.3, 1.0, 2.5, 0.3, { vidrio: VID, marco: NEGRO, nx: 2 });

  // ---------- SHOPFRONT ----------
  pano('frente', 4.3, 19.5, 0, 2.95, W - 0.01, 'liso', 0x3a332d);
  rejilla(4.4, 19.4, 0.3, 2.65, 10, 1, (a0, a1, y0, y1, i) => {
    if (i === 4) {
      ventana('frente', a0, a1, 0.05, y1, W - 0.01, { vidrio: VID, marco: 0x5b3a28, nx: 2, grosor: 0.09 });
    } else {
      ventana('frente', a0, a1, y0, y1, W - 0.01, { vidrio: VID, marco: NEGRO, nx: 2 });
    }
  }, { margenX: 0.07, margenY: 0 });
  aviso('frente', 7.75, 8.65, 1.45, 2.35, W - 0.09, 'CAFÉ', { fondo: 0x6b2f1c, tinta: 0xf0b070 });
  pano('frente', 8.95, 9.75, 1.0, 1.4, W - 0.09, 'liso', 0xe6e8e4);

  // main awning over the terrace
  const F = 9.08;
  cuad([4.2, 2.72, F], [19.6, 2.72, F], [19.6, 3.3, W], [4.2, 3.3, W], 'liso', TOLDO);
  caja(4.2, 19.6, 2.55, 2.73, F, F + 0.06, 'liso', TOLDO);
  for (const x of [4.2, 19.6])
    cuad([x, 2.55, F], [x, 2.72, F], [x, 3.3, W], [x, 2.55, W], 'liso', 0xd2cec4);
  for (let i = 0; i <= 5; i++) {
    const x = 4.24 + i * 3.044;
    caja(x, x + 0.08, 0, 2.6, F + 0.02, F + 0.1, 'metal', NEGRO);
  }
  // side awning running toward the pylon
  cuad([0.3, 2.65, 4.1], [3.9, 2.65, 4.1], [3.9, 3.3, W], [0.3, 3.3, W], 'liso', TOLDO);
  caja(0.3, 3.9, 2.48, 2.66, 4.1, 4.16, 'liso', TOLDO);
  for (const x of [0.3, 3.9])
    cuad([x, 2.48, 4.1], [x, 2.65, 4.1], [x, 3.3, W], [x, 3.0, W], 'liso', 0xd2cec4);
  for (const x of [0.34, 3.78]) for (const z of [4.12, 7.0])
    caja(x, x + 0.08, 0, z < 5 ? 2.6 : 2.86, z, z + 0.08, 'metal', NEGRO);

  // dark terrace railings on a low kerb
  caja(4.2, 19.6, 0, 0.15, F, F + 0.14, 'concreto', 0x77736b);
  baranda('frente', 4.25, 9.8, 0.15, F + 0.06, { alto: 1.0, color: NEGRO, cada: 0.3 });
  baranda('frente', 11.6, 19.55, 0.15, F + 0.06, { alto: 1.0, color: NEGRO, cada: 0.3 });
  caja(0.35, 0.47, 0, 0.15, 4.2, W, 'concreto', 0x77736b);
  baranda('izq', 4.2, W, 0.15, 0.41, { alto: 1.0, color: NEGRO, cada: 0.3 });

  // ---------- OVAL CAFE SIGN ----------
  const cx = 7.1, cy = 4.2, rx = 1.35, ry = 0.83, zs = W - 0.2;
  caja(cx - 0.85, cx + 0.85, cy - 0.45, cy + 0.45, zs + 0.01, W, 'metal', NEGRO);
  const M = 24;
  for (let i = 0; i < M; i++) {
    const t0 = 2 * Math.PI * i / M, t1 = 2 * Math.PI * (i + 1) / M;
    const A = [cx + rx * Math.cos(t0), cy + ry * Math.sin(t0)];
    const B = [cx + rx * Math.cos(t1), cy + ry * Math.sin(t1)];
    cuad([cx, cy, zs], [A[0], A[1], zs], [B[0], B[1], zs], [cx, cy, zs], 'liso', i < M / 2 ? 0xe3c62f : 0x2f2c26);
    cuad([A[0], A[1], zs], [B[0], B[1], zs], [B[0], B[1], W], [A[0], A[1], W], 'liso', 0x2f2c26);
  }
  aviso('frente', cx - 0.72, cx + 0.72, cy + 0.32, cy + 0.6, zs - 0.012, 'De La Ruta', { fondo: 0xe3c62f, tinta: 0x2d6b3c });
  aviso('frente', cx - 1.05, cx + 1.05, cy - 0.46, cy + 0.27, zs - 0.015, 'Café', { fondo: 0x2f2c26, tinta: 0xf7f5ea });

  // right side of the cafe
  ventana('der', 11.0, 13.6, 0.8, 2.65, 19.6, { vidrio: VID, marco: NEGRO, nx: 3 });
  // exposed rear of the right wing
  pano('fondo', 14.7, 19.6, 0, 0.4, 14.21 - 0.02 + 0.005, 'liso', PIEDRA2);

  // ---------- REAR SERVICE BLOCK ----------
  caja(0.3, 14.45, 0, 4.4, 14.2, 29.85, 'liso', 0xcfccc3);
  caja(0.25, 14.5, 4.4, 4.6, 14.2, 29.9, 'concreto', GRIS);
  techo(0.5, 14.25, 14.4, 29.7, 4.61, 'concreto', 0x9a9892);
  caja(0.25, 14.5, 0, 0.4, 14.2, 29.9, 'concreto', 0x7d7b75);
  rejilla(15.0, 29.4, 1.3, 3.2, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('izq', a0, a1, y0, y1, 0.3, { vidrio: VID, marco: NEGRO, nx: 2 });
    if (i !== 2) ventana('der', a0, a1, y0, y1, 14.45, { vidrio: VID, marco: NEGRO, nx: 2 });
  }, { margenX: 0.45, margenY: 0 });
  ventana('der', 21.2, 23.2, 0.42, 2.8, 14.45, { vidrio: VID, marco: NEGRO, nx: 2 });
  rejilla(0.8, 14.0, 2.2, 3.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 29.85, { vidrio: VID, marco: NEGRO, nx: 2 });
  }, { margenX: 0.6, margenY: 0 });

  // ---------- ROOFTOP EQUIPMENT ----------
  baranda('frente', 4.4, 7.0, 5.15, W + 0.25, { alto: 0.75, color: METAL, cada: 0.45 });
  baranda('izq', W + 0.25, 14.0, 5.15, 4.4, { alto: 0.75, color: METAL, cada: 0.45 });
  baranda('der', W + 0.25, 14.0, 5.15, 7.0, { alto: 0.75, color: METAL, cada: 0.45 });
  caja(4.9, 6.3, 5.15, 5.7, 11.6, 13.0, 'metal', 0xa8abab);
  // round tank
  const tx = 7.9, tz = 11.6, r = 0.48, K = 12;
  for (let i = 0; i < K; i++) {
    const t0 = 2 * Math.PI * i / K, t1 = 2 * Math.PI * (i + 1) / K;
    const A = [tx + r * Math.cos(t0), tz + r * Math.sin(t0)];
    const B = [tx + r * Math.cos(t1), tz + r * Math.sin(t1)];
    cuad([A[0], 5.15, A[1]], [B[0], 5.15, B[1]], [B[0], 5.85, B[1]], [A[0], 5.85, A[1]], 'liso', 0xd3cec2);
    cuad([tx, 5.85, tz], [A[0], 5.85, A[1]], [B[0], 5.85, B[1]], [tx, 5.85, tz], 'liso', 0xdedad0);
  }
  caja(12.5, 13.7, 5.15, 5.75, 12.2, 13.3, 'metal', 0xa8abab);
  caja(4.0, 5.6, 4.6, 5.3, 19.0, 20.4, 'metal', 0xa8abab);
  caja(9.5, 10.9, 4.6, 5.2, 24.0, 25.2, 'metal', 0xa8abab);
}
