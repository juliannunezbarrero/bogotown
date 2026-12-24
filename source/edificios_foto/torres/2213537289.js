export const medidas = { ancho: 108.7, fondo: 23.7, alto: 56.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // d = distancia hacia afuera del plano p
  const S = c => (c === 'frente' || c === 'izq' ? -1 : 1);
  const P = (c, a0, a1, y0, y1, p, d, m, k) => pano(c, a0, a1, y0, y1, p + S(c) * d, m, k);
  const sal = (c, a0, a1, y0, y1, p, d, m, k) => {
    const q = p + S(c) * d, lo = Math.min(p, q), hi = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, k); else caja(lo, hi, y0, y1, a0, a1, m, k);
  };
  // tira de vidrio con una franja de antepecho por piso (f = alto de la franja, desde la losa)
  const col = (c, a0, a1, y0, n, h, p, v, m, k, f) => {
    P(c, a0, a1, y0, y0 + n * h, p, 0.05, 'vidrio', v);
    for (let i = 0; i < n; i++) P(c, a0, a1, y0 + i * h, y0 + i * h + f, p, 0.13, m, k);
  };
  const pil = (c, l, y0, y1, p, m, k) => l.forEach(([a, b]) => P(c, a, b, y0, y1, p, 0.2, m, k));
  const PI = 0xb0a695, PO = 0x958c7d, V = 0x2a3036, LAM = 0x6f7375, VC = 0x55626a, BL = 0xb9b5aa;
  const YP = 10.4, H = 3.4, N = 12, T = YP + N * H, X0 = 14, X1 = 105.6, Z0 = 3, Z1 = 20.6;
  // torre: placa de piedra con las dos caras largas de vidrio y persianas
  caja(X0, X1, 0, 54, Z0, Z1, 'liso', PI);
  [['frente', Z0, X0 + 4, X1 - 9], ['fondo', Z1, X0 + 4, X1 - 6]].forEach(([c, p, a, b]) => {
    P(c, a, b, YP, T, p, 0.05, 'vidrio', V);
    for (let i = 0; i < N; i++) {
      const y = YP + i * H;
      sal(c, a - 0.6, b + (c === 'frente' ? 2.4 : 1), y + 2.55, y + 2.8, p, 1, 'metal', LAM);
      [0.1, 0.65].forEach(d => P(c, a, b, y + d, y + d + 0.27, p, 0.4, 'metal', LAM));
      P(c, a, b, y + 1.95, y + 2.2, p, 0.6, 'metal', LAM);
    }
    for (let k = 1; k < 16; k++) P(c, a + (b - a) * k / 16 - 0.06, a + (b - a) * k / 16 + 0.06, YP, T, p, 0.13, 'metal', 0x454a4e);
    // calados del remate
    for (let k = 0; k < 24; k++) if (k < 9 || k > 13) P(c, a + 3 + k * 3, a + 4.9 + k * 3, T + 0.5, T + 1.7, p, 0.05, 'liso', 0xd2d6d8);
  });
  // caja de vidrio con marco claro, a la derecha del frente
  caja(77, 91, YP + 3 * H, T - 1.4, 1.3, Z0, 'vidrio', VC);
  [[76, 77.2], [90.8, 92]].forEach(([a, b]) => caja(a, b, YP + 3 * H - 1, T - 0.4, 0.7, Z0, 'liso', BL));
  [[YP + 3 * H - 1, YP + 3 * H + 0.1], [T - 1.5, T - 0.4]].forEach(([a, b]) => caja(77.2, 90.8, a, b, 0.7, Z0, 'liso', BL));
  for (let k = 1; k < 6; k++) P('frente', 77.2 + k * 2.27 - 0.06, 77.2 + k * 2.27 + 0.06, YP + 3 * H, T - 1.5, 1.3, 0.08, 'metal', 0x3c4246);
  for (let i = 4; i < N; i++) P('frente', 77.2, 90.8, YP + i * H - 0.2, YP + i * H + 0.15, 1.3, 0.12, 'metal', 0x3c4246);
  aviso('frente', 38, 54, T + 0.2, T + 2.6, Z0 - 0.15, 'VARDÍ', { fondo: PI, tinta: 0x3f4a80 });
  // culatas de piedra: ranura oscura y ventanitas alternadas
  [['izq', X0], ['der', X1]].forEach(([c, p]) => {
    P(c, 11, 12.8, YP, 54, p, 0.05, 'vidrio', V);
    for (let i = 0; i < N; i++) {
      P(c, 6, 6.7, YP + i * H + 0.9, YP + i * H + (i % 2 ? 2.6 : 1.6), p, 0.05, 'vidrio', V);
      P(c, 16, 16.7, YP + i * H + 0.9, YP + i * H + (i % 2 ? 1.6 : 2.6), p, 0.05, 'vidrio', V);
    }
  });
  caja(48, 68, 54, 56.2, 8, 16, 'liso', PO);
  techo(X0 + 0.3, X1 - 0.3, Z0 + 0.3, Z1 - 0.3, 54.05, 'concreto', 0x8b877e);
  // plataforma de dos pisos partida por el acceso
  caja(12, 40, 0, YP - 1, 1.6, 23, 'liso', PI);
  caja(51, 107, 0, YP - 1, 1.6, 22, 'liso', PI);
  caja(40, 51, 0, YP - 1, Z0 + 3, 22, 'liso', PO);
  [[2.4, 40], [51, 108.2]].forEach(([a, b]) => {
    caja(a, b, 4.4, 5.4, 0.2, a < 5 ? 23.4 : 21.6, 'liso', BL);
    caja(a, b, YP - 1.3, YP, 0.2, a < 5 ? 23.4 : 21.6, 'liso', BL);
    caja(a, a + 0.8, 5.4, YP - 1.3, 0.2, 1.6, 'liso', BL);
    caja(b - 0.8, b, 5.4, YP - 1.3, 0.2, 1.6, 'liso', BL);
  });
  caja(40, 51, YP - 1.3, YP, 0.2, 22, 'liso', BL);
  // terraza abierta en la punta izquierda, con pilares y local debajo
  caja(3.2, 12, 0, 4.4, 1.6, 22, 'vidrio', V);
  [[2.6, 1], [2.6, 21.2]].forEach(([x, z]) => caja(x, x + 2, 5.4, YP - 1.3, z, z + 2, 'liso', PI));
  baranda('izq', 3, 21.2, 5.4, 2.7, { alto: 1.05, color: 0xa9b4b8, vidrio: 0x8fa3a8 });
  aviso('izq', 13, 20, 3, 4.1, 3.1, 'FARMACIA', { fondo: 0x1f6b43, tinta: 0xe9ece6 });
  // segundo piso vidriado
  [['frente', 1.6, 13, 39], ['frente', 1.6, 52, 97], ['fondo', 23, 13, 39], ['fondo', 22, 52, 104]].forEach(([c, p, a, b]) => {
    P(c, a, b, 5.5, YP - 1.4, p, 0.05, 'vidrio', 0x4a4a45);
    for (let x = a + 3; x < b; x += 3) P(c, x - 0.06, x + 0.06, 5.5, YP - 1.4, p, 0.12, 'metal', 0x77797a);
  });
  P('der', 3, 20, 5.5, YP - 1.4, 107, 0.05, 'vidrio', 0x4a4a45);
  ventana('frente', 41, 50, 0.2, YP - 1.6, Z0 + 3, { vidrio: 0x3b4238, marco: 0x55585a, nx: 6, ny: 5 });
  // locales
  const L = [['ZONA DIGITAL', 0x26282b], ['REPUESTOS', 0x8d2a26], ['SANTA ROSA', 0x2a3f86], ['AUTOPARTES', 0x26406e], ['TALLER', 0xa8562a], ['PELUQUERÍA', 0x26282b]];
  L.forEach(([t, k], i) => {
    const a = 52 + i * 7.6;
    ventana('frente', a, a + 7.2, 0.2, 3, 1.6, { vidrio: 0x2b3338, marco: 0x4b4e50, nx: 4 });
    aviso('frente', a, a + 7.2, 3.15, 4.3, 1.45, t, { fondo: k, tinta: 0xe8e8e4 });
  });
  [14, 23, 32].forEach(a => ventana('frente', a, a + 7, 0.2, 3.4, 1.6, { vidrio: 0x2b3338, marco: 0x4b4e50, nx: 4 }));
}
