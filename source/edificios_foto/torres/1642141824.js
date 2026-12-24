export const medidas = { ancho: 37.1, fondo: 31.1, alto: 93 };
export default function edificio({caja, pano, ventana}){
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
  // Zócalo de seis pisos en todo el lote (en L), ala norte de 16 pisos y torre de 32 sobre la Calle 18
  const H = 2.75, ZO = 4.2 + 5 * H;
  caja(0.3, 20.3, 0, ZO + 0.9, 0.8, 18, 'liso', OSC);
  caja(20.3, 36.8, 0, ZO + 0.9, 0.8, 30.9, 'liso', OSC);
  zocalo('frente', 0.3, 36.8, 0.8, 5, H, 6);
  zocalo('der', 0.8, 30.9, 36.8, 5, H, 5);
  zocalo('izq', 0.8, 18, 0.3, 5, H, 3);
  zocalo('fondo', 0.3, 20.3, 18, 5, H, 3);

  const Yn = ZO + 10 * H, Yt = ZO + 26 * H;
  caja(1.5, 20.6, ZO, Yn + 1, 2.6, 16.5, 'liso', BLA);
  cara('frente', 1.5, 20.6, 2.6, ZO, 10, H, 6, BLA, [0, 4]);
  cara('fondo', 1.5, 20.6, 16.5, ZO, 10, H, 6, BLA, [0]);
  cara('izq', 2.6, 16.5, 1.5, ZO, 10, H, 4, CRE, [0, 2]);

  caja(20.6, 35.4, ZO, Yt + 1, 2.6, 29.8, 'liso', CRE);
  cara('frente', 20.6, 35.4, 2.6, ZO, 26, H, 5, BLA, [0]);
  cara('fondo', 20.6, 35.4, 29.8, ZO, 26, H, 5, BLA, [5]);
  cara('der', 2.6, 29.8, 35.4, ZO, 26, H, 8, BLA, [0, 4, 8]);
  // Cara norte: arranca sobre el ala baja
  cara('izq', 2.6, 16.5, 20.6, Yn + 1, 15, H, 4, CRE, [0, 4]);
  cara('izq', 16.5, 29.8, 20.6, ZO, 26, H, 4, CRE, [0]);
  caja(23, 33, Yt + 1, Yt + 4, 12, 19, 'liso', OSC);
  caja(5, 12, Yn + 1, Yn + 3.2, 6, 12, 'liso', OSC);
}
