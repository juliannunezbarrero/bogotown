// Calle 63: torre de ladrillo con costillas y pilas de balcones, 25 pisos
export const medidas = { ancho: 32.8, fondo: 35.8, alto: 74.0 };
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

  const LAD = 0x94492f, LAD2 = 0x7d3b26, LOSA = 0xa39d90, CLA = 0xb3aea2, Y0 = 3.8, H = 2.7, N = 24, YT = Y0 + N * H;
  // Cara tipo del conjunto: costillas de ladrillo, una pila de balcones y columnas de ventanas claras
  const cara = (c, a, b, p, n, sale) => {
    const w = b - a, m = (a + b) / 2, k = Math.min(3, w * 0.17);
    balcones(c, m - k, m + k, p, Y0, n, H, sale, LOSA);
    trama(c, p, Y0, n, H, [[a + w * 0.07, a + w * 0.07 + 1.6], [m - k - 2.4, m - k - 0.7]], LAD);
    trama(c, p, Y0, n, H, [[m + k + 0.7, m + k + 2.4], [b - w * 0.07 - 1.6, b - w * 0.07]], LAD, { banda: CLA, matB: 'liso' });
    ventana(c, m - k, m + k, 0.1, 2.9, p, { vidrio: VID, marco: 0x2f2d2b, nx: 4 });
  };

  caja(1.4, 32, 0, YT + 1, 1.8, 33.4, 'ladrillo', LAD);
  // Costillas de las esquinas, mas altas que el cuerpo
  [[6, 11, 0.4, 1.8], [20.5, 25.5, 0.4, 1.8], [1.6, 6.6, 33.4, 35.3], [19.3, 31.9, 33.4, 34.9]].forEach(([a, b, c, d]) => caja(a, b, 0, YT + 2.6, c, d, 'ladrillo', LAD2));
  caja(0.2, 1.4, 0, YT + 2.6, 23.6, 32.8, 'ladrillo', LAD2);
  balcones('frente', 11.8, 19.7, 1.8, Y0, N, H, 1.3, LOSA);
  trama('frente', 0.4, Y0, N, H, [[7.4, 9.6]], LAD2); trama('frente', 0.4, Y0, N, H, [[21.9, 24.1]], LAD2);
  trama('frente', 1.8, Y0, N, H, [[2.4, 4.6]], LAD, { banda: CLA, matB: 'liso' });
  trama('frente', 1.8, Y0, N, H, [[27.2, 30.6]], LAD, { banda: CLA, matB: 'liso' });
  ventana('frente', 12.6, 18.9, 0.1, 2.9, 1.8, { vidrio: VID, marco: 0x2f2d2b, nx: 5 });
  balcones('fondo', 8, 18, 33.4, Y0, N, H, 1.3, LOSA);
  trama('fondo', 35.3, Y0, N, H, [[2.8, 5.2]], LAD2);
  trama('fondo', 34.9, Y0, N, H, [[20.6, 23], [28.2, 30.6]], LAD2, { banda: CLA, matB: 'liso' });
  balcones('izq', 8, 13.5, 1.4, Y0, N, H, 1.1, LOSA);
  trama('izq', 1.4, Y0, N, H, [[3.2, 5.6]], LAD);
  trama('izq', 1.4, Y0, N, H, [[15.4, 17.4], [19.6, 21.6]], LAD);
  trama('izq', 0.2, Y0, N, H, [[24.6, 27], [29.4, 31.8]], LAD2, { banda: CLA, matB: 'liso' });
  balcones('der', 15, 27, 32, Y0, N, H, 0.7, LOSA);
  trama('der', 32, Y0, N, H, [[3.4, 5.8], [8.6, 11]], LAD, { banda: CLA, matB: 'liso' });
  trama('der', 32, Y0, N, H, [[29.4, 32]], LAD);
  // Corona: anillo de ladrillo y cuarto de maquinas
  caja(8, 24, YT + 1, YT + 5.4, 10, 25, 'ladrillo', LAD2);
}
