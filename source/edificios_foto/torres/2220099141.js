export const medidas = { ancho: 44.6, fondo: 47.7, alto: 78.4 };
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
  const LA = 0x8f785e, LO = 0x755f49, V = 0x343d46, VC = 0x77888f, LOSA = 0x5d5a55, MET = 0xa3a49f;
  const YP = 13.6, H = 3, YM = YP + 11 * H, T = YP + 20 * H;
  // torre en dos cuerpos: el de abajo sobresale y deja un hombro
  caja(2, 22.6, 0, YM, 11, 34.5, 'ladrillo', LA);
  caja(2, 20.6, YM, T, 11, 32, 'ladrillo', LA);
  caja(20.6, 22.6, YM, YM + 6 * H, 13, 24, 'ladrillo', LA);
  // mirador de vidrio en la esquina, a las dos calles
  col('izq', 11.3, 15.2, YP, 20, H, 2, VC, 'metal', MET, 0.7);
  col('frente', 2.3, 5.6, YP, 20, H, 11, VC, 'metal', MET, 0.7);
  // balcones oscuros en pila entre marcos de ladrillo
  const balcones = (c, a0, a1, p, y0, n) => {
    P(c, a0, a1, y0, y0 + n * H, p, 0.05, 'vidrio', V);
    for (let i = 0; i < n; i++) sal(c, a0, a1, y0 + i * H, y0 + i * H + 0.95, p, 0.55, 'metal', LOSA);
  };
  balcones('izq', 16.6, 23, 2, YP, 20);
  balcones('izq', 24.4, 30.4, 2, YP, 20);
  col('izq', 32.4, 34, YP, 11, H, 2, V, 'ladrillo', LA, 1);
  balcones('frente', 7, 12.6, 11, YP, 20);
  col('frente', 14, 16, YP, 20, H, 11, V, 'ladrillo', LA, 1.3);
  col('frente', 17.6, 19.6, YP, 20, H, 11, V, 'ladrillo', LA, 1.3);
  // marcos horizontales que agrupan pisos
  [YP + 5 * H, YM, YP + 16 * H, T].forEach(y => {
    sal('izq', 15.6, 31.4, y - 0.7, y + 0.7, 2, 0.75, 'ladrillo', LA);
    sal('frente', 6, 20.4, y - 0.7, y + 0.7, 11, 0.75, 'ladrillo', LA);
  });
  [[15.6, 16.6], [23, 24.4], [30.4, 31.4]].forEach(([a, b]) => sal('izq', a, b, YP, T, 2, 0.75, 'ladrillo', LA));
  // sur y occidente: ladrillo con columnas de ventanas
  [[4, 6.4], [8.4, 10], [14, 17.6]].forEach(([a, b]) => {
    col('fondo', a, b, YP, 11, H, 34.5, V, 'ladrillo', LA, 1.2);
    col('fondo', a, b, YM, 9, H, 32, V, 'ladrillo', LA, 1.2);
  });
  [[26, 28.4], [30, 31.4]].forEach(([a, b]) => {
    col('der', a, b, YP, 11, H, 22.6, V, 'ladrillo', LA, 1.2);
    col('der', a, b, YM, 9, H, 20.6, V, 'ladrillo', LA, 1.2);
  });
  col('der', 15, 21, YP, 17, H, 22.6, V, 'ladrillo', LA, 1.2);
  // corona de marcos abiertos
  [[2, 11], [19.4, 11], [2, 30.8], [19.4, 30.8], [2, 21], [10.5, 11]].forEach(([x, z]) => caja(x, x + 1.2, T, 77.4, z, z + 1.2, 'ladrillo', LA));
  caja(2, 20.6, 77.2, 78.4, 11, 12.2, 'ladrillo', LA);
  caja(2, 20.6, 77.2, 78.4, 30.8, 32, 'ladrillo', LA);
  caja(2, 3.2, 77.2, 78.4, 12.2, 30.8, 'ladrillo', LA);
  caja(19.4, 20.6, 77.2, 78.4, 12.2, 30.8, 'ladrillo', LA);
  caja(8, 16, T, T + 2.6, 16, 26, 'ladrillo', LO);
  // plataforma
  caja(3.4, 32, 0, YP, 13.4, 47.2, 'ladrillo', LA);
  caja(11, 43.4, 0, 10.4, 2.6, 13.4, 'ladrillo', LA);
  techo(3.6, 31.8, 34.7, 47, YP + 0.05, 'concreto', 0x8a8478);
  techo(11.2, 43.2, 2.8, 13.2, 10.45, 'concreto', 0x8a8478);
  for (let i = 0; i < 3; i++) {
    P('izq', 35.5, 46.4, 4.6 + i * 3, 6.4 + i * 3, 3.4, 0.05, 'vidrio', V);
    P('fondo', 5, 30.5, 4.6 + i * 3, 6.4 + i * 3, 47.2, 0.05, 'vidrio', V);
    sal('izq', 34.6, 47.2, 3.4 + i * 3, 4.3 + i * 3, 3.4, 0.7, 'ladrillo', LA);
  }
  rejilla(12, 42.6, 0, 5, 6, 1, (a, b) => ventana('frente', a, b, 0.2, 4.2, 2.6, { vidrio: V, marco: 0x3b3a38, nx: 3 }), { margenX: 0.4, margenY: 0 });
  P('frente', 12, 24, 6, 8.6, 2.6, 0.05, 'vidrio', V);
  aviso('frente', 30, 41, 6.4, 8.4, 2.5, 'TÁCTICA', { fondo: LA, tinta: 0x2b2a28 });
  // esquina en vidrio con columnas altas
  P('frente', 3, 11, 0.2, YP - 1, 11, 0.05, 'vidrio', V);
  P('izq', 12, 34, 0.2, YP - 1, 2, 0.05, 'vidrio', V);
  [4.6, 8.6].forEach(y => { P('frente', 2.4, 11, y, y + 0.5, 11, 0.13, 'metal', MET); P('izq', 11.4, 34.4, y, y + 0.5, 2, 0.13, 'metal', MET); });
  [14, 21, 28].forEach(z => caja(1.2, 2.1, 0, YP, z, z + 0.9, 'concreto', 0x9c978c));
  caja(1.2, 2.4, 0, YP, 10.2, 11.4, 'concreto', 0x9c978c);
}
