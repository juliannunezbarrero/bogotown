export const medidas = { ancho: 33.8, fondo: 28.3, alto: 61 };
export default function edificio({caja, pano, ventana, aviso}){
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
  const LAD = 0x96503a, CAQ = 0x85806c, BAL = 0x9a9484, VID = 0x56666f, OSC = 0x342e2b, CON = 0x8b867a;
  const Y0 = 3.4, H = 2.9, N = 18;
  // [x0, x1, z0, z1, alto extra, {cara: [tipo, a0, a1, columnas, pisos de menos]}]
  // v: columnas de ventanas; k: pano caqui y una columna de esquina; b: balcones apilados
  const BLOQUES = [
    [5, 29, 7, 23.5, 4.2, { izq: ['v', 12.4, 16, 2] }],
    [6.2, 15.6, 3.4, 12, 0.8, { frente: ['v', 6.6, 15.4, 2], izq: ['b', 4.4, 8.2] }],
    [15.6, 20.2, 1.3, 8, 4, { frente: ['b', 15.8, 20] }],
    [20.2, 30.6, 4.2, 14.8, 0.8, { frente: ['v', 20.6, 30.2, 3], der: ['k', 4.4, 9.8, 1] }],
    [29, 33.4, 10.2, 14.4, 0.2, { der: ['v', 10.6, 14, 1], frente: ['v', 30.9, 33.2, 1] }],
    [1.4, 9, 17.4, 24.2, 3.4, { izq: ['k', 17.6, 24, -1], frente: ['v', 1.8, 5, 1], fondo: ['v', 1.8, 6.4, 1] }],
    [7.6, 17.4, 16, 26.6, 0.8, { fondo: ['v', 8, 17, 3], izq: ['v', 24.4, 26.4, 1] }],
    [17.4, 21, 18, 25, 0.8, { fondo: ['b', 17.7, 20.7] }],
    [21, 31.2, 15.4, 27, 0.8, { fondo: ['v', 21.4, 30.8, 3], der: ['k', 15.8, 26.6, 1] }]
  ];
  BLOQUES.forEach(([x0, x1, z0, z1, ex, caras]) => {
    const YT = Y0 + N * H + ex;
    caja(x0, x1, 0, YT, z0, z1, 'ladrillo', LAD);
    Object.entries(caras).forEach(([c, [t, a0, a1, k = 1, menos = 0]]) => {
      const p = { frente: z0, fondo: z1, izq: x0, der: x1 }[c], s = S[c], n = N - menos;
      if (t === 'v') {
        const q = (a1 - a0) / k, w = Math.min(1.9, q * 0.68);
        ventanas(c, p, Array.from({ length: k }, (_, j) => [a0 + q * (j + 0.5), w]), Y0, n, H, 0.85, 1.4, VID, 'ladrillo', LAD);
      } else if (t === 'k') {
        // k = 1: ventanas al final del tramo; k = -1: al comienzo
        const m = a1 - a0, v = k > 0 ? a1 - 0.85 : a0 + 0.85;
        const g0 = k > 0 ? a0 + 0.2 : a0 + 2, g1 = k > 0 ? a1 - 2 : a1 - 0.2;
        if (m > 2.6) pano(c, g0, g1, Y0 - 0.4, Y0 + n * H - 1.6, p + s * 0.05, 'concreto', CAQ);
        ventanas(c, p, [[v, 1.4]], Y0, n, H, 0.95, 1.25, VID, 'ladrillo', LAD);
      } else {
        pano(c, a0 + 0.15, a1 - 0.15, Y0, Y0 + n * H - 0.3, p + s * 0.05, 'vidrio', VID);
        for (let j = 0; j < n; j++) {
          const y = Y0 + j * H, r = [p, p + s * 1.05].sort((u, v) => u - v), vert = c === 'izq' || c === 'der';
          if (vert) caja(r[0], r[1], y - 0.2, y + 0.85, a0, a1, 'liso', BAL);
          else caja(a0, a1, y - 0.2, y + 0.85, r[0], r[1], 'liso', BAL);
        }
      }
    });
  });
  // Remate: banda alta de vidrio del penthouse sobre la esquina caqui
  pano('izq', 18, 23.6, Y0 + N * H + 1.4, Y0 + N * H + 2.8, 1.32, 'vidrio', VID);
  // Primer piso
  caja(15, 20.8, 3.0, 3.4, 0.1, 2.4, 'liso', BAL);
  ventana('frente', 15.9, 19.9, 0.1, 2.9, 1.3, { vidrio: VID, marco: OSC, nx: 3 });
  ventana('frente', 21, 30, 1.0, 2.8, 4.2, { vidrio: VID, marco: OSC, nx: 5 });
  caja(12, 19, Y0 + N * H + 4.2, 61, 11, 18, 'ladrillo', LAD);
}
