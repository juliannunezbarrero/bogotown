// Torres de la Carrera 7 con Calle 53: tres cuerpos en molinete, uno claro y más alto, dos en ladrillo ocre.
export const medidas = { ancho: 23.4, fondo: 30.5, alto: 56.6 };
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

  const O = 0xa07c55, OC = 0xb09a76, G = 0xa9a69c, GO = 0x8d8a81, V = 0x57646b, W = 0xc0beb4, N = 20, P = 2.6, B = 2.6, H = B + (N - 1) * P + 0.7;
  vol(0, 9.4, 2, 9, H, 'ladrillo', O); vol(2.2, 9.3, 0, 11, H, 'ladrillo', O);              // A, suroccidente
  vol(3, 14.4, 20.3, 28, H, 'ladrillo', O); vol(6.3, 12.2, 17.2, 30.4, H, 'ladrillo', O);   // C, norte
  vol(13.7, 21.9, 5.1, 17.1, H + 2.6, 'concreto', G); vol(21.9, 23.4, 7.5, 14.7, H + 2.6, 'concreto', G); // B, oriente
  vol(4.3, 13.7, 9.8, 20.3, H, 'concreto', GO);                                              // núcleo
  borde(13.7, 21.9, 5.1, 17.1, H + 2.6, W); vol(15, 20.5, 7, 15, H + 5, 'concreto', G, H + 2);
  borde(2.2, 9.3, 0, 11, H, OC); borde(6.3, 12.2, 17.2, 30.4, H, OC);
  // cuerpo A: bandas claras y ventanas anchas entre costillas ocres
  trama('frente', 3, 8.6, 0, B, N - 1, P, 1.1, 'liso', OC, V, [[2.3, 3.2], [5.5, 6], [8.4, 9.2]], 'ladrillo', O);
  trama('der', 2.8, 7.4, 9.4, B, N - 1, P, 1.1, 'liso', OC, V, [[2.1, 2.9], [7.2, 8.9]], 'ladrillo', O);
  trama('izq', 2.6, 8.4, 0, B, N - 1, P, 1.1, 'liso', OC, V, [[2.1, 2.8], [5.2, 5.8], [8.2, 8.9]], 'ladrillo', O);
  // cuerpo B: muro claro con columnas de ventanas sueltas
  cols('der', [[8.3, 9.5], [12.4, 13.6]], 23.4, B, N, P, 0.95, 1.35, 'concreto', G, V);
  cols('der', [[5.6, 6.7], [15.4, 16.6]], 21.9, B, N, P, 0.95, 1.35, 'concreto', G, V);
  cols('frente', [[14.6, 15.8], [19.6, 20.8]], 5.1, B, N, P, 0.95, 1.35, 'concreto', G, V);
  cols('fondo', [[15, 16.4], [19.4, 20.8]], 17.1, B, N, P, 0.95, 1.35, 'concreto', G, V);
  // cuerpo C: ladrillo, con una pila ancha de ventana blanca
  trama('der', 24, 27.2, 14.4, B, N - 1, P, 1.1, 'liso', W, V);
  cols('der', [[21.2, 22.4]], 14.4, B, N - 1, P, 0.95, 1.35, 'ladrillo', O, V);
  cols('fondo', [[7.2, 8.4], [10, 11.2]], 30.4, B, N - 1, P, 0.95, 1.35, 'ladrillo', O, V);
  cols('izq', [[21.4, 22.6], [24.8, 27.2]], 3, B, N - 1, P, 0.95, 1.35, 'ladrillo', O, V);
  cols('izq', [[12.5, 13.7], [15, 16.2]], 4.3, B, N - 1, P, 0.95, 1.35, 'concreto', GO, V);
  // primer piso
  ventana('frente', 3, 8.6, 0.2, 2.4, 0, { vidrio: 0x3a464c, marco: 0x2e3032, nx: 4 });
  ventana('frente', 14.4, 21.2, 0.2, 2.4, 5.1, { vidrio: 0x3a464c, marco: 0x2e3032, nx: 4 });
  ventana('der', 8, 14.2, 0.2, 2.4, 23.4, { vidrio: 0x3a464c, marco: 0x2e3032, nx: 4 });
}
