// Torre residencial crema de la Carrera 9 con calle 76: planta girada respecto al lote y ventanas corridas
export const medidas = { ancho: 26.4, fondo: 40.3, alto: 54 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CR = 0xa09a89, CRO = 0x8b8575, VID = 0x39424a, LAD = 0x86543f, VE = 0x55584c;
  const Y0 = 3.4, H = 2.65, N = 17, T = Y0 + N * H + 0.6;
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
  // plataforma del lote, tapada por los árboles
  caja(0, 18.4, 0, 3.4, 0.4, 40.2, 'ladrillo', LAD);
  caja(18.4, 21.9, 0, 3.4, 29.2, 39.9, 'ladrillo', LAD);
  pano('frente', 2, 8.5, 0.5, 2.8, 0.35, 'vidrio', VID);
  pano('frente', 11, 16.5, 0, 2.8, 0.35, 'vidrio', VID);
  pano('frente', 0, 18.4, 3, 3.5, 0.28, 'liso', CRO);
  pano('der', 31, 38.5, 0.8, 2.6, 21.95, 'vidrio', VID);
  techo(1, 6, 28, 39, 3.46, 'liso', VE);
  // planta en ejes propios: u a lo largo, n hacia el suroriente
  const Q = (u, n) => [0.82 * n - 0.572 * u, 0.572 * n + 0.82 * u];
  const CC = Q(7.5, 25);
  const prisma = (u0, u1, n0, n1, y0, y1, c) => {
    const p = [Q(u0, n0), Q(u1, n0), Q(u1, n1), Q(u0, n1)];
    p.forEach((a, i) => { const b = p[(i + 1) % 4]; cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', c); });
    cuad(...p.map(a => [a[0], y1, a[1]]), 'concreto', c);
  };
  const lado = (a, b) => cara(Q(...a), Q(...b), CC[0], CC[1]);
  // franja corrida de ventana por piso: una lámina y un antepecho crema por piso
  const corrida = (k, a0, a1, n) => {
    k.lam(a0, a1, Y0 + 0.9, Y0 + n * H, 0.05, 'vidrio', VID);
    for (let i = 0; i <= n; i++) k.lam(a0 - 0.1, a1 + 0.1, Y0 + i * H - (i ? 0.25 : 0), Y0 + i * H + (i === n ? 0.05 : 0.95), 0.13, 'liso', CR);
  };
  prisma(-2.3, 17.3, 19.7, 29.2, 0, T, CR);
  prisma(-2.3, 9.2, 29.2, 30.2, 0, T, CR);
  prisma(10.4, 16, 29.2, 30.2, 0, T - 1, CR);
  prisma(17.3, 18.6, 21.5, 28, 0, T - 2.6, CR);
  prisma(-3.4, -2.3, 21.5, 28, 0, T - 2.6, CR);
  // suroriente: dos ventanales corridos y la rendija de ventanitas
  let k = lado([-2.3, 30.2], [9.2, 30.2]); corrida(k, 1.1, k.L - 0.1, N);
  k = lado([10.4, 30.2], [16, 30.2]); corrida(k, 0.15, k.L - 0.15, N - 1);
  for (const a of [1.6, 3.4]) k.lam(a, a + 0.12, Y0 + 0.9, Y0 + (N - 1) * H, 0.17, 'metal', CRO);
  k = lado([9.2, 29.2], [10.4, 29.2]); corrida(k, 0.3, 0.9, N);
  // testeros
  k = lado([18.6, 28], [18.6, 21.5]); corrida(k, 0.15, k.L - 0.15, N - 1);
  k = lado([-3.4, 28], [-3.4, 21.5]); corrida(k, 0.15, k.L - 0.15, N - 1);
  // norponiente: culata, columna de ventanas, cuerpo central saliente y columna alta
  prisma(3.2, 9, 18.9, 19.7, 0, T - 2.4, CR);
  k = lado([-2.3, 19.7], [17.3, 19.7]);
  corrida(k, 1.7, 3, N); corrida(k, 4.2, 4.8, N); corrida(k, 12, 12.6, N); corrida(k, 13.4, 15, N);
  k = lado([3.2, 18.9], [9, 18.9]); corrida(k, 0.4, k.L - 0.4, N - 1);
  // remate: cuarto alto sobre el cuerpo central
  prisma(2.4, 9.8, 18.7, 24.5, T - 2.4, T + 3, CR);
  k = lado([2.4, 18.7], [9.8, 18.7]);
  k.lam(0.6, k.L - 0.6, T - 2.1, T - 1.2, 0.05, 'vidrio', 0x24292d);
  k.lam(0.9, k.L - 0.9, T + 0.8, T + 1.9, 0.05, 'vidrio', VID);
  prisma(-1.6, 0.4, 27.6, 29.6, T, T + 1.9, CR);
}
