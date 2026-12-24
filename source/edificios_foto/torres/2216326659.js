// Edificio de ladrillo tostado de la Calle 133 con Carrera 19: tres cuerpos con balcones de vidrio y punto fijo acristalado.
export const medidas = { ancho: 57.3, fondo: 21.8, alto: 47.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Trama de una cara: lámina de vidrio, franja de muro por piso (a 8 cm) y muro entre columnas de ventanas (a 14 cm).
  // vs = columnas de ventana [desde, hasta]; f0/f1 = cuánto baja y sube la franja respecto al piso.
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  const trama = (c, a0, a1, p, y0, n, P, vs, o) => {
    const s = S[c], y1 = y0 + n * P, { v = V, m = 'ladrillo', k, kp = k, f0 = 0.4, f1 = 0.95 } = o;
    pano(c, vs[0][0], vs[vs.length - 1][1], y0, y1, p + s * 0.04, 'vidrio', v);
    for (let f = 0; f <= n; f++) pano(c, a0, a1, Math.max(y0, y0 + f * P - f0), f === n ? y1 : y0 + f * P + f1, p + s * 0.12, m, k);
    let u = a0;
    for (const q of [...vs, [a1, a1]]) { if (q[0] - u > 0.05) pano(c, u, q[0], y0, y1, p + s * 0.18, m, kp); u = q[1]; }
  };

  const V = 0x83939a, LA = 0x8a6a4c, LO = 0x755940, CO = 0x77756c, OSC = 0x25282a, P = 2.75, B = 3.4, N = 15, H = B + N * P;
  // tres cuerpos, costados bajos de fondo y dos brazos traseros
  const C = [[2.8, 15, 0.1, 9], [15, 19.1, 3.1, 9], [0.4, 5.7, 3.2, 10.5], [7.2, 19.1, 9, 21.4], [19.1, 24, 5.6, 13.4], [24, 37, 0.5, 14.6], [26.1, 34, 14.6, 18.3], [37, 42.2, 3.2, 12.9], [42.2, 54.5, 0.2, 8.6], [38.1, 50.1, 8.6, 21.5], [51.7, 56.9, 3.2, 10.6]];
  C.forEach(([a, b, c, d], i) => caja(a, b, B, H + (i === 2 || i === 10 ? -0.6 : i === 5 ? 0.5 : 0), c, d, 'ladrillo', LA));
  // primer piso retirado y oscuro, con machones de ladrillo
  caja(3.4, 54, 0, B, 4.2, 12.6, 'ladrillo', LO); caja(8, 18.5, 0, B, 12.6, 20.9, 'ladrillo', LO); caja(39, 49.4, 0, B, 12.6, 20.9, 'ladrillo', LO); caja(26.8, 33.4, 0, B, 12.6, 17.8, 'ladrillo', LO);
  for (const x of [2.8, 8, 14, 24, 30.4, 36, 42.2, 48, 53.5]) caja(x, x + 1, 0, B, 0.6, 4.2, 'ladrillo', LA);
  caja(0.4, 1.4, 0, B, 3.3, 10.4, 'ladrillo', LA); caja(55.9, 56.9, 0, B, 3.3, 10.4, 'ladrillo', LA);
  for (const [a, b] of [[4.4, 7.6], [9.4, 13.6], [25.4, 30], [31.8, 35.6], [43.6, 47.6], [49.4, 53.2]]) ventana('frente', a, b, 0.4, 2.8, 4.2, { vidrio: 0x3b464c, marco: OSC, nx: 3 });
  // cielo raso del primer piso
  C.forEach(([a, b, c, d]) => cuad([a, B, c], [b, B, c], [b, B, d], [a, B, d], 'liso', 0x6a6257));
  // Calle 133
  const o = { k: LA, f0: 0.55, f1: 0.95 };
  trama('frente', 2.8, 15, 0.1, B, N, P, [[3.4, 5.5], [6.2, 8.2], [9.4, 14.2]], o);
  trama('frente', 15, 19.1, 3.1, B, N, P, [[15.8, 16.6], [17.6, 18.3]], o);
  trama('frente', 24, 37, 0.5, B, N, P, [[25.6, 27.6], [28.4, 30.4], [31.8, 36.4]], o);
  trama('frente', 37, 42.2, 3.2, B, N, P, [[37.7, 38.5], [40, 41.5]], o);
  trama('frente', 42.2, 54.5, 0.2, B, N, P, [[42.8, 47.4], [48.4, 50.6], [51.6, 53.8]], o);
  for (let f = 0; f < N; f++) for (const [a, b, z] of [[9.2, 14.8, 0.1], [31.6, 36.8, 0.5], [42.4, 47.8, 0.2]]) {
    const y = B + f * P; caja(a, b, y - 0.25, y + 0.1, z - 1.3, z, 'concreto', CO); pano('frente', a, b, y + 0.1, y + 1, z - 1.24, 'vidrio', 0x97a5a6);
  }
  // punto fijo acristalado entre los dos primeros cuerpos
  pano('frente', 19.3, 23.8, 0, H - 0.4, 5.5, 'vidrio', 0x6f8a99);
  for (let f = 0; f <= N; f++) pano('frente', 19.3, 23.8, B + f * P - 0.35, B + f * P, 5.4, 'metal', 0x6d7577);
  for (const x of [19.2, 21.4, 23.6]) pano('frente', x, x + 0.25, 0, H, 5.35, 'metal', 0x6d7577);
  // costados y fondo, con el mismo ritmo
  trama('izq', 3.2, 10.5, 0.4, B, N - 1, P, [[4.4, 6], [7.6, 9.2]], o);
  trama('der', 3.2, 10.6, 56.9, B, N - 1, P, [[4.4, 6], [7.6, 9.2]], o);
  trama('fondo', 7.2, 19.1, 21.4, B, N, P, [[8.2, 10.2], [11, 13], [14.4, 18.2]], o);
  trama('fondo', 38.1, 50.1, 21.5, B, N, P, [[39, 42.8], [44.2, 46.2], [47, 49]], o);
  trama('fondo', 26.1, 34, 18.3, B, N, P, [[27, 29.4], [30.6, 33]], o);
  trama('izq', 9, 21.4, 7.2, B, N, P, [[11.6, 13.4], [16, 18]], o);
  trama('der', 8.6, 21.5, 50.1, B, N, P, [[11.6, 13.4], [16, 18]], o);
  // azotea
  caja(18.5, 25, H, H + 2.6, 6, 12.4, 'ladrillo', LO); caja(37.6, 41.8, H, H + 2, 5, 11, 'ladrillo', LO);
}
