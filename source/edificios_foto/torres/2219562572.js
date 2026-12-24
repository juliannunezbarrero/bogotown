// Torre de la Calle 15 con Carrera 18 (La Sabana): plataforma comercial de cinco niveles y barra de 31 pisos en dos cuerpos
export const medidas = { ancho: 73.8, fondo: 89.6, alto: 103 };
export default function edificio({caja, pano, techo, cuad, ventana, aviso}){
  const BEI = 0xa39880, NEG = 0x45474b, CAF = 0x94765f, BLA = 0xb9b8b2, PLA = 0x9a8570, NAR = 0xb8482a, CAO = 0x5a4a42, GRP = 0x55565a, ROJ = 0x7d2b24;
  const VID = 0x465763, MAR = 0x2a2b2d;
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

  const X0 = 11, X1 = 36, YP = 18.5, H = 2.6, N = 31, YT = YP + N * H, YC = YT + 1.2;
  // Torre: dos cuerpos y punto fijo hundido
  caja(X0, X1, YP, YC, 8, 40, 'liso', NEG);
  caja(X0, X1, YP, YC, 46, 78, 'liso', NEG);
  caja(X0 + 4, X1 - 4, YP, YC, 40, 46, 'liso', CAF);
  caja(17, 30, YC, YC + 2.4, 34, 52, 'liso', CAF);
  [[X0, X0 + 4], [X1 - 4, X1]].forEach(([a, b]) => { pano('fondo', a, b, YP, YC, 40.05, 'liso', CAF); pano('frente', a, b, YP, YC, 45.95, 'liso', CAF); });
  // Costados largos: b(z) refleja el diseño en el cuerpo de atrás
  [['izq', X0], ['der', X1]].forEach(([c, P]) => [z => z, z => 86 - z].forEach(b => {
    const f = d => P + SAL[c] * d;
    const zo = (a0, a1, y0, n, col, cols) => zona(c, P, Math.min(b(a0), b(a1)), Math.max(b(a0), b(a1)), y0, H, n, 'liso', col, cols.map(([m, w]) => [b(m), w]));
    const cols = [[12.6, 1.8], [16, 2.5], [19.6, 1.8], [22.9, 1.5], [25.2, 1.5]];
    let y = YP;
    [[9, BEI], [1, NEG], [10, BEI], [1, NEG], [9, BEI], [1, NEG]].forEach(([n, col]) => {
      const yt = y + n * H;
      zo(11, 26.8, y, n, col, cols);
      if (n > 1) {
        [11.25, 26.55].forEach(z => pano(c, b(z) - 0.25, b(z) + 0.25, y, yt, f(0.24), 'liso', BLA));
        [y + 0.25, yt - 0.25].forEach(q => pano(c, Math.min(b(11), b(26.8)), Math.max(b(11), b(26.8)), q - 0.25, q + 0.25, f(0.24), 'liso', BLA));
      }
      y = yt;
    });
    zo(26.8, 32.4, YP, N, NEG, [[28.6, 2.3], [31.2, 1.4]]);
    pano(c, b(32.65) - 0.25, b(32.65) + 0.25, YP, YT, f(0.24), 'liso', BLA);
    zo(32.9, 40, YP, N, CAF, [[34.7, 1.9], [37.8, 1.9]]);
    pano(c, Math.min(b(32.9), b(40)), Math.max(b(32.9), b(40)), YT, YC, f(0.09), 'liso', CAF);
  }));
  // Cabezas: muro oscuro, franja clara de balcones hundidos y muro oscuro
  [['frente', 8], ['fondo', 78]].forEach(([c, P]) => {
    const f = d => P + SAL[c] * d;
    zona(c, P, X0, 19.5, YP, H, N, 'liso', NEG, [[14.4, 1.5], [17.2, 1.5]]);
    zona(c, P, 19.5, 28.5, YP, H, N, 'liso', BEI, [[23, 5], [27.2, 1.1]], 1.0, 2.35);
    zona(c, P, 28.5, X1, YP, H, N, 'liso', NEG, [[31.2, 1.5], [33.8, 1.5]]);
    [19.5, 28.5].forEach(x => pano(c, x - 0.25, x + 0.25, YP, YC, f(0.24), 'liso', BLA));
  });

  // Plataforma: cuerpo de esquina, costado quebrado sobre la Carrera 18 y ala baja de la Calle 15
  caja(1.2, 36.5, 0, YP, 1, 38, 'liso', PLA);
  caja(21, 48.8, 0, YP, 38, 89.5, 'liso', PLA);
  caja(36.5, 73.8, 0, 13, 0.5, 38.4, 'liso', GRP);
  const B = [[1.2, 38], [3.3, 54.1], [12.1, 76.7], [20.8, 89.5]];
  for (let k = 0; k < 3; k++) {
    const [p, q] = [B[k], B[k + 1]];
    cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], YP, q[1]], [p[0], YP, p[1]], 'liso', PLA);
    cuad([p[0], YP, p[1]], [21, YP, p[1]], [21, YP, q[1]], [q[0], YP, q[1]], 'concreto', 0x7d7a74);
    // Listones verticales naranja y café
    const n = k === 2 ? 7 : 10;
    for (let i = 0; i < n; i++) {
      const g = t => [p[0] + (q[0] - p[0]) * t - 0.14, p[1] + (q[1] - p[1]) * t];
      const a = g((i + 0.2) / n), b = g((i + 0.72) / n);
      cuad([a[0], 4.6, a[1]], [b[0], 4.6, b[1]], [b[0], YP - 0.8, b[1]], [a[0], YP - 0.8, a[1]], 'liso', (i + k) % 3 === 1 ? NAR : CAO);
    }
  }
  for (let i = 0; i < 12; i++) pano('izq', 16 + i * 1.8, 17 + i * 1.8, 4.6, YP - 0.8, 1.06, 'liso', i % 4 < 2 ? NAR : CAO);
  for (let i = 0; i < 8; i++) pano('frente', 24 + i * 1.5, 24.9 + i * 1.5, 4.6, YP - 0.6, 0.86, 'liso', i % 4 === 2 ? CAO : NAR);
  // Ventanal corrido de la esquina y relieves del muro
  [['frente', 1, 1.6, 22.5], ['izq', 1.2, 1.4, 13]].forEach(([c, P, a, b]) => {
    const f = d => P + SAL[c] * d;
    pano(c, a, b, 6.4, 11.4, f(0.05), 'vidrio', 0x54626a);
    [7.9, 9.6].forEach(y => pano(c, a, b, y - 0.1, y + 0.1, f(0.1), 'metal', BLA));
    for (let m = a + 2; m < b; m += 2.4) pano(c, m - 0.09, m + 0.09, 6.4, 11.4, f(0.14), 'metal', BLA);
    [13.2, 14.6, 16].forEach((y, i) => pano(c, a + 1 + i, b - 4 + i, y, y + 0.35, f(0.09), 'liso', 0x7b6857));
  });
  // Ala baja: tablero gris con marco naranja
  pano('frente', 36.5, 73.8, 11.8, 13, 0.4, 'liso', NAR);
  pano('frente', 36.5, 73.8, 3.9, 4.9, 0.4, 'liso', NAR);
  pano('der', 0.5, 38.4, 11.8, 13, 73.9, 'liso', NAR);
  pano('der', 0.5, 38.4, 3.9, 4.9, 73.9, 'liso', NAR);
  // Primer piso
  pano('frente', 1.2, 36.5, 0, 4.2, 0.92, 'liso', ROJ);
  pano('izq', 1, 38, 0, 4.2, 1.12, 'liso', ROJ);
  for (let i = 0; i < 6; i++) ventana('frente', 2.4 + i * 5.7, 7 + i * 5.7, i === 3 ? 0.08 : 0.5, 3.4, 0.9, { vidrio: VID, marco: MAR, nx: 3 });
  for (let i = 0; i < 6; i++) ventana('frente', 38 + i * 6, 42.6 + i * 6, 0.4, 3.3, 0.5, { vidrio: VID, marco: MAR, nx: 3 });
  for (let i = 0; i < 6; i++) ventana('izq', 2.5 + i * 5.9, 7 + i * 5.9, 0.5, 3.4, 1.1, { vidrio: VID, marco: MAR, nx: 3 });
  // Parqueaderos hacia el interior de la manzana
  [['fondo', 89.5, 21, 48.8], ['der', 48.8, 38.6, 89.5]].forEach(([c, P, a, b]) =>
    [5, 8.6, 12.2, 15.4].forEach(y => pano(c, a + 1, b - 1, y, y + 1.3, P + 0.05, 'liso', 0x33322f)));
}
