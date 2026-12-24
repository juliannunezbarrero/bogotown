export const medidas = { ancho: 77.6, fondo: 30.5, alto: 48.5 };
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
  const P = 0xaa9e88, P2 = 0x9d917c, VID = 0x46525c, TE = 0x77736b, h = 2.9, Y = 3.4;
  const alto = n => Y + n * h;
  // volumen de piedra crema con n pisos sobre el primero
  const cuerpo = (x0, x1, z0, z1, n) => {
    caja(x0, x1, 0, alto(n) + 0.9, z0, z1, 'concreto', P);
    techo(x0 + 0.35, x1 - 0.35, z0 + 0.35, z1 - 0.35, alto(n) + 0.93, 'concreto', TE);
  };
  const v = (c, p, n, L) => L.forEach(q => tira(c, q[0], q[1], Y, n, h, p, 0.85, 2.2, 'concreto', q[1] - q[0] > 3.4 ? P2 : P, VID));
  const bajo = (c, a0, a1, p) => ventana(c, a0, a1, 0.2, 2.7, p, { vidrio: 0x46525a, marco: 0x3b3a38, nx: 3 });
  // torre crema de la Calle 74 y, a la derecha, el edificio bajo de concreto
  cuerpo(0.6, 9.8, 9, 20.4, 14);
  cuerpo(9.8, 25, 6.4, 28.3, 14);
  cuerpo(25, 33.4, 6.2, 28.3, 13);
  cuerpo(33.4, 35.8, 9.2, 28.3, 13);
  caja(12, 19, alto(14), 48.5, 12, 19, 'concreto', P2);
  caja(3, 8, alto(14), 46.4, 11, 18, 'concreto', P);
  v('izq', 0.6, 14, [[13, 16.2]]);
  v('frente', 9, 14, [[2, 4], [5.6, 9]]);
  v('izq', 9.8, 14, [[7, 8.7], [22, 26.4]]);
  v('frente', 6.4, 14, [[10.8, 13], [14.4, 19.6], [21, 24.4]]);
  v('frente', 6.2, 13, [[26, 32.6]]);
  v('der', 35.8, 13, [[10, 14.4], [15.4, 20.6], [21.6, 27.4]]);
  v('fondo', 28.3, 14, [[11, 14.4], [16, 19], [20.4, 24.2]]); v('fondo', 28.3, 13, [[26, 31], [32.4, 35]]);
  v('fondo', 20.4, 14, [[2, 7.4]]);
  bajo('frente', 14.4, 19.6, 6.4); bajo('frente', 26, 32.6, 6.2);
  // edificio bajo, dos pisos sobre escalinata
  const C = 0x8b8171;
  caja(35.8, 52, 0, 4.4, 9.4, 30, 'concreto', C);
  caja(52, 76.8, 0, 9, 2, 30, 'concreto', C);
  techo(52.4, 76.4, 2.4, 29.6, 9.03, 'concreto', TE);
  bulto('frente', 52, 76.8, 7.4, 9, 2, 0.8, 'concreto', C);
  bulto('frente', 52, 76.8, 4, 5.4, 2, 0.8, 'concreto', C);
  hoja('frente', 54, 75, 5.4, 7.4, 2, 0.05, 'vidrio', 0x333a3e);
  ventana('frente', 55, 60, 0.8, 3.8, 2, { vidrio: 0x2f3639, marco: 0x4a4038, nx: 3 });
  ventana('frente', 63, 74, 1.4, 3.6, 2, { vidrio: 0x333a3e, marco: 0x4a4038, nx: 5 });
  caja(53, 62, 0, 0.4, 0.2, 2, 'concreto', 0x76604f);
  caja(53, 62, 0.4, 0.8, 1, 2, 'concreto', 0x76604f);
  hoja('fondo', 38, 75, 1.2, 3.2, 30, 0.05, 'vidrio', 0x333a3e);
  hoja('der', 5, 27, 5.4, 7.4, 76.8, 0.05, 'vidrio', 0x333a3e);
}
