export const medidas = { ancho: 8.9, fondo: 3.3, alto: 3.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x9fc6cf, AZUL2 = 0xb4cdd0, SUCIO = 0x87a3a3, MADERA = 0x77563f, LADR = 0x94604a;
  const F = x => 0.62 - (x - 0.1) * 0.6 / 8.8; // oblique front line
  const XL = 0.22, XM = 6.6, XR = 8.88, ZB = 3.05, HW = 2.42, HA = 2.2;

  // ---------- Massing ----------
  caja(XL + 0.03, XR - 0.03, 0, 2.15, 0.68, ZB - 0.03, 'liso', AZUL);
  const frente = (x0, x1, y0, y1, d, mat, col) =>
    cuad([x0, y0, F(x0) - d], [x1, y0, F(x1) - d], [x1, y1, F(x1) - d], [x0, y1, F(x0) - d], mat, col);

  // main house walls
  frente(XL, XM, 0, HW, 0, 'liso', AZUL);
  pano('fondo', XL, XM, 0, HW, ZB, 'liso', AZUL);
  cuad([XL, 0, F(XL)], [XL, 0, ZB], [XL, HW, ZB], [XL, HW, F(XL)], 'liso', AZUL);
  // lower, roofless right section
  frente(XM, XR, 0, HA, 0, 'liso', AZUL2);
  pano('fondo', XM, XR, 0, HA, ZB, 'liso', AZUL2);
  cuad([XR, 0, F(XR)], [XR, 0, ZB], [XR, HA, ZB], [XR, HA, F(XR)], 'liso', AZUL2);
  cuad([XM, HA, F(XM)], [XR, HA, F(XR)], [XR, HA, ZB], [XM, HA, ZB], 'concreto', 0x85857a);

  // damp plinth and worn plaster patches
  frente(XL, XR, 0, 0.28, 0.012, 'concreto', SUCIO);
  pano('fondo', XL, XR, 0, 0.28, ZB + 0.012, 'concreto', SUCIO);
  frente(0.3, 0.55, 0.28, 0.95, 0.014, 'concreto', 0x8fa9a8);
  frente(2.7, 3.3, 0.28, 0.5, 0.014, 'concreto', 0x91aeb0);
  frente(5.5, 6.2, 0.28, 0.6, 0.014, 'concreto', 0x8daaac);
  frente(7.0, 7.6, 1.6, 2.1, 0.014, 'concreto', 0xa7b3ae);

  // ---------- Front windows ----------
  // left: broken plaster surround, timber frame, partly boarded
  let p = F(2.1) - 0.05;
  caja(0.93, 2.22, 0.83, 1.78, p, 0.75, 'concreto', 0x8d7461);
  ventana('frente', 1.05, 2.1, 0.92, 1.7, p, {vidrio: 0x2f3230, marco: 0x80513e, grosor: 0.09, saliente: 0.06, nx: 2, ny: 1});
  caja(1.14, 1.84, 1.0, 1.62, p - 0.045, p + 0.02, 'liso', MADERA);
  for (let i = 1; i < 4; i++) caja(1.14 + i * 0.175 - 0.008, 1.14 + i * 0.175 + 0.008, 1.0, 1.62, p - 0.055, p, 'liso', 0x573d2e);
  caja(0.95, 2.2, 0.8, 0.88, p - 0.09, p + 0.1, 'concreto', 0x8a6553);

  // right: dark window with bars
  p = F(5.0) - 0.03;
  caja(4.04, 5.06, 0.89, 1.73, p, 0.75, 'liso', 0x8eb2ba);
  ventana('frente', 4.1, 5.0, 0.95, 1.67, p, {vidrio: 0x23292b, marco: 0x4b4d49, grosor: 0.05, saliente: 0.05, nx: 3, ny: 2});
  for (let i = 1; i < 8; i++) {
    const x = 4.1 + i * 0.1125;
    caja(x - 0.009, x + 0.009, 0.96, 1.66, p - 0.055, p + 0.01, 'metal', 0x3a3c3a);
  }
  caja(4.02, 5.08, 0.86, 0.92, p - 0.07, p + 0.1, 'concreto', 0x9aa9a8);

  // ---------- Back: plausible door and window ----------
  caja(2.8, 3.7, 0, 2.05, ZB - 0.05, ZB + 0.05, 'liso', 0x6b4c3a);
  caja(2.88, 3.62, 0.05, 1.97, ZB, ZB + 0.07, 'liso', MADERA);
  ventana('fondo', 4.6, 5.5, 0.95, 1.67, ZB, {vidrio: 0x2b3133, marco: 0x6b4c3a, nx: 2});

  // ---------- Tiled roof: gable at right, hip at left ----------
  const YE = 2.35, YR = 3.6, ZR = 1.72, XH = 1.75, XE = 6.75, ZBE = 3.18;
  const FE = x => F(Math.max(x, 0.1)) - 0.35;
  const A = [0.02, YE, FE(0.02)], B = [0.02, YE, ZBE], R0 = [XH, YR, ZR], R1 = [XE, YR, ZR];
  const C = [XE, YE, FE(XE)], D = [XE, YE, ZBE];
  cuad(A, C, R1, R0, 'liso', 0x6d5548);
  cuad(B, D, R1, R0, 'liso', 0x6d5548);
  cuad([0.02, YE, (A[2] + B[2]) / 2], B, R0, A, 'liso', 0x6d5548);
  // eave underside
  cuad(A, C, D, B, 'liso', 0x67564a);
  // gable wall at the right end
  cuad([XM, HA - 0.05, F(XM)], [XM, HA - 0.05, ZB], [XM, HW, ZB], [XM, HW, F(XM)], 'liso', AZUL2);
  cuad([XM, HW, ZR], [XM, HW, ZB], [XM, YR - 0.02, ZR], [XM, HW, F(XM)], 'liso', AZUL2);

  const tejas = [0x9a7766, 0x8a6a5b, 0xa88877, 0x7b6256, 0xb09483, 0x927062, 0x857468];
  const mezcla = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const alza = (q, h) => [q[0], q[1] + h, q[2]];
  // rows of barrel tiles, from eave to ridge or hip
  const faldon = (alero, cumbre, n, filas, semilla) => {
    for (let i = 0; i < n; i++) {
      const u0 = (i + 0.06) / n, u1 = (i + 0.94) / n, um = (i + 0.5) / n;
      const e0 = alero(u0), e1 = alero(u1), em = alero(um);
      const t0 = cumbre(u0), t1 = cumbre(u1), tm = cumbre(um);
      const largo = (tm[1] - em[1]) / (YR - YE);
      const k = Math.max(1, Math.round(filas * largo));
      for (let j = 0; j < k; j++) {
        const s0 = j / k, s1 = (j + 1) / k;
        const col = tejas[(i * 5 + j * 3 + ((i * j + semilla) % 4) + semilla) % tejas.length];
        const a = alza(mezcla(e0, t0, s0), 0.022), b = alza(mezcla(e1, t1, s0), 0.022);
        const c = alza(mezcla(e0, t0, s1), 0.004), d = alza(mezcla(e1, t1, s1), 0.004);
        const m0 = alza(mezcla(em, tm, s0), 0.095), m1 = alza(mezcla(em, tm, s1), 0.065);
        cuad(a, m0, m1, c, 'liso', col);
        cuad(m0, b, d, m1, 'liso', col);
      }
    }
  };
  const cima = u => {
    const x = 0.02 + u * (XE - 0.02);
    if (x >= XH) return [x, YR, ZR];
    return null;
  };
  const cumbreDe = (esq, zAlero) => u => {
    const q = cima(u);
    if (q) return q;
    const x = 0.02 + u * (XE - 0.02);
    return mezcla(esq, R0, (x - 0.02) / (XH - 0.02));
  };
  faldon(u => mezcla(A, C, u), cumbreDe(A), 34, 8, 1);
  faldon(u => mezcla(B, D, u), cumbreDe(B), 34, 6, 3);
  faldon(u => mezcla(A, B, u), u => {
    const zc = (ZR - A[2]) / (B[2] - A[2]);
    return u < zc ? mezcla(A, R0, u / zc) : mezcla(B, R0, (1 - u) / (1 - zc));
  }, 15, 8, 2);

  // ridge and hip caps
  for (let i = 0; i < 14; i++) {
    const x0 = XH + (XE - XH) * i / 14, x1 = XH + (XE - XH) * (i + 1) / 14;
    const h = i % 2 ? 0.1 : 0.115, col = tejas[(i * 3 + 2) % 7];
    cuad([x0, YR - 0.03, ZR - 0.13], [x1, YR - 0.03, ZR - 0.13], [x1, YR + h, ZR], [x0, YR + h, ZR], 'liso', col);
    cuad([x0, YR - 0.03, ZR + 0.13], [x1, YR - 0.03, ZR + 0.13], [x1, YR + h, ZR], [x0, YR + h, ZR], 'liso', col);
  }
  [[A, -1], [B, 1]].forEach(([e, s]) => {
    for (let i = 0; i < 9; i++) {
      const a = mezcla(e, R0, i / 9), b = mezcla(e, R0, (i + 1) / 9), col = tejas[(i * 2 + 1) % 7];
      const lado = (q, dx, dz) => [Math.max(0.01, q[0] + dx), q[1] + 0.01, Math.min(3.25, q[2] + dz)];
      cuad(lado(a, 0.1, s * 0.08), lado(b, 0.1, s * 0.08), alza(b, 0.11), alza(a, 0.13), 'liso', col);
      cuad(lado(a, -0.1, -s * 0.08), lado(b, -0.1, -s * 0.08), alza(b, 0.11), alza(a, 0.13), 'liso', col);
    }
  });

  // ---------- Right section: brick stack and pointed wall remnant ----------
  caja(7.45, 7.9, HA - 0.1, 3.3, 1.3, 1.75, 'ladrillo', LADR);
  caja(7.4, 7.95, 3.3, 3.4, 1.25, 1.8, 'concreto', 0x8c7a6c);
  const zp0 = 1.45, zp1 = 1.7;
  const xa = 8.15, xb = 8.86, xc = 8.5, yt = 3.15;
  [zp0, zp1].forEach(z =>
    cuad([xc, HA - 0.05, z], [xb, HA - 0.05, z], [xc, yt, z], [xa, HA - 0.05, z], 'concreto', 0xa5a69e));
  cuad([xa, HA - 0.05, zp0], [xa, HA - 0.05, zp1], [xc, yt, zp1], [xc, yt, zp0], 'concreto', 0x8d9088);
  cuad([xb, HA - 0.05, zp0], [xb, HA - 0.05, zp1], [xc, yt, zp1], [xc, yt, zp0], 'concreto', 0x8d9088);
  // worn coping along the low front wall
  cuad([XM, HA, F(XM) - 0.05], [XR, HA, F(XR) - 0.05], [XR, HA + 0.07, F(XR) - 0.05], [XM, HA + 0.07, F(XM) - 0.05], 'concreto', 0x9a9c92);
  cuad([XM, HA + 0.07, F(XM) - 0.05], [XR, HA + 0.07, F(XR) - 0.05], [XR, HA + 0.07, F(XR) + 0.18], [XM, HA + 0.07, F(XM) + 0.18], 'concreto', 0x8a8d82);
  cuad([XM, HA, F(XM) + 0.18], [XR, HA, F(XR) + 0.18], [XR, HA + 0.07, F(XR) + 0.18], [XM, HA + 0.07, F(XM) + 0.18], 'concreto', 0x9a9c92);
  cuad([XM, HA, F(XM) - 0.05], [XR, HA, F(XR) - 0.05], [XR, HA, F(XR)], [XM, HA, F(XM)], 'concreto', 0x8a8d82);
}
