export const medidas = { ancho: 31.8, fondo: 14.7, alto: 51.6 };
export default function edificio({caja, pano, cuad, ventana}){
  const LAD = 0x96563c, LA2 = 0x84492f, VID = 0x6a7a85, VO = 0x333c43, MAR = 0x45413c, CON = 0x8b857a;
  const Y0 = 3.2, H = 2.65, N = 17, S = { frente: -1, izq: -1, fondo: 1, der: 1 }, yk = k => Y0 + k * H, YT = yk(N);
  const L = (c, a0, a1, y0, y1, p, d, m, col) => pano(c, a0, a1, y0, y1, p + S[c] * d, m, col);
  const col = (c, a0, a1, p, k0, k1, ant = 0.95, din = 0.4) => {
    L(c, a0, a1, yk(k0), yk(k1), p, 0.04, 'vidrio', VID);
    for (let k = k0; k <= k1; k++) L(c, a0, a1, k === k0 ? yk(k) : yk(k) - din, k === k1 ? yk(k) : yk(k) + ant, p, 0.13, 'ladrillo', LAD);
  };
  const Z = 0.9, X1 = 30.4, F = 13.9;
  caja(0, X1, 0, YT + 0.9, Z, F, 'ladrillo', LAD);
  // Cuerpo de la escalera al centro, mas alto, entre dos columnas redondas
  caja(15, 20.2, YT, YT + 3, Z + 0.1, 8, 'ladrillo', LAD);
  caja(22, 28, YT + 0.9, 51.6, 4, 11, 'ladrillo', LA2);

  // Frente: ventanas apaisadas a los dos lados
  col('frente', 0.3, 2.4, Z, 0, N);
  col('frente', 4.8, 12.6, Z, 0, N);
  col('frente', 21.6, 28.2, Z, 0, N);
  for (const x of [8.7, 24.9]) L('frente', x - 0.1, x + 0.1, yk(0), YT, Z, 0.09, 'metal', MAR);
  // Columnas redondas de ladrillo, en cinco caras
  for (const m of [15, 20.2]) {
    const r = 0.85, P = [];
    for (let i = 0; i <= 5; i++) { const t = Math.PI * i / 5; P.push([m - r * Math.cos(t), Z - r * Math.sin(t)]); }
    for (let i = 0; i < 5; i++) cuad([P[i][0], 0, P[i][1]], [P[i + 1][0], 0, P[i + 1][1]], [P[i + 1][0], YT + 3.2, P[i + 1][1]], [P[i][0], YT + 3.2, P[i][1]], 'ladrillo', i % 4 ? LAD : LA2);
    cuad([P[0][0], YT + 3.2, Z], [P[2][0], YT + 3.2, P[2][1]], [P[3][0], YT + 3.2, P[3][1]], [P[5][0], YT + 3.2, Z], 'ladrillo', LA2);
  }
  // Ventanas en arco de la escalera
  for (let k = 0; k < N; k++) {
    const y = yk(k) + 0.55, z = Z - 0.08;
    pano('frente', 16.4, 18.8, y, y + 0.9, z, 'vidrio', VO);
    cuad([16.4, y + 0.9, z], [18.8, y + 0.9, z], [18.2, y + 1.65, z], [17, y + 1.65, z], 'vidrio', VO);
    pano('frente', 16.4, 18.8, y + 0.28, y + 0.44, z - 0.06, 'ladrillo', LAD);
  }
  L('frente', 17.52, 17.68, yk(0), YT, Z, 0.14, 'metal', MAR);

  // Esquina norte: balcones curvos de ladrillo apilados
  L('der', Z, 5.4, yk(0), YT, X1, 0.05, 'vidrio', VO);
  L('frente', 29.2, X1, yk(0), YT, Z, 0.05, 'vidrio', VO);
  const B = [[29.2, 0.85], [29.9, 0.1], [31, 0.15], [31.75, 1.2], [31.75, 4.4], [30.4, 5.4]];
  for (let k = 0; k <= N; k++) {
    const a = yk(k) - 0.3, b = yk(k) + (k < N ? 0.95 : 0.6);
    for (let i = 0; i < 5; i++) { const p = B[i], q = B[i + 1]; cuad([p[0], a, p[1]], [q[0], a, q[1]], [q[0], b, q[1]], [p[0], b, p[1]], 'ladrillo', i === 2 ? LA2 : LAD); }
    const T = i => [B[i][0], a, B[i][1]];
    cuad(T(0), T(1), T(2), T(3), 'concreto', CON); cuad(T(0), T(3), T(4), T(5), 'concreto', CON);
  }
  // Costado norte: franjas corridas
  L('der', 6, 13.4, yk(0), YT, X1, 0.04, 'vidrio', VID);
  for (let k = 0; k <= N; k++) L('der', 5.4, F, yk(k) - 0.4, yk(k) + 0.95, X1, 0.13, 'ladrillo', LAD);
  for (const z of [5.4, 9.3, 13.3]) L('der', z, z + 0.6, yk(0), YT, X1, 0.18, 'ladrillo', LA2);
  // Costado sur: casi ciego, dos ventanitas al centro y una columna atras
  for (const z of [6.2, 7.6]) col('izq', z, z + 0.6, 0, 0, N, 1.45, 0.5);
  col('izq', 11.8, 13.2, 0, 0, N, 0.8);
  // Espalda: volumen central saliente y ventanas
  caja(12, 19.5, 0, YT + 1.6, F, 14.7, 'ladrillo', LAD);
  col('fondo', 14.6, 16.8, 14.7, 0, N, 1.2);
  for (const [a, b] of [[1.2, 4.4], [6.4, 10.4], [21, 24.6], [26.2, 29.4]]) col('fondo', a, b, F, 0, N);

  // Primer piso
  L('frente', 0, X1, Y0 - 0.45, Y0 - 0.1, Z, 0.16, 'concreto', CON);
  for (const [a, b] of [[1, 5], [6, 10], [11, 13.6], [21.8, 25], [26, 29]]) ventana('frente', a, b, 0.8, 2.5, Z, { vidrio: VO, marco: MAR, nx: 3 });
  ventana('frente', 16.3, 18.9, 0.08, 2.6, Z, { vidrio: VO, marco: MAR, nx: 2 });
  ventana('der', 7, 12.6, 0.6, 2.5, X1, { vidrio: VO, marco: MAR, nx: 4 });
}
