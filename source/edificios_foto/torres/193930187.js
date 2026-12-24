// Calle 91: torre blanca de terrazas escalonadas con costado de bandas oscuras, 17 pisos
export const medidas = { ancho: 22.3, fondo: 46.2, alto: 53.4 };
export default function edificio({caja, pano, techo, cuad, ventana, aviso}){
  const VID = 0x3f4d58;
  // Trama: una lamina de vidrio, un antepecho por piso y machones de piso a techo entre los vanos
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  const trama = (c, p, y0, n, h, vanos, muro, { banda = muro, ant = 1.1, mat = 'ladrillo', matB = mat, vid = VID } = {}) => {
    const s = S[c], a = vanos[0][0], b = vanos[vanos.length - 1][1], y1 = y0 + n * h;
    pano(c, a, b, y0, y1, p + s * 0.03, 'vidrio', vid);
    for (let i = 0; i < n; i++) pano(c, a, b, y0 + i * h, y0 + i * h + ant, p + s * 0.11, matB, banda);
    for (let i = 1; i < vanos.length; i++) pano(c, vanos[i - 1][1], vanos[i][0], y0, y1, p + s * 0.17, mat, muro);
  };
  // Pila de balcones: vidrio al fondo y una losa con antepecho por piso
  const balcones = (c, a, b, p, y0, n, h, sale, color, alto = 0.95) => {
    const s = S[c], q0 = Math.min(p, p + s * sale), q1 = Math.max(p, p + s * sale);
    pano(c, a, b, y0, y0 + n * h, p + s * 0.03, 'vidrio', VID);
    for (let i = 0; i < n; i++) c === 'frente' || c === 'fondo'
      ? caja(a, b, y0 + i * h - 0.2, y0 + i * h + alto, q0, q1, 'liso', color)
      : caja(q0, q1, y0 + i * h - 0.2, y0 + i * h + alto, a, b, 'liso', color);
  };
  // n vanos iguales de ancho w repartidos entre a y b
  const reparte = (a, b, n, w) => Array.from({ length: n }, (_, i) => { const m = a + (b - a) * (i + 0.5) / n; return [m - w / 2, m + w / 2]; });

  const BLA = 0xb9b7b0, BLA2 = 0xa9a7a1, PAN = 0x99958f, LAD = 0x8a6450, OSC = 0x25282b, Y0 = 3.6, H = 2.95, N = 16, YT = Y0 + N * H;
  // La terraza baja hacia el oriente (izquierda) de a dos pisos por escalon: [x0, x1, pisos]
  const E = [[1.2, 5.7, N - 7], [5.7, 11, N - 5], [11, 16.4, N - 2], [16.4, 22.1, N]];
  E.forEach(([a, b, n], i) => caja(a, b, 0, Y0 + n * H + (i === 3 ? 1 : 0.9), i ? 2.6 : 3, i ? 41 : 39.8, 'liso', BLA));
  caja(18.6, 22.1, 0, YT + 1, 1.3, 2.6, 'liso', BLA);
  caja(7, 22.1, 0, Y0 + 9 * H, 41, 46, 'liso', BLA2);
  // Balcones blancos en zigzag: alternan el vuelo entre un cuerpo y el siguiente
  E.forEach(([a, b, n], i) => {
    const p = i ? 2.6 : 3, x1 = i === 3 ? 18.6 : b;
    balcones('frente', a, x1, p, Y0, n, H, i % 2 ? 2.3 : 1.5, BLA, 1.05);
  });
  // Costado occidental: panel gris liso y detras bandas de vidrio oscuro y ladrillo
  pano('der', 1.3, 9, 0, YT + 1, 22.15, 'liso', PAN);
  trama('der', 22.1, Y0, N, H, [[9, 24], [25, 40]], LAD, { ant: 0.95, vid: OSC });
  trama('der', 22.1, Y0, 8, H, [[41.6, 45.4]], BLA2, { mat: 'liso' });
  trama('izq', 1.2, Y0, 9, H, [[6, 9], [12, 15], [20, 23], [27, 30], [34, 37]], BLA, { mat: 'liso' });
  trama('izq', 5.7, Y0 + 10 * H, 1, H, [[6, 9], [27, 30]], BLA, { mat: 'liso' });
  trama('fondo', 41, Y0 + 9 * H, 5, H, [[11.6, 15], [17.4, 21]], BLA, { mat: 'liso' });
  trama('fondo', 46, Y0, 8, H, [[8.4, 12.6], [15, 20.6]], BLA2, { mat: 'liso' });
  // Primer piso y cubierta
  ventana('frente', 6.4, 10.6, 0.5, 3, 2.6, { vidrio: VID, marco: 0x33322f, nx: 3 });
  ventana('frente', 11.8, 16, 0.08, 3, 2.6, { vidrio: VID, marco: 0x33322f, nx: 4 });
  caja(17, 21.4, YT + 1, YT + 2.6, 14, 24, 'liso', PAN);
}
