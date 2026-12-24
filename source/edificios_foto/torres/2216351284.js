// Torre de ladrillo naranja sobre plataforma rayada, Carrera 35 con Calle 63F.
export const medidas = { ancho: 65.2, fondo: 27.1, alto: 57.6 };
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

  const L = 0x9e5b3b, G = 0x8d9292, NE = 0x37383b, PB = 0x7d6248, V = 0x66747b, B = 13, N = 16, P = 2.7, H = B + N * P;
  // plataforma: ladrillo pardo con franjas verticales negras
  vol(0, 65, 0, 21.9, B, 'ladrillo', PB); vol(24.4, 61, 21.8, 27, B, 'ladrillo', PB);
  for (let i = 0; i < 18; i++) pano('frente', 1.6 + i * 3.6, 2.9 + i * 3.6, [5.4, 27, 48.6].some(x => 1.6 + i * 3.6 < x + 5.8 && 2.9 + i * 3.6 > x - 0.2) ? 3.6 : 0.6, B - 0.7, -0.08, 'vidrio', 0x2f3437);
  for (let i = 0; i < 10; i++) pano('fondo', 25.4 + i * 3.6, 26.7 + i * 3.6, 0.6, B - 0.7, 27.08, 'vidrio', 0x2f3437);
  for (let i = 0; i < 7; i++) pano('fondo', 1 + i * 3.4, 2.2 + i * 3.4, 0.6, B - 0.7, 21.98, 'vidrio', 0x2f3437);
  ['izq', 'der'].forEach((c, k) => { for (let i = 0; i < 6; i++) pano(c, 1.4 + i * 3.4, 2.6 + i * 3.4, 0.6, B - 0.7, k ? 65.08 : -0.08, 'vidrio', 0x2f3437); });
  for (let i = 0; i < 3; i++) ventana('frente', 5.4 + i * 21.6, 11 + i * 21.6, 0.2, 3.2, 0, { vidrio: 0x3a464c, marco: NE, nx: 4 });
  // torre
  const X0 = 12.6, X1 = 44.7, Z0 = 3, Z1 = 22;
  vol(X0, X1, Z0, Z1, H, 'ladrillo', L, B);
  borde(X0, X1, Z0, Z1, H, L, 'ladrillo');
  vol(23, 33, 8, 16, H + 2.8, 'ladrillo', L, H);
  // caras largas: ventanas en las puntas, balcones grises junto a una costilla negra y ventanas al centro
  [['fondo', Z1], ['frente', Z0]].forEach(([c, p]) => {
    const s = S[c];
    cols(c, [[X0 + 1.6, X0 + 3], [X0 + 4, X0 + 5.6], [X1 - 2.4, X1 - 1]], p, B, N, P, 0.95, 1.35, 'ladrillo', L, V);
    balc(c, X0 + 6.4, X0 + 9.2, p, B + 0.2, N, P, 1.0, G, V);
    pano(c, X0 + 9.3, X0 + 10.1, B, H + 0.4, p + s * 0.2, 'liso', NE);
    balc(c, X0 + 10.2, X0 + 12.8, p, B + 0.2, N, P, 1.0, G, V);
    trama(c, X0 + 14, X1 - 7.6, p, B, N, P, 1.35, 'ladrillo', L, V, [[X0 + 16.4, X0 + 17.2], [X0 + 19.8, X0 + 21]]);
    balc(c, X1 - 6.8, X1 - 3.4, p, B + 0.2, N, P, 1.0, G, V);
  });
  // costados: tres columnas anchas
  [['izq', X0], ['der', X1]].forEach(([c, p]) => cols(c, [[5, 7.6], [10.2, 12.8], [15.6, 18.6]], p, B, N, P, 0.95, 1.35, 'ladrillo', L, V));
}
