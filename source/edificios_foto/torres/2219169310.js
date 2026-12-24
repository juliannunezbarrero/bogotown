export const medidas = { ancho: 44.2, fondo: 33.1, alto: 61 };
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
  // torre de paneles verdes y crema, escalonada, sobre plataforma negra
  const V = 0x3f8a45, CR = 0xa9a67a, V2 = 0x6f8a4c, O = 0x2b2d30, VID = 0x424f57, FR = 0x6d706c, TE = 0x6c6d6c;
  const h = 2.9, Y = 11;
  caja(1.2, 43.8, 0, Y, 0.8, 32.8, 'liso', O);
  // cada tramo: caja, lámina de vidrio, franja por piso y paneles corridos medio módulo
  const cara = (c, a0, a1, y0, n, p, sem) => {
    const m = Math.round((a1 - a0) / 4.4), w = (a1 - a0) / m;
    hoja(c, a0, a1, y0, y0 + n * h, p, 0.04, 'vidrio', VID);
    for (let i = 0; i < n; i++) {
      hoja(c, a0, a1, y0 + i * h, y0 + i * h + 0.75, p, 0.12, 'liso', FR);
      for (let j = 0; j < m; j++) {
        const q = a0 + j * w + (i % 2 ? w * 0.5 : 0), r = (i * 5 + j * 3 + sem) % 7;
        hoja(c, q, q + w * 0.5, y0 + i * h + 0.05, y0 + i * h + h, p, 0.18, 'liso', r < 2 ? V : r < 3 ? V2 : CR);
      }
    }
  };
  const tramo = (x0, x1, z0, z1, y0, n, sem) => {
    caja(x0, x1, y0, y0 + n * h + 0.3, z0, z1, 'liso', FR);
    cara('frente', x0, x1, y0, n, z0, sem); cara('fondo', x0, x1, y0, n, z1, sem + 2);
    cara('izq', z0, z1, y0, n, x0, sem + 4); cara('der', z0, z1, y0, n, x1, sem + 1);
    techo(x0, x1, z0, z1, y0 + n * h + 0.33, 'concreto', TE);
    // baranda de la terraza, como cinta de vidrio
    ['frente', 'izq'].forEach(c => hoja(c, c === 'izq' ? z0 : x0, c === 'izq' ? z1 : x1, y0 + n * h - 0.1, y0 + n * h + 1.1, c === 'izq' ? x0 : z0, 0.22, 'vidrio', 0x6b7a80));
  };
  tramo(2, 38.6, 1.6, 32.4, Y, 7, 0);
  tramo(4, 35, 6, 32, Y + 7 * h, 5, 3);
  tramo(6, 31, 11, 31.6, Y + 12 * h, 4, 5);
  const T = Y + 16 * h;
  caja(5.6, 31.4, T - 0.1, T + 1.5, 10.6, 32, 'liso', O);
  caja(14, 23, T, 61, 18, 27, 'liso', O);
  // plataforma acanalada: nervios, vitrinas y accesos
  for (let i = 0; i < 14; i++) hoja('frente', 1.6 + i * 3, 2.2 + i * 3, 5, Y - 0.3, 0.8, 0.12, 'liso', 0x44474a);
  for (let i = 0; i < 10; i++) hoja('izq', 1.6 + i * 3.1, 2.2 + i * 3.1, 5, Y - 0.3, 1.2, 0.12, 'liso', 0x44474a);
  const op = { vidrio: 0x46525a, marco: 0x77736c, nx: 3 };
  [[2, 12], [14, 24], [26, 33]].forEach(q => ventana('frente', q[0], q[1], 0.2, 4.2, 0.8, op));
  [[2, 9], [11, 20], [22, 31]].forEach(q => ventana('izq', q[0], q[1], 0.2, 4.2, 1.2, op));
  hoja('frente', 35, 43, 0.1, 4.4, 0.8, 0.06, 'liso', 0x55585a);
}
