// Calle 103B: Balcony 103, ladrillo ocre y panete cafe con remate escalonado, 16 pisos
export const medidas = { ancho: 36.0, fondo: 54.1, alto: 51.25 };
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

  const OCR = 0x8b7258, OCR2 = 0x7d664e, CAF = 0x64564c, Y0 = 4.6, H = 2.95, MAR = 0x2c2a29;
  // Dos barras iguales (norte y sur) y el punto fijo entre ellas. Cuerpos: [x0, x1, retiro, pisos, color, vanos]
  const B = [
    [0.1, 3.6, 0, 10, OCR, [[0.8, 3.1]]],
    [3.6, 7, 0, 11, OCR, [[4.2, 6]]],
    [7, 14, 1.3, 12, OCR, [[7.8, 9.8], [11.2, 13]]],
    [14, 22.5, 1.3, 15, CAF, [[14.8, 17.6], [19, 21.8]]],
    [22.5, 27, 1.3, 14, CAF, [[23.6, 25.6]]],
    [27, 31.4, 0, 11, OCR, [[27.8, 28.6], [29.2, 30.9]]],
    [31.4, 35.9, 0, 10, OCR, [[32.1, 35]]]
  ];
  [['frente', 0.1, 21], ['fondo', 50.2, 30]].forEach(([c, q, atras]) => B.forEach(([a, b, r, n, k, v]) => {
    const s = S[c], p = q - s * r, y = Y0 + n * H, mat = k === CAF ? 'liso' : 'ladrillo';
    caja(a, b, Y0, y + 0.9, Math.min(p, atras), Math.max(p, atras), mat, k);
    trama(c, p, Y0, n, H, v, k, { mat, ant: 0.95 });
  }));
  // Zocalo de panete, retirado bajo las esquinas
  caja(0.5, 35.5, 0, Y0, 1.6, 48.7, 'liso', CAF);
  caja(9, 28, 0, Y0 + 13 * H, 21, 30, 'liso', CAF);
  // Terrazas volcadas del remate: cubos salientes
  [['frente', 0.4, 1.4], ['fondo', 48.9, 49.9]].forEach(([c, z0, z1]) => {
    caja(9.6, 11.8, Y0 + 11.2 * H, Y0 + 12 * H, z0, z1, 'ladrillo', OCR2);
    caja(7.2, 9.4, Y0 + 11.7 * H, Y0 + 12.3 * H, z0, z1, 'ladrillo', OCR2);
  });
  // Costados de las barras y del punto fijo
  [['izq', 0.1], ['der', 35.9]].forEach(([c, p]) => [[1.5, 20], [31, 49]].forEach(([a, b]) =>
    trama(c, p, Y0, 10, H, reparte(a, b, 4, 1.9), OCR, { ant: 0.95 })));
  trama('izq', 9, Y0, 13, H, [[22.4, 24.6], [26.4, 28.6]], CAF, { mat: 'liso' });
  trama('der', 28, Y0, 13, H, [[22.4, 24.6], [26.4, 28.6]], CAF, { mat: 'liso' });
  // Primer piso: porteria acristalada junto al letrero y puertas de garaje
  ventana('frente', 20, 27, 0.08, 3.9, 1.6, { vidrio: VID, marco: MAR, nx: 6, ny: 2 });
  aviso('frente', 28.6, 34.4, 0.5, 1.3, 1.5, 'BALCONY 103', { fondo: CAF, tinta: 0x1f1e1d });
  ventana('frente', 12.4, 14.4, 0.08, 2.6, 1.6, { vidrio: 0x2a2928, marco: MAR });
  pano('frente', 1.4, 9, 0.1, 3, 1.52, 'liso', 0xa7a49d);
  pano('fondo', 14, 21, 0.1, 3.4, 48.78, 'liso', 0x2f2d2c);
  caja(16, 21, Y0 + 15 * H + 0.9, Y0 + 15 * H + 2.4, 7, 15, 'liso', CAF);
}
