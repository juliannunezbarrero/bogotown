export const medidas = { ancho: 46.7, fondo: 85.8, alto: 80 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const S = c => (c === 'frente' || c === 'izq' ? -1 : 1);
  // volumen pegado a la cara c, que sale d metros del plano p
  const bulto = (c, a0, a1, y0, y1, p, d, m, k) => {
    const q = p + S(c) * d, lo = Math.min(p, q), hi = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, k); else caja(lo, hi, y0, y1, a0, a1, m, k);
  };
  const hoja = (c, a0, a1, y0, y1, p, o, m, k) => pano(c, a0, a1, y0, y1, p + S(c) * o, m, k);
  // columna o cinta de ventanas: una lámina de vidrio y una franja de muro entre pisos
  const tira = (c, a0, a1, y0, n, h, p, v0, v1, m, k, vid) => {
    hoja(c, a0, a1, y0, y0 + n * h, p, 0.04, 'vidrio', vid);
    for (let i = 0; i <= n; i++) hoja(c, a0, a1, i ? y0 + (i - 1) * h + v1 : y0, i < n ? y0 + i * h + v0 : y0 + n * h, p, 0.12, m, k);
  };
  // pila de balcones: vidrio detrás y una losa con antepecho por piso
  const balc = (c, a0, a1, y0, n, h, p, d, alto, m, k, vid) => {
    hoja(c, a0, a1, y0, y0 + n * h, p, 0.04, 'vidrio', vid);
    for (let i = 0; i < n; i++) bulto(c, a0, a1, y0 + i * h - 0.2, y0 + i * h + alto, p, d, m, k);
  };
  // Oikos Infinitum: dos torres grises unidas por un cuerpo oscuro, sobre plataforma comercial
  const C = 0x96979a, B = 0xaeaeac, G = 0x5d5f64, O = 0x33353a, VID = 0x46525b, MET = 0x85888c, TE = 0x6e6f70;
  const h = 2.7, Y = 9.4, N = 22, T = Y + N * h, TB = Y + 10 * h, TM = Y + 18 * h;
  // plataforma: vidrio abajo y lámina ondulada arriba
  caja(0.4, 31.4, 0, 9, 0.6, 10.6, 'metal', MET);
  caja(16.8, 45.6, 0, 9, 10.6, 71, 'metal', MET);
  caja(0.8, 45.4, 0, 9, 71, 85.2, 'metal', MET);
  [[0.8, 85.4, 'fondo', 45.2]].forEach(q => hoja(q[2], q[0], q[3], 0.3, 4.6, 85.2, 0.06, 'vidrio', VID));
  ventana('frente', 0.8, 31, 0.2, 5.4, 0.6, { vidrio: 0x4b5a62, marco: 0x26282a, grosor: 0.14, nx: 9, ny: 2 });
  for (let i = 0; i < 10; i++) hoja('frente', 1.2 + i * 3.05, 2 + i * 3.05, 5.7, 9, 0.6, 0.1, 'liso', 0x5f6266);
  hoja('der', 12, 40, 0.3, 4.4, 45.6, 0.06, 'vidrio', VID);
  hoja('der', 42, 70, 0.3, 4.4, 45.6, 0.06, 'vidrio', 0x8f7a2e);
  hoja('der', 11, 70.6, 4.4, 5, 45.6, 0.1, 'liso', O);
  aviso('der', 44, 60, 6, 8, 45.6, 'OIKOS INFINITUM', { fondo: 0x85888c, tinta: 0xe8e8e8 });
  // torre norte, con cuerpo bajo al frente y prisma oscuro en la punta
  caja(17.4, 40, 9, T + 1, 14, 33, 'liso', C);
  caja(18, 41, 9, TB, 11, 14, 'liso', C);
  caja(40, 45, 9, TB, 14.6, 30, 'liso', O);
  // cuerpo de unión
  caja(18.4, 32, 9, T - 2, 33, 50, 'liso', O);
  // torre sur
  caja(17.4, 41.6, 9, T + 1, 50, 68.8, 'liso', C);
  caja(41.6, 45.2, 9, TM, 60, 68.4, 'liso', O);
  // puntos fijos oscuros que sobresalen
  caja(28, 35, T, 79, 19, 28, 'liso', O);
  caja(27, 34, T, 77, 54, 63, 'liso', O);
  techo(17.8, 39.6, 14.4, 32.6, T + 1.03, 'concreto', TE);
  techo(17.8, 41.2, 50.4, 68.4, T + 1.03, 'concreto', TE);
  const v = (c, a, b, p, y, n, k) => tira(c, a, b, y, n, h, p, 0.95, 2.3, 'liso', k, VID);
  // faja ajedrezada blanca y negra
  const ajedrez = (c, a, p) => {
    hoja(c, a, a + 2.4, Y, T, p, 0.05, 'liso', B);
    for (let i = 0; i < N; i++) { const q = a + (i % 2) * 1.2; hoja(c, q, q + 1.2, Y + i * h, Y + i * h + 2.1, p, 0.14, 'vidrio', 0x22262b); }
  };
  // costado occidental
  v('der', 14.8, 20, 40, TB, 12, G); v('der', 21.4, 25, 40, TB, 12, C); v('der', 27.4, 32.4, 40, TB, 12, G);
  v('der', 33.8, 40, 32, Y, N - 1, C); v('der', 43, 49.4, 32, Y, N - 1, C); ajedrez('der', 40.3, 32);
  v('der', 50.6, 57, 41.6, Y, N, C); ajedrez('der', 57.4, 41.6);
  v('der', 60.4, 68.2, 41.6, TM, 4, C);
  // frente hacia la Calle 59
  v('frente', 19, 24, 11, Y, 9, C); v('frente', 25.6, 30.6, 11, Y, 9, G); v('frente', 32.4, 39.6, 11, Y, 9, C);
  v('frente', 18.4, 24, 14, TB, 12, C); hoja('frente', 25, 28.6, TB, T + 1, 14, 0.06, 'liso', O); v('frente', 30, 39, 14, TB, 12, G);
  // caras enfrentadas al patio
  v('fondo', 33.4, 39, 33, Y, N, G); v('frente', 33.4, 40.6, 50, Y, N, G);
  // fondo hacia la Calle 58
  v('fondo', 19, 25, 68.8, Y, N, C); hoja('fondo', 26, 29.4, Y, T + 1, 68.8, 0.06, 'liso', O); v('fondo', 30.6, 40, 68.8, Y, N, G);
  // costado oriental
  v('izq', 15, 21.4, 17.4, Y, N, C); hoja('izq', 22.4, 25, Y, T + 1, 17.4, 0.06, 'liso', O); v('izq', 26, 32, 17.4, Y, N, G);
  v('izq', 36, 47, 18.4, Y, N - 1, G);
  v('izq', 51.4, 57.4, 17.4, Y, N, C); hoja('izq', 58.4, 61, Y, T + 1, 17.4, 0.06, 'liso', O); v('izq', 62, 68, 17.4, Y, N, G);
}
