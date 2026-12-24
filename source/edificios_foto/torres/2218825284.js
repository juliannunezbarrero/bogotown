export const medidas = { ancho: 22.3, fondo: 42.2, alto: 48 };
export default function edificio({caja, pano, ventana}){
  const LAD = 0x86493a, LA2 = 0x743e32, VID = 0x4c5a63, MAR = 0x8b8880;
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
  const Y0 = 3.4, H = 2.75, N = 14, YT = Y0 + N * H;
  // Cuerpos bajos hacia la calle y hacia el fondo
  caja(0.4, 21.4, 0, 6.2, 0.8, 12, 'ladrillo', LAD);
  caja(0.2, 20, 0, 6.2, 33, 42, 'ladrillo', LAD);
  caja(0.6, 21.8, 0, 3.4, 12, 33, 'ladrillo', LA2);
  for (let j = 0; j < 5; j++) {
    const a = 0.9 + j * 4.1;
    ventana('frente', a, a + 3.6, 0.2, 2.9, 0.8, { vidrio: VID, marco: 0x3a3734, nx: 2 });
    ventana('frente', a, a + 3.6, 3.9, 5.4, 0.8, { vidrio: VID, marco: MAR, nx: 2 });
  }
  [36, 39].forEach(z => ventana('izq', z - 1, z + 1, 3.8, 5.3, 0.2, { vidrio: VID, marco: MAR }));
  // Torre: cuerpo principal y dos cuerpos que se corren hacia el oriente
  caja(5, 20.4, 0, YT + 1, 12.2, 33, 'ladrillo', LAD);
  caja(8.6, 21.2, 0, YT + 0.6, 9.8, 13, 'ladrillo', LAD);
  caja(12.4, 22, 0, YT - H + 0.8, 7.4, 10.2, 'ladrillo', LAD);
  caja(7, 18.6, YT + 1, YT + 1 + H, 14.6, 30.6, 'ladrillo', LAD);
  caja(9, 15.5, YT + 1 + H, YT + 5.6, 18, 26, 'ladrillo', LA2);
  // Poniente: dos machones ciegos y la cinta de ventanas en medio
  trama('izq', 17.4, 28, 5, Y0, N, H, 1.25, LAD, 'ladrillo');
  trama('izq', 17.4, 28, 7, YT + 1, 1, H, 1, LAD, 'ladrillo');
  lam('izq', 22.5, 22.9, Y0, YT, 5, 0.18, 'liso', MAR);
  // Ventanas de esquina de los tres quiebres
  [[5.2, 8.6, 12.2, N], [8.8, 12.4, 9.8, N], [12.6, 21.8, 7.4, N - 1]].forEach(([a, b, z, n]) => trama('frente', a, b, z, Y0, n, H, 1.15, LAD, 'ladrillo'));
  trama('izq', 9.8, 12.2, 8.6, Y0, N, H, 1.15, LAD, 'ladrillo');
  trama('izq', 7.4, 9.8, 12.4, Y0, N - 1, H, 1.15, LAD, 'ladrillo');
  // Oriente: machón ciego al sur y cintas largas
  trama('der', 14.6, 23, 20.4, Y0, N, H, 1.15, LAD, 'ladrillo');
  trama('der', 24, 31.6, 20.4, Y0, N, H, 1.15, LAD, 'ladrillo');
  trama('der', 16, 29, 18.6, YT + 1, 1, H, 1, LAD, 'ladrillo');
  [18.8, 27.8].forEach(z => lam('der', z - 0.2, z + 0.2, Y0, YT, 20.4, 0.18, 'liso', MAR));
  trama('fondo', 5.4, 8.6, 33, Y0, N, H, 1.15, LAD, 'ladrillo');
  trama('fondo', 11, 16, 33, Y0, N, H, 1.15, LAD, 'ladrillo');
}
