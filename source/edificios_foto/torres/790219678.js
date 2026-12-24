export const medidas = { ancho: 20.8, fondo: 36, alto: 48 };
export default function edificio({caja, pano, ventana, baranda}){
  const CRE = 0xaaa595, BLA = 0xb3b0a6, OSC = 0x3f3835, NAR = 0xa85a34, ARE = 0x9c8a70, VID = 0x46545e, MAR = 0x33302e, VER = 0x4b5236;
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
  // Torre: columnas de ventanas partidas por piso, listones oscuros verticales y acentos naranja
  const cara = (c, a0, a1, p, y0, n, h, cols, muro, osc) => {
    const q = (a1 - a0) / cols;
    lam(c, a0, a1, y0, y0 + n * h, p, 0.03, 'vidrio', VID);
    for (let i = 0; i <= n; i++) lam(c, a0, a1, Math.max(y0, y0 + i * h - 0.25), Math.min(y0 + n * h, y0 + i * h + 0.75), p, 0.11, 'liso', muro);
    for (let j = 0; j <= cols; j++) lam(c, Math.max(a0, a0 + j * q - q * 0.27), Math.min(a1, a0 + j * q + q * 0.27), y0, y0 + n * h, p, 0.17, 'liso', osc.includes(j) ? OSC : muro);
    for (let i = 2; i < n; i += 3) { const j = (i * 5) % cols; lam(c, a0 + j * q, a0 + Math.min(cols, j + 2) * q, y0 + i * h - 0.2, y0 + i * h + 0.15, p, 0.22, 'liso', NAR); }
  };
  // Zócalo oscuro: ventanales y bloques crema alternados, primer piso en vidrio y muro vegetal
  const zocalo = (c, a0, a1, p, n, h, cols) => {
    const q = (a1 - a0) / cols;
    for (let j = 0; j < cols; j++) {
      const a = a0 + j * q;
      if (j % 3 === 1) lam(c, a, a + q, 0.1, 3.6, p, 0.05, 'liso', VER);
      else ventana(c, a + 0.3, a + q - 0.3, 0.4, 3.6, p, { vidrio: VID, marco: MAR, nx: 3 });
      for (let i = 0; i < n; i++) {
        const y = 4.2 + i * h;
        lam(c, a + 0.5, a + q * 0.64, y + 0.6, y + h - 0.35, p, 0.06, 'vidrio', VID);
        if ((i + j) % 2) lam(c, a + q * 0.7, a + q, y + 0.5, y + h - 0.25, p, 0.06, 'liso', ARE);
      }
    }
  };
  // Zócalo oscuro de cinco pisos sobre la Calle 18 y torre crema retirada encima
  const H = 2.8, ZO = 4.2 + 4 * H, N = 11, YT = ZO + N * H;
  caja(0.2, 20.6, 0, ZO + 0.9, 0.3, 35.8, 'liso', OSC);
  zocalo('frente', 0.2, 20.6, 0.3, 4, H, 4);
  zocalo('fondo', 0.2, 20.6, 35.8, 4, H, 4);
  // Costados del zócalo: medianeros, lisos con un paño arena
  lam('der', 9, 16, 9, 12, 20.6, 0.05, 'liso', ARE);
  lam('izq', 9, 16, 9, 12, 0.2, 0.05, 'liso', ARE);
  caja(1.6, 19.2, ZO, YT + 1, 3.4, 34.4, 'liso', BLA);
  cara('frente', 1.6, 19.2, 3.4, ZO, N, H, 5, CRE, [0, 3, 5]);
  cara('fondo', 1.6, 19.2, 34.4, ZO, N, H, 5, CRE, [0, 5]);
  cara('der', 3.4, 34.4, 19.2, ZO, N, H, 9, BLA, [0, 9]);
  cara('izq', 3.4, 34.4, 1.6, ZO, N, H, 9, BLA, [0, 5, 9]);
  baranda('frente', 0.5, 20.3, ZO + 0.9, 0.5, { alto: 1, cada: 1.4 });
  caja(7, 14, YT + 1, YT + 3.6, 14, 22, 'liso', OSC);
}
