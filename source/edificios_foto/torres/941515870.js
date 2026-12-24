export const medidas = { ancho: 29.3, fondo: 28.0, alto: 61 };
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
    [4, 24.5, 6, 23.5, 4.2, {}],
    [1.6, 13.4, 4, 15.6, 0.8, { frente: ['v', 2, 13, 3], izq: ['k', 4.4, 15.2, -1] }],
    [13.4, 17.2, 1.3, 8, 4, { frente: ['b', 13.6, 17] }],
    [17.2, 25.4, 2, 12.4, 0.8, { frente: ['v', 17.6, 25, 2], der: ['v', 2.4, 8.8, 2] }],
    [24.5, 29, 9, 12.8, 0.2, { der: ['v', 9.4, 12.4, 1], frente: ['v', 25.8, 28.6, 1], fondo: ['v', 25.2, 28.6, 1] }],
    [0.9, 4, 16.8, 21.4, 0.2, { izq: ['b', 17.4, 20.8] }],
    [3, 14.4, 15.6, 25.4, 0.8, { fondo: ['v', 3.4, 14, 3], izq: ['k', 21.6, 25.2, 1] }],
    [14.4, 19.6, 20, 26.6, 3.4, { fondo: ['b', 14.8, 19.2] }],
    [19.6, 25, 16.6, 26, 0.8, { fondo: ['k', 19.9, 24.8, 1], der: ['v', 17, 25.6, 2] }]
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
  // Primer piso: vestibulo y ventanas del salon
  caja(12.6, 18, 3.0, 3.4, 0.1, 2.4, 'liso', BAL);
  ventana('frente', 13.6, 17, 0.1, 2.9, 1.3, { vidrio: VID, marco: OSC, nx: 3 });
  ventana('frente', 3, 12, 1.0, 2.8, 4, { vidrio: VID, marco: OSC, nx: 5 });
  caja(10, 17, Y0 + N * H + 4.2, 61, 11, 18, 'ladrillo', LAD);
}
