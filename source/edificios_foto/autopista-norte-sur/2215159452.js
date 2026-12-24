export const medidas = { ancho: 25.9, fondo: 12.9, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The street front is slightly oblique to the lot: z = K * x
  const K = 3.2 / 25.9, XL = 0.12, XR = 25.78, ZB = 12.82;
  const F = (x) => K * x;
  const WHITE = 0xe4e3df, GREY = 0xb9bab8, RED = 0xc4353a, STEEL = 0x74787a, BLACK = 0x25272a;
  const GLASS = 0x46525a, YELLOW = 0xe3b84a, TEAL = 0x9cc3c6, BLUE = 0x5fb3d3;

  // ---- helpers that follow the oblique front ----
  const Q = (x0, x1, y0, y1, d, m, c) => cuad(
    [x0, y0, F(x0) + d], [x1, y0, F(x1) + d], [x1, y1, F(x1) + d], [x0, y1, F(x0) + d], m, c);
  const P = (x0, x1, y0, y1, d0, d1, m, c) => {
    Q(x0, x1, y0, y1, d0, m, c);
    Q(x0, x1, y0, y1, d1, m, c);
    for (const y of [y0, y1]) cuad([x0, y, F(x0) + d0], [x1, y, F(x1) + d0], [x1, y, F(x1) + d1], [x0, y, F(x0) + d1], m, c);
    for (const x of [x0, x1]) cuad([x, y0, F(x) + d0], [x, y1, F(x) + d0], [x, y1, F(x) + d1], [x, y0, F(x) + d1], m, c);
  };
  const T = (x0, x1, y0, y1, d, texto, fondo, tinta) => {
    const z = F(x0) + d - 0.03;
    caja(x0, x1, y0, y1, z + 0.02, F(x1) + d + 0.03, 'liso', fondo);
    aviso('frente', x0, x1, y0, y1, z, texto, { fondo, tinta });
  };
  const disco = (x, y, r, d, c) => {
    const n = 16, pt = (i) => {
      const a = i * 2 * Math.PI / n, px = x + r * Math.cos(a);
      return [px, y + r * Math.sin(a), F(px) + d];
    };
    for (let i = 0; i < n; i += 2) cuad([x, y, F(x) + d], pt(i), pt(i + 1), pt(i + 2), 'liso', c);
  };
  const rombos = (a0, a1, y0, y1, d, s, c) => {
    const m = 1.35, w = a1 - a0, t = 0.028;
    for (let k = y0 - m * w + s / 2; k < y1; k += s) {
      const u0 = Math.max(0, (y0 - k) / m), u1 = Math.min(w, (y1 - t - k) / m);
      if (u1 - u0 < 0.05) continue;
      const v0 = k + m * u0, v1 = k + m * u1;
      for (const e of [0, 1]) {
        const xa = e ? a1 - u0 : a0 + u0, xb = e ? a1 - u1 : a0 + u1;
        cuad([xa, v0, F(xa) + d], [xb, v1, F(xb) + d], [xb, v1 + t, F(xb) + d], [xa, v0 + t, F(xa) + d], 'metal', c);
      }
    }
  };
  const vitrina = (a0, a1, y0, y1, d, xs, ys, g, c) => {
    Q(a0, a1, y0, y1, d, 'vidrio', GLASS);
    P(a0, a1, y0, y0 + g, d - 0.05, d + 0.02, 'metal', c);
    P(a0, a1, y1 - g, y1, d - 0.05, d + 0.02, 'metal', c);
    for (const x of [a0 + g / 2, ...xs, a1 - g / 2]) P(x - g / 2, x + g / 2, y0, y1, d - 0.05, d + 0.02, 'metal', c);
    for (const y of ys) P(a0, a1, y - g / 2, y + g / 2, d - 0.05, d + 0.02, 'metal', c);
  };
  const viga = (a, b, t, c) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const h = Math.sqrt(dx * dx + dz * dz) || 1, L = Math.sqrt(h * h + dy * dy);
    const s = [-dz / h * t, 0, dx / h * t];
    const n = [-dx * dy / (h * L) * t, h / L * t, -dz * dy / (h * L) * t];
    const e = (p, i, j) => [p[0] + s[0] * i + n[0] * j, p[1] + n[1] * j, p[2] + s[2] * i + n[2] * j];
    const r = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) {
      const u = r[i], v = r[(i + 1) % 4];
      cuad(e(a, u[0], u[1]), e(b, u[0], u[1]), e(b, v[0], v[1]), e(a, v[0], v[1]), 'metal', c);
    }
  };

  // ---- massing ----
  caja(XL, XR, 0, 4.6, 3.9, ZB, 'concreto', 0xcfcfca);
  Q(XL, XR, 0, 4.6, 0.7, 'liso', 0x34373a);
  pano('izq', F(XL), 3.9, 0, 4.6, XL, 'concreto', 0xcfcfca);
  pano('der', F(XR), 3.9, 0, 4.6, XR, 'concreto', 0xb4b2aa);
  cuad([XL, 4.6, F(XL) + 0.1], [XR, 4.6, F(XR) + 0.1], [XR, 4.6, 3.9], [XL, 4.6, 3.9], 'concreto', 0x9c9b96);
  P(XL, XR, 0, 0.08, -0.02, 0.7, 'concreto', 0xa8a6a0);

  // low pitched roof behind the signs
  caja(0.75, XR, 4.6, 5.2, 3.9, 4.0, 'concreto', 0xb0afa9);
  inclinado(0.75, XR, 5.2, 4.0, 4.64, 12.7, 'metal', 0x92958f);
  for (const x of [0.75, XR]) cuad([x, 4.6, 4], [x, 5.2, 4], [x, 4.64, 12.7], [x, 4.6, 12.7], 'concreto', 0xb0afa9);
  for (let x = 1.4; x < 25.5; x += 0.8) inclinado(x, x + 0.08, 5.23, 4.0, 4.67, 12.7, 'metal', 0x777a76);
  for (const x of [3.4, 8.2, 13.8, 18.6]) inclinado(x, x + 0.7, 5.22, 5.5, 4.77, 11.5, 'liso', 0xc9cfca);

  // ---- pillars and lintels ----
  for (const c of [[XL, 0.55], [4.35, 4.7], [8.35, 8.68], [12.65, 13.05], [17.0, 17.35], [25.5, XR]])
    P(c[0], c[1], 0, 4.0, -0.05, 0.7, 'liso', WHITE);
  P(XL, XR, 3.82, 4.05, -0.03, 0.7, 'liso', WHITE);
  P(XL, XR, 4.0, 5.8, 0, 0.2, 'liso', WHITE);
  P(8.4, 8.68, 4.0, 6.0, -0.1, 0.2, 'liso', WHITE);
  P(17.0, 17.3, 4.0, 6.1, -0.1, 0.2, 'liso', WHITE);

  // ---- bay 1: liquidation banner and lattice doors ----
  vitrina(0.55, 4.35, 0.08, 2.76, 0.12, [1.42, 2.5, 3.45], [1.42], 0.08, STEEL);
  for (const b of [[0.63, 1.38], [1.46, 2.46], [2.54, 3.41], [3.49, 4.27]]) rombos(b[0], b[1], 0.16, 2.68, 0.08, 0.42, 0x54585a);
  P(2.42, 2.46, 1.0, 1.7, -0.01, 0.08, 'metal', 0xc8c8c4);
  P(0.55, 4.35, 2.76, 3.82, -0.02, 0.2, 'liso', 0x202124);
  T(2.0, 3.2, 3.42, 3.68, -0.02, 'GRAN VENTA DE', 0x202124, 0xffffff);
  T(2.0, 3.2, 3.14, 3.4, -0.02, 'LIQUIDACION', 0x202124, 0xffffff);
  T(2.15, 2.65, 2.84, 3.1, -0.02, 'OFF', 0x202124, 0xffffff);
  Q(2.9, 3.35, 2.92, 3.08, -0.04, 'liso', 0xe2c66a);
  for (const e of [[0.75, 3.5, '50%'], [0.68, 3.18, '40%'], [0.85, 2.86, '60%'], [1.3, 3.18, '15'], [3.65, 3.5, '60%'], [3.72, 3.18, '80%'], [3.8, 2.86, '60%']])
    T(e[0], e[0] + 0.36, e[1], e[1] + 0.2, -0.02, e[2], 0x202124, 0xffffff);

  // ---- bay 2: black framed shop window ----
  vitrina(4.7, 8.35, 0.08, 3.82, 0.12, [6.5], [2.35], 0.08, BLACK);
  rombos(6.56, 8.27, 0.16, 2.28, 0.08, 0.45, 0x3a3d40);
  for (const x of [5.3, 5.9, 7.1, 7.7]) P(x - 0.012, x + 0.012, 0.16, 2.3, 0.07, 0.11, 'metal', BLACK);
  P(4.7, 8.35, 1.2, 1.23, 0.07, 0.11, 'metal', BLACK);
  Q(6.05, 6.35, 1.55, 1.9, 0.06, 'liso', 0xe8ebef);
  Q(6.1, 6.3, 1.68, 1.8, 0.05, 'liso', 0x3b5fae);

  // ---- bay 3: recessed glass entrance ----
  vitrina(8.68, 12.65, 0.08, 3.82, 0.5, [9.62, 10.55, 11.48], [], 0.05, 0xa9adae);
  P(9.62, 11.48, 2.66, 2.72, 0.44, 0.5, 'metal', 0xa9adae);
  Q(8.75, 12.6, 1.0, 1.14, 0.47, 'liso', 0x9fb9b5);
  for (const x of [10.42, 10.64]) P(x, x + 0.04, 0.85, 1.6, 0.38, 0.47, 'metal', 0xe0e2e2);
  disco(11.72, 2.45, 0.09, 0.46, 0xd9a0b4);
  disco(12.05, 1.3, 0.11, 0.46, 0x3f86c6);
  disco(12.25, 1.38, 0.08, 0.46, 0x3f86c6);
  disco(11.72, 0.75, 0.1, 0.46, 0x4fa58c);
  Q(11.62, 11.84, 0.42, 0.62, 0.46, 'liso', 0x4b9ad0);
  Q(11.62, 11.84, 0.18, 0.36, 0.46, 'liso', 0xe6e6e6);
  T(8.72, 9.02, 3.2, 3.38, 0.35, '136-15', 0xe4d58a, 0x222222);

  // ---- bay 4: frameless glass with posters ----
  vitrina(13.05, 17.0, 0.08, 3.82, 0.14, [13.9, 14.83, 15.7], [], 0.05, 0xa9adae);
  for (let y = 0.5; y < 3.7; y += 0.42) P(13.1, 16.95, y, y + 0.018, 0.1, 0.13, 'metal', 0x6c7072);
  for (let x = 13.45; x < 16.9; x += 0.45) P(x, x + 0.018, 0.13, 3.77, 0.1, 0.13, 'metal', 0x6c7072);
  Q(13.0, 13.86, 0.75, 2.65, 0.06, 'liso', 0xe6e2da);
  disco(13.62, 2.3, 0.18, 0.05, 0x55453f);
  disco(13.45, 1.75, 0.2, 0.05, 0x8d989d);
  Q(13.1, 13.35, 0.8, 1.5, 0.05, 'liso', 0xcf9a68);
  disco(13.55, 1.2, 0.24, 0.05, 0xcf9a68);
  Q(15.78, 16.9, 0.6, 2.65, 0.06, 'liso', 0xe6e2da);
  disco(16.5, 2.3, 0.2, 0.05, 0x55453f);
  disco(16.4, 1.7, 0.16, 0.05, 0x9a8f86);
  disco(16.1, 1.0, 0.2, 0.05, 0x6d5a4e);
  Q(16.2, 16.8, 0.7, 0.82, 0.05, 'liso', 0xcf9a68);
  for (const x of [14.72, 14.92]) P(x, x + 0.04, 0.5, 1.5, 0.02, 0.12, 'metal', 0xe0e2e2);

  // ---- bays 5-6: Grival / Corona service point ----
  vitrina(17.35, 21.65, 0.08, 3.82, 0.3, [19.5], [2.75], 0.09, BLUE);
  P(21.65, 22.1, 0, 3.9, -0.05, 0.6, 'liso', 0x7fbfd0);
  vitrina(22.1, 25.5, 0.08, 3.82, 0.3, [23.9], [2.75], 0.09, 0xd8c078);
  Q(17.45, 19.4, 0.9, 2.6, 0.22, 'liso', 0xd9d6c4);
  rombos(17.45, 19.4, 0.9, 2.6, 0.2, 0.32, 0x9a8f62);
  P(19.55, 21.65, 0.08, 0.85, 0.2, 0.3, 'liso', 0x79b9c6);
  T(17.03, 17.32, 3.3, 3.48, -0.05, '136-13', 0xf0f0ec, 0x222222);

  // yellow security fence projecting from the wall
  const FD = -1.2, F0 = 17.4, F1 = 25.7;
  for (const y of [0.12, 1.3, 2.4]) {
    P(F0, F1, y, y + 0.07, FD, FD + 0.05, 'metal', YELLOW);
    for (const x of [F0, F1 - 0.05]) P(x, x + 0.05, y, y + 0.07, FD, 0, 'metal', YELLOW);
  }
  for (let x = F0 + 0.17; x < F1 - 0.1; x += 0.17) P(x, x + 0.035, 0, 2.62, FD - 0.01, FD + 0.03, 'metal', YELLOW);
  for (let d = FD + 0.17; d < -0.08; d += 0.17)
    for (const x of [F0, F1 - 0.04]) P(x, x + 0.035, 0, 2.62, d, d + 0.035, 'metal', YELLOW);
  for (const x of [F0, 20.1, 22.1, 24.0, F1 - 0.1]) P(x, x + 0.1, 0, 2.78, FD - 0.03, FD + 0.07, 'metal', YELLOW);
  rombos(22.2, 24.0, 0.2, 2.4, FD - 0.02, 0.3, 0xd2a43c);

  // ---- sign 1: El Mercado Turco ----
  const S = -0.15;
  P(XL, 8.4, 3.98, 5.95, S, 0.1, 'liso', RED);
  for (const y of [4.07, 5.82]) Q(0.25, 8.27, y, y + 0.035, S - 0.012, 'liso', 0xf0dcd8);
  for (const x of [0.25, 8.235]) Q(x, x + 0.035, 4.07, 5.855, S - 0.012, 'liso', 0xf0dcd8);
  const AZ = 0x343f86;
  T(0.6, 2.5, 5.52, 5.74, S, 'IMPORTACIONES', RED, AZ);
  T(0.9, 2.2, 5.28, 5.48, S, 'DE TURQUIA', RED, AZ);
  T(0.5, 2.6, 5.02, 5.18, S, 'ALFOMBRAS, PISOS, MOSAICO', RED, 0xffffff);
  T(0.5, 2.6, 4.82, 4.98, S, 'LAMPARAS PARA EL HOGAR', RED, 0xffffff);
  T(0.5, 2.6, 4.48, 4.7, S, 'VENTAS AL MAYOR', RED, AZ);
  T(0.9, 2.2, 4.22, 4.43, S, 'Y AL DETAL', RED, AZ);
  T(3.2, 3.95, 5.12, 5.7, S, 'EL', RED, 0xffffff);
  T(4.05, 6.75, 5.12, 5.7, S, 'MERCAD', RED, 0xffffff);
  T(4.9, 6.7, 4.55, 5.07, S, 'TURCO', RED, 0xffffff);
  T(3.2, 5.0, 4.18, 4.4, S, 'www.elmercadoturco.com', RED, 0xffffff);
  T(5.4, 7.2, 4.18, 4.44, S, '321 4299091', RED, 0xffffff);
  [[0.5, 0xf2f2f2], [0.45, 0x27438f], [0.28, 0xf4f4f4], [0.19, 0x69a9d6], [0.1, 0x15161a]]
    .forEach((r, i) => disco(7.42, 5.2, r[0], S - 0.015 - i * 0.008, r[1]));

  // ---- sign 2: Amoblando ----
  P(8.68, 12.65, 3.98, 5.9, -0.12, 0.1, 'liso', 0xe9e9e8);
  Q(8.78, 12.5, 4.82, 5.8, -0.135, 'liso', 0x21459a);
  Q(8.78, 12.5, 4.06, 4.78, -0.135, 'liso', RED);
  T(9.1, 12.2, 5.15, 5.65, -0.135, 'Amoblando', 0x21459a, 0xffffff);
  T(10.4, 12.0, 4.88, 5.1, -0.135, 'MUEBLES', 0x21459a, 0xffffff);
  T(9.3, 11.9, 4.42, 4.68, -0.135, 'FABRICA DE MUEBLES', RED, 0xffffff);
  T(9.7, 11.5, 4.13, 4.36, -0.135, 'SALAS - COMEDORES', RED, 0xffffff);

  // ---- sign 3: Muebles Marcos over a blank white lintel ----
  P(12.65, 17.0, 3.9, 4.75, -0.08, 0.1, 'liso', 0xe6e5e2);
  P(12.7, 17.0, 4.75, 6.0, -0.12, 0.1, 'liso', 0xd4745f);
  Q(12.85, 16.85, 4.82, 4.85, -0.135, 'liso', 0xf3e4dc);
  Q(12.85, 16.85, 5.88, 5.91, -0.135, 'liso', 0xf3e4dc);
  disco(13.5, 5.38, 0.36, -0.135, 0xf3e9e2);
  disco(13.5, 5.38, 0.27, -0.145, 0xb9402f);
  T(14.4, 16.0, 5.6, 5.82, -0.12, 'MUEBLES', 0xd4745f, 0xffffff);
  T(14.0, 16.6, 5.12, 5.56, -0.12, 'MARCOS', 0xd4745f, 0xffffff);
  T(14.2, 16.4, 4.89, 5.06, -0.12, 'SALAS - ALCOBAS - COMEDORES', 0xd4745f, 0xffffff);

  // ---- sign 4: Grival / Corona ----
  P(17.3, XR, 3.98, 6.1, -0.14, 0.1, 'liso', 0xe3e8e7);
  Q(17.3, 20.5, 3.98, 6.1, -0.155, 'liso', TEAL);
  const G = (x) => F(x) - 0.155;
  cuad([20.5, 3.98, G(20.5)], [20.6, 3.98, G(20.6)], [21.5, 6.1, G(21.5)], [20.5, 6.1, G(20.5)], 'liso', TEAL);
  for (const y of [4.75, 5.15]) Q(20.7, 21.25, y, y + 0.2, -0.16, 'liso', TEAL);
  Q(23.75, XR, 3.98, 6.1, -0.155, 'liso', BLUE);
  T(17.75, 19.7, 5.38, 5.78, -0.155, 'PUNTO DE', TEAL, 0xffffff);
  T(17.75, 19.7, 4.94, 5.34, -0.155, 'SERVICIO', TEAL, 0xffffff);
  T(17.75, 19.7, 4.6, 4.78, -0.155, 'Línea de atención', TEAL, 0xffffff);
  T(17.75, 19.7, 4.36, 4.57, -0.155, '01 8000 512 030', TEAL, 0xffffff);
  T(21.7, 23.5, 4.3, 4.75, -0.14, 'GRIVAL', 0xe3e8e7, 0x4b9fae);
  T(23.9, 25.6, 4.3, 4.75, -0.155, 'corona', BLUE, 0xffffff);

  // ---- side street facade ----
  caja(0.04, 0.3, 4.0, 4.7, 0.2, ZB, 'liso', 0xdcdcd8);
  caja(0.06, 0.2, 0, 0.55, 0.6, ZB, 'concreto', 0xa9a9a5);
  for (const w of [[0.7, 4.7, 0.9, 3.75], [7.6, 11.4, 0.7, 3.5]]) {
    ventana('izq', w[0], w[1], w[2], w[3], 0.1, { vidrio: 0x30383d, marco: BLACK, nx: 4, ny: 2, saliente: 0.05 });
    for (let z = w[0] + 0.25; z < w[1] - 0.1; z += 0.25) caja(0.04, 0.06, w[2], w[3], z, z + 0.02, 'metal', BLACK);
    for (let y = w[2] + 0.35; y < w[3] - 0.1; y += 0.35) caja(0.04, 0.06, y, y + 0.02, w[0], w[1], 'metal', BLACK);
  }
  pano('izq', 4.95, 7.4, 0.55, 4.0, 0.105, 'liso', 0xc3c5c5);
  // graffiti under the corner window
  for (let i = 0; i < 9; i++) {
    const z = 0.9 + i * 0.42, u = i % 2 ? 0.16 : -0.16;
    cuad([0.05, 0.3 - u, z], [0.05, 0.3 - u, z + 0.08], [0.05, 0.3 + u, z + 0.42], [0.05, 0.3 + u, z + 0.34], 'liso', 0xb5434c);
  }
  // set-back upper parapet with posts
  caja(0.4, 0.6, 4.6, 5.45, 0.4, 8.4, 'concreto', 0xc9c9c4);
  for (let z = 0.6; z < 8.4; z += 1.3) caja(0.32, 0.4, 4.6, 5.6, z, z + 0.1, 'concreto', 0xaaaaa5);
  caja(0.4, 3.2, 4.6, 5.45, 8.4, 8.6, 'concreto', 0xc0c0ba);

  // ---- back ----
  for (const x of [2.5, 7.0, 11.5, 16.0, 20.5])
    ventana('fondo', x, x + 1.6, 2.2, 3.2, ZB, { vidrio: GLASS, marco: STEEL, nx: 2, saliente: 0.04 });

  // ---- roof elements ----
  caja(16.9, 21.4, 4.6, 6.75, 3.95, 4.2, 'concreto', 0xaaa79d);
  caja(16.85, 21.45, 6.75, 6.83, 3.9, 4.25, 'concreto', 0x8e8b82);
  caja(16.9, 17.15, 4.6, 6.4, 4.2, 9.5, 'concreto', 0xb5b2a9);
  caja(22.5, 23.5, 4.6, 5.6, 5.5, 6.5, 'concreto', 0xa5a39c);
  caja(22.6, 23.4, 5.6, 6.5, 5.6, 6.4, 'liso', 0x222426);
  caja(22.75, 23.25, 6.5, 6.6, 5.75, 6.25, 'liso', 0x222426);

  // ---- billboard: yellow mast, truss arm and oblique panel ----
  const MY = 0xe0a83a, mx = 21.0, mz = 9.0;
  caja(mx - 0.27, mx + 0.27, 4.6, 11.8, mz - 0.27, mz + 0.27, 'metal', MY);
  caja(mx - 0.36, mx + 0.36, 11.6, 11.8, mz - 0.36, mz + 0.36, 'metal', MY);
  caja(mx - 0.16, mx + 0.16, 11.8, 14.2, mz - 0.16, mz + 0.16, 'metal', MY);
  const A = [21.4, 8.5], B = [25.4, 2.35];
  const bx = B[0] - A[0], bz = B[1] - A[1], bl = Math.sqrt(bx * bx + bz * bz);
  const nx = bz / bl, nz = -bx / bl; // towards the street, from the left
  const at = (u, y, o) => [A[0] + bx * u + nx * o, y, A[1] + bz * u + nz * o];
  const bq = (u0, u1, y0, y1, o, c) => cuad(at(u0, y0, o), at(u1, y0, o), at(u1, y1, o), at(u0, y1, o), 'liso', c);
  viga([mx, 12.2, mz], at(1, 12.2, 0), 0.14, MY);
  viga([mx, 12.75, mz], at(1, 12.75, 0), 0.08, MY);
  viga([mx, 8.4, mz], at(0.5, 12.2, 0), 0.07, MY);
  viga([mx, 14.1, mz], at(0.3, 12.75, 0), 0.025, STEEL);
  for (let i = 0; i < 9; i++) {
    const u = 0.04 + i * 0.115;
    viga(at(u, 12.2, 0), at(u + 0.055, 12.75, 0), 0.03, MY);
    viga(at(u + 0.055, 12.75, 0), at(u + 0.115 > 1 ? 1 : u + 0.115, 12.2, 0), 0.03, MY);
    viga(at(u, 12.7, 0), at(u, 13.2, 0), 0.04, MY);
  }
  const Y0 = 13.1, Y1 = 17.1;
  bq(0, 1, Y0, Y1, 0.15, 0xe9ecee);
  bq(0, 1, Y0, Y1, -0.15, 0x8b8e8e);
  for (const u of [0, 1]) cuad(at(u, Y0, -0.15), at(u, Y0, 0.15), at(u, Y1, 0.15), at(u, Y1, -0.15), 'liso', 0xc9cccc);
  for (const y of [Y0, Y1]) cuad(at(0, y, -0.15), at(1, y, -0.15), at(1, y, 0.15), at(0, y, 0.15), 'liso', 0xc9cccc);
  bq(0, 1, Y0, Y0 + 0.55, 0.165, 0x252d42);
  bq(0.45, 0.93, Y0 + 0.4, Y0 + 0.8, 0.175, 0xe8cf3c);
  bq(0.5, 0.88, Y0 + 0.54, Y0 + 0.66, 0.185, 0x252d42);
  bq(0.08, 0.3, 16.35, 16.75, 0.165, 0xe8cf3c);
  // copy lines, as blocks of dark lettering
  const lineas = [[0.09, 0.24, 0.08], [0.09, 0.16, 0.08], [0.09, 0.27, 0]];
  lineas.forEach((l, i) => {
    const y = 15.55 - i * 0.55;
    for (let u = 0.05; u < 0.05 + l[0] + l[1] + l[2]; u += 0.032) bq(u, u + 0.022, y, y + 0.36, 0.165, 0x252d42);
  });
  // hydrant, valve and pipes artwork
  bq(0.5, 0.58, 14.1, 15.4, 0.165, 0xb8323a);
  bq(0.48, 0.6, 14.7, 14.95, 0.17, 0xb8323a);
  bq(0.6, 0.74, 14.1, 14.75, 0.165, 0x3478c0);
  bq(0.64, 0.7, 14.75, 15.1, 0.165, 0x3478c0);
  for (let i = 0; i < 4; i++) {
    bq(0.68 + i * 0.045, 0.74 + i * 0.045, 15.2 + i * 0.27, 15.6 + i * 0.27, 0.168 + i * 0.004, i % 2 ? 0x8b969d : 0xaeb8bd);
  }
  bq(0.87, 0.96, 15.9, 16.8, 0.19, 0x30343a);
  bq(0.89, 0.94, 16.1, 16.6, 0.2, 0xe9ecee);
  // lamps on short arms in front of the panel
  for (const u of [0.1, 0.37, 0.64, 0.9]) {
    viga(at(u, 12.3, 0), at(u, 12.45, 0.95), 0.025, STEEL);
    const q = at(u, 12.45, 0.95);
    caja(q[0] - 0.12, q[0] + 0.12, 12.4, 12.58, q[2] - 0.12, q[2] + 0.12, 'metal', BLACK);
  }
}
