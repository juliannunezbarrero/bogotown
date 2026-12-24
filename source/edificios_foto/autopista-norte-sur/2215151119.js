export const medidas = { ancho: 51.4, fondo: 37, alto: 9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The street front is slightly oblique to the lot: z grows with x
  const Z = (x) => 0.0895 * x + 0.25;
  const R = (z) => 51.1 - 0.0679 * (z - 4.82);

  const BLANCO = 0xdcdcd8, GRIS = 0x9b9d9c, OSCURO = 0x5e5e5c, BANDA = 0x7f8182;
  const MARCO = 0xb4b7b6, VID = 0x3b4442, VIDBAJO = 0x4a504f, HIERRO = 0x55504c;

  // four-sided prism with vertical walls
  const prisma = (p, y0, y1, mat, col) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, col);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  };
  // box that follows the oblique front, between offsets d0 and d1
  const ob = (a, b, y0, y1, d0, d1, mat, col) =>
    prisma([[a, Z(a) + d0], [b, Z(b) + d0], [b, Z(b) + d1], [a, Z(a) + d1]], y0, y1, mat, col);

  // ---------- main body ----------
  caja(1, 48.4, 0, 4.3, 6, 36.4, 'concreto', 0x8c8c88);
  prisma([[0.6, Z(0.6) + 0.4], [50.8, Z(50.8) + 0.4], [48.7, 36.5], [0.6, 36.5]], 0, 4.4, 'concreto', 0x83837f);

  // ---------- glazing on the front ----------
  const vidriera = (a, b, n, alto, franja) => {
    const w = (b - a) / n;
    ob(a, b, 0, 0.15, 0.05, 0.4, 'concreto', 0x8f8f8b);
    ob(a, b, 1.92, 2.0, 0.08, 0.4, 'metal', MARCO);
    for (let i = 0; i < n; i++) {
      const x0 = a + i * w, x1 = x0 + w, p = Z((x0 + x1) / 2) + 0.2;
      ventana('frente', x0, x1, 0.15, 1.93, p, {vidrio: VIDBAJO, marco: MARCO, grosor: 0.05});
      ventana('frente', x0, x1, 1.99, franja || alto, p, {vidrio: VID, marco: MARCO, grosor: 0.05});
      if (franja) ventana('frente', x0, x1, franja, alto, p, {vidrio: 0x7b8385, marco: MARCO, grosor: 0.05});
    }
  };
  const columna = (c, alto) => ob(c - 0.16, c + 0.16, 0, alto, 0, 0.4, 'liso', BLANCO);

  // dark section, left
  vidriera(0.5, 2.94, 2, 3.5, 0);
  vidriera(3.26, 8.84, 4, 3.5, 0);
  vidriera(9.16, 14.74, 4, 3.5, 0);
  vidriera(15.06, 20.9, 4, 3.5, 0);
  columna(3.1, 3.5); columna(9, 3.5); columna(14.9, 3.5);
  caja(0.3, 0.5, 0, 3.5, 0.32, 0.56, 'metal', MARCO);
  ob(0.25, 22.3, 3.5, 4.55, 0, 0.4, 'concreto', OSCURO);
  ob(0.25, 21.7, 4.55, 4.6, 0, 0.4, 'concreto', 0x777775);
  // patches of lost render on the fascia
  ob(9.9, 10.5, 4.3, 4.54, -0.02, 0.02, 'liso', 0xb9b6aa);
  ob(18.2, 18.9, 4.25, 4.54, -0.02, 0.02, 'liso', 0xc4c1b6);

  // ---------- white section ----------
  ob(20.9, 23.1, 0, 3.5, 0, 0.4, 'liso', BLANCO);
  ob(24.8, 27, 0, 3.5, 0, 0.4, 'liso', BLANCO);
  ob(23.1, 24.8, 2.05, 3.5, 0, 0.4, 'liso', BLANCO);
  ob(23.1, 24.8, 0, 0.15, 0, 0.4, 'liso', BLANCO);
  ob(23.0, 24.9, 2.05, 2.13, -0.05, 0.05, 'liso', 0xc6c5c0);
  ventana('frente', 23.1, 24.8, 0.15, 2.05, Z(23.95) + 0.22, {vidrio: 0x2e3433, marco: 0x8d8f8d, nx: 2});
  ob(21.7, 22.3, 4.55, 6.3, 0, 0.4, 'concreto', 0xb9bab7);
  ob(22.3, 26, 3.5, 4.6, 0, 0.4, 'liso', BLANCO);
  ob(22.3, 26, 4.6, 6.3, 0, 0.4, 'concreto', 0xc3c4c1);
  ob(26, 31.8, 3.5, 4.75, 0, 0.4, 'liso', BLANCO);
  ob(30.4, 31.8, 0, 3.5, 0, 0.4, 'liso', BLANCO);
  ob(31.8, 51.1, 4.1, 4.75, 0, 0.4, 'liso', BLANCO);
  ob(26, 51.1, 4.75, 5.3, 0, 0.4, 'concreto', BANDA);
  ob(26, 45.6, 5.3, 6.3, 0, 0.4, 'concreto', 0xa7a9a8);
  ob(45.6, 46.9, 5.3, 6.12, 0, 0.4, 'concreto', 0xa0a2a1);
  ob(46.9, 51.1, 5.3, 6.25, 0, 0.4, 'concreto', 0xa7a9a8);

  // vertical metal ribs
  for (let i = 0; i < 40; i++) {
    const x = 26.3 + i * 0.63;
    caja(x, x + 0.06, x > 31.8 ? 3.45 : 3.62, 6.25, Z(x) - 0.1, Z(x) + 0.03, 'metal', 0xb9bbb9);
  }

  // entrance with transoms
  ob(27, 30.4, 0, 0.08, 0.02, 0.4, 'concreto', 0x8f8f8b);
  ob(27, 27.12, 0.08, 3.5, 0.02, 0.4, 'liso', 0xcfcfca);
  ob(30.28, 30.4, 0.08, 3.5, 0.02, 0.4, 'liso', 0xcfcfca);
  ob(27.12, 30.28, 3.08, 3.18, 0.06, 0.4, 'liso', 0xcfcfca);
  ob(27.12, 30.28, 2.3, 2.42, 0.06, 0.4, 'liso', 0xcfcfca);
  ob(28.15, 29.45, 0.08, 2.3, 0.14, 0.4, 'liso', 0xa9acab);
  for (let i = 0; i < 3; i++) {
    const x0 = 27.12 + i * 1.0533, x1 = x0 + 1.0533, p = Z((x0 + x1) / 2) + 0.24;
    ventana('frente', x0, x1, 3.18, 3.5, p, {vidrio: VID, marco: 0xcfcfca, grosor: 0.05});
    ventana('frente', x0, x1, 2.42, 3.08, p, {vidrio: 0x353c40, marco: 0xcfcfca, grosor: 0.05});
  }
  ventana('frente', 27.12, 28.15, 0.08, 2.3, Z(27.6) + 0.24, {vidrio: 0x2f3534, marco: MARCO});
  ventana('frente', 29.45, 30.28, 0.08, 2.3, Z(29.9) + 0.24, {vidrio: 0x2f3534, marco: MARCO});

  // showroom, right
  vidriera(31.8, 37.34, 4, 4.1, 3.45);
  vidriera(37.66, 43.14, 4, 4.1, 3.45);
  vidriera(43.46, 45, 1, 4.1, 3.45);
  vidriera(47.56, 50.8, 2, 4.1, 3.45);
  columna(37.5, 4.1); columna(43.3, 4.1); columna(47.4, 4.1);
  ob(50.8, 51.1, 0, 4.1, 0, 0.4, 'liso', BLANCO);
  // double door
  ob(45, 45.1, 0, 4.1, 0.04, 0.4, 'liso', BLANCO);
  ob(45.1, 47.24, 2.6, 2.72, 0.04, 0.4, 'liso', BLANCO);
  ventana('frente', 45.1, 47.24, 0.03, 2.6, Z(46.17) + 0.24, {vidrio: 0x46504f, marco: 0xd5d6d3, grosor: 0.1, nx: 2});
  ventana('frente', 45.1, 47.24, 2.72, 4.1, Z(46.17) + 0.24, {vidrio: 0x7b8385, marco: MARCO, nx: 2});

  // ---------- upper screen of the dark section ----------
  const panel = (a, b, y1) => {
    ob(a, b, 4.58, y1, 0.06, 0.22, 'concreto', GRIS);
    const n = Math.max(1, Math.round((b - a) / 1.1));
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x, x + 0.03, 4.6, y1, Z(x) + 0.04, Z(x) + 0.09, 'concreto', 0x7b7d7c);
    }
  };
  const marcoAbierto = (a, b) => {
    ob(a, b, 5.88, 5.95, 0.1, 0.17, 'metal', HIERRO);
    ob(a, b, 5.22, 5.28, 0.1, 0.17, 'metal', HIERRO);
    const n = Math.max(1, Math.round((b - a) / 1.0));
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.06) * i / n;
      caja(x, x + 0.06, 4.55, 5.95, Z(x) + 0.1, Z(x) + 0.17, 'metal', HIERRO);
    }
  };
  panel(0.27, 1.1, 6.15);
  marcoAbierto(1.1, 2.2);
  panel(2.2, 3.6, 6.0);
  marcoAbierto(3.6, 4.2);
  panel(4.2, 11.2, 6.0);
  marcoAbierto(11.2, 14.5);
  panel(14.5, 20.3, 6.0);
  marcoAbierto(20.3, 21.7);

  // ---------- left side (side street) ----------
  caja(0.25, 0.65, 3.5, 4.55, 0.67, 21.5, 'concreto', OSCURO);
  caja(0.27, 0.65, 0, 0.15, 0.56, 21.4, 'concreto', 0x8f8f8b);
  caja(0.33, 0.65, 1.92, 2.0, 0.56, 21.4, 'metal', MARCO);
  const cz = [0.4, 4.3, 10.2, 15.8, 21.5];
  for (let k = 0; k < 4; k++) {
    const a = cz[k] + 0.16, b = cz[k + 1] - 0.16;
    if (k > 0) caja(0.25, 0.65, 0, 3.5, cz[k] - 0.16, cz[k] + 0.16, 'liso', BLANCO);
    const n = k === 0 ? 3 : 4;
    for (let i = 0; i < n; i++) {
      const z0 = a + (b - a) * i / n, z1 = a + (b - a) * (i + 1) / n;
      ventana('izq', z0, z1, 0.15, 1.93, 0.46, {vidrio: VIDBAJO, marco: MARCO, grosor: 0.05});
      ventana('izq', z0, z1, 1.99, 3.5, 0.46, {vidrio: VID, marco: MARCO, grosor: 0.05});
    }
  }
  // side upper screen
  caja(0.31, 0.47, 4.55, 6.15, 0.5, 2.8, 'concreto', 0x8f9190);
  caja(0.35, 0.42, 5.88, 5.95, 2.8, 7.5, 'metal', HIERRO);
  caja(0.35, 0.42, 5.22, 5.28, 2.8, 7.5, 'metal', HIERRO);
  for (let i = 0; i < 5; i++) caja(0.35, 0.42, 4.55, 5.95, 2.85 + i * 1.12, 2.91 + i * 1.12, 'metal', HIERRO);
  caja(0.31, 0.47, 4.55, 6.0, 7.5, 12, 'concreto', 0x858785);
  caja(0.31, 0.47, 4.55, 5.75, 12, 16.5, 'concreto', 0xa19f97);
  caja(0.31, 0.47, 4.55, 5.5, 16.5, 21.5, 'concreto', 0x949389);
  // white side wall
  caja(0.25, 0.65, 0, 4.0, 21.34, 36.4, 'liso', BLANCO);
  caja(0.25, 0.65, 4.0, 5.2, 21.5, 36.4, 'concreto', 0x9a9a95);
  caja(0.22, 0.3, 0, 3.05, 29.4, 32.6, 'metal', 0x7d8183);
  for (let i = 1; i < 6; i++) caja(0.21, 0.24, i * 0.5, i * 0.5 + 0.04, 29.4, 32.6, 'metal', 0x63676a);
  aviso('izq', 29.0, 33.0, 3.15, 3.95, 0.22, 'SERVICIO', {fondo: 0xc4323a, tinta: 0xffffff});

  // ---------- right party wall and back ----------
  prisma([[R(5.24) - 0.4, 5.24], [R(5.24), 5.24], [R(36.4), 36.4], [R(36.4) - 0.4, 36.4]], 0, 5.2, 'concreto', 0xb5b4ae);
  caja(0.25, 48.9, 0, 5.2, 36.4, 36.8, 'concreto', 0xaaa9a3);
  rejilla(3, 46, 2.7, 3.7, 8, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 1.2, a1 - 1.2, y0, y1, 36.8, {vidrio: VID, marco: 0x8d8f8d, nx: 3});
  }, {margenX: 0, margenY: 0});

  // ---------- roof: low fibre-cement naves behind the parapets ----------
  const nave = (z0, z1) => {
    const m = (z0 + z1) / 2, h = 5.15;
    inclinado(1.2, 48.3, 4.4, z0, h, m, 'concreto', 0x9c9a93);
    inclinado(1.2, 48.3, h, m, 4.4, z1, 'concreto', 0x928f88);
    for (const x of [1.2, 48.3]) {
      cuad([x, 4.38, z0], [x, h, m - 0.05], [x, h, m + 0.05], [x, 4.38, z1], 'concreto', 0x8c8a84);
    }
    caja(1.2, 48.3, h - 0.06, h + 0.05, m - 0.15, m + 0.15, 'metal', 0x85857f);
    for (let i = 0; i < 6; i++) {
      const x = 5 + i * 7.6;
      inclinado(x, x + 1.1, 4.5, z0 + 0.8, h - 0.02, m - 0.6, 'vidrio', 0xb8c4c4);
    }
  };
  nave(12, 24);
  nave(24, 36);
  techo(1, 48.5, 6, 11.9, 4.42, 'concreto', 0x77756f);
  caja(8, 9.6, 4.4, 5.3, 8, 9.2, 'metal', 0xa5a8a7);
  caja(33, 34.8, 4.4, 5.4, 8.5, 9.8, 'metal', 0xa5a8a7);

  // ---------- empty sign tower ----------
  const TA = 22.7, TB = 24.7, TC = 0x6b6f72;
  for (const x of [TA, TB]) {
    caja(x, x + 0.09, 3.3, 9, Z(x) - 0.1, Z(x) + 0.02, 'metal', TC);
    caja(x, x + 0.07, 4.4, 9, Z(x) + 1.1, Z(x) + 1.18, 'metal', 0x6d5f50);
    for (const y of [6.8, 7.8, 8.92]) {
      caja(x, x + 0.06, y, y + 0.07, Z(x) - 0.04, Z(x) + 1.15, 'metal', 0x6d5f50);
    }
  }
  for (const y of [3.85, 6.5, 7.65, 8.92]) ob(TA, TB + 0.09, y, y + 0.07, -0.09, -0.01, 'metal', TC);
  for (const y of [6.8, 7.8, 8.92]) ob(TA, TB + 0.07, y, y + 0.07, 1.1, 1.17, 'metal', 0x6d5f50);

  // ---------- signs ----------
  const cartel = (a, b, y0, y1, t, fondo, tinta) =>
    aviso('frente', a, b, y0, y1, Z(a) + 0.04, t, {fondo: fondo, tinta: tinta});
  cartel(0.65, 1.25, 1.98, 3.0, 'RV', 0x2748a8, 0xffffff);
  cartel(1.25, 2.9, 2.66, 3.0, '311 5734621', 0xf0f0f0, 0xc8252e);
  cartel(1.25, 2.9, 2.32, 2.66, '322 8630024', 0xf0f0f0, 0x2748a8);
  cartel(1.25, 2.9, 1.98, 2.32, 'VENDE/ARRIENDA', 0xc8252e, 0xffffff);
  const vende = (a, y) => {
    cartel(a, a + 0.9, y + 0.33, y + 0.6, 'VENDE', 0xc8252e, 0xffffff);
    cartel(a, a + 0.9, y, y + 0.33, '646 0477', 0xf0f0f0, 0x2748a8);
  };
  vende(10.0, 1.98);
  vende(15.4, 1.98);
  vende(27.15, 2.42);
  vende(35.0, 2.1);
  cartel(10.95, 11.75, 1.98, 3.45, 'SWIFT', 0x1d4353, 0xffffff);
  cartel(11.78, 12.6, 1.98, 3.45, 'SUZUKI', 0x1d4353, 0xffffff);
  cartel(31.9, 33.6, 2.5, 3.42, 'CITROËN', 0xd23a35, 0xffffff);
  cartel(31.9, 33.6, 1.7, 2.5, 'SUVs', 0xd23a35, 0xffffff);
  cartel(33.62, 34.5, 1.98, 3.42, 'CITROËN', 0xe6e4e2, 0xb03a38);
  // faded blue panel on the white tower wall
  ob(23.05, 23.95, 4.65, 4.95, -0.03, 0.02, 'liso', 0x2450b0);
  ob(23.05, 23.95, 5.05, 5.4, -0.03, 0.02, 'liso', 0x4a68a8);

  // ---------- graffiti: outlined slanted letters following the facade ----------
  const graf = (a, b, y0, y1, n, d, borde, relleno, hueco) => {
    const w = (b - a) / n;
    const q = (x0, x1, ya, yb, s, dd, col) => cuad(
      [x0, ya, Z(x0) + dd], [x1, ya + s * 0.5, Z(x1) + dd],
      [x1 - Math.abs(s), yb, Z(x1 - Math.abs(s)) + dd], [x0 + Math.abs(s) * 0.5, yb - Math.abs(s) * 0.6, Z(x0 + Math.abs(s) * 0.5) + dd],
      'liso', col);
    for (let i = 0; i < n; i++) {
      const s = 0.1 * Math.sin(i * 2.3 + a), x0 = a + i * w, x1 = x0 + w;
      const lo = y0 + 0.07 * (1 + Math.sin(i * 1.7 + a)), hi = y1 - 0.06 * (1 + Math.cos(i * 2.9 + a));
      q(x0, x1, lo, hi, s, d, borde);
      q(x0 + 0.06, x1 - 0.06, lo + 0.07, hi - 0.07, s, d - 0.008, relleno);
      const m = (lo + hi) / 2, c = (x0 + x1) / 2;
      q(c - w * 0.08, c + w * 0.1, m + 0.12, hi - 0.22, s * 0.3, d - 0.016, hueco);
      q(c - w * 0.1, c + w * 0.07, lo + 0.17, m - 0.1, s * 0.3, d - 0.016, hueco);
    }
  };
  const NEG = 0x1d1e20, PLA = 0xa0a4a5;
  graf(0.75, 2.0, 0.5, 2.0, 2, 0.06, 0xd5dad8, 0x7d8584, NEG);
  graf(3.4, 8.6, 0.35, 2.05, 7, 0.06, NEG, PLA, NEG);
  graf(9.4, 10.6, 0.4, 2.0, 2, 0.06, 0xc9d6d4, 0x6f7675, NEG);
  graf(11.0, 14.3, 0.45, 2.0, 5, 0.06, 0xc4dbe2, 0x5d6264, NEG);
  graf(15.2, 16.5, 0.5, 2.0, 2, 0.06, NEG, 0xb2b5b6, NEG);
  ob(16.6, 17.9, 0.05, 1.95, 0.04, 0.3, 'liso', 0xc2bcae);
  graf(18.1, 20.7, 0.4, 2.05, 4, 0.06, 0x6fa3cf, 0xb8ab2c, 0x5c5a22);
  graf(21.0, 22.7, 0.4, 1.6, 4, -0.03, 0x7a2f63, 0xaaa3a8, NEG);
  graf(21.1, 22.6, 2.15, 3.2, 3, -0.03, 0x8e4a66, 0x3a3a3f, 0xdcdcd8);
  graf(22.5, 25.6, 2.55, 3.8, 5, -0.03, 0x1f3038, 0x5f9bb0, 0x274653);
  graf(23.3, 25.0, 5.55, 6.15, 3, -0.03, NEG, 0xd8d8d5, NEG);
  graf(24.95, 26.5, 0.35, 1.8, 3, -0.03, 0x8a8c8c, NEG, 0xc9cac8);
  graf(28.2, 29.4, 0.4, 1.9, 3, 0.1, 0x2a2c33, 0x9b9fa8, NEG);
  graf(6.6, 8.6, 3.65, 4.75, 5, -0.03, 0xe2e4e4, NEG, 0xd0d4d6);
  graf(32.1, 34.6, 0.4, 1.95, 4, 0.06, 0xd9942c, 0xa29fae, NEG);
  graf(34.7, 37.1, 0.4, 2.0, 5, 0.06, 0xd9942c, 0x2a2b2b, 0x71a05c);
  graf(37.9, 40.3, 0.4, 1.98, 3, 0.06, 0x69a77d, 0x8f9391, NEG);
  graf(37.9, 42.9, 1.99, 3.3, 4, 0.06, 0x9fb94c, 0x8073ad, 0x35304f);
  graf(41.8, 43.0, 0.4, 1.98, 2, 0.06, 0xbfc7c7, NEG, 0x59b3b0);
  graf(43.55, 44.9, 0.4, 1.98, 2, 0.06, 0xbfc7c7, NEG, 0x59b3b0);
  graf(47.8, 50.5, 0.4, 1.98, 4, 0.06, 0x2b4a4a, 0x6bb0a8, NEG);
}
