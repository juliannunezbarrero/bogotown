export const medidas = { ancho: 35.3, fondo: 18.8, alto: 51 };
export default function edificio({caja, pano, ventana}){
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  // Losa o antepecho que sale de la cara, una por piso
  const sale = (c, a0, a1, y0, y1, p, d, col) => {
    const q = p + S[c] * d, u = Math.min(p, q), v = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, u, v, 'liso', col); else caja(u, v, y0, y1, a0, a1, 'liso', col);
  };
  // Columnas de ventanas sueltas: [centro, ancho]
  const vent = (c, p, L, y0, h, n, v, bajo = 0.85, alto = 2.2) => L.forEach(([m, w]) => {
    for (let i = 0; i < n; i++) pano(c, m - w / 2, m + w / 2, y0 + i * h + bajo, y0 + i * h + alto, p + S[c] * 0.08, 'vidrio', v);
  });
  // Pila de balcones: tira de vidrio al fondo y losa con antepecho por piso
  const balcon = (c, a0, a1, p, y0, h, n, d, v, col, ap = 0.75) => {
    pano(c, a0, a1, y0, y0 + h * n, p + S[c] * 0.06, 'vidrio', v);
    for (let i = 0; i < n; i++) sale(c, a0, a1, y0 + i * h - 0.12, y0 + i * h + ap, p, d, col);
  };
  const OSC = 0x3f4145, BEI = 0x9c8a6a, LOS = 0x85868a, VID = 0x56636e, Y0 = 3.6, H = 2.7, N = 16, YT = Y0 + H * N;
  caja(0.3, 35, 0, YT + 1.1, 3, 18.4, 'liso', OSC);
  caja(3.2, 32.2, 0, YT + 1.1, 0.7, 3, 'liso', OSC);
  // Fachadas largas: modulos de ventana, balcon y ventana
  [['frente', [3.2, 32.2, 0.7]], ['fondo', [0.3, 35, 18.4]]].forEach(([c, [a, b, p]]) => {
    const q = (b - a) / 4;
    for (let k = 0; k < 4; k++) {
      const u = a + q * k;
      vent(c, p, [[u + q * 0.17, 1.4], [u + q * 0.83, 1.4]], Y0, H, N, VID, 0.6, 2.3);
      balcon(c, u + q * 0.33, u + q * 0.67, p, Y0, H, N, 0.55, 0x3a444d, LOS);
    }
    for (let k = 1; k < 4; k++) pano(c, a + q * k - 0.3, a + q * k + 0.3, Y0, YT + 1.1, p + S[c] * 0.05, 'liso', BEI);
    pano(c, a, b, Y0 - 0.3, Y0, p + S[c] * 0.1, 'liso', LOS);
    for (let k = 0; k < 4; k++) ventana(c, a + q * k + 0.8, a + q * (k + 1) - 0.8, 0.2, 2.9, p, { vidrio: VID, marco: 0x2c2e31, nx: 3 });
  });
  // Costados: franja beige al centro y dos columnas de ventanas
  [['izq', 0.3, 3, 18.4], ['der', 35, 3, 18.4]].forEach(([c, p, a, b]) => {
    const m = (a + b) / 2;
    pano(c, m - 1.6, m + 1.6, 0, YT + 1.1, p + S[c] * 0.05, 'liso', BEI);
    vent(c, p, [[m - 4, 1.4], [m + 4, 1.4]], Y0, H, N, VID, 0.6, 2.3);
  });
  caja(12, 22, YT + 1.1, 50.9, 6, 13, 'liso', BEI);
}
