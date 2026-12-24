export const medidas = { ancho: 127, fondo: 31.3, alto: 60.5 };
export default function edificio({caja, pano, ventana}){
  const LAD = 0x9a5b40, LAD2 = 0x86503a, OLI = 0x79713f, OL2 = 0x665f38, VID = 0x4a565c, GRI = 0x8b8d88, MAR = 0x2b2b2a;
  const Y0 = 2.8, H = 2.42, N = 22, YT = Y0 + N * H, YP = YT + 0.8;
  // Trama: una lámina de vidrio, una franja de muro por piso y pilastras de alto completo.
  const S = { frente: -1, fondo: 1, izq: -1, der: 1 };
  const trama = (c, a0, a1, p, y0, n, h, ante, dintel, col, pil = [], mat = 'ladrillo', vid = VID, colP = col) => {
    const f = d => p + S[c] * d, yt = y0 + n * h;
    pano(c, a0, a1, y0, yt, f(0.03), 'vidrio', vid);
    for (let i = 0; i <= n; i++) pano(c, a0, a1, Math.max(y0, y0 + i * h - dintel), i < n ? y0 + i * h + ante : yt, f(0.11), mat, col);
    pil.forEach(([a, b]) => pano(c, a, b, y0, yt, f(0.17), mat, colP));
  };
  // Tres torres iguales en línea: [x, z del frente]
  const L = 25.3, F = 13, PASO = 26.9, X = 31;
  const torre = (x, z) => {
    caja(x, x + L, 0, YP - 0.3, z + 1.3, z + F - 1.3, 'liso', OLI);
    // Módulos de ladrillo que sobresalen: extremos y centro, éste un piso más alto
    [[0, 5, 0.4, N], [8.6, 16.2, 0, N + 1], [19.6, L, 0.4, N]].forEach(([a, b, r, n]) => {
      const y = Y0 + n * H + 0.8;
      caja(x + a, x + b, 0, y, z + r, z + F - r, 'ladrillo', LAD);
      // Costados del módulo en pañete oliva
      [['izq', x + a - 0.03], ['der', x + b + 0.03]].forEach(([c, p]) => { if (n > N || (c === 'izq') === (a > 0)) pano(c, z + r + 0.35, z + F - r - 0.35, 0, y, p, 'liso', OLI); });
      const m = b - a, ej = n > N ? [[0.7, 2.7], [3.35, 4.25], [4.9, 6.9]] : [[m / 2 - 1.75, m / 2 - 0.25], [m / 2 + 0.25, m / 2 + 1.75]];
      ['frente', 'fondo'].forEach(c => {
        const p = c === 'frente' ? z + r : z + F - r, u0 = x + a + ej[0][0], u1 = x + a + ej[ej.length - 1][1], pil = [];
        for (let k = 1; k < ej.length; k++) pil.push([x + a + ej[k - 1][1], x + a + ej[k][0]]);
        trama(c, u0, u1, p, Y0, n, H, 0.85, 0.35, LAD, pil);
      });
    });
    // Balcones entre módulos: vidrio corrido, losa y antepecho por piso
    [[5, 8.6], [16.2, 19.6]].forEach(([a, b]) => ['frente', 'fondo'].forEach(c => {
      const p = c === 'frente' ? z + 1.3 : z + F - 1.3, q = c === 'frente' ? z + 0.55 : z + F - 0.55;
      pano(c, x + a + 0.3, x + b - 0.3, 0.3, YT - 0.3, p + S[c] * 0.04, 'vidrio', VID);
      for (let i = 0; i < N; i++) {
        pano(c, x + a, x + b, Y0 + i * H - 0.3, Y0 + i * H + 0.1, q, 'liso', OL2);
        pano(c, x + a, x + b, Y0 + i * H + 0.1, Y0 + i * H + 0.95, q - S[c] * 0.06, 'metal', GRI);
      }
      pano(c, x + a, x + b, YT - 0.3, YP - 0.3, q, 'liso', OL2);
    }));
    caja(x + 10.6, x + 14.2, YP, 60.5, z + 4, z + 9, 'liso', OLI);
  };
  [[X, 8], [X + PASO, 8], [X + 2 * PASO, 9.4]].forEach(([x, z]) => torre(x, z));
  // Uniones oliva entre torres, con su columna de ventanas
  [0, 1].forEach(k => {
    const a = X + PASO * k + L, b = a + PASO - L;
    caja(a - 0.1, b + 0.1, 0, YP - 0.6, 10.2, 19, 'liso', OL2);
    trama('frente', a + 0.2, b - 0.2, 10.2, Y0, N, H, 0.9, 0.4, OL2, [], 'liso');
    trama('fondo', a + 0.2, b - 0.2, 19, Y0, N, H, 0.9, 0.4, OL2, [], 'liso');
  });
  // Testeros: ladrillo con dos columnas de ventanas entre pilastras oliva
  [['izq', X, 8], ['der', X + 2 * PASO + L, 9.4]].forEach(([c, p, z]) => {
    [[0.4, 3.4], [9.6, 12.6]].forEach(([a, b]) => pano(c, z + a, z + b, 0, YP, p + S[c] * 0.06, 'liso', OLI));
    [[1.8, 2.3], [10.7, 11.2]].forEach(([a, b]) => pano(c, z + a, z + b, 0, YP, p + S[c] * 0.12, 'liso', OL2));
    trama(c, z + 4, z + 9, p, Y0, N, H, 0.9, 0.35, LAD, [[z + 5.5, z + 7.5]]);
  });
  // Primer nivel: zócalo, plataforma comunal, vestíbulo de vidrio y edificio de parqueaderos
  caja(X + 2 * PASO + 6, 121, 0, 4.4, 2.2, 10.5, 'ladrillo', LAD2);
  caja(63, 73, 0, 6.2, 1.2, 9, 'liso', GRI);
  ventana('frente', 63.4, 72.6, 0.2, 5.6, 1.2, { vidrio: VID, marco: MAR, nx: 6, ny: 2 });
  ventana('izq', 1.6, 7.6, 0.2, 5.6, 63, { vidrio: VID, marco: MAR, nx: 4, ny: 2 });
  ventana('der', 1.6, 7.6, 0.2, 5.6, 73, { vidrio: VID, marco: MAR, nx: 4, ny: 2 });
  caja(3.4, X + 0.2, 0, 11.6, 6, 22.6, 'ladrillo', LAD2);
  trama('frente', 5, 29, 6, 0.6, 4, 2.7, 1.4, 0.4, LAD2, [9, 13, 17, 21, 25].map(a => [a - 1, a + 1]));
  trama('fondo', 5, 29, 22.6, 0.6, 4, 2.7, 1.4, 0.4, LAD2, [9, 13, 17, 21, 25].map(a => [a - 1, a + 1]));
  trama('izq', 7.4, 21.2, 3.4, 0.6, 4, 2.7, 1.4, 0.4, LAD2, [[9.4, 11.4], [13.4, 15.4], [17.4, 19.4]]);
}
