export const medidas = { ancho: 50.8, fondo: 45.2, alto: 92.4 };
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
  const LA = 0xa9704c, LP = 0xa88b74, OS = 0x34373a, BL = 0xb9b2a6, V = 0x3a4752, VC = 0x5f7a8c;
  const YP = 22, H = 2.8, N = 24, T = YP + N * H, NB = N - 3, YB = YP + NB * H;
  caja(7, 29, YP, T, 6, 30, 'ladrillo', LA);
  // costado (sur y norte): franja gris en la esquina, ventanas y pilas de balcones oscuros
  const costado = (c, p) => {
    P(c, 6, 8.8, YP, YB, p, 0.05, 'liso', OS);
    [[9.7, 11.7], [16, 18], [21.8, 23.6]].forEach(([a, b]) => col(c, a, b, YP, N, H, p, V, 'ladrillo', LA, 1.35));
    [[12.6, 15.2], [18.8, 21], [24.4, 26.6]].forEach(([a, b]) => {
      P(c, a, b, YP, YB, p, 0.05, 'vidrio', VC);
      for (let i = 0; i < NB; i++) P(c, a, b, YP + i * H, YP + i * H + 1.15, p, 0.3, 'liso', OS);
      for (let i = NB; i < N; i++) P(c, a + 0.4, b - 0.4, YP + i * H + 1.35, YP + i * H + 2.6, p, 0.05, 'vidrio', V);
    });
    for (let i = 0; i < NB; i++) sal(c, 27.4, 30, YP + i * H, YP + i * H + 1.1, p, 0.7, 'liso', OS);
    P(c, 27.4, 30, YP, YB, p, 0.05, 'vidrio', VC);
  };
  costado('der', 29);
  costado('izq', 7);
  // occidente: bandas claras corridas de lado a lado
  col('frente', 8.2, 27.8, YP, NB, H, 6, V, 'liso', BL, 1.15);
  pil('frente', [[12.6, 13.4], [17.6, 18.4], [22.6, 23.4]], YP, YB, 6, 'liso', OS);
  for (let i = NB; i < N; i++) for (let k = 0; k < 5; k++) P('frente', 9 + k * 4, 11 + k * 4, YP + i * H + 1.2, YP + i * H + 2.6, 6, 0.05, 'vidrio', V);
  // oriente: ladrillo con pilas de balcones claros al centro
  [[8.4, 10.6], [25.4, 27.6]].forEach(([a, b]) => col('fondo', a, b, YP, N, H, 30, V, 'ladrillo', LA, 1.35));
  [[12, 16.6], [19.4, 24]].forEach(([a, b]) => {
    P('fondo', a, b, YP, YB, 30, 0.05, 'vidrio', V);
    for (let i = 0; i < NB; i++) sal('fondo', a, b, YP + i * H, YP + i * H + 1, 30, 0.6, 'liso', BL);
  });
  // remate en ladrillo
  caja(9, 25.5, T, 92.4, 9, 27, 'ladrillo', LA);
  // plataforma
  caja(2.6, 22, 0, YP, 2.4, 37, 'ladrillo', LP);
  caja(22, 43.6, 0, YP, 4.8, 37, 'ladrillo', LP);
  caja(43.6, 50.6, 0, YP, 5, 13.9, 'ladrillo', LP);
  caja(43.6, 50.6, 0, YP, 22.2, 30.6, 'ladrillo', LP);
  techo(2.8, 43.4, 5, 36.8, YP + 0.05, 'concreto', 0x86827a);
  const F = 3.35, Y1 = 5.2;
  [[4, 21, 2.4], [23.5, 42, 4.8]].forEach(([a, b, p]) => {
    P('frente', a, b, Y1, YP - 1.4, p, 0.05, 'vidrio', OS);
    for (let i = 0; i < 5; i++) P('frente', a, b, Y1 + i * F - 0.1, Y1 + i * F + 1.2, p, 0.2, 'ladrillo', LP);
    P('frente', (a + b) / 2 - 0.9, (a + b) / 2 + 0.9, Y1, YP, p, 0.28, 'ladrillo', LP);
  });
  // calle 34: marcos de ladrillo naranja con tableros negros y ventanas claras
  P('izq', 2.4, 37, Y1, YP, 2.6, 0.05, 'ladrillo', LA);
  P('izq', 4, 18.6, Y1 + 1, YP - 1.4, 2.6, 0.12, 'liso', 0x292a2c);
  P('izq', 21, 35.6, Y1 + 1, YP - 1.4, 2.6, 0.12, 'liso', 0x292a2c);
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < 5; k++) P('izq', 5 + k * 2.8, 6.7 + k * 2.8, 7.3 + i * F, 9 + i * F, 2.6, 0.2, 'vidrio', 0x8b9aa2);
    P('izq', 21, 35.6, 7 + i * F, 7.6 + i * F, 2.6, 0.2, 'metal', 0x9b9c9a);
  }
  for (let i = 0; i < 5; i++) P('fondo', 5, 41, Y1 + 0.8 + i * F, Y1 + 2.4 + i * F, 37, 0.05, 'vidrio', V);
  rejilla(3, 36.6, 0, Y1, 7, 1, (a, b) => ventana('izq', a, b, 0.2, 4.6, 2.6, { vidrio: 0x2b3a44, marco: 0x4b5257, nx: 3, ny: 2 }), { margenX: 0.2, margenY: 0 });
  rejilla(3.4, 21.6, 0, Y1, 4, 1, (a, b) => ventana('frente', a, b, 0.2, 4.4, 2.4, { vidrio: 0x2b3a44, marco: 0x4b5257, nx: 2 }), { margenX: 0.3, margenY: 0 });
  rejilla(23, 43, 0, Y1, 4, 1, (a, b) => ventana('frente', a, b, 0.2, 4.4, 4.8, { vidrio: 0x2b3a44, marco: 0x4b5257, nx: 2 }), { margenX: 0.3, margenY: 0 });
}
