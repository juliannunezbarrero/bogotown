export const medidas = { ancho: 39.6, fondo: 24, alto: 47.2 };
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
  const LA = 0xa5603f, LO = 0x8a4e34, V = 0x6b7a83, VO = 0x343b40, RJ = 0x8f8b80, NE = 0x2b2c2d;
  const Y0 = 8.6, H = 2.7, N = 13, T = Y0 + N * H, NA = 10, TA = Y0 + NA * H;
  caja(10.7, 24.5, 0, T, 2.4, 24, 'ladrillo', LA);
  caja(24.5, 39.4, 0, T, 1.2, 24, 'ladrillo', LA);
  caja(0.2, 10.7, 0, TA, 2, 24, 'ladrillo', LA);
  // ventanas sueltas: tira de vidrio y muro de ladrillo por piso
  const vent = (c, l, n, p) => l.forEach(([a, b]) => col(c, a, b, Y0, n, H, p, V, 'ladrillo', LA, 0.95));
  // balcones de ladrillo en pila
  const balcon = (c, a, b, n, p, d) => {
    P(c, a, b, Y0, Y0 + n * H, p, 0.05, 'vidrio', VO);
    for (let i = 0; i < n; i++) sal(c, a, b, Y0 + i * H - 0.15, Y0 + i * H + 0.85, p, d, 'ladrillo', LO);
  };
  // frente a la transversal 22A
  vent('frente', [[36.2, 38.2], [28.6, 30.4]], N, 1.2);
  balcon('frente', 31.2, 35.4, N, 1.2, 1.1);
  balcon('frente', 24.9, 28, N, 1.2, 1.1);
  vent('frente', [[21.6, 23.6], [12, 14]], N, 2.4);
  balcon('frente', 15.2, 20.4, N, 2.4, 1.1);
  vent('frente', [[7.8, 9.8]], NA, 2);
  balcon('frente', 1.4, 6.4, NA, 2, 1.1);
  // costado de la diagonal 61B
  vent('der', [[2, 5], [8.6, 11.4], [12.8, 15.6], [18.4, 21]], N, 39.4);
  balcon('der', 5.6, 7.8, N, 39.4, 0.35);
  for (let i = 5; i < N; i++) P('der', 16.6, 17.3, Y0 + i * H + 1.3, Y0 + i * H + 2, 39.4, 0.05, 'vidrio', VO);
  // atrás y sur: dos columnas de ventanas por cuerpo
  vent('fondo', [[2, 4.4], [6.4, 8.8]], NA, 24);
  vent('fondo', [[13, 15.4], [18, 20.4], [26, 28.4], [30.5, 32.9], [35.4, 37.8]], N, 24);
  vent('izq', [[4, 6], [10, 11.4], [14.6, 16], [19.4, 21.8]], NA, 0.2);
  [6, 12, 18].forEach(z => { for (let i = NA; i < N; i++) P('izq', z, z + 2, Y0 + i * H + 0.95, Y0 + i * H + H, 10.7, 0.05, 'vidrio', V); });
  // pérgola oscura sobre el ala baja
  [2.2, 12, 22.6].forEach(z => caja(0.6, 10.7, TA + 2.3, TA + 2.6, z, z + 0.4, 'metal', NE));
  [1.2, 4, 7].forEach(x => caja(x, x + 0.3, TA + 2.6, TA + 2.85, 2, 23.4, 'metal', NE));
  [2.2, 12, 22.6].forEach(z => caja(0.6, 0.9, TA, TA + 2.3, z, z + 0.4, 'metal', NE));
  // zócalo: parqueaderos con celosía y local en la esquina
  [['der', 39.4, [[2, 4.6], [9, 14.6], [17, 21.6]]], ['frente', 1.2, [[27, 30], [33, 37.4]]], ['frente', 2, [[2, 8.6]]]].forEach(([c, p, l]) => l.forEach(([a, b]) => [4.2, 6.5].forEach(y => {
    P(c, a, b, y, y + 1.6, p, 0.05, 'liso', RJ);
    P(c, a, b, y + 0.45, y + 0.7, p, 0.1, 'liso', 0x3a3935);
    P(c, a, b, y + 1, y + 1.25, p, 0.1, 'liso', 0x3a3935);
  })));
  [[1.4, 6], [6.6, 11.2], [11.8, 16.4]].forEach(([a, b]) => ventana('der', a, b, 0.3, 2.9, 39.4, { vidrio: 0x3b4d4a, marco: 0x9a9c9a, nx: 3 }));
  [[33.6, 38.6], [27.6, 32.6]].forEach(([a, b]) => ventana('frente', a, b, 0.3, 2.9, 1.2, { vidrio: 0x3b4d4a, marco: 0x9a9c9a, nx: 3 }));
  ventana('frente', 16, 20, 0.1, 2.9, 2.4, { vidrio: 0x2b3236, marco: 0x3a3a3a, nx: 2 });
  sal('der', 1.2, 23.8, 3.2, 3.6, 39.4, 0.15, 'concreto', 0x9a9488);
  sal('frente', 24.5, 39.4, 3.2, 3.6, 1.2, 0.15, 'concreto', 0x9a9488);
  caja(20, 30, T, 47.2, 8, 18, 'ladrillo', LO);
  techo(10.9, 39.2, 2.6, 23.8, T + 0.05, 'concreto', 0x857f76);
}
