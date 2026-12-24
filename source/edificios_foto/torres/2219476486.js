// Torre Colfondos, Calle 67 con Carrera 8: fachada cóncava de pilastras claras y vidrio oscuro
export const medidas = { ancho: 43.8, fondo: 30.7, alto: 57.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x99938a, CRE = 0xa79e86, VID = 0x272c31, BAN = 0x3b3b3b, CLA = 0x7d7a70, GR = 0xa3a5a6, AZ = 0x3a4853;
  const Yb = 6.8, H = 2.63, N = 17, T = Yb + N * H; // 51,5 m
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
  // plataforma
  caja(0.1, 10.6, 0, 5.6, 0.2, 30.6, 'concreto', 0x6d6963);
  caja(10.6, 43.7, 0, 5.6, 15.2, 30.6, 'concreto', 0x6d6963);
  caja(30.9, 38.5, 0, 5.6, 9.4, 15.2, 'concreto', 0x6d6963);
  pano('frente', 0.6, 10.1, 0.4, 3.9, 0.14, 'vidrio', VID);
  pano('frente', 0.1, 10.6, 4.3, 5.7, 0.05, 'liso', GR);
  pano('frente', 31.3, 38.1, 0.4, 3.9, 9.34, 'vidrio', VID);
  pano('frente', 30.9, 38.5, 4.3, 5.7, 9.25, 'liso', GR);
  for (const x of [3.7, 6.9]) pano('frente', x, x + 0.35, 0, 4.3, 0.06, 'liso', CLA);
  pano('izq', 2, 28, 1.6, 3.9, 0.04, 'vidrio', VID);
  pano('der', 16.5, 29.5, 1.6, 3.9, 43.76, 'vidrio', VID);
  // planta de la torre (el arco es el lado 1 a 6)
  const P = [[10.6, 5.3], [19.5, 5.5], [21.4, 9.3], [24.2, 12.7], [27.9, 15.4], [32, 17.1], [36.6, 17.9], [36.6, 27.5], [22, 27.5], [15, 21.5], [10.6, 13]];
  const n = P.length, C = [22, 19];
  const F = P.map((q, i) => {
    const b = P[(i + 1) % n], m = [(q[0] + b[0]) / 2, (q[1] + b[1]) / 2], arco = i >= 1 && i <= 5;
    return cara(q, b, arco ? m[0] - 5 : C[0], arco ? m[1] + 8 : C[1]);
  });
  // bandas de antepecho oscuras, alguna clara por las persianas
  const vidrio = (k, a0, a1, y0) => {
    k.lam(a0, a1, y0, T, 0, 'vidrio', VID);
    for (let i = 0; i < N; i++) k.lam(a0, a1, Yb + i * H, Yb + i * H + 1.1, 0.08, 'liso', BAN);
  };
  const crema = (k, a0, a1) => {
    k.lam(0, k.L, 0, T, 0, 'liso', CRE);
    if (a1 > a0) for (let i = 1; i < N; i++) k.lam(a0, a1, Yb + i * H + 0.9, Yb + i * H + 2, 0.06, 'vidrio', VID);
  };
  // frente plano, entre dos machones
  vidrio(F[0], 0, F[0].L, 0);
  F[0].blo(0, 1.7, 0, T + 0.7, 0.35, 'concreto', CON); F[0].blo(F[0].L - 1.7, F[0].L, 0, T + 0.7, 0.35, 'concreto', CON);
  for (const i of [3, 7, 10, 14]) F[0].lam(1.7, F[0].L - 1.7, Yb + i * H + 1.2, Yb + i * H + 2.4, 0.06, 'liso', CLA);
  // arco cóncavo con pilastras de piso a techo
  for (let i = 1; i <= 5; i++) {
    const k = F[i];
    vidrio(k, 0, k.L, 0);
    k.lam(0, 0.55, 0, T + 0.5, 0.45, 'concreto', CON);
    k.lam(k.L / 2 - 0.27, k.L / 2 + 0.27, 0, T + 0.5, 0.45, 'concreto', CON);
  }
  F[5].blo(F[5].L - 1.8, F[5].L, 0, T + 0.7, 0.45, 'concreto', CON);
  // costado oriental oscuro
  vidrio(F[6], 0, F[6].L, 0);
  for (const i of [1, 4, 6, 9, 11, 13, 16]) F[6].lam(0.3, F[6].L - 0.8, Yb + i * H + 1.2, Yb + i * H + 2.3, 0.06, 'liso', CLA);
  F[6].lam(F[6].L - 0.7, F[6].L, 0, T + 0.5, 0.15, 'concreto', CON);
  // atrás y poniente: muro crema con ventanas cortas
  crema(F[7], 2, F[7].L - 2); crema(F[8], 0, 0); crema(F[9], 1.5, F[9].L - 2.2);
  vidrio(F[10], 0, F[10].L, 0);
  F[10].lam(0, 1.6, 0, T, 0.14, 'liso', CRE); F[10].lam(F[10].L - 1.2, F[10].L, 0, T + 0.5, 0.14, 'concreto', CON);
  // cubierta (abanico desde el centro) y piso alto retirado con el aviso en arco
  const R = P.map(q => [q[0] + (24 - q[0]) * 0.06, q[1] + (21 - q[1]) * 0.1]);
  P.forEach((q, i) => {
    const b = P[(i + 1) % n], r = R[i], t = R[(i + 1) % n], m = i >= 1 && i <= 5;
    cuad([q[0], T, q[1]], [b[0], T, b[1]], [22, T, 20], [22, T, 20], 'concreto', 0x6f6e6b);
    const alto = (y0, y1, c, mat) => cuad([r[0], y0, r[1]], [t[0], y0, t[1]], [t[0], y1, t[1]], [r[0], y1, r[1]], mat, c);
    alto(T, T + 2.4, BAN, 'liso');
    alto(T + 2.4, T + 6, m ? GR : AZ, 'liso');
    cuad([r[0], T + 6, r[1]], [t[0], T + 6, t[1]], [22, T + 6, 20], [22, T + 6, 20], 'concreto', 0x6f6e6b);
  });
  aviso('frente', 11.9, 19, T + 2.7, T + 5.8, 6.6, 'Colfondos', {fondo: AZ, tinta: 0xc9d2d8});
}
