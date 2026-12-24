// Edificio Marqués, Transversal 56 con Calle 104B: plataforma de ladrillo, torre con alas hundidas y cuatro pisos altos más angostos.
export const medidas = { ancho: 24.0, fondo: 25.4, alto: 42.4 };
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

  const L = 0x9a5f42, LO = 0x84503a, NE = 0x35363a, V = 0x8b979c, V2 = 0x59656c, B = 10.8, P = 2.8, F = 25;
  vol(0.2, 23.8, 0.6, F, B, 'ladrillo', L);                       // plataforma
  vol(4.7, 19.8, 2.4, F - 2.4, B + 7 * P, 'ladrillo', L, B);      // alas
  vol(6.4, 18.4, 0.6, F - 0.6, B + 11 * P, 'ladrillo', L, B);     // cuerpo central
  borde(4.7, 19.8, 2.4, F - 2.4, B + 7 * P, LO, 'ladrillo');
  borde(6.4, 18.4, 0.6, F - 0.6, B + 11 * P, LO, 'ladrillo');
  vol(9.5, 15.5, 8, 16, 43.6, 'ladrillo', LO, 41);
  // frente y fondo: ventana, balcón hundido con columna negra y ventana
  [['frente', 0.6], ['fondo', F - 0.6]].forEach(([c, p]) => {
    trama(c, 7.7, 17.1, p, B + 0.5, 11, P, 1.0, 'ladrillo', L, V, [[10.7, 11.1], [11.9, 12.8], [13.7, 14.1]], 'liso', NE);
  });
  // alas: vidrio de esquina a esquina con antepecho de ladrillo
  [['frente', 2.4], ['fondo', F - 2.4]].forEach(([c, p]) => [[4.75, 6.4], [18.4, 19.75]].forEach(([a, b], k) =>
    trama(c, a, b, p, B + 0.5, 6, P, 1.05, 'ladrillo', L, V, [k ? [a, a + 0.35] : [b - 0.35, b]], 'liso', NE)));
  [['izq', 4.7, 6.4], ['der', 19.8, 18.4]].forEach(([c, p, q]) => {
    trama(c, 2.5, 5.2, p, B + 0.5, 6, P, 1.05, 'ladrillo', L, V);
    cols(c, [[8, 10], [14.5, 16.5]], p, B + 0.4, 6, P, 0.9, 1.4, 'ladrillo', L, V2);
    trama(c, F - 5.2, F - 2.5, p, B + 0.5, 6, P, 1.05, 'ladrillo', L, V);
    cols(c, [[3, 6], [18.5, 21.5]], q, B + 7 * P + 0.4, 4, P, 0.9, 1.5, 'ladrillo', L, V);
  });
  // plataforma: juntas negras, celosía y acceso
  [0.3, 6.3, 18.2, 23.4].forEach(x => pano('frente', x, x + 0.3, 0, B, 0.45, 'liso', NE));
  pano('frente', 6.6, 18.2, 8.9, 9.5, 0.5, 'liso', NE);
  pano('frente', 6.6, 18.2, 4.4, 6.0, 0.5, 'liso', NE);
  aviso('frente', 6.8, 10.6, 4.2, 5.9, 0.4, 'MARQUÉS', { fondo: 0x8f8b80, tinta: 0x4a3426 });
  pano('frente', 1.0, 5.9, 0, 2.7, 0.5, 'metal', 0x25272a);
  ventana('frente', 7.2, 10.4, 0.4, 3.2, 0.6, { vidrio: V2, marco: NE, nx: 3 });
  ventana('frente', 11.6, 14.6, 0.05, 3.0, 0.6, { vidrio: 0x3c474d, marco: NE, nx: 2 });
  ventana('frente', 15.2, 17.8, 0.4, 3.2, 0.6, { vidrio: V2, marco: NE, nx: 2 });
  caja(11, 15.2, 3.2, 3.5, -0.8, 0.6, 'liso', NE);
}
