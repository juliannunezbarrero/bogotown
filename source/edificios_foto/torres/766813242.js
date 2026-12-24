export const medidas = { ancho: 29.5, fondo: 17, alto: 64 };
export default function edificio({caja, pano, ventana}){
  const CAF = 0x7d5c45, CA2 = 0x6b4d3b, NEG = 0x2f2c2b, VID = 0x46555f, CLA = 0x74868d, MAR = 0x2b2927;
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
  // Paneles cafés plegados, ventanas trabadas cada dos pisos, piso técnico en vidrio y remate dentado
  const Y0 = 4.6, H = 2.85, N = 19, YT = Y0 + N * H, X0 = 0.4, X1 = 29.1, Z0 = 0.4, Z1 = 16.6, IB = 13;
  caja(X0 + 0.6, X1 - 0.6, 0, Y0, Z0 + 0.8, Z1 - 0.3, 'liso', NEG);
  caja(X0, X1, Y0, YT, Z0, Z1, 'ladrillo', CAF);
  caja(X0 - 0.3, X1 + 0.3, Y0 - 0.5, Y0 + 0.1, Z0 - 0.3, Z1 + 0.3, 'liso', NEG);
  [['frente', X0, X1, Z0, 9], ['fondo', X0, X1, Z1, 9], ['izq', Z0, Z1, X0, 5], ['der', Z0, Z1, X1, 5]].forEach(([c, a0, a1, p, n]) => {
    const q = (a1 - a0) / n;
    // Pliegues: listones más oscuros de piso a techo
    for (let j = 0; j < n; j++) lam(c, a0 + j * q, a0 + j * q + q * 0.22, Y0, YT, p, 0.05, 'ladrillo', CA2);
    for (let g = 0; g < 10; g++) {
      const y0 = Y0 + g * 2 * H, y1 = Math.min(YT, y0 + 2 * H), d = g % 2 ? q * 0.5 : q * 0.26;
      for (let j = 0; j < n; j++) lam(c, a0 + j * q + d, a0 + j * q + d + q * 0.36, y0 + 0.5, y1 - 0.45, p, 0.09, 'vidrio', VID);
    }
    for (let i = 1; i < N; i++) lam(c, a0, a1, Y0 + i * H - 0.14, Y0 + i * H + 0.14, p, 0.14, 'liso', NEG);
    lam(c, a0, a1, Y0 + IB * H + 0.1, Y0 + (IB + 1) * H - 0.1, p, 0.18, 'vidrio', CLA);
    // Cajones que sobresalen
    if (n > 5) [[2, 6], [5, 9], [7, 4]].forEach(([j, i]) => {
      sal(c, a0 + j * q, a0 + (j + 1) * q, Y0 + i * H, Y0 + (i + 2) * H, p, 0.7, 'ladrillo', CA2);
      lam(c, a0 + j * q + 0.4, a0 + (j + 1) * q - 0.4, Y0 + i * H + 0.5, Y0 + (i + 2) * H - 0.5, p, 0.8, 'vidrio', VID);
    });
    for (let j = 0; j < n; j++) sal(c, a0 + j * q + 0.15, a0 + (j + 1) * q - 0.5, YT, YT + 1.2 + (j * 2 % 3) * 0.5, p, -0.5, 'ladrillo', j % 2 ? CAF : CA2);
  });
  for (let j = 0; j < 7; j++) ventana('frente', 1.6 + j * 3.8, 5 + j * 3.8, 0.15, 3.7, Z0 + 0.8, { vidrio: VID, marco: MAR, nx: 2 });
  for (let j = 0; j < 4; j++) ventana('der', 1.8 + j * 3.6, 5 + j * 3.6, 0.15, 3.7, X1 - 0.6, { vidrio: VID, marco: MAR, nx: 2 });
  caja(10, 19, YT, YT + 2.8, 5.5, 11.5, 'liso', NEG);
}
