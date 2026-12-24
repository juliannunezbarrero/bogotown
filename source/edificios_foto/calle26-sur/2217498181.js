export const medidas = { ancho: 18.9, fondo: 9.1, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xdccbA4, CREMA2 = 0xe6dabb, OCRE = 0xb9852f, TEJA = 0x8f4a38, TEJA2 = 0x733a2d;
  const BLANCO = 0xe9e7df, NEGRO = 0x1d1f20, VERDE = 0x6cc52b, VIDRIO = 0x39444a, MADERA = 0x4a3a2e;
  const W = 0.6; // plane of the recessed side wings

  // ---------- volumes ----------
  caja(0.9, 15.6, 0, 6.95, W, 9.0, 'liso', CREMA);
  pano('frente', 0.06, 0.9, 0, 6.95, W, 'liso', CREMA);
  cuad([0.06, 0, W], [0.9, 0, 9.0], [0.9, 6.95, 9.0], [0.06, 6.95, W], 'liso', 0xcfc3a6);
  caja(4.0, 10.9, 0, 7.5, 0, 4.0, 'liso', CREMA2);
  // stepped rear volumes on the right
  caja(15.6, 16.65, 0, 6.2, 3.05, 9.0, 'liso', BLANCO);
  caja(16.65, 18.75, 0, 5.6, 6.15, 9.0, 'liso', BLANCO);
  caja(15.6, 16.68, 6.2, 6.35, 3.02, 9.0, 'concreto', 0xb5b0a4);
  caja(16.65, 18.78, 5.6, 5.75, 6.12, 9.0, 'concreto', 0xb5b0a4);

  // ---------- main tiled roof ----------
  const ye = 6.98, yr = 8.5, zr = 4.8;
  const A = [0.04, ye, 0.2], B = [15.64, ye, 0.2], C = [15.64, ye, 9.08], D = [0.9, ye, 9.08];
  const R1 = [4, yr, zr], R2 = [12, yr, zr];
  cuad(A, B, R2, R1, 'liso', TEJA);
  cuad(D, C, R2, R1, 'liso', TEJA);
  cuad(A, D, R1, R1, 'liso', TEJA);
  cuad(B, C, R2, R2, 'liso', TEJA);
  // eaves
  caja(0.05, 4.0, 6.82, 6.99, 0.2, W + 0.05, 'liso', MADERA);
  caja(10.9, 15.63, 6.82, 6.99, 0.2, W + 0.05, 'liso', MADERA);
  // tile courses
  const costilla = (x, t, y0, z0, y1, z1) => {
    const y = y0 + (y1 - y0) * t, z = z0 + (z1 - z0) * t;
    cuad([x - 0.06, y0 + 0.03, z0], [x + 0.06, y0 + 0.03, z0], [x + 0.06, y + 0.03, z], [x - 0.06, y + 0.03, z], 'liso', TEJA2);
  };
  for (let x = 0.4; x < 15.5; x += 0.38) {
    if (x > 3.7 && x < 11.2) continue;
    const t = x < 4 ? (x - 0.04) / 3.96 : x > 12 ? (15.64 - x) / 3.64 : 1;
    costilla(x, t, ye, 0.2, yr, zr);
  }

  // ---------- central bay hipped roof ----------
  const cy = 7.6, cp = 8.6;
  const a = [3.65, cy, -0.4], b = [11.25, cy, -0.4];
  const p1 = [6.0, cp, 2.4], p2 = [8.9, cp, 2.4];
  const q1 = [6.0, cp, 4.8], q2 = [8.9, cp, 4.8];
  cuad(a, b, p2, p1, 'liso', TEJA);
  cuad(a, [3.65, cy, 4.8], q1, p1, 'liso', TEJA);
  cuad(b, [11.25, cy, 4.8], q2, p2, 'liso', TEJA);
  cuad(p1, p2, q2, q1, 'liso', TEJA);
  cuad([3.65, cy, 4.8], [11.25, cy, 4.8], q2, q1, 'liso', TEJA);
  caja(3.65, 11.25, 7.44, 7.61, -0.4, 4.0, 'liso', MADERA);
  for (let x = 3.95; x < 11.1; x += 0.38) {
    const t = x < 6 ? (x - 3.65) / 2.35 : x > 8.9 ? (11.25 - x) / 2.35 : 1;
    costilla(x, t, cy, -0.4, cp, 2.4);
  }
  // cornice and dark slot under the eave
  caja(4.7, 10.2, 7.02, 7.16, -0.05, 0.02, 'liso', MADERA);
  caja(3.95, 10.95, 6.72, 6.82, -0.07, 0.05, 'liso', CREMA2);

  // ---------- water tank ----------
  caja(8.5, 10.3, 7.9, 8.75, 5.0, 6.6, 'concreto', 0x8d8579);
  const N = 12, tx = 9.4, tz = 5.8;
  for (let i = 0; i < N; i++) {
    const u = i * 2 * Math.PI / N, v = (i + 1) * 2 * Math.PI / N;
    const P = (r, k, y) => [tx + r * Math.cos(k), y, tz + r * Math.sin(k)];
    cuad(P(0.62, u, 8.75), P(0.62, v, 8.75), P(0.72, v, 9.65), P(0.72, u, 9.65), 'liso', 0x292a2b);
    cuad(P(0.72, u, 9.65), P(0.72, v, 9.65), [tx, 9.88, tz], [tx, 9.88, tz], 'liso', 0x343536);
  }

  // ---------- arched windows, second floor ----------
  const arco = (x0, x1, y0, ys, h, p) => {
    const g = 0.32, c = (x0 + x1) / 2, r = (x1 - x0) / 2, n = 12;
    ventana('frente', x0, x1, y0, ys, p, { vidrio: VIDRIO, marco: MADERA, nx: 4, ny: 2 });
    caja(x0 - g, x0, y0 - 0.1, ys, p - 0.12, p + 0.02, 'liso', OCRE);
    caja(x1, x1 + g, y0 - 0.1, ys, p - 0.12, p + 0.02, 'liso', OCRE);
    caja(x0 - g - 0.08, x1 + g + 0.08, y0 - 0.26, y0, p - 0.2, p + 0.02, 'liso', OCRE);
    for (const y of [y0 + 0.1, y0 + 0.65]) {
      caja(x0 - g - 0.1, x0 - g + 0.02, y, y + 0.28, p - 0.12, p + 0.02, 'liso', OCRE);
      caja(x1 + g - 0.02, x1 + g + 0.1, y, y + 0.28, p - 0.12, p + 0.02, 'liso', OCRE);
    }
    for (let i = 0; i < n; i++) {
      const u = Math.PI * (1 - i / n), v = Math.PI * (1 - (i + 1) / n);
      const I = (k, z) => [c + r * Math.cos(k), ys + h * Math.sin(k), z];
      const O = (k, z) => [c + (r + g) * Math.cos(k), ys + (h + g) * Math.sin(k), z];
      cuad([c, ys, p - 0.03], I(u, p - 0.03), I(v, p - 0.03), [c, ys, p - 0.03], 'vidrio', VIDRIO);
      cuad(I(u, p - 0.12), I(v, p - 0.12), O(v, p - 0.12), O(u, p - 0.12), 'liso', OCRE);
      cuad(O(u, p - 0.12), O(v, p - 0.12), O(v, p), O(u, p), 'liso', OCRE);
      cuad(I(u, p - 0.12), I(v, p - 0.12), I(v, p), I(u, p), 'liso', OCRE);
    }
    caja(c - 0.035, c + 0.035, ys, ys + h, p - 0.07, p, 'liso', MADERA);
  };
  arco(0.75, 3.1, 4.85, 5.7, 0.55, W);
  arco(11.75, 14.2, 4.95, 5.65, 0.5, W);

  // ---------- central rectangular window ----------
  ventana('frente', 6.0, 9.0, 4.75, 6.1, 0, { vidrio: VIDRIO, marco: MADERA, nx: 4, ny: 2 });
  caja(5.65, 6.0, 4.6, 6.1, -0.13, 0.02, 'liso', OCRE);
  caja(9.0, 9.35, 4.6, 6.1, -0.13, 0.02, 'liso', OCRE);
  caja(5.55, 9.45, 6.1, 6.4, -0.15, 0.02, 'liso', OCRE);
  for (const y of [4.75, 5.35, 5.95]) {
    caja(5.5, 5.67, y, y + 0.3, -0.13, 0.02, 'liso', OCRE);
    caja(9.33, 9.5, y, y + 0.3, -0.13, 0.02, 'liso', OCRE);
  }
  caja(5.6, 9.4, 4.5, 4.75, -0.3, 0.02, 'liso', 0x3a322b);
  aviso('frente', 9.75, 10.8, 4.5, 5.45, -0.03, 'SE ARRIENDA', { fondo: 0xd98a92, tinta: 0xffffff });

  // string course between floors
  caja(4.0, 10.9, 3.55, 3.7, -0.06, 0.02, 'liso', CREMA);

  // ---------- left shop ----------
  caja(0.1, 3.98, 3.0, 4.42, 0.3, W + 0.02, 'liso', NEGRO);
  aviso('frente', 0.2, 3.3, 3.65, 4.35, 0.28, 'COPISOL', { fondo: NEGRO, tinta: 0xffffff });
  aviso('frente', 0.2, 3.3, 3.08, 3.6, 0.28, 'PUBLICIDAD', { fondo: NEGRO, tinta: 0xc9d3cf });
  pano('frente', 3.35, 3.65, 3.7, 4.3, 0.28, 'liso', VERDE);
  pano('frente', 3.65, 3.92, 3.7, 4.3, 0.28, 'liso', 0xe88b2c);
  pano('frente', 3.45, 3.85, 3.2, 3.68, 0.28, 'liso', 0x3b7fc0);
  pano('frente', 0.25, 3.9, 0, 3.0, W - 0.02, 'liso', 0x2b2c2c);
  ventana('frente', 0.35, 1.75, 0.8, 2.85, W - 0.02, { vidrio: VIDRIO, marco: BLANCO, nx: 3, ny: 3 });
  caja(0.3, 1.8, 0, 0.8, W - 0.08, W, 'liso', 0xcfccc2);
  ventana('frente', 1.95, 2.95, 0.05, 2.85, W - 0.02, { vidrio: 0x20272a, marco: 0x8a8d8d, nx: 2, ny: 1 });
  caja(3.05, 3.85, 0, 2.85, W - 0.08, W, 'liso', 0x3f8f45);
  aviso('frente', 3.1, 3.8, 1.5, 2.3, W - 0.1, 'COPIAS', { fondo: 0xf0c23a, tinta: 0x22301f });

  // ---------- poster panels ----------
  const colores = [0xf1efe8, 0xd8574a, 0xf0d054, 0x5fa9cf, 0xf1efe8, 0x79b84d, 0xe8a24a];
  const carteles = (x0, x1, y0, y1, nx, ny, p) => {
    caja(x0, x1, y0, y1, p - 0.05, p + 0.02, 'liso', 0xe5e2d8);
    rejilla(x0 + 0.05, x1 - 0.05, y0 + 0.05, y1 - 0.05, nx, ny, (a0, a1, b0, b1, i, j) => {
      pano('frente', a0, a1, b0, b1, p - 0.065, 'liso', 0xf3f1ea);
      pano('frente', a0 + 0.04, a1 - 0.04, b0 + (b1 - b0) * 0.55, b1 - 0.03, p - 0.075, 'liso', colores[(i * 3 + j * 2) % 7]);
      pano('frente', a0 + 0.08, a1 - 0.12, b0 + (b1 - b0) * 0.2, b0 + (b1 - b0) * 0.35, p - 0.075, 'liso', 0x77797a);
    }, { margenX: 0.03, margenY: 0.03 });
  };
  carteles(4.1, 5.6, 0.1, 2.5, 2, 6, 0);
  aviso('frente', 4.1, 5.6, 2.55, 3.1, -0.04, 'IMPRESION', { fondo: 0xf3f1ea, tinta: 0xb33a2e });
  carteles(11.0, 12.75, 0.7, 3.7, 3, 7, W);

  // ---------- central ground floor ----------
  ventana('frente', 6.0, 7.95, 1.35, 2.9, 0, { vidrio: VIDRIO, marco: BLANCO, nx: 3, ny: 2 });
  for (let i = 1; i < 12; i++) {
    const x = 6.0 + i * 1.95 / 12;
    caja(x - 0.015, x + 0.015, 1.35, 2.9, -0.1, -0.04, 'metal', 0xe4e2da);
  }
  for (const y of [1.35, 2.1, 2.86]) caja(5.95, 8.0, y, y + 0.04, -0.11, 0, 'metal', 0xe4e2da);
  aviso('frente', 5.95, 8.0, 0.55, 1.25, -0.03, 'CORTE LASER', { fondo: 0x358d3f, tinta: 0xffffff });
  caja(8.35, 9.95, 0, 2.95, -0.05, 0.02, 'liso', 0xc9c1ab);
  ventana('frente', 8.45, 9.85, 2.5, 2.88, -0.05, { vidrio: 0x23292b, marco: BLANCO, nx: 3 });
  caja(8.45, 9.85, 0.03, 2.4, -0.09, 0, 'metal', 0xe6e4dc);
  for (let i = 0; i < 4; i++) {
    const x = 8.53 + i * 0.33;
    pano('frente', x, x + 0.26, 0.2, 1.0, -0.1, 'metal', 0xcfcdc5);
    pano('frente', x, x + 0.26, 1.15, 2.25, -0.1, 'metal', 0xcfcdc5);
  }
  caja(9.68, 9.74, 1.0, 1.2, -0.13, -0.08, 'metal', 0x55534d);

  // ---------- right shop: PLOTTER column, black entrance, green sign ----------
  caja(12.95, 13.65, 0, 3.6, W - 0.3, W + 0.02, 'liso', BLANCO);
  'PLOTTER'.split('').forEach((l, i) => {
    aviso('frente', 13.05, 13.55, 2.95 - i * 0.43, 3.36 - i * 0.43, W - 0.32, l, { fondo: BLANCO, tinta: 0x1b1b1b });
  });
  pano('frente', 13.65, 15.6, 0, 3.6, W - 0.02, 'liso', NEGRO);
  ventana('frente', 14.2, 15.05, 0.04, 2.9, W - 0.02, { vidrio: 0x171c1f, marco: 0x2a2a2a, nx: 2 });
  carteles(13.7, 14.12, 0.3, 2.8, 1, 6, W - 0.02);
  caja(15.1, 15.58, 0, 3.6, W - 0.25, W + 0.02, 'liso', BLANCO);
  'PLANOS'.split('').forEach((l, i) => {
    aviso('frente', 15.14, 15.54, 2.9 - i * 0.43, 3.31 - i * 0.43, W - 0.27, l, { fondo: BLANCO, tinta: 0x1b1b1b });
  });
  caja(12.85, 15.6, 3.6, 4.6, 0.05, W + 0.02, 'liso', VERDE);
  aviso('frente', 12.95, 15.05, 3.78, 4.52, 0.03, 'COPISOL', { fondo: VERDE, tinta: 0xffffff });
  pano('frente', 15.12, 15.34, 4.1, 4.45, 0.03, 'liso', 0xf0c23a);
  pano('frente', 15.34, 15.54, 4.1, 4.45, 0.03, 'liso', 0xd8483c);
  pano('frente', 15.2, 15.48, 3.78, 4.08, 0.03, 'liso', 0x2f74b8);

  // ---------- white balustrade terrace ----------
  caja(6.2, 12.7, 0, 0.12, -1.25, 0.05, 'concreto', 0xa9a398);
  caja(10.9, 12.7, 0, 0.12, 0, W + 0.02, 'concreto', 0xa9a398);
  caja(6.25, 12.65, 0.12, 0.26, -1.22, -0.98, 'liso', 0xf0eee6);
  caja(6.2, 12.7, 1.02, 1.17, -1.25, -0.95, 'liso', 0xf0eee6);
  for (const x of [6.25, 9.3, 12.35]) caja(x, x + 0.3, 0.12, 1.1, -1.24, -0.96, 'liso', 0xf0eee6);
  for (let i = 0; i < 22; i++) {
    const x = 6.72 + i * 0.262;
    if (x > 9.2 && x < 9.7) continue;
    caja(x - 0.045, x + 0.045, 0.26, 1.02, -1.145, -1.055, 'liso', 0xf0eee6);
    caja(x - 0.08, x + 0.08, 0.4, 0.68, -1.18, -1.02, 'liso', 0xf0eee6);
  }

  // ---------- plinths ----------
  caja(4.0, 8.35, 0, 0.4, -0.04, 0.02, 'concreto', 0x9c9488);
  caja(9.95, 10.9, 0, 0.4, -0.04, 0.02, 'concreto', 0x9c9488);
  caja(10.9, 12.95, 0, 0.4, W - 0.04, W + 0.02, 'concreto', 0x9c9488);

  // ---------- stepped right volumes ----------
  ventana('frente', 15.85, 16.5, 4.2, 5.3, 3.05, { vidrio: VIDRIO, marco: MADERA, nx: 2 });
  caja(15.8, 16.5, 0, 2.2, 3.0, 3.07, 'metal', 0x6d6f6e);
  ventana('frente', 17.0, 18.4, 3.5, 4.7, 6.15, { vidrio: VIDRIO, marco: BLANCO, nx: 3 });
  ventana('frente', 17.0, 18.4, 1.0, 2.3, 6.15, { vidrio: VIDRIO, marco: BLANCO, nx: 3 });

  // ---------- rear facade ----------
  for (const x of [2.2, 5.6, 9.0, 12.4]) {
    ventana('fondo', x, x + 1.7, 4.5, 5.8, 9.0, { vidrio: VIDRIO, marco: MADERA, nx: 2 });
    if (x !== 9.0) ventana('fondo', x, x + 1.7, 1.2, 2.4, 9.0, { vidrio: VIDRIO, marco: MADERA, nx: 2 });
  }
  caja(9.3, 10.3, 0, 2.2, 8.95, 9.05, 'metal', 0x77736a);
  ventana('fondo', 16.8, 18.0, 3.6, 4.7, 9.0, { vidrio: VIDRIO, marco: BLANCO, nx: 2 });
}
