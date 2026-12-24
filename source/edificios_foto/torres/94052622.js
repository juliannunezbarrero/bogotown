// Calle 64 con Carrera 1: dos cuerpos corridos de ladrillo con remate escalonado, 17 pisos
export const medidas = { ancho: 48.0, fondo: 25.6, alto: 51.2 };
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

  const LAD = 0x9a553d, LAD2 = 0x86472f, LOSA = 0xaca698, GRI = 0x77756f, Y0 = 3.4, H = 2.6, N = 17, YT = Y0 + N * H;
  // Cuerpo sur (bajo) y cuerpo norte (alto), con el punto fijo gris entre los dos
  const A = N - 2, YA = Y0 + A * H;
  caja(0.6, 20.8, 0, YA + 1, 1.6, 16, 'ladrillo', LAD);
  caja(20.8, 23.8, 0, YT + 2.4, 7.6, 17.6, 'liso', GRI);
  caja(23.8, 35.5, 0, YT + 1, 8.8, 23.6, 'ladrillo', LAD);
  caja(35.5, 42, 0, YT + 1 - H, 8.4, 23.6, 'ladrillo', LAD);
  caja(42, 47.4, 0, YT + 1 - 3 * H, 6.9, 21.6, 'ladrillo', LAD2);
  caja(25.6, 35.4, 0, YT + 1, 23.6, 25.2, 'ladrillo', LAD2);
  [['frente', 1.6], ['fondo', 16]].forEach(([c, p]) => {
    trama(c, p, Y0, A, H, [[1.6, 3.6], [5, 7]], LAD);
    balcones(c, 8.2, 13.2, p, Y0, A, H, 1.1, LOSA);
    trama(c, p, Y0, A, H, [[14.4, 16.4], [17.8, 19.8]], LAD);
    ventana(c, 8.2, 13.2, 0.1, 2.7, p, { vidrio: VID, marco: 0x2f2d2b, nx: 4 });
    [2.2, 15.2].forEach(x => ventana(c, x, x + 3.6, 0.8, 2.6, p, { vidrio: VID, marco: 0x2f2d2b, nx: 3 }));
  });
  trama('frente', 8.8, Y0, N, H, [[24.6, 26.8]], LAD);
  balcones('frente', 28, 34.4, 8.8, Y0, N, H, 1.2, LOSA);
  trama('frente', 8.4, Y0, N - 1, H, [[36.4, 38.2], [39.4, 41.2]], LAD);
  trama('frente', 6.9, Y0, N - 3, H, [[43.2, 46.2]], LAD2);
  ventana('frente', 28, 34, 0.1, 2.7, 8.8, { vidrio: VID, marco: 0x2f2d2b, nx: 4 });
  trama('fondo', 25.2, Y0, N, H, [[26.4, 28.8], [32.2, 34.6]], LAD2);
  balcones('fondo', 36.2, 41.4, 23.6, Y0, N - 1, H, 1.1, LOSA);
  trama('fondo', 21.6, Y0, N - 3, H, [[43.2, 46.2]], LAD2);
  trama('izq', 0.6, Y0, A, H, [[3.4, 5.6], [7.6, 9.8], [11.8, 14]], LAD, { banda: LOSA, matB: 'liso' });
  trama('der', 47.4, Y0, N - 3, H, [[8.6, 11], [13, 15.4], [17.4, 19.8]], LAD2, { banda: LOSA, matB: 'liso' });
  // Remate escalonado
  caja(26, 33, YT + 1, YT + 3.6, 11, 20, 'ladrillo', LAD2);
  caja(7, 14, YA + 1, YA + 3.4, 5, 12.5, 'ladrillo', LAD2);
}
