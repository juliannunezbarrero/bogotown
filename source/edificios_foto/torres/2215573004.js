export const medidas = { ancho: 135.4, fondo: 30.6, alto: 66.2 };
export default function edificio({caja, pano, cuad, techo, ventana, aviso}){
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  // Columnas de ventanas: una tira de vidrio por columna y una franja de muro por piso encima
  const ventanas = (c, p, cols, y0, n, h, ant, hv, vid, mat, col) => {
    const s = S[c];
    let a = 1e9, b = -1e9;
    cols.forEach(([m, w]) => {
      pano(c, m - w / 2, m + w / 2, y0 + ant, y0 + (n - 1) * h + ant + hv, p + s * 0.06, 'vidrio', vid);
      a = Math.min(a, m - w / 2); b = Math.max(b, m + w / 2);
    });
    for (let i = 1; i < n; i++) pano(c, a - 0.1, b + 0.1, y0 + i * h - (h - ant - hv), y0 + i * h + ant, p + s * 0.14, mat, col);
  };
  const LAD = 0x9b5a41, VER = 0x6f7d68, VID = 0x5b6a72, OSC = 0x2f2f2e, AZU = 0x25467e, CON = 0x8d8b83, GRI = 0x77776f;
  const Y0 = 3.8, H = 2.5, N = 23, YT = Y0 + N * H + 0.8, ZA = 7, ZB = 24;
  // Plataforma de ladrillo a lo largo del lote
  caja(3.8, 104, 0, 3.6, 1.2, 26, 'ladrillo', LAD);
  techo(3.8, 104, 1.2, 26, 3.62, 'concreto', CON);

  // Torre: cuerpos de ladrillo separados por entrantes verdes con balcones.
  // [x0, x1, tipo, cuanto se retrasa, columnas, alto extra]
  const CUERPOS = [
    [8, 17, 'l', 1.5, 3, 0], [17, 20, 'b'], [20, 28, 'l', 0, 3, 3], [28, 30, 'e'], [30, 37, 'l', 1.5, 2, 0], [37, 39.5, 'b'],
    [39.5, 47, 'l', 1.5, 2, 0], [47, 55, 'l', 0, 3, 3], [55, 57.5, 'b'], [57.5, 64, 'l', 1.5, 2, 0], [64, 66, 'e'],
    [66, 73, 'l', 1.5, 2, 0], [73, 76, 'b'], [76, 84, 'l', 0, 2, 3], [84, 94, 'l', 1.5, 3, 0]
  ];
  caja(8.2, 93.8, 0, YT, ZA + 4, ZB - 4, 'liso', VER);
  const marco = (c, a0, a1, y0, y1, p) => {
    const g = 0.35;
    pano(c, a0, a0 + g, y0, y1, p, 'liso', AZU); pano(c, a1 - g, a1, y0, y1, p, 'liso', AZU);
    pano(c, a0, a1, y0, y0 + g, p, 'liso', AZU); pano(c, a0, a1, y1 - g, y1, p, 'liso', AZU);
  };
  CUERPOS.forEach(([a, b, t, r = 0, k = 0, ex = 0], j) => {
    if (t === 'l') {
      caja(a, b, 0, YT + ex, ZA + r, ZB - r, 'ladrillo', LAD);
      // Costados verdes de los cuerpos salientes
      if (ex) [['izq', a], ['der', b]].forEach(([c, p]) => {
        pano(c, ZA + 0.05, ZA + 4, Y0, YT + ex, p + S[c] * 0.04, 'liso', VER);
        pano(c, ZB - 4, ZB - 0.05, Y0, YT + ex, p + S[c] * 0.04, 'liso', VER);
      });
    }
    [['frente', ZA], ['fondo', ZB]].forEach(([c, P]) => {
      const s = S[c], p = P - s * (t === 'l' ? r : 4);
      if (t === 'l') {
        const q = (b - a - 0.8) / k;
        ventanas(c, p, Array.from({ length: k }, (_, i) => [a + 0.4 + q * (i + 0.5), Math.min(1.7, q * 0.62)]), Y0, N, H, 0.85, 1.15, VID, 'ladrillo', LAD);
      } else {
        pano(c, a + 0.2, b - 0.2, Y0, YT - 1, p + s * 0.05, 'vidrio', t === 'b' ? VID : OSC);
        // Balcones: antepecho por piso adelantado del vidrio, con su losa a la vista desde abajo
        for (let i = 0; i < N; i++) {
          const y = Y0 + i * H;
          pano(c, a, b, y - 0.15, y + (t === 'b' ? 0.85 : 0.55), p + s * (t === 'b' ? 1.4 : 0.14), 'liso', t === 'b' ? VER : GRI);
          if (t === 'b' && i % 2) cuad([a, y, p], [b, y, p], [b, y, p + s * 1.4], [a, y, p + s * 1.4], 'concreto', CON);
        }
      }
    });
  });
  // Marcos azules sueltos sobre la fachada
  [['frente', ZA + 1.5, -1], ['fondo', ZB - 1.5, 1]].forEach(([c, p, s]) =>
    [[31.6, 35.4, 17], [33, 36.6, 3], [59, 62.6, 18], [67.8, 71.4, 3], [87, 90.6, 17], [89.6, 93.2, 1]].forEach(([a, b, i]) =>
      marco(c, a, b, Y0 + i * H + 0.3, Y0 + (i + 2) * H + 0.2, p + s * 0.24)));
  // Testeros: ladrillo, franja verde y ventanas
  [['izq', 8], ['der', 94]].forEach(([c, P]) => {
    const s = S[c];
    pano(c, 14, 17, Y0, YT, P + s * 0.04, 'liso', VER);
    ventanas(c, P, [[11.2, 1.5], [19.6, 1.5]], Y0, N, H, 0.85, 1.15, VID, 'ladrillo', LAD);
    pano(c, 14, 17, Y0, YT, P + s * 0.2, 'liso', VER);
  });

  // Edificio de parqueaderos al occidente: once niveles abiertos entre antepechos de ladrillo
  const A = 104, B = 130.6, ZC = 0.4, ZD = 29.6, HG = 2.85, NG = 11, YG = 3.6 + NG * HG + 0.9;
  caja(A, B, 0, 3.6, ZC, ZD, 'ladrillo', LAD);
  caja(A + 0.6, B - 0.6, 3.6, YG - 0.9, ZC + 0.6, ZD - 0.6, 'liso', OSC);
  for (let i = 1; i <= NG; i++) caja(A, B, 3.6 + i * HG - 1.0, 3.6 + i * HG + (i === NG ? 0.9 : 0.35), ZC, ZD, 'ladrillo', LAD);
  caja(A - 0.1, A + 3, 0, YG + 1.2, ZC - 0.1, ZC + 3, 'liso', VER);
  caja(B - 11, B - 4.6, 0, YG + 0.1, ZC - 0.1, ZC + 0.8, 'liso', VER);
  caja(B - 4.6, B + 0.05, 0, YG + 0.1, ZC - 0.1, ZC + 1.2, 'ladrillo', LAD);
  caja(B - 1, B + 0.05, 0, YG, 15, 17.4, 'ladrillo', LAD);
  caja(B - 6, B + 0.05, 0, YG + 0.1, ZD - 1, ZD + 0.1, 'liso', VER);
  marco('frente', 110, 113.6, 3.6 + 6.4 * HG, 3.6 + 8.6 * HG, ZC - 0.2);
  marco('frente', 107.6, 111.2, 3.6 + 1.6 * HG, 3.6 + 3.8 * HG, ZC - 0.2);
  marco('der', 4, 8, 3.6 + 5.4 * HG, 3.6 + 7.8 * HG, B + 0.2);
  marco('der', 21, 25, 3.6 + 6.4 * HG, 3.6 + 8.6 * HG, B + 0.2);
  marco('der', 23, 27, 3.6 + 0.6 * HG, 3.6 + 2.8 * HG, B + 0.2);
  [6, 10.5].forEach(z => pano('der', z, z + 3.4, 0, 2.7, B + 0.05, 'metal', OSC));

  // Porteria: portico negro con frente de vidrio
  caja(50, 66, 0, 5, 0.1, 1.2, 'liso', OSC);
  ventana('frente', 50.9, 57.8, 0.1, 4.2, 0.1, { vidrio: VID, marco: GRI, nx: 4, ny: 2 });
  ventana('frente', 58.2, 65.1, 0.1, 4.2, 0.1, { vidrio: VID, marco: GRI, nx: 4, ny: 2 });
  // Cubierta
  [24, 51, 80].forEach(x => caja(x - 2, x + 2, YT + 3, 66.2, 12, 19, 'ladrillo', LAD));
}
