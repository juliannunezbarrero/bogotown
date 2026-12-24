export const medidas = { ancho: 112.8, fondo: 52.7, alto: 83.5 };
export default function edificio({caja, pano, cuad, techo, ventana}){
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
  const LAD = 0x9a5f42, NEG = 0x2f3236, VID = 0x5a6972, VID2 = 0x3d4850, MAD = 0x4a3128, CON = 0x8c8a84;
  const X0 = 23.2, X1 = 92.8, Z0 = 34.4, Z1 = 51.4, YP = 4.8, H = 2.72, N = 28, YT = YP + N * H + 1.1;
  const G0 = 56.4, G1 = 60;   // hendidura entre los dos cuerpos
  // Plataforma baja del lote, con sotano y zonas comunes
  caja(X0, 91.4, 0, 3.6, 18.6, Z0, 'liso', NEG);
  techo(X0, 91.4, 18.6, Z0, 3.62, 'concreto', CON);
  caja(56.4, 105, 0, 3.6, 0.4, 18.6, 'liso', NEG);
  techo(56.4, 105, 0.4, 18.6, 3.62, 'concreto', CON);
  caja(6.4, 56.4, 0, 3.6, 3.4, 11.2, 'liso', NEG);
  techo(6.4, 56.4, 3.4, 11.2, 3.62, 'concreto', CON);
  for (let j = 0; j < 9; j++) pano('frente', 57.4 + j * 4.5, 60.6 + j * 4.5, 0.7, 2.9, 0.34, 'vidrio', VID);

  // Torre: dos cuerpos negros con testeros de ladrillo
  caja(X0, G0, 0, YT, Z0, Z1, 'liso', NEG);
  caja(G1, X1, 0, YT, Z0, Z1, 'liso', NEG);
  caja(G0, G1, 0, YT - 2.5, Z0 + 5, Z1 - 5, 'liso', NEG);
  // Zocalo de listones de madera y placa de ladrillo
  caja(X1 - 24, X1 + 0.5, 0, YP - 1, Z0 - 0.5, Z1 + 0.5, 'liso', MAD);
  caja(X0 - 0.4, X1 + 0.6, YP - 1, YP, Z0 - 0.6, Z1 + 0.6, 'ladrillo', LAD);

  // Fachadas largas. l: ladrillo con dos ventanas; b: balcones; v: ventanas en muro negro; g: ventanal
  const TIRAS = [
    [X0, X0 + 6, 'l'], [X0 + 6, X0 + 10, 'b'], [X0 + 10, X0 + 16, 'v'], [X0 + 16, X0 + 20.5, 'g'], [X0 + 20.5, X0 + 24.5, 'b'], [X0 + 24.5, G0 - 1.6, 'v'],
    [G1 + 1.6, G1 + 8, 'v'], [G1 + 8, G1 + 12, 'b'], [G1 + 12, G1 + 16.5, 'g'], [G1 + 16.5, X1 - 11, 'v'], [X1 - 11, X1 - 7, 'b'], [X1 - 7, X1, 'l']
  ];
  [['frente', Z0], ['fondo', Z1]].forEach(([c, P]) => {
    const s = S[c];
    TIRAS.forEach(([a, b, t]) => {
      const m = (a + b) / 2, w = b - a;
      if (t === 'l') {
        pano(c, a, b, YP, YT, P + s * 0.03, 'ladrillo', LAD);
        ventanas(c, P, [[m - 1.45, 1.9], [m + 1.45, 1.9]], YP, N, H, 0.85, 1.4, VID, 'ladrillo', LAD);
      } else if (t === 'v') {
        ventanas(c, P, [[m - w / 4, w * 0.36], [m + w / 4, w * 0.36]], YP, N, H, 0.8, 1.5, VID, 'liso', NEG);
      } else if (t === 'g') {
        ventanas(c, P, [[m, w - 0.5]], YP, N, H, 0.45, 1.95, VID, 'liso', NEG);
      } else {
        // Balcon: ventanal oscuro, losa y antepecho de vidrio por piso
        pano(c, a + 0.2, b - 0.2, YP, YT - 1.2, P + s * 0.05, 'vidrio', VID2);
        for (let i = 0; i < N; i++) {
          const y = YP + i * H, z = P + s * 0.8;
          cuad([a, y, P], [b, y, P], [b, y, z], [a, y, z], 'liso', NEG);
          pano(c, a, b, y - 0.1, y + 0.25, z, 'liso', NEG);
          pano(c, a, b, y + 0.2, y + 1.0, P + s * 0.76, 'vidrio', 0x66757c);
        }
      }
    });
    // Machones de ladrillo a los lados de la hendidura
    [[G0 - 1.6, G0], [G1, G1 + 1.6]].forEach(([a, b]) => {
      const q = [P, P + s * 0.5].sort((u, v) => u - v);
      caja(a, b, YP, YT + 0.3, q[0], q[1], 'ladrillo', LAD);
    });
    const pg = c === 'frente' ? Z0 + 5 : Z1 - 5;
    ventanas(c, pg, [[(G0 + G1) / 2, 1.6]], YP, N - 1, H, 0.9, 1.2, VID, 'ladrillo', LAD);
  });
  // Testeros: ladrillo con ventana corrida y franja negra junto a la esquina de atras
  [['der', X1], ['izq', X0]].forEach(([c, P]) => {
    const s = S[c], zb = Z1 - 5.8;
    pano(c, Z0, Z1, YP, YT, P + s * 0.03, 'ladrillo', LAD);
    ventanas(c, P, [[Z0 + 3, 4], [Z0 + 8, 4.6]], YP, N, H, 0.7, 1.6, VID, 'ladrillo', LAD);
    pano(c, zb, Z1 - 1.4, YP, YT, P + s * 0.05, 'liso', NEG);
    ventanas(c, P + s * 0.03, [[zb + 1.2, 1.4], [zb + 3.1, 1.4]], YP, N, H, 0.6, 1.7, VID, 'liso', NEG);
  });
  // Primer piso de la torre
  for (let j = 0; j < 6; j++) ventana('fondo', X0 + 3 + j * 6.6, X0 + 8 + j * 6.6, 0.3, 3.2, Z1, { vidrio: VID, marco: NEG, nx: 3 });
  for (let j = 0; j < 4; j++) pano('der', Z0 + 1 + j * 4, Z0 + 3.4 + j * 4, 0.6, 3.2, X1 + 0.56, 'vidrio', VID2);
  // Cubierta
  caja(X0 + 12, X0 + 24, YT, 83.5, Z0 + 4, Z1 - 4, 'liso', NEG);
  caja(G1 + 8, G1 + 20, YT, 83.5, Z0 + 4, Z1 - 4, 'liso', NEG);
}
