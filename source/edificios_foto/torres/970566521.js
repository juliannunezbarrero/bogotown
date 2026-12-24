// Torre de vidrio entre la Avenida Novena y la Carrera 11 (calle 109): planta en cuña, zócalo comercial y marco alto
export const medidas = { ancho: 80.1, fondo: 55, alto: 78 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VID = 0x1d4a5c, VC = 0x2c6072, VO = 0x122e3b, GR = 0x9b9d9c, OSC = 0x1d2226, LIN = 0x14313d;
  const E = [[0.3, 0.3], [0.4, 10.6], [66.8, 54.4], [70, 52.6], [79.6, 0.3]];
  const Yb = 10.9, T = 77, N = 17, H = (T - Yb) / N;
  // cara oblicua de A a B: s a lo largo, e hacia afuera (cx, cz = centro del volumen)
  const cara = (A, B, cx, cz) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), u = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    let n = [-u[1], u[0]];
    if ((A[0] - cx) * n[0] + (A[1] - cz) * n[1] < 0) n = [-n[0], -n[1]];
    const P = (a, y, e) => [A[0] + u[0] * a + n[0] * e, y, A[1] + u[1] * a + n[1] * e];
    const lam = (a0, a1, y0, y1, e, m, c) => cuad(P(a0, y0, e), P(a1, y0, e), P(a1, y1, e), P(a0, y1, e), m, c);
    const blo = (a0, a1, y0, y1, e, m, c) => {
      lam(a0, a1, y0, y1, e, m, c);
      cuad(P(a0, y1, 0), P(a1, y1, 0), P(a1, y1, e), P(a0, y1, e), m, c);
      cuad(P(a0, y0, 0), P(a1, y0, 0), P(a1, y0, e), P(a0, y0, e), m, c);
      cuad(P(a0, y0, 0), P(a0, y1, 0), P(a0, y1, e), P(a0, y0, e), m, c);
      cuad(P(a1, y0, 0), P(a1, y1, 0), P(a1, y1, e), P(a1, y0, e), m, c);
    };
    return {L, lam, blo};
  };
  const C = E.map((q, i) => cara(q, E[(i + 1) % 5], 48, 22));
  const LARGAS = [1, 4]; // Carrera 11 y Avenida Novena
  C.forEach((k, i) => {
    const L = k.L, larga = LARGAS.includes(i);
    // zócalo: vitrina, machones oscuros y fascia gris
    k.lam(0, L, 0, 8.3, -0.25, 'vidrio', 0x3a464c);
    k.lam(0, L, 4.3, 4.7, -0.15, 'liso', GR);
    k.lam(0, L, 0, 0.6, -0.15, 'concreto', 0x6d6c68);
    const n = Math.max(1, Math.round(L / 9));
    for (let j = 0; j <= n; j++) { const a = Math.min(L - 1, Math.max(0, L * j / n - 0.5)); k.lam(a, a + 1, 0, 8.3, -0.05, 'liso', OSC); }
    k.lam(0, L, 8.3, Yb, 0.12, 'liso', GR);
    // lámina de vidrio y líneas de piso
    k.lam(0, L, Yb, T, 0, 'vidrio', VID);
    for (let j = 1; j <= N; j++) k.lam(0, L, Yb + j * H - 0.35, Yb + j * H + 0.1, 0.09, 'liso', LIN);
    const m = Math.round(L / 6.5);
    for (let j = 1; j < m; j++) k.lam(L * j / m - 0.09, L * j / m + 0.09, Yb, T, 0.14, 'metal', LIN);
    // vidrio más claro en franjas sueltas (persianas)
    if (L > 40) for (let j = 1; j < N; j += 3) k.lam(L * (0.06 + 0.04 * (j % 4)), L * (0.2 + 0.05 * (j % 3)), Yb + j * H + 0.1, Yb + (j + 1) * H - 0.35, 0.05, 'vidrio', VC);
    if (!larga) return;
    // repisa gris, marco rehundido y ventana alta del remate
    k.blo(19.3, 61, 15.2, 16, 0.5, 'liso', GR);
    k.blo(19.3, 19.9, 16, 70, 0.3, 'liso', VO);
    k.blo(60.4, 61, 16, 70, 0.3, 'liso', VO);
    k.blo(19.3, 61, 69.6, 70.3, 0.5, 'liso', GR);
    k.lam(28, 52.6, 71.6, 75.6, 0.18, 'liso', OSC);
    k.blo(27.4, 53.2, 70.9, 71.6, 0.6, 'liso', GR);
    for (const a of [27.4, 38.8, 52.6]) k.blo(a, a + 0.6, 71.6, 75.6, 0.6, 'liso', GR);
    k.blo(27.4, 53.2, 75.6, 76.2, 0.6, 'liso', GR);
    // paneles de vidrio salientes, con su sombra
    for (const [a, b] of [[28.6, 36.4], [44, 52.2]]) {
      k.lam(a - 1.3, b + 1.3, 21, 69.6, 0.2, 'vidrio', VO);
      k.blo(a, b, 22, 68, 1, 'vidrio', VID);
      for (let j = 3; j * H + Yb < 68; j++) k.lam(a, b, Yb + j * H - 0.35, Yb + j * H + 0.1, 1.09, 'liso', LIN);
    }
  });
  // cubierta y remate
  const P = (i, y) => [E[i][0], y, E[i][1]];
  cuad(P(0, T - 0.6), P(1, T - 0.6), P(2, T - 0.6), P(3, T - 0.6), 'concreto', 0x77787a);
  cuad(P(0, T - 0.6), P(3, T - 0.6), P(4, T - 0.6), P(4, T - 0.6), 'concreto', 0x77787a);
  C.forEach(k => k.lam(0, k.L, T, T + 0.5, 0.1, 'liso', GR));
  caja(36, 60, T - 0.6, T + 1, 10, 22, 'concreto', 0x85878a);
}
