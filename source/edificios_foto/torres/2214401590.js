// Conjunto Turó, Carrera 53C con Calle 130: torre de ladrillo naranja, franjas claras y balcones grises.
export const medidas = { ancho: 19.1, fondo: 33.6, alto: 56.0 };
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
  const B = [[0.1, 17.4, 1.7, 18.3, 0], [4, 14.2, 0.1, 3, 0], [17.3, 19, 5.9, 13.1, 0], [3, 13.2, 18.2, 22.2, 1], [1.1, 17.1, 22.1, 30.6, 0], [4.4, 13.9, 30.5, 33.5, 0]];
  B.forEach(([x0, x1, z0, z1, c], i) => { const y = H + (i % 2) * 0.12; vol(x0, x1, z0, z1, y, c ? 'liso' : 'ladrillo', c ? C : L); techo(x0, x1, z0, z1, y + 0.03, 'concreto', 0x77756f); });
  vol(5, 12, 12, 24, H + 2.6, 'concreto', 0x8b8880, H);
  // cada tramo: L ladrillo con ventanas, C franja clara con ventanas, B pila de balcones, E testero claro con marco pardo
  const T = [['frente', 0.3, 3.9, 1.7, 'L'], ['frente', 4.1, 8.4, 0.1, 'B'], ['frente', 8.5, 14.1, 0.1, 'C'], ['frente', 14.3, 17.2, 1.7, 'L'], ['fondo', 4.6, 8.8, 33.5, 'B'], ['fondo', 8.9, 13.8, 33.5, 'C'], ['fondo', 1.2, 4.3, 30.6, 'L'], ['fondo', 14, 17, 30.6, 'L'], ['izq', 2, 7, 0.1, 'L'], ['izq', 7.1, 11, 0.1, 'B'], ['izq', 11.1, 14, 0.1, 'C'], ['izq', 14.1, 18.2, 0.1, 'L'], ['izq', 18.4, 22, 3, 'C'], ['izq', 22.3, 25.6, 1.1, 'B'], ['izq', 25.7, 30.5, 1.1, 'L'], ['der', 6, 9.4, 19, 'B'], ['der', 9.5, 13, 19, 'C'], ['der', 2, 5.8, 17.4, 'L'], ['der', 13.3, 18.2, 17.4, 'L'], ['der', 18.4, 22, 13.2, 'C'], ['der', 22.3, 25.6, 17.1, 'B'], ['der', 25.7, 30.5, 17.1, 'L']];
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
