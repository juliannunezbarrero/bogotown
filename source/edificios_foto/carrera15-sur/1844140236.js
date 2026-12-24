export const medidas = { ancho: 59.9, fondo: 20.5, alto: 30.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb3b2ae, PIEDRA2 = 0xa6a5a1, JUNTA = 0x858481, NEGRO = 0x1d2022;
  const AZUL = 0x7f9fc4, VIDRIO = 0x4d5d6b, OSCURO = 0x2a3134, ESMERIL = 0x7c8785;
  const LAMA = 0x3c454d, METAL = 0x8d979c, CELESTE = 0x5a9cc8, TECHO = 0x858582;
  const F = 3.2, Y2 = 7;

  // horizontal soffit seen from below
  const sofito = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  // stone joints on a front-facing pier
  const juntas = (x0, x1, y0, y1, p, nv) => {
    for (let y = y0 + 0.6; y < y1 - 0.1; y += 0.6) pano('frente', x0, x1, y, y + 0.025, p - 0.012, 'liso', JUNTA);
    for (let i = 1; i < nv; i++) {
      const x = x0 + (x1 - x0) * i / nv;
      pano('frente', x - 0.012, x + 0.012, y0, y1, p - 0.012, 'liso', JUNTA);
    }
  };
  // double-height shopfront
  const vitrina = (x0, x1, n, p, base, puertas) => {
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w;
      ventana('frente', a, b, base, 3.2, p, { vidrio: ESMERIL, marco: NEGRO, grosor: 0.06, saliente: 0.06 });
      ventana('frente', a, b, 3.2, 3.8, p, { vidrio: OSCURO, marco: NEGRO, grosor: 0.05, saliente: 0.06 });
      ventana('frente', a, b, 3.8, 6.4, p, { vidrio: OSCURO, marco: NEGRO, grosor: 0.05, saliente: 0.06 });
      ventana('frente', a, b, 6.4, 7, p, { vidrio: NEGRO, marco: NEGRO, grosor: 0.05, saliente: 0.06 });
      if (puertas.indexOf(i) >= 0) {
        const m = (a + b) / 2;
        caja(m - 0.02, m + 0.02, base, 3.2, p - 0.06, p, 'metal', NEGRO);
        caja(m - 0.16, m - 0.12, base + 0.65, base + 1.6, p - 0.12, p, 'metal', 0xc4c8ca);
        caja(m + 0.12, m + 0.16, base + 0.65, base + 1.6, p - 0.12, p, 'metal', 0xc4c8ca);
      }
    }
    caja(x0, x1, 3.17, 3.25, p - 0.18, p, 'metal', METAL);
    caja(x0, x1, 3.76, 3.84, p - 0.18, p, 'metal', METAL);
    caja(x0, x1, 6.36, 6.43, p - 0.14, p, 'metal', METAL);
  };

  // ───────── LEFT BLOCK (x 0–17) ─────────
  caja(0.05, 16.9, 0, 16.8, 0.3, 20.2, 'concreto', PIEDRA2);
  techo(0.9, 16.9, 0.3, 20.2, 16.82, 'liso', TECHO);
  caja(0, 0.9, 0, 17.1, 0, 20.2, 'concreto', PIEDRA);
  juntas(0, 0.9, 0, 17.1, 0, 1);
  caja(15.6, 17, 0, 26.8, 0, 18.4, 'concreto', PIEDRA);
  juntas(15.6, 17, 0, 26.8, 0, 2);
  caja(0.9, 15.6, 0, 0.15, -1.4, 0.3, 'concreto', 0x5e6062);
  vitrina(0.9, 15.6, 7, 0.3, 0.15, [3]);

  // low set-back glazed strip beside the tower
  pano('frente', 0.9, 3.5, 7, 16.9, 0.27, 'vidrio', AZUL);
  for (let i = 1; i < 3; i++) {
    const x = 0.9 + i * 0.87;
    caja(x - 0.02, x + 0.02, 7, 16.9, 0.22, 0.3, 'metal', LAMA);
  }
  caja(0.9, 3.5, 16.75, 17, 0.05, 0.5, 'metal', LAMA);

  // projecting glass tower
  caja(3.5, 15.7, Y2, 26.3, -1, 18, 'vidrio', AZUL);
  sofito(3.3, 15.75, -1.25, 0.3, 6.98, 0xa9aba9);
  caja(3.4, 15.75, 26.2, 26.6, -1.1, 18.1, 'metal', LAMA);
  techo(3.6, 15.6, -0.9, 17.9, 26.62, 'liso', TECHO);
  for (let k = 0; k < 18; k++) {
    const y = Y2 + k * F / 3;
    caja(3.25, 15.75, y, y + 0.11, -1.3, -1, 'metal', LAMA);
    caja(3.25, 3.5, y, y + 0.11, -1, y > 16.8 ? 18 : 0.3, 'metal', LAMA);
    if (y < 16.7) caja(0.9, 3.5, y, y + 0.1, 0.02, 0.3, 'metal', LAMA);
  }
  const wt = 12.2 / 11;
  for (let i = 1; i < 11; i++) {
    const x = 3.5 + i * wt;
    pano('frente', x - 0.018, x + 0.018, Y2, 26.2, -1.015, 'metal', 0x4a5966);
  }
  for (let z = 0.8; z < 17.8; z += 1.3)
    pano('izq', z - 0.018, z + 0.018, 17, 26.2, 3.485, 'metal', 0x4a5966);
  // awning windows left open
  [[1, 2], [7, 2], [1, 6], [2, 6], [3, 6], [5, 6], [7, 10], [8, 10]].forEach(([i, k]) => {
    const a = 3.5 + i * wt, y = Y2 + k * F / 3;
    pano('frente', a + 0.03, a + wt - 0.03, y + 0.15, y + 0.95, -1.02, 'liso', 0x20282e);
    cuad([a + 0.04, y + 0.95, -1.02], [a + wt - 0.04, y + 0.95, -1.02],
      [a + wt - 0.04, y + 0.45, -1.28], [a + 0.04, y + 0.45, -1.28], 'vidrio', 0x9db4cc);
  });

  // ───────── CENTRAL CORE (x 17–28.5) ─────────
  caja(16.95, 17.45, 0, 26.6, 0.5, 18.3, 'liso', 0x25282b);
  for (let y = 0.5; y < 26.4; y += 0.5) pano('frente', 17, 17.4, y, y + 0.05, 0.48, 'liso', 0x3b3f42);
  caja(17.4, 18.6, 0, 28.4, 0, 18.5, 'concreto', PIEDRA);
  juntas(17.4, 18.6, 0, 28.4, 0, 2);
  caja(23, 28.5, 0, 28.4, 0, 20.1, 'concreto', PIEDRA);
  juntas(23, 28.5, 0, 28.4, 0, 5);
  caja(18.6, 23, 0, 28.3, 1.4, 20.1, 'concreto', PIEDRA2);
  techo(17.5, 28.4, 0.1, 18.4, 28.42, 'liso', TECHO);

  // main entrance
  caja(17.4, 23.4, 0, 0.15, -1.4, 0.5, 'concreto', 0x5e6062);
  caja(18.6, 23, 0, 7, 0.5, 1.4, 'liso', NEGRO);
  ventana('frente', 18.6, 23, 0.15, 3.2, 0.5, { vidrio: 0x23292c, marco: NEGRO, nx: 3, ny: 1 });
  pano('frente', 18.7, 22.9, 1.0, 1.25, 0.42, 'liso', 0x8b9594);
  aviso('frente', 18.7, 22.9, 3.25, 3.75, 0.44, 'Carrera 15 82-99', { fondo: 0x17191b, tinta: 0xe8ecee });
  ventana('frente', 18.6, 23, 3.8, 6.3, 0.5, { vidrio: OSCURO, marco: NEGRO, nx: 3, ny: 1 });
  ventana('frente', 18.6, 23, 6.3, 6.95, 0.5, { vidrio: OSCURO, marco: NEGRO, nx: 3, ny: 1 });
  caja(18.6, 23, 3.74, 3.82, 0.3, 0.5, 'metal', METAL);

  // stacked recessed balconies
  for (let k = 0; k < 6; k++) {
    const y = Y2 + k * F;
    caja(18.6, 23, y - 0.2, y + 0.05, 0.1, 1.4, 'concreto', PIEDRA2);
    sofito(18.6, 23, 0.1, 1.4, y - 0.21, 0xa3a4a2);
    ventana('frente', 18.7, 22.9, y + 0.1, y + 2.8, 1.4, { vidrio: 0x34434d, marco: NEGRO, nx: 3, ny: 1 });
    caja(18.6, 23, y - 0.1, y + 0.85, 0.05, 0.12, 'vidrio', CELESTE);
    for (let i = 1; i < 4; i++) {
      const x = 18.6 + i * 1.1;
      caja(x - 0.02, x + 0.02, y - 0.1, y + 1.4, 0.02, 0.1, 'metal', 0x5d6b74);
    }
    caja(18.6, 23, y - 0.14, y - 0.04, -0.08, 0.12, 'metal', LAMA);
    caja(18.6, 23, y + 0.85, y + 0.95, -0.08, 0.12, 'metal', LAMA);
    caja(18.6, 23, y + 1.35, y + 1.45, -0.08, 0.12, 'metal', LAMA);
  }
  caja(18.6, 23, 26.2, 28.4, 0.05, 1.4, 'concreto', PIEDRA);
  sofito(18.6, 23, 0.05, 1.4, 26.19, 0xa3a4a2);

  // Alianza logo
  cuad([26, 6.75, -0.05], [24.5, 4.3, -0.05], [26.2, 5.05, -0.05], [27.5, 4.15, -0.05], 'liso', 0x2f7fd6);
  cuad([24.5, 4.3, -0.06], [26.2, 5.05, -0.06], [26.65, 5.55, -0.06], [25.6, 5.0, -0.06], 'liso', 0x1c4f9c);
  cuad([27.5, 4.15, -0.07], [26.2, 5.05, -0.07], [26.7, 5.6, -0.07], [27.02, 5.35, -0.07], 'liso', 0xb5c43c);
  aviso('frente', 23.6, 27.9, 2.9, 4.05, -0.04, 'Alianza', { fondo: PIEDRA, tinta: 0x17305f });

  // ───────── RIGHT BLOCK (x 28.5–59.9) ─────────
  caja(28.5, 34.5, 0, 7, 2.5, 20.15, 'concreto', PIEDRA2);
  caja(34.5, 59.85, 0, 7, 0.4, 20.2, 'concreto', PIEDRA2);
  caja(28.5, 59.85, 7, 14.6, 0.4, 20.2, 'concreto', PIEDRA2);
  techo(28.5, 59.85, 0.4, 20.2, 14.62, 'liso', TECHO);
  caja(34.5, 38, 0, 7, 0, 3, 'concreto', PIEDRA);
  juntas(34.5, 38, 0, 7, 0, 3);
  caja(58.3, 59.9, 0, 14.75, 0, 20.2, 'concreto', PIEDRA);
  juntas(58.3, 59.9, 0, 7, 0, 2);

  // shopfront on its two steps
  caja(37, 59.9, 0, 0.15, -1.5, 0.4, 'concreto', 0x56585a);
  caja(37, 59.9, 0.15, 0.3, -1.1, 0.4, 'concreto', 0x66686a);
  vitrina(38, 58.3, 9, 0.4, 0.3, [1, 5]);
  aviso('frente', 43.1, 43.9, 2.4, 2.95, 0.32, 'ARRIENDO', { fondo: 0xe9e8e2, tinta: 0x333333 });
  aviso('frente', 52.2, 53, 2.4, 2.95, 0.32, 'ARRIENDO', { fondo: 0xe9e8e2, tinta: 0x333333 });

  // garage entrance and the balcony above it
  pano('frente', 28.8, 34.2, 0, 2.95, 2.47, 'liso', 0x24211f);
  caja(28.5, 28.8, 0, 3, 2.2, 2.5, 'metal', 0x4a4e50);
  caja(34.2, 34.5, 0, 3, 2.2, 2.5, 'metal', 0x4a4e50);
  caja(28.5, 34.5, 2.95, 3.45, 0.7, 2.5, 'concreto', PIEDRA2);
  sofito(28.5, 34.5, 0.7, 2.5, 2.94, 0x8e8f8d);
  aviso('frente', 28.6, 34.4, 3.0, 3.4, 0.68, 'PARQUEADERO', { fondo: 0x8b8f90, tinta: 0x202426 });
  caja(28.5, 34.5, 3.45, 4.4, 0.68, 0.76, 'vidrio', CELESTE);
  for (let i = 0; i <= 5; i++) {
    const x = 28.54 + i * 1.184;
    caja(x - 0.02, x + 0.02, 3.4, 5, 0.66, 0.74, 'metal', 0x5d6b74);
  }
  caja(28.5, 34.5, 4.4, 4.5, 0.56, 0.76, 'metal', LAMA);
  caja(28.5, 34.5, 4.95, 5.05, 0.56, 0.76, 'metal', LAMA);
  ventana('frente', 28.7, 34.3, 3.5, 6.8, 2.5, { vidrio: OSCURO, marco: NEGRO, nx: 5, ny: 1 });

  // projecting office floors: stone bands with ribbon windows
  const X0 = 28.5, X1 = 58.9, N = 27, wp = (X1 - X0) / N;
  caja(X0 + 0.12, X1 - 0.12, 7.1, 14.5, -1.06, 0.4, 'vidrio', VIDRIO);
  sofito(X0, X1, -1.2, 0.4, 6.99, 0xb0b0ad);
  sofito(28.5, 34.5, 0.4, 2.5, 6.99, 0xb0b0ad);
  [[7, 8.4], [10.2, 11.6], [13.4, 14.6]].forEach(([a, b]) => {
    caja(X0, X1, a, b, -1.2, 0.4, 'concreto', PIEDRA);
    if (a > 7) sofito(X0, X1, -1.2, -1.05, a - 0.005, PIEDRA2);
    const m = (a + b) / 2;
    pano('frente', X0, X1, m, m + 0.025, -1.212, 'liso', JUNTA);
    for (let i = 1; i < N; i++) {
      const x = X0 + i * wp;
      pano('frente', x - 0.012, x + 0.012, a, b, -1.212, 'liso', JUNTA);
    }
  });
  [8.4, 11.6].forEach(y => {
    for (let i = 1; i < N; i++) {
      const x = X0 + i * wp;
      caja(x - 0.025, x + 0.025, y, y + 1.8, -1.1, -1.05, 'metal', 0x2c353b);
    }
    [0.3, 1.35, 1.68].forEach(d => {
      caja(X0 - 0.05, X1 + 0.08, y + d, y + d + 0.1, -1.32, -1.05, 'metal', d < 1 ? METAL : LAMA);
      caja(X1 - 0.13, X1 + 0.08, y + d, y + d + 0.1, -1.05, 0.05, 'metal', LAMA);
      caja(X0 - 0.05, X0 + 0.13, y + d, y + d + 0.1, -1.05, 0.05, 'metal', LAMA);
    });
  });
  // open awnings
  [[4, 8.4], [20, 11.6], [7, 11.6]].forEach(([i, y]) =>
    pano('frente', X0 + i * wp + 0.04, X0 + (i + 1) * wp - 0.04, y + 0.03, y + 0.28, -1.08, 'liso', 0x14191c));

  // recessed terrace floor
  const T1 = 57;
  baranda('frente', X0 + 0.05, X1 - 0.05, 14.6, -1.05, { alto: 0.75, color: METAL, vidrio: 0x8fa9b5 });
  baranda('der', -1.05, 0.4, 14.6, X1 - 0.08, { alto: 0.75, color: METAL, vidrio: 0x8fa9b5 });
  caja(X0, T1 - 0.8, 14.6, 16.7, 1.2, 18.2, 'concreto', PIEDRA2);
  const wr = (T1 - 0.8 - X0) / 12;
  for (let i = 0; i < 12; i++)
    ventana('frente', X0 + i * wr, X0 + (i + 1) * wr, 14.7, 16.6, 1.2, { vidrio: 0x2b343b, marco: 0x3a4146, nx: 2, ny: 1 });

  // upper projecting glass volume, three storeys
  const B = 16.6;
  caja(X0, T1, B, B + 0.25, -1.2, 18.5, 'liso', 0x9a9c9c);
  sofito(X0, T1, -1.2, 18.5, B - 0.01, 0xa5a7a6);
  caja(X0 + 0.05, T1 - 0.05, B + 0.2, 26.4, -1.12, 18.4, 'vidrio', AZUL);
  for (let k = 0; k < 3; k++) {
    for (let j = 0; j < 4; j++) {
      const y = B + 0.2 + k * F + j * 0.48;
      caja(X0, T1 + 0.15, y, y + 0.11, -1.4, -1.1, 'metal', LAMA);
      caja(T1 - 0.05, T1 + 0.15, y, y + 0.11, -1.1, 18.4, 'metal', LAMA);
      caja(X0 - 0.12, X0 + 0.05, y, y + 0.11, -1.4, 0.05, 'metal', LAMA);
    }
  }
  const nt = 25, wu = (T1 - X0) / nt;
  for (let i = 1; i < nt; i++) {
    const x = X0 + i * wu;
    pano('frente', x - 0.018, x + 0.018, B + 0.25, 26.4, -1.135, 'metal', 0x4a5966);
  }
  for (let z = 0; z < 18; z += 1.2)
    pano('der', z - 0.018, z + 0.018, B + 0.25, 26.4, T1 - 0.035, 'metal', 0x4a5966);

  // stone crown with sign
  caja(X0, T1 + 0.15, 26.4, 28.4, -1.4, 18.6, 'concreto', PIEDRA);
  sofito(X0, T1 + 0.15, -1.4, -1.1, 26.39, PIEDRA2);
  sofito(T1 - 0.05, T1 + 0.15, -1.1, 18.6, 26.39, PIEDRA2);
  pano('frente', X0, T1 + 0.15, 27.4, 27.425, -1.412, 'liso', JUNTA);
  for (let i = 1; i < 13; i++) {
    const x = X0 + i * 2.2;
    pano('frente', x - 0.012, x + 0.012, 26.4, 28.4, -1.412, 'liso', JUNTA);
  }
  aviso('frente', 52.6, 56.7, 26.8, 28.05, -1.43, 'Alianza', { fondo: PIEDRA, tinta: 0x3c4650 });
  techo(X0 + 0.2, T1, -1.2, 18.4, 28.42, 'liso', TECHO);

  // ───────── ROOF PLANT ─────────
  caja(17.6, 27.5, 28.3, 30.3, 5, 14, 'concreto', PIEDRA2);
  techo(17.7, 27.4, 5.1, 13.9, 30.32, 'liso', TECHO);
  ventana('frente', 20, 21, 28.45, 30.1, 5, { vidrio: 0x3a4044, marco: 0x55595b });
  for (let i = 0; i < 4; i++) caja(34 + i * 4.5, 36.5 + i * 4.5, 28.35, 29.6, 8, 10.5, 'metal', 0x9a9e9f);
  caja(8, 11, 26.5, 27.7, 8, 11, 'metal', 0x9a9e9f);

  // ───────── BACK ─────────
  const op = { vidrio: VIDRIO, marco: 0x4a5257, nx: 2, ny: 1 };
  rejilla(1.2, 16.6, 0.6, 16.6, 5, 5, (a, b, y0, y1) => ventana('fondo', a, b, y0, y1, 20.2, op), { margenX: 0.35, margenY: 0.7 });
  rejilla(29.2, 34.3, 3.8, 7, 2, 1, (a, b, y0, y1) => ventana('fondo', a, b, y0, y1, 20.15, op), { margenX: 0.35, margenY: 0.7 });
  rejilla(35, 58, 0.6, 7, 7, 2, (a, b, y0, y1) => ventana('fondo', a, b, y0, y1, 20.2, op), { margenX: 0.35, margenY: 0.7 });
  rejilla(29.2, 58, 7.4, 13.8, 9, 2, (a, b, y0, y1) => ventana('fondo', a, b, y0, y1, 20.2, op), { margenX: 0.3, margenY: 0.6 });
  rejilla(18.8, 28.2, 7, 26.2, 3, 6, (a, b, y0, y1) => ventana('fondo', a, b, y0, y1, 20.1, op), { margenX: 0.6, margenY: 0.8 });
  rejilla(29, 56.6, B + 0.3, 26.4, 9, 3, (a, b, y0, y1) => ventana('fondo', a, b, y0, y1, 18.4, op), { margenX: 0.1, margenY: 0.4 });
  rejilla(3.8, 15.4, 17, 26.2, 4, 3, (a, b, y0, y1) => ventana('fondo', a, b, y0, y1, 18, op), { margenX: 0.1, margenY: 0.4 });
}
