export const medidas = { ancho: 36.5, fondo: 18.5, alto: 53.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const s = cara => (cara === 'frente' || cara === 'izq' ? -1 : 1);
  // volumen que sale d metros de la cara
  const sal = (cara, a0, a1, y0, y1, p, d, m, c) => {
    const q = p + s(cara) * d, lo = Math.min(p, q), hi = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, c);
    else caja(lo, hi, y0, y1, a0, a1, m, c);
  };
  // fachada en trama: lámina de vidrio, franja por piso y muros entre columnas de ventana
  const trama = (cara, a0, a1, p, y0, H, n, {v, ant = 0.8, din = 0.3, m = 'ladrillo', c, mb = m, cb = c, vid}) => {
    const o = s(cara), yt = y0 + n * H;
    pano(cara, a0, a1, y0, yt, p + o * 0.02, 'vidrio', vid);
    for (let i = 0; i <= n; i++) pano(cara, a0, a1, Math.max(y0, y0 + i * H - din), Math.min(yt, y0 + i * H + ant), p + o * 0.1, mb, cb);
    let a = a0;
    [...v, [a1, a1]].forEach(([b, d]) => { if (b - a > 0.05) pano(cara, a, b, y0, yt, p + o * 0.16, m, c); a = d; });
  };
  // pila de balcones: losa con antepecho por piso
  const balcones = (cara, a0, a1, p, y0, H, n, d, m, c, alto = 0.9) => {
    for (let i = 0; i < n; i++) sal(cara, a0, a1, y0 + i * H - 0.15, y0 + i * H + alto, p, d, m, c);
  };
  const CAFE = 0x5d4e44, ARENA = 0xa1846a, NEG = 0x2b2c33, VID = 0x66757f, B = 3.5, H = 2.75, Y = n => B + n * H;
  // escalonada: el extremo norte (x=0) es el alto; baja hacia el sur y hacia atrás
  caja(0.2, 36.3, 0, B, 1.4, 18.3, 'liso', NEG);
  cuad([0, B, 0.5], [36.5, B, 0.5], [36.5, B, 18.5], [0, B, 18.5], 'liso', NEG); // cielo del voladizo
  caja(0, 36.5, B, Y(6), 0.5, 18.5, 'ladrillo', CAFE);
  caja(0, 36.5, Y(6), Y(9), 0.5, 14.5, 'ladrillo', ARENA);
  caja(0, 31, Y(9), Y(13), 0.5, 12.5, 'ladrillo', ARENA);
  caja(0, 28, Y(13), Y(16), 0.5, 10.5, 'ladrillo', CAFE);
  caja(0, 23, Y(16), Y(18), 0.5, 10.5, 'ladrillo', CAFE);
  // antepechos de cubierta
  [[0, 36.5, 14.5, 18.5, 6], [31, 36.5, 0.5, 14.5, 9], [0, 31, 12.5, 14.5, 9], [28, 31, 0.5, 12.5, 13], [0, 28, 10.5, 12.5, 13], [23, 28, 0.5, 10.5, 16], [0, 23, 0.5, 10.5, 18]]
    .forEach(([x0, x1, z0, z1, n]) => caja(x0 + 0.02, x1 - 0.02, Y(n), Y(n) + 0.5, z0 + 0.02, z1 - 0.02, 'liso', NEG));
  caja(5, 16, Y(18), Y(18) + 2.2, 3, 8.5, 'ladrillo', CAFE);
  // frente (Carrera 50): columnas de ventana y rendijas negras con balcones
  const f1 = [[1.2, 3.2], [5, 7], [8.4, 11.2], [12.6, 14.6], [16.2, 18.2], [19.4, 22.2]], f2 = [[24.4, 26.6]], f3 = [[28.2, 29.6], [31.2, 33.4]];
  trama('frente', 0, 23, 0.5, B, H, 18, { v: f1, c: CAFE, cb: ARENA, vid: VID });
  trama('frente', 23, 28, 0.5, B, H, 16, { v: f2, c: CAFE, vid: VID });
  trama('frente', 28, 31, 0.5, B, H, 13, { v: [f3[0]], c: ARENA, vid: VID });
  trama('frente', 31, 36.5, 0.5, B, H, 9, { v: [f3[1]], c: CAFE, vid: VID });
  [[8.4, 11.2], [19.4, 22.2]].forEach(([a, b]) => {
    pano('frente', a - 0.5, a, B, Y(18), 0.28, 'liso', NEG); pano('frente', b, b + 0.5, B, Y(18), 0.28, 'liso', NEG);
    balcones('frente', a, b, 0.5, B, H, 18, 0.7, 'liso', NEG);
  });
  // sur (derecha)
  const sur = (x, z1, n0, n1, v, c, cb) => trama('der', 0.5, z1, x, Y(n0), H, n1 - n0, { v, c, cb, vid: VID });
  sur(36.5, 18.5, 0, 6, [[1, 2.6], [5, 7.6], [8.4, 9.2], [10.4, 12.6], [15.4, 17.2]], ARENA, ARENA);
  sur(36.5, 14.5, 6, 9, [[1, 1.8], [3.6, 4.6], [5.6, 7.8], [8.6, 10.2], [11.2, 13]], ARENA, ARENA);
  pano('der', 14.6, 18.5, B, Y(6), 36.68, 'ladrillo', CAFE); pano('der', 15.4, 17.2, B + 0.6, Y(6) - 0.6, 36.71, 'vidrio', VID);
  for (let i = 1; i < 6; i++) pano('der', 15.3, 17.3, Y(i) - 0.35, Y(i) + 0.7, 36.75, 'ladrillo', CAFE);
  pano('der', 0.5, 2.9, Y(6), Y(9), 36.74, 'ladrillo', CAFE);
  sal('der', 0.5, 18.5, Y(6) - 0.6, Y(6) + 0.1, 36.5, 0.24, 'liso', NEG);
  sal('der', 0.5, 14.5, Y(9) - 0.8, Y(9) + 0.5, 36.5, 0.24, 'ladrillo', CAFE);
  balcones('der', 10.4, 12.6, 36.5, B, H, 6, 0.4, 'liso', NEG); balcones('der', 5.6, 7.8, 36.5, Y(6), H, 3, 0.4, 'liso', NEG);
  sur(31, 12.5, 9, 13, [[2, 2.9], [3.9, 4.7], [6.6, 8.6]], ARENA, ARENA);
  sur(28, 10.5, 13, 16, [[2, 2.9], [3.9, 4.7], [6.6, 8.6]], CAFE, CAFE);
  sur(23, 10.5, 16, 18, [[2, 2.9], [3.9, 4.7], [6.6, 8.6]], CAFE, CAFE);
  // norte (izquierda)
  const nor = (z1, n0, n1, v) => trama('izq', 0.5, z1, 0, Y(n0), H, n1 - n0, { v, c: CAFE, vid: VID });
  nor(18.5, 0, 6, [[1.6, 3.2], [4.6, 5.8], [11.4, 13], [15.4, 17.2]]);
  nor(14.5, 6, 9, [[1.6, 3.2], [4.6, 5.8], [11.4, 13]]);
  nor(12.5, 9, 13, [[1.6, 3.2], [4.6, 5.8], [8, 9.6]]); nor(10.5, 13, 18, [[1.6, 3.2], [4.6, 5.8], [8, 9.6]]);
  pano('izq', 6.6, 7.6, B, Y(18), -0.22, 'liso', NEG); pano('izq', 13.6, 14.4, B, Y(9), -0.22, 'liso', NEG);
  // atrás (oriente)
  const atr = (z, x1, n0, n1, v, c) => trama('fondo', 0, x1, z, Y(n0), H, n1 - n0, { v, c, vid: VID });
  atr(18.5, 36.5, 0, 6, [[1, 4], [7, 9.4], [10.6, 13], [15, 17.4], [18.6, 21], [24, 26], [28, 31], [32.6, 34.4]], CAFE);
  balcones('fondo', 1, 4, 18.5, B, H, 6, 0.5, 'liso', NEG); balcones('fondo', 28, 31, 18.5, B, H, 6, 0.5, 'liso', NEG);
  sal('fondo', 0, 36.5, Y(6) - 0.5, Y(6) + 0.9, 18.5, 0.22, 'liso', NEG);
  atr(14.5, 36.5, 6, 9, [[2, 4], [6, 8], [10, 12], [17, 18], [22, 24], [27, 29.5], [32, 34]], CAFE);
  atr(12.5, 31, 9, 13, [[3, 5], [8, 10], [12, 13], [20, 21.8], [23, 24], [27, 29]], ARENA);
  pano('fondo', 14, 17.6, Y(9), Y(13), 12.7, 'liso', NEG);
  atr(10.5, 28, 13, 16, [[2, 4.4], [7, 9.4], [20, 22], [24.4, 26.6]], CAFE); atr(10.5, 23, 16, 18, [[2, 4.4], [7, 9.4], [18, 20]], CAFE);
  // primer piso
  for (let i = 0; i < 8; i++) sal('frente', 0.6 + i * 5, 1.2 + i * 5, 0, B, 1.4, 0.8, 'liso', 0x4a4745);
  ventana('frente', 13, 20, 0.2, 2.9, 1.4, { vidrio: 0x3a464e, marco: 0x202226, nx: 4, ny: 1 });
  ventana('frente', 22, 30, 0.2, 2.9, 1.4, { vidrio: 0x3a464e, marco: 0x202226, nx: 4, ny: 1 });
  pano('frente', 2.5, 9.5, 0, 2.8, 1.36, 'metal', 0x3a3c40);
}
