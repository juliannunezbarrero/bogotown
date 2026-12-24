// Conjunto de la Calle 86 (Santa Rosa): barra de ladrillo de 21 pisos en dos cuerpos y edificio bajo al oriente
export const medidas = { ancho: 104.3, fondo: 28.6, alto: 58 };
export default function edificio({caja, pano, techo, ventana}){
  const LAD = 0x9f573b, OLI = 0x6f6b60, CLA = 0x8f8d83, CRE = 0xb59a80, BAL = 0x83827a;
  const VID = 0x4b5a62, MAR = 0x2b2c2c;
  // Muro con columnas de ventanas en trama: tira de vidrio por columna, franja de muro por piso y pilastras entre columnas
  const SAL = { frente: -1, izq: -1, fondo: 1, der: 1 };
  const zona = (c, P, a0, a1, y0, h, n, mat, col, cols, s0 = 0.95, s1 = 2.3) => {
    const f = d => P + SAL[c] * d, yt = y0 + n * h;
    cols.forEach(([m, w]) => pano(c, m - w / 2, m + w / 2, y0, yt, f(0.03), 'vidrio', VID));
    for (let i = 0; i <= n; i++) pano(c, a0, a1, i ? y0 + (i - 1) * h + s1 : y0, i < n ? y0 + i * h + s0 : yt, f(0.09), mat, col);
    let u = a0;
    [...cols].sort((p, q) => p[0] - q[0]).concat([[a1, 0]]).forEach(([m, w]) => {
      if (m - w / 2 - u > 0.05) pano(c, u, m - w / 2, y0, yt, f(0.13), mat, col);
      u = m + w / 2;
    });
  };

  const N = 21, H = 2.58, Z0 = 10.2, Z1 = 25.6, YT = N * H, YC = YT + 1.1;
  caja(0.6, 25.5, 0, YC, Z0, Z1, 'ladrillo', LAD);
  caja(30, 52.7, 0, YC, Z0, Z1, 'ladrillo', LAD);
  caja(25.5, 30, 0, YC + 1.6, 12.8, 23.2, 'concreto', OLI);
  [['frente', 12.8], ['fondo', 23.2]].forEach(([c, P]) => zona(c, P, 25.5, 30, 0, H, N, 'liso', OLI, [[27.8, 1.5]]));

  // Balcon sin cara trasera: va pegado al muro
  const balcon = (c, P, a0, a1, y0, y1, d, col) => {
    const q = P + SAL[c] * d, lados = c === 'frente' || c === 'fondo' ? ['izq', 'der'] : ['frente', 'fondo'], u = Math.min(P, q), v = Math.max(P, q);
    pano(c, a0, a1, y0, y1, q, 'liso', col);
    pano(lados[0], u, v, y0, y1, a0, 'liso', col);
    pano(lados[1], u, v, y0, y1, a1, 'liso', col);
    lados[0] === 'izq' ? techo(a0, a1, u, v, y1, 'liso', col) : techo(u, v, a0, a1, y1, 'liso', col);
  };
  const pila = (c, P, a0, a1) => { for (let i = 1; i < N; i++) balcon(c, P, a0, a1, i * H - 0.15, i * H + 0.8, 1, BAL); };
  const hueco = (c, P, a0, a1) => {
    pano(c, a0, a1, 0, YT, P + SAL[c] * 0.04, 'vidrio', 0x35424a);
  };
  [[0.6, 24.9], [30, 22.7]].forEach(([a, w]) => {
    const k = w / 24.9, x = v => a + v * k;
    // Calle 86: ladrillo, balcon, gris, ladrillo, balcon, ladrillo
    let P = Z0;
    zona('frente', P, x(0), x(5.6), 0, H, N, 'ladrillo', LAD, [[x(1.7), 1.4], [x(4), 1.4]]);
    hueco('frente', P, x(5.6), x(8.8)); pila('frente', P, x(5.6), x(8.8));
    zona('frente', P, x(8.8), x(11.8), 0, H, N, 'liso', OLI, [[x(10.4), 1.3]]);
    zona('frente', P, x(11.8), x(17.8), 0, H, N, 'ladrillo', LAD, [[x(13.2), 1.2], [x(16), 2.3]]);
    hueco('frente', P, x(17.8), x(21)); pila('frente', P, x(17.8), x(21));
    zona('frente', P, x(21), x(24.9), 0, H, N, 'ladrillo', LAD, [[x(23), 1.5]]);
    // Calle 87: ladrillo, balcon, gris con ventanales, balcon, ladrillo
    P = Z1;
    zona('fondo', P, x(0), x(7), 0, H, N, 'ladrillo', LAD, [[x(1.6), 1.7], [x(3.9), 1.5], [x(5.9), 1.2]]);
    hueco('fondo', P, x(7), x(10)); pila('fondo', P, x(7), x(10));
    zona('fondo', P, x(10), x(16), 0, H, N, 'liso', CLA, [[x(11.6), 2.1], [x(14.4), 2.1]], 0.6, 2.35);
    hueco('fondo', P, x(16), x(19)); pila('fondo', P, x(16), x(19));
    zona('fondo', P, x(19), x(24.9), 0, H, N, 'ladrillo', LAD, [[x(20.8), 1.5], [x(23.1), 1.5]]);
  });

  // Testeros: muro ciego gris, esquinas con ventanas y losas salientes cada cuatro pisos
  [['izq', 0.6], ['der', 52.7]].forEach(([c, P]) => {
    const f = d => P + SAL[c] * d, a = Math.min(P, f(0.6)), b = Math.max(P, f(0.6));
    zona(c, P, Z0, 13, 0, H, N, 'liso', OLI, [[11.7, 1.4]]);
    caja(a, b, 0, YC, 13, 20.6, 'liso', OLI);
    pano(c, 16.6, 17, 1, YT, f(0.63), 'liso', 0x5e5a51);
    pano(c, 20.9, 21.7, 1, YT, f(0.05), 'vidrio', 0x35424a);
    zona(c, P, 22.2, Z1, 0, H, N, 'liso', OLI, [[23.9, 1.8]]);
    [4, 9, 13, 17].forEach(i => {
      caja(a, b, i * H - 0.2, i * H + 0.8, Z0 - 0.5, 13, 'liso', BAL);
      caja(a, b, i * H - 0.2, i * H + 0.8, 22, Z1 + 0.5, 'liso', BAL);
    });
  });
  // Cubierta
  caja(8, 18, YC, YC + 2, 14, 22, 'concreto', OLI);
  caja(38, 47, YC, YC + 2, 14, 22, 'concreto', OLI);
  // Primer piso: porteria sobre la Calle 86
  caja(25.6, 29.9, 0, 3, 10, 12.8, 'liso', CLA);
  ventana('frente', 26, 29.5, 0.08, 2.6, 10, { vidrio: VID, marco: MAR, nx: 3 });

  // Edificio bajo: ladrillo con franjas crema y ranuras verticales
  const X2 = 57, X3 = 104.3, B0 = 0.3, B1 = 28.4;
  caja(53.3, X2, 0, 4.5, 12.8, 24, 'liso', OLI);
  caja(X2, X3, 0, 9.5, B0, B1, 'ladrillo', LAD);
  caja(60, 74, 9.5, 12.2, 6, 22, 'concreto', OLI);
  [['frente', B0, X2, X3], ['fondo', B1, X2, X3], ['der', X3, B0, B1], ['izq', X2, B0, B1]].forEach(([c, P, a, b]) => {
    const f = d => P + SAL[c] * d;
    if (c !== 'izq') pano(c, a, b, 0, 2.8, f(0.05), 'concreto', CLA);
    [3.2, 4.3].forEach(y => pano(c, a, b, y, y + 0.35, f(0.06), 'liso', CRE));
    if (c === 'izq') return;
    for (let m = a + 4; m < b - 2; m += 6) pano(c, m, m + 0.3, 5.2, 8.6, f(0.05), 'liso', 0x5a3325);
    for (let m = a + 5; m < b - 5; m += 12) ventana(c, m, m + 4, 0.6, 2.5, f(0.06), { vidrio: VID, marco: MAR, nx: 4 });
  });
}
