export const medidas = { ancho: 45.6, fondo: 41, alto: 53 };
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
  // tres alas de ladrillo alrededor de un núcleo, cada una con su altura
  const L = 0x8c533e, L2 = 0x80493a, VID = 0x47535c, OSC = 0x30363b, TE = 0x76706a;
  const h = 2.8, Y = 3.4, NA = 12, NB = 16, NC = 14;
  const TA = Y + NA * h, TB = Y + NB * h, TC = Y + NC * h;
  caja(15.4, 34.6, 0, TA + 1, 3, 17, 'ladrillo', L);
  caja(21.6, 34.7, 0, TA + 1, 1, 3, 'ladrillo', L);
  caja(34.6, 36.5, 0, TA - h, 4, 12.8, 'ladrillo', L);
  caja(18, 31, 0, TC, 13.4, 36.4, 'ladrillo', L2);
  caja(1.4, 20, 0, TB + 1, 18.2, 39.2, 'ladrillo', L);
  caja(4.8, 12.6, 0, TB - h, 16.6, 18.2, 'ladrillo', L);
  caja(28.8, 43.4, 0, TC + 1, 23.6, 36.4, 'ladrillo', L);
  caja(32.4, 41.6, 0, TC - h, 36.4, 40.8, 'ladrillo', L);
  caja(43.4, 45.4, 0, TC - h, 30.4, 36.4, 'ladrillo', L);
  // remates: muros altos y cubos sobre las cubiertas
  caja(27, 34.4, TA, TA + 5, 5, 10, 'ladrillo', L);
  caja(15.6, 18.6, TA, TA + 3.4, 4, 13, 'ladrillo', L);
  caja(22, 29, TC, TC + 4.5, 22, 30, 'ladrillo', L);
  caja(37, 42.6, TC, TC + 3.2, 27, 34, 'ladrillo', L);
  caja(8, 16, TB, 53, 24, 33, 'ladrillo', L);
  techo(15.8, 34.2, 3.4, 13, TA + 1.03, 'concreto', TE);
  techo(1.8, 19.6, 18.6, 38.8, TB + 1.03, 'concreto', TE);
  techo(29.2, 43, 24, 36, TC + 1.03, 'concreto', TE);
  const v = (c, a, b, p, n) => tira(c, a, b, Y, n, h, p, 0.8, 2.25, 'ladrillo', L, VID);
  const ch = (c, a, p, n) => tira(c, a - 0.45, a + 0.45, Y, n, h, p, 1, 2.3, 'ladrillo', L, OSC);
  const b = (c, a0, a1, p, n) => balc(c, a0, a1, Y, n, h, p, 0.9, 0.85, 'ladrillo', L2, OSC);
  // ala occidental, hacia la Carrera 5
  b('frente', 16, 20.6, 3, NA); b('frente', 22, 26, 1, NA); v('frente', 27.6, 29.2, 1, NA); ch('frente', 32.4, 1, NA);
  ch('der', 5.6, 36.5, NA - 1); v('der', 9, 11.4, 36.5, NA - 1); v('der', 13.8, 16, 34.6, NA);
  v('izq', 5, 8, 15.4, NA); v('izq', 9.4, 11.4, 15.4, NA); ch('izq', 15, 15.4, NA);
  // ala norte, la más alta
  b('frente', 5.4, 9, 16.6, NB - 1); v('frente', 9.8, 12, 16.6, NB - 1); v('frente', 14, 16.6, 18.2, NB);
  b('izq', 19.6, 23, 1.4, NB); v('izq', 24.6, 27.4, 1.4, NB); v('izq', 29.4, 32.4, 1.4, NB); b('izq', 34.4, 38, 1.4, NB);
  v('fondo', 4, 8, 39.2, NB); v('fondo', 12, 16, 39.2, NB); v('der', 37, 38.6, 20, NB);
  // ala sur
  ch('frente', 32.4, 23.6, NC); v('frente', 35.6, 40.4, 23.6, NC);
  v('der', 24.8, 28.6, 43.4, NC); v('der', 31.4, 35.4, 45.4, NC - 1);
  v('fondo', 34, 40, 40.8, NC - 1); ch('izq', 38.6, 32.4, NC - 1);
  // primer piso
  ventana('frente', 22, 26.6, 0.2, 2.6, 1, { vidrio: 0x46525a, marco: 0x3a2f2a, nx: 3 });
  ventana('frente', 28.4, 33.6, 0.2, 2.6, 1, { vidrio: 0x46525a, marco: 0x3a2f2a, nx: 3 });
  ventana('frente', 6, 11.6, 0.2, 2.6, 16.6, { vidrio: 0x46525a, marco: 0x3a2f2a, nx: 3 });
}
