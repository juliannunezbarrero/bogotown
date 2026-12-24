export const medidas = { ancho: 23.4, fondo: 31.6, alto: 53.4 };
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
  const CR = 0xbdb6a4, CR2 = 0x9d9685, PAN = 0x6f6f65, V = 0x35404a, VC = 0x6f8a90;
  const YP = 15, H = 2.77, N = 13, T = YP + N * H;
  // plataforma y torre
  caja(0, 23.4, 0, YP, 0.9, 31.2, 'liso', CR);
  caja(2.5, 14, YP, T, 3.5, 27.5, 'liso', CR);
  caja(0.3, 2.5, YP, T, 3.5, 11, 'liso', CR);
  caja(0.3, 2.5, YP, T, 15, 27.5, 'liso', CR);
  caja(0.3, 2.5, T - 2.6, T, 11, 15, 'liso', CR);
  // caras angostas: ventana corrida con tableros grises alternados
  const tablero = (c, a0, a1, y0, n, p, k) => {
    col(c, a0, a1, y0, n, H, p, V, 'liso', CR, 1.15);
    const w = (a1 - a0) / (2 * k);
    for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) {
      const a = a0 + w * (2 * j + (i % 2 ? 1.1 : 0.15));
      P(c, a, a + w * 0.72, y0 + i * H + 0.35, y0 + i * H + H, p, 0.2, 'liso', PAN);
    }
  };
  tablero('frente', 0.9, 13.5, YP, N, 3.5, 2);
  tablero('fondo', 0.9, 13.5, YP, N, 27.5, 2);
  tablero('frente', 0.6, 22.8, 6.7, 3, 0.9, 4);
  tablero('fondo', 0.6, 22.8, 4, 4, 31.2, 4);
  // costado sur ciego: ranura vertical con una ventanita por piso
  P('izq', 11, 15, YP, T - 2.6, 2.5, 0.05, 'liso', CR2);
  for (let i = 0; i < N - 1; i++) P('izq', 12.2, 13.9, YP + i * H + 1, YP + i * H + 2.2, 2.5, 0.12, 'vidrio', V);
  for (let i = 0; i < N; i++) P('der', 14.5, 16, YP + i * H + 1, YP + i * H + 2.2, 14, 0.06, 'vidrio', V);
  // primer piso vidriado de doble altura bajo la losa clara
  sal('frente', 0, 23.4, 5.6, 6.7, 0.9, 0.85, 'liso', 0xc6c1b3);
  rejilla(0.6, 22.8, 0, 5.6, 6, 1, (a, b) => ventana('frente', a, b, 0.3, 5.5, 0.9, { vidrio: VC, marco: 0x55606a, nx: 2, ny: 2 }), { margenX: 0.05, margenY: 0 });
  aviso('frente', 9, 15, 4.2, 5.1, 0.78, 'acueducto', { fondo: VC, tinta: 0x3a4a50 });
  techo(0.3, 23.1, 1.2, 30.9, YP + 0.05, 'concreto', 0x8d8a82);
  caja(4, 12, T, T + 2.3, 9, 19, 'liso', CR2);
}
