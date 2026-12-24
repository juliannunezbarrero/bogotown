// Barra de 16 pisos al sur de la portería de Turó: testero gris y caras largas pardas en cuatro resaltos.
export const medidas = { ancho: 12.5, fondo: 44.5, alto: 42.9 };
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

  const T = 0x968565, M = 0x5f4a3b, G = 0x6f6d67, V = 0x56636a, NE = 0x303236, N = 16, P = 2.62, H = N * P + 0.4, W = 12.5;
  const Z = [[0.3, 12.7], [15.7, 20.8], [24.2, 28.9], [32.6, 44.4]];                            // resaltos a lo largo
  vol(2, W - 2, 1.3, 43.4, H - 0.1, 'liso', M);
  Z.forEach(([a, b]) => { vol(0.45, W - 0.45, a, b, H, 'liso', G); techo(0.45, W - 0.45, a, b, H + 0.05, 'concreto', 0x77756f); });
  vol(3.6, W - 3.6, 18, 27, H + 2.4, 'liso', G, H - 0.2);
  [['izq', 0.45, 2], ['der', W - 0.45, W - 2]].forEach(([c, p, q]) => {
    Z.forEach(([a, b]) => {
      const w = b - a, pil = [[a, a + 0.55], [b - 0.55, b]];
      if (w > 8) pil.push([a + w * 0.3, a + w * 0.3 + 0.9], [b - w * 0.3 - 0.9, b - w * 0.3]);
      trama(c, a, b, p, 0.2, N, P, 1.2, 'liso', M, V, pil, 'liso', T);
    });
    // retrocesos entre resaltos: balcones con baranda negra
    for (let i = 0; i < Z.length - 1; i++) trama(c, Z[i][1], Z[i + 1][0], q, 0.2, N, P, 1.1, 'liso', NE, V);
  });
  // testeros grises con dos columnas de ventana angosta
  [['frente', Z[0][0]], ['fondo', Z[Z.length - 1][1]]].forEach(([c, p]) => cols(c, [[2.6, 3.6], [W - 3.6, W - 2.6]], p, 0.2, N, P, 0.9, 1.4, 'liso', G, V));
}
