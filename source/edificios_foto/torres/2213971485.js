// Conjunto en U de la Carrera 57 con Calle 124: ladrillo naranja sobre zócalo ciego, tajos grises y balcones de esquina.
export const medidas = { ancho: 83.4, fondo: 47.3, alto: 49.4 };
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

  const V = 0x87939a, LA = 0xa05f40, LO = 0x8c5036, GR = 0x74797a, GC = 0x8b8f8e, OSC = 0x26292b, P = 2.75, B = 4.8, N = 15, H = B + N * P;
  const o = { k: LA, f0: 0.45, f1: 0.95 };
  // zócalo ciego de ladrillo con respiraderos
  caja(0.8, 78.8, 0, B, 0.2, 18, 'ladrillo', LA); caja(0.6, 17.6, 0, B, 18, 35.2, 'ladrillo', LA); caja(61.8, 79.4, 0, B, 18, 35.2, 'ladrillo', LA);
  for (let i = 0; i < 16; i++) pano('frente', 3 + i * 4.8, 4.4 + i * 4.8, 3.4, 4, 0.1, 'liso', OSC);
  for (let i = 0; i < 7; i++) { pano('der', 3 + i * 4.4, 4.4 + i * 4.4, 3.4, 4, i < 4 ? 78.88 : 79.48, 'liso', OSC); pano('izq', 3 + i * 4.4, 4.4 + i * 4.4, 3.4, 4, i < 4 ? 0.7 : 0.5, 'liso', OSC); }
  // núcleo gris en los tajos y cuerpos de ladrillo con la esquina recortada para el balcón
  caja(12, 67, B, H - 1, 3.4, 14.4, 'liso', GR); caja(3.4, 14.2, B, H - 1, 14, 32.6, 'liso', GR); caja(65.2, 76.4, B, H - 1, 14, 32.6, 'liso', GR);
  for (const [a, b, c, d, e] of [[5.6, 17.3, 0.5, 6.4, 0], [1, 17.3, 6.4, 17.7, 0], [0.7, 14.6, 21.8, 32.9, 0.6], [20.7, 42.5, 0.3, 18, 0.6], [46.5, 57.5, 0.4, 17.8, 0], [61.3, 73.2, 0.5, 6.4, 0], [61.3, 78.2, 6.4, 17.8, 0], [64.9, 79.2, 21.9, 32.9, 0.6]])
    caja(a, b, B, H + e, c, d, 'ladrillo', LA);
  // Carrera 57
  trama('frente', 5.6, 17.3, 0.5, B, N, P, [[6.2, 9], [11.2, 12.8], [14.4, 16]], o);
  trama('frente', 20.7, 42.5, 0.3, B, N, P, [[21.6, 23.2], [24.4, 26], [27.6, 30.6], [32.2, 35.2], [36.8, 38.4], [39.8, 41.4]], o);
  trama('frente', 46.5, 57.5, 0.4, B, N, P, [[47.4, 49], [50.4, 53.4], [54.8, 56.4]], o);
  trama('frente', 61.3, 73.2, 0.5, B, N, P, [[62.4, 64], [65.6, 67.2], [69.6, 72.6]], o);
  // Calle 124 y costado sur, iguales
  for (const [c, p, q, i] of [['der', 78.2, 79.2, 73.2], ['izq', 1, 0.7, 5.6]]) {
    trama(c, 6.4, 17.7, p, B, N, P, [[7, 9.6], [11.6, 13], [14.8, 16.4]], o);
    trama(c, 21.9, 32.9, q, B, N, P, [[23, 24.6], [26, 27.6], [29.4, 32.2]], o);
    trama(c, 0.5, 6.4, i, B, N, P, [[1.4, 5.6]], o);
    for (const z of [18.6, 20.2]) pano(c, z, z + 0.8, B, H - 1.6, (c === 'der' ? 76.5 : 3.3), 'vidrio', 0x4d585e);
  }
  // balcones: esquinas, frente y remate de los costados
  for (let f = 0; f < N; f++) {
    const y = B + f * P;
    caja(1.6, 5.6, y - 0.25, y + 0.9, 2, 6.4, 'liso', GC); caja(73.2, 77.6, y - 0.25, y + 0.9, 2, 6.4, 'liso', GC);
    caja(27.3, 30.9, y - 0.25, y + 0.85, -0.8, 0.3, 'liso', GC); caja(31.9, 35.5, y - 0.25, y + 0.85, -0.8, 0.3, 'liso', GC); caja(50.1, 53.7, y - 0.25, y + 0.85, -0.7, 0.4, 'liso', GC);
    caja(79.2, 80.3, y - 0.25, y + 0.85, 29.1, 32.6, 'liso', GC); caja(0, 0.7, y - 0.25, y + 0.85, 29.1, 32.6, 'liso', GC);
  }
  // fondo de las alas: tajo gris con tira de ventanas; patio
  for (const x of [0.7, 64.9]) {
    trama('fondo', x, x + 13.9, 32.9, B, N, P, [[x + 2.6, x + 5.6], [x + 7.6, x + 8.4], [x + 9.8, x + 12.6]], o);
    pano('fondo', x + 5.8, x + 7.4, B, H + 0.6, 33.2, 'liso', GR); pano('fondo', x + 8.5, x + 9.7, B, H + 0.6, 33.2, 'liso', GR);
  }
  trama('fondo', 20.7, 42.5, 18, B, N, P, [[22, 24], [26, 28], [30, 33], [35, 37], [39, 41]], o);
  trama('fondo', 46.5, 57.5, 17.8, B, N, P, [[47.6, 49.6], [51, 53], [54.6, 56.6]], o);
  trama('der', 21.8, 32.9, 14.6, B, N, P, [[23.4, 25.4], [28.6, 30.6]], o); trama('izq', 21.9, 32.9, 64.9, B, N, P, [[23.4, 25.4], [28.6, 30.6]], o);
  // edificios bajos de acceso
  for (const x of [0.7, 61.3]) {
    const b = x < 5 ? 14.5 : 83.3;
    caja(x, b, 0, 10.2, 35.2, 47.2, 'ladrillo', LA); caja(x + 2.7, b - 5, 0, 9.4, 32.8, 35.3, 'ladrillo', LO);
    for (let i = 0; i < 3; i++) { const a = x + 1.4 + i * (b - x - 4) / 2.4; ventana('fondo', a, a + 2, 6.6, 8.8, 47.2, { vidrio: 0x5b676d, marco: OSC, nx: 2 }); pano('fondo', a, a + 2, 1.2, 4.6, 47.25, 'vidrio', 0x5b676d); }
    const c = x < 5 ? 'izq' : 'der', p = x < 5 ? x : b;
    for (let i = 0; i < 3; i++) ventana(c, 36.8 + i * 3.4, 38.8 + i * 3.4, 6.6, 8.8, p, { vidrio: 0x5b676d, marco: OSC, nx: 2 });
    ventana(c, 38, 45, 0.2, 5, p, { vidrio: 0x3f4a50, marco: OSC, nx: 6, ny: 2 });
  }
  // azotea
  for (const [a, b, c, d] of [[6, 12, 12, 20], [67, 73.4, 12, 20], [28, 35, 6, 13], [48.6, 55, 6, 13]]) caja(a, b, H - 1, H + 3.2, c, d, 'ladrillo', LO);
}
