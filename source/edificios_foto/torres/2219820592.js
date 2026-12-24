export const medidas = { ancho: 58.3, fondo: 23.3, alto: 64.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const s = cara => (cara === 'frente' || cara === 'izq' ? -1 : 1);
  // volumen que sale d metros de la cara
  const sal = (cara, a0, a1, y0, y1, p, d, m, c) => {
    const q = p + s(cara) * d, lo = Math.min(p, q), hi = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, c);
    else caja(lo, hi, y0, y1, a0, a1, m, c);
  };
  // fachada en trama: lámina de vidrio, franja por piso y muros entre columnas de ventana
  const trama = (cara, a0, a1, p, y0, H, n, {v, ant = 0.8, din = 0.3, m = 'ladrillo', c, mb = m, cb = c, vid}) => {
    const o = s(cara), yt = y0 + n * H;
    pano(cara, a0, a1, y0, yt, p + o * 0.02, 'vidrio', vid);
    for (let i = 0; i <= n; i++) pano(cara, a0, a1, Math.max(y0, y0 + i * H - din), Math.min(yt, y0 + i * H + ant), p + o * 0.1, mb, cb);
    let a = a0;
    [...v, [a1, a1]].forEach(([b, d]) => { if (b - a > 0.05) pano(cara, a, b, y0, yt, p + o * 0.16, m, c); a = d; });
  };
  // pila de balcones: losa con antepecho por piso
  const balcones = (cara, a0, a1, p, y0, H, n, d, m, c, alto = 0.9) => {
    for (let i = 0; i < n; i++) sal(cara, a0, a1, y0 + i * H - 0.15, y0 + i * H + alto, p, d, m, c);
  };
  const BL = 0xc9cbca, CON = 0x8b8a85, OSC = 0x24282d, VID = 0x47535c, B = 6, H = 2.7, N = 21, T = B + N * H;
  // torre en planta de lente con una rendija oscura en cada testero; bandas blancas corridas por piso
  const K = 0.55; // cuánto salen las bandas sobre el vidrio
  const planta = d => ({
    A: [57.7 + 0 * d, 3.9 - d], A2: [57.7, 9.5], B: [46.3, 1.5 - d], C: [25.6 - d, 4.6 - d], C2: [25.6 - d, 9],
    D2: [25.6 - d, 12.5], D: [25.6 - d, 16.2 + d], E: [44.8, 22.6 + d], F: [57.7, 19.9 + d], F2: [57.7, 14]
  });
  const muro = (p, q, y0, y1, m, c) => cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], m, c);
  const plano = (a, b, c, d, y, col) => cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'liso', col);
  const g = planta(0), w = planta(K);
  g.A = [57.2, 3.9]; g.A2 = [57.2, 9.5]; g.F = [57.2, 19.9]; g.F2 = [57.2, 14];
  // vidrio de piso a techo de la torre
  [[g.C, g.B], [g.B, g.A], [g.A, g.A2], [g.F2, g.F], [g.F, g.E], [g.E, g.D], [g.D, g.D2], [g.C2, g.C]].forEach(([p, q]) => muro(p, q, B, T, 'vidrio', VID));
  // rendijas de los testeros
  caja(27.2, 55.6, B, T + 1.2, 8.9, 14.1, 'liso', OSC);
  pano('der', 9.5, 14, B, T, 55.64, 'vidrio', 0x2f3940); pano('izq', 9, 12.5, B, T, 27.16, 'vidrio', 0x2f3940);
  [[[57.2, 9.4], [55.6, 9.4]], [[57.2, 14.1], [55.6, 14.1]], [[25.6, 8.9], [27.2, 8.9]], [[25.6, 12.6], [27.2, 12.6]]].forEach(([p, q]) => muro(p, q, B, T, 'vidrio', VID));
  const M1 = [46.3, 9], M2 = [46.3, 14];
  const banda = (y0, y1) => {
    [[w.C, w.B], [w.B, w.A], [w.A, w.A2], [w.F2, w.F], [w.F, w.E], [w.E, w.D], [w.D, w.D2], [w.C2, w.C]].forEach(([p, q]) => muro(p, q, y0, y1, 'liso', BL));
    [[w.A2, [55.6, 9.5]], [w.F2, [55.6, 14]], [w.C2, [27.2, 9]], [w.D2, [27.2, 12.5]]].forEach(([p, q]) => muro(p, q, y0, y1, 'liso', BL));
    [y0, y1].forEach(y => { plano(w.C, w.B, M1, w.C2, y, BL); plano(w.B, w.A, w.A2, M1, y, BL); plano(w.D2, M2, w.E, w.D, y, BL); plano(M2, w.F2, w.F, w.E, y, BL); });
  };
  for (let i = 0; i < N; i++) {
    banda(B + i * H, B + i * H + 1.25);
    pano('der', 9.5, 14, B + i * H + 0.2, B + i * H + 0.8, 55.7, 'liso', OSC); pano('izq', 9, 12.5, B + i * H + 0.2, B + i * H + 0.8, 27.1, 'liso', OSC);
  }
  banda(T - 0.2, T + 1.8);
  aviso('izq', 13, 15.9, T + 0.1, T + 1.6, 24.98, 'ugi', { fondo: BL, tinta: 0x1f5fa8 });
  aviso('der', 4.2, 7.4, T + 0.1, T + 1.6, 57.8, 'ugi', { fondo: BL, tinta: 0x1f5fa8 });
  // plataforma de concreto en cuña hacia el sur
  const P = [[1.2, 0], [49, 0], [57.8, 3.3], [58.2, 20.5], [44.8, 23.2], [0, 8.3]], Z = 5.2;
  P.forEach((p, i) => muro(p, P[(i + 1) % 6], 0, Z, 'concreto', CON));
  cuad([1.2, Z, 0], [49, Z, 0], [44.8, Z, 23.2], [0, Z, 8.3], 'concreto', CON); cuad([49, Z, 0], [57.8, Z, 3.3], [58.2, Z, 20.5], [44.8, Z, 23.2], 'concreto', CON);
  caja(27, 56, Z - 0.1, B + 0.1, 5, 16.5, 'liso', OSC);
  for (let i = 0; i < 5; i++) ventana('frente', 22 + i * 5.3, 26.7 + i * 5.3, 0.3, 3.3, 0, { vidrio: 0x3c4850, marco: 0x202326, nx: 3, ny: 1 });
  sal('frente', 20, 49, 3.6, 5.1, 0, 0.4, 'liso', BL);
  aviso('frente', 38, 47, 3.8, 4.9, -0.44, 'Bancolombia', { fondo: BL, tinta: 0x22252a });
  muro([50.5, -0.02 + 0.5], [56.8, 2.86], 0.4, 3.4, 'vidrio', 0x3c4850);
}
