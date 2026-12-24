// Carrera 20C: torre en concreto claro de vanos repetidos (en obra en feb 2026), 21 pisos
export const medidas = { ancho: 38.5, fondo: 49.4, alto: 61.0 };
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

  const CON = 0x9f988a, CON2 = 0x8c8578, LAD = 0x9a5f42, Y0 = 4, H = 2.65, N = 20, YT = Y0 + N * H, M = N - 3, YM = Y0 + M * H;
  // Plataforma de tres pisos con la culata en diagonal, y dos bloques en L
  const YP = Y0 + 2 * H;
  caja(2.8, 38.2, 0, YP, 14.2, 34.2, 'concreto', CON2);
  cuad([2.8, 0, 34.2], [38.2, 0, 49.2], [38.2, YP, 49.2], [2.8, YP, 34.2], 'concreto', CON2);
  cuad([38.2, 0, 34.2], [38.2, 0, 49.2], [38.2, YP, 49.2], [38.2, YP, 34.2], 'concreto', CON2);
  cuad([2.8, YP, 34.2], [38.2, YP, 49.2], [38.2, YP, 34.2], [38.2, YP, 34.2], 'concreto', CON2);
  caja(20.5, 38.2, 0, YT + 1.1, 0.2, 32, 'concreto', CON);
  caja(6.6, 20.5, 0, YM + 1.1, 0.2, 17, 'concreto', CON);
  caja(2.8, 6.6, 0, YM + 1.1, 9.4, 17, 'concreto', CON);
  const o = { mat: 'concreto', ant: 1.15 };
  // Carrera 20C: muchas ventanas pequenas
  trama('frente', 0.2, Y0, M, H, reparte(7, 20.5, 4, 1.7), CON, o);
  trama('frente', 0.2, Y0, N, H, reparte(20.5, 37.8, 5, 1.7), CON, o);
  // Cara sur: cuatro columnas anchas con la jamba de ladrillo a la vista
  const v = reparte(1.4, 31, 4, 3);
  trama('der', 38.2, Y0, N, H, v, CON, o);
  v.forEach(q => pano('der', q[1] - 0.45, q[1], Y0, YT, 38.4, 'ladrillo', LAD));
  trama('fondo', 32, YP, N - 2, H, reparte(21, 37.8, 4, 2.2), CON, o);
  trama('fondo', 17, YP, M - 2, H, reparte(3.2, 20.3, 4, 2.2), CON, o);
  trama('izq', 20.5, YP, N - 2, H, reparte(17.4, 31.6, 3, 2.2), CON, o);
  trama('izq', 6.6, Y0, M, H, reparte(1, 9, 2, 1.7), CON, o);
  trama('izq', 2.8, Y0, M, H, reparte(9.8, 16.8, 2, 1.7), CON, o);
  // Primer piso
  [8, 14, 27, 32.5].forEach(x => ventana('frente', x, x + 4.4, 0.6, 3.3, 0.2, { vidrio: VID, marco: 0x3a3835, nx: 3 }));
  ventana('frente', 20.8, 25.6, 0.08, 3.3, 0.2, { vidrio: VID, marco: 0x3a3835, nx: 4 });
  caja(25, 34, YT + 1.1, YT + 4, 9, 20, 'concreto', CON2);
}
