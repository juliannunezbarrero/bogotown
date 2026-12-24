export const medidas = { ancho: 24.3, fondo: 35.2, alto: 39 };
export default function edificio({caja, pano, ventana}){
  const BLA = 0xbfbebb, CAF = 0x5f524b, VID = 0x3c4a54, GRI = 0x8d8c89, MAR = 0x2c2a29;
  const Y0 = 3.4, H = 2.9, N = 11, YT = Y0 + N * H, YP = YT + 0.9;
  // Trama: una lámina de vidrio, una franja de muro por piso y pilastras de alto completo.
  const S = { frente: -1, fondo: 1, izq: -1, der: 1 };
  const trama = (c, a0, a1, p, y0, n, h, ante, dintel, col, pil = [], mat = 'ladrillo', vid = VID, colP = col) => {
    const f = d => p + S[c] * d, yt = y0 + n * h;
    pano(c, a0, a1, y0, yt, f(0.03), 'vidrio', vid);
    for (let i = 0; i <= n; i++) pano(c, a0, a1, Math.max(y0, y0 + i * h - dintel), i < n ? y0 + i * h + ante : yt, f(0.11), mat, col);
    pil.forEach(([a, b]) => pano(c, a, b, y0, yt, f(0.17), mat, colP));
  };
  // Dos barras blancas de oficinas unidas por un punto fijo más alto
  caja(5.7, 24.1, 0, YP, 0.2, 13.5, 'liso', BLA);
  caja(0.2, 18.9, 0, YP, 22.6, 35, 'liso', BLA);
  caja(7, 16.2, 0, 39, 12.5, 23.6, 'liso', BLA);
  const mach = (a, b, n) => Array.from({ length: n }, (_, k) => { const m = a + (b - a) * (k + 1) / (n + 1); return [m - 0.13, m + 0.13]; });
  // Caras largas: franjas café y cintas de vidrio entre machones blancos
  const cinta = (c, a, b, p, n) => trama(c, a, b, p, Y0, N, H, 1.0, 0.45, CAF, mach(a, b, n), 'liso', VID, 0x6d625b);
  cinta('frente', 6.3, 23.5, 0.2, 5);
  cinta('fondo', 0.8, 18.3, 35, 5);
  cinta('fondo', 16.6, 23.5, 13.5, 1);
  cinta('frente', 0.8, 6.8, 22.6, 1);
  // Culatas blancas con una sola columna de ventanas pequeñas
  const columna = (c, a, b, p) => trama(c, a, b, p, Y0, N, H, 1.0, 0.45, CAF, [], 'liso');
  columna('izq', 3.4, 4.7, 5.7); columna('der', 3.4, 4.7, 24.1);
  columna('izq', 26, 27.3, 0.2); columna('der', 30.2, 31.5, 18.9);
  // Dilataciones verticales del punto fijo
  [['izq', 7, -1], ['der', 16.2, 1]].forEach(([c, x, s]) => {
    pano(c, 17.9, 18.2, 0, 39, x + s * 0.04, 'liso', GRI);
    trama(c, 19.4, 20.4, x, Y0, N, H, 1.1, 0.6, BLA, [], 'liso');
  });
  // Primer piso
  pano('frente', 5.7, 24.1, 0, 0.6, 0.12, 'concreto', GRI);
  [6.6, 10.9, 18.9].forEach(x => ventana('frente', x, x + 4, 0.7, 2.9, 0.2, { vidrio: VID, marco: MAR, nx: 3 }));
  ventana('frente', 15.4, 18.4, 0.05, 2.8, 0.2, { vidrio: VID, marco: MAR, nx: 2 });
  caja(14.9, 18.9, 2.95, 3.25, -0.9, 0.3, 'liso', CAF);
  [1.2, 5.6, 10, 14.4].forEach(x => ventana('fondo', x, x + 3.6, 0.7, 2.9, 35, { vidrio: VID, marco: MAR, nx: 2 }));
  // Cubierta
  caja(9, 14, YP, 37.6, 26, 31, 'liso', GRI);
  caja(16, 20, YP, 37.4, 4, 9, 'liso', GRI);
}
