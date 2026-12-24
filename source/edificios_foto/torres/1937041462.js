export const medidas = { ancho: 32.7, fondo: 28.3, alto: 56 };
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
  // torre gris azulada: pilastra central ciega, crujías claras y laterales más bajas
  const G = 0x868b93, O = 0x4c515b, VID = 0x56636c, TE = 0x6d6f72;
  const h = 2.75, Y = 4.2, N = 17, T = Y + N * h, TL = T - 2 * h;
  caja(0.5, 32, 0, 4, 9.4, 28, 'concreto', O);
  caja(7.5, 24, 0, T + 0.8, 8, 27.2, 'concreto', G);
  caja(3, 7.5, 0, TL + 0.8, 10, 26.4, 'concreto', G);
  caja(24, 28.4, 0, TL + 0.8, 10, 26.4, 'concreto', G);
  techo(7.9, 23.6, 8.4, 26.8, T + 0.83, 'concreto', TE);
  // piso superior, cuarto de máquinas y tambor vidriado
  caja(10, 22, T, T + 2.6, 11, 24, 'concreto', G);
  caja(12.6, 18, T, 56, 6.8, 15, 'concreto', O);
  caja(13, 18, T, 54.6, 18, 23, 'vidrio', 0x4e6064);
  const v = (c, a, b, p, n) => tira(c, a, b, Y, n, h, p, 1.05, 2.4, 'concreto', G, VID);
  const pil = (c, a, b, p, t) => bulto(c, a, b, 0, t, p, 0.55, 'concreto', O);
  // frente (Carrera 5)
  bulto('frente', 12.6, 18, 0, T + 2.4, 8, 1.2, 'concreto', O);
  v('frente', 8.6, 12.4, 8, N); v('frente', 18.2, 22.8, 8, N);
  pil('frente', 7.5, 8.4, 8, T + 0.8); pil('frente', 23, 24, 8, T + 0.8);
  v('frente', 3.2, 7.4, 10, N - 2); v('frente', 24.1, 28.2, 10, N - 2);
  // fondo
  pil('fondo', 7.5, 8.6, 27.2, T + 0.8); pil('fondo', 15.2, 16.4, 27.2, T + 0.8); pil('fondo', 23, 24, 27.2, T + 0.8);
  v('fondo', 8.8, 15, 27.2, N); v('fondo', 16.6, 22.8, 27.2, N);
  v('fondo', 3.4, 7.2, 26.4, N - 2); v('fondo', 24.3, 28, 26.4, N - 2);
  // costados
  [['izq', 3], ['der', 28.4]].forEach(q => {
    v(q[0], 10.6, 15.4, q[1], N - 2); v(q[0], 20.4, 25.8, q[1], N - 2);
    bulto(q[0], 15.8, 20, 0, TL + 0.8, q[1], 0.4, 'concreto', O);
  });
  // primer piso: escalinata, marquesina y locales
  for (let i = 0; i < 4; i++) caja(9, 18, 0, 0.5 + i * 0.5, 4.4 + i * 0.8, 7.6, 'concreto', 0x74767a);
  caja(7.8, 18.6, 3.8, 5, 4.8, 8, 'concreto', O);
  ventana('frente', 9, 12.4, 2, 3.8, 8, { vidrio: 0x3a3230, marco: 0x2f2c2a, nx: 2 });
  ventana('frente', 25, 31, 1, 3.2, 9.4, { vidrio: 0x46606a, marco: 0xa9acae, nx: 4 });
  ventana('frente', 1, 7, 1, 3.2, 9.4, { vidrio: 0x46606a, marco: 0xa9acae, nx: 4 });
}
