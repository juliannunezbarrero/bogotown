export const medidas = { ancho: 29.4, fondo: 25.6, alto: 63 };
export default function edificio({caja, pano, ventana}){
  const LAD = 0x8e5539, OCR = 0x9a8350, VID = 0x46535a, MAR = 0x35302c, CON = 0x807d6c;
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
  const YB = 6.4, H = 2.65, N = 18, YT = YB + N * H, YC = YT + 2 * H + 0.8;
  const X0 = 3.4, X1 = 25.2, Z0 = 8.2, Z1 = 25.4;
  // Locales de dos pisos con visera
  caja(0, 29.2, 0, YB - 0.9, 0.6, 25.4, 'concreto', CON);
  caja(0, 29.2, YB - 0.9, YB, 0, 25.4, 'concreto', CON);
  for (let j = 0; j < 7; j++) {
    const a = 0.4 + j * 4.1;
    ventana('frente', a, a + 3.7, 0.2, 2.7, 0.6, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('frente', a, a + 3.7, 3.4, 5.3, 0.6, { vidrio: VID, marco: MAR, nx: 2 });
  }
  // Torre: cuerpo, y cuerpo central al frente que sube dos pisos más
  caja(X0, X1, YB, YT + 0.8, Z0 + 1.2, Z1, 'ladrillo', LAD);
  caja(X0 + 4, X1 - 4, YB, YC, Z0, Z1 - 5, 'ladrillo', LAD);
  trama('frente', X0 + 5.6, X1 - 5.6, Z0, YB, N + 2, H, 1.1, LAD, 'ladrillo');
  [[X0, X0 + 2.6], [X1 - 2.6, X1]].forEach(([a, b]) => trama('frente', a, b, Z0 + 1.2, YB, N, H, 1.1, LAD, 'ladrillo'));
  [['izq', X0], ['der', X1]].forEach(([c, p]) => {
    const M = c === 'izq' ? OCR : LAD, m = c === 'izq' ? 'liso' : 'ladrillo';
    // Ventana de esquina, culata, columna de ventanas en ladrillo, culata con ventanitas
    trama(c, Z0 + 1.2, Z0 + 3.4, p, YB, N, H, 1.1, LAD, 'ladrillo');
    sal(c, Z0 + 3.4, Z0 + 8.6, YB, YT + 0.8, p, 0.5, m, M);
    trama(c, Z0 + 8.6, Z0 + 11.2, p, YB, N, H, 1.1, LAD, 'ladrillo');
    sal(c, Z0 + 11.2, Z1 - 0.8, YB, YT + 0.4, p, 0.5, m, M);
    for (let i = 0; i < N; i++) lam(c, Z0 + 13.4, Z0 + 14.1, YB + i * H + 1.2, YB + i * H + 2, p, 0.58, 'vidrio', VID);
    trama(c, Z0 + 3, Z1 - 7, c === 'izq' ? X0 + 4 : X1 - 4, YT + 0.8, 2, H, 1, LAD, 'ladrillo');
  });
  trama('fondo', X0 + 1.5, X0 + 9, Z1, YB, N, H, 1.1, LAD, 'ladrillo');
  trama('fondo', X1 - 9, X1 - 1.5, Z1, YB, N, H, 1.1, LAD, 'ladrillo');
  caja(12, 17, YC, YC + 1.8, 12, 17, 'ladrillo', LAD);
}
