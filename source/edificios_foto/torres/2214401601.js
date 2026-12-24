// Conjunto Turó, Carrera 53C con Calle 130: torre de ladrillo naranja, franjas claras y balcones grises.
export const medidas = { ancho: 42.1, fondo: 18.6, alto: 53.4 };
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

  const L = 0xa35f3d, C = 0xaaa79d, BE = 0xa39878, MA = 0x6b583c, G = 0x9c9c98, V = 0x5b6870, N = 20, P = 2.6, H = N * P + 0.6;
  // volúmenes escalonados en planta
  const B = [[0, 3.2, 1.9, 16.5, 0], [3.2, 9.1, 0.9, 17.5, 0], [9.1, 19.4, 2.3, 16.2, 0], [19.4, 24.9, 1.1, 17.5, 0], [24.9, 33.4, 0.05, 18.6, 0], [33.4, 38.9, 0.9, 17.6, 0], [38.9, 42.1, 2.1, 16.6, 0]];
  B.forEach(([x0, x1, z0, z1, c], i) => { const y = H + (i % 2) * 0.12; vol(x0, x1, z0, z1, y, c ? 'liso' : 'ladrillo', c ? C : L); techo(x0, x1, z0, z1, y + 0.03, 'concreto', 0x77756f); });
  vol(15, 25, 5, 13, H + 2.6, 'concreto', 0x8b8880, H);
  // cada tramo: L ladrillo con ventanas, C franja clara con ventanas, B pila de balcones, E testero claro con marco pardo
  const T = [['frente', 3.3, 9, 0.9, 'L'], ['frente', 9.3, 14.2, 2.3, 'B'], ['frente', 14.4, 19.2, 2.3, 'B'], ['frente', 19.5, 24.8, 1.1, 'L'], ['frente', 25, 29, 0.05, 'B'], ['frente', 29.2, 33.3, 0.05, 'L'], ['frente', 33.5, 38.8, 0.9, 'L'], ['fondo', 3.3, 9, 17.5, 'L'], ['fondo', 9.3, 14.2, 16.2, 'B'], ['fondo', 14.4, 19.2, 16.2, 'B'], ['fondo', 19.5, 24.8, 17.5, 'L'], ['fondo', 25, 29, 18.6, 'B'], ['fondo', 29.2, 33.3, 18.6, 'L'], ['fondo', 33.5, 38.8, 17.6, 'L'], ['izq', 2, 16.4, 0, 'E'], ['der', 2.2, 16.5, 42.1, 'E']];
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
