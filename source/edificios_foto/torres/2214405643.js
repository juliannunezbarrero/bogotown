// Torres de ladrillo con marco negro sobre la Transversal 53D: plataforma de tres niveles y dos barras de 17 pisos.
export const medidas = { ancho: 51.0, fondo: 38.4, alto: 47.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const S = { frente: -1, fondo: 1, izq: -1, der: 1 };
  const vol = (x0, x1, z0, z1, h, m, c, y = 0) => caja(x0, x1, y, h, z0, z1, m, c);
  // trama: una lámina de vidrio, un antepecho corrido por piso y pilastras encima
  const trama = (cara, a, b, p, y0, n, P, h, m, c, v, pil = [], mp = m, cp = c) => {
    const s = S[cara];
    pano(cara, a, b, y0, y0 + n * P, p + s * 0.03, 'vidrio', v);
    for (let f = 0; f <= n; f++) pano(cara, a, b, y0 + f * P - (f ? 0.3 : 0), f < n ? y0 + f * P + h - 0.3 : y0 + n * P + 0.05, p + s * 0.11, m, c);
    pil.forEach(([u, w]) => pano(cara, u, w, y0, y0 + n * P + 0.05, p + s * 0.17, mp, cp));
  };
  // remate: antepecho de cubierta
  const borde = (x0, x1, z0, z1, h, c, m = 'liso') => caja(x0 - 0.12, x1 + 0.12, h - 0.35, h + 0.45, z0 - 0.12, z1 + 0.12, m, c);

  const L = 0x9a5a3a, C = 0xa29a86, NE = 0x2f3033, V = 0x5b6870, N = 17, P = 2.7, H = N * P + 0.4, B = 11.6;
  // plataforma con marco negro
  vol(0, 18.9, 0.5, 18.6, B, 'ladrillo', L);
  caja(0, 18.9, B - 1.5, B, -0.3, 0.6, 'liso', NE); caja(0, 18.9, 3.4, 4.9, -0.3, 0.6, 'liso', NE);
  caja(0, 2.6, 4.9, B - 1.5, -0.3, 0.6, 'liso', NE); caja(17.9, 18.9, 4.9, B - 1.5, -0.3, 0.6, 'liso', NE);
  pano('izq', 0.5, 18.6, 3.4, B, -0.08, 'liso', NE);
  ventana('frente', 2.8, 7.6, 5.1, 6.7, 0.5, { vidrio: V, marco: NE, nx: 4 });
  caja(2.6, 11.6, 6.9, 8.1, -0.2, 0.6, 'liso', 0x7d7d7a);
  ventana('frente', 2.8, 7.4, 8.4, 9.9, 0.5, { vidrio: V, marco: NE, nx: 4 });
  ventana('frente', 13, 17.6, 5.1, 9.9, 0.5, { vidrio: V, marco: 0x8c8c88, nx: 3, ny: 3 });
  baranda('frente', 0, 18.9, B, 0.2, { alto: 1.1, vidrio: 0x8fa0a4, color: 0x8c8c88 });
  [[2.6, 5.4], [5.6, 8.4]].forEach(([a, b]) => pano('frente', a, b, 0, 3, 0.42, 'metal', 0x4a3a30));
  ventana('frente', 11.6, 14.4, 1, 2.8, 0.5, { vidrio: 0x3a464c, marco: NE });
  ventana('frente', 15.4, 18.4, 0.6, 2.9, 0.5, { vidrio: 0x3a464c, marco: NE, nx: 2 });
  // torres: dos bloques al sur y uno detrás de la plataforma, unidos por núcleos negros
  [[18.9, 28.2, 3, 18.5], [30.3, 38, 3.1, 19.1], [40.3, 49.9, 3, 19.2], [11, 17.2, 20.6, 37.8], [20.6, 27.1, 20.6, 37.8]].forEach(([a, b, c, d]) => { vol(a, b, c, d, H, 'ladrillo', L); borde(a, b, c, d, H, L, 'ladrillo'); });
  vol(28.2, 30.3, 6.3, 15.8, H + 1.8, 'liso', NE); vol(38, 40.3, 8.3, 16.5, H + 1.8, 'liso', NE);
  vol(17.2, 20.6, 18.4, 36.4, H + 1.8, 'liso', NE);
  const cara = (c, a, b, p, y0 = 0.4, n = N) => {
    const w = b - a, pil = [];
    for (let i = 0; i < 4; i++) pil.push([a + i * (w - 0.9) / 3, a + i * (w - 0.9) / 3 + 0.9]);
    trama(c, a, b, p, y0, n, P, 1.15, 'liso', C, V, pil, 'ladrillo', L);
  };
  [[18.9, 28.2, 3, 18.5], [30.3, 38, 3.1, 19.1], [40.3, 49.9, 3, 19.2]].forEach(([a, b, c, d]) => { cara('frente', a, b, c); cara('fondo', a, b, d); });
  cara('der', 3, 19.2, 49.9); cara('izq', 3, 18.5, 18.9, 0.4 + 5 * P, 12);
  cara('izq', 20.6, 37.8, 11); cara('der', 20.6, 37.8, 27.1);
  [[11, 17.2], [20.6, 27.1]].forEach(([a, b]) => { cara('fondo', a, b, 37.8); cara('frente', a, b, 20.6, 0.4 + 4 * P, 13); });
}
