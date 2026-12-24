// Conjunto Turó, Carrera 53C con Calle 130: torre de ladrillo naranja, franjas claras y balcones grises.
export const medidas = { ancho: 16.6, fondo: 32.4, alto: 56.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const S = { frente: -1, fondo: 1, izq: -1, der: 1 };
  const vol = (x0, x1, z0, z1, h, m, c, y = 0) => caja(x0, x1, y, h, z0, z1, m, c);
  // columnas de ventanas sobre muro: tira de vidrio de piso a techo y una franja de muro por piso
  const cols = (cara, L, p, y0, n, P, alf, hv, m, c, v) => L.forEach(([a, b]) => {
    pano(cara, a, b, y0, y0 + n * P, p + S[cara] * 0.03, 'vidrio', v);
    for (let f = 0; f <= n; f++) pano(cara, a - 0.05, b + 0.05, f ? y0 + (f - 1) * P + alf + hv : y0, f < n ? y0 + f * P + alf : y0 + n * P, p + S[cara] * 0.1, m, c);
  });
  // pila de balcones: vidrio al fondo y una losa con antepecho por piso
  const balc = (cara, a, b, p, y0, n, P, sal, c, v, m = 'liso') => {
    const s = S[cara], q = p + s * sal, e = cara === 'frente' || cara === 'fondo';
    pano(cara, a, b, y0, y0 + n * P, p + s * 0.05, 'vidrio', v);
    for (let f = 0; f < n; f++) e ? caja(a, b, y0 + f * P - 0.2, y0 + f * P + 0.9, p, q, m, c) : caja(p, q, y0 + f * P - 0.2, y0 + f * P + 0.9, a, b, m, c);
  };

  const L = 0xa35f3d, C = 0xaaa79d, BE = 0xa39878, MA = 0x6b583c, G = 0x9c9c98, V = 0x5b6870, N = 21, P = 2.6, H = N * P + 0.6;
  // volúmenes escalonados en planta
  const B = [[0.1, 16.4, 1.8, 6.6, 0], [3.1, 13.2, 0.1, 32.3, 0], [1.2, 15.299999999999999, 6.5, 13.4, 0], [0.2, 16.4, 13.3, 18.2, 0], [1.2, 15.299999999999999, 18.1, 25.2, 0], [0.1, 16.299999999999997, 25.1, 30.2, 0]];
  B.forEach(([x0, x1, z0, z1, c], i) => { const y = H + (i % 2) * 0.12; vol(x0, x1, z0, z1, y, c ? 'liso' : 'ladrillo', c ? C : L); techo(x0, x1, z0, z1, y + 0.03, 'concreto', 0x77756f); });
  vol(5, 11.5, 11, 20, H + 2.6, 'concreto', 0x8b8880, H);
  // cada tramo: L ladrillo con ventanas, C franja clara con ventanas, B pila de balcones, E testero claro con marco pardo
  const T = [['frente', 3.2, 13.099999999999998, 0.1, 'C'], ['frente', 0.2, 3, 1.8, 'L'], ['frente', 13.299999999999999, 16.299999999999997, 1.8, 'L'], ['fondo', 3.2, 13.099999999999998, 32.3, 'C'], ['fondo', 0.2, 3, 30.2, 'L'], ['fondo', 13.299999999999999, 16.2, 30.2, 'L'], ['izq', 1.9, 6.5, 0.1, 'L'], ['izq', 6.7, 9.9, 1.2, 'B'], ['izq', 10, 13.2, 1.2, 'C'], ['izq', 13.4, 18.1, 0.2, 'L'], ['izq', 18.3, 21.5, 1.2, 'C'], ['izq', 21.6, 25, 1.2, 'B'], ['izq', 25.3, 30.1, 0.1, 'L'], ['der', 1.9, 6.5, 16.4, 'L'], ['der', 6.7, 9.9, 15.299999999999999, 'B'], ['der', 10, 13.2, 15.299999999999999, 'C'], ['der', 13.4, 18.1, 16.4, 'L'], ['der', 18.3, 21.5, 15.299999999999999, 'C'], ['der', 21.6, 25, 15.299999999999999, 'B'], ['der', 25.3, 30.1, 16.299999999999997, 'L']];
  T.forEach(([c, a, b, p, t]) => {
    const w = b - a, s = S[c];
    if (t === 'B') return balc(c, a + 0.2, b - 0.2, p, P + 0.1, N - 1, P, 0.9, G, V);
    if (t === 'E') {
      pano(c, a, b, 0, H, p + s * 0.05, 'liso', BE);
      [[a, a + 0.9], [b - 0.9, b]].forEach(([u, v]) => pano(c, u, v, 0, H, p + s * 0.14, 'liso', MA));
      [0.62, 0.82, 1].forEach(k => pano(c, a, b, H * k - 1, H * k, p + s * 0.22, 'liso', MA));
      return cols(c, [[a + 1.4, a + 2.4], [b - 2.4, b - 1.4]], p + s * 0.06, 0.3, N, P, 0.95, 1.3, 'liso', BE, V);
    }
    const m = t === 'C' ? 'liso' : 'ladrillo', k = t === 'C' ? C : L;
    if (t === 'C') pano(c, a, b, 0, H, p + s * 0.06, m, k);
    const n = Math.max(1, Math.floor(w / 3)), q = w / n, r = [];
    for (let i = 0; i < n; i++) r.push([a + (i + 0.5) * q - 0.75, a + (i + 0.5) * q + 0.75]);
    cols(c, r, p + (t === 'C' ? s * 0.06 : 0), 0.3, N, P, 0.95, 1.3, m, k, V);
  });
}
