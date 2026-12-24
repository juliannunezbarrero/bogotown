// Conjunto Turó, Carrera 53C con Calle 130: torre de ladrillo naranja, franjas claras y balcones grises.
export const medidas = { ancho: 44.0, fondo: 51.7, alto: 53.4 };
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
  const B = [[8.3, 22.9, 9.2, 18.3, 0], [7.1, 22.3, 18.3, 28.5, 0], [6.2, 22.7, 28.5, 34, 0], [4.9, 23.2, 34, 43, 0], [5.6, 21.9, 43, 48.5, 0], [6.1, 20.7, 48.5, 51.4, 0]];
  B.forEach(([x0, x1, z0, z1, c], i) => { const y = H + (i % 2) * 0.12; vol(x0, x1, z0, z1, y, c ? 'liso' : 'ladrillo', c ? C : L); techo(x0, x1, z0, z1, y + 0.03, 'concreto', 0x77756f); });
  vol(10, 18, 24, 34, H + 2.6, 'concreto', 0x8b8880, H);
  // cada tramo: L ladrillo con ventanas, C franja clara con ventanas, B pila de balcones, E testero claro con marco pardo
  const T = [['frente', 8.4, 22.8, 9.2, 'E'], ['fondo', 6.2, 20.6, 51.4, 'E'], ['izq', 9.4, 18.2, 8.3, 'L'], ['izq', 18.4, 23.3, 7.1, 'B'], ['izq', 23.5, 28.3, 7.1, 'B'], ['izq', 28.6, 33.8, 6.2, 'L'], ['izq', 34.1, 38.4, 4.9, 'B'], ['izq', 38.6, 42.8, 4.9, 'L'], ['izq', 43.1, 48.3, 5.6, 'L'], ['der', 9.4, 18.2, 22.9, 'L'], ['der', 18.4, 23.3, 22.3, 'B'], ['der', 23.5, 28.3, 22.3, 'B'], ['der', 28.6, 33.8, 22.7, 'L'], ['der', 34.1, 38.4, 23.2, 'B'], ['der', 38.6, 42.8, 23.2, 'L'], ['der', 43.1, 48.3, 21.9, 'L']];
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

  // portería: vestíbulo de vidrio bajo losa gris, marquesina sobre la entrada y muro de ladrillo con el nombre
  vol(0.3, 11, 1.4, 8.4, 3.6, 'ladrillo', L);
  vol(11, 21.8, 1, 9.3, 5.4, 'liso', 0x7a7b79);
  ventana('frente', 11.4, 21.4, 0.3, 4.6, 1, { vidrio: 0x46535a, marco: 0x55585a, nx: 6, ny: 3 });
  ventana('frente', 1, 10.4, 1.4, 2.7, 1.4, { vidrio: 0x46535a, marco: 0x55585a, nx: 5 });
  caja(10.6, 22.4, 5.4, 6.1, 0.2, 9.3, 'liso', 0x8f9090);
  caja(18, 37, 4.2, 4.9, 1.2, 8, 'liso', 0x8f9090);
  caja(36.6, 43.6, 0, 5, 2.4, 3.2, 'ladrillo', L);
  caja(36.6, 37.4, 0, 4.3, 3.2, 8, 'ladrillo', L);
  aviso('frente', 38.4, 42.6, 2.0, 3.6, 2.3, 'TURÓ', { fondo: 0xa35f3d, tinta: 0x2a2a2c });
}
