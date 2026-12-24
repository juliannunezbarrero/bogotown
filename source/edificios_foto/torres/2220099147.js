export const medidas = { ancho: 35.7, fondo: 21.3, alto: 52.6 };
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
  const CR = 0xbdb5a0, CR2 = 0x9c9582, V = 0x33414e, AN = 0x2b3743, AL = 0x9aa0a2, VC = 0x5f7078;
  const Y0 = 3.6, H = 2.9, N = 16, T = Y0 + N * H, Z0 = 5.9, Z1 = 16.1;
  caja(2.5, 34, 0, T, Z0, Z1, 'liso', CR);
  // caras angostas: muro cortina entre machones claros
  [['izq', 2.5, Y0], ['der', 34, Y0]].forEach(([c, p, y]) => {
    col(c, 8.4, 14.8, y, N, H, p, V, 'liso', AN, 1);
    col(c, 6.7, 7.6, y, N, H, p, V, 'liso', AN, 1);
    pil(c, [0, 1, 2, 3, 4].map(k => [8.36 + k * 1.58, 8.46 + k * 1.58]), y, T - 0.4, p, 'metal', AL);
  });
  // caras largas: machón, ranura con losas y dos paños de vidrio
  [['frente', Z0], ['fondo', Z1]].forEach(([c, p]) => {
    col(c, 6, 9, 7.5, 14, H, p, 0x252b30, 'liso', CR2, 0.5);
    [[10.5, 20.5], [22.5, 32.5]].forEach(([a, b]) => {
      col(c, a, b, 7.5, 14, H, p, V, 'liso', AN, 1);
      pil(c, [1, 2, 3, 4, 5].map(k => [a + (b - a) * k / 6 - 0.06, a + (b - a) * k / 6 + 0.06]), 7.5, T - 0.4, p, 'metal', AL);
    });
  });
  caja(12, 24, T, T + 2.6, 7.5, 14.5, 'liso', CR2);
  techo(2.7, 33.8, 6.1, 15.9, T + 0.05, 'concreto', 0x8b887f);
  // ala norte de cuatro pisos: marco claro con vidrio
  caja(1, 35.6, 0, 16.4, Z1, 21.2, 'liso', CR);
  col('der', 16.6, 20.7, 5, 3, 3.3, 35.6, V, 'liso', AN, 0.9);
  col('izq', 16.6, 20.7, 5, 3, 3.3, 1, V, 'liso', 0x6a5548, 0.9);
  sal('der', 16.1, 21.2, 15, 16.4, 35.6, 0.1, 'liso', CR);
  // ala sur baja con locales
  caja(1.7, 34.9, 0, 7.4, 0.6, Z0, 'liso', CR2);
  col('frente', 3, 33.5, 4, 1, 3, 0.6, V, 'liso', CR2, 0.7);
  rejilla(2.5, 34, 0, 4, 6, 1, (a, b) => ventana('frente', a, b, 0.2, 3.1, 0.6, { vidrio: VC, marco: 0x4a4d4f, nx: 2 }), { margenX: 0.3, margenY: 0 });
  P('der', 1, 5.6, 5.2, 7, 34.9, 0.05, 'vidrio', V);
  ventana('der', 1, 5.6, 0.2, 3, 34.9, { vidrio: VC, marco: 0x4a4d4f, nx: 3 });
  aviso('der', 1, 5.6, 3.3, 4.8, 35, 'SUBWAY', { fondo: 0x1d6b3a, tinta: 0xf2d33a });
  ventana('der', 6.6, 15.4, 0.2, 3.3, 34, { vidrio: 0x2a3036, marco: 0x4a4d4f, nx: 5 });
  ventana('der', 16.6, 20.7, 0.2, 2.9, 35.6, { vidrio: VC, marco: 0x4a4d4f, nx: 3 });
  aviso('der', 16.6, 20.7, 3.1, 4.5, 35.65, 'Pandebono', { fondo: 0xd9d5cb, tinta: 0x7a2f55 });
}
