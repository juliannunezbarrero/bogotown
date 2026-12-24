export const medidas = { ancho: 29.9, fondo: 34.8, alto: 12.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5e0, BLANCO2 = 0xd3d3ce, ROJO = 0xd9482b, NEGRO = 0x26282a;
  const MARCO = 0x34373a, BEIGE = 0xb79f72, GRIS = 0x65686b, VERDE = 0xa9c4bd;
  const VID = 0x6f7f82, OSC = 0x3b4344, CUB = 0x8d8c87;

  // Oval PANAMERICANA logo on a front-facing plane
  function logo(xc, w, y0, y1, z){
    const pill = (ww, a, b, p, col) => {
      const n = 10, r = (b - a) / 2, yc = (a + b) / 2;
      for (let i = 0; i < n; i++){
        const ya = a + (b - a) * i / n, yb = a + (b - a) * (i + 1) / n;
        const d = (ya + yb) / 2 - yc;
        const h = ww / 2 - r + Math.sqrt(Math.max(0, r * r - d * d));
        pano('frente', xc - h, xc + h, ya, yb, p, 'liso', col);
      }
    };
    pill(w, y0, y1, z - 0.02, NEGRO);
    pill(w - 0.12, y0 + 0.06, y1 - 0.06, z - 0.035, 0xe9e8e4);
    const m = (y1 - y0) * 0.42;
    aviso('frente', xc - w / 2 + m, xc + w / 2 - m, y0 + 0.1, y1 - 0.1, z - 0.05, 'PANAMERICANA', {fondo: 0xe9e8e4, tinta: 0x151515});
  }

  // ===================== LEFT WHITE BUILDING (x 0..12) =====================
  caja(0, 12, 0, 7, 1.4, 34.6, 'liso', BLANCO);
  techo(0.2, 11.9, 1.8, 34.4, 7.02, 'concreto', CUB);
  caja(0, 12, 5.7, 7.35, 0.6, 1.7, 'liso', BLANCO);
  caja(0, 0.2, 7, 7.35, 1.7, 34.6, 'liso', BLANCO);
  caja(0.2, 12, 7, 7.35, 34.4, 34.6, 'liso', BLANCO);
  caja(0, 0.35, 0, 5.7, 0.6, 1.4, 'liso', BLANCO);
  // splayed right-hand end of the upper opening
  cuad([11.2, 5.7, 0.6], [12, 5.7, 0.6], [12, 3.9, 0.6], [11.75, 3.9, 0.6], 'liso', BLANCO);
  cuad([11.2, 5.7, 0.6], [11.0, 5.7, 1.4], [11.45, 3.9, 1.4], [11.75, 3.9, 0.6], 'liso', BLANCO2);
  // upper window strip
  for (let i = 0; i < 6; i++){
    const w = (11.4 - 0.35) / 6;
    ventana('frente', 0.35 + i * w, 0.35 + (i + 1) * w, 3.9, 5.7, 1.4, {vidrio: 0x4b5250, marco: MARCO, grosor: 0.06, ny: 1});
  }
  caja(0.35, 11.4, 5.4, 5.46, 1.3, 1.4, 'metal', MARCO);
  // red fascia
  caja(0.2, 11.95, 3.0, 3.9, 0.45, 1.4, 'liso', ROJO);
  logo(5.75, 4.3, 3.13, 3.77, 0.45);
  // ground-floor display windows
  caja(0.35, 11.7, 0, 0.14, 1.15, 1.4, 'concreto', 0x8f8c86);
  caja(0.35, 11.7, 2.78, 3.0, 1.2, 1.4, 'liso', 0xc3cbc7);
  for (let i = 0; i < 8; i++){
    const w = (11.7 - 0.35) / 8, a = 0.35 + i * w;
    ventana('frente', a, a + w, 0.14, 2.78, 1.4, {vidrio: i === 0 ? VERDE : 0x4e5c5b, marco: 0xb7c0bd, grosor: 0.07, nx: i === 0 ? 1 : 2});
  }
  caja(11.7, 12, 0, 3.0, 0.6, 1.4, 'liso', BLANCO);

  // rooftop volumes
  caja(0.2, 5.6, 7, 9.2, 4, 11, 'liso', BLANCO);
  caja(0.1, 5.8, 9.2, 9.34, 3.7, 11.1, 'liso', 0xcfcabd);
  for (let i = 0; i < 19; i++) caja(0.15 + i * 0.3, 0.3 + i * 0.3, 9.06, 9.2, 3.75, 4, 'liso', 0xbfb9aa);
  for (let k = 0; k < 2; k++){
    const a = 1.9 + k * 1.05;
    caja(a, a + 0.95, 7.55, 8.8, 3.95, 4, 'liso', 0x8c8b86);
    for (let i = 0; i < 9; i++) caja(a + 0.06, a + 0.89, 7.62 + i * 0.13, 7.69 + i * 0.13, 3.88, 3.95, 'liso', 0xdad8d1);
  }
  pano('frente', 4.5, 4.8, 8.0, 8.35, 3.98, 'liso', 0xd8b13a);
  caja(5.6, 12, 7, 8.7, 7, 15, 'liso', BLANCO2);
  techo(5.7, 11.9, 7.1, 14.9, 8.72, 'concreto', CUB);
  caja(3, 6, 7, 7.5, 19, 24, 'liso', BLANCO2);
  techo(3.1, 5.9, 19.1, 23.9, 7.53, 'vidrio', 0x9fb4b8);

  // ===================== CENTRAL ARCHED BAY (x 12..17.2) =====================
  caja(12, 17.2, 0, 3.0, 1.6, 34.6, 'liso', BLANCO);
  caja(12, 17.2, 3.0, 8.0, 0.6, 34.6, 'liso', BLANCO);
  techo(12.1, 17.1, 12, 34.5, 8.02, 'concreto', CUB);
  caja(12, 12.55, 3.9, 8.0, 0.2, 0.6, 'liso', BLANCO);
  caja(16.65, 17.2, 3.9, 8.0, 0.2, 0.6, 'liso', BLANCO);
  caja(12, 12.4, 0, 3.0, 0.2, 1.6, 'liso', BLANCO);
  caja(16.7, 17.2, 0, 3.0, 0.2, 1.6, 'liso', BLANCO);
  caja(12, 17.2, 3.0, 3.95, 0.1, 0.6, 'liso', BLANCO);
  caja(11.95, 17.2, 3.95, 4.1, -0.1, 0.6, 'liso', BLANCO2);
  // tall frosted glazing
  const gx = [12.55, 13.4, 15.55, 16.65], gy = [4.1, 5.45, 6.75, 8.0];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
    ventana('frente', gx[i], gx[i + 1], gy[j], gy[j + 1], 0.58, {vidrio: VERDE, marco: 0x4f5f5e, grosor: 0.035, saliente: 0.04});
  // arch and barrel roof
  const N = 14, cx = 14.6;
  const inn = (t) => [cx - 2.05 * Math.cos(t), 8.0 + 1.15 * Math.sin(t)];
  const out = (t) => [cx - 2.6 * Math.cos(t), 8.0 + 1.6 * Math.sin(t)];
  for (let i = 0; i < N; i++){
    const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
    const a = inn(t0), b = inn(t1), c = out(t0), d = out(t1);
    cuad([a[0], a[1], 0.2], [b[0], b[1], 0.2], [d[0], d[1], 0.2], [c[0], c[1], 0.2], 'liso', BLANCO);
    cuad([a[0], a[1], 0.2], [b[0], b[1], 0.2], [b[0], b[1], 0.6], [a[0], a[1], 0.6], 'liso', BLANCO2);
    cuad([c[0], c[1], 0.2], [d[0], d[1], 0.2], [d[0], d[1], 12], [c[0], c[1], 12], 'liso', BLANCO2);
    // glass tympanum and rear closure, as fans using a midpoint
    const m = (a[0] + b[0]) / 2, m2 = (c[0] + d[0]) / 2;
    cuad([cx, 8.0, 0.56], [a[0], a[1], 0.56], [m, (a[1] + b[1]) / 2, 0.56], [b[0], b[1], 0.56], 'vidrio', 0x80979a);
    cuad([cx, 8.0, 12], [c[0], c[1], 12], [m2, (c[1] + d[1]) / 2, 12], [d[0], d[1], 12], 'liso', BLANCO2);
  }
  for (const x of [13.4, 15.55]){
    const u = (x - cx) / 2.05;
    pano('frente', x - 0.035, x + 0.035, 8.0, 8.0 + 1.15 * Math.sqrt(1 - u * u), 0.53, 'metal', 0x4f5f5e);
  }
  // sign and entrance
  caja(12.35, 16.95, 3.1, 3.78, 0.0, 0.1, 'liso', ROJO);
  logo(14.65, 3.3, 3.19, 3.69, 0.0);
  caja(12.4, 14.0, 0, 3.0, 0.6, 1.6, 'liso', 0xb58d45);
  pano('frente', 12.48, 13.92, 0.2, 2.8, 0.58, 'liso', 0xc9a65a);
  const libros = [0x35617a, 0xd8d2c0, 0xa8402f, 0x587a4c, 0xe0b83c, 0x4c4a62];
  rejilla(12.55, 13.85, 0.3, 2.7, 5, 6, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.56, 'liso', libros[(i * 2 + j * 5 + i * j) % 6]);
  }, {margenX: 0.04, margenY: 0.06});
  ventana('frente', 14.25, 15.5, 0, 2.55, 1.6, {vidrio: 0x2d3334, marco: MARCO, nx: 2});
  ventana('frente', 15.5, 16.7, 0, 2.55, 1.6, {vidrio: 0x38474b, marco: MARCO, nx: 2});
  caja(14.0, 14.25, 0, 2.55, 0.65, 1.6, 'liso', 0x2787ad);
  caja(14.0, 16.7, 2.55, 3.0, 0.5, 1.6, 'liso', 0xd14848);
  aviso('frente', 14.1, 16.6, 2.6, 2.96, 0.47, 'Punto Modo Cole!', {fondo: 0xd14848, tinta: 0xffffff});

  // ===================== RIGHT GLAZED BUILDING (x 17.2..29.3) =====================
  const X0 = 17.2, X1 = 29.3, W = X1 - X0, ZF = 0.3, ZB = 23.9, YT = 8.6, YC = 10.4, ZC = 2.7, XC = 27.06;
  caja(X0, 28.3, 0, 3.0, 1.0, ZB, 'concreto', 0xb9b3a6);
  caja(28.3, X1, 0, 3.0, 8, ZB, 'concreto', 0xc9c6bd);
  caja(X0, X1, 3.0, YT, ZF, ZB, 'liso', 0xa99a7d);
  caja(X0, XC, YT, YC, ZC, ZB, 'liso', 0x8e9290);
  techo(X0 + 0.1, XC - 0.1, ZC + 0.1, ZB - 0.1, YC + 0.02, 'concreto', CUB);
  techo(XC, X1, 12, ZB, YT + 0.02, 'concreto', CUB);
  // dark box above
  caja(X0, 26.9, YC, 12.35, 3.1, 14, 'metal', GRIS);
  caja(X0, 27.0, 12.35, 12.5, 3.0, 14.1, 'metal', 0x4b4e51);
  caja(20, 23, YC, 11.3, 17, 20, 'metal', 0x9a9d9d);

  // wraparound red fascia
  caja(17.1, 29.8, 3.0, 3.85, -0.5, ZF, 'liso', ROJO);
  caja(X1, 29.8, 3.0, 3.85, ZF, 8, 'liso', ROJO);
  caja(17.1, 29.8, 3.85, 3.95, -0.53, ZF, 'metal', 0x55504c);
  caja(X1, 29.8, 3.85, 3.95, ZF, 8, 'metal', 0x55504c);
  logo(23.2, 4.7, 3.1, 3.76, -0.5);

  // shopfront
  caja(X0, 28.36, 0, 0.28, 0.85, 1.0, 'concreto', 0xa39a8c);
  caja(28.3, 28.45, 0, 0.28, 0.85, 8, 'concreto', 0xa39a8c);
  ventana('frente', X0, 18.4, 0.28, 3.0, 1.0, {vidrio: VERDE, marco: 0xb7c0bd});
  const sx = [18.4, 20.35, 22.2, 24.0, 26.1, 28.3];
  for (let i = 0; i < 5; i++)
    ventana('frente', sx[i], sx[i + 1], 0.28, 3.0, 1.0, {vidrio: i === 2 ? OSC : 0x4d5a5b, marco: MARCO, grosor: 0.05, nx: i === 2 ? 2 : 1});
  aviso('frente', 18.55, 20.25, 1.75, 2.1, 0.92, 'TOP Los más vendidos', {fondo: 0xe8c528, tinta: 0x1c1c1c});
  for (let i = 0; i < 4; i++)
    ventana('der', 1.0 + i * 1.75, 2.75 + i * 1.75, 0.28, 3.0, 28.3, {vidrio: 0x5d6b6c, marco: MARCO, grosor: 0.05});
  caja(28.95, 29.2, 0, 3.0, 0.55, 0.8, 'liso', BLANCO);
  caja(28.95, 29.2, 0, 3.0, 5.0, 5.25, 'liso', BLANCO);

  // front rhythm: narrow ladder, 3 panels, ladder, 2 panels, ladder, corner panel
  const f = (r) => X0 + r * W;
  const escalera = (cara, a, b, p) => {
    ventana(cara, a, b, 3.95, 6.4, p, {vidrio: 0x565550, marco: MARCO, grosor: 0.1, saliente: 0.12, ny: 3});
    ventana(cara, a, b, 6.4, YT, p, {vidrio: 0x626e70, marco: MARCO, grosor: 0.1, saliente: 0.12, ny: 2});
  };
  const panel = (cara, a, b, p, madera) => {
    ventana(cara, a, b, 6.4, YT, p, {vidrio: VID, marco: MARCO, grosor: 0.05});
    if (cara === 'frente'){
      pano(cara, a + 0.05, b - 0.05, 4.0, 6.35, p - 0.03, 'liso', BEIGE);
      caja(a - 0.025, a + 0.025, 3.95, 6.4, p - 0.06, p, 'metal', MARCO);
      if (madera) pano(cara, a + 0.06, b - 0.06, 6.46, 6.95, p - 0.045, 'vidrio', 0x80614b);
    } else {
      pano(cara, a + 0.05, b - 0.05, 4.0, 6.35, p + 0.03, 'liso', BEIGE);
      caja(p, p + 0.06, 3.95, 6.4, a - 0.025, a + 0.025, 'metal', MARCO);
    }
  };
  escalera('frente', f(0), f(0.06), ZF);
  for (let i = 0; i < 3; i++) panel('frente', f(0.06 + i * 0.365 / 3), f(0.06 + (i + 1) * 0.365 / 3), ZF, true);
  escalera('frente', f(0.425), f(0.49), ZF);
  for (let i = 0; i < 2; i++) panel('frente', f(0.49 + i * 0.1275), f(0.49 + (i + 1) * 0.1275), ZF, true);
  escalera('frente', f(0.745), XC, ZF);
  panel('frente', XC, X1, ZF, false);
  caja(X0, X1, 6.35, 6.45, ZF - 0.1, ZF, 'metal', MARCO);
  caja(X0, X1, YT - 0.05, YT + 0.05, ZF - 0.1, ZF + 0.05, 'metal', MARCO);
  caja(X1 - 0.05, X1 + 0.07, 3.95, YT, ZF - 0.07, ZF + 0.05, 'metal', MARCO);

  // right side: same glazed system for the first 12 m
  panel('der', ZF, 2.7, X1);
  escalera('der', 2.7, 3.5, X1);
  for (let i = 0; i < 3; i++) panel('der', 3.5 + i * 1.55, 5.05 + i * 1.55, X1);
  escalera('der', 8.15, 8.95, X1);
  for (let i = 0; i < 2; i++) panel('der', 8.95 + i * 1.525, 10.475 + i * 1.525, X1);
  caja(X1, X1 + 0.1, 6.35, 6.45, ZF, 12, 'metal', MARCO);
  caja(X1 - 0.05, X1 + 0.1, YT - 0.05, YT + 0.05, ZF, 12, 'metal', MARCO);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++)
    ventana('der', 13.2 + i * 2.6, 15.0 + i * 2.6, 4.4 + j * 2.2, 5.8 + j * 2.2, X1, {vidrio: VID, marco: MARCO, nx: 2});

  // sloped glass crown, hipped at the right corner
  const CIELO = 0xb4c3c2;
  inclinado(X0, XC, YT, ZF, YC, ZC, 'vidrio', CIELO);
  cuad([XC, YT, ZF], [X1, YT, ZF], [(X1 + XC) / 2, (YT + YC) / 2, (ZF + ZC) / 2], [XC, YC, ZC], 'vidrio', CIELO);
  cuad([X1, YT, ZF], [X1, YT, ZC], [XC, YC, ZC], [(X1 + XC) / 2, (YT + YC) / 2, (ZF + ZC) / 2], 'vidrio', CIELO);
  cuad([X1, YT, ZC], [X1, YT, 12], [XC, YC, 12], [XC, YC, ZC], 'vidrio', CIELO);
  cuad([X1, YT, 12], [XC, YT, 12], [XC, YC, 12], [(X1 + XC) / 2, (YT + YC) / 2, 12], 'liso', 0x8e9290);
  cuad([X0, YT, ZF], [X0, YT, ZC], [X0, YC, ZC], [X0, (YT + YC) / 2, (ZF + ZC) / 2], 'liso', GRIS);
  const barra = (x, xt, g) => cuad([x - g, YT + 0.03, ZF - 0.03], [x + g, YT + 0.03, ZF - 0.03], [xt + g, YC + 0.03, ZC - 0.03], [xt - g, YC + 0.03, ZC - 0.03], 'metal', MARCO);
  for (const r of [0.06, 0.425, 0.49, 0.745]) barra(f(r), f(r), 0.06);
  for (const r of [0.06 + 0.365 / 3, 0.06 + 0.73 / 3, 0.6175]) barra(f(r), f(r), 0.03);
  barra(X0 + 0.06, X0 + 0.06, 0.06);
  barra(XC, XC, 0.06);
  barra(X1 - 0.02, XC, 0.07);
  for (const z of [2.7, 3.5, 5.05, 6.6, 8.15, 8.95, 10.475, 11.95])
    cuad([X1 + 0.03, YT + 0.03, z - 0.04], [X1 + 0.03, YT + 0.03, z + 0.04], [XC + 0.03, YC + 0.03, z + 0.04], [XC + 0.03, YC + 0.03, z - 0.04], 'metal', MARCO);
  caja(X0, XC + 0.08, YC - 0.05, YC + 0.08, ZC - 0.08, ZC + 0.08, 'metal', MARCO);
  caja(XC - 0.08, XC + 0.08, YC - 0.05, YC + 0.08, ZC, 12, 'metal', MARCO);

  // ===================== REAR FACADES =====================
  for (let j = 0; j < 2; j++){
    for (let i = 0; i < 5; i++)
      ventana('fondo', 1.2 + i * 3.2, 3.2 + i * 3.2, 1.2 + j * 3.1, 2.6 + j * 3.1, 34.6, {vidrio: VID, marco: MARCO, nx: 2});
    for (let i = 0; i < 4; i++)
      ventana('fondo', 18.2 + i * 2.8, 20.0 + i * 2.8, 4.3 + j * 2.2, 5.7 + j * 2.2, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }
  caja(22, 24.4, 0, 2.6, ZB, ZB + 0.06, 'metal', 0x7c7f80);
}
