export const medidas = { ancho: 36.5, fondo: 37.7, alto: 54.5 };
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
  // El Castillo, torre suroriental, junto a la Carrera 5
  cuerpo(7, 14.6, 0.4, 8, 15);
  cuerpo(0.4, 9, 3.4, 14.6, 16);
  cuerpo(9, 25, 7.8, 20.4, 16);
  cuerpo(25, 33.2, 7.9, 19.4, 15);
  cuerpo(33.2, 36.2, 11, 19.2, 13);
  cuerpo(5.6, 17.8, 17.6, 37.4, 15);
  caja(10, 17, alto(16), 54.4, 11, 18, 'concreto', P2);
  caja(19, 24, alto(16), 52.8, 11, 17, 'concreto', P);
  v('frente', 0.4, 15, [[8.2, 13.4]]);
  v('frente', 3.4, 16, [[1.4, 5.8]]);
  v('frente', 7.8, 16, [[15.4, 19.6], [20.6, 24.6]]);
  v('frente', 7.9, 15, [[26, 32]]); v('frente', 11, 13, [[33.8, 35.8]]);
  v('der', 14.6, 15, [[1.6, 5.4]]);
  v('izq', 0.4, 16, [[5, 7.6], [10, 13.4]]);
  v('der', 36.2, 13, [[12.4, 17.6]]);
  v('fondo', 20.4, 16, [[19, 24]]); v('fondo', 19.4, 15, [[26, 32]]);
  v('izq', 5.6, 15, [[19, 23], [25, 28.6], [30.4, 32.4], [33.8, 36.6]]);
  v('der', 17.8, 15, [[21.8, 25.6], [27, 31], [32.6, 36.4]]);
  v('fondo', 37.4, 15, [[7, 10.6], [12.4, 16.6]]);
  bajo('frente', 15.4, 24.6, 7.8); bajo('frente', 26, 32, 7.9);
}
