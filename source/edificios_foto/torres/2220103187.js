export const medidas = { ancho: 46.1, fondo: 47.7, alto: 77 };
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
  // torre de oficinas de concreto claro y vidrio, sobre plataforma de cuatro pisos
  const C = 0x9b978c, C2 = 0x827e75, VID = 0x3f4c58, OSC = 0x2c3238, TE = 0x716e69;
  const YP = 14, h = 3.2, N = 18, T = YP + N * h, X0 = 5, X1 = 35, Z0 = 8, Z1 = 33.6;
  caja(0.6, 11.4, 0, YP, 0.8, 34.6, 'concreto', C2);
  caja(11.4, 37.6, 0, YP, 7.2, 47.2, 'concreto', C2);
  caja(37.6, 42, 0, YP - 3.4, 27.4, 47.2, 'concreto', C2);
  techo(11.6, 37.4, 34, 47, YP + 0.03, 'concreto', TE);
  techo(0.8, 11.2, 1, 7.8, YP + 0.03, 'concreto', TE);
  caja(X0, X1, YP, T + 1, Z0, Z1, 'concreto', C);
  techo(X0 + 0.4, X1 - 0.4, Z0 + 0.4, Z1 - 0.4, T + 1.03, 'concreto', TE);
  caja(13, 26, T, 77, 14, 26, 'concreto', C2);
  const cinta = (c, a, b, p) => tira(c, a, b, YP, N, h, p, 0.95, 2.95, 'concreto', C, VID);
  const paral = (c, a, w, p, d) => bulto(c, a - w / 2, a + w / 2, YP, T + 1, p, d, 'concreto', C);
  // frente y fondo: cintas con una pilastra gruesa
  cinta('frente', X0, X1, Z0); paral('frente', 16.6, 1.6, Z0, 0.7); paral('frente', X0 + 0.3, 0.6, Z0, 0.4); paral('frente', X1 - 0.3, 0.6, Z0, 0.4);
  cinta('fondo', X0, X1, Z1); paral('fondo', 16.6, 1.6, Z1, 0.7);
  for (let i = 1; i < 12; i++) ['frente', 'fondo'].forEach(c => hoja(c, X0 + i * 2.5 - 0.13, X0 + i * 2.5 + 0.13, YP, T, c === 'frente' ? Z0 : Z1, 0.2, 'metal', 0x73767a));
  // costados: retícula de parales de concreto
  [['izq', X0], ['der', X1]].forEach(q => {
    cinta(q[0], Z0, Z1, q[1]);
    for (let i = 0; i <= 8; i++) paral(q[0], Z0 + 0.3 + i * 3.125, 0.5, q[1], 0.45);
  });
  // plataforma: cintas oscuras corridas
  [['frente', 11.8, 37.2, 7.2], ['frente', 1, 11, 0.8], ['der', 7.6, 27, 37.6], ['izq', 1.2, 34.2, 0.6], ['fondo', 12, 41.6, 47.2]].forEach(q => {
    [[4.6, 6.6], [8, 10]].forEach(y => hoja(q[0], q[1], q[2], y[0], y[1], q[3], 0.05, 'vidrio', OSC));
    if (q[0] !== 'fondo') hoja(q[0], q[1], q[2], 11.2, 13, q[3], 0.05, 'vidrio', OSC);
  });
  // primer piso retraído y en sombra
  ventana('frente', 12, 24, 0.2, 3.4, 7.2, { vidrio: 0x2f373d, marco: 0x55534e, nx: 5 });
  ventana('frente', 25.4, 37, 0.2, 3.4, 7.2, { vidrio: 0x2f373d, marco: 0x55534e, nx: 5 });
  ventana('frente', 1.2, 10.8, 0.2, 3.4, 0.8, { vidrio: 0x2f373d, marco: 0x55534e, nx: 4 });
  caja(11.4, 37.6, 3.6, 4.2, 5.6, 7.2, 'concreto', C);
}
