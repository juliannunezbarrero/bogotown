export const medidas = { ancho: 37.2, fondo: 35.3, alto: 54.5 };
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
  // El Castillo, torre nororiental
  cuerpo(20.4, 31.8, 0.4, 19, 16);
  cuerpo(13, 30, 17.4, 30, 16);
  cuerpo(0.4, 13, 18.6, 26.8, 15);
  cuerpo(23.6, 36.9, 23.8, 34.6, 15);
  caja(20.6, 27, alto(16), 54.4, 15, 22, 'concreto', P2);
  caja(15, 19.6, alto(16), 52.8, 20, 27, 'concreto', P);
  v('frente', 0.4, 16, [[21.4, 23.6], [25, 30.6]]);
  v('izq', 20.4, 16, [[2, 5.6], [7, 11], [13, 16]]);
  v('der', 31.8, 16, [[1.6, 5.4], [7, 11], [12.6, 14.4], [16, 18.4]]);
  v('frente', 17.4, 16, [[14.4, 19]]);
  v('frente', 18.6, 15, [[1.6, 6.4], [7.8, 12]]);
  v('izq', 0.4, 15, [[21, 24.6]]);
  v('fondo', 26.8, 15, [[1.6, 5.4], [7.4, 11.6]]);
  v('fondo', 30, 16, [[14.4, 18], [19.4, 22.8]]);
  v('frente', 23.8, 15, [[32.6, 36]]);
  v('der', 36.9, 15, [[25, 28.4], [30, 33.6]]);
  v('fondo', 34.6, 15, [[25, 29.6], [31, 35.6]]);
  bajo('frente', 24.6, 30.8, 0.4); bajo('frente', 2, 8, 18.6);
}
