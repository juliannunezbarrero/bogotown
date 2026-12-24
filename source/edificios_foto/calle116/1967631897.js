export const medidas = { ancho: 11.8, fondo: 23.9, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSCURO = 0x3b3d41, VIDRIO = 0x71828c, MARCO = 0xa9adb0, ROJO = 0xb8322b;
  const BLANCO = 0xf2f2ee, CLARO = 0xd6d4cd, CREMA = 0xd9cfb4, NEGRO = 0x1d1f22;
  const XR = 11.7;
  // The street facade is oblique: it follows the edge of the lot
  const zf = x => 5.1 - 5.1 * x / 11.8;
  const P = (x, y, i) => [x, y, zf(x) + i];
  const plano = (x0, x1, y0, y1, i, mat, col) =>
    cuad(P(x0, y0, i), P(x1, y0, i), P(x1, y1, i), P(x0, y1, i), mat, col);
  const bloque = (x0, x1, y0, y1, i0, i1, mat, col) => {
    plano(x0, x1, y0, y1, i0, mat, col);
    plano(x0, x1, y0, y1, i1, mat, col);
    cuad(P(x0, y0, i0), P(x0, y0, i1), P(x0, y1, i1), P(x0, y1, i0), mat, col);
    cuad(P(x1, y0, i0), P(x1, y0, i1), P(x1, y1, i1), P(x1, y1, i0), mat, col);
    cuad(P(x0, y1, i0), P(x1, y1, i0), P(x1, y1, i1), P(x0, y1, i1), mat, col);
    cuad(P(x0, y0, i0), P(x1, y0, i0), P(x1, y0, i1), P(x0, y0, i1), mat, col);
  };

  // ---------- Front volume: glazed showroom ----------
  const ZB = 9.5, HB = 5.9;
  plano(0, XR, 0, HB, 0.45, 'liso', 0x54585b);
  cuad([0, 0, zf(0) + 0.45], [0, 0, ZB], [0, HB, ZB], [0, HB, zf(0) + 0.45], 'liso', CLARO);
  cuad([XR, 0, zf(XR) + 0.45], [XR, 0, ZB], [XR, HB, ZB], [XR, HB, zf(XR) + 0.45], 'liso', CLARO);
  cuad([0, HB, zf(0) + 0.45], [XR, HB, zf(XR) + 0.45], [XR, HB, ZB], [0, HB, ZB], 'concreto', 0x85857f);
  // side parapets
  caja(0, 0.18, HB - 0.05, 6.2, zf(0) + 0.45, ZB, 'liso', OSCURO);
  caja(XR - 0.2, XR, HB - 0.05, 6.2, 0.6, ZB, 'liso', CLARO);

  // Dark fascia with metal coping
  bloque(0, XR, 5.0, 6.25, 0.06, 0.5, 'liso', OSCURO);
  bloque(0, XR, 6.25, 6.32, 0.03, 0.55, 'metal', 0x55585c);
  bloque(0, XR, 4.93, 5.0, 0.12, 0.45, 'metal', 0x27292c);

  // Full-height glass with slim mullions
  const X0 = 0.65, X1 = 11.25, N = 8, W = (X1 - X0) / N;
  for (let k = 0; k < N; k++) {
    plano(X0 + k * W, X0 + (k + 1) * W, 0.12, 4.95, 0.38, 'vidrio', k === 7 ? 0x929c9f : VIDRIO);
  }
  for (let k = 0; k <= N; k++) {
    const x = X0 + k * W;
    bloque(x - 0.03, x + 0.03, k === 1 ? 2.72 : 0, 4.95, 0.28, 0.45, 'metal', MARCO);
  }
  bloque(X0 + 2 * W, X1, 0, 0.16, 0.26, 0.45, 'concreto', 0x77766f);
  bloque(X0, X1, 4.85, 4.94, 0.28, 0.45, 'metal', MARCO);
  bloque(X0 + 2 * W, X1, 2.72, 2.76, 0.33, 0.45, 'metal', 0x7f8589);

  // Red column on the left; red strip and white edge on the right
  bloque(0.03, 0.62, 0, 4.95, 0.1, 0.45, 'liso', ROJO);
  bloque(11.25, 11.43, 0, 4.95, 0.2, 0.45, 'liso', ROJO);
  bloque(11.43, XR, 0, 4.95, 0.12, 0.45, 'liso', 0xe2e1dc);

  // Exit doors under the SALIDA lintel
  const D0 = X0 + 0.05, D1 = X0 + 2 * W - 0.05;
  bloque(D0, D1, 2.7, 3.5, 0.2, 0.45, 'liso', NEGRO);
  bloque(D0, D0 + 0.12, 0, 2.7, 0.2, 0.45, 'metal', NEGRO);
  bloque(D1 - 0.12, D1, 0, 2.7, 0.2, 0.45, 'metal', NEGRO);
  const dw = (D1 - D0 - 0.24) / 4;
  for (let k = 0; k < 4; k++) {
    const a = D0 + 0.12 + k * dw;
    plano(a, a + dw, 0, 2.7, 0.35, 'vidrio', 0x3f4a50);
    if (k > 0) bloque(a - 0.03, a + 0.03, 0, 2.7, 0.29, 0.45, 'metal', 0x2c2f32);
  }
  bloque(D0 + 0.12, D1 - 0.12, 0, 0.09, 0.29, 0.45, 'metal', 0x2c2f32);
  for (const s of [-0.1, 0.07]) {
    const c = D0 + 0.12 + 2 * dw + s;
    bloque(c, c + 0.03, 0.9, 1.6, 0.25, 0.37, 'metal', 0xc4c7c9);
  }

  // Round white sticker on the glass beside the doors
  const cx = X0 + 2.5 * W, cy = 1.75, r = 0.33;
  for (let k = 0; k < 6; k++) {
    const a = -Math.PI / 2 + k * Math.PI / 6, b = a + Math.PI / 6;
    cuad(P(cx - r * Math.cos(a), cy + r * Math.sin(a), 0.35),
         P(cx + r * Math.cos(a), cy + r * Math.sin(a), 0.35),
         P(cx + r * Math.cos(b), cy + r * Math.sin(b), 0.35),
         P(cx - r * Math.cos(b), cy + r * Math.sin(b), 0.35), 'liso', BLANCO);
  }
  plano(cx - 0.19, cx + 0.19, 1.78, 1.85, 0.33, 'liso', 0x33383c);
  plano(cx - 0.14, cx + 0.14, 1.64, 1.7, 0.33, 'liso', 0x33383c);

  // Dark poster panels in two bays
  for (let c = 0; c < 2; c++) {
    for (let j = 0; j < 4; j++) {
      const a = X0 + (5 + c) * W + 0.13, b = a + W - 0.26, y = 1.55 + j * 0.8;
      bloque(a, b, y, y + 0.58, 0.34, 0.4, 'liso', 0x252d36);
      plano(a + 0.12, b - 0.35, y + 0.34, y + 0.41, 0.32, 'liso', 0xaab4ba);
      plano(a + 0.12, b - 0.6, y + 0.18, y + 0.23, 0.32, 'liso', 0x7c8990);
    }
  }

  // ---------- Signs, drawn on the oblique plane ----------
  const F = {
    R: ['110', '101', '110', '101', '101'], A: ['010', '101', '111', '101', '101'],
    P: ['110', '101', '110', '100', '100'], I: ['1', '1', '1', '1', '1'],
    D: ['110', '101', '101', '101', '110'], S: ['011', '100', '010', '001', '110'],
    M: ['10001', '11011', '10101', '10001', '10001'],
    O: ['111', '101', '101', '101', '111'], L: ['100', '100', '100', '100', '111']
  };
  const texto = (t, x, y, cw, ch, i, col, sh) => {
    for (const l of t) {
      const g = F[l], n = g[0].length;
      for (let f = 0; f < 5; f++) {
        const yb = (4 - f) * ch, yt = yb + ch;
        let c = 0;
        while (c < n) {
          if (g[f][c] !== '1') { c++; continue; }
          let e = c;
          while (e < n && g[f][e] === '1') e++;
          cuad(P(x + c * cw + yb * sh, y + yb, i), P(x + e * cw + yb * sh, y + yb, i),
               P(x + e * cw + yt * sh, y + yt, i), P(x + c * cw + yt * sh, y + yt, i), 'liso', col);
          c = e;
        }
      }
      x += (n + 1) * cw;
    }
  };
  texto('RAPIDISIMO', 0.3, 5.37, 0.083, 0.105, 0.03, BLANCO, 0.25);

  // Running-figure logo
  const corredor = (x, y, s, i, col) => {
    const q = (a, b, c, d) => cuad(
      P(x + a[0] * s, y + a[1] * s, i), P(x + b[0] * s, y + b[1] * s, i),
      P(x + c[0] * s, y + c[1] * s, i), P(x + d[0] * s, y + d[1] * s, i), 'liso', col);
    q([0.68, 0.82], [0.86, 0.82], [0.9, 1.0], [0.72, 1.0]);
    q([0.36, 0.4], [0.56, 0.36], [0.74, 0.76], [0.5, 0.76]);
    q([0.12, 0.62], [0.2, 0.54], [0.56, 0.68], [0.5, 0.78]);
    q([0.62, 0.56], [0.68, 0.48], [1.0, 0.62], [0.96, 0.7]);
    q([0.4, 0.42], [0.56, 0.38], [0.82, 0.22], [0.72, 0.14]);
    q([0.72, 0.18], [0.82, 0.22], [0.74, 0.0], [0.62, 0.0]);
    q([0.0, 0.14], [0.06, 0.04], [0.5, 0.36], [0.38, 0.44]);
  };
  corredor(3.42, 5.3, 0.72, 0.03, BLANCO);

  // Black logo panel, lower right
  bloque(10.2, 11.12, 0.65, 1.6, 0.3, 0.4, 'liso', NEGRO);

  // ---------- Rear warehouse with asymmetric gable roof ----------
  const ZF = 23.9, HR = 6.0, XP = 9.4, HI = 6.3, HP = 8.0, HD = 7.5;
  caja(0, XR, 0, HR, ZB, ZF, 'concreto', 0xc9c4b5);
  for (const z of [ZB, ZF]) {
    cuad([0, HR, z], [XP, HR, z], [XP, HP, z], [0, HI, z], 'liso', CREMA);
    cuad([XP, HR, z], [XR, HR, z], [XR, HD, z], [XP, HP, z], 'liso', CREMA);
  }
  cuad([0, HR, ZB], [0, HR, ZF], [0, HI, ZF], [0, HI, ZB], 'liso', CREMA);
  cuad([XR, HR, ZB], [XR, HR, ZF], [XR, HD, ZF], [XR, HD, ZB], 'liso', CREMA);
  cuad([0, HI, ZB], [XP, HP, ZB], [XP, HP, ZF], [0, HI, ZF], 'metal', 0xaaa99f);
  cuad([XP, HP, ZB], [XR, HD, ZB], [XR, HD, ZF], [XP, HP, ZF], 'metal', 0xaaa99f);
  // roof ribs
  for (let k = 1; k < 18; k++) {
    const z = ZB + k * (ZF - ZB) / 18;
    cuad([0, HI + 0.03, z], [XP, HP + 0.03, z], [XP, HP + 0.03, z + 0.09], [0, HI + 0.03, z + 0.09], 'metal', 0x8e8e86);
    cuad([XP, HP + 0.03, z], [XR, HD + 0.03, z], [XR, HD + 0.03, z + 0.09], [XP, HP + 0.03, z + 0.09], 'metal', 0x8e8e86);
  }
  caja(XP - 0.15, XP + 0.15, HP - 0.1, HP + 0.1, ZB, ZF, 'metal', 0x97968d);
  // pale verge trim on the gable seen from the street
  const zt = ZB - 0.06;
  cuad([0, HI - 0.2, zt], [XP, HP - 0.2, zt], [XP, HP + 0.05, zt], [0, HI + 0.05, zt], 'liso', 0xeee7d2);
  cuad([XP, HP - 0.2, zt], [XR, HD - 0.2, zt], [XR, HD + 0.05, zt], [XP, HP + 0.05, zt], 'liso', 0xeee7d2);
  cuad([0, HI + 0.05, zt], [XP, HP + 0.05, zt], [XP, HP + 0.05, ZB + 0.1], [0, HI + 0.05, ZB + 0.1], 'liso', 0xeee7d2);
  cuad([XP, HP + 0.05, zt], [XR, HD + 0.05, zt], [XR, HD + 0.05, ZB + 0.1], [XP, HP + 0.05, ZB + 0.1], 'liso', 0xeee7d2);

  // Side walls: blank party walls with shallow structural joints
  for (let k = 0; k < 4; k++) {
    const z = ZB + 0.4 + k * 4.4;
    pano('izq', z, z + 0.3, 0, HR, -0.01 + 0.005, 'concreto', 0xaaa698);
    pano('der', z, z + 0.3, 0, HR, XR + 0.01, 'concreto', 0xaaa698);
  }

  // Back: high windows and service doors, kept within the lot
  rejilla(0.7, 11.0, 4.1, 5.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF - 0.01, {vidrio: 0x66747b, marco: 0x55585a, nx: 3, saliente: 0.01});
  }, {margenX: 0.25, margenY: 0});
  pano('fondo', 1.2, 4.6, 0, 3.4, ZF + 0.01, 'metal', 0x7d8285);
  for (let k = 1; k < 9; k++) {
    pano('fondo', 1.2, 4.6, k * 0.38, k * 0.38 + 0.04, ZF + 0.02, 'metal', 0x5c6063);
  }
  pano('fondo', 8.6, 9.6, 0, 2.2, ZF + 0.01, 'metal', 0x54585b);

  // Low rooftop equipment on the front volume
  caja(8.0, 9.1, HB, 6.5, 5.6, 6.6, 'metal', 0x9a9c9b);
  caja(3.2, 3.8, HB, 6.25, 7.2, 7.8, 'metal', 0x8c8f8f);
}
