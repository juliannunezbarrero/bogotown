// Calle 64: torre esbelta de ladrillo con machones grises y ventanas de esquina, 30 pisos
export const medidas = { ancho: 27.1, fondo: 21.3, alto: 83.02 };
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

  const LAD = 0x9c563e, LAD2 = 0x86472f, LOSA = 0xa8a397, GRI = 0x75736e, Y0 = 3.6, H = 2.58, N = 29, YT = Y0 + N * H;
  caja(0.3, 21.4, 0, YT + 1, 1.5, 18, 'ladrillo', LAD);
  caja(6.8, 18.7, 0, YT + 3.4, 0.3, 19.2, 'ladrillo', LAD);
  caja(21.4, 26.9, 0, YT + 1 - H, 2.7, 7.1, 'ladrillo', LAD);
  caja(14, 18.1, 0, YT + 3.4, 19.2, 21.1, 'liso', GRI);
  caja(21.4, 22.9, 0, YT + 1 - H, 14.3, 17.8, 'ladrillo', LAD2);
  // Frente: balcones al centro y ventanas de esquina con machon gris
  balcones('frente', 8, 12, 0.3, Y0, N, H, 1.1, LOSA);
  balcones('frente', 13.6, 17.6, 0.3, Y0, N, H, 1.1, LOSA);
  trama('frente', 1.5, Y0, N, H, [[0.4, 2.8], [4, 6]], GRI, { banda: LAD, mat: 'liso', matB: 'ladrillo' });
  trama('frente', 2.7, Y0, N - 1, H, [[21.8, 23.6], [24.8, 26.8]], GRI, { banda: LAD, mat: 'liso', matB: 'ladrillo' });
  trama('izq', 0.3, Y0, N, H, [[1.6, 4], [6.6, 8.6], [11, 13], [15.5, 17.9]], GRI, { banda: LAD, mat: 'liso', matB: 'ladrillo' });
  trama('der', 26.9, Y0, N - 1, H, [[2.8, 4.4], [5.4, 7]], GRI, { banda: LAD, mat: 'liso', matB: 'ladrillo' });
  trama('der', 21.4, Y0, N, H, [[8.2, 10], [11.6, 13.4]], LAD);
  trama('der', 22.9, Y0, N - 1, H, [[14.4, 17.7]], GRI, { banda: LAD, matB: 'ladrillo' });
  trama('fondo', 18, Y0, N, H, [[0.4, 2.8], [4.2, 6.2]], GRI, { banda: LAD, mat: 'liso', matB: 'ladrillo' });
  balcones('fondo', 8, 13, 19.2, Y0, N, H, 1.1, LOSA);
  trama('fondo', 21.1, Y0, N, H, [[15.2, 16.9]], GRI, { mat: 'liso' });
  // Primer piso y remate
  ventana('frente', 8.4, 12, 0.6, 2.8, 0.3, { vidrio: VID, marco: 0x2f2d2b, nx: 3 });
  ventana('frente', 13.4, 17.4, 0.08, 2.8, 0.3, { vidrio: VID, marco: 0x2f2d2b, nx: 4 });
  ventana('fondo', 8.2, 12.8, 0.6, 2.8, 19.2, { vidrio: VID, marco: 0x2f2d2b, nx: 4 });
  caja(9, 16.5, YT + 3.4, YT + 4.6, 5, 14, 'liso', GRI);
}
