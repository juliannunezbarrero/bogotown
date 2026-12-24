export const medidas = { ancho: 19.6, fondo: 14.9, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x929eaa, JUNTA = 0x75818d, ZOC = 0x646a70, LAM = 0xc3c6c3, LAMCL = 0xdfe3df;
  const LAMOS = 0x9ba09f, GRIS = 0xa9aeb0, OSC = 0x4d5357, VID = 0x40505c, BLANCO = 0xe6e8e8, ROJO = 0xc4342e;
  const X0 = 0.75, X1 = 19.4, ZB = 14.8, ZV = 2.6, YS = 4.0, RISE = 3.15;
  const XC = 11, YL = 3.6, YR = 2.3;
  const zf = x => 1.7 * (19.6 - x) / 18.9 + 0.02;
  // strip on the oblique main facade
  const ob = (a, b, y0, y1, off, mat, col) => cuad(
    [a, y0, zf(a) - off], [b, y0, zf(b) - off], [b, y1, zf(b) - off], [a, y1, zf(a) - off], mat, col);

  // ---------- main hall ----------
  caja(X0, X1, 0, YS, ZV, ZB, 'liso', MURO);
  // slightly oblique left party wall
  cuad([X0, 0, 1.72], [0.05, 0, ZB], [0.05, YS, ZB], [X0, YS, 1.72], 'concreto', 0xa3a7a8);
  cuad([0.05, 0, ZB], [X0, 0, ZB], [X0, YS, ZB], [0.05, YS, ZB], 'concreto', 0xa3a7a8);
  cuad([X0, YS, 1.72], [0.05, YS, ZB], [X0, YS, ZB], [X0, YS, ZV], 'metal', LAMOS);

  // ---------- front left: panelled low block ----------
  ob(X0, XC, 0, YL, 0, 'liso', MURO);
  cuad([X0, YL, zf(X0)], [XC, YL, zf(XC)], [XC, YL, ZV], [X0, YL, ZV], 'metal', LAMOS);
  cuad([X0, YL, zf(X0)], [X0, YS, zf(X0)], [X0, YS, ZV], [X0, YL, ZV], 'concreto', 0xa3a7a8);
  cuad([XC, 0, zf(XC)], [XC, 0, ZV], [XC, YL, ZV], [XC, YL, zf(XC)], 'liso', MURO);
  ob(X0, XC, YL - 0.2, YL + 0.04, 0.05, 'metal', 0xb9c0c5);
  for (let i = 1; i < 9; i++) {
    const x = X0 + i * (XC - X0) / 9;
    ob(x - 0.025, x + 0.025, 0.3, YL - 0.2, 0.012, 'liso', JUNTA);
  }
  ob(X0, XC, 2.88, 2.93, 0.014, 'liso', JUNTA);

  // ---------- front right: wall with curved sheet-metal lean-to ----------
  ob(XC, X1, 0, YR, 0, 'liso', GRIS);
  const M = 7, perf = (x, t) => {
    const a = t * Math.PI / 2, z0 = zf(x);
    return [x, YR + (YS - 0.05 - YR) * Math.sin(a), ZV - (ZV - z0) * Math.cos(a)];
  };
  const nb = 7;
  for (let j = 0; j < nb; j++) {
    const a = XC + j * (X1 - XC) / nb, b = XC + (j + 1) * (X1 - XC) / nb;
    for (let i = 0; i < M; i++) {
      cuad(perf(a, i / M), perf(b, i / M), perf(b, (i + 1) / M), perf(a, (i + 1) / M), 'metal', j % 2 ? 0xaeb2b2 : 0xb6baba);
    }
  }
  for (const x of [XC, X1]) {
    cuad([x, 0, zf(x)], [x, 0, ZV], [x, YR, ZV], [x, YR, zf(x)], 'liso', GRIS);
    for (let i = 0; i < M; i++) {
      const p = perf(x, i / M), q = perf(x, (i + 1) / M);
      cuad(p, q, [x, q[1], ZV], [x, p[1], ZV], 'metal', GRIS);
    }
  }
  ob(XC, X1, YR - 0.12, YR + 0.03, 0.04, 'metal', 0x858b8e);

  // plinth
  ob(X0, X1, 0, 0.3, 0.025, 'concreto', ZOC);

  // ---------- openings on the main facade ----------
  const vent = (a, b, y0, y1, nx, ny) => {
    const p = zf(b) - 0.02;
    caja(a - 0.06, b + 0.06, y0 - 0.06, y1 + 0.06, p, zf(a) + 0.15, 'liso', BLANCO);
    ventana('frente', a, b, y0, y1, p, { vidrio: VID, marco: BLANCO, nx, ny });
  };
  vent(2.2, 3.9, 1.1, 2.6, 2, 1);
  vent(4.1, 5.8, 1.1, 2.6, 2, 1);
  ob(2.14, 5.86, 2.68, 2.86, 0.05, 'liso', ROJO);
  vent(6.8, 7.8, 0.08, 2.4, 1, 2);
  vent(8.7, 10.3, 1.1, 2.6, 2, 1);
  // roller door
  ob(11.9, 15.1, 0, 2.12, 0.03, 'metal', 0x7f868a);
  for (let i = 1; i < 10; i++) ob(11.95, 15.05, i * 0.21, i * 0.21 + 0.03, 0.04, 'metal', 0x666d71);
  ob(11.78, 11.9, 0, 2.15, 0.06, 'metal', OSC);
  ob(15.1, 15.22, 0, 2.15, 0.06, 'metal', OSC);
  vent(15.8, 17.2, 0.95, 2.0, 2, 1);
  vent(17.5, 18.9, 0.95, 2.0, 2, 1);

  // ---------- barrel vault, ridge parallel to the street ----------
  const N = 20, ZC = (ZV + ZB) / 2, RZ = (ZB - ZV) / 2;
  const arco = (i, d) => {
    const a = Math.PI * i / N;
    return [YS + (RISE + d) * Math.sin(a), ZC - (RZ + d) * Math.cos(a)];
  };
  const banda = (xa, xb, d, mat, col) => {
    for (let i = 0; i < N; i++) {
      const p = arco(i, d), q = arco(i + 1, d);
      cuad([xa, p[0], p[1]], [xb, p[0], p[1]], [xb, q[0], q[1]], [xa, q[0], q[1]], mat, col);
    }
  };
  const XE = 19.48, B = 6, w = (XE - X0) / B;
  for (let j = 0; j < B; j++) {
    const a = X0 + j * w;
    banda(a, a + w - 0.65, 0, 'metal', j % 2 ? LAM : 0xcacdca);
    banda(a + w - 0.65, a + w, 0, 'liso', LAMCL);          // translucent strip
    banda(a + w - 0.7, a + w - 0.63, 0.03, 'metal', LAMOS); // sheet joints
    banda(a + w * 0.42, a + w * 0.42 + 0.05, 0.03, 'metal', LAMOS);
  }
  // end walls: left blank, right recessed behind the arch rim
  const XR = 18.95;
  for (let i = 0; i < N; i++) {
    const p = arco(i, 0), q = arco(i + 1, 0);
    cuad([X0, YS, p[1]], [X0, YS, q[1]], [X0, q[0], q[1]], [X0, p[0], p[1]], 'metal', GRIS);
    cuad([XR, YS, p[1]], [XR, YS, q[1]], [XR, q[0], q[1]], [XR, p[0], p[1]], 'metal', 0x8b857d);
    const r = arco(i, -0.32), s = arco(i + 1, -0.32);
    const ry = Math.max(YS, r[0]), sy = Math.max(YS, s[0]);
    cuad([XE, p[0], p[1]], [XE, q[0], q[1]], [XE, sy, s[1]], [XE, ry, r[1]], 'metal', 0x777e81);
    cuad([XE, ry, r[1]], [XE, sy, s[1]], [XR, sy, s[1]], [XR, ry, r[1]], 'metal', 0x626a6e);
  }
  // lattice in the arched end
  for (let k = 1; k < 10; k++) {
    const z = ZV + k * (ZB - ZV) / 10, u = (z - ZC) / RZ;
    const h = YS + (RISE - 0.1) * Math.sqrt(1 - u * u);
    caja(XR - 0.02, XR + 0.12, YS, h, z - 0.05, z + 0.05, 'metal', 0xc9ccca);
  }
  const u5 = RZ * Math.sqrt(1 - Math.pow(1.5 / RISE, 2)) - 0.1;
  caja(XR - 0.02, XR + 0.14, 5.45, 5.55, ZC - u5, ZC + u5, 'metal', 0xc9ccca);
  caja(XR - 0.05, X1 + 0.06, YS - 0.18, YS + 0.05, ZV, ZB, 'metal', 0x777e81);

  // eaves gutters
  caja(X0, X1, YS - 0.12, YS + 0.08, ZV - 0.14, ZV + 0.08, 'metal', 0x858c8f);
  caja(X0, X1, YS - 0.14, YS + 0.06, ZB - 0.05, ZB + 0.08, 'metal', 0x858c8f);

  // ---------- right side: vehicle gate and windows ----------
  pano('der', 5.6, 10.4, 0, 3.5, X1 + 0.02, 'metal', 0x737b80);
  for (let i = 1; i < 12; i++) pano('der', 5.65, 10.35, i * 0.29, i * 0.29 + 0.035, X1 + 0.03, 'metal', 0x596166);
  caja(X1 - 0.05, X1 + 0.07, 0, 3.6, 5.45, 5.6, 'metal', OSC);
  caja(X1 - 0.05, X1 + 0.07, 0, 3.6, 10.4, 10.55, 'metal', OSC);
  caja(X1 - 0.05, X1 + 0.07, 3.5, 3.62, 5.45, 10.55, 'metal', OSC);
  ventana('der', 3.2, 4.9, 1.4, 2.7, X1, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('der', 11.4, 13.6, 1.4, 2.7, X1, { vidrio: VID, marco: BLANCO, nx: 3 });

  // ---------- back: panelled wall with high windows ----------
  for (let i = 1; i < 12; i++) {
    const x = X0 + i * (X1 - X0) / 12;
    pano('fondo', x - 0.025, x + 0.025, 0.3, YS - 0.15, ZB + 0.012, 'liso', JUNTA);
  }
  pano('fondo', X0, X1, 0, 0.3, ZB + 0.02, 'concreto', ZOC);
  rejilla(1.5, 18.7, 2.4, 3.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: 0xb9c0c5, nx: 3 });
  }, { margenX: 0.6, margenY: 0.05 });
}
