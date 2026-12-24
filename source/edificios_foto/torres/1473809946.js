export const medidas = { ancho: 16.5, fondo: 32.3, alto: 44.6 };
export default function edificio({caja, pano, ventana}){
  const LAD = 0x96563c, LA2 = 0x7d4630, VID = 0x6a7a85, VO = 0x333c43, MAR = 0x45413c, CON = 0x8b857a;
  const Y0 = 3.2, H = 2.65, N = 14, S = { frente: -1, izq: -1, fondo: 1, der: 1 }, yk = k => Y0 + k * H, YT = yk(N);
  const L = (c, a0, a1, y0, y1, p, d, m, col) => pano(c, a0, a1, y0, y1, p + S[c] * d, m, col);
  const col = (c, a0, a1, p, k0, k1, ant = 0.95, din = 0.4) => {
    L(c, a0, a1, yk(k0), yk(k1), p, 0.04, 'vidrio', VID);
    for (let k = k0; k <= k1; k++) L(c, a0, a1, k === k0 ? yk(k) : yk(k) - din, k === k1 ? yk(k) : yk(k) + ant, p, 0.13, 'ladrillo', LAD);
  };
  // Balcones hundidos: vano oscuro y antepecho de ladrillo con filo de concreto
  const balcon = (c, a0, a1, p) => {
    L(c, a0, a1, yk(0), YT, p, 0.05, 'vidrio', VO);
    for (let k = 0; k <= N; k++) {
      L(c, a0, a1, yk(k) - 0.1, yk(k) + 0.95, p, 0.3, 'ladrillo', LAD);
      L(c, a0, a1, yk(k) - 0.35, yk(k) - 0.1, p, 0.34, 'concreto', CON);
    }
  };
  // Cuerpos: frente retranqueado a la izquierda, espalda con esquina ciega
  caja(1.9, 16.5, 0, YT + 0.9, 0.4, 32, 'ladrillo', LAD);
  caja(0, 1.9, 0, YT + 0.9, 5, 31.9, 'ladrillo', LAD);
  caja(5, 11.5, YT + 0.9, 44.6, 12, 21, 'ladrillo', LA2);

  // Frente a la Calle 86: ventanas apaisadas, machon saliente y ventanas angostas
  col('frente', 2.8, 6.8, 0.4, 0, N);
  caja(7.4, 9.2, 0, YT + 1.6, 0, 0.4, 'ladrillo', LA2);
  col('frente', 9.8, 12.2, 0.4, 0, N);
  col('frente', 13.4, 15.8, 0.4, 0, N);
  col('frente', 0.5, 1.5, 5, 0, N);
  // Costado occidental: balcones y ventanas
  col('der', 1.6, 3.4, 16.5, 0, N);
  balcon('der', 5, 9.6, 16.5);
  col('der', 11.4, 14, 16.5, 0, N); col('der', 17.6, 20.2, 16.5, 0, N);
  balcon('der', 22, 26.6, 16.5);
  col('der', 28.4, 30.6, 16.5, 0, N);
  for (const z of [4.4, 10.1, 21.4, 27.1]) L('der', z, z + 0.5, 0, YT + 0.9, 16.5, 0.36, 'ladrillo', LA2);
  // Costado oriental, contra la otra torre: ventanas y paños ciegos
  for (const [a, b] of [[6.6, 9], [11, 13.4], [17, 18], [19.6, 20.6]]) col('izq', a, b, 0, 0, N);
  // Espalda: una sola columna de ventanas hacia el occidente
  col('fondo', 11.8, 14.6, 32, 0, N);
  col('fondo', 6, 6.9, 32, 0, N, 1.4);
  L('fondo', 9.8, 10.3, 0, YT + 0.9, 32, 0.16, 'ladrillo', LA2);

  // Primer piso
  L('frente', 1.9, 16.5, Y0 - 0.45, Y0 - 0.1, 0.4, 0.16, 'concreto', CON);
  ventana('frente', 2.8, 6.8, 0.7, 2.5, 0.4, { vidrio: VO, marco: MAR, nx: 3 });
  ventana('frente', 9.8, 12.4, 0.08, 2.6, 0.4, { vidrio: VO, marco: MAR, nx: 2 });
  ventana('frente', 13.4, 15.8, 0.7, 2.5, 0.4, { vidrio: VO, marco: MAR, nx: 2 });
  for (const z of [6, 12, 18, 24]) ventana('der', z, z + 3.4, 0.7, 2.5, 16.5, { vidrio: VO, marco: MAR, nx: 2 });
}
