// Conjunto de ladrillo pardo en la Carrera 35 con Calle 63D: dos alas de diez pisos y un cuerpo alto al centro.
export const medidas = { ancho: 50.7, fondo: 24.8, alto: 50.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const S = { frente: -1, fondo: 1, izq: -1, der: 1 };
  const vol = (x0, x1, z0, z1, h, m, c, y = 0) => caja(x0, x1, y, h, z0, z1, m, c);
  // columnas de ventanas sobre muro: tira de vidrio de piso a techo y una franja de muro por piso
  const cols = (cara, L, p, y0, n, P, alf, hv, m, c, v) => L.forEach(([a, b]) => {
    pano(cara, a, b, y0, y0 + n * P, p + S[cara] * 0.03, 'vidrio', v);
    for (let f = 0; f <= n; f++) pano(cara, a - 0.05, b + 0.05, f ? y0 + (f - 1) * P + alf + hv : y0, f < n ? y0 + f * P + alf : y0 + n * P, p + S[cara] * 0.1, m, c);
  });
  // trama: una lámina de vidrio, un antepecho corrido por piso y pilastras encima
  const trama = (cara, a, b, p, y0, n, P, h, m, c, v, pil = [], mp = m, cp = c) => {
    const s = S[cara];
    pano(cara, a, b, y0, y0 + n * P, p + s * 0.03, 'vidrio', v);
    for (let f = 0; f <= n; f++) pano(cara, a, b, y0 + f * P - (f ? 0.3 : 0), f < n ? y0 + f * P + h - 0.3 : y0 + n * P + 0.05, p + s * 0.11, m, c);
    pil.forEach(([u, w]) => pano(cara, u, w, y0, y0 + n * P + 0.05, p + s * 0.17, mp, cp));
  };
  // pila de balcones: vidrio al fondo y una losa con antepecho por piso
  const balc = (cara, a, b, p, y0, n, P, sal, c, v, m = 'liso') => {
    const s = S[cara], q = p + s * sal, e = cara === 'frente' || cara === 'fondo';
    pano(cara, a, b, y0, y0 + n * P, p + s * 0.05, 'vidrio', v);
    for (let f = 0; f < n; f++) e ? caja(a, b, y0 + f * P - 0.2, y0 + f * P + 0.9, p, q, m, c) : caja(p, q, y0 + f * P - 0.2, y0 + f * P + 0.9, a, b, m, c);
  };
  // remate: antepecho de cubierta
  const borde = (x0, x1, z0, z1, h, c, m = 'liso') => caja(x0 - 0.12, x1 + 0.12, h - 0.35, h + 0.45, z0 - 0.12, z1 + 0.12, m, c);

  const L = 0x857058, LO = 0x6f5c48, G = 0x6d7072, NE = 0x34363a, OX = 0x5a3a2c, V = 0x5d6b72, B = 6, P = 2.75, HA = B + 8 * P, H = B + 15 * P, W = 50.7;
  // plataforma: lámina perforada color óxido, losa gris y sótano abierto
  vol(0, W, 0.4, 24.4, B, 'concreto', G);
  // alas
  [[0.1, 22.7], [27.1, 50.6]].forEach(([a, b]) => { vol(a, b, 0.6, 24.6, HA, 'ladrillo', L, B); borde(a, b, 0.6, 24.6, HA, LO, 'ladrillo'); });
  vol(22.7, 27.1, 4.6, 20, HA, 'liso', NE, B);
  // cuerpo alto con remate escalonado
  vol(9, 42, 4, 20, H, 'ladrillo', L, B); borde(9, 42, 4, 20, H, LO, 'ladrillo');
  vol(17, 36, 6, 18, H + 1.8, 'ladrillo', L, H);
  // alas por delante y por detrás: ventana, pila de balcones y ventana
  [['frente', 0.6], ['fondo', 24.6]].forEach(([c, p]) => {
    [[0.1, 1], [50.6, -1]].forEach(([e, s]) => {
      const t = (u, v) => s > 0 ? [e + u, e + v] : [e - v, e - u];
      cols(c, [t(2.4, 4.6), t(18.4, 20.4)], p, B, 8, P, 0.9, 1.45, 'ladrillo', L, V);
      const [a, b] = t(7, 16.4);
      balc(c, a, b, p, B + 0.2, 8, P, 0.6, G, 0x3f4a50);
    });
    trama(c, 22.8, 27, c === 'frente' ? 4.6 : 20, B, 8, P, 0.9, 'liso', G, 0x3f4a50);
  });
  // costados de las alas
  [['izq', 0.1], ['der', 50.6]].forEach(([c, p]) => cols(c, [[3, 5], [11, 12], [19, 21.4]], p, B, 8, P, 0.9, 1.45, 'ladrillo', L, V));
  // cuerpo alto: ventanas anchas en columnas
  [['frente', 4], ['fondo', 20]].forEach(([c, p]) => cols(c, [[10.4, 13.6], [16, 18.6], [21.6, 25.4], [28, 31.8], [34.4, 36.4], [38.6, 40.8]], p, HA + 0.4, 7, 2.69, 0.85, 1.45, 'ladrillo', L, V));
  [['izq', 9], ['der', 42]].forEach(([c, p]) => cols(c, [[5.6, 7.6], [10.6, 13.4], [16.4, 18.4]], p, HA + 0.4, 7, 2.69, 0.85, 1.45, 'ladrillo', L, V));
  // primer piso
  caja(0.2, W - 0.2, 3.3, 5, -0.1, 0.5, 'metal', OX);
  caja(0, W, 5, 5.7, -0.2, 0.5, 'concreto', 0x85888a);
  for (let i = 0; i < 6; i++) i % 3 === 1 ? pano('frente', 1.6 + i * 8.2, 7.6 + i * 8.2, 0, 3.2, 0.32, 'liso', 0x222426) : ventana('frente', 1.6 + i * 8.2, 7.6 + i * 8.2, 0.3, 3.1, 0.4, { vidrio: 0x3a464c, marco: NE, nx: 4 });
}
