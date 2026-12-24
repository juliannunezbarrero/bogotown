// Torre de vivienda en la Calle 60, Chapinero: en febrero de 2025 estaba en obra gris con todos los pisos fundidos; aquí va ya cerrada.
export const medidas = { ancho: 33.2, fondo: 20.0, alto: 53.4 };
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
  // remate: antepecho de cubierta
  const borde = (x0, x1, z0, z1, h, c, m = 'liso') => caja(x0 - 0.12, x1 + 0.12, h - 0.35, h + 0.45, z0 - 0.12, z1 + 0.12, m, c);

  const C = 0x938d80, C2 = 0x837d71, L = 0x92664b, V = 0x5a676e, N = 18, P = 2.6, B = 4.4, H = B + N * P;
  vol(0.2, 26.3, 0.3, 19.9, H, 'concreto', C);
  vol(26.2, 33.1, 13.7, 19.9, H, 'concreto', C2);
  borde(0.2, 26.3, 0.3, 19.9, H, C2, 'concreto');
  vol(9, 17, 7, 15, H + 2.6, 'concreto', C2, H);
  // frente a la Calle 60: costillas de concreto y antepechos de ladrillo
  const pil = [];
  for (let i = 0; i <= 8; i++) pil.push([0.2 + i * 3.2, 0.7 + i * 3.2]);
  trama('frente', 0.3, 26.2, 0.3, B, N, P, 1.15, 'ladrillo', L, V, pil, 'concreto', C);
  trama('fondo', 0.3, 33, 19.9, B, N, P, 1.15, 'ladrillo', L, V, [...pil, [28.9, 29.4], [32.6, 33.1]], 'concreto', C);
  // costado oriental: culata de concreto con juntas; occidental: columnas de ventanas
  for (let f = 0; f <= N; f++) pano('izq', 0.4, 19.8, B + f * P - 0.15, B + f * P + 0.1, 0.12, 'concreto', C2);
  cols('der', [[1.6, 3.2], [6, 7.6], [10.2, 11.8]], 26.3, B, N, P, 0.9, 1.4, 'concreto', C, V);
  pano('der', 0.3, 1.2, 0, H, 26.42, 'ladrillo', L);
  cols('der', [[15.5, 17.7]], 33.1, B, N, P, 0.9, 1.4, 'concreto', C2, V);
  cols('frente', [[28.5, 31]], 13.7, B, N, P, 0.9, 1.4, 'concreto', C2, V);
  // primer piso
  pano('frente', 0.3, 26.2, 3.6, 4.4, 0.15, 'concreto', C2);
  for (let i = 0; i < 4; i++) ventana('frente', 1 + i * 6.4, 6 + i * 6.4, 0.3, 3.3, 0.3, { vidrio: 0x3b474d, marco: 0x2c2e30, nx: 3 });
}
