// Calle 63: dos torres de ladrillo unidas por un puente, con costillas y pilas de balcones, 25 pisos
export const medidas = { ancho: 88.7, fondo: 41.3, alto: 74.0 };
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

  // Cuatro cuerpos corridos en planta, dos por torre: [x0, x1, z0, z1, pisos]
  const C = [[1, 17.5, 5, 28.5, N - 2], [17.5, 34.5, 2.4, 26, N], [48.6, 67, 9, 39, N], [67, 85.4, 6.4, 34, N - 2]];
  C.forEach(([a, b, c, d, n], i) => {
    const y = Y0 + n * H, izq = i % 2 === 0;
    caja(a, b, 0, y + 1, c, d, 'ladrillo', LAD);
    cara('frente', a, b, c, n, 1.2); cara('fondo', a, b, d, n, 1.2);
    // Testero libre: columnas de ventanas y costilla central
    const s = izq ? 'izq' : 'der', p = izq ? a : b, m = (c + d) / 2;
    trama(s, p, Y0, n, H, [[c + 2, c + 4.4], [m - 4.4, m - 2], [m + 2, m + 4.4], [d - 4.4, d - 2]], LAD, { banda: CLA, matB: 'liso' });
    // Costillas que rematan por encima de la cubierta
    [[a, a + 1], [b - 1, b]].forEach(([u, v]) => caja(u, v, y + 1, y + 2.6, c, d, 'ladrillo', LAD2));
    if (n === N) caja(a + 4, b - 4, y + 1, y + 5.4, m - 6, m + 5, 'ladrillo', LAD2);
  });
  // Puente entre las torres: bajo en los primeros pisos y uno arriba
  caja(34.5, 48.6, 0, 7.4, 11.5, 17, 'ladrillo', LAD2);
  caja(34.5, 48.6, YT - 2 * H, YT + 1, 12, 15.5, 'ladrillo', LAD2);
}
