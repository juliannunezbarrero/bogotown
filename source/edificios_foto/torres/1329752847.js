export const medidas = { ancho: 64.5, fondo: 37.7, alto: 80 };
export default function edificio({caja, pano, ventana}){
  const PIE = 0x9c8069, PI2 = 0x866c58, VID = 0x3f4a50, MAR = 0x3a3330, CON = 0x7d7468;
  const S = { frente: -1, fondo: 1, izq: -1, der: 1 };
  // Lámina a d metros por fuera del plano p; volumen que sale d metros del plano p
  const lam = (c, a0, a1, y0, y1, p, d, m, k) => pano(c, a0, a1, y0, y1, p + S[c] * d, m, k);
  const sal = (c, a0, a1, y0, y1, p, d, m, k) => c === 'frente' || c === 'fondo'
    ? caja(a0, a1, y0, y1, p, p + S[c] * d, m, k) : caja(p, p + S[c] * d, y0, y1, a0, a1, m, k);
  // Trama: una lámina de vidrio y una franja de antepecho por piso
  const trama = (c, a0, a1, p, y0, n, h, alf, k, m = 'liso', v = VID) => {
    lam(c, a0, a1, y0, y0 + n * h, p, 0.04, 'vidrio', v);
    for (let i = 0; i <= n; i++) lam(c, a0, a1, Math.max(y0, y0 + i * h - 0.3), Math.min(y0 + n * h, y0 + i * h + alf), p, 0.12, m, k);
  };
  const Y0 = 3.6, H = 2.75, N = 26, YT = Y0 + N * H;
  // Mirador: prisma de vidrio con un cinturón de antepecho por piso
  const mirador = (c, a0, a1, p, d) => {
    const q = p + S[c] * d, u = Math.min(p, q), v = Math.max(p, q);
    const [l0, l1] = c === 'frente' || c === 'fondo' ? ['izq', 'der'] : ['frente', 'fondo'];
    sal(c, a0, a1, Y0, YT, p, d, 'vidrio', VID);
    for (let i = 0; i <= N; i++) {
      const y0 = Math.max(Y0, Y0 + i * H - 0.3), y1 = Math.min(YT + 0.6, Y0 + i * H + 1.05);
      lam(c, a0 - 0.1, a1 + 0.1, y0, y1, q, 0.1, 'liso', PIE);
      pano(l0, u, v, y0, y1, a0 - 0.1, 'liso', PIE);
      pano(l1, u, v, y0, y1, a1 + 0.1, 'liso', PIE);
    }
  };
  const base = (c, a0, a1, p) => { for (let a = a0 + 0.6; a + 3.4 < a1; a += 4.2) ventana(c, a, a + 3.4, 0.3, 3, p, { vidrio: VID, marco: MAR, nx: 2 }); };

  // Torre oriental
  caja(1.4, 29, 0, YT + 1, 3.6, 22.6, 'liso', PIE);
  caja(6, 24, YT + 1, YT + 3.8, 6.5, 19.5, 'liso', PIE);
  [[3, 6.6], [12.2, 15.8], [21.4, 25]].forEach(([a, b]) => mirador('frente', a, b, 3.6, 1.7));
  trama('frente', 7.8, 11, 3.6, Y0, N, H, 1.05, PI2);
  trama('frente', 17, 20.2, 3.6, Y0, N, H, 1.05, PI2);
  [[5, 8.6], [16, 19.6]].forEach(([a, b]) => mirador('izq', a, b, 1.4, 1.3));
  trama('izq', 10, 14.6, 1.4, Y0, N, H, 1.05, PI2);
  trama('fondo', 3, 10, 22.6, Y0, N, H, 1.05, PI2);
  trama('fondo', 13, 20, 22.6, Y0, N, H, 1.05, PI2);
  trama('der', 6, 11, 29, Y0, N, H, 1.05, PI2);
  trama('der', 14, 19, 29, Y0, N, H, 1.05, PI2);
  base('frente', 1.4, 29, 3.6); base('izq', 3.6, 22.6, 1.4);

  // Torre occidental: dos cuerpos trabados en diagonal
  caja(47.5, 62.6, 0, YT + 1, 2.2, 21, 'liso', PIE);
  caja(33, 55, 0, YT + 1, 19.5, 36.2, 'liso', PIE);
  caja(47.8, 54.7, YT + 1, YT + 3.8, 8, 30, 'liso', PIE);
  [[48.6, 52], [57.8, 61.2]].forEach(([a, b]) => mirador('frente', a, b, 2.2, 1.6));
  trama('frente', 53, 56.8, 2.2, Y0, N, H, 1.05, PI2);
  trama('frente', 34.4, 45.5, 19.5, Y0, N, H, 1.05, PI2);
  trama('izq', 5, 16.5, 47.5, Y0, N, H, 1.05, PI2);
  mirador('izq', 26, 29.6, 33, 1.5);
  [[4.6, 8.2], [14.6, 18.2]].forEach(([a, b]) => mirador('der', a, b, 62.6, 1.5));
  trama('der', 9.4, 13.4, 62.6, Y0, N, H, 1.05, PI2);
  trama('der', 24, 33, 55, Y0, N, H, 1.05, PI2);
  trama('fondo', 35, 42, 36.2, Y0, N, H, 1.05, PI2);
  trama('fondo', 45.5, 52.5, 36.2, Y0, N, H, 1.05, PI2);
  base('frente', 47.5, 62.6, 2.2); base('der', 2.2, 21, 62.6);
  // Placa baja que une las dos torres
  caja(28.8, 47.7, 0, 4.4, 10, 34, 'concreto', CON);
  base('frente', 29.2, 47.5, 10);
}
