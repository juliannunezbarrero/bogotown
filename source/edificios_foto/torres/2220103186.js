export const medidas = { ancho: 43.7, fondo: 32.5, alto: 119 };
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
  // prisma de vidrio oscuro de 35 pisos sobre plataforma vidriada
  const VID = 0x1f2d3b, FR = 0x2b3138, CON = 0x7d7f78, OP = 0x23262a, TE = 0x5f6163;
  const YP = 17, h = 3.25, N = 30, T = YP + N * h, X0 = 18, X1 = 43, Z0 = 2, Z1 = 23.2;
  caja(0.4, 43, 0, YP, 1.8, 22.6, 'liso', OP);
  caja(0.4, 4, 0, YP - 3, 22.6, 31.6, 'liso', OP);
  techo(0.8, 17.8, 2.2, 22.2, YP + 0.03, 'concreto', TE);
  caja(X0, X1, YP, T, Z0, Z1, 'liso', FR);
  // muro cortina: una lámina por cara y una franja por piso
  [['frente', X0 + 1, X1 - 1, Z0], ['fondo', X0, X1, Z1], ['izq', Z0, Z1, X0], ['der', Z0, Z1, X1]].forEach(q => {
    hoja(q[0], q[1], q[2], YP, T, q[3], 0.04, 'vidrio', VID);
    for (let i = 0; i < N; i++) hoja(q[0], q[1], q[2], YP + i * h, YP + i * h + 0.7, q[3], 0.12, 'liso', FR);
    const m = Math.round((q[2] - q[1]) / 5.6), w = (q[2] - q[1]) / m;
    for (let j = 1; j < m; j++) hoja(q[0], q[1] + j * w - 0.13, q[1] + j * w + 0.13, YP, T, q[3], 0.16, 'metal', 0x39424b);
  });
  // aristas de concreto hacia la Carrera 13
  caja(X0 - 0.3, X0 + 1, YP, T + 1.4, Z0 - 0.7, Z0 + 0.6, 'concreto', CON);
  caja(X1 - 1, X1 + 0.3, YP - 13, T + 1.4, Z0 - 0.7, Z0 + 0.6, 'concreto', CON);
  // remate
  caja(X0 + 0.3, X1 - 0.3, T, T + 1.4, Z0 + 0.3, Z1 - 0.3, 'liso', OP);
  hoja('der', 4, 14, T - 2.2, T - 0.4, X1, 0.2, 'liso', 0x2f7a3c);
  techo(X0 + 0.6, X1 - 0.6, Z0 + 0.6, Z1 - 0.6, T + 1.43, 'concreto', TE);
  caja(25, 37, T + 1.4, T + 4, 8, 18, 'liso', 0x474b4f);
  // plataforma: cintas de vidrio entre losas oscuras
  [['frente', 0.4, 43, 1.8], ['izq', 1.8, 22.6, 0.4], ['der', 1.8, 22.6, 43], ['fondo', 4, 43, 22.6]].forEach(q => {
    hoja(q[0], q[1], q[2], 4.4, YP - 0.4, q[3], 0.05, 'vidrio', 0x33424f);
    for (let i = 0; i < 4; i++) hoja(q[0], q[1], q[2], 4.2 + i * 3.2, 5 + i * 3.2, q[3], 0.14, 'liso', OP);
  });
  bulto('frente', 0.4, 43, 4, 4.6, 1.8, 1.4, 'liso', OP);
  const op = { vidrio: 0x4a5257, marco: 0x4b3b32, nx: 3 };
  for (let i = 0; i < 6; i++) ventana('frente', 1.4 + i * 7, 7 + i * 7, 0.2, 3.6, 1.8, op);
}
