export const medidas = { ancho: 34.6, fondo: 36.7, alto: 54.5 };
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
  // El Castillo, torre suroccidental
  cuerpo(0.4, 11.4, 0.4, 13.4, 16);
  cuerpo(11.4, 27, 4.8, 17, 16);
  cuerpo(27, 34.4, 5, 16, 15);
  cuerpo(5.2, 17, 13.4, 36.4, 15);
  caja(10, 17, alto(16), 54.4, 9, 15.6, 'concreto', P2);
  caja(19.5, 25, alto(16), 52.8, 8, 14, 'concreto', P);
  v('frente', 4.8, 16, [[12.4, 14], [15.8, 21.6], [22.6, 26.4]]);
  v('frente', 5, 15, [[30.4, 33.4]]);
  v('der', 11.4, 16, [[1.6, 4]]);
  v('izq', 0.4, 16, [[2.4, 5.6], [8, 11.6]]);
  v('der', 34.4, 15, [[6, 8.4], [10.8, 14.6]]);
  v('fondo', 17, 16, [[19, 25]]); v('fondo', 16, 15, [[28, 33]]);
  v('izq', 5.2, 15, [[15, 19], [21, 25], [26.6, 30], [32, 35.4]]);
  v('der', 17, 15, [[18.4, 22.4], [24, 28], [30.4, 35]]);
  v('fondo', 36.4, 15, [[6.6, 9.4], [11, 15.6]]);
  bajo('frente', 16, 21.6, 4.8); bajo('frente', 28, 33.4, 5);
}
