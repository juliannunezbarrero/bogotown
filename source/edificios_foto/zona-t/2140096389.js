export const medidas = { ancho: 32.1, fondo: 12.7, alto: 13.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e7, W2 = 0xf4f4f2, DK = 0x35373c, BK = 0x1c1d20, GL = 0x5d6a72, GD = 0x2c3439, GR = 0xb4b6b7;
  const XL = 5.2, XR = 31.3, ZF = 0.2, SO = 2.8, TOP = 12.2, RF = 11.7;
  const CX0 = 17.0, CX1 = 20.2;

  // ---------- helpers ----------
  // box lying on a wall plane, projecting s outwards
  const pieza = (cara, a0, a1, y0, y1, p, s, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + s, mat, col);
    else if (cara === 'der') caja(p - 0.02, p + s, y0, y1, a0, a1, mat, col);
    else caja(p - s, p + 0.02, y0, y1, a0, a1, mat, col);
  };
  const persiana = (cara, a0, a1, y0, y1, p, col, osc, n) => {
    pieza(cara, a0, a1, y0, y1, p, 0.02, 'metal', osc);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) pieza(cara, a0 + 0.04, a1 - 0.04, y0 + i * h + h * 0.18, y0 + (i + 1) * h, p, 0.06, 'metal', col);
  };
  const porton = (x0, x1, y1, z) => {
    pieza('frente', x0, x1, 0.05, y1, z, 0.02, 'liso', 0x4a4d50);
    const m = (x0 + x1) / 2;
    for (const [a, b] of [[x0, m - 0.02], [m + 0.02, x1]]) {
      pieza('frente', a, b, 0.05, 0.3, z, 0.07, 'metal', W2);
      pieza('frente', a, b, y1 - 0.16, y1, z, 0.07, 'metal', W2);
      pieza('frente', a, b, y1 * 0.5 - 0.05, y1 * 0.5 + 0.05, z, 0.06, 'metal', W2);
      const n = 9, w = (b - a) / n;
      for (let i = 0; i <= n; i++) {
        const c = Math.min(b - 0.07, Math.max(a + 0.07, a + i * w));
        pieza('frente', c - 0.07, c + 0.07, 0.3, y1 - 0.16, z, 0.05, 'metal', W2);
      }
    }
  };

  // ---------- low dark block on the left ----------
  caja(0.1, XL, 0, 6.2, 1.6, 12.5, 'liso', DK);
  techo(0.1, XL, 1.6, 12.5, 6.21, 'concreto', 0x8b8b88);
  caja(0.1, XL, 6.2, 6.32, 1.6, 1.8, 'liso', 0x4a4c50);
  porton(0.35, 5.05, 2.6, 1.6);
  inclinado(0.12, 5.15, 2.72, 0.7, 3.2, 1.6, 'metal', W2);
  cuad([0.12, 2.7, 0.71], [5.15, 2.7, 0.71], [5.15, 3.17, 1.6], [0.12, 3.17, 1.6], 'metal', 0xc9cacb);
  for (let i = 0; i <= 16; i++) {
    const x = 0.14 + i * 0.31;
    cuad([x, 2.73, 0.7], [x + 0.05, 2.73, 0.7], [x + 0.05, 3.23, 1.6], [x, 3.23, 1.6], 'metal', 0xd2d3d4);
  }
  ventana('frente', 0.5, 3.2, 3.85, 5.4, 1.6, { vidrio: GL, marco: W2, nx: 3 });
  for (let i = 1; i < 12; i++) pieza('frente', 0.5 + i * 0.225 - 0.012, 0.5 + i * 0.225 + 0.012, 3.9, 5.35, 1.6, 0.07, 'metal', 0xdadada);
  for (let j = 1; j < 4; j++) pieza('frente', 0.55, 3.15, 3.85 + j * 0.39, 3.87 + j * 0.39, 1.6, 0.07, 'metal', 0xdadada);
  aviso('frente', 1.5, 2.3, 4.4, 5.0, 1.51, 'SE ARRIENDA', { fondo: 0xf2f0ee, tinta: 0xc2352f });
  ventana('frente', 4.15, 4.95, 4.7, 5.4, 1.6, { vidrio: GL, marco: W2 });
  ventana('fondo', 0.8, 2.6, 3.9, 5.3, 12.5, { vidrio: GL, marco: W2, nx: 2 });
  ventana('fondo', 3.2, 4.6, 3.9, 5.3, 12.5, { vidrio: GL, marco: W2, nx: 2 });

  // green covered terrace behind
  caja(1.3, XL, 6.2, 7.7, 5, 11.5, 'liso', 0x8d978f);
  for (let i = 0; i <= 4; i++) caja(1.3 + i * 0.93, 1.38 + i * 0.93, 6.2, 7.7, 4.95, 5.02, 'metal', 0x52635a);
  cuad([1.2, 7.65, 4.9], [3.2, 8.75, 4.9], [3.2, 8.75, 11.6], [1.2, 7.65, 11.6], 'metal', 0x2f4a3c);
  cuad([3.2, 8.75, 4.9], [XL, 7.65, 4.9], [XL, 7.65, 11.6], [3.2, 8.75, 11.6], 'metal', 0x2f4a3c);
  for (const z of [4.98, 11.5]) cuad([1.3, 7.65, z], [XL, 7.65, z], [3.25, 8.72, z], [3.15, 8.72, z], 'liso', 0x35513f);

  // ---------- main volume: ground floor (recessed) ----------
  caja(XL, 15.2, 0, SO, 1.7, 12.4, 'liso', DK);
  caja(15.2, 20.8, 0, SO, 1.7, 8.3, 'liso', DK);
  caja(20.8, 30.2, 0, SO, 2.2, 12.4, 'liso', 0x3a3a3a);
  caja(30.1, 31.0, 0, SO, 6.7, 12.4, 'liso', 0x2a2b2d);

  // ---------- upper floors ----------
  caja(XL, 15.2, SO, RF, ZF, 12.4, 'liso', W);
  caja(15.2, CX0, SO, RF, ZF, 8.3, 'liso', W);
  caja(CX0, CX1, SO, RF, 0.7, 8.3, 'liso', W);
  caja(CX1, 20.8, SO, RF, ZF, 8.3, 'liso', W);
  caja(20.8, XR, SO, 6.3, ZF, 12.4, 'liso', W);
  caja(20.8, XR, 6.3, RF, ZF, 9.6, 'liso', W);
  techo(20.8, XR, 9.6, 12.4, 6.31, 'concreto', 0x9a9995);

  // soffits
  cuad([XL, SO - 0.01, ZF], [XR, SO - 0.01, ZF], [XR, SO - 0.01, 2.25], [XL, SO - 0.01, 2.25], 'liso', 0xd6d6d4);
  cuad([30.15, SO - 0.01, 2.25], [XR, SO - 0.01, 2.25], [XR, SO - 0.01, 12.4], [30.15, SO - 0.01, 12.4], 'liso', 0xcfcfcd);

  // ---------- roof and parapets ----------
  techo(XL, 15.2, ZF, 12.4, RF + 0.01, 'concreto', 0x9d9c98);
  techo(15.2, 20.8, ZF + 0.5, 8.3, RF + 0.01, 'concreto', 0x9d9c98);
  techo(20.8, XR, ZF, 9.6, RF + 0.01, 'concreto', 0x9d9c98);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, RF, TOP, z0, z1, 'liso', W);
    techo(x0, x1, z0, z1, TOP + 0.005, 'metal', 0xb9babb);
  };
  par(XL, CX0, ZF, ZF + 0.2);
  par(CX0, CX1, 0.7, 0.9);
  par(CX1, XR, ZF, ZF + 0.2);
  par(XR - 0.2, XR, ZF + 0.2, 9.6);
  par(20.8, XR - 0.2, 9.4, 9.6);
  par(20.8, 21.0, 8.3, 9.4);
  par(XL, XL + 0.2, ZF + 0.2, 12.4);
  par(XL + 0.2, 15.2, 12.2, 12.4);
  par(15.0, 15.2, 8.3, 12.2);
  par(15.2, 20.8, 8.1, 8.3);
  // low gabled roofs rising behind the parapet
  const gable = (x0, x1, z0, zm, z1) => {
    inclinado(x0, x1, RF, z0, 13.05, zm, 'metal', 0xb3b7ba);
    cuad([x0, RF, z1], [x1, RF, z1], [x1, 13.05, zm], [x0, 13.05, zm], 'metal', 0xa9adb0);
    for (const x of [x0, x1]) cuad([x, RF, z0], [x, RF, z1], [x, 13.05, zm + 0.03], [x, 13.05, zm - 0.03], 'liso', 0xc6c9cb);
  };
  gable(21.2, 31.0, 0.7, 4.8, 9.2);
  gable(5.6, 14.8, 0.7, 5.6, 11.8);

  // ---------- strip windows of the main facade ----------
  const pisos = [
    { y0: 4.0, y1: 5.45, m: W2, l: 0xeeeeec, lo: 0xb5b6b6, b: 0xdcdddd },
    { y0: 6.75, y1: 8.15, m: BK, l: 0x34363a, lo: 0x141517, b: 0x232427 },
    { y0: 9.45, y1: 10.85, m: W2, l: 0x9b9fa2, lo: 0x55595c, b: 0xdcdddd }
  ];
  const segs = [[2.3, 0], [0.6, 0], [2.6, 0], [0.7, 0], [1.5, 1], [0.7, 0], [2.5, 0], [0.6, 0]];
  const total = segs.reduce((s, q) => s + q[0], 0);
  const banda = (xi, dir, largo, f, rejas) => {
    const k = largo / total;
    const e = xi + dir * largo;
    pieza('frente', Math.min(xi, e), Math.max(xi, e), f.y0, f.y1, ZF, 0.01, 'liso', f.b);
    pieza('frente', Math.min(xi, e), Math.max(xi, e), f.y0 - 0.1, f.y0, ZF, 0.12, 'liso', f.m);
    pieza('frente', Math.min(xi, e), Math.max(xi, e), f.y1, f.y1 + 0.05, ZF, 0.08, 'liso', f.m);
    let x = xi;
    for (const [w, t] of segs) {
      const x2 = x + dir * w * k, a = Math.min(x, x2), b = Math.max(x, x2);
      if (t) persiana('frente', a, b, f.y0, f.y1, ZF - 0.01, f.l, f.lo, 11);
      else {
        ventana('frente', a, b, f.y0, f.y1, ZF - 0.01, { vidrio: GL, marco: f.m, grosor: 0.07 });
        if (rejas) {
          const n = Math.max(2, Math.round((b - a) / 0.24)), s = (b - a) / n;
          for (let i = 1; i < n; i++) pieza('frente', a + i * s - 0.012, a + i * s + 0.012, f.y0 + 0.05, f.y1 - 0.05, ZF - 0.01, 0.06, 'metal', 0xd8d8d6);
          for (let i = 0; i < n; i++) {
            const h = f.y0 + (i % 2 ? 0.45 : 0.95);
            pieza('frente', a + i * s, a + (i + 1) * s, h, h + 0.025, ZF - 0.01, 0.06, 'metal', 0xd8d8d6);
          }
        }
      }
      x = x2;
    }
  };
  pisos.forEach((f, i) => {
    banda(XL, 1, 11.3, f, i === 0);
    banda(XR, -1, 10.6, f, false);
    // corner returns
    ventana('izq', ZF, 1.5, f.y0, f.y1, XL, { vidrio: GL, marco: f.m });
    const zc = [1.95, 1.8, 1.65][i];
    ventana('der', ZF, zc - 0.42, f.y0, f.y1, XR, { vidrio: GL, marco: f.m });
    ventana('der', zc - 0.42, zc, f.y0, f.y1, XR, { vidrio: GL, marco: f.m });
    pieza('der', ZF, zc + 0.08, f.y0 - 0.1, f.y0, XR, 0.12, 'liso', f.m);
  });

  // ---------- central stair strip with vertical fins ----------
  pano('frente', CX0 + 0.15, CX1 - 0.15, 3.3, 11.3, 0.68, 'vidrio', GD);
  for (let i = 0; i <= 9; i++) {
    const x = CX0 + 0.15 + i * (CX1 - CX0 - 0.4) / 9;
    caja(x, x + 0.1, 3.2, 11.4, 0.45, 0.71, 'liso', W2);
  }
  for (const y of [3.2, 5.9, 8.6, 11.3]) caja(CX0, CX1, y, y + 0.12, 0.5, 0.71, 'liso', DK);

  // ---------- ground floor, main street ----------
  caja(XL, 5.9, 0, SO, 1.3, 1.72, 'liso', DK);
  porton(5.95, 10.7, 2.6, 1.7);
  caja(10.75, 11.35, 0, SO, 1.3, 1.72, 'liso', DK);
  porton(11.4, 16.1, 2.6, 1.7);
  caja(16.15, 16.7, 0, SO, 1.3, 1.72, 'liso', DK);
  // barred entrance
  ventana('frente', 16.8, 18.3, 0.05, 2.6, 1.7, { vidrio: GD, marco: BK, nx: 2 });
  ventana('frente', 18.4, 19.9, 0.05, 2.6, 1.7, { vidrio: GD, marco: BK, nx: 2 });
  for (let i = 0; i <= 15; i++) caja(16.8 + i * 0.205, 16.84 + i * 0.205, 0, SO, 1.5, 1.54, 'metal', BK);
  caja(16.7, 20.0, 1.2, 1.26, 1.48, 1.55, 'metal', BK);
  caja(20.0, 20.8, 0, SO, 1.3, 2.25, 'liso', W);
  // restaurant glazing
  rejilla(20.9, 30.1, 0.1, 2.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.2, { vidrio: GD, marco: BK, nx: 2 });
  }, { margenX: 0.05, margenY: 0.02 });
  aviso('frente', 26.7, 28.1, 1.0, 1.4, 2.1, 'IBERICA', { fondo: 0x2a221d, tinta: 0x9a4a35 });
  for (const x of [23.6, 27.2, 30.75]) caja(x, x + 0.42, 0, SO, 0.4, 0.85, 'liso', W2);
  // front awning
  const toldoF = (x0, x1) => {
    caja(x0, x1, 3.5, 3.68, 0.0, 0.22, 'metal', 0x4a4c50);
    inclinado(x0, x1, 3.12, -0.75, 3.6, 0.2, 'liso', 0x27282c);
    cuad([x0, 3.1, -0.74], [x1, 3.1, -0.74], [x1, 3.57, 0.2], [x0, 3.57, 0.2], 'liso', 0x1d1e21);
    caja(x0, x1, 2.8, 3.13, -0.78, -0.73, 'liso', 0x222327);
    caja(x0, x1, 3.12, 3.17, -0.8, -0.72, 'metal', 0xd0d0ce);
  };
  toldoF(21.0, 25.7);
  toldoF(25.9, 30.9);
  aviso('frente', 22.7, 24.1, 2.84, 3.1, -0.8, 'LA IBÉRICA', { fondo: 0x222327, tinta: 0xf0efe9 });
  aviso('frente', 27.7, 29.1, 2.84, 3.1, -0.8, 'LA IBÉRICA', { fondo: 0x222327, tinta: 0xf0efe9 });

  // ---------- right side facade ----------
  // floor 4
  ventana('der', 4.3, 6.1, 10.25, 10.85, XR, { vidrio: GL, marco: W2, nx: 2 });
  persiana('der', 6.1, 6.6, 10.25, 10.85, XR, 0xd8d9d9, 0x8a8d8f, 6);
  persiana('der', 8.3, 9.0, 9.45, 10.85, XR, 0xe2e3e3, 0x9a9d9f, 11);
  ventana('der', 9.0, 9.58, 9.45, 10.85, XR, { vidrio: GL, marco: W2 });
  pieza('der', 8.25, 9.6, 9.35, 9.45, XR, 0.12, 'liso', W2);
  pieza('der', 1.7, 9.6, 10.87, 10.9, XR, 0.03, 'liso', 0xc4c4c2);
  // floor 3: dark band
  pieza('der', 1.8, 9.6, 6.75, 8.15, XR, 0.02, 'liso', DK);
  ventana('der', 4.6, 6.5, 7.55, 8.12, XR + 0.02, { vidrio: GL, marco: BK, nx: 2 });
  persiana('der', 6.5, 7.0, 7.55, 8.12, XR + 0.02, 0x4a4d51, 0x17181a, 6);
  ventana('der', 8.4, 9.58, 6.75, 8.15, XR + 0.02, { vidrio: GL, marco: BK, nx: 2 });
  // floor 2
  ventana('der', 4.8, 6.25, 4.8, 5.45, XR, { vidrio: 0x46575a, marco: W2 });
  aviso('der', 5.0, 6.1, 4.93, 5.3, XR + 0.08, 'Piercing', { fondo: 0x43555a, tinta: 0xe6ecec });
  persiana('der', 6.25, 6.65, 4.8, 5.45, XR, 0xe6e6e4, 0x9a9d9f, 6);
  ventana('der', 6.95, 7.4, 4.0, 5.45, XR, { vidrio: GL, marco: W2 });
  ventana('der', 7.4, 9.4, 4.0, 5.45, XR, { vidrio: GL, marco: W2 });
  ventana('der', 9.5, 9.95, 4.0, 5.45, XR, { vidrio: GL, marco: W2 });
  ventana('der', 9.95, 12.25, 4.0, 5.45, XR, { vidrio: GL, marco: W2, nx: 2 });
  pieza('der', 6.9, 12.3, 3.9, 4.0, XR, 0.12, 'liso', W2);
  // Dr. Calavera sign
  pieza('der', 2.75, 6.35, 4.08, 4.58, XR, 0.12, 'metal', 0x3a7f8c);
  pieza('der', 2.6, 6.5, 4.2, 4.46, XR, 0.1, 'metal', 0x3a7f8c);
  aviso('der', 2.85, 6.25, 4.13, 4.53, XR + 0.14, 'DR. CALAVERA', { fondo: 0x4a2a33, tinta: 0xd8484a });
  // street plate at the corner
  aviso('der', 0.5, 1.2, 3.55, 3.8, XR + 0.03, 'CALLE', { fondo: 0x1f5a41, tinta: 0xffffff });
  // side awning
  caja(XR - 0.02, XR + 0.2, 3.55, 3.75, 2.2, 6.6, 'metal', 0x4a4c50);
  cuad([XR, 3.65, 2.2], [XR, 3.65, 6.6], [32.0, 3.3, 6.6], [32.0, 3.3, 2.2], 'liso', 0x27282c);
  caja(31.96, 32.02, 2.92, 3.32, 2.2, 6.6, 'liso', 0x222327);
  caja(31.95, 32.04, 3.3, 3.35, 2.2, 6.6, 'metal', 0xd0d0ce);
  aviso('der', 3.7, 5.1, 2.97, 3.27, 32.05, 'LA IBÉRICA', { fondo: 0x222327, tinta: 0xf0efe9 });
  // large rear canopy
  cuad([XR, 3.85, 6.75], [XR, 3.85, 12.35], [32.04, 3.1, 12.35], [32.04, 3.1, 6.75], 'liso', 0x3b3c3e);
  caja(32.0, 32.05, 2.75, 3.12, 6.75, 12.35, 'liso', 0x2c2d2f);
  for (const z of [6.75, 12.3]) {
    cuad([XR, 3.85, z], [32.04, 3.1, z], [32.04, 2.75, z], [XR, 2.75, z], 'liso', 0x2c2d2f);
    caja(31.94, 32.02, 0, 3.0, z, z + 0.06, 'metal', BK);
  }
  // side ground floor
  ventana('der', 2.3, 4.4, 0.1, 2.7, 30.2, { vidrio: GD, marco: BK, nx: 3 });
  ventana('der', 5.0, 6.6, 0.1, 2.7, 30.2, { vidrio: 0x3f4a55, marco: 0x8d9398, nx: 2 });
  caja(30.75, 31.17, 0, SO, 4.5, 4.95, 'liso', W2);
  ventana('der', 6.9, 12.2, 0.9, 2.65, 31.0, { vidrio: GD, marco: BK, nx: 5 });
  // green ironwork
  const V = 0x7f9c7c;
  for (const y of [0.35, 0.75, 1.7, 2.1]) caja(30.98, 31.2, y, y + 0.06, 7.2, 11.6, 'metal', V);
  for (let i = 0; i <= 20; i++) {
    const z = 7.2 + i * 0.217;
    caja(31.13, 31.18, i % 5 === 0 ? 0 : 0.35, i % 5 === 0 ? 2.2 : 2.12, z, z + (i % 5 === 0 ? 0.08 : 0.045), 'metal', V);
  }

  // ---------- glazed terrace at the back, floor 3 ----------
  const TX = 26.2, TZ = 12.3;
  caja(TX, XR, 6.3, 6.75, 9.6, TZ, 'liso', DK);
  caja(TX, XR - 0.02, 6.75, 8.0, 9.6, TZ, 'vidrio', GL);
  for (let i = 0; i < 4; i++) ventana('der', 9.62 + i * 0.67, 10.29 + i * 0.67, 6.75, 8.0, XR - 0.02, { vidrio: GL, marco: BK });
  for (let i = 0; i < 5; i++) ventana('fondo', TX + i * 1.0, TX + (i + 1) * 1.0, 6.75, 8.0, TZ, { vidrio: GL, marco: BK });
  cuad([TX, 8.6, 9.6], [XR, 8.6, 9.6], [XR, 8.0, TZ], [TX, 8.0, TZ], 'vidrio', 0x66727a);
  for (const x of [TX, XR - 0.02]) cuad([x, 8.0, 9.6], [x, 8.0, TZ], [x, 8.03, TZ], [x, 8.6, 9.6], 'vidrio', GL);
  for (let i = 0; i <= 5; i++) {
    const x = TX + i * (XR - TX - 0.08) / 5;
    cuad([x, 8.63, 9.6], [x + 0.08, 8.63, 9.6], [x + 0.08, 8.03, TZ], [x, 8.03, TZ], 'metal', BK);
  }
  baranda('fondo', 20.9, TX, 6.31, 12.3, { alto: 1.0, color: BK, cada: 0.2 });

  // ---------- back facades ----------
  for (const f of pisos) {
    rejilla(5.8, 14.8, f.y0, f.y1, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 12.4, { vidrio: GL, marco: f.m, nx: 2 });
    }, { margenX: 0.3, margenY: 0 });
    ventana('fondo', 16.6, 19.4, f.y0 + 0.3, f.y1, 8.3, { vidrio: GL, marco: f.m, nx: 3 });
  }
  rejilla(21.2, 31.0, 4.0, 5.45, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 12.4, { vidrio: GL, marco: W2, nx: 2 });
  }, { margenX: 0.3, margenY: 0 });
  rejilla(21.2, 31.0, 9.45, 10.85, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 9.6, { vidrio: GL, marco: W2, nx: 2 });
  }, { margenX: 0.3, margenY: 0 });
  ventana('fondo', 21.5, 25.6, 6.4, 8.15, 9.6, { vidrio: GL, marco: BK, nx: 4 });
  pano('fondo', 7, 8, 0, 2.2, 12.42, 'metal', 0x55585b);
  pano('fondo', 23, 24, 0, 2.2, 12.42, 'metal', 0x55585b);

  // ---------- left party wall above the low block ----------
  ventana('izq', 3.2, 4.4, 9.9, 10.7, XL, { vidrio: GL, marco: W2, nx: 2 });
  ventana('izq', 7.5, 8.7, 9.9, 10.7, XL, { vidrio: GL, marco: W2, nx: 2 });

  // floodlights on the parapet
  for (const z of [0.5, 8.0]) {
    caja(XR - 0.13, XR - 0.08, TOP, 12.75, z, z + 0.05, 'metal', 0x55585b);
    caja(XR - 0.2, XR + 0.15, 12.7, 12.95, z - 0.18, z + 0.22, 'metal', 0x3c3e41);
  }
}
