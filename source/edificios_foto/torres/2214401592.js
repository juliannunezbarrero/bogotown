// Conjunto Turó, Carrera 53C con Calle 130: torre de ladrillo naranja, franjas claras y balcones grises.
export const medidas = { ancho: 33.8, fondo: 19.1, alto: 56.0 };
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
  const B = [[0.1, 17.3, 0.6, 17.6, 0], [4, 14, 0.1, 19, 0], [17.2, 22.5, 4, 14.4, 1], [22.4, 31, 0.6, 17, 0], [31, 33.7, 4.9, 13.6, 0]];
  B.forEach(([x0, x1, z0, z1, c], i) => { const y = H + (i % 2) * 0.12; vol(x0, x1, z0, z1, y, c ? 'liso' : 'ladrillo', c ? C : L); techo(x0, x1, z0, z1, y + 0.03, 'concreto', 0x77756f); });
  vol(16, 24, 5, 13, H + 2.6, 'concreto', 0x8b8880, H);
  // cada tramo: L ladrillo con ventanas, C franja clara con ventanas, B pila de balcones, E testero claro con marco pardo
  const T = [['frente', 0.3, 3.9, 0.6, 'L'], ['frente', 4.1, 8.6, 0.1, 'B'], ['frente', 8.7, 13.9, 0.1, 'C'], ['frente', 14.1, 17.2, 0.6, 'L'], ['frente', 18, 21.8, 4, 'C'], ['frente', 22.6, 25.4, 0.6, 'B'], ['frente', 25.5, 30.9, 0.6, 'L'], ['fondo', 0.3, 3.9, 17.6, 'L'], ['fondo', 4.1, 8.6, 19, 'B'], ['fondo', 8.7, 13.9, 19, 'C'], ['fondo', 14.1, 17.2, 17.6, 'L'], ['fondo', 18, 21.8, 14.4, 'C'], ['fondo', 22.6, 25.4, 17, 'B'], ['fondo', 25.5, 30.9, 17, 'L'], ['izq', 0.8, 6, 0.1, 'L'], ['izq', 6.1, 9.4, 0.1, 'B'], ['izq', 9.5, 12.4, 0.1, 'C'], ['izq', 12.5, 17.4, 0.1, 'L'], ['der', 5, 8, 33.7, 'B'], ['der', 8.1, 13.5, 33.7, 'C'], ['der', 0.8, 4.8, 31, 'L'], ['der', 13.7, 16.9, 31, 'L']];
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
