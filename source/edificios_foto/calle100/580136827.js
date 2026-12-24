export const medidas = { ancho: 20.4, fondo: 21.3, alto: 36.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c6047, LAD2 = 0x8a5340, NEGRO = 0x17181c, MARCO = 0x6e665b, GRIS = 0x77766f;
  const G = 4.3, H = 2.95, SP = 1.3, N = 9;
  const TECHO = G + N * H, TOP = TECHO + 0.25, LT = G + 5 * H + SP;

  // ---------- oblique wall helpers ----------
  const W = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / len, uz = dz / len;
    return { len, P: (s, y, o) => [a[0] + ux * s + uz * o, y, a[1] + uz * s - ux * o] };
  };
  const rect = (w, s0, s1, y0, y1, o, mat, col) =>
    cuad(w.P(s0, y0, o), w.P(s1, y0, o), w.P(s1, y1, o), w.P(s0, y1, o), mat, col);
  const muro = (a, b, y0, y1, mat, col) => {
    const w = W(a, b);
    rect(w, 0, w.len, y0, y1, 0, mat, col);
    return w;
  };
  const prisma = (p, y0, y1, mat, col, colTecho) => {
    for (let i = 0; i < 4; i++) muro(p[i], p[(i + 1) % 4], y0, y1, mat, col);
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], 'concreto', colTecho);
  };
  const montante = (w, s, y0, y1, o, g) => {
    rect(w, s - g, s + g, y0, y1, o, 'metal', MARCO);
    cuad(w.P(s - g, y0, 0), w.P(s - g, y0, o), w.P(s - g, y1, o), w.P(s - g, y1, 0), 'metal', MARCO);
    cuad(w.P(s + g, y0, 0), w.P(s + g, y0, o), w.P(s + g, y1, o), w.P(s + g, y1, 0), 'metal', MARCO);
  };
  const tonos = [0x68696a, 0x5a5c60, 0x77756f, 0x626059, 0x4f5257];
  const bandas = (w, s0, s1, y0, y1, nx, color) => {
    rect(w, s0, s1, y0, y1, 0.03, 'vidrio', NEGRO);
    const paso = (s1 - s0) / nx;
    for (let k = 0; k < N; k++) {
      const a = Math.max(y0, G + k * H + SP), b = Math.min(y1, G + (k + 1) * H);
      if (b - a < 0.3) continue;
      for (let i = 0; i < nx; i++) {
        const c = color ? color(k, i) : tonos[(k * 3 + i * 2) % 5];
        rect(w, s0 + i * paso, s0 + (i + 1) * paso, a, b, 0.05, 'vidrio', c);
      }
      rect(w, s0, s1, a - 0.03, a + 0.03, 0.08, 'metal', MARCO);
      rect(w, s0, s1, b - 0.03, b + 0.03, 0.08, 'metal', MARCO);
    }
    for (let i = 0; i <= nx; i++) montante(w, s0 + i * paso, y0, y1, 0.09, 0.03);
  };

  // ---------- plan lines ----------
  const uL = z => 1.2 + 0.172 * (z - 0.75);
  const lL = z => 0.15 + 0.172 * z;
  const uR = z => 16.9 - 0.28 * (z - 2.75);
  const lR = z => 17.87 - 0.28 * (z - 3.7);
  const izq = (f, za, zb) => W([f(zb), zb], [f(za), za]);
  const der = (f, za, zb) => W([f(za), za], [f(zb), zb]);
  const ZB = 16.8, ZL = 20.3, ZR = 17.5, ZF = 1.9, ZF2 = 3.7;

  // inner structural core
  caja(5, 11, 0, TECHO - 0.1, 4, 16, 'concreto', 0x55504a);

  // ---------- curved curtain wall, 12 bays ----------
  const NB = 12, curva = [];
  for (let i = 0; i <= NB; i++) {
    const t = i / NB;
    curva.push([1.2 + 15.7 * t, 0.75 + 2 * t - 1.4 * 4 * t * (1 - t)]);
  }
  const colorFrente = (k, i) => {
    if (k === 0) return i < 6 ? (i % 2 ? 0x8f8260 : 0x7a7056) : 0x3c3835;
    if (k === 1) return i === 8 || i === 9 ? 0x686154 : 0x8e8676;
    if (k === 2) return i > 5 && i < 9 ? 0x34363a : 0x55585b;
    if (k === 3) return i > 8 ? 0xa29d8f : (i > 5 ? 0x77776f : 0x5b5e61);
    if (k === 4) return i < 3 ? 0x6d6e70 : tonos[(i * 2 + 1) % 5];
    if (k === 5) return i > 7 ? 0x85806f : 0x65676a;
    if (k === 6) return i > 5 ? 0xaaa492 : 0x6d6e6e;
    if (k === 7) return i === 9 || i === 10 ? 0xa8917f : (i === 6 || i === 7 ? 0x596168 : 0x67686a);
    return i % 4 === 3 ? 0x99968a : 0x6b6d6e;
  };
  const hojas = [2, 3, 5, 6, 8, 9];
  for (let i = 0; i < NB; i++) {
    const w = W(curva[i], curva[i + 1]);
    bandas(w, 0, w.len, G, TECHO, 1, k => colorFrente(k, i));
    // narrow opening sashes
    if (hojas.indexOf(i) >= 0) {
      const s = i % 3 === 2 ? w.len - 0.32 : 0.32;
      for (let k = 0; k < N; k++)
        rect(w, s - 0.025, s + 0.025, G + k * H + SP, G + (k + 1) * H, 0.085, 'metal', MARCO);
    }
    // reddish replacement spandrels
    if ((i === 3 && k5(5)) || (i === 2 && k5(3)) || (i === 4 && k5(3))) {
      const k = i === 3 ? 5 : 3;
      rect(w, 0.04, w.len - 0.04, G + k * H + 0.04, G + k * H + SP - 0.04, 0.05, 'vidrio', 0x4c2a35);
    }
    // awning windows open on the top floor
    if (i === 3 || i === 5)
      rect(w, 0.05, w.len - 0.05, TECHO - H + SP + 0.1, TECHO - H + SP + 0.5, 0.07, 'vidrio', 0x0e0f11);
    // parapet cap
    rect(w, 0, w.len, TECHO, TOP, 0.1, 'liso', 0x8d7a66);
    cuad(w.P(0, TOP, 0.1), w.P(w.len, TOP, 0.1), w.P(w.len, TOP, -0.2), w.P(0, TOP, -0.2), 'liso', 0x8d7a66);
    rect(w, 0, w.len, TECHO - 0.05, TOP, -0.2, 'liso', 0x8d7a66);
    // roof and ground floor soffit
    const xa = uL(ZB) + (uR(ZB) - uL(ZB)) * i / NB, xb = uL(ZB) + (uR(ZB) - uL(ZB)) * (i + 1) / NB;
    const c0 = curva[i], c1 = curva[i + 1];
    cuad([c0[0], TECHO, c0[1]], [c1[0], TECHO, c1[1]], [xb, TECHO, ZB], [xa, TECHO, ZB], 'concreto', 0x77736c);
    cuad([c0[0], G, c0[1]], [c1[0], G, c1[1]], [xb, G, ZB], [xa, G, ZB], 'concreto', 0x4a4744);
    // recessed shopfronts
    const persiana = i > 9;
    rect(w, 0, w.len, 0, G, -0.9, persiana ? 'metal' : 'vidrio', persiana ? 0x8a938e : 0x2b3036);
    rect(w, 0, w.len, 0, 0.35, -0.87, 'liso', 0x5c5650);
    rect(w, 0, 0.07, 0, G, -0.86, 'metal', 0x9a9a96);
    rect(w, 0, w.len, 2.35, 2.43, -0.86, 'metal', 0x9a9a96);
    // continuous sign fascia
    rect(w, 0, w.len, 3.15, G, 0.02, 'liso', 0x4b5459);
  }
  function k5(k) { return k > 0; }

  // brick columns of the ground floor
  [3, 6, 9].forEach(i => {
    const c = curva[i];
    caja(c[0] - 0.25, c[0] + 0.25, 0, G, c[1] + 0.12, c[1] + 0.75, 'ladrillo', LAD2);
  });

  // ---------- full-height brick side walls ----------
  muro([uL(ZB), ZB], [uL(0.75), 0.75], 0, TOP, 'ladrillo', LAD);
  muro([uR(2.75), 2.75], [uR(ZB), ZB], 0, TOP, 'ladrillo', LAD);
  prisma([[0.82, 0.82], [1.2, 0.7], [1.4, ZF], [1.0, ZF]], 0, TOP, 'ladrillo', LAD, LAD2);
  prisma([[16.9, 2.7], [17.22, 2.8], [16.97, ZF2], [16.6, ZF2]], 0, TOP, 'ladrillo', LAD, LAD2);

  // upper side glazing
  let w = izq(uL, 6.3, 10);
  bandas(w, 0, w.len, LT, TECHO - 0.1, 3);
  w = izq(uL, 14, 16.1);
  bandas(w, 0, w.len, LT, TECHO - 0.1, 2);
  w = der(uR, 6.3, 9.5);
  bandas(w, 0, w.len, LT, TECHO - 0.1, 3);
  w = der(uR, 13, 16);
  bandas(w, 0, w.len, LT, TECHO - 0.1, 2);

  // upper back wall
  w = muro([uR(ZB), ZB], [uL(ZB), ZB], 0, TOP, 'ladrillo', LAD);
  bandas(w, 1, 3.6, LT, TECHO - 0.1, 2);
  bandas(w, 5.3, 7.9, LT, TECHO - 0.1, 2);

  // ---------- lower side wings (up to the sixth floor) ----------
  // left wing
  w = muro([lL(ZF), ZF], [uL(ZF), ZF], 0, LT, 'ladrillo', LAD);
  bandas(w, 0.06, w.len - 0.4, G, LT, 1);
  rect(w, 0.06, w.len - 0.06, 0, 2.9, 0.04, 'vidrio', 0x202428);
  muro([lL(ZL), ZL], [lL(ZF), ZF], 0, LT, 'ladrillo', LAD);
  w = izq(lL, 6.5, 10);
  bandas(w, 0, w.len, G - 0.6, LT, 3);
  w = izq(lL, 14, 17);
  bandas(w, 0, w.len, G - 0.6, LT, 2);
  w = izq(lL, 18.7, ZL);
  bandas(w, 0, w.len, G - 0.6, LT, 1);
  cuad([lL(ZF), LT, ZF], [uL(ZF), LT, ZF], [uL(ZB), LT, ZB], [lL(ZB), LT, ZB], 'concreto', GRIS);
  // rear left block
  w = muro([7.9, ZL], [lL(ZL), ZL], 0, LT, 'ladrillo', LAD);
  bandas(w, 0.8, 3.4, G, LT, 2);
  muro([7.9, ZB], [7.9, ZL], 0, LT, 'ladrillo', LAD);
  cuad([lL(ZB), LT, ZB], [7.9, LT, ZB], [7.9, LT, ZL], [lL(ZL), LT, ZL], 'concreto', GRIS);

  // right wing
  w = muro([uR(ZF2), ZF2], [lR(ZF2), ZF2], 0, LT, 'ladrillo', LAD);
  bandas(w, 0.38, w.len - 0.06, 7.2, LT, 1);
  muro([lR(ZF2), ZF2], [lR(ZR), ZR], 0, LT, 'ladrillo', LAD);
  w = der(lR, 6.3, 9.5);
  bandas(w, 0, w.len, 7.2, LT, 3);
  w = der(lR, 13.2, 16.6);
  bandas(w, 0, w.len, G, LT, 2);
  cuad([uR(ZF2), LT, ZF2], [lR(ZF2), LT, ZF2], [lR(ZB), LT, ZB], [uR(ZB), LT, ZB], 'concreto', GRIS);
  w = muro([lR(ZR), ZR], [9.2, ZR], 0, LT, 'ladrillo', LAD);
  bandas(w, 1, 3.6, G, LT, 2);
  muro([9.2, ZR], [9.2, ZB], 0, LT, 'ladrillo', LAD);
  cuad([9.2, LT, ZB], [lR(ZB), LT, ZB], [lR(ZR), LT, ZR], [9.2, LT, ZR], 'concreto', GRIS);

  // ---------- brick stair / lift towers ----------
  const TL = 33.9, TR = 32.7;
  prisma([[lL(10) - 0.08, 10], [6.5, 10], [6.5, 14], [lL(14) - 0.08, 14]], 0, TL, 'ladrillo', LAD, GRIS);
  prisma([[11, 9.5], [lR(9.5) + 0.12, 9.5], [lR(13) + 0.12, 13], [11, 13]], 0, TR, 'ladrillo', LAD, GRIS);
  caja(6.4, 11.1, TECHO - 0.1, 32.1, 10.4, 12.8, 'ladrillo', LAD2);
  const rendija = (t, s, g, y1) => {
    rect(t, s - g, s + g, 3.6, y1, 0.03, 'vidrio', NEGRO);
    for (let k = 0; k < N; k++)
      rect(t, s - g, s + g, G + k * H + 1.6, G + k * H + 2.5, 0.05, 'vidrio', 0x4d5054);
    montante(t, s - g, 3.6, y1, 0.07, 0.025);
    montante(t, s + g, 3.6, y1, 0.07, 0.025);
  };
  w = W([lL(14) - 0.08, 14], [lL(10) - 0.08, 10]);
  rendija(w, w.len * 0.36, 0.2, 31.2);
  rendija(w, w.len * 0.68, 0.2, 31.2);
  w = W([lR(9.5) + 0.12, 9.5], [lR(13) + 0.12, 13]);
  rendija(w, w.len * 0.6, 0.24, 30.6);

  // railing and antennas on the left tower
  const bar = { alto: 1, color: 0x8c8f90, cada: 0.45 };
  baranda('frente', 2.7, 6.4, TL, 10.1, bar);
  baranda('fondo', 2.7, 6.4, TL, 13.9, bar);
  baranda('izq', 10.1, 13.9, TL, 2.7, bar);
  baranda('der', 10.1, 13.9, TL, 6.4, bar);
  [[2.9, 10.4, 1.7], [3.5, 13.5, 2.1], [4.4, 10.4, 2.5], [5.2, 13.4, 1.9], [6.1, 10.5, 2.2], [6.1, 12.6, 1.6]].forEach(a => {
    caja(a[0] - 0.03, a[0] + 0.03, TL, TL + a[2], a[1] - 0.03, a[1] + 0.03, 'metal', 0xa5a7a8);
    caja(a[0] - 0.1, a[0] + 0.1, TL + a[2] - 1.1, TL + a[2] - 0.1, a[1] - 0.07, a[1] + 0.07, 'liso', 0xc9cbca);
  });
  caja(12.6, 12.66, TR, TR + 2.4, 11, 11.06, 'metal', 0x9a9c9d);
  caja(12.2, 13.06, TR + 1.7, TR + 1.75, 11, 11.06, 'metal', 0x9a9c9d);
  caja(12.35, 12.91, TR + 2.1, TR + 2.15, 11, 11.06, 'metal', 0x9a9c9d);

  // ---------- two-storey brick annex on the right ----------
  const AT = 7.1;
  const an = [[16.9, 2.12], [20.28, 3.28], [17.75, 9], [lR(9) - 0.05, 9]];
  prisma(an, 0, AT, 'ladrillo', LAD, 0x8a7f74);
  w = W(an[0], an[1]);
  rect(w, 0.3, w.len - 0.3, 0.1, 3.9, 0.02, 'metal', 0x8d9994);
  for (let i = 1; i < 12; i++) rect(w, 0.3, w.len - 0.3, 1.7 + i * 0.18, 1.73 + i * 0.18, 0.03, 'metal', 0x6f7a76);
  rect(w, 0.3, w.len - 0.3, 1.45, 1.75, 0.04, 'liso', 0xd4d4ce);
  for (let i = 0; i <= 4; i++) {
    const s = 0.3 + i * (w.len - 0.6) / 4;
    rect(w, s - 0.035, s + 0.035, 0, 3.9, 0.045, 'metal', 0xb9beb9);
  }
  for (let i = 0; i < 16; i++) {
    const s = 0.42 + i * (w.len - 0.84) / 15;
    rect(w, s - 0.015, s + 0.015, 0.1, 1.45, 0.035, 'metal', 0xdadad4);
  }
  // annex parapet
  rect(w, 0, w.len, AT, AT + 0.45, 0, 'ladrillo', LAD);
  w = W(an[1], an[2]);
  rect(w, 0, w.len, AT, AT + 0.45, 0, 'ladrillo', LAD);
  // terrace parasol
  caja(18.38, 18.44, AT, AT + 2.1, 4.98, 5.04, 'metal', 0x8a8a8a);
  const q = [[17.75, 4.1], [19.1, 4.1], [19.1, 5.9], [17.75, 5.9]];
  for (let i = 0; i < 4; i++) {
    const a = q[i], b = q[(i + 1) % 4];
    cuad([a[0], AT + 1.75, a[1]], [b[0], AT + 1.75, b[1]], [18.41, AT + 2.15, 5.01], [18.41, AT + 2.15, 5.01], 'liso', 0xa793a6);
  }

  // ---------- entrance canopy: Edificio ABG ----------
  caja(0.36, 2.7, 3.2, 4.15, -1.0, 1.98, 'liso', 0xe6e6e2);
  caja(0.34, 2.72, 4.15, 4.28, -1.04, 1.98, 'liso', 0x2b2c2e);
  aviso('frente', 0.42, 2.64, 3.25, 4.1, -1.02, 'EDIFICIO ABG 14-63', { fondo: 0xe9e9e5, tinta: 0x1c1c1e });
  aviso('izq', -0.95, 1.9, 3.25, 4.1, 0.345, '14-63 ABG', { fondo: 0xe9e9e5, tinta: 0x1c1c1e });
  caja(0.45, 0.85, 0, 3.2, -0.75, -0.35, 'ladrillo', LAD2);
  caja(0.5, 2.6, 0, 0.16, -0.9, 1.9, 'concreto', 0x9a8574);

  // ---------- shop signs ----------
  caja(2.8, 11.1, 3.2, 4.45, -0.08, 1.3, 'liso', 0x59646a);
  aviso('frente', 2.85, 11.05, 3.5, 4.4, -0.1, 'Marcel-France', { fondo: 0x4d565c, tinta: 0xf2f2f0 });
  aviso('frente', 2.85, 11.05, 3.22, 3.5, -0.1, 'SALÓN DE BELLEZA', { fondo: 0xa9c4d2, tinta: 0x1d2c4a });
  caja(11.2, 14, 3.2, 4.2, 1.06, 1.9, 'liso', 0xa9c4d2);
  aviso('frente', 11.25, 13.95, 3.25, 4.15, 1.04, 'SALÓN DE BELLEZA', { fondo: 0xa9c4d2, tinta: 0x1d2c4a });
  caja(2.85, 4.75, 2.5, 3.2, 0.0, 1.35, 'liso', 0x23408f);
  aviso('frente', 2.88, 4.72, 2.53, 3.17, -0.02, 'PELUQUERÍA', { fondo: 0x23408f, tinta: 0xffffff });
  caja(4.95, 7.0, 2.3, 3.2, 0.0, 1.2, 'liso', 0xd9b530);
  aviso('frente', 4.98, 6.97, 2.33, 3.17, -0.02, 'DUPLICADO DE LLAVES', { fondo: 0x2a2418, tinta: 0xf0c93a });
  caja(7.2, 11.0, 2.4, 3.2, 0.0, 1.5, 'liso', 0xb3202c);
  aviso('frente', 7.24, 10.96, 2.43, 3.17, -0.02, 'Droguería', { fondo: 0xb3202c, tinta: 0xffffff });
}
