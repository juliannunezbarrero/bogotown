// Calle 64: barra de ladrillo con pilas de balcones claros, 21 pisos
export const medidas = { ancho: 54.1, fondo: 21.8, alto: 58.8 };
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

  const LAD = 0x96503a, LAD2 = 0x84452f, LOSA = 0xaca698, GRI = 0x77756f;
  const D = 0, G = 1, YG = G * 2.8, H = 2.58, N = 21 - G, YT = YG + N * H;
  const X = x => x + D;
  // Cuerpo central, dos cuerpos salientes y dos testeros mas bajos
  caja(X(12), X(42.2), 0, YT + 1, 2, 20.3, 'ladrillo', LAD);
  [[5.5, 13.1], [41.1, 48.7]].forEach(([a, b]) => caja(X(a), X(b), 0, YT + 3.2, 0.7, 21.5, 'ladrillo', LAD));
  [[0.1, 5.5], [48.7, 54]].forEach(([a, b]) => caja(X(a), X(b), 0, YT - H, 7.2, 18.7, 'ladrillo', LAD2));
  // Centro: machon de ladrillo entre pilas de balcones claros
  [['frente', 2], ['fondo', 20.3]].forEach(([c, p]) => {
    balcones(c, X(13.4), X(18.4), p, YG, N, H, 1.1, LOSA);
    balcones(c, X(35.8), X(40.8), p, YG, N, H, 1.1, LOSA);
    trama(c, p, YG, N, H, [[19.4, 21.4], [23, 25.4], [28.8, 31.2], [32.8, 34.8]].map(v => v.map(X)), LAD);
  });
  [['frente', 0.7], ['fondo', 21.5]].forEach(([c, p]) => [[5.5, 13.1], [41.1, 48.7]].forEach(([a, b]) =>
    trama(c, p, YG, N, H, [[a + 1, a + 3.2], [b - 3.2, b - 1]].map(v => v.map(X)), LAD)));
  // Testeros: ventanas con antepecho gris claro
  [['izq', 0.1, 7.6, 18.3], ['der', 54, 7.6, 18.3]].forEach(([c, x, a, b]) => trama(c, X(x), YG, N - 1, H, [[a + 0.6, a + 4], [b - 4, b - 0.6]], LAD2, { banda: LOSA, matB: 'liso' }));
  [['izq', 5.5], ['der', 48.7]].forEach(([c, x]) => trama(c, X(x), YG, N, H, [[2.6, 4.8]], LAD));
  // Parqueaderos: ranuras oscuras; primer piso con porteria
  [['frente', 2], ['fondo', 20.3]].forEach(([c, p]) => {
    for (let i = 1; i < G; i++) pano(c, X(14), X(40.4), i * 2.8 + 1.3, i * 2.8 + 2.3, p + S[c] * 0.05, 'liso', 0x2b2a29);
    [15, 20, 31, 36].forEach(x => ventana(c, X(x), X(x + 3.4), 0.6, 2.4, p, { vidrio: VID, marco: 0x2f2d2b, nx: 3 }));
    ventana(c, X(25), X(29.2), 0.08, 2.5, p, { vidrio: VID, marco: 0x2f2d2b, nx: 4 });
  });
  // Remate: machones que sobresalen y cuartos de maquinas
  caja(X(21.8), X(32.4), YT + 1, YT + 4.4, 6, 16.5, 'ladrillo', LAD2);

}
