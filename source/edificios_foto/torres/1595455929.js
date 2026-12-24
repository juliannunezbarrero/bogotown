// Edificio de ladrillo pardo en la Carrera 2B con Calle 66 Bis: cuerpo largo con núcleos negros, torre de balcones y terrazas escalonadas.
export const medidas = { ancho: 59.4, fondo: 22.2, alto: 46.6 };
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

  const L = 0x72594a, NE = 0x303236, G = 0x85888a, V = 0x63727a, P = 2.8, B = 3.4, h = n => B + (n - 1) * P;
  vol(0, 6.5, 0.1, 17.3, h(12), 'ladrillo', L); borde(0, 6.5, 0.1, 17.3, h(12), 0x8d9a9d, 'vidrio');      // bloque nororiental
  vol(6.5, 10.4, 0.1, 17.3, h(16), 'ladrillo', L); vol(10.4, 15.6, 7.5, 17.3, h(16), 'ladrillo', L);       // torre de balcones
  borde(6.5, 15.6, 7.6, 17.3, h(16), L, 'ladrillo');
  vol(15.6, 20.3, 7.5, 17.3, h(14), 'ladrillo', L); vol(16.3, 20.3, 17.1, 22.1, h(14) + 1.6, 'liso', NE);   // núcleo negro
  vol(20.3, 45, 0.1, 17.3, h(14), 'ladrillo', L); borde(20.3, 45, 0.1, 17.3, h(14), L, 'ladrillo');
  // extremo suroccidental en terrazas
  for (let i = 0; i < 6; i++) vol(45, 59.3, i * 1.5 + 0.1, 17.3, h(8 + i), 'ladrillo', L, i ? h(7 + i) - 0.1 : 0);
  // fondo, hacia la Transversal 2
  cols('fondo', [[0.8, 2.6], [3.6, 5.8]], 17.3, B, 11, P, 0.8, 1.6, 'ladrillo', L, V);
  balc('fondo', 7, 13.6, 17.3, B + 2 * P, 13, P, 1.2, L, V, 'ladrillo');
  pano('fondo', 13.7, 15.5, 0, h(16) + 0.6, 17.5, 'liso', NE);
  cols('fondo', [[17.6, 19]], 22.1, B, 13, P, 0.9, 1.4, 'liso', NE, V);
  trama('fondo', 20.6, 28, 17.3, B, 13, P, 0.95, 'ladrillo', L, V, [[24, 24.5]], 'liso', NE);
  cols('fondo', [[30, 32.4], [34, 35.4], [37.6, 40], [42.4, 44.4]], 17.3, B, 13, P, 0.85, 1.5, 'ladrillo', L, V);
  cols('fondo', [[47, 49.4], [52, 53.6], [56, 58]], 17.3, B, 12, P, 0.85, 1.5, 'ladrillo', L, V);
  // frente a la Carrera 2B
  trama('frente', 0.8, 5.8, 0.1, B, 11, P, 0.95, 'ladrillo', L, V, [[3.1, 3.5]], 'liso', NE);
  cols('frente', [[7.2, 9.6]], 0.1, B, 15, P, 0.85, 1.5, 'ladrillo', L, V);
  trama('frente', 11, 19.8, 7.5, B, 13, P, 0.95, 'liso', NE, V, [[15.2, 15.8]], 'liso', NE);
  balc('frente', 22, 28.4, 0.1, B + 0.2, 13, P, 0.9, G, V);
  cols('frente', [[30.4, 32.8], [35, 36.4]], 0.1, B, 13, P, 0.85, 1.5, 'ladrillo', L, V);
  balc('frente', 38, 43.8, 0.1, B + 0.2, 13, P, 0.9, G, V);
  cols('frente', [[46.4, 49.4], [51.6, 54], [56, 58.4]], 0.1, B, 7, P, 0.85, 1.5, 'ladrillo', L, V);
  for (let i = 1; i < 6; i++) pano('frente', 46, 58.4, h(7 + i) + 0.4, h(8 + i) - 0.5, i * 1.5 + 0.05, 'vidrio', V);
  // costados
  trama('izq', 10.6, 15.6, 0, B, 10, P, 0.95, 'liso', NE, V, [[13, 13.3]], 'liso', NE);
  cols('izq', [[2.4, 4.4], [6.4, 7.4]], 0, B, 11, P, 0.85, 1.5, 'ladrillo', L, V);
  cols('izq', [[9.6, 11.4], [13.6, 15.4]], 6.5, h(12) + 0.4, 4, P - 0.1, 0.85, 1.5, 'ladrillo', L, V);
  cols('der', [[8.4, 10], [13, 15]], 59.3, B, 11, P, 0.85, 1.5, 'ladrillo', L, V);
  // primer piso (en ladera: muro liso hasta y = 0)
  ventana('frente', 11.6, 19.4, 1.0, 3.1, 7.5, { vidrio: 0x3a464c, marco: NE, nx: 5 });
  ventana('frente', 23, 28, 1.0, 3.0, 0.1, { vidrio: 0x3a464c, marco: NE, nx: 3 });
  pano('frente', 32, 38, 0, 2.8, 0.02, 'metal', 0x2b2d30);
}
