export const medidas = { ancho: 51.8, fondo: 26.3, alto: 43.4 };
export default function edificio({caja, pano, ventana, baranda}){
  const LAD = 0x94806a, NEG = 0x2f3032, VID = 0x5c6b76, VO = 0x343d44, BAR = 0x7d909b, PIE = 0x3b3835, CUB = 0x77746d;
  const Y0 = 4.2, H = 2.85, S = { frente: -1, izq: -1, fondo: 1, der: 1 }, yk = k => Y0 + k * H;
  const L = (c, a0, a1, y0, y1, p, d, m, col) => pano(c, a0, a1, y0, y1, p + S[c] * d, m, col);
  const R = 1.5;                       // hondo de los balcones del frente
  // Columna de ventanas: tira de vidrio y una franja de ladrillo por piso
  const col = (c, a0, a1, p, k0, k1, ant = 0.95, din = 0.5) => {
    L(c, a0, a1, yk(k0), yk(k1), p, 0.04, 'vidrio', VID);
    for (let k = k0; k <= k1; k++) L(c, a0, a1, k === k0 ? yk(k) : yk(k) - din, k === k1 ? yk(k) : yk(k) + ant, p, 0.12, 'ladrillo', LAD);
  };
  // Balcones: tira de vidrio al fondo, losa negra y antepecho de vidrio por piso
  const balcon = (c, a0, a1, p, k0, k1) => {
    L(c, a0, a1, yk(k0), yk(k1), p, 0.05, 'vidrio', VO);
    for (let k = k0; k < k1; k++) {
      L(c, a0, a1, yk(k) - 0.45, yk(k) + 0.12, p, 0.16, 'liso', NEG);
      L(c, a0, a1, yk(k) + 0.14, yk(k) + 1.05, p, 0.2, 'vidrio', BAR);
    }
  };

  // Cuerpo bajo ciego de la izquierda, seis pisos
  caja(8.6, 11, 0, yk(5.4), 0.3, 21.8, 'ladrillo', LAD);
  caja(0, 8.6, 0, yk(5.4), 7.4, 21.8, 'ladrillo', LAD);
  for (const k of [2, 4]) { L('frente', 0, 8.6, yk(k) - 0.3, yk(k), 7.4, 0.08, 'liso', NEG); L('izq', 7.4, 21.8, yk(k) - 0.3, yk(k), 0, 0.08, 'liso', NEG); L('frente', 8.6, 11, yk(k) - 0.3, yk(k), 0.3, 0.08, 'liso', NEG); }
  col('frente', 3, 6, 7.4, 1, 5);

  // Torre: nucleo hundido y machones de ladrillo entre los balcones
  const N = 11;
  caja(11, 47.2, 0, yk(N), R, 19.5, 'ladrillo', LAD);
  caja(47.2, 51.3, 0, yk(9), 0.6, 19.5, 'ladrillo', LAD);
  caja(43.4, 51.3, 0, yk(9), 19.5, 26.3, 'ladrillo', LAD);
  caja(43.4, 47.4, yk(9), yk(13), 17, 26.1, 'ladrillo', LAD);
  const HUECOS = [[11.3, 13.9], [16.8, 21.6], [22.3, 27.1], [30.3, 36]];
  let x = 11;
  for (const [a, b] of [...HUECOS, [47.2, 47.2]]) {
    if (a - x > 0.1) caja(x, a, Y0, yk(N) + 0.5, 0, R, 'ladrillo', LAD);
    x = b;
  }
  for (const [a, b] of HUECOS) {
    pano('frente', a, b, Y0, yk(N), R - 0.05, 'vidrio', VO);
    for (let k = 0; k <= N; k++) {
      caja(a, b, yk(k) - 0.42, yk(k) + 0.12, 0.1, R, 'liso', NEG);
      if (k < N) pano('frente', a, b, yk(k) + 0.14, yk(k) + 1.05, 0.06, 'vidrio', BAR);
    }
  }
  for (const [a, b] of [[14.5, 16.1], [27.9, 29.5], [37, 38.6], [41, 42.6], [44.8, 46.3]]) col('frente', a, b, 0, 0, N);
  col('frente', 49.2, 50.6, 0.6, 0, 9);

  // Costado de la Calle 96: ventanas, balcones negros al centro y ventanas
  col('der', 1.5, 2.3, 51.3, 0, 9, 0.35, 0.35);
  col('der', 4.4, 6.2, 51.3, 0, 9);
  col('der', 8, 9.6, 51.3, 0, 9);
  balcon('der', 11.4, 17.4, 51.3, 0, 9);
  col('der', 20, 21.8, 51.3, 0, 9);
  // Espalda: casi ciega en la esquina, vidrio y balcones en el resto
  col('fondo', 45, 45.9, 26.3, 0, 8, 1.6, 0.4);
  col('fondo', 47.6, 49.4, 26.3, 0, 9);
  col('fondo', 45.2, 46.4, 26.1, 9, 13);
  balcon('fondo', 35.5, 42.6, 19.5, 6, N);
  for (const a of [21.5, 25.5, 30]) col('fondo', a, a + 2.4, 19.5, 5, N);
  col('fondo', 13, 15.4, 19.5, 6, N);
  col('izq', 9, 10.6, 11, 6, N); col('izq', 14, 15.6, 11, 6, N);

  // Lineas negras que amarran los pisos cada dos o tres
  for (const k of [2, 4, 7, 9]) {
    L('frente', 11, 47.2, yk(k) - 0.42, yk(k) - 0.12, 0, 0.17, 'liso', NEG);
    L('der', 0.6, k < 9 ? 26.3 : 19.5, yk(k) - 0.42, yk(k) - 0.12, 51.3, 0.17, 'liso', NEG);
    L('fondo', 43.4, 51.3, yk(k) - 0.42, yk(k) - 0.12, 26.3, 0.17, 'liso', NEG);
  }

  // Terrazas y dos pisos retirados
  pano('frente', 47.4, 51.2, yk(9), yk(9) + 1, 0.7, 'vidrio', BAR);
  pano('der', 0.7, 26.2, yk(9), yk(9) + 1, 51.2, 'vidrio', BAR);
  caja(14, 44.5, yk(N), yk(N + 2), 3, 17.5, 'ladrillo', LAD);
  for (const [c, a, b, p] of [['frente', 15, 43.5, 3], ['fondo', 15, 43, 17.5], ['der', 4, 16.5, 44.5], ['izq', 4, 16.5, 14]]) {
    L(c, a, b, yk(N) + 0.3, yk(N + 2) - 0.3, p, 0.05, 'vidrio', VID);
    L(c, a, b, yk(N + 1) - 0.45, yk(N + 1) + 0.5, p, 0.14, 'ladrillo', LAD);
    L(c, a, b, yk(N + 2) - 0.35, yk(N + 2) + 0.15, p, 0.14, 'liso', NEG);
  }
  caja(23, 33, yk(N + 2), 43.4, 6, 14, 'liso', CUB);

  // Primer piso: franja negra, piedra oscura y vitrales
  for (const [c, a, b, p] of [['frente', 11, 47.2, 0], ['der', 0.6, 26.3, 51.3], ['fondo', 43.4, 51.3, 26.3], ['frente', 47.2, 51.3, 0.6]]) L(c, a, b, 3.35, Y0 + 0.05, p, 0.2, 'liso', NEG);
  caja(11, 47.2, 0, 3.4, 0.6, R, 'concreto', PIE);
  L('der', 0.6, 26.3, 0, 3.4, 51.3, 0.05, 'concreto', PIE);
  L('frente', 8.6, 11, 0, 3.4, 0.3, 0.05, 'concreto', PIE);
  for (const [a, b] of [[17, 21.6], [22.3, 27.1], [31, 36], [38, 46.4]]) ventana('frente', a, b, 0.15, 3.2, 0.6, { vidrio: VO, marco: NEG, nx: 4 });
  ventana('frente', 47.5, 51, 0.15, 3.2, 0.6, { vidrio: VO, marco: NEG, nx: 3 });
  ventana('der', 1, 9.5, 0.15, 3.2, 51.35, { vidrio: VO, marco: NEG, nx: 6 });
  ventana('der', 13, 16, 0.1, 3, 51.35, { vidrio: VO, marco: NEG, nx: 2 });
}
