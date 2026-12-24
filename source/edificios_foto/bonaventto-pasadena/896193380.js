export const medidas = { ancho: 9.0, fondo: 18.4, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xd9dadc, N = 0x211f21, REJA = 0x1b1a1c, MARRON = 0x3f2a25;
  const LONA = 0x83796f, LONA2 = 0x9a9186, VID = 0x7f8b92, MARCO = 0xe4e5e6;
  const X0 = 0.12, XM = 3.58, X1 = 8.94, ZA = 4.2, ZB = 5.0, ZR = 15.45, ZL = 18.3, YR = 5.72, F = 0.15;

  // ---------- floor of the front yard ----------
  caja(X0, X1, 0, F, 0.24, ZB, 'concreto', 0xb3a591);
  for (const x of [0.75, 2.3, 3.9, 5.6, 7.4]) techo(x, x + 0.35, 0.4, ZA - 0.02, F + 0.012, 'liso', 0x94503f);
  techo(X0 + 0.1, X1 - 0.1, 2.1, 2.4, F + 0.018, 'liso', 0x94503f);

  // ---------- main volumes ----------
  caja(X0, XM, 0, YR, ZA, ZB, 'liso', W);
  caja(X0, X1, 0, YR, ZB, ZR, 'liso', W);
  caja(X0, 4.86, 0, YR, ZR, ZL, 'liso', W);
  // projecting right party wall
  caja(8.72, X1, 0, 6.12, ZA, ZB + 0.3, 'liso', W);

  // roof surfaces
  techo(X0 + 0.1, XM - 0.1, ZA + 0.1, ZB, YR + 0.012, 'concreto', 0x8d8a86);
  techo(X0 + 0.1, X1 - 0.1, ZB, ZR - 0.1, YR + 0.012, 'concreto', 0x8d8a86);
  techo(X0 + 0.1, 4.76, ZR - 0.1, ZL - 0.1, YR + 0.012, 'concreto', 0x8d8a86);

  // parapets
  caja(X0, XM, YR, 5.98, ZA, ZA + 0.18, 'liso', W);
  caja(XM - 0.18, XM, YR, 6.16, ZA - 0.04, 7.2, 'liso', W);
  caja(XM, 8.72, YR, 5.98, ZB, ZB + 0.18, 'liso', W);
  caja(X0, X0 + 0.16, YR, 6.0, ZA, ZL, 'liso', W2);
  caja(X1 - 0.16, X1, YR, 6.0, ZB + 0.3, ZR, 'liso', W2);
  caja(4.86, X1, YR, 5.95, ZR - 0.16, ZR, 'liso', W2);
  caja(4.7, 4.86, YR, 5.95, ZR - 0.16, ZL, 'liso', W2);
  caja(X0, 4.86, YR, 5.95, ZL - 0.16, ZL, 'liso', W2);

  // black cornices
  caja(X0, XM - 0.18, 5.7, 6.03, ZA - 0.2, ZA + 0.2, 'liso', N);
  caja(XM, 8.72, 5.72, 6.03, ZB - 0.14, ZB + 0.2, 'liso', N);

  // ---------- upper windows, white grid frames ----------
  function ventanal(a0, a1, y0, y1, z, n) {
    const yt = y0 + (y1 - y0) * 0.66;
    ventana('frente', a0, a1, y0, y1, z, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: n, ny: 1});
    caja(a0, a1, yt - 0.02, yt + 0.02, z - 0.05, z, 'metal', MARCO);
    caja(a0 - 0.12, a1 + 0.12, y0 - 0.13, y0 - 0.01, z - 0.14, z, 'liso', N);
  }
  ventanal(0.45, 3.3, 4.4, 5.5, ZA, 7);
  caja(1.03, 1.08, 4.4, 5.5, ZA - 0.08, ZA, 'metal', MARCO);
  caja(2.66, 2.71, 4.4, 5.5, ZA - 0.08, ZA, 'metal', MARCO);
  ventanal(5.76, 8.48, 4.3, 5.48, ZB, 7);

  // conduits on the facade
  caja(1.66, 1.69, 3.6, 5.7, ZA - 0.03, ZA, 'metal', 0xb5b6b8);
  caja(3.44, 3.47, 3.6, 5.7, ZA - 0.03, ZA, 'metal', 0xb5b6b8);

  // ---------- ground floor ----------
  // brown garage door
  caja(0.5, 3.1, F, 2.62, ZA - 0.05, ZA, 'liso', MARRON);
  for (let i = 0; i <= 16; i++) {
    const x = 0.5 + i * 0.16;
    caja(x, x + 0.04, F, 2.62, ZA - 0.08, ZA - 0.05, 'liso', 0x2f1f1c);
  }
  caja(0.5, 3.1, 2.56, 2.66, ZA - 0.1, ZA, 'metal', N);
  caja(0.5, 3.1, F, 0.48, ZA - 0.09, ZA, 'liso', N);
  caja(1.78, 1.84, F, 2.6, ZA - 0.1, ZA, 'metal', N);
  // intercom / meter boxes
  caja(0.2, 0.4, 1.4, 1.85, ZA - 0.07, ZA, 'metal', 0x8f9294);
  caja(3.72, 4.2, 1.75, 2.35, ZB - 0.12, ZB, 'metal', 0x4a4c4d);
  caja(4.3, 4.62, 0.75, 1.1, ZB - 0.18, ZB, 'metal', 0x3a3b3d);

  // white entrance door
  caja(4.8, 5.6, F, 2.55, ZB - 0.05, ZB, 'liso', 0xcfd0d0);
  caja(4.87, 5.53, F, 2.48, ZB - 0.08, ZB - 0.05, 'liso', 0xf0f0ef);
  rejilla(4.93, 5.47, 0.3, 2.38, 2, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, ZB - 0.086, 'liso', 0xdedfdf);
  }, {margenX: 0.04, margenY: 0.05});
  caja(5.42, 5.47, 1.15, 1.27, ZB - 0.13, ZB - 0.08, 'metal', 0x6b6b6b);

  // glazed grid door and window beside it
  ventana('frente', 5.87, 6.82, 0.95, 2.55, ZB, {vidrio: VID, marco: MARCO, grosor: 0.07, nx: 3, ny: 4});
  caja(5.87, 6.82, F, 0.95, ZB - 0.05, ZB, 'liso', 0xdedfdf);
  ventana('frente', 7.0, 8.35, 0.95, 2.55, ZB, {vidrio: VID, marco: MARCO, grosor: 0.07, nx: 4, ny: 4});

  // ---------- front fence ----------
  const ZF = 0.26, H = 2.8;
  const barra = (a, b, y0, y1) => caja(a, b, y0, y1, ZF, ZF + 0.06, 'metal', REJA);
  const postes = [[X0, 0.24], [2.05, 2.15], [3.1, 3.2], [4.14, 4.28], [8.74, X1]];
  for (const [a, b] of postes) caja(a, b, 0, H, ZF - 0.02, ZF + 0.12, 'metal', REJA);
  caja(X0, X1, H - 0.14, H, ZF - 0.02, ZF + 0.1, 'metal', REJA);
  barra(X0, X1, 0.12, 0.2);
  barra(X0, X1, 0.36, 0.41);
  barra(X0, X1, 1.5, 1.54);
  for (let k = 0; k < postes.length - 1; k++) {
    const a = postes[k][1], b = postes[k + 1][0], n = Math.round((b - a) / 0.14);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.012, x + 0.012, 0.16, H - 0.1, ZF + 0.015, ZF + 0.04, 'metal', REJA);
    }
  }
  // pedestrian gate frame and lock
  barra(2.15, 2.21, 0.16, 2.6);
  barra(3.04, 3.1, 0.16, 2.6);
  barra(2.15, 3.1, 2.52, 2.6);
  caja(2.15, 2.32, 1.3, 1.52, ZF - 0.01, ZF + 0.08, 'metal', 0x2b2a2c);
  // vehicle gate intermediate uprights
  barra(5.68, 5.73, 0.16, H - 0.1);
  barra(7.2, 7.25, 0.16, H - 0.1);

  // side fences on low white walls
  for (const x of [X0, X1 - 0.1]) {
    caja(x, x + 0.1, 0, 0.5, 0.38, ZA, 'liso', 0xcfcdc8);
    caja(x + 0.02, x + 0.08, H - 0.1, H, 0.38, ZA, 'metal', REJA);
    caja(x + 0.02, x + 0.08, 1.5, 1.55, 0.38, ZA, 'metal', REJA);
    for (let i = 1; i < 25; i++) {
      const z = 0.38 + i * (ZA - 0.38) / 25;
      caja(x + 0.035, x + 0.065, 0.5, H - 0.05, z - 0.014, z + 0.014, 'metal', REJA);
    }
  }

  // address sign
  caja(1.55, 2.4, 2.64, 2.8, ZF - 0.04, ZF, 'metal', N);
  aviso('frente', 1.56, 2.39, 2.65, 2.79, ZF - 0.045, 'CRA 49 No 104 - A 54', {fondo: 0x1c1b1d, tinta: 0xf2f2f2});

  // ---------- canopies ----------
  const ZT = 0.24;
  // right canopy, lower, following the step of the facade
  const yr = z => 2.84 + (z - ZT) * 0.72 / (ZB - ZT);
  cuad([2.35, yr(ZT), ZT], [XM, yr(ZT), ZT], [XM, yr(ZA), ZA], [2.35, yr(ZA), ZA], 'liso', LONA);
  cuad([XM, yr(ZT), ZT], [X1, yr(ZT), ZT], [X1, yr(ZB), ZB], [XM, yr(ZB), ZB], 'liso', LONA);
  caja(2.35, X1, 2.76, 2.86, ZT, ZT + 0.07, 'metal', 0x4b4541);
  // left canopy, slightly higher
  const yl = z => 3.0 + (z - ZT) * 0.68 / (ZA - ZT);
  cuad([X0, yl(ZT), ZT], [2.5, yl(ZT), ZT], [2.5, yl(ZA), ZA], [X0, yl(ZA), ZA], 'liso', LONA2);
  caja(X0, 2.5, 2.93, 3.01, ZT, ZT + 0.07, 'metal', 0x4b4541);
  for (const x of [X0, 1.2, 2.42]) caja(x, x + 0.06, 2.75, 2.97, ZT + 0.02, ZT + 0.1, 'metal', REJA);
  // canopy ribs
  const costilla = (x, f, z1, c) => {
    cuad([x, f(ZT) + 0.012, ZT], [x + 0.05, f(ZT) + 0.012, ZT], [x + 0.05, f(z1) + 0.012, z1], [x, f(z1) + 0.012, z1], 'metal', c);
    cuad([x, f(ZT) - 0.08, ZT], [x, f(ZT), ZT], [x, f(z1), z1], [x, f(z1) - 0.08, z1], 'metal', REJA);
  };
  for (const x of [X0, 1.25, 2.45]) costilla(x, yl, ZA, 0x6f675f);
  for (const x of [3.75, 4.8, 5.85, 6.9, 7.9, 8.88]) costilla(x, yr, ZB, 0x6a625b);
  // flashing against the facade
  caja(X0, 2.5, 3.64, 3.72, ZA - 0.06, ZA, 'metal', 0x77716b);
  caja(2.5, XM, 3.4, 3.5, ZA - 0.06, ZA, 'metal', 0x77716b);
  caja(XM, 8.72, 3.52, 3.6, ZB - 0.06, ZB, 'metal', 0x77716b);

  // ---------- roof equipment ----------
  function tanque(cx, cz, r, y0, y1) {
    const n = 10, p = [];
    for (let i = 0; i <= n; i++) {
      const t = i * 2 * Math.PI / n;
      p.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]);
    }
    for (let i = 0; i < n; i++) {
      const a = p[i], b = p[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', 0x1d1e20);
      cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [cx, y1 + 0.1, cz], [cx, y1 + 0.1, cz], 'liso', 0x2a2b2d);
    }
  }
  caja(5.1, 6.3, YR, 5.95, 7.4, 8.6, 'concreto', 0xb9b7b2);
  tanque(5.7, 8.0, 0.5, 5.95, 6.8);
  caja(7.6, 8.75, YR, 6.2, 6.2, 7.4, 'liso', W2);
  tanque(8.17, 6.8, 0.5, 6.2, 7.05);

  // satellite dish
  caja(1.38, 1.43, YR, 6.85, 4.75, 4.8, 'metal', 0x6d7073);
  const cx = 1.4, cy = 6.85, cz = 4.72, R = 0.38;
  for (let i = 0; i < 10; i++) {
    const t = i * Math.PI / 5, u = (i + 1) * Math.PI / 5;
    const q = v => [cx + R * Math.cos(v), cy + R * Math.sin(v), cz - 0.1 + 0.15 * Math.sin(v)];
    cuad([cx, cy, cz + 0.04], q(t), q(u), [cx, cy, cz + 0.04], 'metal', 0x51677b);
  }
  cuad([cx - 0.015, cy - 0.36, cz - 0.24], [cx + 0.015, cy - 0.36, cz - 0.24], [cx + 0.015, cy, cz - 0.4], [cx - 0.015, cy, cz - 0.4], 'metal', 0x44474a);

  // ---------- back facades (inferred) ----------
  const op = {vidrio: VID, marco: MARCO, nx: 3, ny: 2};
  ventana('fondo', 0.9, 2.3, 3.9, 5.1, ZL, op);
  ventana('fondo', 2.9, 4.2, 3.9, 5.1, ZL, op);
  ventana('fondo', 0.9, 2.3, 1.0, 2.3, ZL, op);
  caja(3.1, 4.0, 0, 2.2, ZL, ZL + 0.05, 'metal', 0x8b8d8f);
  ventana('fondo', 5.7, 8.1, 3.9, 5.1, ZR, {vidrio: VID, marco: MARCO, nx: 5, ny: 2});
  ventana('fondo', 5.7, 8.1, 0.15, 2.3, ZR, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('der', 16.3, 17.5, 3.9, 5.1, 4.86, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
}
