export const medidas = { ancho: 41.2, fondo: 21.2, alto: 43.4 };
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
  const LA = 0xa98a62, NE = 0x2a2c30, V = 0x55656f, VC = 0x8197a6, NAR = 0xb8432a, BAR = 0x9fb0b8;
  const Y0 = 6.6, H = 2.7, yp = i => Y0 + i * H, NF = 11; // 11 pisos rectos y dos retirados
  caja(0.1, 41.1, Y0, yp(NF), 1.2, 21, 'ladrillo', LA);
  // remate escalonado hacia las puntas y hacia atrás
  caja(2.6, 38.4, yp(NF), yp(NF + 1), 2.6, 17.6, 'ladrillo', LA);
  caja(6, 34.6, yp(NF + 1), yp(NF + 2), 4, 17.6, 'ladrillo', LA);
  caja(12, 28, yp(NF + 2), 43.4, 7, 17.6, 'ladrillo', LA);
  // frente: franja de ladrillo o negra por piso, de lado a lado
  P('frente', 0.3, 40.9, Y0, yp(NF), 1.2, 0.05, 'vidrio', V);
  for (let i = 0; i < NF; i++) {
    const osc = i === 5 || i === 7 || i === 9;
    sal('frente', 0.1, 41.1, yp(i) - 0.15, yp(i) + 0.9, 1.2, 1.1, osc ? 'liso' : 'ladrillo', osc ? NE : LA);
    P('frente', 11.6, 34.4, yp(i) + 0.9, yp(i) + 1.3, 1.2, 1, 'vidrio', BAR);
    if (i > 1) [15.5, 21, 26.5, 31.5].forEach((x, k) => P('frente', x + (i % 2) * 1.6, x + (i % 2) * 1.6 + 0.8, yp(i) + 0.9, yp(i) + H - 0.15, 1.2, 0.35, 'liso', NAR));
  }
  // miradores de vidrio en las dos puntas, con machones negros
  [[0.3, 9.6], [36, 40.9]].forEach(([a, b]) => {
    P('frente', a, b, Y0, yp(NF), 1.2, 0.9, 'vidrio', VC);
    const n = Math.round((b - a) / 1.6);
    for (let k = 1; k < n; k++) P('frente', a + (b - a) * k / n - 0.06, a + (b - a) * k / n + 0.06, Y0, yp(NF), 1.2, 0.98, 'metal', NE);
  });
  [[9.6, 11.6], [34.4, 36]].forEach(([a, b]) => P('frente', a, b, Y0, yp(NF), 1.2, 0.6, 'liso', NE));
  // costados: la mitad de adelante con balcones, la de atrás en ladrillo
  [['izq', 0.1], ['der', 41.1]].forEach(([c, p]) => {
    P(c, 1.2, 14.5, Y0, yp(NF), p, 0.05, 'vidrio', V);
    for (let i = 0; i < NF; i++) {
      const osc = i === 5 || i === 7 || i === 9;
      P(c, 1.2, 14.5, yp(i) - 0.15, yp(i) + 0.9, p, 0.14, osc ? 'liso' : 'ladrillo', osc ? NE : LA);
      P(c, 7 + (i % 2) * 2, 8 + (i % 2) * 2, yp(i) + 0.9, yp(i) + H - 0.15, p, 0.1, 'liso', NAR);
    }
    pilar(c, p);
    for (let i = 0; i < NF; i += 1) P(c, 16.4, 17.8, yp(i) + 1.1, yp(i) + 2.1, p, 0.05, 'vidrio', V);
  });
  function pilar(c, p) { P(c, 4.4, 5.4, Y0, yp(NF), p, 0.2, 'liso', NE); P(c, 13.5, 14.5, Y0, yp(NF), p, 0.2, 'liso', NE); }
  // pisos retirados
  [[NF, 2.6, 38.4, 2.6], [NF + 1, 6, 34.6, 4]].forEach(([i, a, b, p]) => {
    P('frente', a + 0.4, b - 0.4, yp(i) + 0.3, yp(i) + 2.2, p, 0.05, 'vidrio', V);
    for (let x = a + 3; x < b - 2; x += 4.6) P('frente', x, x + 1.3, yp(i), yp(i) + 2.4, p, 0.13, 'liso', NE);
    for (let x = a + 5.6; x < b - 2; x += 9.2) caja(x, x + 0.25, yp(i), yp(i) + 1.8, p - 1.1, p, 'liso', NAR);
    P('izq', 5, 14, yp(i) + 0.9, yp(i) + 2.2, a, 0.05, 'vidrio', V);
    P('der', 5, 14, yp(i) + 0.9, yp(i) + 2.2, b, 0.05, 'vidrio', V);
  });
  baranda('frente', 0.4, 40.8, yp(NF), 0.3, { alto: 1, color: BAR, vidrio: BAR });
  techo(0.1, 41.1, 0.15, 2.6, yp(NF) - 0.02, 'concreto', 0x8a857b);
  // atrás: cuerpo bajo de ladrillo con dos pisos negros y ventanas; arriba muro casi ciego
  for (let i = 0; i < 7; i++) {
    if (i === 4 || i === 5) P('fondo', 6, 36, yp(i), yp(i + 1), 21, 0.04, 'liso', NE);
    for (let k = 0; k < 9; k++) P('fondo', 3 + k * 4, 4.4 + k * 4 + (k % 3 === 1 ? 0.8 : 0), yp(i) + 0.9, yp(i) + 2.2, 21, 0.1, 'vidrio', V);
  }
  [[10, 11], [29.5, 30.5]].forEach(([a, b]) => P('fondo', a, b, yp(7), yp(NF), 21, 0.04, 'liso', NE));
  for (let i = 7; i < NF; i++) [[2, 3.4], [5.2, 6.2], [7.4, 9.8], [31, 33.4], [35, 36], [38, 39.2]].forEach(([a, b]) => P('fondo', a, b, yp(i) + 0.9, yp(i) + 2.2, 21, 0.06, 'vidrio', V));
  // base negra con locales
  caja(0.1, 41.1, 0, Y0, 0.9, 14.5, 'liso', NE);
  caja(0.1, 41.1, 0, Y0, 14.5, 21, 'ladrillo', LA);
  sal('frente', 0.1, 41.1, 3.4, 3.9, 0.9, 0.7, 'concreto', 0x77736b);
  rejilla(0.4, 40.8, 0, 3.4, 8, 1, (a, b) => ventana('frente', a, b, 0.2, 3.2, 0.9, { vidrio: 0x3a464c, marco: 0x55585a, nx: 3 }), { margenX: 0.25, margenY: 0 });
  P('frente', 0.6, 40.6, 4.2, 6, 0.9, 0.05, 'vidrio', V);
  [['izq', 0.1], ['der', 41.1]].forEach(([c, p]) => { ventana(c, 1.5, 7.5, 0.2, 3.2, p, { vidrio: 0x3a464c, marco: 0x55585a, nx: 4 }); P(c, 1.5, 14, 4.2, 6, p, 0.05, 'vidrio', V); });
}
