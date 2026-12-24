export const medidas = { ancho: 34.5, fondo: 27.5, alto: 52.6 };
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
  const GR = 0x6f7577, GO = 0x4d5560, NA = 0x9a5433, NO = 0x80482f, V = 0x66757e, VO = 0x39434b, BAR = 0x8d979c;
  const Y0 = 3.6, H = 2.74, N = 17, T = Y0 + N * H;
  // cuerpo hundido y volúmenes que sobresalen; entre ellos quedan las ranuras con balcones
  caja(1, 33.4, 0, T, 1.2, 26.3, 'liso', GO);
  [9, 16.8].forEach(z => [0.1, 32.4].forEach(x => caja(x, x + 2, T, T + 1.4, z, z + 1.9, 'ladrillo', NA)));
  [[0.1, 9.8], [24.8, 34.4]].forEach(([a, b]) => [[0, 6], [21.6, 27.5]].forEach(([c, d]) => caja(a, b, 0, T, c, d, 'liso', GR)));
  caja(12.5, 22.1, 0, T + 0.8, 0.1, 3, 'ladrillo', NA);
  caja(12.5, 22.1, 0, T + 0.8, 24.5, 27.4, 'ladrillo', NA);
  caja(0.1, 2, 0, T, 9, 18.7, 'liso', GR);
  caja(32.4, 34.4, 0, T, 9, 18.7, 'liso', GR);
  // oriente y occidente (caras largas): ladrillo con ventanas y machones grises
  [['frente', 0, 0.1], ['fondo', 27.5, 27.4]].forEach(([c, p, q]) => {
    [0.1, 24.8].forEach(a => {
      P(c, a + (a < 5 ? 2.4 : 0), a + (a < 5 ? 9.7 : 7.2), Y0, T, p, 0.03, 'ladrillo', NO);
      [a < 5 ? 3 : 0.8, a < 5 ? 6.8 : 4.6].forEach(b => col(c, a + b, a + b + 2.1, Y0, N, H, p, V, 'ladrillo', NA, 1.1));
      P(c, a + (a < 5 ? 5.4 : 3.2), a + (a < 5 ? 6.4 : 4.2), Y0, T, p, 0.2, 'liso', GR);
    });
    [13.3, 19.2].forEach(a => col(c, a, a + 2.1, Y0, N, H, q, V, 'ladrillo', NO, 1.1));
    P(c, 16.4, 18.2, Y0, T + 0.8, q, 0.2, 'liso', GR);
    [[9.8, 12.5], [22.1, 24.8]].forEach(([a, b]) => {
      const w = c === 'frente' ? 1.2 : 26.3;
      col(c, a, b, Y0, N, H, w, VO, 'liso', NO, 1);
    });
  });
  // norte y sur: gris liso en las puntas, ventanales, balcones y machones naranja
  [['der', 34.4, 33.4], ['izq', 0.1, 1]].forEach(([c, p, w]) => {
    [[3.6, 5.9], [21.7, 24], [11.2, 13.6]].forEach(([a, b]) => col(c, a, b, Y0, N, H, p, V, 'liso', GO, 0.85));
    [[9, 10.9], [16.8, 18.7]].forEach(([a, b]) => {
      sal(c, a, b, 0, T + 1.4, p, 0.1, 'ladrillo', NA);
      for (let i = 0; i < N; i++) P(c, a + 0.55, b - 0.45, Y0 + i * H + 1, Y0 + i * H + 2.3, p + S(c) * 0.1, 0.06, 'vidrio', V);
    });
    [[6, 9, w], [18.7, 21.6, w], [13.8, 16.6, p]].forEach(([a, b, q], j) => {
      P(c, a, b, Y0, T - 0.6, q, 0.05, 'vidrio', VO);
      for (let i = 0; i < N; i++) {
        const y = Y0 + i * H;
        if (j < 2) { P(c, a, b, y - 0.15, y + 0.2, p, -0.05, 'liso', GR); P(c, a, b, y + 0.35, y + 1.05, p, -0.05, 'metal', BAR); }
        else P(c, a, b, y - 0.1, y + 1, p, 0.13, 'metal', BAR);
      }
    });
  });
  // primer piso
  rejilla(1.5, 33, 0, 3.4, 7, 1, (a, b, y0, y1, i) => { if (i % 2 === 0) ventana('frente', a, b, 0.4, 2.9, i === 4 || i === 2 ? 0.1 : 0, { vidrio: 0x2c343a, marco: 0x3a3d3f, nx: 3 }); }, { margenX: 0.7, margenY: 0 });
  sal('frente', 13.5, 21, 2.95, 3.3, 0.1, 1.2, 'concreto', 0x8f8c86);
  caja(12, 22, T, T + 2.4, 9, 18, 'ladrillo', NO);
  techo(2.2, 32.3, 3.1, 24.4, T + 0.05, 'concreto', 0x83817c);
}
