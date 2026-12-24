export const medidas = { ancho: 33, fondo: 74.8, alto: 46.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // d = distancia hacia afuera del plano p
  const S = c => (c === 'frente' || c === 'izq' ? -1 : 1);
  const P = (c, a0, a1, y0, y1, p, d, m, k) => pano(c, a0, a1, y0, y1, p + S(c) * d, m, k);
  const sal = (c, a0, a1, y0, y1, p, d, m, k) => {
    const q = p + S(c) * d, lo = Math.min(p, q), hi = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, k); else caja(lo, hi, y0, y1, a0, a1, m, k);
  };
  // tira de vidrio con una franja de antepecho por piso (f = alto de la franja, desde la losa)
  const col = (c, a0, a1, y0, n, h, p, v, m, k, f) => {
    P(c, a0, a1, y0, y0 + n * h, p, 0.05, 'vidrio', v);
    for (let i = 0; i < n; i++) P(c, a0, a1, y0 + i * h, y0 + i * h + f, p, 0.13, m, k);
  };
  const pil = (c, l, y0, y1, p, m, k) => l.forEach(([a, b]) => P(c, a, b, y0, y1, p, 0.2, m, k));
  const CL = 0xa3a7ab, PZ = 0x555e6a, NA = 0x9d5a36, V = 0x6a7a84, VO = 0x3a444c, BL = 0xb4b5b3, BAR = 0x8f989c;
  const Y0 = 4.2, H = 2.65, N = 15, T = Y0 + N * H;
  // cuerpo y volúmenes: esquina clara, cuerpo pizarra y punta de ladrillo
  caja(7.4, 32.4, 0, T, 1.3, 27.2, 'liso', BL);
  caja(25.4, 33, Y0 - 0.9, T, 0, 4.2, 'liso', CL);
  caja(16.6, 22.2, Y0 - 0.9, T, 0, 4, 'liso', PZ);
  caja(6.8, 12.6, Y0 - 0.9, T, 0, 5, 'ladrillo', NA);
  caja(25.4, 33, Y0 - 0.9, T, 24.6, 27.8, 'liso', CL);
  caja(6.8, 12.6, Y0 - 0.9, T, 23.5, 27.8, 'ladrillo', NA);
  caja(16.6, 22.2, Y0 - 0.9, T, 24.6, 27.8, 'liso', PZ);
  const nicho = (c, a, b, w, p) => {
    P(c, a, b, Y0, T - 0.5, w, 0.05, 'vidrio', VO);
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H;
      P(c, a, b, y - 0.2, y + 0.22, p, -0.06, 'liso', BL);
      P(c, a, b, y + 0.4, y + 1.05, p, -0.06, 'metal', BAR);
    }
  };
  // occidente (carrera 13) y oriente
  [['frente', 0, 1.3], ['fondo', 27.8, 27.2]].forEach(([c, p, w]) => {
    col(c, 26, 28.4, Y0, N, H, p, V, 'liso', PZ, 0.95);
    col(c, 16.9, 19.2, Y0, N, H, p, V, 'liso', BL, 0.8);
    col(c, 10.2, 12.2, Y0, N, H, p, V, 'liso', PZ, 0.95);
    nicho(c, 22.2, 25.4, w, p);
    nicho(c, 12.6, 16.6, w, p);
  });
  // sur (calle): ladrillo, dos pilas de balcones claros, pizarra con ventanas y ladrillo
  const sur = 33;
  caja(32.4, sur, Y0 - 0.9, T, 4.2, 6.2, 'ladrillo', NA);
  caja(32.4, sur, Y0 - 0.9, T, 11.8, 16.8, 'liso', PZ);
  caja(32.4, sur, Y0 - 0.9, T, 19.6, 22, 'ladrillo', NA);
  caja(32.4, sur, Y0 - 0.9, T, 22, 24.6, 'liso', PZ);
  col('der', 1.2, 4, Y0, N, H, sur, V, 'liso', PZ, 0.95);
  for (let i = 0; i < N; i++) P('der', 4.9, 5.6, Y0 + i * H + 1.3, Y0 + i * H + 2, sur, 0.06, 'vidrio', VO);
  P('der', 6.2, 11.8, Y0, T - 0.5, 32.4, 0.05, 'vidrio', VO);
  for (let i = 0; i < N; i++) sal('der', 6.2, 11.8, Y0 + i * H - 0.2, Y0 + i * H + 0.2, 32.4, 0.9 - 0.3, 'liso', BL);
  for (let i = 0; i < N; i++) P('der', 6.2, 11.8, Y0 + i * H + 0.4, Y0 + i * H + 1.05, sur, -0.06, 'metal', BAR);
  caja(32.4, sur, Y0, T - 0.4, 8.85, 9.15, 'liso', BL);
  col('der', 12.4, 14, Y0, N, H, sur, V, 'liso', PZ, 1);
  col('der', 14.7, 16.7, Y0, N, H, sur, V, 'liso', BL, 0.8);
  nicho('der', 16.8, 19.6, 32.4, sur);
  col('der', 22.5, 24.3, Y0, N, H, sur, V, 'liso', PZ, 0.95);
  // norte
  [[3, 5.2], [9, 11], [16.5, 18.5], [22, 24]].forEach(([a, b]) => col('izq', a, b, Y0, N, H, a < 4 || a > 23 ? 6.8 : 7.4, V, 'liso', PZ, 0.95));
  // primer piso retirado y banda de ladrillo sobre el acceso
  sal('der', 4.2, 24.6, Y0 - 0.9, Y0 + 0.9, 33, -0.02, 'ladrillo', NA);
  [2, 8.5, 15, 21.5].forEach(z => ventana('der', z, z + 4.2, 0.3, 3, 32.4, { vidrio: 0x3a4a50, marco: 0x8d9194, nx: 2 }));
  [9, 17, 26].forEach(x => ventana('frente', x, x + 4, 0.3, 3, 1.3, { vidrio: 0x3a4a50, marco: 0x8d9194, nx: 2 }));
  caja(14, 24, T, 46.3, 9, 18, 'liso', PZ);
  techo(8, 32, 5, 23.4, T + 0.05, 'concreto', 0x85837e);
  // cola baja del lote (no se ve desde la calle)
  caja(0, 14, 0, 3.2, 27.2, 74.7, 'ladrillo', 0x8a5a43);
  caja(0, 7.4, 0, 3.2, 23.3, 27.2, 'ladrillo', 0x8a5a43);
  techo(0.2, 13.8, 27.4, 74.5, 3.25, 'concreto', 0x85837e);
}
